(()=>{var cc="170";var yd=0,rh=1,_d=2;var mu=1,hc=2,Zn=3,Mi=0,Yt=1,jn=2,_i=0,ys=1,ah=2,oh=3,lh=4,bd=5,Vi=100,Md=101,wd=102,Sd=103,Ed=104,Td=200,Ad=201,Rd=202,Cd=203,Vo=204,$o=205,Ld=206,Pd=207,Id=208,zd=209,Dd=210,kd=211,Ud=212,Nd=213,Od=214,Go=0,qo=1,Wo=2,ws=3,Xo=4,Yo=5,Zo=6,Jo=7,gu=0,Fd=1,Bd=2,bi=0,Hd=1,Vd=2,$d=3,uc=4,Gd=5,qd=6,Wd=7;var xu=300,Ss=301,Es=302,jo=303,Ko=304,Oa=306,lr=1e3,qi=1001,Qo=1002,Rn=1003,Xd=1004;var zr=1005;var Nn=1006,oo=1007;var Wi=1008;var ti=1009,vu=1010,yu=1011,cr=1012,dc=1013,Xi=1014,Kn=1015,xr=1016,fc=1017,pc=1018,Ts=1020,_u=35902,bu=1021,Mu=1022,An=1023,wu=1024,Su=1025,_s=1026,As=1027,Eu=1028,mc=1029,Tu=1030,gc=1031;var xc=1033,sa=33776,ra=33777,aa=33778,oa=33779,el=35840,tl=35841,nl=35842,il=35843,sl=36196,rl=37492,al=37496,ol=37808,ll=37809,cl=37810,hl=37811,ul=37812,dl=37813,fl=37814,pl=37815,ml=37816,gl=37817,xl=37818,vl=37819,yl=37820,_l=37821,la=36492,bl=36494,Ml=36495,Au=36283,wl=36284,Sl=36285,El=36286;var ca=2300,Tl=2301,lo=2302,ch=2400,hh=2401,uh=2402;var Yd=3200,Zd=3201;var Ru=0,Jd=1,yi="",Nt="srgb",ks="srgb-linear",Fa="linear",ut="srgb";var is=7680;var dh=519,jd=512,Kd=513,Qd=514,Cu=515,ef=516,tf=517,nf=518,sf=519,fh=35044;var ph="300 es",Qn=2e3,ha=2001,wi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Wt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],mh=1234567,ir=Math.PI/180,hr=180/Math.PI;function Us(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Wt[i&255]+Wt[i>>8&255]+Wt[i>>16&255]+Wt[i>>24&255]+"-"+Wt[e&255]+Wt[e>>8&255]+"-"+Wt[e>>16&15|64]+Wt[e>>24&255]+"-"+Wt[t&63|128]+Wt[t>>8&255]+"-"+Wt[t>>16&255]+Wt[t>>24&255]+Wt[n&255]+Wt[n>>8&255]+Wt[n>>16&255]+Wt[n>>24&255]).toLowerCase()}function Vt(i,e,t){return Math.max(e,Math.min(t,i))}function vc(i,e){return(i%e+e)%e}function rf(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function af(i,e,t){return i!==e?(t-i)/(e-i):0}function sr(i,e,t){return(1-t)*i+t*e}function of(i,e,t,n){return sr(i,e,1-Math.exp(-t*n))}function lf(i,e=1){return e-Math.abs(vc(i,e*2)-e)}function cf(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function hf(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function uf(i,e){return i+Math.floor(Math.random()*(e-i+1))}function df(i,e){return i+Math.random()*(e-i)}function ff(i){return i*(.5-Math.random())}function pf(i){i!==void 0&&(mh=i);let e=mh+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function mf(i){return i*ir}function gf(i){return i*hr}function xf(i){return(i&i-1)===0&&i!==0}function vf(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function yf(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function _f(i,e,t,n,s){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),h=a((e+n)/2),u=r((e-n)/2),f=a((e-n)/2),p=r((n-e)/2),g=a((n-e)/2);switch(s){case"XYX":i.set(o*h,l*u,l*f,o*c);break;case"YZY":i.set(l*f,o*h,l*u,o*c);break;case"ZXZ":i.set(l*u,l*f,o*h,o*c);break;case"XZX":i.set(o*h,l*g,l*p,o*c);break;case"YXY":i.set(l*p,o*h,l*g,o*c);break;case"ZYZ":i.set(l*g,l*p,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function xs(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function jt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var vr={DEG2RAD:ir,RAD2DEG:hr,generateUUID:Us,clamp:Vt,euclideanModulo:vc,mapLinear:rf,inverseLerp:af,lerp:sr,damp:of,pingpong:lf,smoothstep:cf,smootherstep:hf,randInt:uf,randFloat:df,randFloatSpread:ff,seededRandom:pf,degToRad:mf,radToDeg:gf,isPowerOfTwo:xf,ceilPowerOfTwo:vf,floorPowerOfTwo:yf,setQuaternionFromProperEuler:_f,normalize:jt,denormalize:xs},Re=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Vt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ve=class i{constructor(e,t,n,s,r,a,o,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],p=n[5],g=n[8],x=s[0],m=s[3],d=s[6],S=s[1],w=s[4],v=s[7],C=s[2],E=s[5],R=s[8];return r[0]=a*x+o*S+l*C,r[3]=a*m+o*w+l*E,r[6]=a*d+o*v+l*R,r[1]=c*x+h*S+u*C,r[4]=c*m+h*w+u*E,r[7]=c*d+h*v+u*R,r[2]=f*x+p*S+g*C,r[5]=f*m+p*w+g*E,r[8]=f*d+p*v+g*R,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,f=o*l-h*r,p=c*r-a*l,g=t*u+n*f+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=u*x,e[1]=(s*c-h*n)*x,e[2]=(o*n-s*a)*x,e[3]=f*x,e[4]=(h*t-s*l)*x,e[5]=(s*r-o*t)*x,e[6]=p*x,e[7]=(n*l-c*t)*x,e[8]=(a*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(co.makeScale(e,t)),this}rotate(e){return this.premultiply(co.makeRotation(-e)),this}translate(e,t){return this.premultiply(co.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},co=new Ve;function Lu(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function ua(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function bf(){let i=ua("canvas");return i.style.display="block",i}var gh={};function tr(i){i in gh||(gh[i]=!0,console.warn(i))}function Mf(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function wf(i){let e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Sf(i){let e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var st={enabled:!0,workingColorSpace:ks,spaces:{},convert:function(i,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===ut&&(i.r=ei(i.r),i.g=ei(i.g),i.b=ei(i.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(i.applyMatrix3(this.spaces[e].toXYZ),i.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===ut&&(i.r=bs(i.r),i.g=bs(i.g),i.b=bs(i.b))),i},fromWorkingColorSpace:function(i,e){return this.convert(i,this.workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===yi?Fa:this.spaces[i].transfer},getLuminanceCoefficients:function(i,e=this.workingColorSpace){return i.fromArray(this.spaces[e].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,e,t){return i.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function ei(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function bs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var xh=[.64,.33,.3,.6,.15,.06],vh=[.2126,.7152,.0722],yh=[.3127,.329],_h=new Ve().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),bh=new Ve().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);st.define({[ks]:{primaries:xh,whitePoint:yh,transfer:Fa,toXYZ:_h,fromXYZ:bh,luminanceCoefficients:vh,workingColorSpaceConfig:{unpackColorSpace:Nt},outputColorSpaceConfig:{drawingBufferColorSpace:Nt}},[Nt]:{primaries:xh,whitePoint:yh,transfer:ut,toXYZ:_h,fromXYZ:bh,luminanceCoefficients:vh,outputColorSpaceConfig:{drawingBufferColorSpace:Nt}}});var ss,Al=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement=="undefined")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{ss===void 0&&(ss=ua("canvas")),ss.width=e.width,ss.height=e.height;let n=ss.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=ss}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement!="undefined"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&e instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&e instanceof ImageBitmap){let t=ua("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ei(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ei(t[n]/255)*255):t[n]=ei(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Ef=0,da=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Ef++}),this.uuid=Us(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(ho(s[a].image)):r.push(ho(s[a]))}else r=ho(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function ho(i){return typeof HTMLImageElement!="undefined"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&i instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&i instanceof ImageBitmap?Al.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Tf=0,hn=class i extends wi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=qi,s=qi,r=Nn,a=Wi,o=An,l=ti,c=i.DEFAULT_ANISOTROPY,h=yi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Tf++}),this.uuid=Us(),this.name="",this.source=new da(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Re(0,0),this.repeat=new Re(1,1),this.center=new Re(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ve,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==xu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case lr:e.x=e.x-Math.floor(e.x);break;case qi:e.x=e.x<0?0:1;break;case Qo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case lr:e.y=e.y-Math.floor(e.y);break;case qi:e.y=e.y<0?0:1;break;case Qo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};hn.DEFAULT_IMAGE=null;hn.DEFAULT_MAPPING=xu;hn.DEFAULT_ANISOTROPY=1;var dt=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],f=l[1],p=l[5],g=l[9],x=l[2],m=l[6],d=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+p+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let w=(c+1)/2,v=(p+1)/2,C=(d+1)/2,E=(h+f)/4,R=(u+x)/4,I=(g+m)/4;return w>v&&w>C?w<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(w),s=E/n,r=R/n):v>C?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=E/s,r=I/s):C<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(C),n=R/r,s=I/r),this.set(n,s,r,t),this}let S=Math.sqrt((m-g)*(m-g)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(S)<.001&&(S=1),this.x=(m-g)/S,this.y=(u-x)/S,this.z=(f-h)/S,this.w=Math.acos((c+p+d-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Rl=class extends wi{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new dt(0,0,e,t),this.scissorTest=!1,this.viewport=new dt(0,0,e,t);let s={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Nn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new hn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,s=e.textures.length;n<s;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new da(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},ni=class extends Rl{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},fa=class extends hn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Rn,this.minFilter=Rn,this.wrapR=qi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Cl=class extends hn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Rn,this.minFilter=Rn,this.wrapR=qi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Cn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],f=r[a+0],p=r[a+1],g=r[a+2],x=r[a+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(o===1){e[t+0]=f,e[t+1]=p,e[t+2]=g,e[t+3]=x;return}if(u!==x||l!==f||c!==p||h!==g){let m=1-o,d=l*f+c*p+h*g+u*x,S=d>=0?1:-1,w=1-d*d;if(w>Number.EPSILON){let C=Math.sqrt(w),E=Math.atan2(C,d*S);m=Math.sin(m*E)/C,o=Math.sin(o*E)/C}let v=o*S;if(l=l*m+f*v,c=c*m+p*v,h=h*m+g*v,u=u*m+x*v,m===1-o){let C=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=C,c*=C,h*=C,u*=C}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[a],f=r[a+1],p=r[a+2],g=r[a+3];return e[t]=o*g+h*u+l*p-c*f,e[t+1]=l*g+h*f+c*u-o*p,e[t+2]=c*g+h*p+o*f-l*u,e[t+3]=h*g-o*u-l*f-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(r/2),f=l(n/2),p=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=f*h*u+c*p*g,this._y=c*p*u-f*h*g,this._z=c*h*g+f*p*u,this._w=c*h*u-f*p*g;break;case"YXZ":this._x=f*h*u+c*p*g,this._y=c*p*u-f*h*g,this._z=c*h*g-f*p*u,this._w=c*h*u+f*p*g;break;case"ZXY":this._x=f*h*u-c*p*g,this._y=c*p*u+f*h*g,this._z=c*h*g+f*p*u,this._w=c*h*u-f*p*g;break;case"ZYX":this._x=f*h*u-c*p*g,this._y=c*p*u+f*h*g,this._z=c*h*g-f*p*u,this._w=c*h*u+f*p*g;break;case"YZX":this._x=f*h*u+c*p*g,this._y=c*p*u+f*h*g,this._z=c*h*g-f*p*u,this._w=c*h*u-f*p*g;break;case"XZY":this._x=f*h*u-c*p*g,this._y=c*p*u-f*h*g,this._z=c*h*g+f*p*u,this._w=c*h*u+f*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],f=n+o+u;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(n>o&&n>u){let p=2*Math.sqrt(1+n-o-u);this._w=(h-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(o>u){let p=2*Math.sqrt(1+o-n-u);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+u-n-o);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Vt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*e._w+n*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let p=1-t;return this._w=p*a+t*this._w,this._x=p*n+t*this._x,this._y=p*s+t*this._y,this._z=p*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-t)*h)/c,f=Math.sin(t*h)/c;return this._w=a*u+this._w*f,this._x=n*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},A=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Mh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Mh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),h=2*(o*t-r*s),u=2*(r*n-a*t);return this.x=t+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return uo.copy(this).projectOnVector(e),this.sub(uo)}reflect(e){return this.sub(uo.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Vt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},uo=new A,Mh=new Cn,$t=class{constructor(e=new A(1/0,1/0,1/0),t=new A(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Sn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Sn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Sn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Sn):Sn.fromBufferAttribute(r,a),Sn.applyMatrix4(e.matrixWorld),this.expandByPoint(Sn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Dr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Dr.copy(n.boundingBox)),Dr.applyMatrix4(e.matrixWorld),this.union(Dr)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Sn),Sn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Zs),kr.subVectors(this.max,Zs),rs.subVectors(e.a,Zs),as.subVectors(e.b,Zs),os.subVectors(e.c,Zs),fi.subVectors(as,rs),pi.subVectors(os,as),ki.subVectors(rs,os);let t=[0,-fi.z,fi.y,0,-pi.z,pi.y,0,-ki.z,ki.y,fi.z,0,-fi.x,pi.z,0,-pi.x,ki.z,0,-ki.x,-fi.y,fi.x,0,-pi.y,pi.x,0,-ki.y,ki.x,0];return!fo(t,rs,as,os,kr)||(t=[1,0,0,0,1,0,0,0,1],!fo(t,rs,as,os,kr))?!1:(Ur.crossVectors(fi,pi),t=[Ur.x,Ur.y,Ur.z],fo(t,rs,as,os,kr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Sn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Sn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Gn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Gn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Gn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Gn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Gn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Gn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Gn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Gn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Gn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Gn=[new A,new A,new A,new A,new A,new A,new A,new A],Sn=new A,Dr=new $t,rs=new A,as=new A,os=new A,fi=new A,pi=new A,ki=new A,Zs=new A,kr=new A,Ur=new A,Ui=new A;function fo(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Ui.fromArray(i,r);let o=s.x*Math.abs(Ui.x)+s.y*Math.abs(Ui.y)+s.z*Math.abs(Ui.z),l=e.dot(Ui),c=t.dot(Ui),h=n.dot(Ui);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Af=new $t,Js=new A,po=new A,Rs=class{constructor(e=new A,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Af.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Js.subVectors(e,this.center);let t=Js.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Js,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(po.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Js.copy(e.center).add(po)),this.expandByPoint(Js.copy(e.center).sub(po))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},qn=new A,mo=new A,Nr=new A,mi=new A,go=new A,Or=new A,xo=new A,ur=class{constructor(e=new A,t=new A(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,qn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=qn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(qn.copy(this.origin).addScaledVector(this.direction,t),qn.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){mo.copy(e).add(t).multiplyScalar(.5),Nr.copy(t).sub(e).normalize(),mi.copy(this.origin).sub(mo);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Nr),o=mi.dot(this.direction),l=-mi.dot(Nr),c=mi.lengthSq(),h=Math.abs(1-a*a),u,f,p,g;if(h>0)if(u=a*l-o,f=a*o-l,g=r*h,u>=0)if(f>=-g)if(f<=g){let x=1/h;u*=x,f*=x,p=u*(u+a*f+2*o)+f*(a*u+f+2*l)+c}else f=r,u=Math.max(0,-(a*f+o)),p=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(a*f+o)),p=-u*u+f*(f+2*l)+c;else f<=-g?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-l),r),p=-u*u+f*(f+2*l)+c):f<=g?(u=0,f=Math.min(Math.max(-r,-l),r),p=f*(f+2*l)+c):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-l),r),p=-u*u+f*(f+2*l)+c);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),p=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(mo).addScaledVector(Nr,f),p}intersectSphere(e,t){qn.subVectors(e.center,this.origin);let n=qn.dot(this.direction),s=qn.dot(qn)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),h>=0?(r=(e.min.y-f.y)*h,a=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,a=(e.min.y-f.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-f.z)*u,l=(e.max.z-f.z)*u):(o=(e.max.z-f.z)*u,l=(e.min.z-f.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,qn)!==null}intersectTriangle(e,t,n,s,r){go.subVectors(t,e),Or.subVectors(n,e),xo.crossVectors(go,Or);let a=this.direction.dot(xo),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;mi.subVectors(this.origin,e);let l=o*this.direction.dot(Or.crossVectors(mi,Or));if(l<0)return null;let c=o*this.direction.dot(go.cross(mi));if(c<0||l+c>a)return null;let h=-o*mi.dot(xo);return h<0?null:this.at(h/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},wt=class i{constructor(e,t,n,s,r,a,o,l,c,h,u,f,p,g,x,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,h,u,f,p,g,x,m)}set(e,t,n,s,r,a,o,l,c,h,u,f,p,g,x,m){let d=this.elements;return d[0]=e,d[4]=t,d[8]=n,d[12]=s,d[1]=r,d[5]=a,d[9]=o,d[13]=l,d[2]=c,d[6]=h,d[10]=u,d[14]=f,d[3]=p,d[7]=g,d[11]=x,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/ls.setFromMatrixColumn(e,0).length(),r=1/ls.setFromMatrixColumn(e,1).length(),a=1/ls.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let f=a*h,p=a*u,g=o*h,x=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=p+g*c,t[5]=f-x*c,t[9]=-o*l,t[2]=x-f*c,t[6]=g+p*c,t[10]=a*l}else if(e.order==="YXZ"){let f=l*h,p=l*u,g=c*h,x=c*u;t[0]=f+x*o,t[4]=g*o-p,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=p*o-g,t[6]=x+f*o,t[10]=a*l}else if(e.order==="ZXY"){let f=l*h,p=l*u,g=c*h,x=c*u;t[0]=f-x*o,t[4]=-a*u,t[8]=g+p*o,t[1]=p+g*o,t[5]=a*h,t[9]=x-f*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let f=a*h,p=a*u,g=o*h,x=o*u;t[0]=l*h,t[4]=g*c-p,t[8]=f*c+x,t[1]=l*u,t[5]=x*c+f,t[9]=p*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let f=a*l,p=a*c,g=o*l,x=o*c;t[0]=l*h,t[4]=x-f*u,t[8]=g*u+p,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=p*u+g,t[10]=f-x*u}else if(e.order==="XZY"){let f=a*l,p=a*c,g=o*l,x=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=f*u+x,t[5]=a*h,t[9]=p*u-g,t[2]=g*u-p,t[6]=o*h,t[10]=x*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Rf,e,Cf)}lookAt(e,t,n){let s=this.elements;return ln.subVectors(e,t),ln.lengthSq()===0&&(ln.z=1),ln.normalize(),gi.crossVectors(n,ln),gi.lengthSq()===0&&(Math.abs(n.z)===1?ln.x+=1e-4:ln.z+=1e-4,ln.normalize(),gi.crossVectors(n,ln)),gi.normalize(),Fr.crossVectors(ln,gi),s[0]=gi.x,s[4]=Fr.x,s[8]=ln.x,s[1]=gi.y,s[5]=Fr.y,s[9]=ln.y,s[2]=gi.z,s[6]=Fr.z,s[10]=ln.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],p=n[13],g=n[2],x=n[6],m=n[10],d=n[14],S=n[3],w=n[7],v=n[11],C=n[15],E=s[0],R=s[4],I=s[8],b=s[12],y=s[1],L=s[5],z=s[9],P=s[13],B=s[2],q=s[6],F=s[10],X=s[14],H=s[3],ne=s[7],ae=s[11],_e=s[15];return r[0]=a*E+o*y+l*B+c*H,r[4]=a*R+o*L+l*q+c*ne,r[8]=a*I+o*z+l*F+c*ae,r[12]=a*b+o*P+l*X+c*_e,r[1]=h*E+u*y+f*B+p*H,r[5]=h*R+u*L+f*q+p*ne,r[9]=h*I+u*z+f*F+p*ae,r[13]=h*b+u*P+f*X+p*_e,r[2]=g*E+x*y+m*B+d*H,r[6]=g*R+x*L+m*q+d*ne,r[10]=g*I+x*z+m*F+d*ae,r[14]=g*b+x*P+m*X+d*_e,r[3]=S*E+w*y+v*B+C*H,r[7]=S*R+w*L+v*q+C*ne,r[11]=S*I+w*z+v*F+C*ae,r[15]=S*b+w*P+v*X+C*_e,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],f=e[10],p=e[14],g=e[3],x=e[7],m=e[11],d=e[15];return g*(+r*l*u-s*c*u-r*o*f+n*c*f+s*o*p-n*l*p)+x*(+t*l*p-t*c*f+r*a*f-s*a*p+s*c*h-r*l*h)+m*(+t*c*u-t*o*p-r*a*u+n*a*p+r*o*h-n*c*h)+d*(-s*o*h-t*l*u+t*o*f+s*a*u-n*a*f+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],f=e[10],p=e[11],g=e[12],x=e[13],m=e[14],d=e[15],S=u*m*c-x*f*c+x*l*p-o*m*p-u*l*d+o*f*d,w=g*f*c-h*m*c-g*l*p+a*m*p+h*l*d-a*f*d,v=h*x*c-g*u*c+g*o*p-a*x*p-h*o*d+a*u*d,C=g*u*l-h*x*l-g*o*f+a*x*f+h*o*m-a*u*m,E=t*S+n*w+s*v+r*C;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/E;return e[0]=S*R,e[1]=(x*f*r-u*m*r-x*s*p+n*m*p+u*s*d-n*f*d)*R,e[2]=(o*m*r-x*l*r+x*s*c-n*m*c-o*s*d+n*l*d)*R,e[3]=(u*l*r-o*f*r-u*s*c+n*f*c+o*s*p-n*l*p)*R,e[4]=w*R,e[5]=(h*m*r-g*f*r+g*s*p-t*m*p-h*s*d+t*f*d)*R,e[6]=(g*l*r-a*m*r-g*s*c+t*m*c+a*s*d-t*l*d)*R,e[7]=(a*f*r-h*l*r+h*s*c-t*f*c-a*s*p+t*l*p)*R,e[8]=v*R,e[9]=(g*u*r-h*x*r-g*n*p+t*x*p+h*n*d-t*u*d)*R,e[10]=(a*x*r-g*o*r+g*n*c-t*x*c-a*n*d+t*o*d)*R,e[11]=(h*o*r-a*u*r-h*n*c+t*u*c+a*n*p-t*o*p)*R,e[12]=C*R,e[13]=(h*x*s-g*u*s+g*n*f-t*x*f-h*n*m+t*u*m)*R,e[14]=(g*o*s-a*x*s-g*n*l+t*x*l+a*n*m-t*o*m)*R,e[15]=(a*u*s-h*o*s+h*n*l-t*u*l-a*n*f+t*o*f)*R,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,u=o+o,f=r*c,p=r*h,g=r*u,x=a*h,m=a*u,d=o*u,S=l*c,w=l*h,v=l*u,C=n.x,E=n.y,R=n.z;return s[0]=(1-(x+d))*C,s[1]=(p+v)*C,s[2]=(g-w)*C,s[3]=0,s[4]=(p-v)*E,s[5]=(1-(f+d))*E,s[6]=(m+S)*E,s[7]=0,s[8]=(g+w)*R,s[9]=(m-S)*R,s[10]=(1-(f+x))*R,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=ls.set(s[0],s[1],s[2]).length(),a=ls.set(s[4],s[5],s[6]).length(),o=ls.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],En.copy(this);let c=1/r,h=1/a,u=1/o;return En.elements[0]*=c,En.elements[1]*=c,En.elements[2]*=c,En.elements[4]*=h,En.elements[5]*=h,En.elements[6]*=h,En.elements[8]*=u,En.elements[9]*=u,En.elements[10]*=u,t.setFromRotationMatrix(En),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,s,r,a,o=Qn){let l=this.elements,c=2*r/(t-e),h=2*r/(n-s),u=(t+e)/(t-e),f=(n+s)/(n-s),p,g;if(o===Qn)p=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===ha)p=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=Qn){let l=this.elements,c=1/(t-e),h=1/(n-s),u=1/(a-r),f=(t+e)*c,p=(n+s)*h,g,x;if(o===Qn)g=(a+r)*u,x=-2*u;else if(o===ha)g=r*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=x,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},ls=new A,En=new wt,Rf=new A(0,0,0),Cf=new A(1,1,1),gi=new A,Fr=new A,ln=new A,wh=new wt,Sh=new Cn,yn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(Vt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Vt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Vt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Vt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Vt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Vt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return wh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(wh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Sh.setFromEuler(this),this.setFromQuaternion(Sh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};yn.DEFAULT_ORDER="XYZ";var dr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Lf=0,Eh=new A,cs=new Cn,Wn=new wt,Br=new A,js=new A,Pf=new A,If=new Cn,Th=new A(1,0,0),Ah=new A(0,1,0),Rh=new A(0,0,1),Ch={type:"added"},zf={type:"removed"},hs={type:"childadded",child:null},vo={type:"childremoved",child:null},Zt=class i extends wi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Lf++}),this.uuid=Us(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new A,t=new yn,n=new Cn,s=new A(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new wt},normalMatrix:{value:new Ve}}),this.matrix=new wt,this.matrixWorld=new wt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new dr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return cs.setFromAxisAngle(e,t),this.quaternion.multiply(cs),this}rotateOnWorldAxis(e,t){return cs.setFromAxisAngle(e,t),this.quaternion.premultiply(cs),this}rotateX(e){return this.rotateOnAxis(Th,e)}rotateY(e){return this.rotateOnAxis(Ah,e)}rotateZ(e){return this.rotateOnAxis(Rh,e)}translateOnAxis(e,t){return Eh.copy(e).applyQuaternion(this.quaternion),this.position.add(Eh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Th,e)}translateY(e){return this.translateOnAxis(Ah,e)}translateZ(e){return this.translateOnAxis(Rh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Wn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Br.copy(e):Br.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),js.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Wn.lookAt(js,Br,this.up):Wn.lookAt(Br,js,this.up),this.quaternion.setFromRotationMatrix(Wn),s&&(Wn.extractRotation(s.matrixWorld),cs.setFromRotationMatrix(Wn),this.quaternion.premultiply(cs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Ch),hs.child=e,this.dispatchEvent(hs),hs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(zf),vo.child=e,this.dispatchEvent(vo),vo.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Wn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Wn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Wn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Ch),hs.child=e,this.dispatchEvent(hs),hs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(js,e,Pf),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(js,If,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),f=a(e.skeletons),p=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};Zt.DEFAULT_UP=new A(0,1,0);Zt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Zt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Tn=new A,Xn=new A,yo=new A,Yn=new A,us=new A,ds=new A,Lh=new A,_o=new A,bo=new A,Mo=new A,wo=new dt,So=new dt,Eo=new dt,$i=class i{constructor(e=new A,t=new A,n=new A){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Tn.subVectors(e,t),s.cross(Tn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Tn.subVectors(s,t),Xn.subVectors(n,t),yo.subVectors(e,t);let a=Tn.dot(Tn),o=Tn.dot(Xn),l=Tn.dot(yo),c=Xn.dot(Xn),h=Xn.dot(yo),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let f=1/u,p=(c*l-o*h)*f,g=(a*h-o*l)*f;return r.set(1-p-g,g,p)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Yn)===null?!1:Yn.x>=0&&Yn.y>=0&&Yn.x+Yn.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,Yn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Yn.x),l.addScaledVector(a,Yn.y),l.addScaledVector(o,Yn.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return wo.setScalar(0),So.setScalar(0),Eo.setScalar(0),wo.fromBufferAttribute(e,t),So.fromBufferAttribute(e,n),Eo.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(wo,r.x),a.addScaledVector(So,r.y),a.addScaledVector(Eo,r.z),a}static isFrontFacing(e,t,n,s){return Tn.subVectors(n,t),Xn.subVectors(e,t),Tn.cross(Xn).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Tn.subVectors(this.c,this.b),Xn.subVectors(this.a,this.b),Tn.cross(Xn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;us.subVectors(s,n),ds.subVectors(r,n),_o.subVectors(e,n);let l=us.dot(_o),c=ds.dot(_o);if(l<=0&&c<=0)return t.copy(n);bo.subVectors(e,s);let h=us.dot(bo),u=ds.dot(bo);if(h>=0&&u<=h)return t.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return a=l/(l-h),t.copy(n).addScaledVector(us,a);Mo.subVectors(e,r);let p=us.dot(Mo),g=ds.dot(Mo);if(g>=0&&p<=g)return t.copy(r);let x=p*c-l*g;if(x<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(n).addScaledVector(ds,o);let m=h*g-p*u;if(m<=0&&u-h>=0&&p-g>=0)return Lh.subVectors(r,s),o=(u-h)/(u-h+(p-g)),t.copy(s).addScaledVector(Lh,o);let d=1/(m+x+f);return a=x*d,o=f*d,t.copy(n).addScaledVector(us,a).addScaledVector(ds,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Pu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},xi={h:0,s:0,l:0},Hr={h:0,s:0,l:0};function To(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var $e=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Nt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,st.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=st.workingColorSpace){return this.r=e,this.g=t,this.b=n,st.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=st.workingColorSpace){if(e=vc(e,1),t=Vt(t,0,1),n=Vt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=To(a,r,e+1/3),this.g=To(a,r,e),this.b=To(a,r,e-1/3)}return st.toWorkingColorSpace(this,s),this}setStyle(e,t=Nt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Nt){let n=Pu[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ei(e.r),this.g=ei(e.g),this.b=ei(e.b),this}copyLinearToSRGB(e){return this.r=bs(e.r),this.g=bs(e.g),this.b=bs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Nt){return st.fromWorkingColorSpace(Xt.copy(this),e),Math.round(Vt(Xt.r*255,0,255))*65536+Math.round(Vt(Xt.g*255,0,255))*256+Math.round(Vt(Xt.b*255,0,255))}getHexString(e=Nt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=st.workingColorSpace){st.fromWorkingColorSpace(Xt.copy(this),t);let n=Xt.r,s=Xt.g,r=Xt.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=st.workingColorSpace){return st.fromWorkingColorSpace(Xt.copy(this),t),e.r=Xt.r,e.g=Xt.g,e.b=Xt.b,e}getStyle(e=Nt){st.fromWorkingColorSpace(Xt.copy(this),e);let t=Xt.r,n=Xt.g,s=Xt.b;return e!==Nt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(xi),this.setHSL(xi.h+e,xi.s+t,xi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(xi),e.getHSL(Hr);let n=sr(xi.h,Hr.h,t),s=sr(xi.s,Hr.s,t),r=sr(xi.l,Hr.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Xt=new $e;$e.NAMES=Pu;var Df=0,Si=class extends wi{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Df++}),this.uuid=Us(),this.name="",this.blending=ys,this.side=Mi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Vo,this.blendDst=$o,this.blendEquation=Vi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new $e(0,0,0),this.blendAlpha=0,this.depthFunc=ws,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=dh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=is,this.stencilZFail=is,this.stencilZPass=is,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ys&&(n.blending=this.blending),this.side!==Mi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Vo&&(n.blendSrc=this.blendSrc),this.blendDst!==$o&&(n.blendDst=this.blendDst),this.blendEquation!==Vi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ws&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==dh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==is&&(n.stencilFail=this.stencilFail),this.stencilZFail!==is&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==is&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},It=class extends Si{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new $e(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yn,this.combine=gu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Rt=new A,Vr=new Re,vn=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=fh,this.updateRanges=[],this.gpuType=Kn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Vr.fromBufferAttribute(this,t),Vr.applyMatrix3(e),this.setXY(t,Vr.x,Vr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Rt.fromBufferAttribute(this,t),Rt.applyMatrix3(e),this.setXYZ(t,Rt.x,Rt.y,Rt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Rt.fromBufferAttribute(this,t),Rt.applyMatrix4(e),this.setXYZ(t,Rt.x,Rt.y,Rt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Rt.fromBufferAttribute(this,t),Rt.applyNormalMatrix(e),this.setXYZ(t,Rt.x,Rt.y,Rt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Rt.fromBufferAttribute(this,t),Rt.transformDirection(e),this.setXYZ(t,Rt.x,Rt.y,Rt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=xs(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=jt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=xs(t,this.array)),t}setX(e,t){return this.normalized&&(t=jt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=xs(t,this.array)),t}setY(e,t){return this.normalized&&(t=jt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=xs(t,this.array)),t}setZ(e,t){return this.normalized&&(t=jt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=xs(t,this.array)),t}setW(e,t){return this.normalized&&(t=jt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=jt(t,this.array),n=jt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=jt(t,this.array),n=jt(n,this.array),s=jt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=jt(t,this.array),n=jt(n,this.array),s=jt(s,this.array),r=jt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==fh&&(e.usage=this.usage),e}};var pa=class extends vn{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var ma=class extends vn{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var ft=class extends vn{constructor(e,t,n){super(new Float32Array(e),t,n)}},kf=0,xn=new wt,Ao=new Zt,fs=new A,cn=new $t,Ks=new $t,Ut=new A,Jt=class i extends wi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:kf++}),this.uuid=Us(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Lu(e)?ma:pa)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ve().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return xn.makeRotationFromQuaternion(e),this.applyMatrix4(xn),this}rotateX(e){return xn.makeRotationX(e),this.applyMatrix4(xn),this}rotateY(e){return xn.makeRotationY(e),this.applyMatrix4(xn),this}rotateZ(e){return xn.makeRotationZ(e),this.applyMatrix4(xn),this}translate(e,t,n){return xn.makeTranslation(e,t,n),this.applyMatrix4(xn),this}scale(e,t,n){return xn.makeScale(e,t,n),this.applyMatrix4(xn),this}lookAt(e){return Ao.lookAt(e),Ao.updateMatrix(),this.applyMatrix4(Ao.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(fs).negate(),this.translate(fs.x,fs.y,fs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ft(n,3))}else{for(let n=0,s=t.count;n<s;n++){let r=e[n];t.setXYZ(n,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new $t);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new A(-1/0,-1/0,-1/0),new A(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];cn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ut.addVectors(this.boundingBox.min,cn.min),this.boundingBox.expandByPoint(Ut),Ut.addVectors(this.boundingBox.max,cn.max),this.boundingBox.expandByPoint(Ut)):(this.boundingBox.expandByPoint(cn.min),this.boundingBox.expandByPoint(cn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Rs);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new A,1/0);return}if(e){let n=this.boundingSphere.center;if(cn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Ks.setFromBufferAttribute(o),this.morphTargetsRelative?(Ut.addVectors(cn.min,Ks.min),cn.expandByPoint(Ut),Ut.addVectors(cn.max,Ks.max),cn.expandByPoint(Ut)):(cn.expandByPoint(Ks.min),cn.expandByPoint(Ks.max))}cn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Ut.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Ut));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Ut.fromBufferAttribute(o,c),l&&(fs.fromBufferAttribute(e,c),Ut.add(fs)),s=Math.max(s,n.distanceToSquared(Ut))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new vn(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let I=0;I<n.count;I++)o[I]=new A,l[I]=new A;let c=new A,h=new A,u=new A,f=new Re,p=new Re,g=new Re,x=new A,m=new A;function d(I,b,y){c.fromBufferAttribute(n,I),h.fromBufferAttribute(n,b),u.fromBufferAttribute(n,y),f.fromBufferAttribute(r,I),p.fromBufferAttribute(r,b),g.fromBufferAttribute(r,y),h.sub(c),u.sub(c),p.sub(f),g.sub(f);let L=1/(p.x*g.y-g.x*p.y);isFinite(L)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(u,-p.y).multiplyScalar(L),m.copy(u).multiplyScalar(p.x).addScaledVector(h,-g.x).multiplyScalar(L),o[I].add(x),o[b].add(x),o[y].add(x),l[I].add(m),l[b].add(m),l[y].add(m))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let I=0,b=S.length;I<b;++I){let y=S[I],L=y.start,z=y.count;for(let P=L,B=L+z;P<B;P+=3)d(e.getX(P+0),e.getX(P+1),e.getX(P+2))}let w=new A,v=new A,C=new A,E=new A;function R(I){C.fromBufferAttribute(s,I),E.copy(C);let b=o[I];w.copy(b),w.sub(C.multiplyScalar(C.dot(b))).normalize(),v.crossVectors(E,b);let L=v.dot(l[I])<0?-1:1;a.setXYZW(I,w.x,w.y,w.z,L)}for(let I=0,b=S.length;I<b;++I){let y=S[I],L=y.start,z=y.count;for(let P=L,B=L+z;P<B;P+=3)R(e.getX(P+0)),R(e.getX(P+1)),R(e.getX(P+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new vn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,p=n.count;f<p;f++)n.setXYZ(f,0,0,0);let s=new A,r=new A,a=new A,o=new A,l=new A,c=new A,h=new A,u=new A;if(e)for(let f=0,p=e.count;f<p;f+=3){let g=e.getX(f+0),x=e.getX(f+1),m=e.getX(f+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,x),a.fromBufferAttribute(t,m),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,p=t.count;f<p;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Ut.fromBufferAttribute(e,t),Ut.normalize(),e.setXYZ(t,Ut.x,Ut.y,Ut.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,u=o.normalized,f=new c.constructor(l.length*h),p=0,g=0;for(let x=0,m=l.length;x<m;x++){o.isInterleavedBufferAttribute?p=l[x]*o.data.stride+o.offset:p=l[x]*h;for(let d=0;d<h;d++)f[g++]=c[p++]}return new vn(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let f=c[h],p=e(f,n);l.push(p)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let p=c[u];h.push(p.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,p=u.length;f<p;f++)h.push(u[f].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ph=new wt,Ni=new ur,$r=new Rs,Ih=new A,Gr=new A,qr=new A,Wr=new A,Ro=new A,Xr=new A,zh=new A,Yr=new A,de=class extends Zt{constructor(e=new Jt,t=new It){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){Xr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&(Ro.fromBufferAttribute(u,e),a?Xr.addScaledVector(Ro,h):Xr.addScaledVector(Ro.sub(t),h))}t.add(Xr)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),$r.copy(n.boundingSphere),$r.applyMatrix4(r),Ni.copy(e.ray).recast(e.near),!($r.containsPoint(Ni.origin)===!1&&(Ni.intersectSphere($r,Ih)===null||Ni.origin.distanceToSquared(Ih)>(e.far-e.near)**2))&&(Ph.copy(r).invert(),Ni.copy(e.ray).applyMatrix4(Ph),!(n.boundingBox!==null&&Ni.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ni)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,x=f.length;g<x;g++){let m=f[g],d=a[m.materialIndex],S=Math.max(m.start,p.start),w=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let v=S,C=w;v<C;v+=3){let E=o.getX(v),R=o.getX(v+1),I=o.getX(v+2);s=Zr(this,d,e,n,c,h,u,E,R,I),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,p.start),x=Math.min(o.count,p.start+p.count);for(let m=g,d=x;m<d;m+=3){let S=o.getX(m),w=o.getX(m+1),v=o.getX(m+2);s=Zr(this,a,e,n,c,h,u,S,w,v),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,x=f.length;g<x;g++){let m=f[g],d=a[m.materialIndex],S=Math.max(m.start,p.start),w=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let v=S,C=w;v<C;v+=3){let E=v,R=v+1,I=v+2;s=Zr(this,d,e,n,c,h,u,E,R,I),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,p.start),x=Math.min(l.count,p.start+p.count);for(let m=g,d=x;m<d;m+=3){let S=m,w=m+1,v=m+2;s=Zr(this,a,e,n,c,h,u,S,w,v),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function Uf(i,e,t,n,s,r,a,o){let l;if(e.side===Yt?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===Mi,o),l===null)return null;Yr.copy(o),Yr.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Yr);return c<t.near||c>t.far?null:{distance:c,point:Yr.clone(),object:i}}function Zr(i,e,t,n,s,r,a,o,l,c){i.getVertexPosition(o,Gr),i.getVertexPosition(l,qr),i.getVertexPosition(c,Wr);let h=Uf(i,e,t,n,Gr,qr,Wr,zh);if(h){let u=new A;$i.getBarycoord(zh,Gr,qr,Wr,u),s&&(h.uv=$i.getInterpolatedAttribute(s,o,l,c,u,new Re)),r&&(h.uv1=$i.getInterpolatedAttribute(r,o,l,c,u,new Re)),a&&(h.normal=$i.getInterpolatedAttribute(a,o,l,c,u,new A),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new A,materialIndex:0};$i.getNormal(Gr,qr,Wr,f.normal),h.face=f,h.barycoord=u}return h}var Ye=class i extends Jt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],f=0,p=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,s,a,2),g("x","z","y",1,-1,e,n,-t,s,a,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new ft(c,3)),this.setAttribute("normal",new ft(h,3)),this.setAttribute("uv",new ft(u,2));function g(x,m,d,S,w,v,C,E,R,I,b){let y=v/R,L=C/I,z=v/2,P=C/2,B=E/2,q=R+1,F=I+1,X=0,H=0,ne=new A;for(let ae=0;ae<F;ae++){let _e=ae*L-P;for(let De=0;De<q;De++){let at=De*y-z;ne[x]=at*S,ne[m]=_e*w,ne[d]=B,c.push(ne.x,ne.y,ne.z),ne[x]=0,ne[m]=0,ne[d]=E>0?1:-1,h.push(ne.x,ne.y,ne.z),u.push(De/R),u.push(1-ae/I),X+=1}}for(let ae=0;ae<I;ae++)for(let _e=0;_e<R;_e++){let De=f+_e+q*ae,at=f+_e+q*(ae+1),Y=f+(_e+1)+q*(ae+1),ee=f+(_e+1)+q*ae;l.push(De,at,ee),l.push(at,Y,ee),H+=6}o.addGroup(p,H,b),p+=H,f+=X}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Cs(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function Kt(i){let e={};for(let t=0;t<i.length;t++){let n=Cs(i[t]);for(let s in n)e[s]=n[s]}return e}function Nf(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Iu(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:st.workingColorSpace}var Of={clone:Cs,merge:Kt},Ff=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Bf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,On=class extends Si{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ff,this.fragmentShader=Bf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Cs(e.uniforms),this.uniformsGroups=Nf(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},ga=class extends Zt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new wt,this.projectionMatrix=new wt,this.projectionMatrixInverse=new wt,this.coordinateSystem=Qn}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},vi=new A,Dh=new Re,kh=new Re,Ot=class extends ga{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=hr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ir*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return hr*2*Math.atan(Math.tan(ir*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){vi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(vi.x,vi.y).multiplyScalar(-e/vi.z),vi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(vi.x,vi.y).multiplyScalar(-e/vi.z)}getViewSize(e,t){return this.getViewBounds(e,Dh,kh),t.subVectors(kh,Dh)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ir*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},ps=-90,ms=1,Ll=class extends Zt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ot(ps,ms,e,t);s.layers=this.layers,this.add(s);let r=new Ot(ps,ms,e,t);r.layers=this.layers,this.add(r);let a=new Ot(ps,ms,e,t);a.layers=this.layers,this.add(a);let o=new Ot(ps,ms,e,t);o.layers=this.layers,this.add(o);let l=new Ot(ps,ms,e,t);l.layers=this.layers,this.add(l);let c=new Ot(ps,ms,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===Qn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===ha)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,a),e.setRenderTarget(n,2,s),e.render(t,o),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,c),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(u,f,p),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},xa=class extends hn{constructor(e,t,n,s,r,a,o,l,c,h){e=e!==void 0?e:[],t=t!==void 0?t:Ss,super(e,t,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Pl=class extends ni{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new xa(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Nn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ye(5,5,5),r=new On({name:"CubemapFromEquirect",uniforms:Cs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Yt,blending:_i});r.uniforms.tEquirect.value=t;let a=new de(s,r),o=t.minFilter;return t.minFilter===Wi&&(t.minFilter=Nn),new Ll(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,s){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},Co=new A,Hf=new A,Vf=new Ve,Jn=class{constructor(e=new A(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Co.subVectors(n,t).cross(Hf.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Co),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Vf.getNormalMatrix(e),s=this.coplanarPoint(Co).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Oi=new Rs,Jr=new A,fr=class{constructor(e=new Jn,t=new Jn,n=new Jn,s=new Jn,r=new Jn,a=new Jn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Qn){let n=this.planes,s=e.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],h=s[5],u=s[6],f=s[7],p=s[8],g=s[9],x=s[10],m=s[11],d=s[12],S=s[13],w=s[14],v=s[15];if(n[0].setComponents(l-r,f-c,m-p,v-d).normalize(),n[1].setComponents(l+r,f+c,m+p,v+d).normalize(),n[2].setComponents(l+a,f+h,m+g,v+S).normalize(),n[3].setComponents(l-a,f-h,m-g,v-S).normalize(),n[4].setComponents(l-o,f-u,m-x,v-w).normalize(),t===Qn)n[5].setComponents(l+o,f+u,m+x,v+w).normalize();else if(t===ha)n[5].setComponents(o,u,x,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Oi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Oi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Oi)}intersectsSprite(e){return Oi.center.set(0,0,0),Oi.radius=.7071067811865476,Oi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Oi)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Jr.x=s.normal.x>0?e.max.x:e.min.x,Jr.y=s.normal.y>0?e.max.y:e.min.y,Jr.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Jr)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function zu(){let i=null,e=!1,t=null,n=null;function s(r,a){t(r,a),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function $f(i){let e=new WeakMap;function t(o,l){let c=o.array,h=o.usage,u=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,h),o.onUploadCallback();let p;if(c instanceof Float32Array)p=i.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=i.SHORT;else if(c instanceof Uint32Array)p=i.UNSIGNED_INT;else if(c instanceof Int32Array)p=i.INT;else if(c instanceof Int8Array)p=i.BYTE;else if(c instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,o),u.length===0)i.bufferSubData(c,0,h);else{u.sort((p,g)=>p.start-g.start);let f=0;for(let p=1;p<u.length;p++){let g=u[f],x=u[p];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++f,u[f]=x)}u.length=f+1;for(let p=0,g=u.length;p<g;p++){let x=u[p];i.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var Ct=class i extends Jt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=e/o,f=t/l,p=[],g=[],x=[],m=[];for(let d=0;d<h;d++){let S=d*f-a;for(let w=0;w<c;w++){let v=w*u-r;g.push(v,-S,0),x.push(0,0,1),m.push(w/o),m.push(1-d/l)}}for(let d=0;d<l;d++)for(let S=0;S<o;S++){let w=S+c*d,v=S+c*(d+1),C=S+1+c*(d+1),E=S+1+c*d;p.push(w,v,E),p.push(v,C,E)}this.setIndex(p),this.setAttribute("position",new ft(g,3)),this.setAttribute("normal",new ft(x,3)),this.setAttribute("uv",new ft(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Gf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,qf=`#ifdef USE_ALPHAHASH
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
#endif`,Wf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Xf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Yf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Zf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Jf=`#ifdef USE_AOMAP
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
#endif`,jf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Kf=`#ifdef USE_BATCHING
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
#endif`,Qf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ep=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,tp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,np=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ip=`#ifdef USE_IRIDESCENCE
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
#endif`,sp=`#ifdef USE_BUMPMAP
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
#endif`,rp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ap=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,op=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,lp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,cp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,hp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,up=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,dp=`#if defined( USE_COLOR_ALPHA )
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
#endif`,fp=`#define PI 3.141592653589793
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
} // validated`,pp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,mp=`vec3 transformedNormal = objectNormal;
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
#endif`,gp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,xp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,vp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,yp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,_p="gl_FragColor = linearToOutputTexel( gl_FragColor );",bp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Mp=`#ifdef USE_ENVMAP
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
#endif`,wp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Sp=`#ifdef USE_ENVMAP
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
#endif`,Ep=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Tp=`#ifdef USE_ENVMAP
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
#endif`,Ap=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Rp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Cp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Lp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Pp=`#ifdef USE_GRADIENTMAP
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
}`,Ip=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,zp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Dp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,kp=`uniform bool receiveShadow;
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
#endif`,Up=`#ifdef USE_ENVMAP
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
#endif`,Np=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Op=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Fp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Bp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Hp=`PhysicalMaterial material;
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
#endif`,Vp=`struct PhysicalMaterial {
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
}`,$p=`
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
#endif`,Gp=`#if defined( RE_IndirectDiffuse )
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
#endif`,qp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Wp=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Xp=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Yp=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Zp=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Jp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,jp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Kp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Qp=`#if defined( USE_POINTS_UV )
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
#endif`,em=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,tm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,nm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,im=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,sm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,rm=`#ifdef USE_MORPHTARGETS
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
#endif`,am=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,om=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,lm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,cm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,hm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,um=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,dm=`#ifdef USE_NORMALMAP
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
#endif`,fm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,pm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,mm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,gm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,xm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,vm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,ym=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,_m=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,bm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Mm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,wm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Sm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Em=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Tm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Am=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Rm=`float getShadowMask() {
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
}`,Cm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Lm=`#ifdef USE_SKINNING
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
#endif`,Pm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Im=`#ifdef USE_SKINNING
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
#endif`,zm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Dm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,km=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Um=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Nm=`#ifdef USE_TRANSMISSION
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
#endif`,Om=`#ifdef USE_TRANSMISSION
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
#endif`,Fm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Bm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Hm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Vm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,$m=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Gm=`uniform sampler2D t2D;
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
}`,qm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Wm=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Xm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ym=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Zm=`#include <common>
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
}`,Jm=`#if DEPTH_PACKING == 3200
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
}`,jm=`#define DISTANCE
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
}`,Km=`#define DISTANCE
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
}`,Qm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,eg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,tg=`uniform float scale;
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
}`,ng=`uniform vec3 diffuse;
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
}`,ig=`#include <common>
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
}`,sg=`uniform vec3 diffuse;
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
}`,rg=`#define LAMBERT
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
}`,ag=`#define LAMBERT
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
}`,og=`#define MATCAP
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
}`,lg=`#define MATCAP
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
}`,cg=`#define NORMAL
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
}`,hg=`#define NORMAL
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
}`,ug=`#define PHONG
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
}`,dg=`#define PHONG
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
}`,fg=`#define STANDARD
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
}`,pg=`#define STANDARD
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
}`,mg=`#define TOON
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
}`,gg=`#define TOON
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
}`,xg=`uniform float size;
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
}`,vg=`uniform vec3 diffuse;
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
}`,yg=`#include <common>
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
}`,_g=`uniform vec3 color;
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
}`,bg=`uniform float rotation;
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
}`,Mg=`uniform vec3 diffuse;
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
}`,Xe={alphahash_fragment:Gf,alphahash_pars_fragment:qf,alphamap_fragment:Wf,alphamap_pars_fragment:Xf,alphatest_fragment:Yf,alphatest_pars_fragment:Zf,aomap_fragment:Jf,aomap_pars_fragment:jf,batching_pars_vertex:Kf,batching_vertex:Qf,begin_vertex:ep,beginnormal_vertex:tp,bsdfs:np,iridescence_fragment:ip,bumpmap_pars_fragment:sp,clipping_planes_fragment:rp,clipping_planes_pars_fragment:ap,clipping_planes_pars_vertex:op,clipping_planes_vertex:lp,color_fragment:cp,color_pars_fragment:hp,color_pars_vertex:up,color_vertex:dp,common:fp,cube_uv_reflection_fragment:pp,defaultnormal_vertex:mp,displacementmap_pars_vertex:gp,displacementmap_vertex:xp,emissivemap_fragment:vp,emissivemap_pars_fragment:yp,colorspace_fragment:_p,colorspace_pars_fragment:bp,envmap_fragment:Mp,envmap_common_pars_fragment:wp,envmap_pars_fragment:Sp,envmap_pars_vertex:Ep,envmap_physical_pars_fragment:Up,envmap_vertex:Tp,fog_vertex:Ap,fog_pars_vertex:Rp,fog_fragment:Cp,fog_pars_fragment:Lp,gradientmap_pars_fragment:Pp,lightmap_pars_fragment:Ip,lights_lambert_fragment:zp,lights_lambert_pars_fragment:Dp,lights_pars_begin:kp,lights_toon_fragment:Np,lights_toon_pars_fragment:Op,lights_phong_fragment:Fp,lights_phong_pars_fragment:Bp,lights_physical_fragment:Hp,lights_physical_pars_fragment:Vp,lights_fragment_begin:$p,lights_fragment_maps:Gp,lights_fragment_end:qp,logdepthbuf_fragment:Wp,logdepthbuf_pars_fragment:Xp,logdepthbuf_pars_vertex:Yp,logdepthbuf_vertex:Zp,map_fragment:Jp,map_pars_fragment:jp,map_particle_fragment:Kp,map_particle_pars_fragment:Qp,metalnessmap_fragment:em,metalnessmap_pars_fragment:tm,morphinstance_vertex:nm,morphcolor_vertex:im,morphnormal_vertex:sm,morphtarget_pars_vertex:rm,morphtarget_vertex:am,normal_fragment_begin:om,normal_fragment_maps:lm,normal_pars_fragment:cm,normal_pars_vertex:hm,normal_vertex:um,normalmap_pars_fragment:dm,clearcoat_normal_fragment_begin:fm,clearcoat_normal_fragment_maps:pm,clearcoat_pars_fragment:mm,iridescence_pars_fragment:gm,opaque_fragment:xm,packing:vm,premultiplied_alpha_fragment:ym,project_vertex:_m,dithering_fragment:bm,dithering_pars_fragment:Mm,roughnessmap_fragment:wm,roughnessmap_pars_fragment:Sm,shadowmap_pars_fragment:Em,shadowmap_pars_vertex:Tm,shadowmap_vertex:Am,shadowmask_pars_fragment:Rm,skinbase_vertex:Cm,skinning_pars_vertex:Lm,skinning_vertex:Pm,skinnormal_vertex:Im,specularmap_fragment:zm,specularmap_pars_fragment:Dm,tonemapping_fragment:km,tonemapping_pars_fragment:Um,transmission_fragment:Nm,transmission_pars_fragment:Om,uv_pars_fragment:Fm,uv_pars_vertex:Bm,uv_vertex:Hm,worldpos_vertex:Vm,background_vert:$m,background_frag:Gm,backgroundCube_vert:qm,backgroundCube_frag:Wm,cube_vert:Xm,cube_frag:Ym,depth_vert:Zm,depth_frag:Jm,distanceRGBA_vert:jm,distanceRGBA_frag:Km,equirect_vert:Qm,equirect_frag:eg,linedashed_vert:tg,linedashed_frag:ng,meshbasic_vert:ig,meshbasic_frag:sg,meshlambert_vert:rg,meshlambert_frag:ag,meshmatcap_vert:og,meshmatcap_frag:lg,meshnormal_vert:cg,meshnormal_frag:hg,meshphong_vert:ug,meshphong_frag:dg,meshphysical_vert:fg,meshphysical_frag:pg,meshtoon_vert:mg,meshtoon_frag:gg,points_vert:xg,points_frag:vg,shadow_vert:yg,shadow_frag:_g,sprite_vert:bg,sprite_frag:Mg},re={common:{diffuse:{value:new $e(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ve},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ve}},envmap:{envMap:{value:null},envMapRotation:{value:new Ve},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ve}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ve}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ve},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ve},normalScale:{value:new Re(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ve},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ve}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ve}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ve}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new $e(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new $e(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0},uvTransform:{value:new Ve}},sprite:{diffuse:{value:new $e(16777215)},opacity:{value:1},center:{value:new Re(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ve},alphaMap:{value:null},alphaMapTransform:{value:new Ve},alphaTest:{value:0}}},Un={basic:{uniforms:Kt([re.common,re.specularmap,re.envmap,re.aomap,re.lightmap,re.fog]),vertexShader:Xe.meshbasic_vert,fragmentShader:Xe.meshbasic_frag},lambert:{uniforms:Kt([re.common,re.specularmap,re.envmap,re.aomap,re.lightmap,re.emissivemap,re.bumpmap,re.normalmap,re.displacementmap,re.fog,re.lights,{emissive:{value:new $e(0)}}]),vertexShader:Xe.meshlambert_vert,fragmentShader:Xe.meshlambert_frag},phong:{uniforms:Kt([re.common,re.specularmap,re.envmap,re.aomap,re.lightmap,re.emissivemap,re.bumpmap,re.normalmap,re.displacementmap,re.fog,re.lights,{emissive:{value:new $e(0)},specular:{value:new $e(1118481)},shininess:{value:30}}]),vertexShader:Xe.meshphong_vert,fragmentShader:Xe.meshphong_frag},standard:{uniforms:Kt([re.common,re.envmap,re.aomap,re.lightmap,re.emissivemap,re.bumpmap,re.normalmap,re.displacementmap,re.roughnessmap,re.metalnessmap,re.fog,re.lights,{emissive:{value:new $e(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Xe.meshphysical_vert,fragmentShader:Xe.meshphysical_frag},toon:{uniforms:Kt([re.common,re.aomap,re.lightmap,re.emissivemap,re.bumpmap,re.normalmap,re.displacementmap,re.gradientmap,re.fog,re.lights,{emissive:{value:new $e(0)}}]),vertexShader:Xe.meshtoon_vert,fragmentShader:Xe.meshtoon_frag},matcap:{uniforms:Kt([re.common,re.bumpmap,re.normalmap,re.displacementmap,re.fog,{matcap:{value:null}}]),vertexShader:Xe.meshmatcap_vert,fragmentShader:Xe.meshmatcap_frag},points:{uniforms:Kt([re.points,re.fog]),vertexShader:Xe.points_vert,fragmentShader:Xe.points_frag},dashed:{uniforms:Kt([re.common,re.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Xe.linedashed_vert,fragmentShader:Xe.linedashed_frag},depth:{uniforms:Kt([re.common,re.displacementmap]),vertexShader:Xe.depth_vert,fragmentShader:Xe.depth_frag},normal:{uniforms:Kt([re.common,re.bumpmap,re.normalmap,re.displacementmap,{opacity:{value:1}}]),vertexShader:Xe.meshnormal_vert,fragmentShader:Xe.meshnormal_frag},sprite:{uniforms:Kt([re.sprite,re.fog]),vertexShader:Xe.sprite_vert,fragmentShader:Xe.sprite_frag},background:{uniforms:{uvTransform:{value:new Ve},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Xe.background_vert,fragmentShader:Xe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ve}},vertexShader:Xe.backgroundCube_vert,fragmentShader:Xe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Xe.cube_vert,fragmentShader:Xe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Xe.equirect_vert,fragmentShader:Xe.equirect_frag},distanceRGBA:{uniforms:Kt([re.common,re.displacementmap,{referencePosition:{value:new A},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Xe.distanceRGBA_vert,fragmentShader:Xe.distanceRGBA_frag},shadow:{uniforms:Kt([re.lights,re.fog,{color:{value:new $e(0)},opacity:{value:1}}]),vertexShader:Xe.shadow_vert,fragmentShader:Xe.shadow_frag}};Un.physical={uniforms:Kt([Un.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ve},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ve},clearcoatNormalScale:{value:new Re(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ve},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ve},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ve},sheen:{value:0},sheenColor:{value:new $e(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ve},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ve},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ve},transmissionSamplerSize:{value:new Re},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ve},attenuationDistance:{value:0},attenuationColor:{value:new $e(0)},specularColor:{value:new $e(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ve},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ve},anisotropyVector:{value:new Re},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ve}}]),vertexShader:Xe.meshphysical_vert,fragmentShader:Xe.meshphysical_frag};var jr={r:0,b:0,g:0},Fi=new yn,wg=new wt;function Sg(i,e,t,n,s,r,a){let o=new $e(0),l=r===!0?0:1,c,h,u=null,f=0,p=null;function g(S){let w=S.isScene===!0?S.background:null;return w&&w.isTexture&&(w=(S.backgroundBlurriness>0?t:e).get(w)),w}function x(S){let w=!1,v=g(S);v===null?d(o,l):v&&v.isColor&&(d(v,1),w=!0);let C=i.xr.getEnvironmentBlendMode();C==="additive"?n.buffers.color.setClear(0,0,0,1,a):C==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||w)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(S,w){let v=g(w);v&&(v.isCubeTexture||v.mapping===Oa)?(h===void 0&&(h=new de(new Ye(1,1,1),new On({name:"BackgroundCubeMaterial",uniforms:Cs(Un.backgroundCube.uniforms),vertexShader:Un.backgroundCube.vertexShader,fragmentShader:Un.backgroundCube.fragmentShader,side:Yt,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(C,E,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Fi.copy(w.backgroundRotation),Fi.x*=-1,Fi.y*=-1,Fi.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Fi.y*=-1,Fi.z*=-1),h.material.uniforms.envMap.value=v,h.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(wg.makeRotationFromEuler(Fi)),h.material.toneMapped=st.getTransfer(v.colorSpace)!==ut,(u!==v||f!==v.version||p!==i.toneMapping)&&(h.material.needsUpdate=!0,u=v,f=v.version,p=i.toneMapping),h.layers.enableAll(),S.unshift(h,h.geometry,h.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new de(new Ct(2,2),new On({name:"BackgroundMaterial",uniforms:Cs(Un.background.uniforms),vertexShader:Un.background.vertexShader,fragmentShader:Un.background.fragmentShader,side:Mi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.toneMapped=st.getTransfer(v.colorSpace)!==ut,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(u!==v||f!==v.version||p!==i.toneMapping)&&(c.material.needsUpdate=!0,u=v,f=v.version,p=i.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null))}function d(S,w){S.getRGB(jr,Iu(i)),n.buffers.color.setClear(jr.r,jr.g,jr.b,w,a)}return{getClearColor:function(){return o},setClearColor:function(S,w=1){o.set(S),l=w,d(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(S){l=S,d(o,l)},render:x,addToRenderList:m}}function Eg(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,a=!1;function o(y,L,z,P,B){let q=!1,F=u(P,z,L);r!==F&&(r=F,c(r.object)),q=p(y,P,z,B),q&&g(y,P,z,B),B!==null&&e.update(B,i.ELEMENT_ARRAY_BUFFER),(q||a)&&(a=!1,v(y,L,z,P),B!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(B).buffer))}function l(){return i.createVertexArray()}function c(y){return i.bindVertexArray(y)}function h(y){return i.deleteVertexArray(y)}function u(y,L,z){let P=z.wireframe===!0,B=n[y.id];B===void 0&&(B={},n[y.id]=B);let q=B[L.id];q===void 0&&(q={},B[L.id]=q);let F=q[P];return F===void 0&&(F=f(l()),q[P]=F),F}function f(y){let L=[],z=[],P=[];for(let B=0;B<t;B++)L[B]=0,z[B]=0,P[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:z,attributeDivisors:P,object:y,attributes:{},index:null}}function p(y,L,z,P){let B=r.attributes,q=L.attributes,F=0,X=z.getAttributes();for(let H in X)if(X[H].location>=0){let ae=B[H],_e=q[H];if(_e===void 0&&(H==="instanceMatrix"&&y.instanceMatrix&&(_e=y.instanceMatrix),H==="instanceColor"&&y.instanceColor&&(_e=y.instanceColor)),ae===void 0||ae.attribute!==_e||_e&&ae.data!==_e.data)return!0;F++}return r.attributesNum!==F||r.index!==P}function g(y,L,z,P){let B={},q=L.attributes,F=0,X=z.getAttributes();for(let H in X)if(X[H].location>=0){let ae=q[H];ae===void 0&&(H==="instanceMatrix"&&y.instanceMatrix&&(ae=y.instanceMatrix),H==="instanceColor"&&y.instanceColor&&(ae=y.instanceColor));let _e={};_e.attribute=ae,ae&&ae.data&&(_e.data=ae.data),B[H]=_e,F++}r.attributes=B,r.attributesNum=F,r.index=P}function x(){let y=r.newAttributes;for(let L=0,z=y.length;L<z;L++)y[L]=0}function m(y){d(y,0)}function d(y,L){let z=r.newAttributes,P=r.enabledAttributes,B=r.attributeDivisors;z[y]=1,P[y]===0&&(i.enableVertexAttribArray(y),P[y]=1),B[y]!==L&&(i.vertexAttribDivisor(y,L),B[y]=L)}function S(){let y=r.newAttributes,L=r.enabledAttributes;for(let z=0,P=L.length;z<P;z++)L[z]!==y[z]&&(i.disableVertexAttribArray(z),L[z]=0)}function w(y,L,z,P,B,q,F){F===!0?i.vertexAttribIPointer(y,L,z,B,q):i.vertexAttribPointer(y,L,z,P,B,q)}function v(y,L,z,P){x();let B=P.attributes,q=z.getAttributes(),F=L.defaultAttributeValues;for(let X in q){let H=q[X];if(H.location>=0){let ne=B[X];if(ne===void 0&&(X==="instanceMatrix"&&y.instanceMatrix&&(ne=y.instanceMatrix),X==="instanceColor"&&y.instanceColor&&(ne=y.instanceColor)),ne!==void 0){let ae=ne.normalized,_e=ne.itemSize,De=e.get(ne);if(De===void 0)continue;let at=De.buffer,Y=De.type,ee=De.bytesPerElement,ve=Y===i.INT||Y===i.UNSIGNED_INT||ne.gpuType===dc;if(ne.isInterleavedBufferAttribute){let se=ne.data,Ce=se.stride,ze=ne.offset;if(se.isInstancedInterleavedBuffer){for(let Fe=0;Fe<H.locationSize;Fe++)d(H.location+Fe,se.meshPerAttribute);y.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=se.meshPerAttribute*se.count)}else for(let Fe=0;Fe<H.locationSize;Fe++)m(H.location+Fe);i.bindBuffer(i.ARRAY_BUFFER,at);for(let Fe=0;Fe<H.locationSize;Fe++)w(H.location+Fe,_e/H.locationSize,Y,ae,Ce*ee,(ze+_e/H.locationSize*Fe)*ee,ve)}else{if(ne.isInstancedBufferAttribute){for(let se=0;se<H.locationSize;se++)d(H.location+se,ne.meshPerAttribute);y.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=ne.meshPerAttribute*ne.count)}else for(let se=0;se<H.locationSize;se++)m(H.location+se);i.bindBuffer(i.ARRAY_BUFFER,at);for(let se=0;se<H.locationSize;se++)w(H.location+se,_e/H.locationSize,Y,ae,_e*ee,_e/H.locationSize*se*ee,ve)}}else if(F!==void 0){let ae=F[X];if(ae!==void 0)switch(ae.length){case 2:i.vertexAttrib2fv(H.location,ae);break;case 3:i.vertexAttrib3fv(H.location,ae);break;case 4:i.vertexAttrib4fv(H.location,ae);break;default:i.vertexAttrib1fv(H.location,ae)}}}}S()}function C(){I();for(let y in n){let L=n[y];for(let z in L){let P=L[z];for(let B in P)h(P[B].object),delete P[B];delete L[z]}delete n[y]}}function E(y){if(n[y.id]===void 0)return;let L=n[y.id];for(let z in L){let P=L[z];for(let B in P)h(P[B].object),delete P[B];delete L[z]}delete n[y.id]}function R(y){for(let L in n){let z=n[L];if(z[y.id]===void 0)continue;let P=z[y.id];for(let B in P)h(P[B].object),delete P[B];delete z[y.id]}}function I(){b(),a=!0,r!==s&&(r=s,c(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:I,resetDefaultState:b,dispose:C,releaseStatesOfGeometry:E,releaseStatesOfProgram:R,initAttributes:x,enableAttribute:m,disableUnusedAttributes:S}}function Tg(i,e,t){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),t.update(h,n,1)}function a(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),t.update(h,n,u))}function o(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let p=0;for(let g=0;g<u;g++)p+=h[g];t.update(p,n,1)}function l(c,h,u,f){if(u===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<c.length;g++)a(c[g],h[g],f[g]);else{p.multiDrawArraysInstancedWEBGL(n,c,0,h,0,f,0,u);let g=0;for(let x=0;x<u;x++)g+=h[x]*f[x];t.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function Ag(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let R=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(R){return!(R!==An&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(R){let I=R===xr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(R!==ti&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==Kn&&!I)}function l(R){if(R==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.logarithmicDepthBuffer===!0,f=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),d=i.getParameter(i.MAX_VERTEX_ATTRIBS),S=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),w=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),C=g>0,E=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:f,maxTextures:p,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:d,maxVertexUniforms:S,maxVaryings:w,maxFragmentUniforms:v,vertexTextures:C,maxSamples:E}}function Rg(i){let e=this,t=null,n=0,s=!1,r=!1,a=new Jn,o=new Ve,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let p=u.length!==0||f||n!==0||s;return s=f,n=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,p){let g=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,d=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let S=r?0:n,w=S*4,v=d.clippingState||null;l.value=v,v=h(g,f,w,p);for(let C=0;C!==w;++C)v[C]=t[C];d.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,f,p,g){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=l.value,g!==!0||m===null){let d=p+x*4,S=f.matrixWorldInverse;o.getNormalMatrix(S),(m===null||m.length<d)&&(m=new Float32Array(d));for(let w=0,v=p;w!==x;++w,v+=4)a.copy(u[w]).applyMatrix4(S,o),a.normal.toArray(m,v),m[v+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}function Cg(i){let e=new WeakMap;function t(a,o){return o===jo?a.mapping=Ss:o===Ko&&(a.mapping=Es),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===jo||o===Ko)if(e.has(a)){let l=e.get(a).texture;return t(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new Pl(l.height);return c.fromEquirectangularTexture(i,a),e.set(a,c),a.addEventListener("dispose",s),t(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var va=class extends ga{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},vs=4,Uh=[.125,.215,.35,.446,.526,.582],Gi=20,Lo=new va,Nh=new $e,Po=null,Io=0,zo=0,Do=!1,Hi=(1+Math.sqrt(5))/2,gs=1/Hi,Oh=[new A(-Hi,gs,0),new A(Hi,gs,0),new A(-gs,0,Hi),new A(gs,0,Hi),new A(0,Hi,-gs),new A(0,Hi,gs),new A(-1,1,-1),new A(1,1,-1),new A(-1,1,1),new A(1,1,1)],Ls=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100){Po=this._renderer.getRenderTarget(),Io=this._renderer.getActiveCubeFace(),zo=this._renderer.getActiveMipmapLevel(),Do=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Hh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Bh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Po,Io,zo),this._renderer.xr.enabled=Do,e.scissorTest=!1,Kr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ss||e.mapping===Es?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Po=this._renderer.getRenderTarget(),Io=this._renderer.getActiveCubeFace(),zo=this._renderer.getActiveMipmapLevel(),Do=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Nn,minFilter:Nn,generateMipmaps:!1,type:xr,format:An,colorSpace:ks,depthBuffer:!1},s=Fh(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Fh(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Lg(r)),this._blurMaterial=Pg(r,e,t)}return s}_compileMaterial(e){let t=new de(this._lodPlanes[0],e);this._renderer.compile(t,Lo)}_sceneToCubeUV(e,t,n,s){let o=new Ot(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(Nh),h.toneMapping=bi,h.autoClear=!1;let p=new It({name:"PMREM.Background",side:Yt,depthWrite:!1,depthTest:!1}),g=new de(new Ye,p),x=!1,m=e.background;m?m.isColor&&(p.color.copy(m),e.background=null,x=!0):(p.color.copy(Nh),x=!0);for(let d=0;d<6;d++){let S=d%3;S===0?(o.up.set(0,l[d],0),o.lookAt(c[d],0,0)):S===1?(o.up.set(0,0,l[d]),o.lookAt(0,c[d],0)):(o.up.set(0,l[d],0),o.lookAt(0,0,c[d]));let w=this._cubeSize;Kr(s,S*w,d>2?w:0,w,w),h.setRenderTarget(s),x&&h.render(g,o),h.render(e,o)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=f,h.autoClear=u,e.background=m}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===Ss||e.mapping===Es;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Hh()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Bh());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new de(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;let l=this._cubeSize;Kr(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(a,Lo)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Oh[(s-r-1)%Oh.length];this._blur(e,r-1,r,a,o)}t.autoClear=n}_blur(e,t,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,s,"latitudinal",r),this._halfBlur(a,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new de(this._lodPlanes[s],c),f=c.uniforms,p=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*Gi-1),x=r/g,m=isFinite(r)?1+Math.floor(h*x):Gi;m>Gi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Gi}`);let d=[],S=0;for(let R=0;R<Gi;++R){let I=R/x,b=Math.exp(-I*I/2);d.push(b),R===0?S+=b:R<m&&(S+=2*b)}for(let R=0;R<d.length;R++)d[R]=d[R]/S;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=d,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);let{_lodMax:w}=this;f.dTheta.value=g,f.mipInt.value=w-n;let v=this._sizeLods[s],C=3*v*(s>w-vs?s-w+vs:0),E=4*(this._cubeSize-v);Kr(t,C,E,3*v,2*v),l.setRenderTarget(t),l.render(u,Lo)}};function Lg(i){let e=[],t=[],n=[],s=i,r=i-vs+1+Uh.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);t.push(o);let l=1/o;a>i-vs?l=Uh[a-i+vs-1]:a===0&&(l=0),n.push(l);let c=1/(o-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],p=6,g=6,x=3,m=2,d=1,S=new Float32Array(x*g*p),w=new Float32Array(m*g*p),v=new Float32Array(d*g*p);for(let E=0;E<p;E++){let R=E%3*2/3-1,I=E>2?0:-1,b=[R,I,0,R+2/3,I,0,R+2/3,I+1,0,R,I,0,R+2/3,I+1,0,R,I+1,0];S.set(b,x*g*E),w.set(f,m*g*E);let y=[E,E,E,E,E,E];v.set(y,d*g*E)}let C=new Jt;C.setAttribute("position",new vn(S,x)),C.setAttribute("uv",new vn(w,m)),C.setAttribute("faceIndex",new vn(v,d)),e.push(C),s>vs&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Fh(i,e,t){let n=new ni(i,e,t);return n.texture.mapping=Oa,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Kr(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function Pg(i,e,t){let n=new Float32Array(Gi),s=new A(0,1,0);return new On({name:"SphericalGaussianBlur",defines:{n:Gi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:yc(),fragmentShader:`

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
		`,blending:_i,depthTest:!1,depthWrite:!1})}function Bh(){return new On({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:yc(),fragmentShader:`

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
		`,blending:_i,depthTest:!1,depthWrite:!1})}function Hh(){return new On({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:yc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:_i,depthTest:!1,depthWrite:!1})}function yc(){return`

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
	`}function Ig(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){let l=o.mapping,c=l===jo||l===Ko,h=l===Ss||l===Es;if(c||h){let u=e.get(o),f=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return t===null&&(t=new Ls(i)),u=c?t.fromEquirectangular(o,u):t.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),u.texture;if(u!==void 0)return u.texture;{let p=o.image;return c&&p&&p.height>0||h&&p&&s(p)?(t===null&&(t=new Ls(i)),u=c?t.fromEquirectangular(o):t.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function s(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function zg(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&tr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Dg(i,e,t,n){let s={},r=new WeakMap;function a(u){let f=u.target;f.index!==null&&e.remove(f.index);for(let g in f.attributes)e.remove(f.attributes[g]);for(let g in f.morphAttributes){let x=f.morphAttributes[g];for(let m=0,d=x.length;m<d;m++)e.remove(x[m])}f.removeEventListener("dispose",a),delete s[f.id];let p=r.get(f);p&&(e.remove(p),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function o(u,f){return s[f.id]===!0||(f.addEventListener("dispose",a),s[f.id]=!0,t.memory.geometries++),f}function l(u){let f=u.attributes;for(let g in f)e.update(f[g],i.ARRAY_BUFFER);let p=u.morphAttributes;for(let g in p){let x=p[g];for(let m=0,d=x.length;m<d;m++)e.update(x[m],i.ARRAY_BUFFER)}}function c(u){let f=[],p=u.index,g=u.attributes.position,x=0;if(p!==null){let S=p.array;x=p.version;for(let w=0,v=S.length;w<v;w+=3){let C=S[w+0],E=S[w+1],R=S[w+2];f.push(C,E,E,R,R,C)}}else if(g!==void 0){let S=g.array;x=g.version;for(let w=0,v=S.length/3-1;w<v;w+=3){let C=w+0,E=w+1,R=w+2;f.push(C,E,E,R,R,C)}}else return;let m=new(Lu(f)?ma:pa)(f,1);m.version=x;let d=r.get(u);d&&e.remove(d),r.set(u,m)}function h(u){let f=r.get(u);if(f){let p=u.index;p!==null&&f.version<p.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function kg(i,e,t){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,p){i.drawElements(n,p,r,f*a),t.update(p,n,1)}function c(f,p,g){g!==0&&(i.drawElementsInstanced(n,p,r,f*a,g),t.update(p,n,g))}function h(f,p,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,f,0,g);let m=0;for(let d=0;d<g;d++)m+=p[d];t.update(m,n,1)}function u(f,p,g,x){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let d=0;d<f.length;d++)c(f[d]/a,p[d],x[d]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,r,f,0,x,0,g);let d=0;for(let S=0;S<g;S++)d+=p[S]*x[S];t.update(d,n,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Ug(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Ng(i,e,t){let n=new WeakMap,s=new dt;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(o);if(f===void 0||f.count!==u){let b=function(){R.dispose(),n.delete(o),o.removeEventListener("dispose",b)};f!==void 0&&f.texture.dispose();let p=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],d=o.morphAttributes.normal||[],S=o.morphAttributes.color||[],w=0;p===!0&&(w=1),g===!0&&(w=2),x===!0&&(w=3);let v=o.attributes.position.count*w,C=1;v>e.maxTextureSize&&(C=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let E=new Float32Array(v*C*4*u),R=new fa(E,v,C,u);R.type=Kn,R.needsUpdate=!0;let I=w*4;for(let y=0;y<u;y++){let L=m[y],z=d[y],P=S[y],B=v*C*4*y;for(let q=0;q<L.count;q++){let F=q*I;p===!0&&(s.fromBufferAttribute(L,q),E[B+F+0]=s.x,E[B+F+1]=s.y,E[B+F+2]=s.z,E[B+F+3]=0),g===!0&&(s.fromBufferAttribute(z,q),E[B+F+4]=s.x,E[B+F+5]=s.y,E[B+F+6]=s.z,E[B+F+7]=0),x===!0&&(s.fromBufferAttribute(P,q),E[B+F+8]=s.x,E[B+F+9]=s.y,E[B+F+10]=s.z,E[B+F+11]=P.itemSize===4?s.w:1)}}f={count:u,texture:R,size:new Re(v,C)},n.set(o,f),o.addEventListener("dispose",b)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let p=0;for(let x=0;x<c.length;x++)p+=c[x];let g=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function Og(i,e,t,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=e.get(l,h);if(s.get(u)!==c&&(e.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return u}function a(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:a}}var ya=class extends hn{constructor(e,t,n,s,r,a,o,l,c,h=_s){if(h!==_s&&h!==As)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===_s&&(n=Xi),n===void 0&&h===As&&(n=Ts),super(null,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:Rn,this.minFilter=l!==void 0?l:Rn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Du=new hn,Vh=new ya(1,1),ku=new fa,Uu=new Cl,Nu=new xa,$h=[],Gh=[],qh=new Float32Array(16),Wh=new Float32Array(9),Xh=new Float32Array(4);function Ns(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=$h[s];if(r===void 0&&(r=new Float32Array(s),$h[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function zt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Dt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Ba(i,e){let t=Gh[e];t===void 0&&(t=new Int32Array(e),Gh[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Fg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Bg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(zt(t,e))return;i.uniform2fv(this.addr,e),Dt(t,e)}}function Hg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(zt(t,e))return;i.uniform3fv(this.addr,e),Dt(t,e)}}function Vg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(zt(t,e))return;i.uniform4fv(this.addr,e),Dt(t,e)}}function $g(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(zt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Dt(t,e)}else{if(zt(t,n))return;Xh.set(n),i.uniformMatrix2fv(this.addr,!1,Xh),Dt(t,n)}}function Gg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(zt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Dt(t,e)}else{if(zt(t,n))return;Wh.set(n),i.uniformMatrix3fv(this.addr,!1,Wh),Dt(t,n)}}function qg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(zt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Dt(t,e)}else{if(zt(t,n))return;qh.set(n),i.uniformMatrix4fv(this.addr,!1,qh),Dt(t,n)}}function Wg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Xg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(zt(t,e))return;i.uniform2iv(this.addr,e),Dt(t,e)}}function Yg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(zt(t,e))return;i.uniform3iv(this.addr,e),Dt(t,e)}}function Zg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(zt(t,e))return;i.uniform4iv(this.addr,e),Dt(t,e)}}function Jg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function jg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(zt(t,e))return;i.uniform2uiv(this.addr,e),Dt(t,e)}}function Kg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(zt(t,e))return;i.uniform3uiv(this.addr,e),Dt(t,e)}}function Qg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(zt(t,e))return;i.uniform4uiv(this.addr,e),Dt(t,e)}}function e0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Vh.compareFunction=Cu,r=Vh):r=Du,t.setTexture2D(e||r,s)}function t0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Uu,s)}function n0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Nu,s)}function i0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||ku,s)}function s0(i){switch(i){case 5126:return Fg;case 35664:return Bg;case 35665:return Hg;case 35666:return Vg;case 35674:return $g;case 35675:return Gg;case 35676:return qg;case 5124:case 35670:return Wg;case 35667:case 35671:return Xg;case 35668:case 35672:return Yg;case 35669:case 35673:return Zg;case 5125:return Jg;case 36294:return jg;case 36295:return Kg;case 36296:return Qg;case 35678:case 36198:case 36298:case 36306:case 35682:return e0;case 35679:case 36299:case 36307:return t0;case 35680:case 36300:case 36308:case 36293:return n0;case 36289:case 36303:case 36311:case 36292:return i0}}function r0(i,e){i.uniform1fv(this.addr,e)}function a0(i,e){let t=Ns(e,this.size,2);i.uniform2fv(this.addr,t)}function o0(i,e){let t=Ns(e,this.size,3);i.uniform3fv(this.addr,t)}function l0(i,e){let t=Ns(e,this.size,4);i.uniform4fv(this.addr,t)}function c0(i,e){let t=Ns(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function h0(i,e){let t=Ns(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function u0(i,e){let t=Ns(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function d0(i,e){i.uniform1iv(this.addr,e)}function f0(i,e){i.uniform2iv(this.addr,e)}function p0(i,e){i.uniform3iv(this.addr,e)}function m0(i,e){i.uniform4iv(this.addr,e)}function g0(i,e){i.uniform1uiv(this.addr,e)}function x0(i,e){i.uniform2uiv(this.addr,e)}function v0(i,e){i.uniform3uiv(this.addr,e)}function y0(i,e){i.uniform4uiv(this.addr,e)}function _0(i,e,t){let n=this.cache,s=e.length,r=Ba(t,s);zt(n,r)||(i.uniform1iv(this.addr,r),Dt(n,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||Du,r[a])}function b0(i,e,t){let n=this.cache,s=e.length,r=Ba(t,s);zt(n,r)||(i.uniform1iv(this.addr,r),Dt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Uu,r[a])}function M0(i,e,t){let n=this.cache,s=e.length,r=Ba(t,s);zt(n,r)||(i.uniform1iv(this.addr,r),Dt(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||Nu,r[a])}function w0(i,e,t){let n=this.cache,s=e.length,r=Ba(t,s);zt(n,r)||(i.uniform1iv(this.addr,r),Dt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||ku,r[a])}function S0(i){switch(i){case 5126:return r0;case 35664:return a0;case 35665:return o0;case 35666:return l0;case 35674:return c0;case 35675:return h0;case 35676:return u0;case 5124:case 35670:return d0;case 35667:case 35671:return f0;case 35668:case 35672:return p0;case 35669:case 35673:return m0;case 5125:return g0;case 36294:return x0;case 36295:return v0;case 36296:return y0;case 35678:case 36198:case 36298:case 36306:case 35682:return _0;case 35679:case 36299:case 36307:return b0;case 35680:case 36300:case 36308:case 36293:return M0;case 36289:case 36303:case 36311:case 36292:return w0}}var Il=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=s0(t.type)}},zl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=S0(t.type)}},Dl=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},ko=/(\w+)(\])?(\[|\.)?/g;function Yh(i,e){i.seq.push(e),i.map[e.id]=e}function E0(i,e,t){let n=i.name,s=n.length;for(ko.lastIndex=0;;){let r=ko.exec(n),a=ko.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Yh(t,c===void 0?new Il(o,i,e):new zl(o,i,e));break}else{let u=t.map[o];u===void 0&&(u=new Dl(o),Yh(t,u)),t=u}}}var Ms=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);E0(r,a,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function Zh(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var T0=37297,A0=0;function R0(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Jh=new Ve;function C0(i){st._getMatrix(Jh,st.workingColorSpace,i);let e=`mat3( ${Jh.elements.map(t=>t.toFixed(4))} )`;switch(st.getTransfer(i)){case Fa:return[e,"LinearTransferOETF"];case ut:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function jh(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+R0(i.getShaderSource(e),a)}else return s}function L0(i,e){let t=C0(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function P0(i,e){let t;switch(e){case Hd:t="Linear";break;case Vd:t="Reinhard";break;case $d:t="Cineon";break;case uc:t="ACESFilmic";break;case qd:t="AgX";break;case Wd:t="Neutral";break;case Gd:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Qr=new A;function I0(){st.getLuminanceCoefficients(Qr);let i=Qr.x.toFixed(4),e=Qr.y.toFixed(4),t=Qr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function z0(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(nr).join(`
`)}function D0(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function k0(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function nr(i){return i!==""}function Kh(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Qh(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var U0=/^[ \t]*#include +<([\w\d./]+)>/gm;function kl(i){return i.replace(U0,O0)}var N0=new Map;function O0(i,e){let t=Xe[e];if(t===void 0){let n=N0.get(e);if(n!==void 0)t=Xe[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return kl(t)}var F0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function eu(i){return i.replace(F0,B0)}function B0(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function tu(i){let e=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function H0(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===mu?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===hc?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Zn&&(e="SHADOWMAP_TYPE_VSM"),e}function V0(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Ss:case Es:e="ENVMAP_TYPE_CUBE";break;case Oa:e="ENVMAP_TYPE_CUBE_UV";break}return e}function $0(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Es:e="ENVMAP_MODE_REFRACTION";break}return e}function G0(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case gu:e="ENVMAP_BLENDING_MULTIPLY";break;case Fd:e="ENVMAP_BLENDING_MIX";break;case Bd:e="ENVMAP_BLENDING_ADD";break}return e}function q0(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:n,maxMip:t}}function W0(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=H0(t),c=V0(t),h=$0(t),u=G0(t),f=q0(t),p=z0(t),g=D0(r),x=s.createProgram(),m,d,S=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(nr).join(`
`),m.length>0&&(m+=`
`),d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(nr).join(`
`),d.length>0&&(d+=`
`)):(m=[tu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(nr).join(`
`),d=[tu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==bi?"#define TONE_MAPPING":"",t.toneMapping!==bi?Xe.tonemapping_pars_fragment:"",t.toneMapping!==bi?P0("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Xe.colorspace_pars_fragment,L0("linearToOutputTexel",t.outputColorSpace),I0(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(nr).join(`
`)),a=kl(a),a=Kh(a,t),a=Qh(a,t),o=kl(o),o=Kh(o,t),o=Qh(o,t),a=eu(a),o=eu(o),t.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,d=["#define varying in",t.glslVersion===ph?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ph?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let w=S+m+a,v=S+d+o,C=Zh(s,s.VERTEX_SHADER,w),E=Zh(s,s.FRAGMENT_SHADER,v);s.attachShader(x,C),s.attachShader(x,E),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function R(L){if(i.debug.checkShaderErrors){let z=s.getProgramInfoLog(x).trim(),P=s.getShaderInfoLog(C).trim(),B=s.getShaderInfoLog(E).trim(),q=!0,F=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(q=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,C,E);else{let X=jh(s,C,"vertex"),H=jh(s,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+z+`
`+X+`
`+H)}else z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",z):(P===""||B==="")&&(F=!1);F&&(L.diagnostics={runnable:q,programLog:z,vertexShader:{log:P,prefix:m},fragmentShader:{log:B,prefix:d}})}s.deleteShader(C),s.deleteShader(E),I=new Ms(s,x),b=k0(s,x)}let I;this.getUniforms=function(){return I===void 0&&R(this),I};let b;this.getAttributes=function(){return b===void 0&&R(this),b};let y=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=s.getProgramParameter(x,T0)),y},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=A0++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=C,this.fragmentShader=E,this}var X0=0,Ul=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Nl(e),t.set(e,n)),n}},Nl=class{constructor(e){this.id=X0++,this.code=e,this.usedTimes=0}};function Y0(i,e,t,n,s,r,a){let o=new dr,l=new Ul,c=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures,p=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(b){return c.add(b),b===0?"uv":`uv${b}`}function m(b,y,L,z,P){let B=z.fog,q=P.geometry,F=b.isMeshStandardMaterial?z.environment:null,X=(b.isMeshStandardMaterial?t:e).get(b.envMap||F),H=X&&X.mapping===Oa?X.image.height:null,ne=g[b.type];b.precision!==null&&(p=s.getMaxPrecision(b.precision),p!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",p,"instead."));let ae=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,_e=ae!==void 0?ae.length:0,De=0;q.morphAttributes.position!==void 0&&(De=1),q.morphAttributes.normal!==void 0&&(De=2),q.morphAttributes.color!==void 0&&(De=3);let at,Y,ee,ve;if(ne){let ct=Un[ne];at=ct.vertexShader,Y=ct.fragmentShader}else at=b.vertexShader,Y=b.fragmentShader,l.update(b),ee=l.getVertexShaderID(b),ve=l.getFragmentShaderID(b);let se=i.getRenderTarget(),Ce=i.state.buffers.depth.getReversed(),ze=P.isInstancedMesh===!0,Fe=P.isBatchedMesh===!0,gt=!!b.map,je=!!b.matcap,ye=!!X,U=!!b.aoMap,en=!!b.lightMap,Je=!!b.bumpMap,qe=!!b.normalMap,Pe=!!b.displacementMap,_t=!!b.emissiveMap,Le=!!b.metalnessMap,T=!!b.roughnessMap,_=b.anisotropy>0,V=b.clearcoat>0,J=b.dispersion>0,K=b.iridescence>0,Z=b.sheen>0,Ee=b.transmission>0,le=_&&!!b.anisotropyMap,pe=V&&!!b.clearcoatMap,it=V&&!!b.clearcoatNormalMap,te=V&&!!b.clearcoatRoughnessMap,me=K&&!!b.iridescenceMap,Ie=K&&!!b.iridescenceThicknessMap,ke=Z&&!!b.sheenColorMap,ge=Z&&!!b.sheenRoughnessMap,tt=!!b.specularMap,We=!!b.specularColorMap,xt=!!b.specularIntensityMap,k=Ee&&!!b.transmissionMap,oe=Ee&&!!b.thicknessMap,W=!!b.gradientMap,j=!!b.alphaMap,fe=b.alphaTest>0,he=!!b.alphaHash,Be=!!b.extensions,At=bi;b.toneMapped&&(se===null||se.isXRRenderTarget===!0)&&(At=i.toneMapping);let qt={shaderID:ne,shaderType:b.type,shaderName:b.name,vertexShader:at,fragmentShader:Y,defines:b.defines,customVertexShaderID:ee,customFragmentShaderID:ve,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:p,batching:Fe,batchingColor:Fe&&P._colorsTexture!==null,instancing:ze,instancingColor:ze&&P.instanceColor!==null,instancingMorph:ze&&P.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:se===null?i.outputColorSpace:se.isXRRenderTarget===!0?se.texture.colorSpace:ks,alphaToCoverage:!!b.alphaToCoverage,map:gt,matcap:je,envMap:ye,envMapMode:ye&&X.mapping,envMapCubeUVHeight:H,aoMap:U,lightMap:en,bumpMap:Je,normalMap:qe,displacementMap:f&&Pe,emissiveMap:_t,normalMapObjectSpace:qe&&b.normalMapType===Jd,normalMapTangentSpace:qe&&b.normalMapType===Ru,metalnessMap:Le,roughnessMap:T,anisotropy:_,anisotropyMap:le,clearcoat:V,clearcoatMap:pe,clearcoatNormalMap:it,clearcoatRoughnessMap:te,dispersion:J,iridescence:K,iridescenceMap:me,iridescenceThicknessMap:Ie,sheen:Z,sheenColorMap:ke,sheenRoughnessMap:ge,specularMap:tt,specularColorMap:We,specularIntensityMap:xt,transmission:Ee,transmissionMap:k,thicknessMap:oe,gradientMap:W,opaque:b.transparent===!1&&b.blending===ys&&b.alphaToCoverage===!1,alphaMap:j,alphaTest:fe,alphaHash:he,combine:b.combine,mapUv:gt&&x(b.map.channel),aoMapUv:U&&x(b.aoMap.channel),lightMapUv:en&&x(b.lightMap.channel),bumpMapUv:Je&&x(b.bumpMap.channel),normalMapUv:qe&&x(b.normalMap.channel),displacementMapUv:Pe&&x(b.displacementMap.channel),emissiveMapUv:_t&&x(b.emissiveMap.channel),metalnessMapUv:Le&&x(b.metalnessMap.channel),roughnessMapUv:T&&x(b.roughnessMap.channel),anisotropyMapUv:le&&x(b.anisotropyMap.channel),clearcoatMapUv:pe&&x(b.clearcoatMap.channel),clearcoatNormalMapUv:it&&x(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:te&&x(b.clearcoatRoughnessMap.channel),iridescenceMapUv:me&&x(b.iridescenceMap.channel),iridescenceThicknessMapUv:Ie&&x(b.iridescenceThicknessMap.channel),sheenColorMapUv:ke&&x(b.sheenColorMap.channel),sheenRoughnessMapUv:ge&&x(b.sheenRoughnessMap.channel),specularMapUv:tt&&x(b.specularMap.channel),specularColorMapUv:We&&x(b.specularColorMap.channel),specularIntensityMapUv:xt&&x(b.specularIntensityMap.channel),transmissionMapUv:k&&x(b.transmissionMap.channel),thicknessMapUv:oe&&x(b.thicknessMap.channel),alphaMapUv:j&&x(b.alphaMap.channel),vertexTangents:!!q.attributes.tangent&&(qe||_),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!q.attributes.uv&&(gt||j),fog:!!B,useFog:b.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Ce,skinning:P.isSkinnedMesh===!0,morphTargets:q.morphAttributes.position!==void 0,morphNormals:q.morphAttributes.normal!==void 0,morphColors:q.morphAttributes.color!==void 0,morphTargetsCount:_e,morphTextureStride:De,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:b.dithering,shadowMapEnabled:i.shadowMap.enabled&&L.length>0,shadowMapType:i.shadowMap.type,toneMapping:At,decodeVideoTexture:gt&&b.map.isVideoTexture===!0&&st.getTransfer(b.map.colorSpace)===ut,decodeVideoTextureEmissive:_t&&b.emissiveMap.isVideoTexture===!0&&st.getTransfer(b.emissiveMap.colorSpace)===ut,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===jn,flipSided:b.side===Yt,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Be&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Be&&b.extensions.multiDraw===!0||Fe)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return qt.vertexUv1s=c.has(1),qt.vertexUv2s=c.has(2),qt.vertexUv3s=c.has(3),c.clear(),qt}function d(b){let y=[];if(b.shaderID?y.push(b.shaderID):(y.push(b.customVertexShaderID),y.push(b.customFragmentShaderID)),b.defines!==void 0)for(let L in b.defines)y.push(L),y.push(b.defines[L]);return b.isRawShaderMaterial===!1&&(S(y,b),w(y,b),y.push(i.outputColorSpace)),y.push(b.customProgramCacheKey),y.join()}function S(b,y){b.push(y.precision),b.push(y.outputColorSpace),b.push(y.envMapMode),b.push(y.envMapCubeUVHeight),b.push(y.mapUv),b.push(y.alphaMapUv),b.push(y.lightMapUv),b.push(y.aoMapUv),b.push(y.bumpMapUv),b.push(y.normalMapUv),b.push(y.displacementMapUv),b.push(y.emissiveMapUv),b.push(y.metalnessMapUv),b.push(y.roughnessMapUv),b.push(y.anisotropyMapUv),b.push(y.clearcoatMapUv),b.push(y.clearcoatNormalMapUv),b.push(y.clearcoatRoughnessMapUv),b.push(y.iridescenceMapUv),b.push(y.iridescenceThicknessMapUv),b.push(y.sheenColorMapUv),b.push(y.sheenRoughnessMapUv),b.push(y.specularMapUv),b.push(y.specularColorMapUv),b.push(y.specularIntensityMapUv),b.push(y.transmissionMapUv),b.push(y.thicknessMapUv),b.push(y.combine),b.push(y.fogExp2),b.push(y.sizeAttenuation),b.push(y.morphTargetsCount),b.push(y.morphAttributeCount),b.push(y.numDirLights),b.push(y.numPointLights),b.push(y.numSpotLights),b.push(y.numSpotLightMaps),b.push(y.numHemiLights),b.push(y.numRectAreaLights),b.push(y.numDirLightShadows),b.push(y.numPointLightShadows),b.push(y.numSpotLightShadows),b.push(y.numSpotLightShadowsWithMaps),b.push(y.numLightProbes),b.push(y.shadowMapType),b.push(y.toneMapping),b.push(y.numClippingPlanes),b.push(y.numClipIntersection),b.push(y.depthPacking)}function w(b,y){o.disableAll(),y.supportsVertexTextures&&o.enable(0),y.instancing&&o.enable(1),y.instancingColor&&o.enable(2),y.instancingMorph&&o.enable(3),y.matcap&&o.enable(4),y.envMap&&o.enable(5),y.normalMapObjectSpace&&o.enable(6),y.normalMapTangentSpace&&o.enable(7),y.clearcoat&&o.enable(8),y.iridescence&&o.enable(9),y.alphaTest&&o.enable(10),y.vertexColors&&o.enable(11),y.vertexAlphas&&o.enable(12),y.vertexUv1s&&o.enable(13),y.vertexUv2s&&o.enable(14),y.vertexUv3s&&o.enable(15),y.vertexTangents&&o.enable(16),y.anisotropy&&o.enable(17),y.alphaHash&&o.enable(18),y.batching&&o.enable(19),y.dispersion&&o.enable(20),y.batchingColor&&o.enable(21),b.push(o.mask),o.disableAll(),y.fog&&o.enable(0),y.useFog&&o.enable(1),y.flatShading&&o.enable(2),y.logarithmicDepthBuffer&&o.enable(3),y.reverseDepthBuffer&&o.enable(4),y.skinning&&o.enable(5),y.morphTargets&&o.enable(6),y.morphNormals&&o.enable(7),y.morphColors&&o.enable(8),y.premultipliedAlpha&&o.enable(9),y.shadowMapEnabled&&o.enable(10),y.doubleSided&&o.enable(11),y.flipSided&&o.enable(12),y.useDepthPacking&&o.enable(13),y.dithering&&o.enable(14),y.transmission&&o.enable(15),y.sheen&&o.enable(16),y.opaque&&o.enable(17),y.pointsUvs&&o.enable(18),y.decodeVideoTexture&&o.enable(19),y.decodeVideoTextureEmissive&&o.enable(20),y.alphaToCoverage&&o.enable(21),b.push(o.mask)}function v(b){let y=g[b.type],L;if(y){let z=Un[y];L=Of.clone(z.uniforms)}else L=b.uniforms;return L}function C(b,y){let L;for(let z=0,P=h.length;z<P;z++){let B=h[z];if(B.cacheKey===y){L=B,++L.usedTimes;break}}return L===void 0&&(L=new W0(i,y,b,r),h.push(L)),L}function E(b){if(--b.usedTimes===0){let y=h.indexOf(b);h[y]=h[h.length-1],h.pop(),b.destroy()}}function R(b){l.remove(b)}function I(){l.dispose()}return{getParameters:m,getProgramCacheKey:d,getUniforms:v,acquireProgram:C,releaseProgram:E,releaseShaderCache:R,programs:h,dispose:I}}function Z0(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function J0(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function nu(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function iu(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(u,f,p,g,x,m){let d=i[e];return d===void 0?(d={id:u.id,object:u,geometry:f,material:p,groupOrder:g,renderOrder:u.renderOrder,z:x,group:m},i[e]=d):(d.id=u.id,d.object=u,d.geometry=f,d.material=p,d.groupOrder=g,d.renderOrder=u.renderOrder,d.z=x,d.group=m),e++,d}function o(u,f,p,g,x,m){let d=a(u,f,p,g,x,m);p.transmission>0?n.push(d):p.transparent===!0?s.push(d):t.push(d)}function l(u,f,p,g,x,m){let d=a(u,f,p,g,x,m);p.transmission>0?n.unshift(d):p.transparent===!0?s.unshift(d):t.unshift(d)}function c(u,f){t.length>1&&t.sort(u||J0),n.length>1&&n.sort(f||nu),s.length>1&&s.sort(f||nu)}function h(){for(let u=e,f=i.length;u<f;u++){let p=i[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function j0(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new iu,i.set(n,[a])):s>=r.length?(a=new iu,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function K0(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new A,color:new $e};break;case"SpotLight":t={position:new A,direction:new A,color:new $e,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new A,color:new $e,distance:0,decay:0};break;case"HemisphereLight":t={direction:new A,skyColor:new $e,groundColor:new $e};break;case"RectAreaLight":t={color:new $e,position:new A,halfWidth:new A,halfHeight:new A};break}return i[e.id]=t,t}}}function Q0(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Re};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Re};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Re,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var ex=0;function tx(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function nx(i){let e=new K0,t=Q0(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new A);let s=new A,r=new wt,a=new wt;function o(c){let h=0,u=0,f=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let p=0,g=0,x=0,m=0,d=0,S=0,w=0,v=0,C=0,E=0,R=0;c.sort(tx);for(let b=0,y=c.length;b<y;b++){let L=c[b],z=L.color,P=L.intensity,B=L.distance,q=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)h+=z.r*P,u+=z.g*P,f+=z.b*P;else if(L.isLightProbe){for(let F=0;F<9;F++)n.probe[F].addScaledVector(L.sh.coefficients[F],P);R++}else if(L.isDirectionalLight){let F=e.get(L);if(F.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let X=L.shadow,H=t.get(L);H.shadowIntensity=X.intensity,H.shadowBias=X.bias,H.shadowNormalBias=X.normalBias,H.shadowRadius=X.radius,H.shadowMapSize=X.mapSize,n.directionalShadow[p]=H,n.directionalShadowMap[p]=q,n.directionalShadowMatrix[p]=L.shadow.matrix,S++}n.directional[p]=F,p++}else if(L.isSpotLight){let F=e.get(L);F.position.setFromMatrixPosition(L.matrixWorld),F.color.copy(z).multiplyScalar(P),F.distance=B,F.coneCos=Math.cos(L.angle),F.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),F.decay=L.decay,n.spot[x]=F;let X=L.shadow;if(L.map&&(n.spotLightMap[C]=L.map,C++,X.updateMatrices(L),L.castShadow&&E++),n.spotLightMatrix[x]=X.matrix,L.castShadow){let H=t.get(L);H.shadowIntensity=X.intensity,H.shadowBias=X.bias,H.shadowNormalBias=X.normalBias,H.shadowRadius=X.radius,H.shadowMapSize=X.mapSize,n.spotShadow[x]=H,n.spotShadowMap[x]=q,v++}x++}else if(L.isRectAreaLight){let F=e.get(L);F.color.copy(z).multiplyScalar(P),F.halfWidth.set(L.width*.5,0,0),F.halfHeight.set(0,L.height*.5,0),n.rectArea[m]=F,m++}else if(L.isPointLight){let F=e.get(L);if(F.color.copy(L.color).multiplyScalar(L.intensity),F.distance=L.distance,F.decay=L.decay,L.castShadow){let X=L.shadow,H=t.get(L);H.shadowIntensity=X.intensity,H.shadowBias=X.bias,H.shadowNormalBias=X.normalBias,H.shadowRadius=X.radius,H.shadowMapSize=X.mapSize,H.shadowCameraNear=X.camera.near,H.shadowCameraFar=X.camera.far,n.pointShadow[g]=H,n.pointShadowMap[g]=q,n.pointShadowMatrix[g]=L.shadow.matrix,w++}n.point[g]=F,g++}else if(L.isHemisphereLight){let F=e.get(L);F.skyColor.copy(L.color).multiplyScalar(P),F.groundColor.copy(L.groundColor).multiplyScalar(P),n.hemi[d]=F,d++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=re.LTC_FLOAT_1,n.rectAreaLTC2=re.LTC_FLOAT_2):(n.rectAreaLTC1=re.LTC_HALF_1,n.rectAreaLTC2=re.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let I=n.hash;(I.directionalLength!==p||I.pointLength!==g||I.spotLength!==x||I.rectAreaLength!==m||I.hemiLength!==d||I.numDirectionalShadows!==S||I.numPointShadows!==w||I.numSpotShadows!==v||I.numSpotMaps!==C||I.numLightProbes!==R)&&(n.directional.length=p,n.spot.length=x,n.rectArea.length=m,n.point.length=g,n.hemi.length=d,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.pointShadow.length=w,n.pointShadowMap.length=w,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=S,n.pointShadowMatrix.length=w,n.spotLightMatrix.length=v+C-E,n.spotLightMap.length=C,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=R,I.directionalLength=p,I.pointLength=g,I.spotLength=x,I.rectAreaLength=m,I.hemiLength=d,I.numDirectionalShadows=S,I.numPointShadows=w,I.numSpotShadows=v,I.numSpotMaps=C,I.numLightProbes=R,n.version=ex++)}function l(c,h){let u=0,f=0,p=0,g=0,x=0,m=h.matrixWorldInverse;for(let d=0,S=c.length;d<S;d++){let w=c[d];if(w.isDirectionalLight){let v=n.directional[u];v.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),u++}else if(w.isSpotLight){let v=n.spot[p];v.position.setFromMatrixPosition(w.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),p++}else if(w.isRectAreaLight){let v=n.rectArea[g];v.position.setFromMatrixPosition(w.matrixWorld),v.position.applyMatrix4(m),a.identity(),r.copy(w.matrixWorld),r.premultiply(m),a.extractRotation(r),v.halfWidth.set(w.width*.5,0,0),v.halfHeight.set(0,w.height*.5,0),v.halfWidth.applyMatrix4(a),v.halfHeight.applyMatrix4(a),g++}else if(w.isPointLight){let v=n.point[f];v.position.setFromMatrixPosition(w.matrixWorld),v.position.applyMatrix4(m),f++}else if(w.isHemisphereLight){let v=n.hemi[x];v.direction.setFromMatrixPosition(w.matrixWorld),v.direction.transformDirection(m),x++}}}return{setup:o,setupView:l,state:n}}function su(i){let e=new nx(i),t=[],n=[];function s(h){c.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function a(h){n.push(h)}function o(){e.setup(t)}function l(h){e.setupView(t,h)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function ix(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new su(i),e.set(s,[o])):r>=a.length?(o=new su(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var Ol=class extends Si{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Yd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Fl=class extends Si{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},sx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,rx=`uniform sampler2D shadow_pass;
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
}`;function ax(i,e,t){let n=new fr,s=new Re,r=new Re,a=new dt,o=new Ol({depthPacking:Zd}),l=new Fl,c={},h=t.maxTextureSize,u={[Mi]:Yt,[Yt]:Mi,[jn]:jn},f=new On({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Re},radius:{value:4}},vertexShader:sx,fragmentShader:rx}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let g=new Jt;g.setAttribute("position",new vn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new de(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=mu;let d=this.type;this.render=function(E,R,I){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;let b=i.getRenderTarget(),y=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),z=i.state;z.setBlending(_i),z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);let P=d!==Zn&&this.type===Zn,B=d===Zn&&this.type!==Zn;for(let q=0,F=E.length;q<F;q++){let X=E[q],H=X.shadow;if(H===void 0){console.warn("THREE.WebGLShadowMap:",X,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);let ne=H.getFrameExtents();if(s.multiply(ne),r.copy(H.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ne.x),s.x=r.x*ne.x,H.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ne.y),s.y=r.y*ne.y,H.mapSize.y=r.y)),H.map===null||P===!0||B===!0){let _e=this.type!==Zn?{minFilter:Rn,magFilter:Rn}:{};H.map!==null&&H.map.dispose(),H.map=new ni(s.x,s.y,_e),H.map.texture.name=X.name+".shadowMap",H.camera.updateProjectionMatrix()}i.setRenderTarget(H.map),i.clear();let ae=H.getViewportCount();for(let _e=0;_e<ae;_e++){let De=H.getViewport(_e);a.set(r.x*De.x,r.y*De.y,r.x*De.z,r.y*De.w),z.viewport(a),H.updateMatrices(X,_e),n=H.getFrustum(),v(R,I,H.camera,X,this.type)}H.isPointLightShadow!==!0&&this.type===Zn&&S(H,I),H.needsUpdate=!1}d=this.type,m.needsUpdate=!1,i.setRenderTarget(b,y,L)};function S(E,R){let I=e.update(x);f.defines.VSM_SAMPLES!==E.blurSamples&&(f.defines.VSM_SAMPLES=E.blurSamples,p.defines.VSM_SAMPLES=E.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new ni(s.x,s.y)),f.uniforms.shadow_pass.value=E.map.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(R,null,I,f,x,null),p.uniforms.shadow_pass.value=E.mapPass.texture,p.uniforms.resolution.value=E.mapSize,p.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(R,null,I,p,x,null)}function w(E,R,I,b){let y=null,L=I.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(L!==void 0)y=L;else if(y=I.isPointLight===!0?l:o,i.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0){let z=y.uuid,P=R.uuid,B=c[z];B===void 0&&(B={},c[z]=B);let q=B[P];q===void 0&&(q=y.clone(),B[P]=q,R.addEventListener("dispose",C)),y=q}if(y.visible=R.visible,y.wireframe=R.wireframe,b===Zn?y.side=R.shadowSide!==null?R.shadowSide:R.side:y.side=R.shadowSide!==null?R.shadowSide:u[R.side],y.alphaMap=R.alphaMap,y.alphaTest=R.alphaTest,y.map=R.map,y.clipShadows=R.clipShadows,y.clippingPlanes=R.clippingPlanes,y.clipIntersection=R.clipIntersection,y.displacementMap=R.displacementMap,y.displacementScale=R.displacementScale,y.displacementBias=R.displacementBias,y.wireframeLinewidth=R.wireframeLinewidth,y.linewidth=R.linewidth,I.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let z=i.properties.get(y);z.light=I}return y}function v(E,R,I,b,y){if(E.visible===!1)return;if(E.layers.test(R.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&y===Zn)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,E.matrixWorld);let P=e.update(E),B=E.material;if(Array.isArray(B)){let q=P.groups;for(let F=0,X=q.length;F<X;F++){let H=q[F],ne=B[H.materialIndex];if(ne&&ne.visible){let ae=w(E,ne,b,y);E.onBeforeShadow(i,E,R,I,P,ae,H),i.renderBufferDirect(I,null,P,ae,E,H),E.onAfterShadow(i,E,R,I,P,ae,H)}}}else if(B.visible){let q=w(E,B,b,y);E.onBeforeShadow(i,E,R,I,P,q,null),i.renderBufferDirect(I,null,P,q,E,null),E.onAfterShadow(i,E,R,I,P,q,null)}}let z=E.children;for(let P=0,B=z.length;P<B;P++)v(z[P],R,I,b,y)}function C(E){E.target.removeEventListener("dispose",C);for(let I in c){let b=c[I],y=E.target.uuid;y in b&&(b[y].dispose(),delete b[y])}}}var ox={[Go]:qo,[Wo]:Zo,[Xo]:Jo,[ws]:Yo,[qo]:Go,[Zo]:Wo,[Jo]:Xo,[Yo]:ws};function lx(i,e){function t(){let k=!1,oe=new dt,W=null,j=new dt(0,0,0,0);return{setMask:function(fe){W!==fe&&!k&&(i.colorMask(fe,fe,fe,fe),W=fe)},setLocked:function(fe){k=fe},setClear:function(fe,he,Be,At,qt){qt===!0&&(fe*=At,he*=At,Be*=At),oe.set(fe,he,Be,At),j.equals(oe)===!1&&(i.clearColor(fe,he,Be,At),j.copy(oe))},reset:function(){k=!1,W=null,j.set(-1,0,0,0)}}}function n(){let k=!1,oe=!1,W=null,j=null,fe=null;return{setReversed:function(he){if(oe!==he){let Be=e.get("EXT_clip_control");oe?Be.clipControlEXT(Be.LOWER_LEFT_EXT,Be.ZERO_TO_ONE_EXT):Be.clipControlEXT(Be.LOWER_LEFT_EXT,Be.NEGATIVE_ONE_TO_ONE_EXT);let At=fe;fe=null,this.setClear(At)}oe=he},getReversed:function(){return oe},setTest:function(he){he?se(i.DEPTH_TEST):Ce(i.DEPTH_TEST)},setMask:function(he){W!==he&&!k&&(i.depthMask(he),W=he)},setFunc:function(he){if(oe&&(he=ox[he]),j!==he){switch(he){case Go:i.depthFunc(i.NEVER);break;case qo:i.depthFunc(i.ALWAYS);break;case Wo:i.depthFunc(i.LESS);break;case ws:i.depthFunc(i.LEQUAL);break;case Xo:i.depthFunc(i.EQUAL);break;case Yo:i.depthFunc(i.GEQUAL);break;case Zo:i.depthFunc(i.GREATER);break;case Jo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}j=he}},setLocked:function(he){k=he},setClear:function(he){fe!==he&&(oe&&(he=1-he),i.clearDepth(he),fe=he)},reset:function(){k=!1,W=null,j=null,fe=null,oe=!1}}}function s(){let k=!1,oe=null,W=null,j=null,fe=null,he=null,Be=null,At=null,qt=null;return{setTest:function(ct){k||(ct?se(i.STENCIL_TEST):Ce(i.STENCIL_TEST))},setMask:function(ct){oe!==ct&&!k&&(i.stencilMask(ct),oe=ct)},setFunc:function(ct,Mn,Vn){(W!==ct||j!==Mn||fe!==Vn)&&(i.stencilFunc(ct,Mn,Vn),W=ct,j=Mn,fe=Vn)},setOp:function(ct,Mn,Vn){(he!==ct||Be!==Mn||At!==Vn)&&(i.stencilOp(ct,Mn,Vn),he=ct,Be=Mn,At=Vn)},setLocked:function(ct){k=ct},setClear:function(ct){qt!==ct&&(i.clearStencil(ct),qt=ct)},reset:function(){k=!1,oe=null,W=null,j=null,fe=null,he=null,Be=null,At=null,qt=null}}}let r=new t,a=new n,o=new s,l=new WeakMap,c=new WeakMap,h={},u={},f=new WeakMap,p=[],g=null,x=!1,m=null,d=null,S=null,w=null,v=null,C=null,E=null,R=new $e(0,0,0),I=0,b=!1,y=null,L=null,z=null,P=null,B=null,q=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),F=!1,X=0,H=i.getParameter(i.VERSION);H.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec(H)[1]),F=X>=1):H.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),F=X>=2);let ne=null,ae={},_e=i.getParameter(i.SCISSOR_BOX),De=i.getParameter(i.VIEWPORT),at=new dt().fromArray(_e),Y=new dt().fromArray(De);function ee(k,oe,W,j){let fe=new Uint8Array(4),he=i.createTexture();i.bindTexture(k,he),i.texParameteri(k,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(k,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Be=0;Be<W;Be++)k===i.TEXTURE_3D||k===i.TEXTURE_2D_ARRAY?i.texImage3D(oe,0,i.RGBA,1,1,j,0,i.RGBA,i.UNSIGNED_BYTE,fe):i.texImage2D(oe+Be,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,fe);return he}let ve={};ve[i.TEXTURE_2D]=ee(i.TEXTURE_2D,i.TEXTURE_2D,1),ve[i.TEXTURE_CUBE_MAP]=ee(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ve[i.TEXTURE_2D_ARRAY]=ee(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ve[i.TEXTURE_3D]=ee(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),se(i.DEPTH_TEST),a.setFunc(ws),Je(!1),qe(rh),se(i.CULL_FACE),U(_i);function se(k){h[k]!==!0&&(i.enable(k),h[k]=!0)}function Ce(k){h[k]!==!1&&(i.disable(k),h[k]=!1)}function ze(k,oe){return u[k]!==oe?(i.bindFramebuffer(k,oe),u[k]=oe,k===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=oe),k===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=oe),!0):!1}function Fe(k,oe){let W=p,j=!1;if(k){W=f.get(oe),W===void 0&&(W=[],f.set(oe,W));let fe=k.textures;if(W.length!==fe.length||W[0]!==i.COLOR_ATTACHMENT0){for(let he=0,Be=fe.length;he<Be;he++)W[he]=i.COLOR_ATTACHMENT0+he;W.length=fe.length,j=!0}}else W[0]!==i.BACK&&(W[0]=i.BACK,j=!0);j&&i.drawBuffers(W)}function gt(k){return g!==k?(i.useProgram(k),g=k,!0):!1}let je={[Vi]:i.FUNC_ADD,[Md]:i.FUNC_SUBTRACT,[wd]:i.FUNC_REVERSE_SUBTRACT};je[Sd]=i.MIN,je[Ed]=i.MAX;let ye={[Td]:i.ZERO,[Ad]:i.ONE,[Rd]:i.SRC_COLOR,[Vo]:i.SRC_ALPHA,[Dd]:i.SRC_ALPHA_SATURATE,[Id]:i.DST_COLOR,[Ld]:i.DST_ALPHA,[Cd]:i.ONE_MINUS_SRC_COLOR,[$o]:i.ONE_MINUS_SRC_ALPHA,[zd]:i.ONE_MINUS_DST_COLOR,[Pd]:i.ONE_MINUS_DST_ALPHA,[kd]:i.CONSTANT_COLOR,[Ud]:i.ONE_MINUS_CONSTANT_COLOR,[Nd]:i.CONSTANT_ALPHA,[Od]:i.ONE_MINUS_CONSTANT_ALPHA};function U(k,oe,W,j,fe,he,Be,At,qt,ct){if(k===_i){x===!0&&(Ce(i.BLEND),x=!1);return}if(x===!1&&(se(i.BLEND),x=!0),k!==bd){if(k!==m||ct!==b){if((d!==Vi||v!==Vi)&&(i.blendEquation(i.FUNC_ADD),d=Vi,v=Vi),ct)switch(k){case ys:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ah:i.blendFunc(i.ONE,i.ONE);break;case oh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case lh:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}else switch(k){case ys:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ah:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case oh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case lh:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}S=null,w=null,C=null,E=null,R.set(0,0,0),I=0,m=k,b=ct}return}fe=fe||oe,he=he||W,Be=Be||j,(oe!==d||fe!==v)&&(i.blendEquationSeparate(je[oe],je[fe]),d=oe,v=fe),(W!==S||j!==w||he!==C||Be!==E)&&(i.blendFuncSeparate(ye[W],ye[j],ye[he],ye[Be]),S=W,w=j,C=he,E=Be),(At.equals(R)===!1||qt!==I)&&(i.blendColor(At.r,At.g,At.b,qt),R.copy(At),I=qt),m=k,b=!1}function en(k,oe){k.side===jn?Ce(i.CULL_FACE):se(i.CULL_FACE);let W=k.side===Yt;oe&&(W=!W),Je(W),k.blending===ys&&k.transparent===!1?U(_i):U(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),a.setFunc(k.depthFunc),a.setTest(k.depthTest),a.setMask(k.depthWrite),r.setMask(k.colorWrite);let j=k.stencilWrite;o.setTest(j),j&&(o.setMask(k.stencilWriteMask),o.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),o.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),_t(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?se(i.SAMPLE_ALPHA_TO_COVERAGE):Ce(i.SAMPLE_ALPHA_TO_COVERAGE)}function Je(k){y!==k&&(k?i.frontFace(i.CW):i.frontFace(i.CCW),y=k)}function qe(k){k!==yd?(se(i.CULL_FACE),k!==L&&(k===rh?i.cullFace(i.BACK):k===_d?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ce(i.CULL_FACE),L=k}function Pe(k){k!==z&&(F&&i.lineWidth(k),z=k)}function _t(k,oe,W){k?(se(i.POLYGON_OFFSET_FILL),(P!==oe||B!==W)&&(i.polygonOffset(oe,W),P=oe,B=W)):Ce(i.POLYGON_OFFSET_FILL)}function Le(k){k?se(i.SCISSOR_TEST):Ce(i.SCISSOR_TEST)}function T(k){k===void 0&&(k=i.TEXTURE0+q-1),ne!==k&&(i.activeTexture(k),ne=k)}function _(k,oe,W){W===void 0&&(ne===null?W=i.TEXTURE0+q-1:W=ne);let j=ae[W];j===void 0&&(j={type:void 0,texture:void 0},ae[W]=j),(j.type!==k||j.texture!==oe)&&(ne!==W&&(i.activeTexture(W),ne=W),i.bindTexture(k,oe||ve[k]),j.type=k,j.texture=oe)}function V(){let k=ae[ne];k!==void 0&&k.type!==void 0&&(i.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function J(){try{i.compressedTexImage2D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function K(){try{i.compressedTexImage3D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Z(){try{i.texSubImage2D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Ee(){try{i.texSubImage3D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function le(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function pe(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function it(){try{i.texStorage2D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function te(){try{i.texStorage3D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function me(){try{i.texImage2D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Ie(){try{i.texImage3D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ke(k){at.equals(k)===!1&&(i.scissor(k.x,k.y,k.z,k.w),at.copy(k))}function ge(k){Y.equals(k)===!1&&(i.viewport(k.x,k.y,k.z,k.w),Y.copy(k))}function tt(k,oe){let W=c.get(oe);W===void 0&&(W=new WeakMap,c.set(oe,W));let j=W.get(k);j===void 0&&(j=i.getUniformBlockIndex(oe,k.name),W.set(k,j))}function We(k,oe){let j=c.get(oe).get(k);l.get(oe)!==j&&(i.uniformBlockBinding(oe,j,k.__bindingPointIndex),l.set(oe,j))}function xt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},ne=null,ae={},u={},f=new WeakMap,p=[],g=null,x=!1,m=null,d=null,S=null,w=null,v=null,C=null,E=null,R=new $e(0,0,0),I=0,b=!1,y=null,L=null,z=null,P=null,B=null,at.set(0,0,i.canvas.width,i.canvas.height),Y.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:se,disable:Ce,bindFramebuffer:ze,drawBuffers:Fe,useProgram:gt,setBlending:U,setMaterial:en,setFlipSided:Je,setCullFace:qe,setLineWidth:Pe,setPolygonOffset:_t,setScissorTest:Le,activeTexture:T,bindTexture:_,unbindTexture:V,compressedTexImage2D:J,compressedTexImage3D:K,texImage2D:me,texImage3D:Ie,updateUBOMapping:tt,uniformBlockBinding:We,texStorage2D:it,texStorage3D:te,texSubImage2D:Z,texSubImage3D:Ee,compressedTexSubImage2D:le,compressedTexSubImage3D:pe,scissor:ke,viewport:ge,reset:xt}}function ru(i,e,t,n){let s=cx(n);switch(t){case bu:return i*e;case wu:return i*e;case Su:return i*e*2;case Eu:return i*e/s.components*s.byteLength;case mc:return i*e/s.components*s.byteLength;case Tu:return i*e*2/s.components*s.byteLength;case gc:return i*e*2/s.components*s.byteLength;case Mu:return i*e*3/s.components*s.byteLength;case An:return i*e*4/s.components*s.byteLength;case xc:return i*e*4/s.components*s.byteLength;case sa:case ra:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case aa:case oa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case tl:case il:return Math.max(i,16)*Math.max(e,8)/4;case el:case nl:return Math.max(i,8)*Math.max(e,8)/2;case sl:case rl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case al:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ol:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ll:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case cl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case hl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case ul:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case dl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case fl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case pl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case ml:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case gl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case xl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case vl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case yl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case _l:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case la:case bl:case Ml:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Au:case wl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Sl:case El:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function cx(i){switch(i){case ti:case vu:return{byteLength:1,components:1};case cr:case yu:case xr:return{byteLength:2,components:1};case fc:case pc:return{byteLength:2,components:4};case Xi:case dc:case Kn:return{byteLength:4,components:1};case _u:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function hx(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Re,h=new WeakMap,u,f=new WeakMap,p=!1;try{p=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(T,_){return p?new OffscreenCanvas(T,_):ua("canvas")}function x(T,_,V){let J=1,K=Le(T);if((K.width>V||K.height>V)&&(J=V/Math.max(K.width,K.height)),J<1)if(typeof HTMLImageElement!="undefined"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&T instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&T instanceof ImageBitmap||typeof VideoFrame!="undefined"&&T instanceof VideoFrame){let Z=Math.floor(J*K.width),Ee=Math.floor(J*K.height);u===void 0&&(u=g(Z,Ee));let le=_?g(Z,Ee):u;return le.width=Z,le.height=Ee,le.getContext("2d").drawImage(T,0,0,Z,Ee),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+K.width+"x"+K.height+") to ("+Z+"x"+Ee+")."),le}else return"data"in T&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+K.width+"x"+K.height+")."),T;return T}function m(T){return T.generateMipmaps}function d(T){i.generateMipmap(T)}function S(T){return T.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?i.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(T,_,V,J,K=!1){if(T!==null){if(i[T]!==void 0)return i[T];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let Z=_;if(_===i.RED&&(V===i.FLOAT&&(Z=i.R32F),V===i.HALF_FLOAT&&(Z=i.R16F),V===i.UNSIGNED_BYTE&&(Z=i.R8)),_===i.RED_INTEGER&&(V===i.UNSIGNED_BYTE&&(Z=i.R8UI),V===i.UNSIGNED_SHORT&&(Z=i.R16UI),V===i.UNSIGNED_INT&&(Z=i.R32UI),V===i.BYTE&&(Z=i.R8I),V===i.SHORT&&(Z=i.R16I),V===i.INT&&(Z=i.R32I)),_===i.RG&&(V===i.FLOAT&&(Z=i.RG32F),V===i.HALF_FLOAT&&(Z=i.RG16F),V===i.UNSIGNED_BYTE&&(Z=i.RG8)),_===i.RG_INTEGER&&(V===i.UNSIGNED_BYTE&&(Z=i.RG8UI),V===i.UNSIGNED_SHORT&&(Z=i.RG16UI),V===i.UNSIGNED_INT&&(Z=i.RG32UI),V===i.BYTE&&(Z=i.RG8I),V===i.SHORT&&(Z=i.RG16I),V===i.INT&&(Z=i.RG32I)),_===i.RGB_INTEGER&&(V===i.UNSIGNED_BYTE&&(Z=i.RGB8UI),V===i.UNSIGNED_SHORT&&(Z=i.RGB16UI),V===i.UNSIGNED_INT&&(Z=i.RGB32UI),V===i.BYTE&&(Z=i.RGB8I),V===i.SHORT&&(Z=i.RGB16I),V===i.INT&&(Z=i.RGB32I)),_===i.RGBA_INTEGER&&(V===i.UNSIGNED_BYTE&&(Z=i.RGBA8UI),V===i.UNSIGNED_SHORT&&(Z=i.RGBA16UI),V===i.UNSIGNED_INT&&(Z=i.RGBA32UI),V===i.BYTE&&(Z=i.RGBA8I),V===i.SHORT&&(Z=i.RGBA16I),V===i.INT&&(Z=i.RGBA32I)),_===i.RGB&&V===i.UNSIGNED_INT_5_9_9_9_REV&&(Z=i.RGB9_E5),_===i.RGBA){let Ee=K?Fa:st.getTransfer(J);V===i.FLOAT&&(Z=i.RGBA32F),V===i.HALF_FLOAT&&(Z=i.RGBA16F),V===i.UNSIGNED_BYTE&&(Z=Ee===ut?i.SRGB8_ALPHA8:i.RGBA8),V===i.UNSIGNED_SHORT_4_4_4_4&&(Z=i.RGBA4),V===i.UNSIGNED_SHORT_5_5_5_1&&(Z=i.RGB5_A1)}return(Z===i.R16F||Z===i.R32F||Z===i.RG16F||Z===i.RG32F||Z===i.RGBA16F||Z===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Z}function v(T,_){let V;return T?_===null||_===Xi||_===Ts?V=i.DEPTH24_STENCIL8:_===Kn?V=i.DEPTH32F_STENCIL8:_===cr&&(V=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===Xi||_===Ts?V=i.DEPTH_COMPONENT24:_===Kn?V=i.DEPTH_COMPONENT32F:_===cr&&(V=i.DEPTH_COMPONENT16),V}function C(T,_){return m(T)===!0||T.isFramebufferTexture&&T.minFilter!==Rn&&T.minFilter!==Nn?Math.log2(Math.max(_.width,_.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?_.mipmaps.length:1}function E(T){let _=T.target;_.removeEventListener("dispose",E),I(_),_.isVideoTexture&&h.delete(_)}function R(T){let _=T.target;_.removeEventListener("dispose",R),y(_)}function I(T){let _=n.get(T);if(_.__webglInit===void 0)return;let V=T.source,J=f.get(V);if(J){let K=J[_.__cacheKey];K.usedTimes--,K.usedTimes===0&&b(T),Object.keys(J).length===0&&f.delete(V)}n.remove(T)}function b(T){let _=n.get(T);i.deleteTexture(_.__webglTexture);let V=T.source,J=f.get(V);delete J[_.__cacheKey],a.memory.textures--}function y(T){let _=n.get(T);if(T.depthTexture&&(T.depthTexture.dispose(),n.remove(T.depthTexture)),T.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(_.__webglFramebuffer[J]))for(let K=0;K<_.__webglFramebuffer[J].length;K++)i.deleteFramebuffer(_.__webglFramebuffer[J][K]);else i.deleteFramebuffer(_.__webglFramebuffer[J]);_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer[J])}else{if(Array.isArray(_.__webglFramebuffer))for(let J=0;J<_.__webglFramebuffer.length;J++)i.deleteFramebuffer(_.__webglFramebuffer[J]);else i.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&i.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let J=0;J<_.__webglColorRenderbuffer.length;J++)_.__webglColorRenderbuffer[J]&&i.deleteRenderbuffer(_.__webglColorRenderbuffer[J]);_.__webglDepthRenderbuffer&&i.deleteRenderbuffer(_.__webglDepthRenderbuffer)}let V=T.textures;for(let J=0,K=V.length;J<K;J++){let Z=n.get(V[J]);Z.__webglTexture&&(i.deleteTexture(Z.__webglTexture),a.memory.textures--),n.remove(V[J])}n.remove(T)}let L=0;function z(){L=0}function P(){let T=L;return T>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+s.maxTextures),L+=1,T}function B(T){let _=[];return _.push(T.wrapS),_.push(T.wrapT),_.push(T.wrapR||0),_.push(T.magFilter),_.push(T.minFilter),_.push(T.anisotropy),_.push(T.internalFormat),_.push(T.format),_.push(T.type),_.push(T.generateMipmaps),_.push(T.premultiplyAlpha),_.push(T.flipY),_.push(T.unpackAlignment),_.push(T.colorSpace),_.join()}function q(T,_){let V=n.get(T);if(T.isVideoTexture&&Pe(T),T.isRenderTargetTexture===!1&&T.version>0&&V.__version!==T.version){let J=T.image;if(J===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Y(V,T,_);return}}t.bindTexture(i.TEXTURE_2D,V.__webglTexture,i.TEXTURE0+_)}function F(T,_){let V=n.get(T);if(T.version>0&&V.__version!==T.version){Y(V,T,_);return}t.bindTexture(i.TEXTURE_2D_ARRAY,V.__webglTexture,i.TEXTURE0+_)}function X(T,_){let V=n.get(T);if(T.version>0&&V.__version!==T.version){Y(V,T,_);return}t.bindTexture(i.TEXTURE_3D,V.__webglTexture,i.TEXTURE0+_)}function H(T,_){let V=n.get(T);if(T.version>0&&V.__version!==T.version){ee(V,T,_);return}t.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture,i.TEXTURE0+_)}let ne={[lr]:i.REPEAT,[qi]:i.CLAMP_TO_EDGE,[Qo]:i.MIRRORED_REPEAT},ae={[Rn]:i.NEAREST,[Xd]:i.NEAREST_MIPMAP_NEAREST,[zr]:i.NEAREST_MIPMAP_LINEAR,[Nn]:i.LINEAR,[oo]:i.LINEAR_MIPMAP_NEAREST,[Wi]:i.LINEAR_MIPMAP_LINEAR},_e={[jd]:i.NEVER,[sf]:i.ALWAYS,[Kd]:i.LESS,[Cu]:i.LEQUAL,[Qd]:i.EQUAL,[nf]:i.GEQUAL,[ef]:i.GREATER,[tf]:i.NOTEQUAL};function De(T,_){if(_.type===Kn&&e.has("OES_texture_float_linear")===!1&&(_.magFilter===Nn||_.magFilter===oo||_.magFilter===zr||_.magFilter===Wi||_.minFilter===Nn||_.minFilter===oo||_.minFilter===zr||_.minFilter===Wi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(T,i.TEXTURE_WRAP_S,ne[_.wrapS]),i.texParameteri(T,i.TEXTURE_WRAP_T,ne[_.wrapT]),(T===i.TEXTURE_3D||T===i.TEXTURE_2D_ARRAY)&&i.texParameteri(T,i.TEXTURE_WRAP_R,ne[_.wrapR]),i.texParameteri(T,i.TEXTURE_MAG_FILTER,ae[_.magFilter]),i.texParameteri(T,i.TEXTURE_MIN_FILTER,ae[_.minFilter]),_.compareFunction&&(i.texParameteri(T,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(T,i.TEXTURE_COMPARE_FUNC,_e[_.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===Rn||_.minFilter!==zr&&_.minFilter!==Wi||_.type===Kn&&e.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||n.get(_).__currentAnisotropy){let V=e.get("EXT_texture_filter_anisotropic");i.texParameterf(T,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,s.getMaxAnisotropy())),n.get(_).__currentAnisotropy=_.anisotropy}}}function at(T,_){let V=!1;T.__webglInit===void 0&&(T.__webglInit=!0,_.addEventListener("dispose",E));let J=_.source,K=f.get(J);K===void 0&&(K={},f.set(J,K));let Z=B(_);if(Z!==T.__cacheKey){K[Z]===void 0&&(K[Z]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,V=!0),K[Z].usedTimes++;let Ee=K[T.__cacheKey];Ee!==void 0&&(K[T.__cacheKey].usedTimes--,Ee.usedTimes===0&&b(_)),T.__cacheKey=Z,T.__webglTexture=K[Z].texture}return V}function Y(T,_,V){let J=i.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(J=i.TEXTURE_2D_ARRAY),_.isData3DTexture&&(J=i.TEXTURE_3D);let K=at(T,_),Z=_.source;t.bindTexture(J,T.__webglTexture,i.TEXTURE0+V);let Ee=n.get(Z);if(Z.version!==Ee.__version||K===!0){t.activeTexture(i.TEXTURE0+V);let le=st.getPrimaries(st.workingColorSpace),pe=_.colorSpace===yi?null:st.getPrimaries(_.colorSpace),it=_.colorSpace===yi||le===pe?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,it);let te=x(_.image,!1,s.maxTextureSize);te=_t(_,te);let me=r.convert(_.format,_.colorSpace),Ie=r.convert(_.type),ke=w(_.internalFormat,me,Ie,_.colorSpace,_.isVideoTexture);De(J,_);let ge,tt=_.mipmaps,We=_.isVideoTexture!==!0,xt=Ee.__version===void 0||K===!0,k=Z.dataReady,oe=C(_,te);if(_.isDepthTexture)ke=v(_.format===As,_.type),xt&&(We?t.texStorage2D(i.TEXTURE_2D,1,ke,te.width,te.height):t.texImage2D(i.TEXTURE_2D,0,ke,te.width,te.height,0,me,Ie,null));else if(_.isDataTexture)if(tt.length>0){We&&xt&&t.texStorage2D(i.TEXTURE_2D,oe,ke,tt[0].width,tt[0].height);for(let W=0,j=tt.length;W<j;W++)ge=tt[W],We?k&&t.texSubImage2D(i.TEXTURE_2D,W,0,0,ge.width,ge.height,me,Ie,ge.data):t.texImage2D(i.TEXTURE_2D,W,ke,ge.width,ge.height,0,me,Ie,ge.data);_.generateMipmaps=!1}else We?(xt&&t.texStorage2D(i.TEXTURE_2D,oe,ke,te.width,te.height),k&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,te.width,te.height,me,Ie,te.data)):t.texImage2D(i.TEXTURE_2D,0,ke,te.width,te.height,0,me,Ie,te.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){We&&xt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,oe,ke,tt[0].width,tt[0].height,te.depth);for(let W=0,j=tt.length;W<j;W++)if(ge=tt[W],_.format!==An)if(me!==null)if(We){if(k)if(_.layerUpdates.size>0){let fe=ru(ge.width,ge.height,_.format,_.type);for(let he of _.layerUpdates){let Be=ge.data.subarray(he*fe/ge.data.BYTES_PER_ELEMENT,(he+1)*fe/ge.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,W,0,0,he,ge.width,ge.height,1,me,Be)}_.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,W,0,0,0,ge.width,ge.height,te.depth,me,ge.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,W,ke,ge.width,ge.height,te.depth,0,ge.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else We?k&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,W,0,0,0,ge.width,ge.height,te.depth,me,Ie,ge.data):t.texImage3D(i.TEXTURE_2D_ARRAY,W,ke,ge.width,ge.height,te.depth,0,me,Ie,ge.data)}else{We&&xt&&t.texStorage2D(i.TEXTURE_2D,oe,ke,tt[0].width,tt[0].height);for(let W=0,j=tt.length;W<j;W++)ge=tt[W],_.format!==An?me!==null?We?k&&t.compressedTexSubImage2D(i.TEXTURE_2D,W,0,0,ge.width,ge.height,me,ge.data):t.compressedTexImage2D(i.TEXTURE_2D,W,ke,ge.width,ge.height,0,ge.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):We?k&&t.texSubImage2D(i.TEXTURE_2D,W,0,0,ge.width,ge.height,me,Ie,ge.data):t.texImage2D(i.TEXTURE_2D,W,ke,ge.width,ge.height,0,me,Ie,ge.data)}else if(_.isDataArrayTexture)if(We){if(xt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,oe,ke,te.width,te.height,te.depth),k)if(_.layerUpdates.size>0){let W=ru(te.width,te.height,_.format,_.type);for(let j of _.layerUpdates){let fe=te.data.subarray(j*W/te.data.BYTES_PER_ELEMENT,(j+1)*W/te.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,j,te.width,te.height,1,me,Ie,fe)}_.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,te.width,te.height,te.depth,me,Ie,te.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,ke,te.width,te.height,te.depth,0,me,Ie,te.data);else if(_.isData3DTexture)We?(xt&&t.texStorage3D(i.TEXTURE_3D,oe,ke,te.width,te.height,te.depth),k&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,te.width,te.height,te.depth,me,Ie,te.data)):t.texImage3D(i.TEXTURE_3D,0,ke,te.width,te.height,te.depth,0,me,Ie,te.data);else if(_.isFramebufferTexture){if(xt)if(We)t.texStorage2D(i.TEXTURE_2D,oe,ke,te.width,te.height);else{let W=te.width,j=te.height;for(let fe=0;fe<oe;fe++)t.texImage2D(i.TEXTURE_2D,fe,ke,W,j,0,me,Ie,null),W>>=1,j>>=1}}else if(tt.length>0){if(We&&xt){let W=Le(tt[0]);t.texStorage2D(i.TEXTURE_2D,oe,ke,W.width,W.height)}for(let W=0,j=tt.length;W<j;W++)ge=tt[W],We?k&&t.texSubImage2D(i.TEXTURE_2D,W,0,0,me,Ie,ge):t.texImage2D(i.TEXTURE_2D,W,ke,me,Ie,ge);_.generateMipmaps=!1}else if(We){if(xt){let W=Le(te);t.texStorage2D(i.TEXTURE_2D,oe,ke,W.width,W.height)}k&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,me,Ie,te)}else t.texImage2D(i.TEXTURE_2D,0,ke,me,Ie,te);m(_)&&d(J),Ee.__version=Z.version,_.onUpdate&&_.onUpdate(_)}T.__version=_.version}function ee(T,_,V){if(_.image.length!==6)return;let J=at(T,_),K=_.source;t.bindTexture(i.TEXTURE_CUBE_MAP,T.__webglTexture,i.TEXTURE0+V);let Z=n.get(K);if(K.version!==Z.__version||J===!0){t.activeTexture(i.TEXTURE0+V);let Ee=st.getPrimaries(st.workingColorSpace),le=_.colorSpace===yi?null:st.getPrimaries(_.colorSpace),pe=_.colorSpace===yi||Ee===le?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,pe);let it=_.isCompressedTexture||_.image[0].isCompressedTexture,te=_.image[0]&&_.image[0].isDataTexture,me=[];for(let j=0;j<6;j++)!it&&!te?me[j]=x(_.image[j],!0,s.maxCubemapSize):me[j]=te?_.image[j].image:_.image[j],me[j]=_t(_,me[j]);let Ie=me[0],ke=r.convert(_.format,_.colorSpace),ge=r.convert(_.type),tt=w(_.internalFormat,ke,ge,_.colorSpace),We=_.isVideoTexture!==!0,xt=Z.__version===void 0||J===!0,k=K.dataReady,oe=C(_,Ie);De(i.TEXTURE_CUBE_MAP,_);let W;if(it){We&&xt&&t.texStorage2D(i.TEXTURE_CUBE_MAP,oe,tt,Ie.width,Ie.height);for(let j=0;j<6;j++){W=me[j].mipmaps;for(let fe=0;fe<W.length;fe++){let he=W[fe];_.format!==An?ke!==null?We?k&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,fe,0,0,he.width,he.height,ke,he.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,fe,tt,he.width,he.height,0,he.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):We?k&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,fe,0,0,he.width,he.height,ke,ge,he.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,fe,tt,he.width,he.height,0,ke,ge,he.data)}}}else{if(W=_.mipmaps,We&&xt){W.length>0&&oe++;let j=Le(me[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,oe,tt,j.width,j.height)}for(let j=0;j<6;j++)if(te){We?k&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,me[j].width,me[j].height,ke,ge,me[j].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,tt,me[j].width,me[j].height,0,ke,ge,me[j].data);for(let fe=0;fe<W.length;fe++){let Be=W[fe].image[j].image;We?k&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,fe+1,0,0,Be.width,Be.height,ke,ge,Be.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,fe+1,tt,Be.width,Be.height,0,ke,ge,Be.data)}}else{We?k&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,ke,ge,me[j]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,tt,ke,ge,me[j]);for(let fe=0;fe<W.length;fe++){let he=W[fe];We?k&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,fe+1,0,0,ke,ge,he.image[j]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,fe+1,tt,ke,ge,he.image[j])}}}m(_)&&d(i.TEXTURE_CUBE_MAP),Z.__version=K.version,_.onUpdate&&_.onUpdate(_)}T.__version=_.version}function ve(T,_,V,J,K,Z){let Ee=r.convert(V.format,V.colorSpace),le=r.convert(V.type),pe=w(V.internalFormat,Ee,le,V.colorSpace),it=n.get(_),te=n.get(V);if(te.__renderTarget=_,!it.__hasExternalTextures){let me=Math.max(1,_.width>>Z),Ie=Math.max(1,_.height>>Z);K===i.TEXTURE_3D||K===i.TEXTURE_2D_ARRAY?t.texImage3D(K,Z,pe,me,Ie,_.depth,0,Ee,le,null):t.texImage2D(K,Z,pe,me,Ie,0,Ee,le,null)}t.bindFramebuffer(i.FRAMEBUFFER,T),qe(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,J,K,te.__webglTexture,0,Je(_)):(K===i.TEXTURE_2D||K>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&K<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,J,K,te.__webglTexture,Z),t.bindFramebuffer(i.FRAMEBUFFER,null)}function se(T,_,V){if(i.bindRenderbuffer(i.RENDERBUFFER,T),_.depthBuffer){let J=_.depthTexture,K=J&&J.isDepthTexture?J.type:null,Z=v(_.stencilBuffer,K),Ee=_.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,le=Je(_);qe(_)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,le,Z,_.width,_.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,le,Z,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,Z,_.width,_.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ee,i.RENDERBUFFER,T)}else{let J=_.textures;for(let K=0;K<J.length;K++){let Z=J[K],Ee=r.convert(Z.format,Z.colorSpace),le=r.convert(Z.type),pe=w(Z.internalFormat,Ee,le,Z.colorSpace),it=Je(_);V&&qe(_)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,it,pe,_.width,_.height):qe(_)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,it,pe,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,pe,_.width,_.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ce(T,_){if(_&&_.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,T),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let J=n.get(_.depthTexture);J.__renderTarget=_,(!J.__webglTexture||_.depthTexture.image.width!==_.width||_.depthTexture.image.height!==_.height)&&(_.depthTexture.image.width=_.width,_.depthTexture.image.height=_.height,_.depthTexture.needsUpdate=!0),q(_.depthTexture,0);let K=J.__webglTexture,Z=Je(_);if(_.depthTexture.format===_s)qe(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,K,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,K,0);else if(_.depthTexture.format===As)qe(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,K,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,K,0);else throw new Error("Unknown depthTexture format")}function ze(T){let _=n.get(T),V=T.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==T.depthTexture){let J=T.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),J){let K=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,J.removeEventListener("dispose",K)};J.addEventListener("dispose",K),_.__depthDisposeCallback=K}_.__boundDepthTexture=J}if(T.depthTexture&&!_.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");Ce(_.__webglFramebuffer,T)}else if(V){_.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[J]),_.__webglDepthbuffer[J]===void 0)_.__webglDepthbuffer[J]=i.createRenderbuffer(),se(_.__webglDepthbuffer[J],T,!1);else{let K=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Z=_.__webglDepthbuffer[J];i.bindRenderbuffer(i.RENDERBUFFER,Z),i.framebufferRenderbuffer(i.FRAMEBUFFER,K,i.RENDERBUFFER,Z)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=i.createRenderbuffer(),se(_.__webglDepthbuffer,T,!1);else{let J=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,K=_.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,K),i.framebufferRenderbuffer(i.FRAMEBUFFER,J,i.RENDERBUFFER,K)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Fe(T,_,V){let J=n.get(T);_!==void 0&&ve(J.__webglFramebuffer,T,T.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),V!==void 0&&ze(T)}function gt(T){let _=T.texture,V=n.get(T),J=n.get(_);T.addEventListener("dispose",R);let K=T.textures,Z=T.isWebGLCubeRenderTarget===!0,Ee=K.length>1;if(Ee||(J.__webglTexture===void 0&&(J.__webglTexture=i.createTexture()),J.__version=_.version,a.memory.textures++),Z){V.__webglFramebuffer=[];for(let le=0;le<6;le++)if(_.mipmaps&&_.mipmaps.length>0){V.__webglFramebuffer[le]=[];for(let pe=0;pe<_.mipmaps.length;pe++)V.__webglFramebuffer[le][pe]=i.createFramebuffer()}else V.__webglFramebuffer[le]=i.createFramebuffer()}else{if(_.mipmaps&&_.mipmaps.length>0){V.__webglFramebuffer=[];for(let le=0;le<_.mipmaps.length;le++)V.__webglFramebuffer[le]=i.createFramebuffer()}else V.__webglFramebuffer=i.createFramebuffer();if(Ee)for(let le=0,pe=K.length;le<pe;le++){let it=n.get(K[le]);it.__webglTexture===void 0&&(it.__webglTexture=i.createTexture(),a.memory.textures++)}if(T.samples>0&&qe(T)===!1){V.__webglMultisampledFramebuffer=i.createFramebuffer(),V.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let le=0;le<K.length;le++){let pe=K[le];V.__webglColorRenderbuffer[le]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,V.__webglColorRenderbuffer[le]);let it=r.convert(pe.format,pe.colorSpace),te=r.convert(pe.type),me=w(pe.internalFormat,it,te,pe.colorSpace,T.isXRRenderTarget===!0),Ie=Je(T);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ie,me,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+le,i.RENDERBUFFER,V.__webglColorRenderbuffer[le])}i.bindRenderbuffer(i.RENDERBUFFER,null),T.depthBuffer&&(V.__webglDepthRenderbuffer=i.createRenderbuffer(),se(V.__webglDepthRenderbuffer,T,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Z){t.bindTexture(i.TEXTURE_CUBE_MAP,J.__webglTexture),De(i.TEXTURE_CUBE_MAP,_);for(let le=0;le<6;le++)if(_.mipmaps&&_.mipmaps.length>0)for(let pe=0;pe<_.mipmaps.length;pe++)ve(V.__webglFramebuffer[le][pe],T,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+le,pe);else ve(V.__webglFramebuffer[le],T,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+le,0);m(_)&&d(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ee){for(let le=0,pe=K.length;le<pe;le++){let it=K[le],te=n.get(it);t.bindTexture(i.TEXTURE_2D,te.__webglTexture),De(i.TEXTURE_2D,it),ve(V.__webglFramebuffer,T,it,i.COLOR_ATTACHMENT0+le,i.TEXTURE_2D,0),m(it)&&d(i.TEXTURE_2D)}t.unbindTexture()}else{let le=i.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(le=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(le,J.__webglTexture),De(le,_),_.mipmaps&&_.mipmaps.length>0)for(let pe=0;pe<_.mipmaps.length;pe++)ve(V.__webglFramebuffer[pe],T,_,i.COLOR_ATTACHMENT0,le,pe);else ve(V.__webglFramebuffer,T,_,i.COLOR_ATTACHMENT0,le,0);m(_)&&d(le),t.unbindTexture()}T.depthBuffer&&ze(T)}function je(T){let _=T.textures;for(let V=0,J=_.length;V<J;V++){let K=_[V];if(m(K)){let Z=S(T),Ee=n.get(K).__webglTexture;t.bindTexture(Z,Ee),d(Z),t.unbindTexture()}}}let ye=[],U=[];function en(T){if(T.samples>0){if(qe(T)===!1){let _=T.textures,V=T.width,J=T.height,K=i.COLOR_BUFFER_BIT,Z=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ee=n.get(T),le=_.length>1;if(le)for(let pe=0;pe<_.length;pe++)t.bindFramebuffer(i.FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ee.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+pe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ee.__webglFramebuffer);for(let pe=0;pe<_.length;pe++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(K|=i.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(K|=i.STENCIL_BUFFER_BIT)),le){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ee.__webglColorRenderbuffer[pe]);let it=n.get(_[pe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,it,0)}i.blitFramebuffer(0,0,V,J,0,0,V,J,K,i.NEAREST),l===!0&&(ye.length=0,U.length=0,ye.push(i.COLOR_ATTACHMENT0+pe),T.depthBuffer&&T.resolveDepthBuffer===!1&&(ye.push(Z),U.push(Z),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,U)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ye))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),le)for(let pe=0;pe<_.length;pe++){t.bindFramebuffer(i.FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pe,i.RENDERBUFFER,Ee.__webglColorRenderbuffer[pe]);let it=n.get(_[pe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ee.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+pe,i.TEXTURE_2D,it,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ee.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.resolveDepthBuffer===!1&&l){let _=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[_])}}}function Je(T){return Math.min(s.maxSamples,T.samples)}function qe(T){let _=n.get(T);return T.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function Pe(T){let _=a.render.frame;h.get(T)!==_&&(h.set(T,_),T.update())}function _t(T,_){let V=T.colorSpace,J=T.format,K=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||V!==ks&&V!==yi&&(st.getTransfer(V)===ut?(J!==An||K!==ti)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),_}function Le(T){return typeof HTMLImageElement!="undefined"&&T instanceof HTMLImageElement?(c.width=T.naturalWidth||T.width,c.height=T.naturalHeight||T.height):typeof VideoFrame!="undefined"&&T instanceof VideoFrame?(c.width=T.displayWidth,c.height=T.displayHeight):(c.width=T.width,c.height=T.height),c}this.allocateTextureUnit=P,this.resetTextureUnits=z,this.setTexture2D=q,this.setTexture2DArray=F,this.setTexture3D=X,this.setTextureCube=H,this.rebindTextures=Fe,this.setupRenderTarget=gt,this.updateRenderTargetMipmap=je,this.updateMultisampleRenderTarget=en,this.setupDepthRenderbuffer=ze,this.setupFrameBufferTexture=ve,this.useMultisampledRTT=qe}function ux(i,e){function t(n,s=yi){let r,a=st.getTransfer(s);if(n===ti)return i.UNSIGNED_BYTE;if(n===fc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===pc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===_u)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===vu)return i.BYTE;if(n===yu)return i.SHORT;if(n===cr)return i.UNSIGNED_SHORT;if(n===dc)return i.INT;if(n===Xi)return i.UNSIGNED_INT;if(n===Kn)return i.FLOAT;if(n===xr)return i.HALF_FLOAT;if(n===bu)return i.ALPHA;if(n===Mu)return i.RGB;if(n===An)return i.RGBA;if(n===wu)return i.LUMINANCE;if(n===Su)return i.LUMINANCE_ALPHA;if(n===_s)return i.DEPTH_COMPONENT;if(n===As)return i.DEPTH_STENCIL;if(n===Eu)return i.RED;if(n===mc)return i.RED_INTEGER;if(n===Tu)return i.RG;if(n===gc)return i.RG_INTEGER;if(n===xc)return i.RGBA_INTEGER;if(n===sa||n===ra||n===aa||n===oa)if(a===ut)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===sa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ra)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===aa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===oa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===sa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ra)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===aa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===oa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===el||n===tl||n===nl||n===il)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===el)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===tl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===nl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===il)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===sl||n===rl||n===al)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===sl||n===rl)return a===ut?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===al)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===ol||n===ll||n===cl||n===hl||n===ul||n===dl||n===fl||n===pl||n===ml||n===gl||n===xl||n===vl||n===yl||n===_l)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ol)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ll)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===cl)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===hl)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ul)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===dl)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===fl)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===pl)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ml)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===gl)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===xl)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===vl)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===yl)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===_l)return a===ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===la||n===bl||n===Ml)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===la)return a===ut?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===bl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ml)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Au||n===wl||n===Sl||n===El)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===la)return r.COMPRESSED_RED_RGTC1_EXT;if(n===wl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Sl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===El)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ts?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Bl=class extends Ot{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},Tt=class extends Zt{constructor(){super(),this.isGroup=!0,this.type="Group"}},dx={type:"move"},rr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Tt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Tt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new A,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new A),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Tt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new A,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new A),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,n),d=this._getHandJoint(c,x);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),p=.02,g=.005;c.inputState.pinching&&f>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(dx)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Tt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},fx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,px=`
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

}`,Hl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let s=new hn,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new On({vertexShader:fx,fragmentShader:px,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new de(new Ct(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Vl=class extends wi{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,f=null,p=null,g=null,x=new Hl,m=t.getContextAttributes(),d=null,S=null,w=[],v=[],C=new Re,E=null,R=new Ot;R.viewport=new dt;let I=new Ot;I.viewport=new dt;let b=[R,I],y=new Bl,L=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let ee=w[Y];return ee===void 0&&(ee=new rr,w[Y]=ee),ee.getTargetRaySpace()},this.getControllerGrip=function(Y){let ee=w[Y];return ee===void 0&&(ee=new rr,w[Y]=ee),ee.getGripSpace()},this.getHand=function(Y){let ee=w[Y];return ee===void 0&&(ee=new rr,w[Y]=ee),ee.getHandSpace()};function P(Y){let ee=v.indexOf(Y.inputSource);if(ee===-1)return;let ve=w[ee];ve!==void 0&&(ve.update(Y.inputSource,Y.frame,c||a),ve.dispatchEvent({type:Y.type,data:Y.inputSource}))}function B(){s.removeEventListener("select",P),s.removeEventListener("selectstart",P),s.removeEventListener("selectend",P),s.removeEventListener("squeeze",P),s.removeEventListener("squeezestart",P),s.removeEventListener("squeezeend",P),s.removeEventListener("end",B),s.removeEventListener("inputsourceschange",q);for(let Y=0;Y<w.length;Y++){let ee=v[Y];ee!==null&&(v[Y]=null,w[Y].disconnect(ee))}L=null,z=null,x.reset(),e.setRenderTarget(d),p=null,f=null,u=null,s=null,S=null,at.stop(),n.isPresenting=!1,e.setPixelRatio(E),e.setSize(C.width,C.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){o=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(d=e.getRenderTarget(),s.addEventListener("select",P),s.addEventListener("selectstart",P),s.addEventListener("selectend",P),s.addEventListener("squeeze",P),s.addEventListener("squeezestart",P),s.addEventListener("squeezeend",P),s.addEventListener("end",B),s.addEventListener("inputsourceschange",q),m.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(C),s.renderState.layers===void 0){let ee={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,ee),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new ni(p.framebufferWidth,p.framebufferHeight,{format:An,type:ti,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let ee=null,ve=null,se=null;m.depth&&(se=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ee=m.stencil?As:_s,ve=m.stencil?Ts:Xi);let Ce={colorFormat:t.RGBA8,depthFormat:se,scaleFactor:r};u=new XRWebGLBinding(s,t),f=u.createProjectionLayer(Ce),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new ni(f.textureWidth,f.textureHeight,{format:An,type:ti,depthTexture:new ya(f.textureWidth,f.textureHeight,ve,void 0,void 0,void 0,void 0,void 0,void 0,ee),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),at.setContext(s),at.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function q(Y){for(let ee=0;ee<Y.removed.length;ee++){let ve=Y.removed[ee],se=v.indexOf(ve);se>=0&&(v[se]=null,w[se].disconnect(ve))}for(let ee=0;ee<Y.added.length;ee++){let ve=Y.added[ee],se=v.indexOf(ve);if(se===-1){for(let ze=0;ze<w.length;ze++)if(ze>=v.length){v.push(ve),se=ze;break}else if(v[ze]===null){v[ze]=ve,se=ze;break}if(se===-1)break}let Ce=w[se];Ce&&Ce.connect(ve)}}let F=new A,X=new A;function H(Y,ee,ve){F.setFromMatrixPosition(ee.matrixWorld),X.setFromMatrixPosition(ve.matrixWorld);let se=F.distanceTo(X),Ce=ee.projectionMatrix.elements,ze=ve.projectionMatrix.elements,Fe=Ce[14]/(Ce[10]-1),gt=Ce[14]/(Ce[10]+1),je=(Ce[9]+1)/Ce[5],ye=(Ce[9]-1)/Ce[5],U=(Ce[8]-1)/Ce[0],en=(ze[8]+1)/ze[0],Je=Fe*U,qe=Fe*en,Pe=se/(-U+en),_t=Pe*-U;if(ee.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(_t),Y.translateZ(Pe),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),Ce[10]===-1)Y.projectionMatrix.copy(ee.projectionMatrix),Y.projectionMatrixInverse.copy(ee.projectionMatrixInverse);else{let Le=Fe+Pe,T=gt+Pe,_=Je-_t,V=qe+(se-_t),J=je*gt/T*Le,K=ye*gt/T*Le;Y.projectionMatrix.makePerspective(_,V,J,K,Le,T),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function ne(Y,ee){ee===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(ee.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let ee=Y.near,ve=Y.far;x.texture!==null&&(x.depthNear>0&&(ee=x.depthNear),x.depthFar>0&&(ve=x.depthFar)),y.near=I.near=R.near=ee,y.far=I.far=R.far=ve,(L!==y.near||z!==y.far)&&(s.updateRenderState({depthNear:y.near,depthFar:y.far}),L=y.near,z=y.far),R.layers.mask=Y.layers.mask|2,I.layers.mask=Y.layers.mask|4,y.layers.mask=R.layers.mask|I.layers.mask;let se=Y.parent,Ce=y.cameras;ne(y,se);for(let ze=0;ze<Ce.length;ze++)ne(Ce[ze],se);Ce.length===2?H(y,R,I):y.projectionMatrix.copy(R.projectionMatrix),ae(Y,y,se)};function ae(Y,ee,ve){ve===null?Y.matrix.copy(ee.matrixWorld):(Y.matrix.copy(ve.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(ee.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(ee.projectionMatrix),Y.projectionMatrixInverse.copy(ee.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=hr*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(f===null&&p===null))return l},this.setFoveation=function(Y){l=Y,f!==null&&(f.fixedFoveation=Y),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=Y)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(y)};let _e=null;function De(Y,ee){if(h=ee.getViewerPose(c||a),g=ee,h!==null){let ve=h.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let se=!1;ve.length!==y.cameras.length&&(y.cameras.length=0,se=!0);for(let ze=0;ze<ve.length;ze++){let Fe=ve[ze],gt=null;if(p!==null)gt=p.getViewport(Fe);else{let ye=u.getViewSubImage(f,Fe);gt=ye.viewport,ze===0&&(e.setRenderTargetTextures(S,ye.colorTexture,f.ignoreDepthValues?void 0:ye.depthStencilTexture),e.setRenderTarget(S))}let je=b[ze];je===void 0&&(je=new Ot,je.layers.enable(ze),je.viewport=new dt,b[ze]=je),je.matrix.fromArray(Fe.transform.matrix),je.matrix.decompose(je.position,je.quaternion,je.scale),je.projectionMatrix.fromArray(Fe.projectionMatrix),je.projectionMatrixInverse.copy(je.projectionMatrix).invert(),je.viewport.set(gt.x,gt.y,gt.width,gt.height),ze===0&&(y.matrix.copy(je.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),se===!0&&y.cameras.push(je)}let Ce=s.enabledFeatures;if(Ce&&Ce.includes("depth-sensing")){let ze=u.getDepthInformation(ve[0]);ze&&ze.isValid&&ze.texture&&x.init(e,ze,s.renderState)}}for(let ve=0;ve<w.length;ve++){let se=v[ve],Ce=w[ve];se!==null&&Ce!==void 0&&Ce.update(se,ee,c||a)}_e&&_e(Y,ee),ee.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ee}),g=null}let at=new zu;at.setAnimationLoop(De),this.setAnimationLoop=function(Y){_e=Y},this.dispose=function(){}}},Bi=new yn,mx=new wt;function gx(i,e){function t(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function n(m,d){d.color.getRGB(m.fogColor.value,Iu(i)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function s(m,d,S,w,v){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(m,d):d.isMeshToonMaterial?(r(m,d),u(m,d)):d.isMeshPhongMaterial?(r(m,d),h(m,d)):d.isMeshStandardMaterial?(r(m,d),f(m,d),d.isMeshPhysicalMaterial&&p(m,d,v)):d.isMeshMatcapMaterial?(r(m,d),g(m,d)):d.isMeshDepthMaterial?r(m,d):d.isMeshDistanceMaterial?(r(m,d),x(m,d)):d.isMeshNormalMaterial?r(m,d):d.isLineBasicMaterial?(a(m,d),d.isLineDashedMaterial&&o(m,d)):d.isPointsMaterial?l(m,d,S,w):d.isSpriteMaterial?c(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,t(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===Yt&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,t(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===Yt&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,t(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,t(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);let S=e.get(d),w=S.envMap,v=S.envMapRotation;w&&(m.envMap.value=w,Bi.copy(v),Bi.x*=-1,Bi.y*=-1,Bi.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(Bi.y*=-1,Bi.z*=-1),m.envMapRotation.value.setFromMatrix4(mx.makeRotationFromEuler(Bi)),m.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap&&(m.lightMap.value=d.lightMap,m.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,m.lightMapTransform)),d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,m.aoMapTransform))}function a(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform))}function o(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function l(m,d,S,w){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*S,m.scale.value=w*.5,d.map&&(m.map.value=d.map,t(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function c(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function h(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function u(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function f(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,m.roughnessMapTransform)),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function p(m,d,S){m.ior.value=d.ior,d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Yt&&m.clearcoatNormalScale.value.negate())),d.dispersion>0&&(m.dispersion.value=d.dispersion),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=S.texture,m.transmissionSamplerSize.value.set(S.width,S.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,d){d.matcap&&(m.matcap.value=d.matcap)}function x(m,d){let S=e.get(d).light;m.referencePosition.value.setFromMatrixPosition(S.matrixWorld),m.nearDistance.value=S.shadow.camera.near,m.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function xx(i,e,t,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(S,w){let v=w.program;n.uniformBlockBinding(S,v)}function c(S,w){let v=s[S.id];v===void 0&&(g(S),v=h(S),s[S.id]=v,S.addEventListener("dispose",m));let C=w.program;n.updateUBOMapping(S,C);let E=e.render.frame;r[S.id]!==E&&(f(S),r[S.id]=E)}function h(S){let w=u();S.__bindingPointIndex=w;let v=i.createBuffer(),C=S.__size,E=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,C,E),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,w,v),v}function u(){for(let S=0;S<o;S++)if(a.indexOf(S)===-1)return a.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(S){let w=s[S.id],v=S.uniforms,C=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,w);for(let E=0,R=v.length;E<R;E++){let I=Array.isArray(v[E])?v[E]:[v[E]];for(let b=0,y=I.length;b<y;b++){let L=I[b];if(p(L,E,b,C)===!0){let z=L.__offset,P=Array.isArray(L.value)?L.value:[L.value],B=0;for(let q=0;q<P.length;q++){let F=P[q],X=x(F);typeof F=="number"||typeof F=="boolean"?(L.__data[0]=F,i.bufferSubData(i.UNIFORM_BUFFER,z+B,L.__data)):F.isMatrix3?(L.__data[0]=F.elements[0],L.__data[1]=F.elements[1],L.__data[2]=F.elements[2],L.__data[3]=0,L.__data[4]=F.elements[3],L.__data[5]=F.elements[4],L.__data[6]=F.elements[5],L.__data[7]=0,L.__data[8]=F.elements[6],L.__data[9]=F.elements[7],L.__data[10]=F.elements[8],L.__data[11]=0):(F.toArray(L.__data,B),B+=X.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,z,L.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(S,w,v,C){let E=S.value,R=w+"_"+v;if(C[R]===void 0)return typeof E=="number"||typeof E=="boolean"?C[R]=E:C[R]=E.clone(),!0;{let I=C[R];if(typeof E=="number"||typeof E=="boolean"){if(I!==E)return C[R]=E,!0}else if(I.equals(E)===!1)return I.copy(E),!0}return!1}function g(S){let w=S.uniforms,v=0,C=16;for(let R=0,I=w.length;R<I;R++){let b=Array.isArray(w[R])?w[R]:[w[R]];for(let y=0,L=b.length;y<L;y++){let z=b[y],P=Array.isArray(z.value)?z.value:[z.value];for(let B=0,q=P.length;B<q;B++){let F=P[B],X=x(F),H=v%C,ne=H%X.boundary,ae=H+ne;v+=ne,ae!==0&&C-ae<X.storage&&(v+=C-ae),z.__data=new Float32Array(X.storage/Float32Array.BYTES_PER_ELEMENT),z.__offset=v,v+=X.storage}}}let E=v%C;return E>0&&(v+=C-E),S.__size=v,S.__cache={},this}function x(S){let w={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(w.boundary=4,w.storage=4):S.isVector2?(w.boundary=8,w.storage=8):S.isVector3||S.isColor?(w.boundary=16,w.storage=12):S.isVector4?(w.boundary=16,w.storage=16):S.isMatrix3?(w.boundary=48,w.storage=48):S.isMatrix4?(w.boundary=64,w.storage=64):S.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",S),w}function m(S){let w=S.target;w.removeEventListener("dispose",m);let v=a.indexOf(w.__bindingPointIndex);a.splice(v,1),i.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function d(){for(let S in s)i.deleteBuffer(s[S]);a=[],s={},r={}}return{bind:l,update:c,dispose:d}}var _a=class{constructor(e={}){let{canvas:t=bf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext!="undefined"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let g=new Uint32Array(4),x=new Int32Array(4),m=null,d=null,S=[],w=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Nt,this.toneMapping=bi,this.toneMappingExposure=1;let v=this,C=!1,E=0,R=0,I=null,b=-1,y=null,L=new dt,z=new dt,P=null,B=new $e(0),q=0,F=t.width,X=t.height,H=1,ne=null,ae=null,_e=new dt(0,0,F,X),De=new dt(0,0,F,X),at=!1,Y=new fr,ee=!1,ve=!1,se=new wt,Ce=new wt,ze=new A,Fe=new dt,gt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},je=!1;function ye(){return I===null?H:1}let U=n;function en(M,N){return t.getContext(M,N)}try{let M={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${cc}`),t.addEventListener("webglcontextlost",j,!1),t.addEventListener("webglcontextrestored",fe,!1),t.addEventListener("webglcontextcreationerror",he,!1),U===null){let N="webgl2";if(U=en(N,M),U===null)throw en(N)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(M){throw console.error("THREE.WebGLRenderer: "+M.message),M}let Je,qe,Pe,_t,Le,T,_,V,J,K,Z,Ee,le,pe,it,te,me,Ie,ke,ge,tt,We,xt,k;function oe(){Je=new zg(U),Je.init(),We=new ux(U,Je),qe=new Ag(U,Je,e,We),Pe=new lx(U,Je),qe.reverseDepthBuffer&&f&&Pe.buffers.depth.setReversed(!0),_t=new Ug(U),Le=new Z0,T=new hx(U,Je,Pe,Le,qe,We,_t),_=new Cg(v),V=new Ig(v),J=new $f(U),xt=new Eg(U,J),K=new Dg(U,J,_t,xt),Z=new Og(U,K,J,_t),ke=new Ng(U,qe,T),te=new Rg(Le),Ee=new Y0(v,_,V,Je,qe,xt,te),le=new gx(v,Le),pe=new j0,it=new ix(Je),Ie=new Sg(v,_,V,Pe,Z,p,l),me=new ax(v,Z,qe),k=new xx(U,_t,qe,Pe),ge=new Tg(U,Je,_t),tt=new kg(U,Je,_t),_t.programs=Ee.programs,v.capabilities=qe,v.extensions=Je,v.properties=Le,v.renderLists=pe,v.shadowMap=me,v.state=Pe,v.info=_t}oe();let W=new Vl(v,U);this.xr=W,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let M=Je.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){let M=Je.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return H},this.setPixelRatio=function(M){M!==void 0&&(H=M,this.setSize(F,X,!1))},this.getSize=function(M){return M.set(F,X)},this.setSize=function(M,N,$=!0){if(W.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}F=M,X=N,t.width=Math.floor(M*H),t.height=Math.floor(N*H),$===!0&&(t.style.width=M+"px",t.style.height=N+"px"),this.setViewport(0,0,M,N)},this.getDrawingBufferSize=function(M){return M.set(F*H,X*H).floor()},this.setDrawingBufferSize=function(M,N,$){F=M,X=N,H=$,t.width=Math.floor(M*$),t.height=Math.floor(N*$),this.setViewport(0,0,M,N)},this.getCurrentViewport=function(M){return M.copy(L)},this.getViewport=function(M){return M.copy(_e)},this.setViewport=function(M,N,$,G){M.isVector4?_e.set(M.x,M.y,M.z,M.w):_e.set(M,N,$,G),Pe.viewport(L.copy(_e).multiplyScalar(H).round())},this.getScissor=function(M){return M.copy(De)},this.setScissor=function(M,N,$,G){M.isVector4?De.set(M.x,M.y,M.z,M.w):De.set(M,N,$,G),Pe.scissor(z.copy(De).multiplyScalar(H).round())},this.getScissorTest=function(){return at},this.setScissorTest=function(M){Pe.setScissorTest(at=M)},this.setOpaqueSort=function(M){ne=M},this.setTransparentSort=function(M){ae=M},this.getClearColor=function(M){return M.copy(Ie.getClearColor())},this.setClearColor=function(){Ie.setClearColor.apply(Ie,arguments)},this.getClearAlpha=function(){return Ie.getClearAlpha()},this.setClearAlpha=function(){Ie.setClearAlpha.apply(Ie,arguments)},this.clear=function(M=!0,N=!0,$=!0){let G=0;if(M){let O=!1;if(I!==null){let ie=I.texture.format;O=ie===xc||ie===gc||ie===mc}if(O){let ie=I.texture.type,ue=ie===ti||ie===Xi||ie===cr||ie===Ts||ie===fc||ie===pc,be=Ie.getClearColor(),Me=Ie.getClearAlpha(),Ne=be.r,He=be.g,we=be.b;ue?(g[0]=Ne,g[1]=He,g[2]=we,g[3]=Me,U.clearBufferuiv(U.COLOR,0,g)):(x[0]=Ne,x[1]=He,x[2]=we,x[3]=Me,U.clearBufferiv(U.COLOR,0,x))}else G|=U.COLOR_BUFFER_BIT}N&&(G|=U.DEPTH_BUFFER_BIT),$&&(G|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",j,!1),t.removeEventListener("webglcontextrestored",fe,!1),t.removeEventListener("webglcontextcreationerror",he,!1),pe.dispose(),it.dispose(),Le.dispose(),_.dispose(),V.dispose(),Z.dispose(),xt.dispose(),k.dispose(),Ee.dispose(),W.dispose(),W.removeEventListener("sessionstart",jc),W.removeEventListener("sessionend",Kc),Di.stop()};function j(M){M.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),C=!0}function fe(){console.log("THREE.WebGLRenderer: Context Restored."),C=!1;let M=_t.autoReset,N=me.enabled,$=me.autoUpdate,G=me.needsUpdate,O=me.type;oe(),_t.autoReset=M,me.enabled=N,me.autoUpdate=$,me.needsUpdate=G,me.type=O}function he(M){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function Be(M){let N=M.target;N.removeEventListener("dispose",Be),At(N)}function At(M){qt(M),Le.remove(M)}function qt(M){let N=Le.get(M).programs;N!==void 0&&(N.forEach(function($){Ee.releaseProgram($)}),M.isShaderMaterial&&Ee.releaseShaderCache(M))}this.renderBufferDirect=function(M,N,$,G,O,ie){N===null&&(N=gt);let ue=O.isMesh&&O.matrixWorld.determinant()<0,be=gd(M,N,$,G,O);Pe.setMaterial(G,ue);let Me=$.index,Ne=1;if(G.wireframe===!0){if(Me=K.getWireframeAttribute($),Me===void 0)return;Ne=2}let He=$.drawRange,we=$.attributes.position,rt=He.start*Ne,vt=(He.start+He.count)*Ne;ie!==null&&(rt=Math.max(rt,ie.start*Ne),vt=Math.min(vt,(ie.start+ie.count)*Ne)),Me!==null?(rt=Math.max(rt,0),vt=Math.min(vt,Me.count)):we!=null&&(rt=Math.max(rt,0),vt=Math.min(vt,we.count));let bt=vt-rt;if(bt<0||bt===1/0)return;xt.setup(O,G,be,$,Me);let tn,ot=ge;if(Me!==null&&(tn=J.get(Me),ot=tt,ot.setIndex(tn)),O.isMesh)G.wireframe===!0?(Pe.setLineWidth(G.wireframeLinewidth*ye()),ot.setMode(U.LINES)):ot.setMode(U.TRIANGLES);else if(O.isLine){let Te=G.linewidth;Te===void 0&&(Te=1),Pe.setLineWidth(Te*ye()),O.isLineSegments?ot.setMode(U.LINES):O.isLineLoop?ot.setMode(U.LINE_LOOP):ot.setMode(U.LINE_STRIP)}else O.isPoints?ot.setMode(U.POINTS):O.isSprite&&ot.setMode(U.TRIANGLES);if(O.isBatchedMesh)if(O._multiDrawInstances!==null)ot.renderMultiDrawInstances(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount,O._multiDrawInstances);else if(Je.get("WEBGL_multi_draw"))ot.renderMultiDraw(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount);else{let Te=O._multiDrawStarts,$n=O._multiDrawCounts,lt=O._multiDrawCount,wn=Me?J.get(Me).bytesPerElement:1,ns=Le.get(G).currentProgram.getUniforms();for(let on=0;on<lt;on++)ns.setValue(U,"_gl_DrawID",on),ot.render(Te[on]/wn,$n[on])}else if(O.isInstancedMesh)ot.renderInstances(rt,bt,O.count);else if($.isInstancedBufferGeometry){let Te=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,$n=Math.min($.instanceCount,Te);ot.renderInstances(rt,bt,$n)}else ot.render(rt,bt)};function ct(M,N,$){M.transparent===!0&&M.side===jn&&M.forceSinglePass===!1?(M.side=Yt,M.needsUpdate=!0,Ir(M,N,$),M.side=Mi,M.needsUpdate=!0,Ir(M,N,$),M.side=jn):Ir(M,N,$)}this.compile=function(M,N,$=null){$===null&&($=M),d=it.get($),d.init(N),w.push(d),$.traverseVisible(function(O){O.isLight&&O.layers.test(N.layers)&&(d.pushLight(O),O.castShadow&&d.pushShadow(O))}),M!==$&&M.traverseVisible(function(O){O.isLight&&O.layers.test(N.layers)&&(d.pushLight(O),O.castShadow&&d.pushShadow(O))}),d.setupLights();let G=new Set;return M.traverse(function(O){if(!(O.isMesh||O.isPoints||O.isLine||O.isSprite))return;let ie=O.material;if(ie)if(Array.isArray(ie))for(let ue=0;ue<ie.length;ue++){let be=ie[ue];ct(be,$,O),G.add(be)}else ct(ie,$,O),G.add(ie)}),w.pop(),d=null,G},this.compileAsync=function(M,N,$=null){let G=this.compile(M,N,$);return new Promise(O=>{function ie(){if(G.forEach(function(ue){Le.get(ue).currentProgram.isReady()&&G.delete(ue)}),G.size===0){O(M);return}setTimeout(ie,10)}Je.get("KHR_parallel_shader_compile")!==null?ie():setTimeout(ie,10)})};let Mn=null;function Vn(M){Mn&&Mn(M)}function jc(){Di.stop()}function Kc(){Di.start()}let Di=new zu;Di.setAnimationLoop(Vn),typeof self!="undefined"&&Di.setContext(self),this.setAnimationLoop=function(M){Mn=M,W.setAnimationLoop(M),M===null?Di.stop():Di.start()},W.addEventListener("sessionstart",jc),W.addEventListener("sessionend",Kc),this.render=function(M,N){if(N!==void 0&&N.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),W.enabled===!0&&W.isPresenting===!0&&(W.cameraAutoUpdate===!0&&W.updateCamera(N),N=W.getCamera()),M.isScene===!0&&M.onBeforeRender(v,M,N,I),d=it.get(M,w.length),d.init(N),w.push(d),Ce.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),Y.setFromProjectionMatrix(Ce),ve=this.localClippingEnabled,ee=te.init(this.clippingPlanes,ve),m=pe.get(M,S.length),m.init(),S.push(m),W.enabled===!0&&W.isPresenting===!0){let ie=v.xr.getDepthSensingMesh();ie!==null&&ao(ie,N,-1/0,v.sortObjects)}ao(M,N,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(ne,ae),je=W.enabled===!1||W.isPresenting===!1||W.hasDepthSensing()===!1,je&&Ie.addToRenderList(m,M),this.info.render.frame++,ee===!0&&te.beginShadows();let $=d.state.shadowsArray;me.render($,M,N),ee===!0&&te.endShadows(),this.info.autoReset===!0&&this.info.reset();let G=m.opaque,O=m.transmissive;if(d.setupLights(),N.isArrayCamera){let ie=N.cameras;if(O.length>0)for(let ue=0,be=ie.length;ue<be;ue++){let Me=ie[ue];eh(G,O,M,Me)}je&&Ie.render(M);for(let ue=0,be=ie.length;ue<be;ue++){let Me=ie[ue];Qc(m,M,Me,Me.viewport)}}else O.length>0&&eh(G,O,M,N),je&&Ie.render(M),Qc(m,M,N);I!==null&&(T.updateMultisampleRenderTarget(I),T.updateRenderTargetMipmap(I)),M.isScene===!0&&M.onAfterRender(v,M,N),xt.resetDefaultState(),b=-1,y=null,w.pop(),w.length>0?(d=w[w.length-1],ee===!0&&te.setGlobalState(v.clippingPlanes,d.state.camera)):d=null,S.pop(),S.length>0?m=S[S.length-1]:m=null};function ao(M,N,$,G){if(M.visible===!1)return;if(M.layers.test(N.layers)){if(M.isGroup)$=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(N);else if(M.isLight)d.pushLight(M),M.castShadow&&d.pushShadow(M);else if(M.isSprite){if(!M.frustumCulled||Y.intersectsSprite(M)){G&&Fe.setFromMatrixPosition(M.matrixWorld).applyMatrix4(Ce);let ue=Z.update(M),be=M.material;be.visible&&m.push(M,ue,be,$,Fe.z,null)}}else if((M.isMesh||M.isLine||M.isPoints)&&(!M.frustumCulled||Y.intersectsObject(M))){let ue=Z.update(M),be=M.material;if(G&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),Fe.copy(M.boundingSphere.center)):(ue.boundingSphere===null&&ue.computeBoundingSphere(),Fe.copy(ue.boundingSphere.center)),Fe.applyMatrix4(M.matrixWorld).applyMatrix4(Ce)),Array.isArray(be)){let Me=ue.groups;for(let Ne=0,He=Me.length;Ne<He;Ne++){let we=Me[Ne],rt=be[we.materialIndex];rt&&rt.visible&&m.push(M,ue,rt,$,Fe.z,we)}}else be.visible&&m.push(M,ue,be,$,Fe.z,null)}}let ie=M.children;for(let ue=0,be=ie.length;ue<be;ue++)ao(ie[ue],N,$,G)}function Qc(M,N,$,G){let O=M.opaque,ie=M.transmissive,ue=M.transparent;d.setupLightsView($),ee===!0&&te.setGlobalState(v.clippingPlanes,$),G&&Pe.viewport(L.copy(G)),O.length>0&&Pr(O,N,$),ie.length>0&&Pr(ie,N,$),ue.length>0&&Pr(ue,N,$),Pe.buffers.depth.setTest(!0),Pe.buffers.depth.setMask(!0),Pe.buffers.color.setMask(!0),Pe.setPolygonOffset(!1)}function eh(M,N,$,G){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[G.id]===void 0&&(d.state.transmissionRenderTarget[G.id]=new ni(1,1,{generateMipmaps:!0,type:Je.has("EXT_color_buffer_half_float")||Je.has("EXT_color_buffer_float")?xr:ti,minFilter:Wi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:st.workingColorSpace}));let ie=d.state.transmissionRenderTarget[G.id],ue=G.viewport||L;ie.setSize(ue.z,ue.w);let be=v.getRenderTarget();v.setRenderTarget(ie),v.getClearColor(B),q=v.getClearAlpha(),q<1&&v.setClearColor(16777215,.5),v.clear(),je&&Ie.render($);let Me=v.toneMapping;v.toneMapping=bi;let Ne=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),d.setupLightsView(G),ee===!0&&te.setGlobalState(v.clippingPlanes,G),Pr(M,$,G),T.updateMultisampleRenderTarget(ie),T.updateRenderTargetMipmap(ie),Je.has("WEBGL_multisampled_render_to_texture")===!1){let He=!1;for(let we=0,rt=N.length;we<rt;we++){let vt=N[we],bt=vt.object,tn=vt.geometry,ot=vt.material,Te=vt.group;if(ot.side===jn&&bt.layers.test(G.layers)){let $n=ot.side;ot.side=Yt,ot.needsUpdate=!0,th(bt,$,G,tn,ot,Te),ot.side=$n,ot.needsUpdate=!0,He=!0}}He===!0&&(T.updateMultisampleRenderTarget(ie),T.updateRenderTargetMipmap(ie))}v.setRenderTarget(be),v.setClearColor(B,q),Ne!==void 0&&(G.viewport=Ne),v.toneMapping=Me}function Pr(M,N,$){let G=N.isScene===!0?N.overrideMaterial:null;for(let O=0,ie=M.length;O<ie;O++){let ue=M[O],be=ue.object,Me=ue.geometry,Ne=G===null?ue.material:G,He=ue.group;be.layers.test($.layers)&&th(be,N,$,Me,Ne,He)}}function th(M,N,$,G,O,ie){M.onBeforeRender(v,N,$,G,O,ie),M.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),O.onBeforeRender(v,N,$,G,M,ie),O.transparent===!0&&O.side===jn&&O.forceSinglePass===!1?(O.side=Yt,O.needsUpdate=!0,v.renderBufferDirect($,N,G,O,M,ie),O.side=Mi,O.needsUpdate=!0,v.renderBufferDirect($,N,G,O,M,ie),O.side=jn):v.renderBufferDirect($,N,G,O,M,ie),M.onAfterRender(v,N,$,G,O,ie)}function Ir(M,N,$){N.isScene!==!0&&(N=gt);let G=Le.get(M),O=d.state.lights,ie=d.state.shadowsArray,ue=O.state.version,be=Ee.getParameters(M,O.state,ie,N,$),Me=Ee.getProgramCacheKey(be),Ne=G.programs;G.environment=M.isMeshStandardMaterial?N.environment:null,G.fog=N.fog,G.envMap=(M.isMeshStandardMaterial?V:_).get(M.envMap||G.environment),G.envMapRotation=G.environment!==null&&M.envMap===null?N.environmentRotation:M.envMapRotation,Ne===void 0&&(M.addEventListener("dispose",Be),Ne=new Map,G.programs=Ne);let He=Ne.get(Me);if(He!==void 0){if(G.currentProgram===He&&G.lightsStateVersion===ue)return ih(M,be),He}else be.uniforms=Ee.getUniforms(M),M.onBeforeCompile(be,v),He=Ee.acquireProgram(be,Me),Ne.set(Me,He),G.uniforms=be.uniforms;let we=G.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(we.clippingPlanes=te.uniform),ih(M,be),G.needsLights=vd(M),G.lightsStateVersion=ue,G.needsLights&&(we.ambientLightColor.value=O.state.ambient,we.lightProbe.value=O.state.probe,we.directionalLights.value=O.state.directional,we.directionalLightShadows.value=O.state.directionalShadow,we.spotLights.value=O.state.spot,we.spotLightShadows.value=O.state.spotShadow,we.rectAreaLights.value=O.state.rectArea,we.ltc_1.value=O.state.rectAreaLTC1,we.ltc_2.value=O.state.rectAreaLTC2,we.pointLights.value=O.state.point,we.pointLightShadows.value=O.state.pointShadow,we.hemisphereLights.value=O.state.hemi,we.directionalShadowMap.value=O.state.directionalShadowMap,we.directionalShadowMatrix.value=O.state.directionalShadowMatrix,we.spotShadowMap.value=O.state.spotShadowMap,we.spotLightMatrix.value=O.state.spotLightMatrix,we.spotLightMap.value=O.state.spotLightMap,we.pointShadowMap.value=O.state.pointShadowMap,we.pointShadowMatrix.value=O.state.pointShadowMatrix),G.currentProgram=He,G.uniformsList=null,He}function nh(M){if(M.uniformsList===null){let N=M.currentProgram.getUniforms();M.uniformsList=Ms.seqWithValue(N.seq,M.uniforms)}return M.uniformsList}function ih(M,N){let $=Le.get(M);$.outputColorSpace=N.outputColorSpace,$.batching=N.batching,$.batchingColor=N.batchingColor,$.instancing=N.instancing,$.instancingColor=N.instancingColor,$.instancingMorph=N.instancingMorph,$.skinning=N.skinning,$.morphTargets=N.morphTargets,$.morphNormals=N.morphNormals,$.morphColors=N.morphColors,$.morphTargetsCount=N.morphTargetsCount,$.numClippingPlanes=N.numClippingPlanes,$.numIntersection=N.numClipIntersection,$.vertexAlphas=N.vertexAlphas,$.vertexTangents=N.vertexTangents,$.toneMapping=N.toneMapping}function gd(M,N,$,G,O){N.isScene!==!0&&(N=gt),T.resetTextureUnits();let ie=N.fog,ue=G.isMeshStandardMaterial?N.environment:null,be=I===null?v.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:ks,Me=(G.isMeshStandardMaterial?V:_).get(G.envMap||ue),Ne=G.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,He=!!$.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),we=!!$.morphAttributes.position,rt=!!$.morphAttributes.normal,vt=!!$.morphAttributes.color,bt=bi;G.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(bt=v.toneMapping);let tn=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,ot=tn!==void 0?tn.length:0,Te=Le.get(G),$n=d.state.lights;if(ee===!0&&(ve===!0||M!==y)){let gn=M===y&&G.id===b;te.setState(G,M,gn)}let lt=!1;G.version===Te.__version?(Te.needsLights&&Te.lightsStateVersion!==$n.state.version||Te.outputColorSpace!==be||O.isBatchedMesh&&Te.batching===!1||!O.isBatchedMesh&&Te.batching===!0||O.isBatchedMesh&&Te.batchingColor===!0&&O.colorTexture===null||O.isBatchedMesh&&Te.batchingColor===!1&&O.colorTexture!==null||O.isInstancedMesh&&Te.instancing===!1||!O.isInstancedMesh&&Te.instancing===!0||O.isSkinnedMesh&&Te.skinning===!1||!O.isSkinnedMesh&&Te.skinning===!0||O.isInstancedMesh&&Te.instancingColor===!0&&O.instanceColor===null||O.isInstancedMesh&&Te.instancingColor===!1&&O.instanceColor!==null||O.isInstancedMesh&&Te.instancingMorph===!0&&O.morphTexture===null||O.isInstancedMesh&&Te.instancingMorph===!1&&O.morphTexture!==null||Te.envMap!==Me||G.fog===!0&&Te.fog!==ie||Te.numClippingPlanes!==void 0&&(Te.numClippingPlanes!==te.numPlanes||Te.numIntersection!==te.numIntersection)||Te.vertexAlphas!==Ne||Te.vertexTangents!==He||Te.morphTargets!==we||Te.morphNormals!==rt||Te.morphColors!==vt||Te.toneMapping!==bt||Te.morphTargetsCount!==ot)&&(lt=!0):(lt=!0,Te.__version=G.version);let wn=Te.currentProgram;lt===!0&&(wn=Ir(G,N,O));let ns=!1,on=!1,Xs=!1,Mt=wn.getUniforms(),kn=Te.uniforms;if(Pe.useProgram(wn.program)&&(ns=!0,on=!0,Xs=!0),G.id!==b&&(b=G.id,on=!0),ns||y!==M){Pe.buffers.depth.getReversed()?(se.copy(M.projectionMatrix),wf(se),Sf(se),Mt.setValue(U,"projectionMatrix",se)):Mt.setValue(U,"projectionMatrix",M.projectionMatrix),Mt.setValue(U,"viewMatrix",M.matrixWorldInverse);let ui=Mt.map.cameraPosition;ui!==void 0&&ui.setValue(U,ze.setFromMatrixPosition(M.matrixWorld)),qe.logarithmicDepthBuffer&&Mt.setValue(U,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&Mt.setValue(U,"isOrthographic",M.isOrthographicCamera===!0),y!==M&&(y=M,on=!0,Xs=!0)}if(O.isSkinnedMesh){Mt.setOptional(U,O,"bindMatrix"),Mt.setOptional(U,O,"bindMatrixInverse");let gn=O.skeleton;gn&&(gn.boneTexture===null&&gn.computeBoneTexture(),Mt.setValue(U,"boneTexture",gn.boneTexture,T))}O.isBatchedMesh&&(Mt.setOptional(U,O,"batchingTexture"),Mt.setValue(U,"batchingTexture",O._matricesTexture,T),Mt.setOptional(U,O,"batchingIdTexture"),Mt.setValue(U,"batchingIdTexture",O._indirectTexture,T),Mt.setOptional(U,O,"batchingColorTexture"),O._colorsTexture!==null&&Mt.setValue(U,"batchingColorTexture",O._colorsTexture,T));let Ys=$.morphAttributes;if((Ys.position!==void 0||Ys.normal!==void 0||Ys.color!==void 0)&&ke.update(O,$,wn),(on||Te.receiveShadow!==O.receiveShadow)&&(Te.receiveShadow=O.receiveShadow,Mt.setValue(U,"receiveShadow",O.receiveShadow)),G.isMeshGouraudMaterial&&G.envMap!==null&&(kn.envMap.value=Me,kn.flipEnvMap.value=Me.isCubeTexture&&Me.isRenderTargetTexture===!1?-1:1),G.isMeshStandardMaterial&&G.envMap===null&&N.environment!==null&&(kn.envMapIntensity.value=N.environmentIntensity),on&&(Mt.setValue(U,"toneMappingExposure",v.toneMappingExposure),Te.needsLights&&xd(kn,Xs),ie&&G.fog===!0&&le.refreshFogUniforms(kn,ie),le.refreshMaterialUniforms(kn,G,H,X,d.state.transmissionRenderTarget[M.id]),Ms.upload(U,nh(Te),kn,T)),G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(Ms.upload(U,nh(Te),kn,T),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&Mt.setValue(U,"center",O.center),Mt.setValue(U,"modelViewMatrix",O.modelViewMatrix),Mt.setValue(U,"normalMatrix",O.normalMatrix),Mt.setValue(U,"modelMatrix",O.matrixWorld),G.isShaderMaterial||G.isRawShaderMaterial){let gn=G.uniformsGroups;for(let ui=0,di=gn.length;ui<di;ui++){let sh=gn[ui];k.update(sh,wn),k.bind(sh,wn)}}return wn}function xd(M,N){M.ambientLightColor.needsUpdate=N,M.lightProbe.needsUpdate=N,M.directionalLights.needsUpdate=N,M.directionalLightShadows.needsUpdate=N,M.pointLights.needsUpdate=N,M.pointLightShadows.needsUpdate=N,M.spotLights.needsUpdate=N,M.spotLightShadows.needsUpdate=N,M.rectAreaLights.needsUpdate=N,M.hemisphereLights.needsUpdate=N}function vd(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(M,N,$){Le.get(M.texture).__webglTexture=N,Le.get(M.depthTexture).__webglTexture=$;let G=Le.get(M);G.__hasExternalTextures=!0,G.__autoAllocateDepthBuffer=$===void 0,G.__autoAllocateDepthBuffer||Je.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),G.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(M,N){let $=Le.get(M);$.__webglFramebuffer=N,$.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(M,N=0,$=0){I=M,E=N,R=$;let G=!0,O=null,ie=!1,ue=!1;if(M){let Me=Le.get(M);if(Me.__useDefaultFramebuffer!==void 0)Pe.bindFramebuffer(U.FRAMEBUFFER,null),G=!1;else if(Me.__webglFramebuffer===void 0)T.setupRenderTarget(M);else if(Me.__hasExternalTextures)T.rebindTextures(M,Le.get(M.texture).__webglTexture,Le.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){let we=M.depthTexture;if(Me.__boundDepthTexture!==we){if(we!==null&&Le.has(we)&&(M.width!==we.image.width||M.height!==we.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");T.setupDepthRenderbuffer(M)}}let Ne=M.texture;(Ne.isData3DTexture||Ne.isDataArrayTexture||Ne.isCompressedArrayTexture)&&(ue=!0);let He=Le.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(He[N])?O=He[N][$]:O=He[N],ie=!0):M.samples>0&&T.useMultisampledRTT(M)===!1?O=Le.get(M).__webglMultisampledFramebuffer:Array.isArray(He)?O=He[$]:O=He,L.copy(M.viewport),z.copy(M.scissor),P=M.scissorTest}else L.copy(_e).multiplyScalar(H).floor(),z.copy(De).multiplyScalar(H).floor(),P=at;if(Pe.bindFramebuffer(U.FRAMEBUFFER,O)&&G&&Pe.drawBuffers(M,O),Pe.viewport(L),Pe.scissor(z),Pe.setScissorTest(P),ie){let Me=Le.get(M.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+N,Me.__webglTexture,$)}else if(ue){let Me=Le.get(M.texture),Ne=N||0;U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,Me.__webglTexture,$||0,Ne)}b=-1},this.readRenderTargetPixels=function(M,N,$,G,O,ie,ue){if(!(M&&M.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let be=Le.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&ue!==void 0&&(be=be[ue]),be){Pe.bindFramebuffer(U.FRAMEBUFFER,be);try{let Me=M.texture,Ne=Me.format,He=Me.type;if(!qe.textureFormatReadable(Ne)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!qe.textureTypeReadable(He)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=M.width-G&&$>=0&&$<=M.height-O&&U.readPixels(N,$,G,O,We.convert(Ne),We.convert(He),ie)}finally{let Me=I!==null?Le.get(I).__webglFramebuffer:null;Pe.bindFramebuffer(U.FRAMEBUFFER,Me)}}},this.readRenderTargetPixelsAsync=async function(M,N,$,G,O,ie,ue){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let be=Le.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&ue!==void 0&&(be=be[ue]),be){let Me=M.texture,Ne=Me.format,He=Me.type;if(!qe.textureFormatReadable(Ne))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!qe.textureTypeReadable(He))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(N>=0&&N<=M.width-G&&$>=0&&$<=M.height-O){Pe.bindFramebuffer(U.FRAMEBUFFER,be);let we=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,we),U.bufferData(U.PIXEL_PACK_BUFFER,ie.byteLength,U.STREAM_READ),U.readPixels(N,$,G,O,We.convert(Ne),We.convert(He),0);let rt=I!==null?Le.get(I).__webglFramebuffer:null;Pe.bindFramebuffer(U.FRAMEBUFFER,rt);let vt=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await Mf(U,vt,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,we),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,ie),U.deleteBuffer(we),U.deleteSync(vt),ie}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(M,N=null,$=0){M.isTexture!==!0&&(tr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),N=arguments[0]||null,M=arguments[1]);let G=Math.pow(2,-$),O=Math.floor(M.image.width*G),ie=Math.floor(M.image.height*G),ue=N!==null?N.x:0,be=N!==null?N.y:0;T.setTexture2D(M,0),U.copyTexSubImage2D(U.TEXTURE_2D,$,0,0,ue,be,O,ie),Pe.unbindTexture()},this.copyTextureToTexture=function(M,N,$=null,G=null,O=0){M.isTexture!==!0&&(tr("WebGLRenderer: copyTextureToTexture function signature has changed."),G=arguments[0]||null,M=arguments[1],N=arguments[2],O=arguments[3]||0,$=null);let ie,ue,be,Me,Ne,He,we,rt,vt,bt=M.isCompressedTexture?M.mipmaps[O]:M.image;$!==null?(ie=$.max.x-$.min.x,ue=$.max.y-$.min.y,be=$.isBox3?$.max.z-$.min.z:1,Me=$.min.x,Ne=$.min.y,He=$.isBox3?$.min.z:0):(ie=bt.width,ue=bt.height,be=bt.depth||1,Me=0,Ne=0,He=0),G!==null?(we=G.x,rt=G.y,vt=G.z):(we=0,rt=0,vt=0);let tn=We.convert(N.format),ot=We.convert(N.type),Te;N.isData3DTexture?(T.setTexture3D(N,0),Te=U.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(T.setTexture2DArray(N,0),Te=U.TEXTURE_2D_ARRAY):(T.setTexture2D(N,0),Te=U.TEXTURE_2D),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,N.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,N.unpackAlignment);let $n=U.getParameter(U.UNPACK_ROW_LENGTH),lt=U.getParameter(U.UNPACK_IMAGE_HEIGHT),wn=U.getParameter(U.UNPACK_SKIP_PIXELS),ns=U.getParameter(U.UNPACK_SKIP_ROWS),on=U.getParameter(U.UNPACK_SKIP_IMAGES);U.pixelStorei(U.UNPACK_ROW_LENGTH,bt.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,bt.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Me),U.pixelStorei(U.UNPACK_SKIP_ROWS,Ne),U.pixelStorei(U.UNPACK_SKIP_IMAGES,He);let Xs=M.isDataArrayTexture||M.isData3DTexture,Mt=N.isDataArrayTexture||N.isData3DTexture;if(M.isRenderTargetTexture||M.isDepthTexture){let kn=Le.get(M),Ys=Le.get(N),gn=Le.get(kn.__renderTarget),ui=Le.get(Ys.__renderTarget);Pe.bindFramebuffer(U.READ_FRAMEBUFFER,gn.__webglFramebuffer),Pe.bindFramebuffer(U.DRAW_FRAMEBUFFER,ui.__webglFramebuffer);for(let di=0;di<be;di++)Xs&&U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Le.get(M).__webglTexture,O,He+di),M.isDepthTexture?(Mt&&U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Le.get(N).__webglTexture,O,vt+di),U.blitFramebuffer(Me,Ne,ie,ue,we,rt,ie,ue,U.DEPTH_BUFFER_BIT,U.NEAREST)):Mt?U.copyTexSubImage3D(Te,O,we,rt,vt+di,Me,Ne,ie,ue):U.copyTexSubImage2D(Te,O,we,rt,vt+di,Me,Ne,ie,ue);Pe.bindFramebuffer(U.READ_FRAMEBUFFER,null),Pe.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else Mt?M.isDataTexture||M.isData3DTexture?U.texSubImage3D(Te,O,we,rt,vt,ie,ue,be,tn,ot,bt.data):N.isCompressedArrayTexture?U.compressedTexSubImage3D(Te,O,we,rt,vt,ie,ue,be,tn,bt.data):U.texSubImage3D(Te,O,we,rt,vt,ie,ue,be,tn,ot,bt):M.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,O,we,rt,ie,ue,tn,ot,bt.data):M.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,O,we,rt,bt.width,bt.height,tn,bt.data):U.texSubImage2D(U.TEXTURE_2D,O,we,rt,ie,ue,tn,ot,bt);U.pixelStorei(U.UNPACK_ROW_LENGTH,$n),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,lt),U.pixelStorei(U.UNPACK_SKIP_PIXELS,wn),U.pixelStorei(U.UNPACK_SKIP_ROWS,ns),U.pixelStorei(U.UNPACK_SKIP_IMAGES,on),O===0&&N.generateMipmaps&&U.generateMipmap(Te),Pe.unbindTexture()},this.copyTextureToTexture3D=function(M,N,$=null,G=null,O=0){return M.isTexture!==!0&&(tr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),$=arguments[0]||null,G=arguments[1]||null,M=arguments[2],N=arguments[3],O=arguments[4]||0),tr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(M,N,$,G,O)},this.initRenderTarget=function(M){Le.get(M).__webglFramebuffer===void 0&&T.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?T.setTextureCube(M,0):M.isData3DTexture?T.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?T.setTexture2DArray(M,0):T.setTexture2D(M,0),Pe.unbindTexture()},this.resetState=function(){E=0,R=0,I=null,Pe.reset(),xt.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Qn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=st._getDrawingBufferColorSpace(e),t.unpackColorSpace=st._getUnpackColorSpace()}};var ba=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new $e(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Ps=class extends Zt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new yn,this.environmentIntensity=1,this.environmentRotation=new yn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var Ma=class extends Si{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new $e(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},wa=new A,Sa=new A,au=new wt,Qs=new ur,ea=new Rs,Uo=new A,ou=new A,Ea=class extends Zt{constructor(e=new Jt,t=new Ma){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)wa.fromBufferAttribute(t,s-1),Sa.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=wa.distanceTo(Sa);e.setAttribute("lineDistance",new ft(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ea.copy(n.boundingSphere),ea.applyMatrix4(s),ea.radius+=r,e.ray.intersectsSphere(ea)===!1)return;au.copy(s).invert(),Qs.copy(e.ray).applyMatrix4(au);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let p=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let x=p,m=g-1;x<m;x+=c){let d=h.getX(x),S=h.getX(x+1),w=ta(this,e,Qs,l,d,S);w&&t.push(w)}if(this.isLineLoop){let x=h.getX(g-1),m=h.getX(p),d=ta(this,e,Qs,l,x,m);d&&t.push(d)}}else{let p=Math.max(0,a.start),g=Math.min(f.count,a.start+a.count);for(let x=p,m=g-1;x<m;x+=c){let d=ta(this,e,Qs,l,x,x+1);d&&t.push(d)}if(this.isLineLoop){let x=ta(this,e,Qs,l,g-1,p);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function ta(i,e,t,n,s,r){let a=i.geometry.attributes.position;if(wa.fromBufferAttribute(a,s),Sa.fromBufferAttribute(a,r),t.distanceSqToSegment(wa,Sa,Uo,ou)>n)return;Uo.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Uo);if(!(l<e.near||l>e.far))return{distance:l,point:ou.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}var Ei=class extends hn{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Ln=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],f=n[s+1]-h,p=(a-h)/f;return(s+p)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new Re:new A);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new A,s=[],r=[],a=[],o=new A,l=new wt;for(let p=0;p<=e;p++){let g=p/e;s[p]=this.getTangentAt(g,new A)}r[0]=new A,a[0]=new A;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let p=1;p<=e;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(s[p-1],s[p]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(Vt(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(o,g))}a[p].crossVectors(s[p],r[p])}if(t===!0){let p=Math.acos(Vt(r[0].dot(r[e]),-1,1));p/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(p=-p);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],p*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Ta=class extends Ln{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new Re){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,p=c-this.aY;l=f*h-p*u+this.aX,c=f*u+p*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},$l=class extends Ta{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function _c(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let f=(a-r)/c-(o-r)/(c+h)+(o-a)/h,p=(o-a)/h-(l-a)/(h+u)+(l-o)/u;f*=h,p*=h,s(a,o,f,p)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var na=new A,No=new _c,Oo=new _c,Fo=new _c,pr=class extends Ln{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new A){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(na.subVectors(s[0],s[1]).add(s[0]),c=na);let u=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(na.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=na),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),p),x=Math.pow(u.distanceToSquared(f),p),m=Math.pow(f.distanceToSquared(h),p);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),No.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,g,x,m),Oo.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,g,x,m),Fo.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,g,x,m)}else this.curveType==="catmullrom"&&(No.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),Oo.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),Fo.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(No.calc(l),Oo.calc(l),Fo.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new A().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function lu(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,l=i*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*i+t}function vx(i,e){let t=1-i;return t*t*e}function yx(i,e){return 2*(1-i)*i*e}function _x(i,e){return i*i*e}function ar(i,e,t,n){return vx(i,e)+yx(i,t)+_x(i,n)}function bx(i,e){let t=1-i;return t*t*t*e}function Mx(i,e){let t=1-i;return 3*t*t*i*e}function wx(i,e){return 3*(1-i)*i*i*e}function Sx(i,e){return i*i*i*e}function or(i,e,t,n,s){return bx(i,e)+Mx(i,t)+wx(i,n)+Sx(i,s)}var Gl=class extends Ln{constructor(e=new Re,t=new Re,n=new Re,s=new Re){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Re){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(or(e,s.x,r.x,a.x,o.x),or(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ql=class extends Ln{constructor(e=new A,t=new A,n=new A,s=new A){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new A){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(or(e,s.x,r.x,a.x,o.x),or(e,s.y,r.y,a.y,o.y),or(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Wl=class extends Ln{constructor(e=new Re,t=new Re){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Re){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Re){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Xl=class extends Ln{constructor(e=new A,t=new A){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new A){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new A){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Yl=class extends Ln{constructor(e=new Re,t=new Re,n=new Re){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Re){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(ar(e,s.x,r.x,a.x),ar(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Aa=class extends Ln{constructor(e=new A,t=new A,n=new A){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new A){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(ar(e,s.x,r.x,a.x),ar(e,s.y,r.y,a.y),ar(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Zl=class extends Ln{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Re){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(lu(o,l.x,c.x,h.x,u.x),lu(o,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Re().fromArray(s))}return this}},Ex=Object.freeze({__proto__:null,ArcCurve:$l,CatmullRomCurve3:pr,CubicBezierCurve:Gl,CubicBezierCurve3:ql,EllipseCurve:Ta,LineCurve:Wl,LineCurve3:Xl,QuadraticBezierCurve:Yl,QuadraticBezierCurve3:Aa,SplineCurve:Zl});var Ra=class i extends Jt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],l=[],c=new A,h=new Re;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=t;u++,f+=3){let p=n+u/t*s;c.x=e*Math.cos(p),c.y=e*Math.sin(p),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[f]/e+1)/2,h.y=(a[f+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new ft(a,3)),this.setAttribute("normal",new ft(o,3)),this.setAttribute("uv",new ft(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Fn=class i extends Jt{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],p=[],g=0,x=[],m=n/2,d=0;S(),a===!1&&(e>0&&w(!0),t>0&&w(!1)),this.setIndex(h),this.setAttribute("position",new ft(u,3)),this.setAttribute("normal",new ft(f,3)),this.setAttribute("uv",new ft(p,2));function S(){let v=new A,C=new A,E=0,R=(t-e)/n;for(let I=0;I<=r;I++){let b=[],y=I/r,L=y*(t-e)+e;for(let z=0;z<=s;z++){let P=z/s,B=P*l+o,q=Math.sin(B),F=Math.cos(B);C.x=L*q,C.y=-y*n+m,C.z=L*F,u.push(C.x,C.y,C.z),v.set(q,R,F).normalize(),f.push(v.x,v.y,v.z),p.push(P,1-y),b.push(g++)}x.push(b)}for(let I=0;I<s;I++)for(let b=0;b<r;b++){let y=x[b][I],L=x[b+1][I],z=x[b+1][I+1],P=x[b][I+1];(e>0||b!==0)&&(h.push(y,L,P),E+=3),(t>0||b!==r-1)&&(h.push(L,z,P),E+=3)}c.addGroup(d,E,0),d+=E}function w(v){let C=g,E=new Re,R=new A,I=0,b=v===!0?e:t,y=v===!0?1:-1;for(let z=1;z<=s;z++)u.push(0,m*y,0),f.push(0,y,0),p.push(.5,.5),g++;let L=g;for(let z=0;z<=s;z++){let B=z/s*l+o,q=Math.cos(B),F=Math.sin(B);R.x=b*F,R.y=m*y,R.z=b*q,u.push(R.x,R.y,R.z),f.push(0,y,0),E.x=q*.5+.5,E.y=F*.5*y+.5,p.push(E.x,E.y),g++}for(let z=0;z<s;z++){let P=C+z,B=L+z;v===!0?h.push(B,B+1,P):h.push(B+1,B,P),I+=3}c.addGroup(d,I,v===!0?1:2),d+=I}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ca=class i extends Fn{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var La=class i extends Jt{constructor(e=.5,t=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],l=[],c=[],h=[],u=e,f=(t-e)/s,p=new A,g=new Re;for(let x=0;x<=s;x++){for(let m=0;m<=n;m++){let d=r+m/n*a;p.x=u*Math.cos(d),p.y=u*Math.sin(d),l.push(p.x,p.y,p.z),c.push(0,0,1),g.x=(p.x/t+1)/2,g.y=(p.y/t+1)/2,h.push(g.x,g.y)}u+=f}for(let x=0;x<s;x++){let m=x*(n+1);for(let d=0;d<n;d++){let S=d+m,w=S,v=S+n+1,C=S+n+2,E=S+1;o.push(w,v,E),o.push(v,C,E)}}this.setIndex(o),this.setAttribute("position",new ft(l,3)),this.setAttribute("normal",new ft(c,3)),this.setAttribute("uv",new ft(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var mr=class i extends Jt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new A,f=new A,p=[],g=[],x=[],m=[];for(let d=0;d<=n;d++){let S=[],w=d/n,v=0;d===0&&a===0?v=.5/t:d===n&&l===Math.PI&&(v=-.5/t);for(let C=0;C<=t;C++){let E=C/t;u.x=-e*Math.cos(s+E*r)*Math.sin(a+w*o),u.y=e*Math.cos(a+w*o),u.z=e*Math.sin(s+E*r)*Math.sin(a+w*o),g.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),m.push(E+v,1-w),S.push(c++)}h.push(S)}for(let d=0;d<n;d++)for(let S=0;S<t;S++){let w=h[d][S+1],v=h[d][S],C=h[d+1][S],E=h[d+1][S+1];(d!==0||a>0)&&p.push(w,v,E),(d!==n-1||l<Math.PI)&&p.push(v,C,E)}this.setIndex(p),this.setAttribute("position",new ft(g,3)),this.setAttribute("normal",new ft(x,3)),this.setAttribute("uv",new ft(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var ii=class i extends Jt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let a=[],o=[],l=[],c=[],h=new A,u=new A,f=new A;for(let p=0;p<=n;p++)for(let g=0;g<=s;g++){let x=g/s*r,m=p/n*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(x),u.y=(e+t*Math.cos(m))*Math.sin(x),u.z=t*Math.sin(m),o.push(u.x,u.y,u.z),h.x=e*Math.cos(x),h.y=e*Math.sin(x),f.subVectors(u,h).normalize(),l.push(f.x,f.y,f.z),c.push(g/s),c.push(p/n)}for(let p=1;p<=n;p++)for(let g=1;g<=s;g++){let x=(s+1)*p+g-1,m=(s+1)*(p-1)+g-1,d=(s+1)*(p-1)+g,S=(s+1)*p+g;a.push(x,m,S),a.push(m,d,S)}this.setIndex(a),this.setAttribute("position",new ft(o,3)),this.setAttribute("normal",new ft(l,3)),this.setAttribute("uv",new ft(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Pa=class i extends Jt{constructor(e=new Aa(new A(-1,-1,0),new A(-1,1,0),new A(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new A,l=new A,c=new Re,h=new A,u=[],f=[],p=[],g=[];x(),this.setIndex(g),this.setAttribute("position",new ft(u,3)),this.setAttribute("normal",new ft(f,3)),this.setAttribute("uv",new ft(p,2));function x(){for(let w=0;w<t;w++)m(w);m(r===!1?t:0),S(),d()}function m(w){h=e.getPointAt(w/t,h);let v=a.normals[w],C=a.binormals[w];for(let E=0;E<=s;E++){let R=E/s*Math.PI*2,I=Math.sin(R),b=-Math.cos(R);l.x=b*v.x+I*C.x,l.y=b*v.y+I*C.y,l.z=b*v.z+I*C.z,l.normalize(),f.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,u.push(o.x,o.y,o.z)}}function d(){for(let w=1;w<=t;w++)for(let v=1;v<=s;v++){let C=(s+1)*(w-1)+(v-1),E=(s+1)*w+(v-1),R=(s+1)*w+v,I=(s+1)*(w-1)+v;g.push(C,E,I),g.push(E,R,I)}}function S(){for(let w=0;w<=t;w++)for(let v=0;v<=s;v++)c.x=w/t,c.y=v/s,p.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new Ex[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var nn=class extends Si{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new $e(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new $e(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ru,this.normalScale=new Re(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Ia=class extends Ma{static get type(){return"LineDashedMaterial"}constructor(e){super(),this.isLineDashedMaterial=!0,this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(e)}copy(e){return super.copy(e),this.scale=e.scale,this.dashSize=e.dashSize,this.gapSize=e.gapSize,this}};function ia(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Tx(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Is=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Jl=class extends Is{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ch,endingEnd:ch}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case hh:r=e,o=2*t-n;break;case uh:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case hh:a=e,l=2*n-t;break;case uh:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,p=this._weightNext,g=(n-t)/(s-t),x=g*g,m=x*g,d=-f*m+2*f*x-f*g,S=(1+f)*m+(-1.5-2*f)*x+(-.5+f)*g+1,w=(-1-p)*m+(1.5+p)*x+.5*g,v=p*m-p*x;for(let C=0;C!==o;++C)r[C]=d*a[h+C]+S*a[c+C]+w*a[l+C]+v*a[u+C];return r}},jl=class extends Is{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(s-t),u=1-h;for(let f=0;f!==o;++f)r[f]=a[c+f]*u+a[l+f]*h;return r}},Kl=class extends Is{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Pn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ia(t,this.TimeBufferType),this.values=ia(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ia(e.times,Array),values:ia(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Kl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new jl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Jl(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case ca:t=this.InterpolantFactoryMethodDiscrete;break;case Tl:t=this.InterpolantFactoryMethodLinear;break;case lo:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ca;case this.InterpolantFactoryMethodLinear:return Tl;case this.InterpolantFactoryMethodSmooth:return lo}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&Tx(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===lo,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let u=o*n,f=u-n,p=u+n;for(let g=0;g!==n;++g){let x=t[u+g];if(x!==t[f+g]||x!==t[p+g]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let u=o*n,f=a*n;for(let p=0;p!==n;++p)t[f+p]=t[u+p]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Pn.prototype.TimeBufferType=Float32Array;Pn.prototype.ValueBufferType=Float32Array;Pn.prototype.DefaultInterpolation=Tl;var Yi=class extends Pn{constructor(e,t,n){super(e,t,n)}};Yi.prototype.ValueTypeName="bool";Yi.prototype.ValueBufferType=Array;Yi.prototype.DefaultInterpolation=ca;Yi.prototype.InterpolantFactoryMethodLinear=void 0;Yi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ql=class extends Pn{};Ql.prototype.ValueTypeName="color";var ec=class extends Pn{};ec.prototype.ValueTypeName="number";var tc=class extends Is{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)Cn.slerpFlat(r,0,a,c-o,a,c,l);return r}},za=class extends Pn{InterpolantFactoryMethodLinear(e){return new tc(this.times,this.values,this.getValueSize(),e)}};za.prototype.ValueTypeName="quaternion";za.prototype.InterpolantFactoryMethodSmooth=void 0;var Zi=class extends Pn{constructor(e,t,n){super(e,t,n)}};Zi.prototype.ValueTypeName="string";Zi.prototype.ValueBufferType=Array;Zi.prototype.DefaultInterpolation=ca;Zi.prototype.InterpolantFactoryMethodLinear=void 0;Zi.prototype.InterpolantFactoryMethodSmooth=void 0;var nc=class extends Pn{};nc.prototype.ValueTypeName="vector";var ic=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let p=c[u],g=c[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return g}return null}}},Ax=new ic,sc=class{constructor(e){this.manager=e!==void 0?e:Ax,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};sc.DEFAULT_MATERIAL_NAME="__DEFAULT";var gr=class extends Zt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new $e(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Da=class extends gr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Zt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new $e(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Bo=new wt,cu=new A,hu=new A,ka=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Re(512,512),this.map=null,this.mapPass=null,this.matrix=new wt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new fr,this._frameExtents=new Re(1,1),this._viewportCount=1,this._viewports=[new dt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;cu.setFromMatrixPosition(e.matrixWorld),t.position.copy(cu),hu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(hu),t.updateMatrixWorld(),Bo.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Bo),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Bo)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var uu=new wt,er=new A,Ho=new A,rc=class extends ka{constructor(){super(new Ot(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Re(4,2),this._viewportCount=6,this._viewports=[new dt(2,1,1,1),new dt(0,1,1,1),new dt(3,1,1,1),new dt(1,1,1,1),new dt(3,0,1,1),new dt(1,0,1,1)],this._cubeDirections=[new A(1,0,0),new A(-1,0,0),new A(0,0,1),new A(0,0,-1),new A(0,1,0),new A(0,-1,0)],this._cubeUps=[new A(0,1,0),new A(0,1,0),new A(0,1,0),new A(0,1,0),new A(0,0,1),new A(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),er.setFromMatrixPosition(e.matrixWorld),n.position.copy(er),Ho.copy(n.position),Ho.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Ho),n.updateMatrixWorld(),s.makeTranslation(-er.x,-er.y,-er.z),uu.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(uu)}},zs=class extends gr{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new rc}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},ac=class extends ka{constructor(){super(new va(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ua=class extends gr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Zt.DEFAULT_UP),this.updateMatrix(),this.target=new Zt,this.shadow=new ac}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Na=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=du(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=du();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};function du(){return performance.now()}var bc="\\[\\]\\.:\\/",Rx=new RegExp("["+bc+"]","g"),Mc="[^"+bc+"]",Cx="[^"+bc.replace("\\.","")+"]",Lx=/((?:WC+[\/:])*)/.source.replace("WC",Mc),Px=/(WCOD+)?/.source.replace("WCOD",Cx),Ix=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Mc),zx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Mc),Dx=new RegExp("^"+Lx+Px+Ix+zx+"$"),kx=["material","materials","bones","map"],oc=class{constructor(e,t,n){let s=n||Et.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Et=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Rx,"")}static parseTrackName(e){let t=Dx.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);kx.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Et.Composite=oc;Et.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Et.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Et.prototype.GetterByBindingType=[Et.prototype._getValue_direct,Et.prototype._getValue_array,Et.prototype._getValue_arrayElement,Et.prototype._getValue_toArray];Et.prototype.SetterByBindingTypeAndVersioning=[[Et.prototype._setValue_direct,Et.prototype._setValue_direct_setNeedsUpdate,Et.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Et.prototype._setValue_array,Et.prototype._setValue_array_setNeedsUpdate,Et.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Et.prototype._setValue_arrayElement,Et.prototype._setValue_arrayElement_setNeedsUpdate,Et.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Et.prototype._setValue_fromArray,Et.prototype._setValue_fromArray_setNeedsUpdate,Et.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var tv=new Float32Array(1);var fu=new wt,Ds=class{constructor(e,t,n=0,s=1/0){this.ray=new ur(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new dr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return fu.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(fu),this}intersectObject(e,t=!0,n=[]){return lc(e,this,n,t),n.sort(pu),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)lc(e[s],this,n,t);return n.sort(pu),n}};function pu(i,e){return i.distance-e.distance}function lc(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)lc(r[a],e,t,!0)}}typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:cc}}));typeof window!="undefined"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=cc);var Qe=(i,e=document)=>e.querySelector(i),kt=(i,e=document)=>[...e.querySelectorAll(i)],Lt=(i,e="")=>`<svg class="i${e?" "+e:""}" aria-hidden="true"><use href="#i-${i}"/></svg>`,Fu={play:'<path d="M8 5.5v13a.8.8 0 0 0 1.2.7l10.3-6.5a.8.8 0 0 0 0-1.4L9.2 4.8A.8.8 0 0 0 8 5.5z"/>',pause:'<rect x="6.5" y="5" width="3.5" height="14" rx="1"/><rect x="14" y="5" width="3.5" height="14" rx="1"/>',prev:'<path d="M6 5v14"/><path d="M18.5 5.8v12.4a.8.8 0 0 1-1.2.7L9.4 12.7a.8.8 0 0 1 0-1.4l7.9-6.2a.8.8 0 0 1 1.2.7z"/>',next:'<path d="M18 5v14"/><path d="M5.5 5.8v12.4a.8.8 0 0 0 1.2.7l7.9-6.2a.8.8 0 0 0 0-1.4L6.7 5.1a.8.8 0 0 0-1.2.7z"/>',stop:'<rect x="6" y="6" width="12" height="12" rx="2"/>',volume:'<path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z"/><path d="M15.5 9a4 4 0 0 1 0 6M18 6.5a7.5 7.5 0 0 1 0 11"/>',mute:'<path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z"/><path d="m16 9.5 5 5M21 9.5l-5 5"/>',text:'<path d="M14 3H6.5A1.5 1.5 0 0 0 5 4.5v15A1.5 1.5 0 0 0 6.5 21h11a1.5 1.5 0 0 0 1.5-1.5V8z"/><path d="M14 3v5h5M8.5 12.5h7M8.5 16h7M8.5 9h3"/>',gear:'<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>',overview:'<path d="M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5"/><path d="m12 7.5 4 2.2v4.6L12 16.5l-4-2.2V9.7z"/><path d="M8 9.7l4 2.3 4-2.3M12 12v4.5"/>',close:'<path d="M6 6l12 12M18 6 6 18"/>',back:'<path d="m15 5-7 7 7 7"/>',forward:'<path d="m9 5 7 7-7 7"/>',camera:'<rect x="2.5" y="7" width="13" height="10" rx="2"/><path d="m15.5 10.5 6-3.5v10l-6-3.5z"/>',fullscreen:'<path d="M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5"/>',menu:'<path d="M4 7h16M4 12h16M4 17h16"/>',more:'<circle cx="5" cy="12" r="1.2"/><circle cx="12" cy="12" r="1.2"/><circle cx="19" cy="12" r="1.2"/>',check:'<path d="m5 12.5 4.5 4.5L19 7.5"/>',x:'<circle cx="12" cy="12" r="9"/><path d="m9 9 6 6M15 9l-6 6"/>',help:'<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .9-1 1.6v.6"/><path d="M12 17h.01"/>',replay:'<path d="M4 12a8 8 0 1 0 2.4-5.7"/><path d="M4 4.5v4h4"/>',search:'<circle cx="10.5" cy="10.5" r="6"/><path d="m15 15 5 5"/>',gamepad:'<path d="M7 7h10a5 5 0 0 1 4.8 6.3l-.9 3.5a2.2 2.2 0 0 1-3.8.9L15.5 16h-7l-1.6 1.7a2.2 2.2 0 0 1-3.8-.9l-.9-3.5A5 5 0 0 1 7 7z"/><path d="M7.5 10v4M5.5 12h4"/><path d="M15.5 11h.01M17.5 13h.01"/>',warning:'<path d="M10.3 4.2 2.6 17.5A2 2 0 0 0 4.3 20.5h15.4a2 2 0 0 0 1.7-3L13.7 4.2a2 2 0 0 0-3.4 0z"/><path d="M12 9.5v4.5M12 17h.01"/>',phone:'<rect x="7" y="2.5" width="10" height="19" rx="2.5"/><path d="M11 18.5h2"/>',book:'<path d="M12 6.5C10.2 5 7.6 4.3 4 4.3v13.5c3.6 0 6.2.7 8 2.2 1.8-1.5 4.4-2.2 8-2.2V4.3c-3.6 0-6.2.7-8 2.2z"/><path d="M12 6.5V20"/>',grid:'<rect x="3.5" y="3.5" width="7" height="7" rx="2"/><rect x="13.5" y="3.5" width="7" height="7" rx="2"/><rect x="3.5" y="13.5" width="7" height="7" rx="2"/><circle cx="17" cy="17" r="3.5"/>',group:'<circle cx="12" cy="7.5" r="3"/><circle cx="5" cy="10" r="2.3"/><circle cx="19" cy="10" r="2.3"/><path d="M7 20c0-3.3 2.2-5.6 5-5.6s5 2.3 5 5.6M1.5 19c0-2.6 1.5-4.4 3.5-4.4 1 0 1.8.3 2.5.9M22.5 19c0-2.6-1.5-4.4-3.5-4.4-1 0-1.8.3-2.5.9"/>',size:'<path d="M3 19 8 5l5 14M4.8 14.5h6.4M14 19l3.5-9 3.5 9M15.2 16h4.6"/>'},Sc='<svg class="talk-ico i" viewBox="0 0 24 24" aria-hidden="true"><circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c0-3.6 2.9-6 6.5-6s6.5 2.4 6.5 6"/><path class="talk-w1" d="M16.5 6.5a3.5 3.5 0 0 1 0 4"/><path class="talk-w2" d="M19 4.5a7 7 0 0 1 0 8"/></svg>';function Ux(){let i=Object.entries(Fu).filter(([n])=>!document.getElementById("i-"+n));if(!i.length)return;let t=document.createElementNS("http://www.w3.org/2000/svg","svg");t.setAttribute("width","0"),t.setAttribute("height","0"),t.setAttribute("aria-hidden","true"),t.style.position="absolute",t.innerHTML=i.map(([n,s])=>`<symbol id="i-${n}" viewBox="0 0 24 24">${s}</symbol>`).join(""),document.body.prepend(t)}function Nx(){let i=(e,t)=>kt(e).forEach(n=>{let s=n.querySelector("svg");s&&(s.outerHTML=Lt(t))});kt("svg.talk-ico:not(.i)").forEach(e=>{e.outerHTML=Sc}),i(".nci-prev, #nc-prev","prev"),i(".nci-next, #nc-next","next"),i(".nci-stop, #nc-stop","stop"),i(".narr-text-btn","text"),i(".gear-btn","gear"),kt(".nci-toggle, #nc-toggle").forEach(e=>{kt("svg",e).forEach(t=>t.remove()),e.insertAdjacentHTML("afterbegin",Lt("pause","i-pause")+Lt("play","i-play"))}),kt("svg.nci-vol-ico").forEach(e=>{e.outerHTML='<svg class="nci-vol-ico i" aria-hidden="true"><use href="#i-volume"/></svg>'})}var Ox={"\u25C0":"back","\u25B6":"play","\u23F8":"pause","\u21BA":"replay","\u21BB":"replay","\u{1F3A5}":"camera","\u{1F50A}":"volume","\u{1F507}":"mute","\u{1F4E2}":"volume","\u2714":"check","\u2716":"x","\u{1F3AE}":"gamepad","\u{1F50D}":"search"};function Ou(i){for(let e of[...i.childNodes]){if(e.nodeType!==3)continue;let t=e.nodeValue,n="",s="",r=t.match(/^(\s*)(◀|▶|⏸|↺|↻|🎥|🔊|🔇|📢|✔|✖|🎮|🔍)\uFE0F?\s*/u);r&&(n=Ox[r[2]],t=t.slice(r[0].length));let a=t.match(/\s*▶\s*$/);if(a&&(s="forward",t=t.slice(0,a.index)),!n&&!s)continue;let o=document.createElement("span");o.innerHTML=(n?Lt(n):"")+(n&&t?" ":"");let l=[...o.childNodes];if(t&&l.push(document.createTextNode(t)),s){let c=document.createElement("span");c.innerHTML=(t?" ":"")+Lt(s),l.push(...c.childNodes)}e.replaceWith(...l)}}function wc(i){if(i.nodeType!==1&&(i=i.parentElement),!i)return;let e=i.closest("button");e&&Ou(e),i.querySelectorAll&&i.querySelectorAll("button").forEach(Ou)}function Bu(i,e){Ux(),Nx(),wc(document.body),new MutationObserver(z=>{for(let P of z)P.type==="characterData"?wc(P.target):P.addedNodes.forEach(B=>{(B.nodeType===1||B.parentElement&&B.parentElement.closest("button"))&&wc(B)})}).observe(document.body,{subtree:!0,childList:!0,characterData:!0});let t=document.body,n=Qe("#side-nav"),s=Qe("#nav-tabs"),r=Qe("#nav-toggle");r.insertAdjacentHTML("afterend",`<button type="button" class="ab-title" title="Revenir en haut de la page"><small class="ab-kicker">${e.kicker}</small><b class="ab-sec"></b></button>
    <div class="ab-prog" role="progressbar" aria-label="Progression dans la formation" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0"><i></i></div>
    <div class="ab-actions"><button type="button" class="ab-btn ab-voice off" data-act="voice" aria-pressed="false" aria-label="Narration" title="Narration : activer ou couper la voix">${Sc}</button><button type="button" class="ab-btn ab-more" id="ab-more" aria-haspopup="dialog" aria-controls="m-sheet" aria-expanded="false" aria-label="Options : narration, taille du texte, mode" title="Options : narration, taille du texte, mode">${Lt("more")}</button></div>`),s.setAttribute("aria-label","Sections de la formation"),s.insertAdjacentHTML("afterbegin",`<div class="nd-grip" aria-hidden="true"></div><div class="nd-head"><h2 class="nd-h">Parcours de formation</h2><button type="button" class="nd-close" data-nav-close aria-label="Fermer le parcours">${Lt("close")}</button></div><p class="nd-title">${e.title||""}</p>`),s.insertAdjacentHTML("beforeend",'<div class="nd-foot"><small>Formation offerte par</small><img src="assets/logo-sae.webp" width="540" height="106" loading="lazy" decoding="async" alt="Service aux entreprises Kamouraska\u2013Rivi\xE8re-du-Loup (SAE)"></div>');let a=(()=>{let z=Qe(`.tabs button[data-tab="${e.machine}"] .ico`);return z?z.innerHTML:Lt("gear")})(),o=(()=>{let z=Qe(`.tabs button[data-tab="${e.practice}"] .ico`);return z?z.innerHTML:Lt("gamepad")})(),l=(()=>{let z=Qe('.tabs button[data-tab="home"] .ico');return z?z.innerHTML:""})(),c=z=>`<svg class="sec-ico" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${Fu[z]}</svg>`;t.insertAdjacentHTML("beforeend",`<div id="narr-dock" class="narr-dock" role="toolbar" aria-label="Narration"></div>
<div id="m-scrim" class="m-scrim" aria-hidden="true"></div>
<div id="m-sheet" class="m-sheet" role="dialog" aria-modal="true" aria-labelledby="ms-title" hidden>
  <div class="ms-grip" aria-hidden="true"></div>
  <header class="ms-head"><h2 id="ms-title">Options</h2><button type="button" class="ms-close" data-sheet-close>OK</button></header>
  <div class="ms-group">
    <button type="button" class="ms-row ms-voice" data-act="voice" role="switch" aria-checked="false"><span class="ms-ico ms-ico-talk">${Sc}</span><span class="ms-lab">Narration<small>Une voix lit les pages et les diapositives.</small></span><i class="ms-switch" aria-hidden="true"></i></button>
    <button type="button" class="ms-row" data-act="narr-text" data-sheet-close><span class="ms-ico">${Lt("text")}</span><span class="ms-lab">Texte de la narration<small>Lisez le texte \xE0 votre rythme.</small></span>${Lt("forward","ms-chev")}</button>
  </div>
  <div class="ms-group">
    <div class="ms-row ms-font"><span class="ms-ico">${Lt("size")}</span><span class="ms-lab">Taille du texte</span><span class="ms-step" role="group" aria-label="Taille du texte"><button type="button" class="ms-a ms-a-down" data-act="font-down" aria-label="Texte plus petit">A\u2212</button><button type="button" class="ms-pct" data-act="font-reset" aria-label="Taille du texte : revenir \xE0 la taille automatique">100&nbsp;%</button><button type="button" class="ms-a ms-a-up" data-act="font-up" aria-label="Texte plus gros">A+</button></span></div>
    <button type="button" class="ms-row ms-mode" data-act="mode-toggle"><span class="ms-ico">${Lt("group")}</span><span class="ms-lab">Mode d'utilisation<small class="ms-mode-sub"></small></span><b class="ms-val"></b></button>
  </div>
  <div class="ms-group">
    <button type="button" class="ms-row" data-goto="help" data-sheet-close><span class="ms-ico">${Lt("gear")}</span><span class="ms-lab">R\xE9glages et aide<small>Narration, son, manette, progression, aide.</small></span>${Lt("forward","ms-chev")}</button>
  </div>
  <p class="ms-ver">Version <span class="app-version">${(Qe(".app-version")||{}).textContent||""}</span></p>
</div>
<nav id="m-tabbar" class="m-tabbar" aria-label="Navigation principale">
  <button type="button" data-tb="home">${l}<span>Accueil</span></button>
  <button type="button" data-tb="cours" aria-haspopup="dialog" aria-controls="nav-tabs">${c("book")}<span>Cours</span></button>
  <button type="button" data-tb="${e.machine}">${a}<span>${e.machineLabel}</span></button>
  <button type="button" data-tb="${e.practice}">${o}<span>Pratique</span></button>
  <button type="button" data-tb="help">${c("grid")}<span>Plus</span></button>
</nav>`);let h=Qe("#m-sheet"),u=Qe("#ab-more"),f=Qe("#narr-dock"),p=Qe("#nc-inline"),g=p?{parent:p.parentNode,next:p.nextSibling}:null,x=()=>matchMedia("(prefers-reduced-motion: reduce)").matches,m=()=>{let z=Qe(".menu-main");z&&i.mode==="menu"&&z.scrollTo({top:0,behavior:x()?"auto":"smooth"})},d=z=>{t.classList.toggle("nav-open",z),r.setAttribute("aria-expanded",String(z)),z&&(s.tabIndex=-1,s.focus({preventScroll:!0}))},S=z=>{let P=t.classList.contains("sheet-open");t.classList.toggle("sheet-open",z),h.hidden=!z,u.setAttribute("aria-expanded",String(z)),z?(w(),h.tabIndex=-1,h.focus({preventScroll:!0})):P&&h.contains(document.activeElement)&&u.focus({preventScroll:!0})};if(i.setNavOpen){let z=i.setNavOpen.bind(i);i.setNavOpen=P=>{z(P),d(P)}}function w(){let z=innerWidth<=800||t.classList.contains("mobile");t.classList.contains("phone-ui")!==z&&t.classList.toggle("phone-ui",z);let P=Qe(".tabs button[data-tab].active"),B=Qe(".ab-sec",n),q=Qe(".ab-kicker",n);if(P){let ye=(Qe(".step-n",P)||{}).textContent||"",U=[...P.childNodes].filter(qe=>qe.nodeType===3).map(qe=>qe.textContent).join("").trim(),en=kt(".tabs button[data-tab] .step-n").filter(qe=>/\d/.test(qe.textContent)).length;B.textContent!==U&&(B.textContent=U);let Je=ye?`Section ${ye} sur ${en}`:e.kicker;q.textContent!==Je&&(q.textContent=Je)}else i.currentTab==="help"&&B.textContent!=="Outils et r\xE9glages"&&(B.textContent="Outils et r\xE9glages",q.textContent=e.kicker);let F=kt(".tabs button[data-tab]").filter(ye=>ye.dataset.tab!=="home"),X=F.length?Math.round(100*F.filter(ye=>ye.classList.contains("visited")).length/F.length):0,H=Qe(".ab-prog",n);H.getAttribute("aria-valuenow")!==String(X)&&(H.setAttribute("aria-valuenow",String(X)),H.firstElementChild.style.width=`${X}%`);let ne=P?P.dataset.tab:i.currentTab,ae=ne==="home"||ne===e.machine||ne==="help"?ne:e.practiceTabs.includes(ne)?e.practice:"cours";kt("#m-tabbar [data-tb]").forEach(ye=>{let U=ye.dataset.tb===ae;ye.classList.contains("on")!==U&&(ye.classList.toggle("on",U),U?ye.setAttribute("aria-current","page"):ye.removeAttribute("aria-current"))});let _e=Qe("#voice-btn"),De=_e?!_e.classList.contains("off"):!1;kt(".ab-voice").forEach(ye=>{ye.classList.contains("off")===De&&(ye.classList.toggle("off",!De),ye.setAttribute("aria-pressed",String(De)))}),kt(".ms-voice").forEach(ye=>{ye.getAttribute("aria-checked")!==String(De)&&ye.setAttribute("aria-checked",String(De))});let at=Qe("#mode-badge"),Y=at?/Individuel/.test(at.textContent):!1,ee=Y?"Individuel":"En classe",ve=Y?"L'\xE9l\xE8ve ouvre les sections dans l'ordre.":"Toutes les sections sont ouvertes.";kt(".ms-mode .ms-val").forEach(ye=>{ye.textContent!==ee&&(ye.textContent=ee)}),kt(".ms-mode .ms-mode-sub").forEach(ye=>{ye.textContent!==ve&&(ye.textContent=ve)});let se=Qe("#nav-tools .tt-pct");se&&kt(".ms-pct").forEach(ye=>{ye.innerHTML!==se.innerHTML&&(ye.innerHTML=se.innerHTML)});let Ce=Qe("#nav-tools .tt-a-down"),ze=Qe("#nav-tools .tt-a-up");kt(".ms-a-down").forEach(ye=>{Ce&&ye.disabled!==Ce.disabled&&(ye.disabled=Ce.disabled)}),kt(".ms-a-up").forEach(ye=>{ze&&ye.disabled!==ze.disabled&&(ye.disabled=ze.disabled)});let Fe=!1,gt=Qe(".menu-main"),je=Qe("#menu");if(z&&i.mode==="menu"&&je&&!je.classList.contains("hidden")&&gt){let ye=Qe(".menu-main > .tab.active .tab-title, .menu-main > .tab.active h2");ye&&ye.offsetParent!==null&&(Fe=ye.getBoundingClientRect().bottom>gt.getBoundingClientRect().top+2)}t.classList.contains("ab-top")!==Fe&&t.classList.toggle("ab-top",Fe),v(z)}function v(z){if(!p)return;let P=z?Qe(".ab-actions",n):t.classList.contains("with-nav")?g.parent:f,B=!p.classList.contains("hidden");f.classList.contains("on")!==(P===f&&B)&&f.classList.toggle("on",P===f&&B),p.parentNode!==P&&(P===g.parent?P.insertBefore(p,g.next):P.insertBefore(p,P.firstChild));let q=p.classList.contains("paused");if(kt(".voice-btn, .ab-voice").forEach(F=>{let X=B&&!q;F.classList.contains("speaking")!==X&&F.classList.toggle("speaking",X)}),P===f&&B){let F="",X=Qe("#xp-right");if(i.mode==="explore"&&X&&X.offsetParent!==null){let H=X.getBoundingClientRect(),ne=f.getBoundingClientRect();H.width>0&&H.top<ne.bottom+6&&H.left<ne.right+6&&H.right>ne.left-6&&(F=`${Math.round(innerWidth-H.left+12)}px`)}f.style.right!==F&&(f.style.right=F)}}let C=0,E=()=>{C||(C=requestAnimationFrame(()=>{C=0,w()}))},R=new MutationObserver(E);R.observe(t,{subtree:!0,attributes:!0,attributeFilter:["class","hidden","disabled"]});let I=Qe("#nav-tools");I&&R.observe(I,{subtree:!0,childList:!0,characterData:!0}),addEventListener("resize",E);let b=Qe(".menu-main");b&&b.addEventListener("scroll",E,{passive:!0}),kt("[data-nav-close]").forEach(z=>z.addEventListener("click",()=>i.setNavOpen?i.setNavOpen(!1):d(!1))),u.addEventListener("click",z=>{z.stopPropagation(),d(!1),S(!t.classList.contains("sheet-open"))}),Qe("#m-scrim").addEventListener("click",()=>{i.setNavOpen?i.setNavOpen(!1):d(!1),S(!1)}),kt("[data-sheet-close]",h).forEach(z=>z.addEventListener("click",()=>S(!1))),document.addEventListener("keydown",z=>{z.key==="Escape"&&t.classList.contains("sheet-open")&&(z.stopPropagation(),S(!1))},!0),Qe(".ab-title",n).addEventListener("click",m),kt("#m-tabbar [data-tb]").forEach(z=>z.addEventListener("click",P=>{P.stopPropagation(),S(!1);let B=z.dataset.tb;if(B==="cours"){let q=!t.classList.contains("nav-open");i.setNavOpen?i.setNavOpen(q):d(q);return}if(i.setNavOpen?i.setNavOpen(!1):d(!1),B===i.currentTab&&i.mode==="menu"){m();return}i.selectTab(B)}));let y=(z,P,B)=>{let q=null,F=0;P.style.touchAction="none",P.addEventListener("pointerdown",H=>{H.target.closest("button")||H.button>0||(q=H.clientY,F=0,z.style.transition="none",P.setPointerCapture(H.pointerId))}),P.addEventListener("pointermove",H=>{q!=null&&(F=Math.max(0,H.clientY-q),z.style.transform=`translateY(${F}px)`)});let X=()=>{q!=null&&(q=null,z.style.transition="",z.style.transform="",F>70&&B())};P.addEventListener("pointerup",X),P.addEventListener("pointercancel",X)},L=()=>i.setNavOpen?i.setNavOpen(!1):d(!1);if(y(h,Qe(".ms-grip",h),()=>S(!1)),y(h,Qe(".ms-head",h),()=>S(!1)),y(s,Qe(".nd-grip",s),L),y(s,Qe(".nd-head",s),L),b&&e.slide){let z=null,P=null;b.addEventListener("touchstart",q=>{P=q.target.closest(".sec-slide");let F=q.touches.length===1?q.touches[0].clientX:-1;z=P&&F>24&&F<innerWidth-24&&!q.target.closest("button, a, input, select")?{x:F,y:q.touches[0].clientY,dir:null}:null},{passive:!0}),b.addEventListener("touchmove",q=>{if(!z||q.touches.length!==1)return;let F=q.touches[0].clientX-z.x,X=q.touches[0].clientY-z.y;!z.dir&&Math.hypot(F,X)>8&&(z.dir=Math.abs(F)>Math.abs(X)?"x":"y"),!(z.dir!=="x"||x())&&(P.style.transition="none",P.style.transform=`translateX(${F}px)`)},{passive:!0});let B=q=>{if(!z)return;let F=q.changedTouches&&q.changedTouches[0],X=F?F.clientX-z.x:0,H=F?F.clientY-z.y:0;z=null,P.style.transition=x()?"":"transform .22s cubic-bezier(.2, .8, .2, 1)",P.style.transform="",Math.abs(X)>=50&&Math.abs(X)>=1.5*Math.abs(H)&&e.slide(X<0?1:-1)};b.addEventListener("touchend",B,{passive:!0}),b.addEventListener("touchcancel",B,{passive:!0})}return w(),{sync:w,setSheet:S}}var Ha=class extends Ps{constructor(){super();let e=new Ye;e.deleteAttribute("uv");let t=new nn({side:Yt}),n=new nn,s=new zs(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new de(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let a=new de(e,n);a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),this.add(a);let o=new de(e,n);o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),this.add(o);let l=new de(e,n);l.position.set(6.167,.857,7.803),l.rotation.set(0,.561,0),l.scale.set(3.927,6.285,3.687),this.add(l);let c=new de(e,n);c.position.set(-2.017,.018,6.124),c.rotation.set(0,.333,0),c.scale.set(2.002,4.566,2.064),this.add(c);let h=new de(e,n);h.position.set(2.291,-.756,-2.621),h.rotation.set(0,-.286,0),h.scale.set(1.546,1.552,1.496),this.add(h);let u=new de(e,n);u.position.set(-2.193,-.369,-5.547),u.rotation.set(0,.516,0),u.scale.set(3.875,3.487,2.986),this.add(u);let f=new de(e,Fs(50));f.position.set(-16.116,14.37,8.208),f.scale.set(.1,2.428,2.739),this.add(f);let p=new de(e,Fs(50));p.position.set(-16.109,18.021,-8.207),p.scale.set(.1,2.425,2.751),this.add(p);let g=new de(e,Fs(17));g.position.set(14.904,12.198,-1.832),g.scale.set(.15,4.265,6.331),this.add(g);let x=new de(e,Fs(43));x.position.set(-.462,8.89,14.52),x.scale.set(4.38,5.441,.088),this.add(x);let m=new de(e,Fs(20));m.position.set(3.235,11.486,-12.541),m.scale.set(2.5,2,.1),this.add(m);let d=new de(e,Fs(100));d.position.set(0,20,0),d.scale.set(1,.1,1),this.add(d)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function Fs(i){let e=new It;return e.color.setScalar(i),e}var Ec="0.7.0";var yr=new A;function _n(i,e,t,n,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;yr.copy(e),yr[n]=0,yr.normalize();let c=.5*a/(a+o),h=1-yr.angleTo(i)/l;return Math.sign(yr[t])===1?h*c:o/(a+o)+c+c*(1-h)}var Bs=class extends Ye{constructor(e=1,t=1,n=1,s=2,r=.1){if(s=s*2+1,r=Math.min(e/2,t/2,n/2,r),super(1,1,1,s,s,s),s===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let o=new A,l=new A,c=new A(e,t,n).divideScalar(2).subScalar(r),h=this.attributes.position.array,u=this.attributes.normal.array,f=this.attributes.uv.array,p=h.length/6,g=new A,x=.5/s;for(let m=0,d=0;m<h.length;m+=3,d+=2)switch(o.fromArray(h,m),l.copy(o),l.x-=Math.sign(l.x)*x,l.y-=Math.sign(l.y)*x,l.z-=Math.sign(l.z)*x,l.normalize(),h[m+0]=c.x*Math.sign(o.x)+l.x*r,h[m+1]=c.y*Math.sign(o.y)+l.y*r,h[m+2]=c.z*Math.sign(o.z)+l.z*r,u[m+0]=l.x,u[m+1]=l.y,u[m+2]=l.z,Math.floor(m/p)){case 0:g.set(1,0,0),f[d+0]=_n(g,l,"z","y",r,n),f[d+1]=1-_n(g,l,"y","z",r,t);break;case 1:g.set(-1,0,0),f[d+0]=1-_n(g,l,"z","y",r,n),f[d+1]=1-_n(g,l,"y","z",r,t);break;case 2:g.set(0,1,0),f[d+0]=1-_n(g,l,"x","z",r,e),f[d+1]=_n(g,l,"z","x",r,n);break;case 3:g.set(0,-1,0),f[d+0]=1-_n(g,l,"x","z",r,e),f[d+1]=1-_n(g,l,"z","x",r,n);break;case 4:g.set(0,0,1),f[d+0]=1-_n(g,l,"x","y",r,e),f[d+1]=1-_n(g,l,"y","x",r,t);break;case 5:g.set(0,0,-1),f[d+0]=_n(g,l,"x","y",r,e),f[d+1]=1-_n(g,l,"y","x",r,t);break}}};var yt=8,Ue=9,et=21,Ti=9.65,Bn=.55,$a=7.45,Hu=8,Tc=7.6,Ac=19.2,nt={yellow:15906565,steel:9278619,dark:2830390,black:1447963,red:12986408,blue:2056127,orange:16742938,white:16053488,rail:5988712};function si(i,{w:e=512,h:t=256,bg:n="#fbfaf7",fg:s="#16181b",border:r="#16181b",font:a="Barlow Condensed, Arial Narrow, sans-serif",sizes:o=null}={}){let l=document.createElement("canvas");l.width=e,l.height=t;let c=l.getContext("2d");c.fillStyle=n,c.fillRect(0,0,e,t),r&&(c.strokeStyle=r,c.lineWidth=Math.max(6,e/60),c.strokeRect(c.lineWidth/2,c.lineWidth/2,e-c.lineWidth,t-c.lineWidth)),c.fillStyle=s,c.textAlign="center",c.textBaseline="middle";let h=i.length;i.forEach((f,p)=>{let g=o?o[p]:t/(h+.8);c.font=`700 ${g}px ${a}`,c.fillText(f,e/2,t/(h+1)*(p+1)+0)});let u=new Ei(l);return u.userData.lines=i,u.colorSpace=Nt,u.anisotropy=4,u}var Va=class{constructor(e){this.scene=e,this.parts={},this.root=new Tt,e.add(this.root),this.buildRunway(),this.buildBridge(),this.buildTrolley(),this.buildHook(),this.buildPendant(),this.buildRig(),this.ropes=[];for(let n=0;n<4;n++){let s=new de(new Fn(.014,.014,1,6),this.mat(nt.steel,"cable",{metalness:.8,roughness:.35}));s.castShadow=!0,this.scene.add(s),this.reg("cable",s),this.ropes.push(s)}let t=this.spot=new de(new Ra(.32,32),new It({color:2784255,transparent:!0,opacity:.55,depthWrite:!1}));t.rotation.x=-Math.PI/2,t.position.y=.025,e.add(t),this.reg("gyrophare",t),this.state={x:0,z:0,hookY:5,swingX:0,swingZ:0},this.beaconOn=!1,this.update(this.state,0)}mat(e,t,n={}){var s,r,a,o;return new nn({color:e,roughness:(s=n.roughness)!=null?s:.55,metalness:(r=n.metalness)!=null?r:.35,map:n.map||null,transparent:!!n.transparent,emissive:(a=n.emissive)!=null?a:0,emissiveIntensity:(o=n.ei)!=null?o:1})}reg(e,...t){(this.parts[e]=this.parts[e]||[]).push(...t)}box(e,t,n,s,r,a,o=0,l=0,c=0,h={}){let u=Math.min(e,t,n),f=Math.min(.04,u*.15),p=u>=.05&&h.round!==!1?new Bs(e,t,n,2,f):new Ye(e,t,n),g=new de(p,this.mat(s,r,h));return g.position.set(o,l,c),g.castShadow=h.shadow!==!1,g.receiveShadow=!0,a.add(g),r&&this.reg(r,g),g}cyl(e,t,n,s,r,a,o,l,c="y",h={}){var f;let u=new de(new Fn((f=h.r2)!=null?f:e,e,t,h.seg||20),this.mat(n,s,h));return c==="x"&&(u.rotation.z=Math.PI/2),c==="z"&&(u.rotation.x=Math.PI/2),u.position.set(a,o,l),u.castShadow=!0,u.receiveShadow=!0,r.add(u),s&&this.reg(s,u),u}label(e,t,n,s,r,a,o,l=0,c=null){let h=new de(new Ct(n,s),new nn({map:t,roughness:.7,metalness:0}));return h.position.set(r,a,o),h.rotation.y=l,e.add(h),c&&this.reg(c,h),h}buildRunway(){let e=this.runway=new Tt;this.root.add(e);for(let t of[-1,1]){this.box(2*et+1.2,.55,.36,nt.dark,"chemin",e,0,yt-.43,t*Ue),this.box(2*et+1.2,.12,.08,nt.rail,"chemin",e,0,yt-.08,t*Ue,{metalness:.8,roughness:.3});for(let n of[-1,1])this.box(.25,.4,.4,nt.red,"butoirs",e,n*(et+.3),yt+.1,t*Ue)}for(let t=0;t<3;t++)this.box(2*et,.03,.03,t===0?14263296:nt.red,"collecteur",e,0,yt-.85-t*.09,-Ue-.32,{shadow:!1});for(let t=-et;t<=et;t+=3)this.box(.04,.3,.3,nt.dark,"collecteur",e,t,yt-.9,-Ue-.2,{shadow:!1})}buildBridge(){let e=this.bridge=new Tt;this.root.add(e);for(let o of[-1,1])this.box(.36,1,2*Ue+.4,nt.yellow,"poutre",e,o*.56,yt+.8,0),this.box(.08,.08,2*Ue-.2,nt.rail,"poutre",e,o*.56,yt+1.34,0,{metalness:.8});for(let o of[-1,1]){this.box(3.2,.5,.42,nt.yellow,"sommier",e,0,yt+.38,o*Ue),this.box(3.2,.08,.5,nt.dark,"sommier",e,0,yt+.66,o*Ue);for(let l of[-1,1])this.cyl(.2,.48,nt.dark,"galets",e,l*1.2,yt+.2,o*Ue,"z",{metalness:.7}),this.cyl(.11,.3,nt.black,"butoirs",e,l*1.75,yt+.38,o*Ue,"x",{roughness:.9,metalness:0});this.cyl(.13,.35,4026293,"galets",e,.9,yt+.4,o*(Ue-.42),"z")}let t=si(["CHARGE NOMINALE","5 t"],{w:512,h:300,sizes:[44,150]});for(let o of[-1,1])this.label(e,t,1.5,.88,o*.745,yt+.8,0,o>0?Math.PI/2:-Math.PI/2,"plaque");let n=(o,l=384)=>si([o],{w:l,h:256,bg:"#16181b",fg:"#f2b705",border:"#f2b705",sizes:[150]}),s={Er:n("E \u2192"),El:n("\u2190 E"),Or:n("O \u2192"),Ol:n("\u2190 O")};this.label(e,s.El,1.2,.8,.745,yt+.8,6.5,Math.PI/2,"marques"),this.label(e,s.Or,1.2,.8,.745,yt+.8,-6.5,Math.PI/2,"marques"),this.label(e,s.Er,1.2,.8,-.745,yt+.8,6.5,-Math.PI/2,"marques"),this.label(e,s.Ol,1.2,.8,-.745,yt+.8,-6.5,-Math.PI/2,"marques");let r=n("N",256),a=n("S",256);for(let o of[-1,1])this.label(e,r,.42,.42,1.56,yt+.92,o*Ue,Math.PI/2,"marques"),this.label(e,a,.42,.42,-1.56,yt+.92,o*Ue,-Math.PI/2,"marques");this.cyl(.07,.2,nt.red,"klaxon",e,-.9,yt+.75,Ue-.2,"x",{r2:.13}),this.festoon=[];for(let o=0;o<7;o++){let l=new Tt;this.box(.12,.08,.14,nt.dark,"feston",l,0,0,0);let c=new de(new ii(.3,.025,6,20,Math.PI),this.mat(nt.black,"feston",{roughness:.9,metalness:0}));c.rotation.z=Math.PI,c.rotation.y=Math.PI/2,c.position.set(0,-.02,.3),l.add(c),this.reg("feston",c),l.position.set(-.85,yt+1.25,0),e.add(l),this.festoon.push(l)}this.box(.03,.03,2*Ue,nt.dark,"feston",e,-.85,yt+1.31,0)}buildTrolley(){let e=this.trolley=new Tt;this.bridge.add(e);let t=yt+1.38;this.box(1.7,.16,1.5,nt.yellow,"chariot",e,0,t+.1,0);for(let n of[-1,1])for(let s of[-1,1])this.cyl(.11,.08,nt.dark,"chariot",e,n*.56,t+.04,s*.55,"x");this.drum=this.cyl(.25,.95,10133928,"tambour",e,0,t+.5,0,"z",{metalness:.75,roughness:.3});for(let n=-4;n<=4;n++)this.cyl(.255,.012,6054505,"tambour",e,0,t+.5,n*.1,"z",{metalness:.7});this.cyl(.21,.55,4026293,"palan",e,0,t+.5,.82,"z"),this.box(.5,.5,.25,nt.dark,"palan",e,0,t+.45,-.68),this.cyl(.16,.12,7024431,"palan",e,0,t+.5,1.13,"z");for(let n of[-1,1])this.box(.6,.55,.06,nt.yellow,"palan",e,0,t+.43,n*.5);this.box(.16,.16,.12,nt.red,"fdc",e,.42,t+.28,-.3),this.fdcArm=this.box(.03,.03,.4,nt.dark,"fdc",e,.42,t+.17,-.1),this.box(.08,.08,.08,nt.dark,"fdc",e,.42,t+.08,.1),this.beacon=this.cyl(.08,.14,nt.orange,"gyrophare",e,-.6,t+.28,.55,"y",{emissive:0,transparent:!0}),this.beaconLight=new zs(16747050,0,6),this.beaconLight.position.set(-.6,t+.45,.55),e.add(this.beaconLight),this.pivotY=Ti}buildHook(){let e=this.hookBlock=new Tt;this.scene.add(e),this.box(.5,.42,.26,nt.yellow,"bloc",e,0,Bn,0);for(let n of[-.12,.12])this.cyl(.17,.05,10133928,"bloc",e,n,Bn+.08,0,"x",{metalness:.7});this.box(.3,.05,.14,nt.dark,"bloc",e,0,Bn-.24,0),this.cyl(.035,.22,nt.dark,"crochet",e,0,.2,0,"y",{metalness:.6});let t=new de(new ii(.11,.04,10,24,Math.PI*1.45),this.mat(nt.dark,"crochet",{metalness:.6,roughness:.35}));t.position.set(0,.1,0),t.rotation.z=Math.PI*.78,t.castShadow=!0,e.add(t),this.reg("crochet",t),this.latch=this.box(.018,.16,.05,nt.yellow,"linguet",e,.075,.13,0),this.latch.rotation.z=-.55}buildPendant(){let e=this.pendant=new Tt;this.trolley.add(e);let t=yt+1.3,n=1.35;this.pendantCable=this.cyl(.012,t-n,nt.black,"boite",e,0,(t+n)/2,0,"y",{roughness:.9,metalness:0}),this.pendantBox=this.box(.16,.42,.1,nt.yellow,"boite",e,0,n-.2,0),this.cyl(.04,.04,nt.red,"urgence",e,0,n-.06,.06,"z",{r2:.045});let s=[["\u25B2","\u25BC"],["N","S"],["O","E"],["MARCHE","KLAXON"]],r=[["up","down"],["n","s"],["o","e"],["on","horn"]];this.pendantButtons={},s.forEach((a,o)=>a.forEach((l,c)=>{let h=c?1:-1,u=si([l],{w:128,h:128,bg:o===3&&!c?"#1f7a45":"#16181b",fg:"#f2f2f2",border:null,sizes:[o===3?27:96]}),f=Array.from({length:6},(g,x)=>new nn(x===4?{map:u,roughness:.6}:{color:nt.black,roughness:.6})),p=new de(new Ye(.045,.045,.02),f);p.position.set(h*.035,n-.15-o*.065,.055),e.add(p),this.reg("boite",p),this.pendantButtons[r[o][c]]=p})),e.position.set(1,0,.75),e.rotation.y=-Math.PI/2}buildRig(e=-2.65){let t=this.rig=new Tt;t.visible=!1,this.scene.add(t);let n=this.mat(8160138,"chaine",{metalness:.75,roughness:.35}),s=new ii(.032,.009,6,12),r=(v,C,E,R,I,b)=>{let y=new de(v,C);return y.position.set(R,I,b),y.castShadow=!0,t.add(y),this.reg(E,y),y},a=r(new ii(.085,.018,8,20),n,"chaine",0,.02,0);a.rotation.y=Math.PI/2;let o=-.95,l=.6;for(let v of[-1,1]){let C=new A(0,-.06,v*.03),R=new A(0,o+.22,v*l).clone().sub(C),I=Math.round(R.length()/.055),b=new Cn().setFromUnitVectors(new A(0,1,0),R.clone().normalize());for(let y=0;y<=I;y++){let L=r(s,n,"chaine",0,0,0);L.position.copy(C).addScaledVector(R,y/I),L.quaternion.copy(b).multiply(new Cn().setFromEuler(new yn(0,y%2?Math.PI/2:0,Math.PI/2))),L.scale.set(1.35,.8,1)}}let c=this.mat(14242590,"palonnier",{metalness:.3});r(new Bs(.12,.16,1.7,2,.018),c,"palonnier",0,o,0);for(let v of[-1,1])r(new Ye(.03,.12,.12),c,"palonnier",0,o+.13,v*l),r(new Ye(.03,.12,.12),c,"palonnier",0,o-.13,v*.75);let h=this.mat(12107460,"manille",{metalness:.7,roughness:.3}),u=new ii(.045,.012,8,16,Math.PI),f=new Fn(.012,.012,.11,10);for(let[v,C,E]of[[o+.19,-l,1],[o+.19,l,1],[o-.19,-.75,-1],[o-.19,.75,-1]]){let R=r(u,h,"manille",0,v,C);R.rotation.y=Math.PI/2,E<0&&(R.rotation.z=Math.PI);let I=r(f,h,"manille",0,v-E*.005,C);I.rotation.z=Math.PI/2}let p=.9,g=.7,x=o-.75,m=x-g/2,d=new de(new Bs(p,g,1.8,2,.03),new nn({color:13214058,roughness:.85}));d.position.set(0,m,0),d.castShadow=!0,t.add(d);let S=this.mat(3050298,"elingue",{roughness:.9,metalness:0});for(let v of[-1,1]){let C=v*.75,E=new A(0,o-.24,C);for(let R of[-1,1]){let I=new A(R*(p/2+.008),x,C),b=I.clone().sub(E),y=r(new Ye(.014,b.length(),.07),S,"elingue",0,0,0);y.position.copy(E).addScaledVector(b,.5),y.quaternion.setFromUnitVectors(new A(0,1,0),b.normalize()),r(new Ye(.014,g,.07),S,"elingue",R*(p/2+.008),m,C)}r(new Ye(p+.03,.014,.07),S,"elingue",0,x-g-.008,C),r(new Ye(.004,.07,.05),this.mat(16053488,"elingue"),"elingue",-p/2-.018,x-.18,C)}let w=[new A(-p/2,m-.1,-.9),new A(-.8,m-.25,-1.2),new A(-1.3,e+.15,-1.5),new A(-1.9,e+.02,-1.7)];r(new Pa(new pr(w),24,.02,6),this.mat(15759898,"guide",{roughness:.8,metalness:0}),"guide",0,0,0),r(new ii(.03,.007,6,12),this.mat(15759898,"guide",{roughness:.8,metalness:0}),"guide",-p/2-.01,m-.1,-.88).rotation.y=Math.PI/2}addDisconnect(e,t,n,s=0){let r=new Tt;this.box(.5,.7,.22,10133670,"sectionneur",r,0,0,0);let a=this.box(.06,.32,.06,nt.red,"sectionneur",r,.29,.05,0);a.rotation.z=.3,this.box(.3,.16,.01,16513783,"sectionneur",r,0,.18,.115,{map:si(["SECTIONNEUR","PONT ROULANT"],{w:256,h:128,sizes:[36,30]})}),r.position.set(t,1.5,n),r.rotation.y=s,e.add(r)}update(e,t){this.state=e,this.bridge.position.x=e.x,this.trolley.position.z=e.z;let n=Math.max(.3,Ti-(e.hookY+Bn+.2)),s=e.x+Math.sin(e.swingX)*n,r=e.z+Math.sin(e.swingZ)*n,a=Ti-Math.cos(e.swingX)*Math.cos(e.swingZ)*n,o=a-Bn-.2;this.hookPos=new A(s,o,r),this.hookBlock.position.copy(this.hookPos),this.hookBlock.rotation.set(-e.swingZ,0,e.swingX),this.hookBlock.rotation.z=e.swingX,this.hookBlock.rotation.x=-e.swingZ,this.rig.visible&&(this.rig.position.copy(this.hookPos),this.rig.rotation.copy(this.hookBlock.rotation));let l=[-.15,-.09,.09,.15];this.ropes.forEach((f,p)=>{let g=new A(e.x+l[p],Ti,e.z),m=new A(s+l[p]*.8,a+.02,r).clone().sub(g),d=m.length();f.position.copy(g).addScaledVector(m,.5),f.scale.set(1,d,1),f.quaternion.setFromUnitVectors(new A(0,1,0),m.normalize())});let c=-Ue+.2,h=e.z-.9;this.festoon.forEach((f,p)=>{f.position.z=c+(h-c)*(p/(this.festoon.length-1))}),this.spot.position.x=s,this.spot.position.z=r;let u=this.beaconOn&&Math.floor(t*3)%2===0;this.beacon.material.emissive.setHex(u?16738816:0),this.beaconLight.intensity=u?3:0,this.drum.rotation.y=-e.hookY*2.2}highlight(e){for(let[t,n]of Object.entries(this.parts))for(let s of n){let r=e&&(t===e||e==="pont"&&["poutre","sommier"].includes(t));for(let a of[].concat(s.material||[]))a.emissive&&(a.userData.base===void 0&&(a.userData.base=a.emissive.getHex()),a.emissive.setHex(r?2780415:a.userData.base),a.emissiveIntensity=r?.55:1)}}partCenter(e){let t=this.parts[e];if(!t||!t.length)return new A(0,6,0);let n=new $t;return t.forEach(s=>n.expandByObject(s)),n.getCenter(new A)}partSize(e){let t=this.parts[e];if(!t||!t.length)return 6;let n=new $t;return t.forEach(s=>n.expandByObject(s)),n.getSize(new A).length()}};var Ft=(i,e={})=>{var t,n;return new nn({color:i,roughness:(t=e.r)!=null?t:.8,metalness:(n=e.m)!=null?n:.05,map:e.map||null})};function Fx(){let i=document.createElement("canvas");i.width=i.height=1024;let e=i.getContext("2d");e.fillStyle="#b9b6ae",e.fillRect(0,0,1024,1024);for(let n=0;n<9e3;n++){let s=150+Math.random()*60|0;e.fillStyle=`rgba(${s},${s-3},${s-8},${Math.random()*.18})`,e.fillRect(Math.random()*1024,Math.random()*1024,2+Math.random()*6,2+Math.random()*6)}e.strokeStyle="rgba(70,70,70,.35)",e.lineWidth=3;for(let n=0;n<=1024;n+=256)e.beginPath(),e.moveTo(n,0),e.lineTo(n,1024),e.stroke(),e.beginPath(),e.moveTo(0,n),e.lineTo(1024,n),e.stroke();let t=new Ei(i);return t.wrapS=t.wrapT=lr,t.repeat.set(11,5),t.colorSpace=Nt,t.anisotropy=8,t}var Rc=class{constructor(e,t,n,{ry:s=0,helmet:r=15906565,label:a=""}={}){let o=this.g=new Tt,l=u=>new nn({color:u,roughness:.8}),c=(u,f,p,g,x)=>{let m=new de(u,f);return m.position.set(p,g,x),m.castShadow=!0,o.add(m),m};this.legs=[-.11,.11].map(u=>c(new Ye(.16,.85,.2),l(2964047),u,.43,0)),c(new Ye(.46,.62,.28),l(16742938),0,1.17,0),c(new Ye(.47,.05,.29),l(15263968),0,1.06,0),c(new Ye(.47,.05,.29),l(15263968),0,1.24,0),this.arms=[-.3,.3].map(u=>c(new Ye(.12,.58,.14),l(16742938),u,1.16,0)),c(new mr(.13,16,12),l(14726284),0,1.62,0),c(new mr(.155,16,10,0,Math.PI*2,0,Math.PI/2),l(r),0,1.66,0).scale.set(1,.8,1.1),o.position.set(t,0,n),o.rotation.y=s,e.add(o),this.scene=e,this.fallen=0,this.walkT=0,this.path=null,this.label=a,this.r=.35}get x(){return this.g.position.x}get z(){return this.g.position.z}walkTo(e,t,n=1.1){this.path={x:e,z:t,speed:n}}fall(e=1){this.fallen||(this.fallen=1e-4),this.fallDir=e}update(e){if(this.path&&!this.fallen){let t=this.path.x-this.x,n=this.path.z-this.z,s=Math.hypot(t,n);if(s<.05)this.path=null,this.legs.forEach(r=>{r.rotation.x=0});else{let r=Math.min(s,this.path.speed*e);this.g.position.x+=t/s*r,this.g.position.z+=n/s*r,this.g.rotation.y=Math.atan2(t,n),this.walkT+=e*7,this.legs[0].rotation.x=Math.sin(this.walkT)*.45,this.legs[1].rotation.x=-Math.sin(this.walkT)*.45}}this.fallen&&this.fallen<1&&(this.fallen=Math.min(1,this.fallen+e*1.6),this.g.rotation.x=this.fallDir*this.fallen*Math.PI/2*.97,this.g.position.y=.12*this.fallen)}reset(){this.fallen=0,this.g.rotation.x=0,this.g.position.y=0}dispose(){this.scene.remove(this.g)}},Cc=class{constructor(e,{kind:t="caisse",size:n=[1.2,1,1.2],mass:s=800,x:r=0,z:a=0,y:o=0,label:l="",sling:c=1.6,slingColor:h=2056127,tag:u=!1,accessory:f=0}={}){this.scene=e,this.kind=t,this.size=n,this.mass=s,this.accessory=f,this.sling=c,this.tag=u,this.label=l;let p=this.g=new Tt,g;if(t==="rouleau")g=new de(new Fn(n[1]/2,n[1]/2,n[2],32),Ft(9080984,{m:.8,r:.35})),g.rotation.x=Math.PI/2,g.position.y=n[1]/2;else{let m={caisse:13214058,bloc:7304572,poutre:3959464,moule:5791850,lourde:4869973}[t]||13214058;if(g=new de(new Ye(...n),Ft(m,{m:t==="caisse"?.02:.6,r:t==="caisse"?.85:.45})),g.position.y=n[1]/2,t==="caisse"){let d=Ft(10254924);for(let S of[.08,n[1]-.08])for(let w of[-1,1]){let v=new de(new Ye(n[0]+.02,.1,.04),d);v.position.set(0,S,w*n[2]/2),p.add(v)}}if(t==="poutre"){g.geometry=new Ye(n[0],n[1],n[2]*.3);for(let d of[.02,n[1]-.02]){let S=new de(new Ye(n[0],.04,n[2]),g.material);S.position.y=d,S.castShadow=!0,p.add(S)}}}if(g.castShadow=!0,g.receiveShadow=!0,p.add(g),this.mesh=g,l){let m=si([l],{w:256,h:128,sizes:[70]}),d=new de(new Ct(.7,.35),new nn({map:m,roughness:.8}));d.position.set(0,n[1]*.55,n[2]/2+.012),p.add(d);let S=d.clone();if(S.rotation.y=Math.PI,S.position.z=-d.position.z,p.add(S),n[2]>=.8)for(let w of[-1,1]){let v=d.clone();v.rotation.y=w*Math.PI/2,v.position.set(w*(n[0]/2+.012),d.position.y,0),p.add(v)}}let x=n[0]>2.5?2:4;this.attach=x===2?[[-n[0]*.3,0],[n[0]*.3,0]]:[[-n[0]*.42,-n[2]*.42],[n[0]*.42,-n[2]*.42],[n[0]*.42,n[2]*.42],[-n[0]*.42,n[2]*.42]],this.slings=this.attach.map(()=>{let m=new de(new Ye(.06,1,.012),Ft(h,{r:.9}));return m.castShadow=!0,m.visible=!1,e.add(m),m}),u&&(this.tagLine=new de(new Fn(.012,.012,1,5),Ft(15258458)),this.tagLine.visible=!1,e.add(this.tagLine)),p.position.set(r,o,a),e.add(p),this.restY=o,this.attached=!1,this.lifted=!1,this.dropped=!1,this.tilt=0,this.vy=0}get x(){return this.g.position.x}get z(){return this.g.position.z}get h(){return this.size[1]}get total(){return this.mass+this.accessory}get radius(){return Math.hypot(this.size[0],this.size[2])/2}hookYWhenTaut(){return this.g.position.y+this.size[1]+this.sling}updateSlings(e,t=-1){let n=this.attached&&!this.dropped;if(this.slings.forEach((s,r)=>{if(!n||r===t){s.visible=!1;return}s.visible=!0;let[a,o]=this.attach[r],l=new A(a,this.size[1],o),c=this.g.localToWorld(l.clone()),u=new A(e.x,e.y+.06,e.z).clone().sub(c),f=u.length();s.position.copy(c).addScaledVector(u,.5),s.scale.set(1,f,1),s.quaternion.setFromUnitVectors(new A(0,1,0),u.normalize())}),this.tagLine){let s=this.tagHolder;if(this.tagLine.visible=!!(this.attached&&s&&!this.dropped),this.tagLine.visible){let r=this.g.localToWorld(new A(this.size[0]/2,this.size[1]*.5,0)),o=new A(s.x,1.15,s.z).clone().sub(r),l=o.length();this.tagLine.position.copy(r).addScaledVector(o,.5),this.tagLine.scale.set(1,l,1),this.tagLine.quaternion.setFromUnitVectors(new A(0,1,0),o.normalize())}}}dispose(){this.scene.remove(this.g),this.slings.forEach(e=>this.scene.remove(e)),this.tagLine&&this.scene.remove(this.tagLine)}},Ga=class{constructor(e){this.scene=e,this.dyn=[],this.obstacles=[],this.workers=[],this.loads=[],this.zones=[],this.build()}build(){let e=this.scene,t=new de(new Ct(2*et+8,2*Ue+6),Ft(16777215,{map:Fx(),r:.92}));t.rotation.x=-Math.PI/2,t.receiveShadow=!0,e.add(t);let n=(l,c,h,u,f=15906565,p=.12)=>{let g=Math.hypot(h-l,u-c),x=new de(new Ct(g,p),new It({color:f}));return x.rotation.x=-Math.PI/2,x.rotation.z=-Math.atan2(u-c,h-l),x.position.set((l+h)/2,.012,(c+u)/2),e.add(x),x};n(-et-2,Ue-.4,et+2,Ue-.4),n(-et-2,Ue+1.2,et+2,Ue+1.2);let s=(l,c,h,u)=>{let f=si([l],{w:256,h:256,bg:"rgba(0,0,0,0)",fg:"#1d1f22",border:null,sizes:[210]}),p=new de(new Ct(1.4,1.4),new It({map:f,transparent:!0,depthWrite:!1}));p.rotation.x=-Math.PI/2,p.rotation.z=u,p.position.set(c,.015,h),e.add(p)};s("N",et-.5,0,-Math.PI/2),s("S",-et+.5,0,-Math.PI/2),s("E",0,Ue-1.4,-Math.PI/2),s("O",0,-Ue+1.2,-Math.PI/2);let r=Ft(4871520,{m:.5,r:.5});for(let l=-et;l<=et;l+=6)for(let c of[-1,1]){let h=new de(new Ye(.42,12,.42),r);h.position.set(l,6,c*(Ue+.55)),h.castShadow=!0,h.receiveShadow=!0,e.add(h);let u=new de(new Ye(.4,.4,.7),r);u.position.set(l,yt-.9,c*(Ue+.2)),e.add(u),this.addStatic(l-.21,l+.21,c*(Ue+.55)-.21,c*(Ue+.55)+.21,12)}for(let l=-et;l<=et;l+=6){let c=new de(new Ye(.25,.6,2*Ue+2),Ft(5858158,{m:.4}));c.position.set(l,12.2,0),e.add(c)}let a=Ft(14212578,{r:.9}),o=Ft(10134443,{r:.95});for(let l of[-1,1]){let c=new de(new Ct(2*et+8,13),a);c.position.set(0,6.5,l*(Ue+3)),c.rotation.y=l>0?Math.PI:0,c.receiveShadow=!0,e.add(c);let h=new de(new Ye(2*et+8,2.4,.2),o);h.position.set(0,1.2,l*(Ue+2.9)),e.add(h);for(let u=-et+3;u<et;u+=6){let f=new de(new Ct(3.6,1.6),new It({color:15332351}));f.position.set(u,10,l*(Ue+2.95)),f.rotation.y=l>0?Math.PI:0,e.add(f)}}for(let l of[-1,1]){let c=new de(new Ct(2*Ue+6,13),a);if(c.position.set(l*(et+4),6.5,0),c.rotation.y=l>0?-Math.PI/2:Math.PI/2,e.add(c),l>0){let h=new de(new Ct(6,5.5),Ft(9082014,{m:.4}));h.position.set(et+3.95,2.75,3),h.rotation.y=-Math.PI/2,e.add(h)}}for(let l=-et+3;l<et;l+=6)for(let c of[-4,4]){let h=new de(new Ye(1.2,.08,.3),new It({color:16777215}));h.position.set(l,11.6,c),e.add(h)}this.decor(-et+1.5,-Ue+.6,2.2,.9,.8,4941188),this.decor(-et+1,Ue-1.6,1.2,1.9,.6,6978186)}decor(e,t,n,s,r,a){let o=new de(new Ye(n,s,r),Ft(a,{m:.3,r:.6}));return o.position.set(e,s/2,t),o.castShadow=!0,o.receiveShadow=!0,this.scene.add(o),this.addStatic(e-n/2,e+n/2,t-r/2,t+r/2,s),o}addStatic(e,t,n,s,r){(this.statics=this.statics||[]).push({minX:e,maxX:t,minZ:n,maxZ:s,h:r,label:"structure"})}clear(){for(let e of this.dyn)this.scene.remove(e);this.workers.forEach(e=>e.dispose()),this.loads.forEach(e=>e.dispose()),this.dyn=[],this.obstacles=[],this.workers=[],this.loads=[],this.zones=[]}obstacle(e,t,n,s,r,{color:a=6123651,label:o="obstacle",kind:l="machine"}={}){let c=new Tt;if(l==="pile")for(let u=0;u<Math.round(s/.6);u++){let f=new de(new Ye(n*(.94+Math.random()*.06),.58,r*(.94+Math.random()*.06)),Ft(13214058,{r:.85}));f.position.y=.3+u*.6,f.rotation.y=(Math.random()-.5)*.06,f.castShadow=!0,f.receiveShadow=!0,c.add(f)}else{let u=new de(new Ye(n,s,r),Ft(a,{m:.4,r:.55}));u.position.y=s/2,u.castShadow=!0,u.receiveShadow=!0,c.add(u);let f=new de(new Ye(n*.4,.3,r*.5),Ft(2830390,{m:.5}));f.position.set(n*.15,s+.15,0),c.add(f)}c.position.set(e,0,t),this.scene.add(c),this.dyn.push(c);let h={minX:e-n/2,maxX:e+n/2,minZ:t-r/2,maxZ:t+r/2,h:l==="machine"?s+.3:s,label:o,mesh:c};return this.obstacles.push(h),h}zone(e,t,n,s,{label:r="Zone de d\xE9pose",cales:a=!0,color:o=2071893}={}){let l=new Tt,c=new It({color:o});for(let[x,m,d,S]of[[0,-s/2,n,.12],[0,s/2,n,.12],[-n/2,0,.12,s],[n/2,0,.12,s]]){let w=new de(new Ct(d,S),c);w.rotation.x=-Math.PI/2,w.position.set(x,.014,m),l.add(w)}let h=0;if(a){h=.12;for(let x of[-1,1]){let m=new de(new Ye(.16,.12,s*.8),Ft(9136707));m.position.set(x*n*.25,.06,0),m.castShadow=!0,m.receiveShadow=!0,l.add(m)}}let u=si([r],{w:512,h:96,bg:"rgba(0,0,0,0)",fg:"#1f7a45",border:null,sizes:[56]}),f=Math.max(s,2.2),p=new de(new Ct(f,f*96/512),new It({map:u,transparent:!0,depthWrite:!1}));p.rotation.x=-Math.PI/2,p.rotation.z=-Math.PI/2,p.position.set(-(n/2+.3),.016,0),l.add(p),l.position.set(e,0,t),this.scene.add(l),this.dyn.push(l);let g={x:e,z:t,w:n,d:s,restY:h,label:r,mesh:l};return this.zones.push(g),g}target(e,t,n){let s=new Tt,r=new de(new La(.45,.6,40),new It({color:2519744}));r.rotation.x=-Math.PI/2,r.position.y=.016,s.add(r);let a=si([String(n)],{w:128,h:128,bg:"rgba(0,0,0,0)",fg:"#2672c0",border:null,sizes:[100]}),o=new de(new Ct(.6,.6),new It({map:a,transparent:!0,depthWrite:!1}));return o.rotation.x=-Math.PI/2,o.rotation.z=-Math.PI/2,o.position.y=.017,s.add(o),s.position.set(e,0,t),this.scene.add(s),this.dyn.push(s),{x:e,z:t,mesh:s,ring:r}}barrier(e){let t=new Tt,n=Ft(16739584,{r:.6});for(let[s,r]of e){let a=new de(new Ca(.17,.6,16),n);a.position.set(s,.3,r),a.castShadow=!0,t.add(a)}for(let s=0;s<e.length-1;s++){let[r,a]=e[s],[o,l]=e[s+1],c=Math.hypot(o-r,l-a),h=new de(new Ye(c,.03,.03),Ft(13770527));h.position.set((r+o)/2,.5,(a+l)/2),h.rotation.y=-Math.atan2(l-a,o-r),t.add(h)}this.scene.add(t),this.dyn.push(t)}worker(e,t,n){let s=new Rc(this.scene,e,t,n);return this.workers.push(s),s}load(e){let t=new Cc(this.scene,e);return this.loads.push(t),t}update(e){this.workers.forEach(t=>t.update(e))}supportY(e,t,n=.4,s=null,r=null){let a=r?r[0]:n,o=r?r[1]:n,l=0;for(let c of this.zones)Math.abs(e-c.x)<c.w/2&&Math.abs(t-c.z)<c.d/2&&(l=Math.max(l,c.restY));for(let c of this.obstacles)e+a>c.minX&&e-a<c.maxX&&t+o>c.minZ&&t-o<c.maxZ&&(l=Math.max(l,c.h));for(let c of this.loads)c===s||c.lifted||c.dropped&&!c.landed||Math.abs(e-c.x)<a+c.size[0]/2&&Math.abs(t-c.z)<o+c.size[2]/2&&(l=Math.max(l,c.g.position.y+c.h));return l}};var qa=5e3,Lc=9.81,Vu={bridge:[.3,.9],trolley:[.22,.6],hoist:[.07,.22]},Pc={bridge:.5,trolley:.45,hoist:.45},Wa=class{constructor(e){this.world=e,this.listeners=[],this.reset()}on(e){this.listeners.push(e)}emit(e,t={}){this.listeners.forEach(n=>n(e,t))}reset(e={}){var t,n,s,r,a;this.x=(t=e.x)!=null?t:0,this.z=(n=e.z)!=null?n:0,this.hookY=(s=e.hookY)!=null?s:5,this.vx=0,this.vz=0,this.vy=0,this.thx=0,this.thz=0,this.wx=0,this.wz=0,this.cmd={bridge:0,trolley:0,hoist:0,fast:!1},this.estop=!1,this.powered=(r=e.powered)!=null?r:!0,this.fdcWorking=(a=e.fdcWorking)!=null?a:!0,this.brakeSlip=!1,this.load=null,this.hookFall=null,this.lastHorn=-99,this.time=0,this.fdcHit=!1,this.brokenSling=-1,this.timeScale=1,this.inContact=!1,this.lastHitT=-9,this.assist=!!e.assist}get moving(){return Math.abs(this.vx)>.01||Math.abs(this.vz)>.01||Math.abs(this.vy)>.005}get swingDeg(){return Math.hypot(this.thx,this.thz)*180/Math.PI}get ropeLen(){return Math.max(.3,Ti-(this.hookY+Bn+.2))}get pendLen(){let e=this.ropeLen+.25,t=this.load;return t&&t.lifted?this.ropeLen+.2+Bn+t.sling+t.h/2:e}get hookPos(){let e=this.ropeLen,t=Math.sin(this.thx),n=Math.sin(this.thz),s=Ti-Math.cos(this.thx)*Math.cos(this.thz)*e;return{x:this.x+t*e,y:s-Bn-.2,z:this.z+n*e}}get weight(){return this.load&&this.load.lifted?this.load.total:0}horn(){this.lastHorn=this.time,this.emit("horn")}setEstop(e){this.estop=e,e&&this.emit("estop")}canAttach(){if(this.load||this.hookFall)return null;let e=this.hookPos,t=null,n=.35;for(let s of this.world.loads){if(s.dropped)continue;let r=Math.hypot(s.x-e.x,s.z-e.z),a=s.g.position.y+s.h;r<n&&e.y>a-.05&&e.y<s.hookYWhenTaut()+1&&(t=s,n=r)}return t}nearestLoad(e=2){let t=this.hookPos,n=null,s=e;for(let r of this.world.loads){if(r.dropped||r.lifted)continue;let a=Math.hypot(r.x-t.x,r.z-t.z);a<s&&(n=r,s=a)}return n}attach(e=this.canAttach()){return e?(this.load=e,e.attached=!0,e.lifted=!1,this.emit("attach",{load:e}),!0):!1}hookFloor(){let e=0;for(let t of[...this.world.obstacles,...this.world.statics||[]])if(this.x>t.minX-.1&&this.x<t.maxX+.1&&this.z>t.minZ-.1&&this.z<t.maxZ+.1){let n=t.h+.08;this.hookY>=n-.3&&(e=Math.max(e,n))}for(let t of this.world.loads)if(!(t.dropped||t.lifted)&&Math.abs(this.x-t.x)<t.size[0]/2+.1&&Math.abs(this.z-t.z)<t.size[2]/2+.1){let n=t.g.position.y+t.h+.08;this.hookY>=n-.3&&(e=Math.max(e,n),this.hookY<=n&&this.vy<0&&(this.vy=0))}return e}canDetach(){return!!(this.load&&!this.load.lifted&&this.hookY<this.load.hookYWhenTaut()-.1)}detach(){if(!this.canDetach())return!1;let e=this.load;return e.attached=!1,this.load=null,e.updateSlings(this.hookPos),this.emit("detach",{load:e}),!0}step(e){this.time+=e;let t=this.x,n=this.z,s=this.hookY,r=this.cmd,a=this.powered&&!this.estop&&!this.hookFall,o=(d,S)=>a&&S?S*Vu[d][r.fast&&!this.assist?1:0]:0,l=(d,S,w)=>{S&&d*S<0&&Math.abs(d)>Vu[w][0]*.8&&this.emit("reversal",{axis:w})};l(this.vx,r.bridge,"bridge"),l(this.vz,r.trolley,"trolley");let c=(d,S,w)=>d<S?Math.min(S,d+w*e):Math.max(S,d-w*e),h=this.vx,u=this.vz,f=this.estop?2.4:1;this.vx=c(this.vx,o("bridge",r.bridge),Pc.bridge*f),this.vz=c(this.vz,o("trolley",r.trolley),Pc.trolley*f);let p=o("hoist",r.hoist),g=this.load;if(g&&!g.lifted&&p>0&&g.total>qa&&this.hookY>=g.hookYWhenTaut()-.01?(p=0,this.vy=0,this.overloadSent||(this.overloadSent=!0,this.emit("overload",{load:g}))):g&&g.total>qa||(this.overloadSent=!1),this.vy=c(this.vy,p,Pc.hoist*2),this.brakeSlip&&!r.hoist&&(this.hookY-=.02*e),this.x+=this.vx*e,this.z+=this.vz*e,Math.abs(this.x)>Ac&&(Math.abs(this.vx)>.2&&this.emit("bumper",{axis:"bridge"}),this.x=Math.sign(this.x)*Ac,this.vx=0),Math.abs(this.z)>Tc&&(Math.abs(this.vz)>.2&&this.emit("bumper",{axis:"trolley"}),this.z=Math.sign(this.z)*Tc,this.vz=0),!this.hookFall){this.hookY+=this.vy*e,this.fdcWorking&&this.hookY>=$a?(this.hookY=$a,this.vy=Math.min(0,this.vy),this.fdcHit||(this.fdcHit=!0,this.emit("fdc"))):this.hookY<$a-.15&&(this.fdcHit=!1),!this.fdcWorking&&this.hookY>=Hu&&this.twoBlock();let d=Math.max(.35,this.hookFloor());this.hookY<=d&&(this.hookY=d,this.vy<0&&(this.vy=0))}let x=(this.vx-h)/e,m=(this.vz-u)/e;if(g&&!g.lifted&&!g.dropped&&this.hookY>g.hookYWhenTaut()+.002&&g.total<=qa){let d=this.hookPos,S=g.x-d.x,w=g.z-d.z,v=Math.hypot(S,w);g.lifted=!0,g.liftT=this.time;let C=this.pendLen;this.thx=Math.asin(Math.max(-.9,Math.min(.9,(g.x-this.x)/C))),this.thz=Math.asin(Math.max(-.9,Math.min(.9,(g.z-this.z)/C))),this.wx=0,this.wz=0,this.emit("liftoff",{load:g,offset:v})}if(!this.hookFall){let d=this.pendLen,S=this.assist?g&&g.lifted?.32:.5:g&&g.lifted?.06:.12,w=-this.vy,v=(R,I,b)=>-(Lc/d)*Math.sin(R)-b/d*Math.cos(R)-S*I-2*(w/d)*I,C=4,E=e/C;for(let R=0;R<C;R++)this.wx+=v(this.thx,this.wx,x)*E,this.thx+=this.wx*E,this.wz+=v(this.thz,this.wz,m)*E,this.thz+=this.wz*E}if(g&&g.lifted&&!g.dropped){let d={thx:this.thx,thz:this.thz},S=g.g.position.y;this.placeLoad(g);let w=this.world.supportY(g.x,g.z,0,g,[g.size[0]/2*.9,g.size[2]/2*.9]),v=g.g.position.y<=w+.001,C=v&&S>=w-.06?null:this.collide(g);if(v&&!C){let E=Math.hypot(this.vx+this.wx*this.pendLen,this.vz+this.wz*this.pendLen);g.lifted=!1,g.restY=w,g.g.position.y=w,g.g.rotation.set(0,0,0),this.thx*=.2,this.thz*=.2,this.wx=0,this.wz=0,this.emit("setdown",{load:g,vy:-this.vy,vh:E})}else if(C){this.thx=d.thx-this.wx*e*2,this.thz=d.thz-this.wz*e*2;let E=Math.hypot(this.wx,this.wz)*this.pendLen;this.wx*=-.3,this.wz*=-.3,this.x=t,this.z=n,this.vx=0,this.vz=0,this.vy<0&&(this.vy=0,this.hookY=s),this.placeLoad(g),this.inContact||this.emit("collide",{load:g,what:C,speed:E}),this.inContact=!0,this.lastHitT=this.time}this.inContact&&this.time-this.lastHitT>1&&(this.inContact=!1)}for(let d of this.world.loads)d.dropped&&!d.landed&&this.fall(d,e);this.hookFall&&this.fallHook(e)}placeLoad(e){let t=this.ropeLen+.2+Bn+e.sling+e.h,n=Math.sin(this.thx),s=Math.sin(this.thz);e.g.position.set(this.x+n*t,Ti-Math.cos(this.thx)*Math.cos(this.thz)*t,this.z+s*t),e.g.rotation.set(-this.thz*.85,0,this.thx*.85)}collide(e){let t=e.g.position,n=e.size[0]/2,s=e.size[2]/2,r=t.y,a=t.y+e.h,o=[...this.world.obstacles,...this.world.statics||[]];for(let l of o)if(t.x+n>l.minX&&t.x-n<l.maxX&&t.z+s>l.minZ&&t.z-s<l.maxZ&&r<l.h)return l.label||"obstacle";for(let l of this.world.loads)if(!(l===e||l.lifted||l.dropped)&&Math.abs(t.x-l.x)<n+l.size[0]/2&&Math.abs(t.z-l.z)<s+l.size[2]/2&&r<l.g.position.y+l.h&&a>l.g.position.y)return"charge";for(let l of this.world.workers){if(l.fallen||l.ghost)continue;let c=Math.max(0,Math.abs(t.x-l.x)-n),h=Math.max(0,Math.abs(t.z-l.z)-s);if(Math.hypot(c,h)<l.r&&r<1.8)return this.emit("hit_person",{worker:l,load:e}),"personne"}return null}breakSling(e=0){let t=this.load;t&&(this.brokenSling=e,t.dropped=!0,t.lifted=!1,t.attached=!1,t.vy=0,t.tiltV=(e%2?1:-1)*2.2,this.load=null,this.emit("drop",{load:t}))}dropLoad(){this.breakSling(0)}twoBlock(){if(this.emit("twoblock"),this.hookFall={y:this.hookY,vy:0},this.load){let e=this.load;e.dropped=!0,e.lifted=!1,e.attached=!1,e.vy=0,e.tiltV=.6,this.load=null,this.emit("drop",{load:e})}}fall(e,t){e.vy-=Lc*t,e.g.position.y+=e.vy*t,e.g.rotation.z+=(e.tiltV||0)*t,e.g.rotation.z=Math.max(-1.2,Math.min(1.2,e.g.rotation.z));let n=this.world.supportY(e.x,e.z,.3,e);if(e.g.position.y<=n){e.g.position.y=n,e.landed=!0,e.g.rotation.z=Math.sign(e.g.rotation.z)*Math.min(Math.abs(e.g.rotation.z),.25),this.emit("impact",{load:e,speed:-e.vy});for(let s of this.world.workers)!s.fallen&&Math.hypot(s.x-e.x,s.z-e.z)<e.radius+.5&&this.emit("hit_person",{worker:s,load:e})}}fallHook(e){let t=this.hookFall;t.done||(t.vy-=Lc*e,t.y+=t.vy*e,t.y<=.2&&(t.y=.2,t.done=!0,this.emit("impact",{speed:-t.vy})),this.hookY=t.y)}};var un={over_person:{label:"Charge au-dessus d'une personne",critical:!0,th:"Zone de levage et personnes",why:"Une charge suspendue peut tomber \xE0 tout moment. Contournez les personnes ou attendez qu'elles s'\xE9loignent."},hit_person:{label:"Personne heurt\xE9e",critical:!0,th:"Zone de levage et personnes",why:"La charge ou le bloc-crochet a frapp\xE9 une personne. Gardez la zone de levage libre et d\xE9placez la charge lentement."},overload:{label:"Charge au-dessus de la charge nominale",critical:!0,th:"Charge nominale",why:"Le limiteur a bloqu\xE9 la lev\xE9e. Lisez la plaque et l'\xE9tiquette de la charge avant de lever."},drop:{label:"Chute de la charge",critical:!0,th:"\xC9lingage et angle des \xE9lingues",why:"La charge est tomb\xE9e. V\xE9rifiez l'\xE9lingage, l'angle des \xE9lingues et la lev\xE9e d'essai."},collide:{label:"Charge qui heurte un obstacle",pts:10,th:"Balancement de la charge",why:"La charge a frapp\xE9 un obstacle. Montez la charge assez haut et ralentissez pr\xE8s des obstacles."},swing:{advice:!0,label:"Balancement excessif",pts:5,th:"Balancement de la charge",why:"La charge a balanc\xE9 de plus de 6\xB0. D\xE9marrez et arr\xEAtez doucement, en vitesse lente d'abord."},oblique:{label:"Lev\xE9e en biais",pts:10,th:"Centre de gravit\xE9 et crochet",why:"Le crochet n'\xE9tait pas \xE0 la verticale de la charge au d\xE9collage. Centrez le crochet avant de lever."},no_trial:{label:"Pas de lev\xE9e d'essai",pts:10,th:"Centre de gravit\xE9 et crochet",why:"Arr\xEAtez la charge \xE0 environ 10 cm du sol pour v\xE9rifier l'\xE9quilibre, les \xE9lingues et le frein."},low:{advice:!0,label:"Charge tra\xEEn\xE9e ou trop basse",pts:5,th:"Zone de levage et personnes",why:"Pendant le d\xE9placement, gardez la charge \xE0 au moins 30 cm au-dessus du sol ou de l'obstacle qu'elle survole."},high:{advice:!0,label:"Charge transport\xE9e trop haut",pts:5,th:"Zone de levage et personnes",why:"D\xE9placez la charge le plus bas possible : environ 50 cm au-dessus de l'obstacle le plus haut du trajet. Sans obstacle, restez \xE0 moins de 2 m du sol."},no_horn:{advice:!0,label:"Pas de klaxon avant le d\xE9placement",pts:5,th:"Zone de levage et personnes",why:"Klaxonnez avant de d\xE9placer le pont quand des personnes travaillent dans la trav\xE9e."},fast_near:{advice:!0,label:"Vitesse rapide pr\xE8s d'un obstacle ou d'une personne",pts:5,th:"Balancement de la charge",why:"Utilisez la vitesse lente \xE0 moins de 3 m d'un obstacle, d'une personne ou de la zone de d\xE9pose."},reversal:{advice:!0,label:"Inversion du mouvement sans arr\xEAt",pts:5,th:"Balancement de la charge",why:"Arr\xEAtez compl\xE8tement avant d'inverser le sens : l'inversion brusque fait balancer la charge."},fdc:{label:"Fin de course utilis\xE9e comme arr\xEAt",pts:10,th:"Inspection et fin de course",why:"La fin de course haute est un dispositif de s\xE9curit\xE9. Arr\xEAtez la mont\xE9e avant."},hard_set:{advice:!0,label:"D\xE9pose brusque",pts:5,th:"Balancement de la charge",why:"D\xE9posez la charge en vitesse lente, sans balancement."},bumper:{advice:!0,label:"Butoir heurt\xE9",pts:5,th:"Inspection et fin de course",why:"Ralentissez en vitesse lente pr\xE8s des extr\xE9mit\xE9s du pont et du chariot."},inspection:{label:"D\xE9fectuosit\xE9 non d\xE9tect\xE9e",pts:25,th:"Inspection et fin de course",why:"Un point de l'inspection \xE9tait d\xE9fectueux. Un pont d\xE9fectueux ne doit pas \xEAtre utilis\xE9."},inspection_false:{advice:!0,label:"Point conforme signal\xE9 d\xE9fectueux",pts:5,th:"Inspection et fin de course",why:"Regardez chaque point avec attention : un faux signalement arr\xEAte la production sans raison."}},Xa=class{constructor(e,t,n){this.sim=e,this.world=t,this.notify=n,this.reset()}reset(){this.score=100,this.faults=[],this.failed=null,this.cool={},this.counts={},this.trialDone=!1,this.wasBridge=!1,this.warn=null,this.on={},this.offT={},this.needHorn=!0,this.idleT=0,this.hornCheckAt=null,this.enabled=!0}penalty(e,t=""){let n=un[e];if(!n||this.failed||!this.enabled)return;let s=this.sim.time;if(this.cool[e]&&s-this.cool[e]<1)return;this.cool[e]=s;let r=!this.counts[e];if(this.counts[e]=(this.counts[e]||0)+1,n.critical){this.failed=e,this.faults.push({id:e,t:s}),this.notify(n.label,"bad",n.why);return}if(n.advice){this.faults.push({id:e,t:s,pts:0}),r&&this.notify(`Conseil : ${n.label.charAt(0).toLowerCase()+n.label.slice(1)}${t}`,"info",n.why);return}this.score=Math.max(0,this.score-n.pts),this.faults.push({id:e,t:s,pts:n.pts}),this.notify(`${n.label} (\u2212${n.pts})${t}`,"warn",n.why)}episode(e,t,n,s=2){t?(this.on[e]||this.penalty(e),this.on[e]=!0,this.offT[e]=0):this.on[e]&&(this.offT[e]=(this.offT[e]||0)+n,this.offT[e]>s&&(this.on[e]=!1))}onEvent(e,t){e==="liftoff"&&(t.offset>.35&&this.penalty("oblique"),this.trialDone=!1,this.trialT=0),e==="overload"&&this.penalty("overload"),e==="collide"&&this.penalty(t.what==="personne"?"hit_person":"collide"),e==="hit_person"&&this.penalty("hit_person"),e==="drop"&&this.penalty("drop"),e==="reversal"&&this.penalty("reversal"),e==="bumper"&&this.penalty("bumper"),e==="fdc"&&!this.fdcAllowed&&this.penalty("fdc"),e==="setdown"&&(t.vy>.12||t.vh>.35)&&this.penalty("hard_set"),e==="horn"&&(this.needHorn=!1)}check(e){let t=this.sim,n=t.load,s=this.world;if(this.warn=null,!this.enabled||this.failed)return;let r=Math.abs(t.vx)>.03||Math.abs(t.vz)>.03;if(n&&!n.lifted&&!n.dropped){let l=t.hookPos,c=Math.hypot(l.x-n.x,l.z-n.z);c>.35&&(this.warn=`Crochet d\xE9centr\xE9 de ${String(c.toFixed(1)).replace(".",",")} m : centrez-le au-dessus de la charge avant de lever.`)}if(n&&n.lifted){let l=n.g.position.y-s.supportY(n.x,n.z,.3);this.trialDone||(l>.03&&l<.3&&Math.abs(t.vy)<.01&&!r&&t.swingDeg<2?(this.trialT+=e,this.trialT>1&&(this.trialDone=!0,this.notify("\u2714 Lev\xE9e d'essai faite : \xE9quilibre et frein v\xE9rifi\xE9s.","good"))):l>.5||r&&l>.03?(this.trialDone=!0,this.penalty("no_trial")):this.warn=l<.3&&t.swingDeg>=2?"Lev\xE9e d'essai : attendez que la charge ne balance plus.":"Lev\xE9e d'essai : arr\xEAtez la charge \xE0 environ 10 cm du sol.");let c=r&&this.trialDone;this.episode("low",c&&l<.25,e),this.episode("high",c&&l>2.2&&n.g.position.y>this.obstacleTop(n.x,n.z,8)+1.2,e),this.episode("swing",t.swingDeg>6||this.on.swing&&t.swingDeg>3,e,1),t.swingDeg>4&&t.swingDeg<=6&&(this.warn=`Balancement : ${t.swingDeg.toFixed(1).replace(".",",")}\xB0. Ralentissez doucement.`);for(let h of s.workers){if(h.fallen||h.tagHolder)continue;let u=Math.max(0,Math.abs(n.x-h.x)-n.size[0]/2),f=Math.max(0,Math.abs(n.z-h.z)-n.size[2]/2),p=Math.hypot(u,f);p<.2?this.penalty("over_person"):p<2&&(this.warn="Personne pr\xE8s du trajet de la charge : contournez-la.")}this.episode("fast_near",!!t.cmd.fast&&r&&(this.nearObstacle(n.x,n.z,3)||s.workers.some(h=>!h.tagHolder&&Math.hypot(h.x-n.x,h.z-n.z)<3+n.radius)),e)}else this.on.swing=!1,this.on.low=!1,this.on.high=!1;t.moving?this.idleT=0:(this.idleT+=e,this.idleT>15&&(this.needHorn=!0));let a=Math.abs(t.vx)>.03,o=s.workers.some(l=>!l.fallen);a&&!this.wasBridge&&o&&this.needHorn&&this.hornCheckAt===null&&(this.hornCheckAt=t.time+1.5),this.hornCheckAt!==null&&t.time>=this.hornCheckAt&&(this.needHorn&&this.penalty("no_horn"),this.needHorn=!1,this.hornCheckAt=null),this.wasBridge=a}nearObstacle(e,t,n){return[...this.world.obstacles].some(s=>e>s.minX-n&&e<s.maxX+n&&t>s.minZ-n&&t<s.maxZ+n)}obstacleTop(e,t,n){let s=0;for(let r of this.world.obstacles)e>r.minX-n&&e<r.maxX+n&&t>r.minZ-n&&t<r.maxZ+n&&(s=Math.max(s,r.h));for(let r of this.world.loads)!r.lifted&&Math.hypot(r.x-e,r.z-t)<n&&(s=Math.max(s,r.g.position.y+r.h));return s}};var Hs=(i,e,t)=>Math.hypot(i.x-e.x,i.z-e.z)<t,Ic=i=>!i.moving,_r={extra:0},ri=(i,e,t=.35)=>Math.abs(i.x-e.x)<e.w/2-t+.3+_r.extra&&Math.abs(i.z-e.z)<e.d/2-t+.3+_r.extra;function Bx(i,e,t){let n=i.sim;n.x=e.x,n.z=e.z,n.hookY=e.g.position.y+e.h+e.sling+.01,n.attach(e),n.step(.001),n.hookY=e.g.position.y+e.h+e.sling+t,n.step(.001),i.safety.trialDone=!0}var br=[{id:"prise",level:"D\xE9butant",title:"Prise en main",img:0,text:"Le crochet est vide. D\xE9placez le pont et le chariot jusqu'aux 3 cibles bleues, en vitesse lente. Arr\xEAtez le crochet au-dessus de chaque cible. Klaxonnez avant de d\xE9placer le pont : un travailleur est dans la trav\xE9e.",goals:["Relier chaque bouton au bon sens (N, S, E, O)","D\xE9marrer et arr\xEAter doucement","Klaxonner avant de d\xE9placer le pont","Faire l'essai de la fin de course haute, \xE0 vide et lentement"],pose:{x:-12,z:0,hookY:6},setup(i){let e=i.world;this.t=[e.target(-4,4,1),e.target(6,-5,2),e.target(14,3,3)],e.worker(2,8.3,{ry:Math.PI}),e.obstacle(0,-2,2.4,1.4,1.6,{label:"machine"})},steps:[{text:"Faites l'essai de la fin de course haute : montez le crochet \xE0 vide, en vitesse lente, jusqu'\xE0 l'arr\xEAt automatique.",hint:"Monter, en vitesse 1. La mont\xE9e s'arr\xEAte seule.",fdc:!0,check(i){return i.sim.fdcHit&&!this.fastClimb},target:null},{text:"Descendez le crochet \xE0 environ 5 m.",check:i=>i.sim.hookY<5.5&&i.sim.hookY>2,target:null},{text:"Klaxonnez, puis amenez le crochet au-dessus de la cible 1. Arr\xEAtez.",check(i){return Hs(i.sim.hookPos,i.ex.t[0],.6)&&Ic(i.sim)&&i.sim.swingDeg<3},target:i=>i.ex.t[0]},{text:"Amenez le crochet au-dessus de la cible 2. Contournez la machine. Arr\xEAtez.",check(i){return Hs(i.sim.hookPos,i.ex.t[1],.6)&&Ic(i.sim)&&i.sim.swingDeg<3},target:i=>i.ex.t[1]},{text:"Amenez le crochet au-dessus de la cible 3. Arr\xEAtez sans balancement.",check(i){return Hs(i.sim.hookPos,i.ex.t[2],.6)&&Ic(i.sim)&&i.sim.swingDeg<2},target:i=>i.ex.t[2]}],tick(i){let e=i.sim.cmd;i.stepIdx===0&&e.hoist>0&&e.fast&&!i.sim.assist&&!this.fastClimb&&(this.fastClimb=!0,i.toast("Essai de la fin de course : montez en vitesse 1. Descendez un peu, puis refaites l'essai.","warn")),e.hoist<0&&(this.fastClimb=!1)}},{id:"caisse",level:"D\xE9butant",title:"Levage d'une caisse",img:1,text:"Une caisse de 800 kg est \xE9lingu\xE9e avec 4 sangles. Centrez le crochet au-dessus de la caisse, faites une lev\xE9e d'essai \xE0 10 cm, puis d\xE9posez la caisse sur les cales de la zone verte. Passez par-dessus le muret de caisses.",goals:["Centrer le crochet avant de lever","Faire la lev\xE9e d'essai \xE0 10 cm","Transporter la charge entre 30 cm et 2 m du sol","D\xE9poser doucement sur les cales"],pose:{x:-10,z:-3,hookY:5},setup(i){let e=i.world;this.load=e.load({kind:"caisse",size:[1.2,1,1.2],mass:800,x:-6,z:2,label:"800 kg"}),this.zone=e.zone(8,-2,2.4,2.4),e.obstacle(1,0,1.2,1.2,7,{kind:"pile",label:"pile de caisses"}),e.worker(-2,8.3,{ry:Math.PI})},steps:[{text:"Klaxonnez. Amenez le crochet au-dessus de la caisse. Descendez-le jusqu'\xE0 ce qu'il touche le dessus de la caisse, puis faites \xE9linguer la charge.",hint:"Quand le bouton \xC9linguer devient jaune, appuyez dessus : l'\xE9lingueur accroche les \xE9lingues au crochet.",check:i=>i.sim.load===i.ex.load,target:i=>i.ex.load},{text:"Montez lentement. Arr\xEAtez la caisse \xE0 environ 10 cm du sol : c'est la lev\xE9e d'essai.",check:i=>i.safety.trialDone,target:null},{text:"Montez la caisse au-dessus du muret, puis transportez-la vers la zone verte.",check:i=>i.ex.load.lifted&&Hs(i.ex.load,i.ex.zone,1.6),target:i=>i.ex.zone},{text:"D\xE9posez la caisse sur les cales, en vitesse lente.",check:i=>!i.ex.load.lifted&&ri(i.ex.load,i.ex.zone),target:i=>i.ex.zone},{text:"Faites retirer les \xE9lingues, puis montez le crochet au-dessus de la hauteur des t\xEAtes.",check:i=>!i.sim.load&&i.sim.hookY>2.5,target:null}]},{id:"balance",level:"Interm\xE9diaire",title:"Contr\xF4le du balancement",img:2,text:"Un bloc d'acier de 2 000 kg doit traverser un couloir \xE9troit entre 2 machines. Le balancement doit rester sous 4\xB0. D\xE9marrez en vitesse lente, acc\xE9l\xE9rez, puis ralentissez t\xF4t. Pour arr\xEAter un balancement, faites un petit mouvement dans le sens de la charge.",goals:["D\xE9marrer et arr\xEAter sans \xE0-coup","Garder le balancement sous 4\xB0","Ne toucher aucune machine","D\xE9poser dans la zone verte"],pose:{x:-14,z:0,hookY:4.5},setup(i){let e=i.world;this.load=e.load({kind:"bloc",size:[1,.8,1],mass:2e3,x:-14,z:0,label:"2 000 kg",sling:1.4,slingColor:7040885}),e.obstacle(-2,-2.6,8,2.2,2,{label:"machine",color:5073542}),e.obstacle(-2,2.6,8,2.2,2,{label:"machine",color:5073542}),this.zone=e.zone(12,0,2.2,2.2),this.maxSwing=0},steps:[{text:"Faites \xE9linguer le bloc, puis faites la lev\xE9e d'essai \xE0 10 cm.",hint:"Descendez le crochet sur le dessus de la charge. Quand le bouton \xC9linguer devient jaune, appuyez dessus.",check:i=>i.sim.load===i.ex.load&&i.safety.trialDone,target:i=>i.ex.load},{text:"Montez le bloc \xE0 environ 1 m du sol. Traversez le couloir entre les machines, sans les toucher.",check:i=>i.ex.load.lifted&&i.ex.load.x>4,target:i=>({x:4,z:0})},{text:"Arr\xEAtez le bloc au-dessus de la zone verte, sans balancement. D\xE9posez-le.",check:i=>!i.ex.load.lifted&&ri(i.ex.load,i.ex.zone),target:i=>i.ex.zone}],tick(i){this.maxSwing=Math.max(this.maxSwing,i.sim.swingDeg)}},{id:"personnes",level:"Interm\xE9diaire",title:"Zone de travail occup\xE9e",img:3,text:"Un rouleau d'acier de 2 500 kg doit traverser l'atelier. Deux travailleurs sont \xE0 leur poste, sur le trajet direct. Klaxonnez et contournez les postes : ne passez jamais la charge au-dessus d'une personne.",goals:["Klaxonner avant de d\xE9placer le pont","Contourner les postes de travail","Vitesse lente pr\xE8s des personnes","D\xE9poser dans la zone verte"],pose:{x:-15,z:-4,hookY:4.5},setup(i){let e=i.world;this.load=e.load({kind:"rouleau",size:[1.2,1.2,1],mass:2500,x:-15,z:-4,label:"2 500 kg",sling:1.3,slingColor:7040885}),e.worker(-4,-4,{ry:.4}),e.worker(5,-3.5,{ry:-.6}),e.obstacle(-4,-5.4,1.8,.9,.8,{label:"\xE9tabli",color:6978186}),e.obstacle(5,-5,1.8,.9,.8,{label:"\xE9tabli",color:6978186}),e.barrier([[-6,-2.5],[-2,-2.5]]),e.barrier([[3,-2],[7,-2]]),this.zone=e.zone(15,-4,2.4,2.4)},steps:[{text:"Faites \xE9linguer le rouleau, puis faites la lev\xE9e d'essai.",hint:"Descendez le crochet sur le dessus de la charge. Quand le bouton \xC9linguer devient jaune, appuyez dessus.",check:i=>i.sim.load===i.ex.load&&i.safety.trialDone,target:i=>i.ex.load},{text:"Klaxonnez. Transportez le rouleau par le c\xF4t\xE9 est, loin des postes de travail.",check:i=>i.ex.load.lifted&&i.ex.load.x>9,target:()=>({x:9,z:3})},{text:"D\xE9posez le rouleau dans la zone verte, en vitesse lente.",check:i=>!i.ex.load.lifted&&ri(i.ex.load,i.ex.zone),target:i=>i.ex.zone}]},{id:"poutre",level:"Avanc\xE9",title:"Poutre longue et c\xE2ble guide",img:4,zoneTol:.6,text:"Une poutre de 6 m (1 200 kg) est \xE9lingu\xE9e avec 2 sangles. Un \xE9lingueur la contr\xF4le avec un c\xE2ble guide, \xE0 distance. D\xE9placez la poutre lentement entre les colonnes et les piles, sans la faire tourner contre un obstacle.",goals:["Mouvements lents et progressifs","Garder la poutre loin des colonnes","Ne jamais passer au-dessus de l'\xE9lingueur","D\xE9poser sur les cales"],pose:{x:-12,z:-5,hookY:5},setup(i){let e=i.world;this.load=e.load({kind:"poutre",size:[6,.4,.3],mass:1200,x:-12,z:-5,label:"1 200 kg",sling:2.4,tag:!0});let t=e.worker(-12,-8.2,{ry:0,helmet:16777215});t.tagHolder=!0,this.load.tagHolder=t,this.holder=t,e.obstacle(-2,-6,1.2,1.8,3,{kind:"pile",label:"pile de caisses"}),e.obstacle(-2,4,1.2,1.8,3,{kind:"pile",label:"pile de caisses"}),this.zone=e.zone(10,-1,6.6,1.6)},steps:[{text:"Faites \xE9linguer la poutre. Faites la lev\xE9e d'essai.",hint:"Descendez le crochet sur le dessus de la charge. Quand le bouton \xC9linguer devient jaune, appuyez dessus.",check:i=>i.sim.load===i.ex.load&&i.safety.trialDone,target:i=>i.ex.load},{text:"Montez la poutre \xE0 environ 50 cm au-dessus des piles (2,3 m du sol), puis transportez-la vers la zone verte.",check:i=>i.ex.load.lifted&&Hs(i.ex.load,i.ex.zone,2),target:i=>i.ex.zone},{text:"D\xE9posez la poutre sur les cales.",check:i=>!i.ex.load.lifted&&ri(i.ex.load,i.ex.zone,.6),target:i=>i.ex.zone}],tick(i){let e=this.load,t=this.holder;if(e.attached&&!t.fallen){let n=e.x+3.4,s=Math.max(-8.4,e.z-3.2);Math.hypot(n-t.x,s-t.z)>.4&&t.walkTo(n,s,1.2)}}},{id:"capacite",level:"Avanc\xE9",title:"Plaque et charge nominale",img:5,text:"Trois charges attendent. La plaque du pont indique 5 t. Lisez l'\xE9tiquette de chaque charge et additionnez le poids du palonnier, s'il y en a un. D\xE9posez dans la zone verte la seule charge admissible. Une charge trop lourde est une faute grave.",goals:["Lire la plaque de charge nominale","Compter le poids des accessoires","Choisir la charge admissible","La d\xE9poser dans la zone verte"],pose:{x:-8,z:0,hookY:5},setup(i){let e=i.world;e.load({kind:"lourde",size:[1.4,1.1,1.4],mass:6e3,x:-12,z:-4,label:"6 000 kg",sling:1.4,slingColor:7040885}),e.load({kind:"moule",size:[1.6,.9,1.2],mass:4800,accessory:400,x:-12,z:.5,label:"4 800 kg + palonnier 400 kg",sling:1.4,slingColor:7040885}),this.load=e.load({kind:"moule",size:[1.3,.9,1.1],mass:3200,accessory:50,x:-12,z:5,label:"3 200 kg + manilles 50 kg",sling:1.4,slingColor:7040885}),this.zone=e.zone(10,2,2.4,2.4)},steps:[{text:"Choisissez la charge admissible. Faites-la \xE9linguer.",hint:"Descendez le crochet sur le dessus de la charge. Quand le bouton \xC9linguer devient jaune, appuyez dessus.",check:i=>i.sim.load===i.ex.load,target:null},{text:"Faites la lev\xE9e d'essai, puis transportez la charge vers la zone verte.",check:i=>i.sim.load===i.ex.load&&i.ex.load.lifted&&Hs(i.ex.load,i.ex.zone,1.6),target:i=>i.ex.zone},{text:"D\xE9posez la charge sur les cales.",check:i=>!i.ex.load.lifted&&ri(i.ex.load,i.ex.zone),target:i=>i.ex.zone}]},{id:"libre",level:"Libre",title:"Conduite libre",img:6,free:!0,text:"D\xE9placez librement les charges de l'atelier. Le simulateur v\xE9rifie toutes les r\xE8gles. Pour voir le bilan, ouvrez la pause, puis Voir le bilan.",goals:["Appliquer toutes les r\xE8gles","Inspection, lev\xE9e d'essai, trajet, d\xE9pose"],pose:{x:0,z:0,hookY:5},setup(i){let e=i.world;e.load({kind:"caisse",size:[1.2,1,1.2],mass:800,x:-10,z:4,label:"800 kg"}),e.load({kind:"rouleau",size:[1.2,1.2,1],mass:2500,x:-12,z:-4,label:"2 500 kg",sling:1.3,slingColor:7040885}),e.load({kind:"poutre",size:[6,.4,.3],mass:1200,x:8,z:-5,label:"1 200 kg",sling:2.4}),e.load({kind:"lourde",size:[1.4,1.1,1.4],mass:6e3,x:14,z:5,label:"6 000 kg",sling:1.4,slingColor:7040885}),e.obstacle(0,0,2.4,1.4,2,{label:"machine"}),e.obstacle(-4,-6,1.2,1.8,3,{kind:"pile",label:"pile de caisses"}),e.zone(6,4,2.4,2.4),e.zone(-16,0,2.4,2.4),e.worker(4,-3,{ry:1}),e.worker(-6,8.3,{ry:Math.PI})},steps:[{text:"Conduite libre : toutes les r\xE8gles sont surveill\xE9es. Pause, puis Voir le bilan.",check:()=>!1,target:null}]},{id:"arret",level:"D\xE9butant",title:"Arr\xEAter le balancement",img:2,text:"Le bloc de 1 000 kg est suspendu \xE0 1 m du sol et il balance. Arr\xEAtez le balancement : quand la charge arrive au bout de sa course, faites un petit mouvement dans le m\xEAme sens. Ensuite, d\xE9posez le bloc dans la zone verte.",goals:["Lire le balancement sur le cadran","Suivre la charge par de petits mouvements en vitesse lente","Balancement sous 1,5\xB0","D\xE9poser dans la zone verte"],pose:{x:-6,z:0,hookY:5},setup(i){let e=i.world;this.load=e.load({kind:"bloc",size:[1,.8,1],mass:1e3,x:-6,z:0,label:"1 000 kg",sling:1.4,slingColor:7040885}),this.zone=e.zone(-2,0,2.4,2.4),this.calmT=0,this.kicked=!1,Bx(i,this.load,1)},steps:[{text:"Arr\xEAtez le balancement de la charge. Faites de petits mouvements vers le nord ou le sud, en vitesse lente.",hint:"Regardez le cadran Balancement. Quand la charge est au bout de sa course, avancez un peu dans le m\xEAme sens.",check(i){return this.calmT>2},target:null},{text:"Amenez le bloc au-dessus de la zone verte, puis d\xE9posez-le en vitesse lente.",check:i=>!i.ex.load.lifted&&ri(i.ex.load,i.ex.zone),target:i=>i.ex.zone}],tick(i,e){let t=i.sim;!this.kicked&&this.load.lifted&&(this.kicked=!0,t.thx=6*Math.PI/180,t.wx=0,i.safety.trialDone=!0,i.safety.on.swing=!0),this.calmT=t.swingDeg<1.5&&!t.moving?this.calmT+(e||1/60):0}}];var Ze=(i,e)=>Object.assign(i.sim.cmd,{bridge:0,trolley:0,hoist:0,fast:!1},e);function Ji(i,e,t){let n=i.sim;n.x=e.x,n.z=e.z,n.hookY=e.g.position.y+e.h+e.sling+.01,n.attach(e),n.step(.001),n.hookY=e.g.position.y+e.h+e.sling+t,n.step(.001),i.safety.trialDone=!0}var pt=[{id:"personne",title:"Charge au-dessus d'un travailleur",icon:"\u26A0",summary:"L'op\xE9rateur d\xE9place la charge en ligne droite au-dessus d'un travailleur.",predict:"Un travailleur est \xE0 son poste, sur le trajet de la charge. Que va-t-il se passer ?",focus:"Observez le trajet de la charge et la position du travailleur.",quiz:{q:"Quel geste pr\xE9vient la chute d'une charge sur un travailleur ?",a:["Contourner le poste, ou attendre que la personne parte","Klaxonner, puis passer au-dessus en vitesse lente","Monter la charge plus haut avant de passer au-dessus","Passer vite pour r\xE9duire le temps au-dessus de lui"],e:"Une sangle peut c\xE9der \xE0 tout moment. Le klaxon avertit, mais il ne prot\xE8ge pas : ne passez jamais une charge au-dessus d'une personne."},lesson:["Ne d\xE9placez jamais une charge au-dessus d'une personne.","Klaxonnez avant de d\xE9placer le pont.","Contournez les postes de travail, ou attendez que la personne s'\xE9loigne."],cam:{pos:[-5,4.4,-8.5],look:[-3,1.6,1]},bad:{dur:14,setup(i){let e=i.world;this.ld=e.load({kind:"caisse",size:[1.2,1,1.2],mass:900,x:-10,z:0,label:"900 kg"}),this.wk=e.worker(-1.5,.3,{ry:Math.PI/2}),e.obstacle(-1.5,1.3,1.6,.9,.7,{label:"\xE9tabli",color:6978186}),Ji(i,this.ld,1.6)},script:[{t:.6,do:i=>Ze(i,{bridge:1,fast:!0})},{when(i){return i.sim.load&&Math.abs(i.sim.load.x- -1.5)<.35},do(i){i.sim.breakSling(1),Ze(i,{})}}],caps:[[0,"Aucun klaxon. Le pont part en vitesse rapide, en ligne droite."],[5,"La charge passe au-dessus du poste de travail."],[9,"Une sangle c\xE8de : la charge tombe sur le travailleur."]]},good:{dur:30,setup(i){pt[0].bad.setup.call(this,i)},script:[{t:.3,do:i=>i.sim.horn()},{t:1.2,do:i=>Ze(i,{trolley:1})},{t:3.2,do:i=>Ze(i,{trolley:1,fast:!0})},{when(i){return i.sim.z>3.6},do:i=>Ze(i,{trolley:1})},{when(i){return i.sim.z>4.4},do:i=>Ze(i,{})},{when(i){return i.sim.z>4.4&&!i.sim.moving&&i.sim.swingDeg<1.5},do:i=>{i.sim.horn(),Ze(i,{bridge:1})}},{when(i){return i.sim.x>-8.5},do:i=>Ze(i,{bridge:1,fast:!0})},{when(i){return i.sim.x>3.5},do:i=>Ze(i,{bridge:1})},{when(i){return i.sim.x>5},do:i=>Ze(i,{})}],caps:[[0,"Klaxon. Le chariot part en vitesse lente, puis rapide."],[7,"La charge contourne le poste de travail par l'est."],[18,"Personne ne se trouve sous la charge."]]}},{id:"balancement",title:"Arr\xEAt brusque et balancement",icon:"\u2194",summary:"L'op\xE9rateur d\xE9marre en vitesse rapide et arr\xEAte la charge d'un coup, pr\xE8s d'une pile de caisses.",predict:"Le bloc d'acier doit s'arr\xEAter devant une pile de caisses. Que va-t-il se passer ?",focus:"Observez la vitesse du pont au d\xE9part et \xE0 l'arr\xEAt.",quiz:{q:"Quel geste pr\xE9vient le balancement de la charge \xE0 l'arr\xEAt ?",a:["Ralentir t\xF4t, avant la zone de d\xE9pose","Arr\xEAter d'un coup, juste devant la pile","Garder la vitesse rapide jusqu'\xE0 la pile","Inverser le mouvement pour freiner la charge"],e:"Apr\xE8s un arr\xEAt brusque, la charge continue sur sa lanc\xE9e. D\xE9marrez en vitesse lente et ralentissez t\xF4t : la charge reste sous le crochet."},lesson:["D\xE9marrez en vitesse lente, puis acc\xE9l\xE9rez.","Ralentissez t\xF4t, avant la zone de d\xE9pose.","Pour arr\xEAter le balancement, faites un petit mouvement dans le sens de la charge."],cam:{pos:[-7.5,3.2,8],look:[-6,1.5,0]},bad:{dur:13,setup(i){let e=i.world;this.ld=e.load({kind:"bloc",size:[1,.8,1],mass:2e3,x:-13,z:0,label:"2 000 kg",sling:1.4,slingColor:7040885}),e.obstacle(-3.6,0,1.2,2.4,2.4,{kind:"pile",label:"pile de caisses"}),this.wk=e.worker(-3,3.2,{ry:-1.8}),Ji(i,this.ld,.6)},script:[{t:.5,do:i=>Ze(i,{bridge:1,fast:!0})},{when(i){return i.sim.x>-6.6},do(i){Ze(i,{}),i.sim.setEstop(!0)}}],caps:[[0,"D\xE9marrage direct en vitesse rapide."],[5,"Arr\xEAt d'un coup, pr\xE8s de la pile."],[7,"La charge continue sur sa lanc\xE9e et frappe la pile."]]},good:{dur:24,setup(i){pt[1].bad.setup.call(this,i)},script:[{t:.5,do:i=>Ze(i,{bridge:1})},{t:3,do:i=>Ze(i,{bridge:1,fast:!0})},{when(i){return i.sim.x>-9.4},do:i=>Ze(i,{bridge:1})},{when(i){return i.sim.x>-7.4},do:i=>Ze(i,{})},{when(i){return!i.sim.moving&&i.sim.thx>.02},do:i=>Ze(i,{bridge:1})},{when(i){return i.sim.vx>.12},do:i=>Ze(i,{})}],caps:[[0,"D\xE9marrage en vitesse lente, puis rapide."],[8,"Ralentissement t\xF4t, avant la pile."],[13,"Un petit mouvement dans le sens de la charge arr\xEAte le balancement."]]}},{id:"biais",title:"Lev\xE9e en biais",icon:"\u2197",summary:"L'op\xE9rateur l\xE8ve la charge sans centrer le crochet au-dessus.",predict:"Le crochet n'est pas au-dessus de la caisse. L'\xE9lingueur se tient du m\xEAme c\xF4t\xE9 que le crochet. Que va-t-il se passer ?",focus:"Observez la position du crochet par rapport au centre de la caisse.",quiz:{q:"Quel geste pr\xE9vient le d\xE9part en balancier de la charge au d\xE9collage ?",a:["Centrer le crochet au-dessus de la charge","Lever vite pour d\xE9coller la charge d'un coup","Faire retenir la charge par l'\xE9lingueur","Tirer la charge vers le crochet avec le palan"],e:"Si le crochet n'est pas au-dessus du centre, la charge part en balancier au d\xE9collage. Centrez le crochet, faites une lev\xE9e d'essai \xE0 10 cm et tenez-vous loin de la charge."},lesson:["Placez le crochet \xE0 la verticale du centre de gravit\xE9.","Faites une lev\xE9e d'essai \xE0 10 cm du sol.","Tenez-vous loin de la charge au d\xE9collage."],cam:{pos:[-1,2.4,7],look:[-1,1.2,0]},bad:{dur:12,setup(i){let e=i.world;this.ld=e.load({kind:"caisse",size:[1.2,1,1.2],mass:1e3,x:1.2,z:0,label:"1 000 kg",sling:1.8}),this.wk=e.worker(-2.7,.5,{ry:Math.PI/2});let t=i.sim;t.x=-1.2,t.z=0,t.hookY=this.ld.hookYWhenTaut()-.3,t.attach(this.ld)},script:[{t:.8,do:i=>Ze(i,{hoist:1,fast:!0})},{t:4.2,do:i=>Ze(i,{})}],caps:[[0,"Le crochet est \xE0 2,4 m de la caisse. Mont\xE9e en vitesse rapide."],[3,"Au d\xE9collage, la caisse part en balancier."],[5,"Elle frappe l'\xE9lingueur."]]},good:{dur:16,setup(i){pt[2].bad.setup.call(this,i),this.wk.g.position.set(-2.7,0,3.4)},script:[{t:.5,do:i=>Ze(i,{bridge:1})},{when(i){return i.sim.x>1.1},do:i=>Ze(i,{})},{when(i){return i.sim.x>1.1&&!i.sim.moving},do:i=>Ze(i,{hoist:1})},{when(i){return i.sim.load&&i.sim.load.lifted&&i.sim.load.g.position.y>.1},do:i=>Ze(i,{})}],caps:[[0,"Le pont avance lentement : le crochet se place au-dessus du centre de la caisse."],[6,"L'\xE9lingueur se tient loin. Lev\xE9e d'essai \xE0 10 cm."],[11,"La caisse d\xE9colle \xE0 la verticale, sans balancement."]]}},{id:"angle",title:"Angle des \xE9lingues trop petit",icon:"\u2220",summary:"L'op\xE9rateur l\xE8ve une poutre longue avec des \xE9lingues trop courtes, \xE0 un angle de 18\xB0.",predict:"Les \xE9lingues sont courtes : elles font un angle de 18\xB0 avec la poutre. Que va-t-il se passer ?",focus:"Observez l'angle entre les \xE9lingues et la poutre.",quiz:{q:"Quel geste pr\xE9vient la rupture d'une \xE9lingue trop \xE0 plat ?",a:["Prendre des \xE9lingues plus longues ou un palonnier","Prendre des \xE9lingues plus courtes pour lever plus haut","Lever plus lentement pour r\xE9duire la force","Prot\xE9ger les coins de la poutre avec des cales"],e:"\xC0 18\xB0, la force dans chaque \xE9lingue est multipli\xE9e par 3,2. Des \xE9lingues plus longues ou un palonnier donnent un angle de 60\xB0 ou plus. La vitesse ne change pas cette force."},lesson:["Gardez un angle d'au moins 60\xB0 entre l'\xE9lingue et l'horizontale.","\xC0 30\xB0, chaque \xE9lingue porte toute la charge.","Pour une charge longue, utilisez des \xE9lingues plus longues ou un palonnier."],cam:{pos:[3,2.8,8],look:[0,2,0]},bad:{dur:12,setup(i){this.ld=i.world.load({kind:"poutre",size:[6,.4,.3],mass:1500,x:0,z:0,label:"1 500 kg",sling:.6}),i.world.worker(4.5,3.5,{ry:-2.2}),Ji(i,this.ld,.05)},script:[{t:.5,do:i=>Ze(i,{hoist:1})},{t:3,do:i=>Ze(i,{hoist:1,fast:!0})},{when(i){return i.sim.load&&i.sim.load.g.position.y>.9},do(i){Ze(i,{}),i.sim.breakSling(1)}}],caps:[[0,"Angle de 18\xB0 : la force dans chaque \xE9lingue est multipli\xE9e par 3,2."],[3,"La sangle d\xE9passe sa charge nominale."],[6,"Elle c\xE8de : la poutre tombe."]]},good:{dur:12,setup(i){this.ld=i.world.load({kind:"poutre",size:[6,.4,.3],mass:1500,x:0,z:0,label:"1 500 kg",sling:3.1}),i.world.worker(4.5,3.5,{ry:-2.2}),Ji(i,this.ld,.05)},script:[{t:.5,do:i=>Ze(i,{hoist:1})},{when(i){return i.sim.load&&i.sim.load.g.position.y>1.2},do:i=>Ze(i,{})}],caps:[[0,"\xC9lingues plus longues : angle de 60\xB0."],[4,"La force dans chaque \xE9lingue est multipli\xE9e par 1,15 seulement."],[8,"La poutre monte sans danger."]]}},{id:"fdc",title:"Fin de course d\xE9fectueuse",icon:"\u2912",summary:"L'op\xE9rateur monte la charge sans regarder, avec une fin de course qui ne fonctionne pas.",predict:"La fin de course haute ne fonctionne pas. L'op\xE9rateur monte la charge et regarde ailleurs. Que va-t-il se passer ?",focus:"Observez la distance entre le bloc-crochet et le tambour.",quiz:{q:"Quel geste pr\xE9vient le choc du bloc-crochet contre le tambour ?",a:["Essayer la fin de course \xE0 vide, au d\xE9but du quart","Monter jusqu'\xE0 la fin de course \xE0 chaque levage","Monter en vitesse rapide pour finir la lev\xE9e plus t\xF4t","Regarder la charge seulement au d\xE9but de la mont\xE9e"],e:"L'essai \xE0 vide trouve une fin de course d\xE9fectueuse avant le levage. Ensuite, regardez le crochet et arr\xEAtez toujours la mont\xE9e vous-m\xEAme."},lesson:["Faites l'essai de la fin de course au d\xE9but du quart, \xE0 vide et lentement.","Si elle ne fonctionne pas, retirez le pont du service.","Arr\xEAtez toujours la mont\xE9e avant la fin de course."],cam:{pos:[5,3,7],look:[0,4.5,0]},bad:{dur:16,setup(i){this.ld=i.world.load({kind:"caisse",size:[1.2,1,1.2],mass:700,x:0,z:0,label:"700 kg",sling:1.4}),i.world.worker(4,3,{ry:-2}),Ji(i,this.ld,3.8),i.sim.fdcWorking=!1},script:[{t:.5,do:i=>Ze(i,{hoist:1,fast:!0})}],caps:[[0,"La mont\xE9e continue en vitesse rapide."],[5.5,"La fin de course ne coupe pas la mont\xE9e."],[8.6,"Le bloc-crochet frappe le tambour : le c\xE2ble se rompt."]]},good:{dur:16,setup(i){i.world.worker(4,3,{ry:-2});let e=i.sim;e.x=0,e.z=0,e.hookY=5.5,i.safety.fdcAllowed=!0},script:[{t:.5,do:i=>Ze(i,{hoist:1})},{when(i){return i.sim.fdcHit},do:i=>Ze(i,{})},{t:9,do:i=>Ze(i,{hoist:-1})},{t:12,do:i=>Ze(i,{})}],caps:[[0,"Au d\xE9but du quart : essai de la fin de course, \xE0 vide et en vitesse lente."],[6,"La mont\xE9e s'arr\xEAte seule : la fin de course fonctionne."],[10,"Pendant le travail, l'op\xE9rateur arr\xEAte toujours la mont\xE9e avant."]]}},{id:"mains",title:"Charge guid\xE9e avec les mains",icon:"\u270B",summary:"Un travailleur guide une poutre avec les mains, entre la charge et une colonne.",predict:"Un travailleur tient la poutre avec les mains, pr\xE8s d'une colonne. Que va-t-il se passer ?",focus:"Observez l'espace entre la poutre, le travailleur et la colonne.",quiz:{q:"Quel geste pr\xE9vient l'\xE9crasement entre la charge et une colonne ?",a:["Guider la charge avec un c\xE2ble guide, \xE0 distance","Guider la charge avec des gants, \xE0 deux mains","Se placer entre la charge et la colonne pour la freiner","Pousser la charge avec le pied quand elle approche"],e:"La charge balance et peut coincer une personne contre un obstacle. Le c\xE2ble guide garde la personne loin de la charge."},lesson:["Ne guidez jamais une charge avec les mains.","Utilisez un c\xE2ble guide, \xE0 distance de la charge.","Ne vous placez jamais entre la charge et un obstacle."],cam:{pos:[5,3,.5],look:[-3,1.3,8]},bad:{dur:12,setup(i){this.ld=i.world.load({kind:"poutre",size:[6,.4,.3],mass:1200,x:-3,z:6.4,label:"1 200 kg",sling:2.4}),this.wk=i.world.worker(-3,6.9,{ry:Math.PI}),this.wk.ghost=!0,Ji(i,this.ld,.8)},script:[{t:.5,do:i=>Ze(i,{trolley:1,fast:!0})},{t:3.2,do:i=>Ze(i,{})},{when(i){return i.sim.load&&i.sim.load.z>8.1},do(i){pt[5].bad.wk.fall(-1)}}],tick(i){let e=this.ld,t=this.wk;!t.fallen&&e&&(t.g.position.z=Math.min(9,e.z+.5))},caps:[[0,"Le travailleur tient la poutre avec les mains."],[3,"Le chariot avance vers la colonne."],[5,"La poutre balance : le travailleur est coinc\xE9 contre la colonne."]]},good:{dur:12,setup(i){this.ld=i.world.load({kind:"poutre",size:[6,.4,.3],mass:1200,x:-3,z:5.4,label:"1 200 kg",sling:2.4,tag:!0}),this.wk=i.world.worker(3.2,7.8,{ry:-2,helmet:16777215}),this.wk.tagHolder=!0,this.ld.tagHolder=this.wk,Ji(i,this.ld,.8)},script:[{t:.5,do:i=>Ze(i,{trolley:1})},{t:5,do:i=>Ze(i,{})}],caps:[[0,"Le travailleur tient un c\xE2ble guide, \xE0 4 m de la poutre."],[4,"Vitesse lente : la poutre ne balance presque pas."],[8,"Personne ne se trouve entre la charge et la colonne."]]}}];var bn=[{tab:"home",n:0,title:"Accueil",icon:"accueil",goal:"Situer la formation",lead:""},{tab:"theory",n:1,title:"S\xE9curit\xE9",icon:"securite",goal:"Reconna\xEEtre les risques",lead:"Objectif : reconna\xEEtre les situations \xE0 risque du levage et appliquer les r\xE8gles de pr\xE9vention.",voice:"Section 1 : la s\xE9curit\xE9. Objectif : reconna\xEEtre les situations \xE0 risque du levage, et appliquer les r\xE8gles de pr\xE9vention. Chaque vignette pr\xE9sente un risque, avec une image. Regardez l'image : elle montre ce qui se passe."},{tab:"discover",n:2,title:"Le pont roulant",icon:"pont",goal:"Conna\xEEtre ses pi\xE8ces",lead:"Objectif : nommer les pi\xE8ces essentielles du pont roulant et savoir \xE0 quoi elles servent.",voice:"Section 2 : le pont roulant. Objectif : nommer les pi\xE8ces du pont roulant, et savoir \xE0 quoi elles servent. Choisissez une pi\xE8ce dans la liste : elle s'allume sur le pont. Pour chaque pi\xE8ce marqu\xE9e d'une \xE9toile, retenez son r\xF4le et la r\xE8gle de s\xE9curit\xE9 qui va avec."},{tab:"demo",n:3,title:"Pr\xE9vention",icon:"demos",goal:"Retenir les bons gestes",lead:"Objectif : reconna\xEEtre une situation \xE0 risque dans des sc\xE8nes r\xE9elles et retenir le geste s\xE9curitaire.",voice:"Section 3 : la pr\xE9vention. Chaque film reconstitue une situation de travail r\xE9elle. Le film montre d'abord la pratique \xE0 risque, puis la m\xEAme sc\xE8ne au ralenti, puis la bonne pratique. Avant chaque film, demandez-vous : quel est le risque ?"},{tab:"synth",n:4,title:"R\xE9vision",icon:"synthese",goal:"R\xE9viser et se pr\xE9parer",lead:"Objectif : r\xE9viser toute la mati\xE8re et retenir les r\xE8gles d'or avant la pratique. Seuil de r\xE9ussite : 80 %.",voice:"Section 4 : la r\xE9vision. Faites le quiz de r\xE9vision. Ensuite, relisez les dix r\xE8gles d'or. V\xE9rifiez si vous \xEAtes pr\xEAt, et voyez la suite : la pratique sur un vrai pont roulant, avec votre instructeur."},{tab:"ex",n:5,title:"Conduite",icon:"conduite",practice:!0,goal:"Appliquer les r\xE8gles",lead:"Objectif : man\u0153uvrer le pont roulant selon les r\xE8gles, de l'inspection \xE0 la d\xE9pose de la charge.",voice:"La conduite. Chaque exercice commence par l'inspection avant utilisation. Pendant l'exercice, le simulateur surveille les r\xE8gles de s\xE9curit\xE9. Un bilan s'affiche \xE0 la fin."}],zc=[{id:"decouvre",t:"Je d\xE9couvre",d:"Je n'ai jamais utilis\xE9 de pont roulant.",path:"Faites les sections dans l'ordre. Chaque section s'ouvre quand la pr\xE9c\xE9dente est termin\xE9e.",start:"D\xE9buter la section 1"},{id:"connais",t:"Je connais d\xE9j\xE0",d:"J'ai d\xE9j\xE0 utilis\xE9 un pont roulant.",path:"Chaque section commence par son quiz. Si vous r\xE9ussissez le quiz (80 %), la section est termin\xE9e. Sinon, lisez la section, puis refaites le quiz.",start:"D\xE9buter le quiz S\xE9curit\xE9"},{id:"experimente",t:"Je suis exp\xE9riment\xE9",d:"J'utilise un pont roulant depuis plusieurs ann\xE9es.",path:"Faites d'abord le test de positionnement sur toute la mati\xE8re (15 questions). Si vous le r\xE9ussissez (80 %), toutes les sections et la conduite s'ouvrent.",start:"D\xE9buter le test de positionnement"},{id:"enseignant",t:"Je suis enseignant",d:"J'anime la formation en classe.",path:"Toutes les sections sont ouvertes. Les outils de l'animateur sont dans le menu \u2699.",start:"D\xE9buter la section 1"}],Dc=i=>zc.find(e=>e.id===i)||null;var Ai=i=>bn.find(e=>e.tab===i),Mr="Bienvenue dans la formation sur l'utilisation s\xE9curitaire du pont roulant. Une charge suspendue est une \xE9nergie en attente : si elle tombe ou si elle balance, elle blesse. La formation pr\xE9sente les r\xE8gles de s\xE9curit\xE9, les pi\xE8ces du pont roulant, des situations r\xE9elles reconstitu\xE9es et une r\xE9vision. Ensuite, le simulateur permet de pratiquer sans danger.",sn=[{t:"Cadre l\xE9gal (Qu\xE9bec)",w:"Loi",d:"Si vous n'\xEAtes pas form\xE9, vous ne voyez pas les **dangers**. C'est pourquoi la loi vous oblige \xE0 suivre une **formation** avant d'utiliser un pont roulant.",p:["Un instructeur doit vous donner une formation **th\xE9orique et pratique** (RSST, art. 254.1).","Vous apprenez \xE0 **v\xE9rifier le pont** et les \xE9lingues, et \xE0 suivre les **r\xE8gles de s\xE9curit\xE9**.","La norme **CSA B167** donne les r\xE8gles pour construire, v\xE9rifier, r\xE9parer et utiliser un pont roulant (CSA B167, \xE9dition en vigueur).","Votre employeur a aussi ses **propres r\xE8gles** : o\xF9 lever, qui fait les signaux, quelles \xE9lingues utiliser. Suivez-les."],img:"Trois exigences : \xEAtre form\xE9, v\xE9rifier le pont \xE0 chaque quart, suivre la norme CSA B167."},{t:"Charge nominale",w:"Capacit\xE9",d:"Une charge trop lourde peut **casser le c\xE2ble** ou une \xE9lingue. La charge tombe d'un coup.",p:["La **charge nominale** est le poids maximal que le pont peut lever. Elle est \xE9crite sur la **plaque** du pont. Ne la d\xE9passez jamais.","Additionnez le poids de la charge **et** le poids des \xE9lingues, des manilles et du palonnier.","Chaque \xE9lingue a une **\xE9tiquette** avec son poids maximal. Pas d'\xE9tiquette ou \xE9tiquette illisible : n'utilisez pas l'\xE9lingue.","Vous ne connaissez pas le poids ? **Ne levez pas.** Cherchez le poids sur le bon de livraison ou sur la pi\xE8ce.","Certains ponts ont un **limiteur de charge**. Il prot\xE8ge le pont, mais il ne sert pas \xE0 peser la charge."],img:"Pont de 5 t : 4,2 t + 0,1 t d'accessoires, c'est permis. 6 t, c'est trop lourd."},{t:"\xC9lingage et angle des \xE9lingues",w:"\xC9lingage",d:"Plus les \xE9lingues sont **\xE0 plat**, plus elles forcent. \xC0 30\xB0, chaque \xE9lingue porte **tout le poids** de la charge.",p:["Gardez les \xE9lingues **bien droites** : au moins **60\xB0** avec le dessus de la charge. Sous **30\xB0**, ne levez pas.","\xC0 60\xB0, chaque \xE9lingue force un peu plus (\xD7 **1,15**). \xC0 45\xB0, \xD7 **1,41**. \xC0 30\xB0, \xD7 **2**.","Le **type d'\xE9lingage** change la charge nominale de l'\xE9lingue : **vertical**, **n\u0153ud coulant** ou **panier**. En n\u0153ud coulant, elle est plus basse. Lisez l'\xE9tiquette.","Mettez des **protections** sur les coins coupants de la charge.","Ne faites **jamais de n\u0153ud** dans une \xE9lingue. Ne la r\xE9parez pas vous-m\xEAme."],img:"M\xEAme charge, 2 \xE9lingues. Plus les \xE9lingues sont \xE0 plat, plus elles forcent."},{t:"Centre de gravit\xE9 et crochet",w:"\xC9quilibre",d:"Si le crochet n'est pas **juste au-dessus du centre** de la charge, la charge **penche** quand elle quitte le sol. Elle peut glisser des \xE9lingues.",p:["Placez le **crochet juste au-dessus du centre** de la charge.","Montez la charge de **10 cm** seulement, puis arr\xEAtez. V\xE9rifiez qu'elle reste droite et que les \xE9lingues tiennent.","Ne tirez **jamais** une charge de c\xF4t\xE9. Ne la tra\xEEnez pas sur le plancher.","Accrochez l'\xE9lingue **au fond du crochet**, pas sur la pointe. Le **linguet** (la petite barri\xE8re) doit \xEAtre ferm\xE9."],img:"Crochet au-dessus du centre (point jaune) : la charge reste droite. Crochet \xE0 c\xF4t\xE9 : la charge penche."},{t:"Balancement de la charge",w:"Balancement",d:"Si vous partez ou arr\xEAtez **trop vite**, la charge **se balance**. Elle peut frapper une personne ou un objet.",p:["Partez et arr\xEAtez **doucement**. Allez **lentement** pr\xE8s des obstacles et pour d\xE9poser la charge.","Pour arr\xEAter le balancement, faites un **petit mouvement** dans le **m\xEAme sens** que la charge.","Pour une charge longue, l'\xE9lingueur la guide avec un **c\xE2ble guide**, de loin. Ne guidez jamais une charge avec vos mains.","Attendez que le pont soit **arr\xEAt\xE9** avant de changer de direction.","Avec la bo\xEEte de commande, **marchez \xE0 c\xF4t\xE9** de la charge, **jamais dessous ni \xE0 reculons**. Gardez une voie libre pour vous retirer."],img:"Le chariot part d'un coup : la charge reste en arri\xE8re, puis elle se balance."},{t:"Zone de levage et personnes",w:"Personnes",d:"Une charge suspendue peut **tomber** \xE0 tout moment. Si quelqu'un est dessous, il peut **mourir**.",p:["Ne passez **jamais une charge au-dessus d'une personne**. Faites le tour.","Mettez des **c\xF4nes ou un ruban** autour de la zone. Personne ne passe sous la charge.","**Klaxonnez** avant de d\xE9placer le pont pr\xE8s des travailleurs.","Transportez la charge **le plus bas possible**, juste assez haut pour passer au-dessus des obstacles.","Ne laissez **jamais** une charge suspendue sans surveillance.","**Ne montez jamais** sur la charge ou sur le crochet. Le pont roulant ne l\xE8ve **pas de personnes**."],img:"La charge (pointill\xE9) fait le tour du poste de travail. Personne n'est sous la charge."},{t:"Communication et signaux",w:"Signaux",d:"Si vous comprenez mal un signal, vous faites le **mauvais mouvement**. La charge peut frapper l'\xE9lingueur.",p:["Si vous ne voyez pas bien la charge, un **signaleur** vous guide. Le signaleur est la personne d\xE9sign\xE9e pour donner les signaux.","Utilisez les **signaux \xE0 bras officiels**. Seul le signaleur donne les signaux de mouvement.","**Tout le monde** peut donner le signal d'**arr\xEAt d'urgence**. Arr\xEAtez tout de suite.","Un signal n'est **pas clair** ? Arr\xEAtez et demandez de le refaire."],img:"Les signaux \xE0 bras : monter, descendre, d\xE9placer le pont, d\xE9placer le chariot, arr\xEAt, arr\xEAt d'urgence."},{t:"Inspection et fin de course",w:"Inspection",d:"Un c\xE2ble us\xE9, un crochet ouvert ou un frein faible **cassent sans avertir**.",p:["**V\xE9rifiez** le pont et les \xE9lingues **au d\xE9but de chaque quart**.","Essayez \xE0 vide et lentement : l'**arr\xEAt d'urgence**, le **frein**, le **klaxon** et la **fin de course haute**.","La **fin de course haute** arr\xEAte le crochet avant qu'il frappe le haut du pont. C'est une s\xE9curit\xE9 : ne vous en servez pas pour arr\xEAter.","Un probl\xE8me ? **N'utilisez pas** le pont. Mettez une \xE9tiquette et avertissez votre superviseur.","Une personne qualifi\xE9e fait aussi l'**inspection p\xE9riodique** du pont. Elle note les r\xE9sultats dans le **registre** (CSA B167)."],img:"\xC0 v\xE9rifier : c\xE2ble, crochet et linguet, \xE9lingues, bo\xEEte de commande, arr\xEAt d'urgence, fin de course."},{t:"\xC9nergie et cadenassage",w:"\xC9nergie",d:"Pendant un entretien ou une r\xE9paration, si le pont **d\xE9marre**, il peut \xE9craser le travailleur. Les **barres collectrices** du pont sont sous tension.",p:["Avant un **entretien**, une **r\xE9paration** ou un **d\xE9blocage**, il faut **cadenasser** le pont (RSST, art. 188.1 \xE0 188.13).","Coupez le courant avec le **sectionneur principal** et mettez votre **cadenas personnel**.","Ne montez jamais sur le pont sans permission. Restez **loin des barres collectrices**.","**Panne de courant** avec une charge en l'air ? Rel\xE2chez tous les boutons. Faites d\xE9gager la zone sous la charge. Restez pr\xE8s de la charge.","\xC0 la fin du quart, **d\xE9posez la charge**, montez le crochet plus haut que les t\xEAtes et coupez le courant."],img:"Sectionneur principal coup\xE9 et cadenass\xE9 : le pont ne peut pas d\xE9marrer pendant l'entretien."}],Vs=[{id:"monter",t:"Monter",d:"L'avant-bras est vertical, l'index pointe vers le haut. La main fait de petits cercles."},{id:"descendre",t:"Descendre",d:"Le bras est tendu vers le bas, l'index pointe vers le sol. La main fait de petits cercles."},{id:"pont",t:"D\xE9placer le pont",d:"Le bras est tendu vers l'avant, la main ouverte et un peu lev\xE9e. La main pousse dans le sens du d\xE9placement."},{id:"chariot",t:"D\xE9placer le chariot",d:"La paume est vers le haut, les doigts sont ferm\xE9s. Le pouce indique le sens du d\xE9placement."},{id:"arret",t:"Arr\xEAt",d:"Le bras est tendu, la paume vers le bas. Le bras bouge de gauche \xE0 droite."},{id:"urgence",t:"Arr\xEAt d'urgence",d:"Les 2 bras sont tendus, les paumes vers le bas. Les bras bougent vite de gauche \xE0 droite."},{id:"lentement",t:"Lentement",d:"Une main donne le signal du mouvement. L'autre main reste immobile devant la premi\xE8re."}],$s=["Vue d'ensemble","Structure","Chariot et palan","Commandes et s\xE9curit\xE9","Accessoires de levage"],Ke=[{id:"pont",g:0,s:!0,n:"Pont roulant (vue d'ensemble)",d:"Le pont roulant l\xE8ve et d\xE9place des charges dans un b\xE2timent. Il se d\xE9place sur 2 rails fix\xE9s en hauteur. Il fait 3 mouvements : le pont, le chariot et le levage.",r:"Le pont roulant couvre toute la zone de travail : la charge peut passer au-dessus de n'importe quel poste. Planifiez le trajet avant de lever."},{id:"chemin",g:0,s:!1,n:"Chemin de roulement",d:"Les 2 poutres fix\xE9es aux colonnes du b\xE2timent portent les rails. Le pont roule sur ces rails, sur toute la longueur de la trav\xE9e.",r:"Ne rangez rien sur le chemin de roulement. Un objet peut tomber quand le pont passe."},{id:"poutre",g:1,s:!0,n:"Poutres principales",d:"Les 2 poutres principales traversent la trav\xE9e. Elles portent le chariot et la charge. La plaque, sur une poutre, indique la charge nominale.",r:"Ne d\xE9passez jamais la charge nominale du pont. Une surcharge peut d\xE9former la structure."},{id:"sommier",g:1,s:!0,n:"Sommiers",d:"Les sommiers sont aux 2 extr\xE9mit\xE9s des poutres principales. Ils portent les galets qui roulent sur les rails.",r:"Un bruit anormal ou un pont qui se met en travers indique un probl\xE8me de galet. Arr\xEAtez et avisez."},{id:"galets",g:1,s:!1,n:"Galets de roulement",d:"Les galets roulent sur les rails du chemin de roulement. Un moteur et un frein entra\xEEnent le pont.",r:"Le pont prend une distance pour s'arr\xEAter. Anticipez l'arr\xEAt, surtout avec une charge lourde."},{id:"butoirs",g:1,s:!0,n:"Butoirs et arr\xEAts de fin de voie",d:"Les butoirs amortissent le choc en fin de course. Les arr\xEAts emp\xEAchent le pont et le chariot de sortir des rails.",r:"Ne frappez pas les butoirs volontairement. Ralentissez en vitesse lente pr\xE8s des extr\xE9mit\xE9s."},{id:"marques",g:1,s:!0,n:"Marques de direction",d:"Les lettres N, S, E et O sur le pont et au sol indiquent le sens des mouvements. Elles correspondent aux boutons de la bo\xEEte de commande.",r:"Avant de bouger, v\xE9rifiez la marque de direction. Un bouton mal choisi envoie la charge dans le mauvais sens."},{id:"chariot",g:2,s:!0,n:"Chariot",d:"Le chariot porte le palan. Il roule sur les poutres principales, d'un c\xF4t\xE9 \xE0 l'autre de la trav\xE9e.",r:"Le mouvement du chariot fait balancer la charge comme le mouvement du pont. D\xE9marrez doucement."},{id:"palan",g:2,s:!0,n:"Palan",d:"Le palan monte et descend la charge. Il comprend le moteur de levage, le r\xE9ducteur, le tambour et le frein.",r:"Faites une lev\xE9e d'essai \xE0 10 cm : le frein du palan doit retenir la charge sans glisser."},{id:"tambour",g:2,s:!0,n:"Tambour",d:"Le tambour enroule le c\xE2ble de levage dans des rainures. Il tourne dans un sens pour monter, dans l'autre pour descendre.",r:"Gardez au moins 2 tours de c\xE2ble sur le tambour quand le crochet est au plus bas."},{id:"cable",g:2,s:!0,n:"C\xE2ble de levage",d:"Le c\xE2ble d'acier relie le tambour au bloc-crochet. Il passe dans les poulies plusieurs fois : c'est le mouflage.",r:"Si le c\xE2ble a des fils cass\xE9s, un \xE9crasement, une boucle ou de la rouille, n'utilisez pas le pont."},{id:"bloc",g:2,s:!0,n:"Bloc-crochet",d:"Le bloc-crochet porte les poulies et le crochet. Son poids garde le c\xE2ble tendu \xE0 vide.",r:"Ne laissez pas le bloc-crochet frapper une personne. \xC0 vide, il balance aussi."},{id:"crochet",g:2,s:!0,n:"Crochet",d:"Le crochet re\xE7oit les \xE9lingues. Il pivote pour orienter la charge.",r:"Un crochet ouvert ou tordu est retir\xE9 du service. Placez la charge au fond du crochet, jamais sur la pointe."},{id:"linguet",g:2,s:!0,n:"Linguet de s\xE9curit\xE9",d:"Le linguet ferme l'ouverture du crochet. Il emp\xEAche les \xE9lingues de sortir du crochet.",r:"Si le linguet est absent, bloqu\xE9 ouvert ou cass\xE9, n'utilisez pas le crochet."},{id:"fdc",g:2,s:!0,n:"Fin de course haute",d:"L'interrupteur de fin de course arr\xEAte la mont\xE9e avant que le bloc-crochet touche le tambour.",r:"Faites l'essai au d\xE9but du quart, \xE0 vide et lentement. Ne l'utilisez jamais comme arr\xEAt normal."},{id:"boite",g:3,s:!0,n:"Bo\xEEte de commande",d:"La bo\xEEte de commande suspendue porte les boutons des mouvements, le klaxon et l'arr\xEAt d'urgence. Un premier cran donne la vitesse lente, un deuxi\xE8me la vitesse rapide.",r:"Si vous rel\xE2chez un bouton, le mouvement s'arr\xEAte. Ne bloquez jamais un bouton."},{id:"urgence",g:3,s:!0,n:"Bouton d'arr\xEAt d'urgence",d:"Le bouton rouge en forme de champignon coupe tous les mouvements. Tournez-le pour le r\xE9armer.",r:"Faites l'essai au d\xE9but du quart. En cas de doute, appuyez."},{id:"sectionneur",g:3,s:!0,n:"Sectionneur principal",d:"Le sectionneur, au mur, coupe l'alimentation \xE9lectrique du pont roulant.",r:"Pour l'entretien, ouvrez-le et cadenassez-le. Chaque travailleur pose son propre cadenas."},{id:"plaque",g:3,s:!0,n:"Plaque de charge nominale",d:"La plaque indique la charge maximale que le pont peut lever. Elle est lisible du sol.",r:"Le poids de la charge et des accessoires ne d\xE9passe jamais cette valeur."},{id:"klaxon",g:3,s:!1,n:"Klaxon",d:"Le klaxon avertit les personnes avant et pendant un mouvement.",r:"Klaxonnez avant de d\xE9placer le pont pr\xE8s des travailleurs."},{id:"gyrophare",g:3,s:!1,n:"Gyrophare et point lumineux",d:"Le gyrophare tourne pendant les mouvements. Le point lumineux au sol montre o\xF9 se trouve la charge.",r:"Le point lumineux n'enl\xE8ve pas l'obligation de regarder la charge pendant tout le trajet."},{id:"feston",g:3,s:!1,n:"Feston",d:"Les c\xE2bles \xE9lectriques souples suspendus \xE0 des chariots alimentent le palan et la bo\xEEte de commande.",r:"Ne tirez pas sur le c\xE2ble de la bo\xEEte de commande. Tenez la bo\xEEte, pas son c\xE2ble."},{id:"collecteur",g:3,s:!1,n:"Barres collectrices",d:"Les barres le long du chemin de roulement am\xE8nent le courant au pont.",r:"Les barres sont sous tension. Ne vous en approchez pas sans cadenassage."},{id:"elingue",g:4,s:!0,n:"\xC9lingue en sangle",d:"La sangle en polyester entoure la charge. Elle ne raye pas les surfaces. Une \xE9tiquette indique sa charge nominale.",r:"Si la sangle a une coupure, une br\xFBlure ou une \xE9tiquette illisible, retirez-la du service."},{id:"chaine",g:4,s:!1,n:"\xC9lingue en cha\xEEne",d:"L'\xE9lingue en cha\xEEne d'alliage r\xE9siste aux ar\xEAtes et \xE0 la chaleur. Une plaque indique sa charge nominale.",r:"Si un maillon est allong\xE9, tordu ou us\xE9, retirez l'\xE9lingue du service."},{id:"manille",g:4,s:!1,n:"Manille",d:"La manille relie une \xE9lingue \xE0 un point de levage. Son axe se visse.",r:"Vissez l'axe \xE0 fond. Ne remplacez jamais l'axe par un boulon."},{id:"palonnier",g:4,s:!1,n:"Palonnier",d:"Le palonnier est une poutre de levage. Il r\xE9partit la charge et garde les \xE9lingues presque verticales.",r:"Le palonnier a sa propre plaque de charge nominale. Son poids compte dans le poids \xE0 lever."},{id:"guide",g:4,s:!0,n:"C\xE2ble guide",d:"Le c\xE2ble guide est attach\xE9 \xE0 la charge. L'\xE9lingueur le tient pour contr\xF4ler la rotation et le balancement.",r:"Tenez-vous loin de la charge. Ne guidez jamais une charge avec les mains."}],Ya=[{s:"theory",q:"Un nouvel employ\xE9 conna\xEEt les boutons de la bo\xEEte de commande. Peut-il utiliser le pont roulant ?",a:["Non, pas avant une formation th\xE9orique et pratique","Oui, s'il lit d'abord la plaque de charge nominale du pont","Oui, si un coll\xE8gue exp\xE9riment\xE9 le regarde faire","Non, seul le superviseur peut utiliser le pont"],c:0,e:"Conna\xEEtre les boutons ne suffit pas : il faut aussi savoir v\xE9rifier le pont, \xE9linguer et lire les signaux. Un instructeur donne une formation th\xE9orique et pratique (RSST, art. 254.1)."},{s:"theory",q:"Le pont a une charge nominale de 5 t. La charge p\xE8se 4,9 t et le palonnier 0,3 t. Que faites-vous ?",a:["Je ne l\xE8ve pas : le total est de 5,2 t","Je l\xE8ve : la charge seule p\xE8se moins de 5 t","Je l\xE8ve en vitesse lente pour r\xE9duire l'effort","Je l\xE8ve : le limiteur bloquera une surcharge"],c:0,e:"Le poids des accessoires compte : 4,9 t + 0,3 t = 5,2 t. La vitesse lente ne r\xE9duit pas le poids. Le limiteur prot\xE8ge le pont, mais il ne sert pas \xE0 peser."},{s:"theory",q:"Le pont a un limiteur de charge. Vous ne connaissez pas le poids de la caisse. Que faites-vous ?",a:["Je trouve le poids de la caisse avant de lever","Je l\xE8ve : le limiteur bloque si c'est trop lourd","Je l\xE8ve de 10 cm pour voir si le limiteur bloque","Je l\xE8ve en vitesse lente pour m\xE9nager le pont"],c:0,e:"Le limiteur ne sert pas \xE0 peser. Une \xE9lingue peut casser avant que le limiteur bloque la lev\xE9e. Cherchez le poids sur le bon de livraison ou sur la pi\xE8ce."},{s:"theory",q:"Les 2 \xE9lingues font un angle de 30\xB0 avec l'horizontale. Que faites-vous ?",a:["Je prends des \xE9lingues plus longues","Je l\xE8ve : \xE0 30\xB0, chaque \xE9lingue porte la moiti\xE9","Je l\xE8ve lentement pour r\xE9duire la force des \xE9lingues","Je prot\xE8ge les coins de la charge, puis je l\xE8ve"],c:0,e:"\xC0 30\xB0, la force dans chaque \xE9lingue double : chaque \xE9lingue porte tout le poids de la charge. La vitesse ne change pas cette force. Visez 60\xB0 ou plus ; sous 30\xB0, ne levez pas."},{s:"theory",q:"La charge p\xE8se 2 000 kg. Les 2 \xE9lingues font un angle de 30\xB0 avec l'horizontale. Quelle force porte chaque \xE9lingue ?",a:["2 000 kg","1 000 kg","1 150 kg","4 000 kg"],c:0,e:"Chaque \xE9lingue porte la moiti\xE9 du poids (1 000 kg), multipli\xE9e par le facteur d'angle. \xC0 30\xB0, le facteur est 2 : 1 000 kg \xD7 2 = 2 000 kg."},{s:"theory",q:"Une \xE9lingue a une charge nominale de 2 000 kg en levage vertical. Vous l'utilisez en n\u0153ud coulant. Que faites-vous ?",a:["Je lis l'\xE9tiquette : en n\u0153ud coulant, la valeur est plus basse","Je compte 2 000 kg : le type d'\xE9lingage ne change pas la valeur","Je compte 4 000 kg : le n\u0153ud coulant serre mieux la charge","Je compte 2 000 kg si l'angle reste de 60\xB0 ou plus"],c:0,e:"En n\u0153ud coulant, l'\xE9lingue se plie autour de la charge : sa charge nominale baisse. L'\xE9tiquette donne la valeur pour chaque type d'\xE9lingage : vertical, n\u0153ud coulant et panier."},{s:"theory",q:"Pourquoi arr\xEAter la charge \xE0 10 cm du sol apr\xE8s le d\xE9collage ?",a:["Pour v\xE9rifier l'\xE9quilibre, les \xE9lingues et le frein","Pour laisser le limiteur peser la charge","Pour laisser le c\xE2ble se placer dans les rainures du tambour","Pour v\xE9rifier que la vitesse lente fonctionne"],c:0,e:"\xC0 10 cm, un probl\xE8me d'\xE9quilibre, d'\xE9lingage ou de frein est visible sans danger : la charge ne tombe pas de haut. Si la charge penche, d\xE9posez-la et corrigez l'\xE9lingage."},{s:"theory",q:"Le crochet est \xE0 1 m du centre de la caisse. Que faites-vous avant de lever ?",a:["Je centre le crochet avec le pont ou le chariot","Je l\xE8ve lentement : la caisse va se centrer seule sous le crochet","Je demande \xE0 l'\xE9lingueur de retenir la caisse","Je raccourcis une \xE9lingue pour compenser l'\xE9cart"],c:0,e:"Une lev\xE9e en biais fait balancer la charge au d\xE9collage. La charge peut frapper l'\xE9lingueur, et le c\xE2ble peut sortir des rainures du tambour."},{s:"theory",q:"Apr\xE8s un arr\xEAt, la charge se balance vers le nord. Comment arr\xEAter le balancement ?",a:["Un petit mouvement vers le nord","Un mouvement rapide vers le sud, contre la charge","L'\xE9lingueur retient la charge avec les mains","Je descends la charge au sol en vitesse rapide"],c:0,e:"Un petit mouvement dans le sens du balancement replace le crochet au-dessus de la charge. Un mouvement rapide en sens contraire augmente le balancement."},{s:"theory",q:"Un travailleur est \xE0 son poste, sur le trajet de la charge. Que faites-vous ?",a:["Je klaxonne, puis je contourne ou j'attends qu'il parte","Je monte la charge plus haut que sa t\xEAte et je passe au-dessus","Je klaxonne et je passe vite au-dessus de son poste","Je passe en vitesse lente au-dessus de son poste"],c:0,e:"Une charge suspendue peut tomber \xE0 tout moment. Ne passez jamais au-dessus d'une personne : m\xEAme haut, m\xEAme lentement, m\xEAme apr\xE8s le klaxon."},{s:"theory",q:"\xC0 quelle hauteur transportez-vous la charge ?",a:["Le plus bas possible, juste au-dessus des obstacles","Le plus haut possible, au-dessus des t\xEAtes","\xC0 la hauteur des yeux, pour bien la voir","Au ras du sol, pour pouvoir la poser vite en cas de besoin"],c:0,e:"Une charge basse tombe de moins haut et balance moins. Elle doit quand m\xEAme passer au-dessus des obstacles sans les toucher."},{s:"theory",q:"Un coll\xE8gue veut monter sur le crochet pour atteindre une lumi\xE8re au plafond. Que faites-vous ?",a:["Je refuse : le pont roulant ne l\xE8ve pas de personnes","J'accepte s'il porte un harnais attach\xE9 au bloc-crochet","J'accepte si je monte le crochet en vitesse lente","J'accepte s'il se tient \xE0 la charge, pas au crochet"],c:0,e:"Le pont roulant l\xE8ve des charges, jamais des personnes. Un mouvement impr\xE9vu ou une chute peut tuer. Pour le travail en hauteur, utilisez un \xE9quipement fait pour lever des personnes."},{s:"theory",q:"Vous d\xE9placez une charge avec la bo\xEEte de commande. O\xF9 marchez-vous ?",a:["\xC0 c\xF4t\xE9 de la charge, face au trajet","Devant la charge, \xE0 reculons, pour la voir","Sous la charge, pour la garder droite","Derri\xE8re la charge, pr\xE8s de l'\xE9lingue"],c:0,e:"\xC0 c\xF4t\xE9 de la charge, vous voyez la charge et le trajet. \xC0 reculons, vous pouvez tr\xE9bucher. Sous la charge, vous \xEAtes dans la zone de chute."},{s:"theory",q:"Un travailleur qui n'est pas le signaleur fait le signal d'arr\xEAt d'urgence. Que faites-vous ?",a:["J'arr\xEAte tout de suite","Je continue : seul le signaleur donne les signaux","Je demande au signaleur de confirmer","Je termine le mouvement, puis j'arr\xEAte"],c:0,e:"Toute personne peut donner le signal d'arr\xEAt d'urgence. Ob\xE9issez tout de suite : la personne voit peut-\xEAtre un danger que vous ne voyez pas."},{s:"theory",q:"Le signaleur fait un signal que vous ne comprenez pas. Que faites-vous ?",a:["J'arr\xEAte et je demande de refaire le signal","Je fais le mouvement le plus probable, lentement","Je continue le mouvement en cours","Je klaxonne et je continue le mouvement"],c:0,e:"Un mauvais mouvement peut frapper l'\xE9lingueur. Un signal pas clair veut dire : arr\xEAtez."},{s:"theory",q:"\xC0 quoi sert la fin de course haute ?",a:["\xC0 couper la mont\xE9e si le bloc-crochet s'approche du tambour","\xC0 arr\xEAter la mont\xE9e \xE0 la bonne hauteur pendant chaque levage","\xC0 r\xE9duire la vitesse de mont\xE9e pr\xE8s du plafond","\xC0 bloquer la mont\xE9e si la charge est trop lourde"],c:0,e:"La fin de course haute est une s\xE9curit\xE9, pas une commande. Faites-en l'essai au d\xE9but du quart, \xE0 vide et lentement. Ensuite, arr\xEAtez toujours la mont\xE9e vous-m\xEAme."},{s:"theory",q:"Pendant l'inspection, vous trouvez des fils cass\xE9s sur le c\xE2ble de levage. Que faites-vous ?",a:["Je l'\xE9tiquette hors service et j'avise","J'utilise le pont seulement pour des charges l\xE9g\xE8res","Je coupe les fils qui d\xE9passent et je continue","Je note le d\xE9faut et je fais la lev\xE9e pr\xE9vue"],c:0,e:"Un c\xE2ble endommag\xE9 peut casser sans avertir, m\xEAme avec une charge l\xE9g\xE8re. Le pont reste hors service jusqu'\xE0 la r\xE9paration."},{s:"theory",q:"Une pi\xE8ce est coinc\xE9e dans le chariot. Le m\xE9canicien doit monter pour la d\xE9bloquer. Que faut-il faire avant ?",a:["Ouvrir le sectionneur principal et le cadenasser","Appuyer sur l'arr\xEAt d'urgence de la bo\xEEte de commande","Monter le crochet au plus haut, hors du passage","Dire \xE0 l'op\xE9rateur de ne pas toucher aux boutons"],c:0,e:"Un d\xE9blocage demande un cadenassage, comme un entretien ou une r\xE9paration. Un arr\xEAt d'urgence se r\xE9arme, et un avertissement s'oublie : seul le cadenas emp\xEAche un d\xE9marrage impr\xE9vu (RSST, art. 188.1 \xE0 188.13)."},{s:"theory",q:"Le courant coupe pendant que la charge est en l'air. Que faites-vous ?",a:["Je rel\xE2che les boutons et je reste l\xE0","Je pars chercher le m\xE9canicien, puis je reviens pr\xE8s de la charge","J'appuie plusieurs fois sur Monter pour relancer","Je demande \xE0 l'\xE9lingueur de soutenir la charge"],c:0,e:"Rel\xE2chez les boutons : au retour du courant, le pont ne repartira pas seul. Restez pr\xE8s de la charge et faites d\xE9gager la zone en dessous jusqu'\xE0 la d\xE9pose."},{s:"theory",q:"La charge est en l'air et vous devez quitter le poste. Que faites-vous ?",a:["Je d\xE9pose la charge avant de partir","Je monte la charge au-dessus des t\xEAtes et je pars","Je coupe le courant au sectionneur et je pars","J'appuie sur l'arr\xEAt d'urgence et je pars"],c:0,e:"Une charge suspendue peut tomber ou \xEAtre heurt\xE9e. Ne la laissez jamais sans surveillance : d\xE9posez-la avant de quitter le poste."},{s:"theory",q:"Une poutre de 6 m tourne pendant le transport. Comment l'\xE9lingueur la contr\xF4le-t-il ?",a:["Avec un c\xE2ble guide, loin de la charge","Avec les mains, du c\xF4t\xE9 oppos\xE9 \xE0 la colonne","Devant la poutre, pour la freiner","Avec une barre, en poussant le bout"],c:0,e:"Le c\xE2ble guide garde l'\xE9lingueur loin de la charge. Pr\xE8s de la charge, il peut \xEAtre coinc\xE9 entre la charge et un obstacle."},{s:"discover",q:"Quelle pi\xE8ce emp\xEAche les \xE9lingues de sortir du crochet ?",a:["Le linguet de s\xE9curit\xE9","Le bloc-crochet","La goupille de la manille","Le tambour"],c:0,e:"Le linguet ferme l'ouverture du crochet. S'il est cass\xE9, absent ou bloqu\xE9 ouvert, n'utilisez pas le crochet."},{s:"discover",q:"Sur la bo\xEEte de commande, quel bouton coupe tous les mouvements ?",a:["Le bouton d'arr\xEAt d'urgence","Le bouton Marche de la bo\xEEte","Le bouton Vitesse 2","Le bouton Descendre"],c:0,e:"Le bouton rouge en forme de champignon coupe tous les mouvements. Faites-en l'essai au d\xE9but du quart."},{s:"discover",q:"O\xF9 lisez-vous la charge maximale que le pont peut lever ?",a:["Sur la plaque de charge nominale","Sur l'\xE9tiquette de chaque \xE9lingue","Sur la bo\xEEte de commande","Sur le sectionneur principal"],c:0,e:"La plaque est sur une poutre, lisible du sol. L'\xE9tiquette de l'\xE9lingue donne seulement la charge nominale de l'\xE9lingue."},{s:"discover",q:"\xC0 quoi servent les marques N, S, E, O ?",a:["\xC0 relier chaque bouton au sens du mouvement","\xC0 indiquer le chemin vers les sorties de secours","\xC0 d\xE9limiter la zone de levage au sol","\xC0 indiquer o\xF9 ranger la bo\xEEte de commande"],c:0,e:"V\xE9rifiez la marque avant de bouger : un mauvais bouton envoie la charge dans le mauvais sens."},{s:"discover",q:"Crochet au plus bas, combien de tours de c\xE2ble restent sur le tambour ?",a:["Au moins 2 tours","Au moins un demi-tour","Aucun, si le c\xE2ble est neuf","Au moins 10 tours"],c:0,e:"Les tours qui restent sur le tambour soulagent la fixation du c\xE2ble. Sans eux, la fixation porte toute la charge et peut c\xE9der."},{s:"discover",q:"Quel accessoire garde l'\xE9lingueur loin de la charge ?",a:["Le c\xE2ble guide","Le palonnier","La manille","Le linguet de s\xE9curit\xE9"],c:0,e:"L'\xE9lingueur tient le c\xE2ble guide \xE0 distance. Il contr\xF4le la rotation de la charge sans se placer pr\xE8s d'elle."},{s:"discover",q:"Quelle pi\xE8ce coupe l'alimentation du pont pour l'entretien ?",a:["Le sectionneur principal","Le bouton d'arr\xEAt d'urgence","La fin de course haute","Le bouton Marche"],c:0,e:"Le sectionneur se cadenasse. L'arr\xEAt d'urgence ne remplace pas le cadenassage : une autre personne peut le r\xE9armer."},{s:"discover",q:"\xC0 quoi sert un palonnier ?",a:["\xC0 garder les \xE9lingues presque verticales","\xC0 augmenter la charge nominale du pont roulant","\xC0 remplacer les \xE9lingues us\xE9es","\xC0 amortir le balancement de la charge"],c:0,e:"Le palonnier r\xE9partit la charge et r\xE9duit l'angle des \xE9lingues. Il a sa propre plaque de charge nominale, et son poids compte dans le poids \xE0 lever."}],kc="Toutes les vignettes de la section sont vues. Faites le quiz de la section pour v\xE9rifier ce que vous avez retenu.",Za=[{r:"Inspectez le pont et les accessoires avant chaque quart",art:{th:"Inspection et fin de course"}},{r:"Respectez la charge nominale, accessoires compris",art:{th:"Charge nominale"}},{r:"Gardez un angle des \xE9lingues de 60\xB0 ou plus",art:{th:"\xC9lingage et angle des \xE9lingues"}},{r:"Centrez le crochet sur la charge et faites une lev\xE9e d'essai \xE0 10 cm",art:{th:"Centre de gravit\xE9 et crochet"}},{r:"Ne passez jamais une charge au-dessus d'une personne",art:{gold:4}},{r:"Ne montez jamais sur la charge ou sur le crochet",art:{gold:5}},{r:"D\xE9marrez et arr\xEAtez doucement",art:{th:"Balancement de la charge"}},{r:"Klaxonnez avant de d\xE9placer le pont",art:{gold:7}},{r:"Arr\xEAtez si le signal n'est pas clair",art:{th:"Communication et signaux"}},{r:"Ne laissez jamais une charge suspendue sans surveillance",art:{gold:9}}].map((i,e)=>({...i,v:`R\xE8gle ${e+1}. ${i.r}.`})),$u=[{s:"Je reconnais les situations \xE0 risque et les r\xE8gles de pr\xE9vention.",tab:"theory"},{s:"Je nomme les pi\xE8ces essentielles du pont roulant et leur fonction.",tab:"discover"},{s:"Je calcule l'effet de l'angle des \xE9lingues sur la force.",tab:"theory"},{s:"Je connais les signaux \xE0 bras normalis\xE9s.",tab:"theory"},{s:"Je sais quel geste pr\xE9vient chaque situation de la section Pr\xE9vention.",tab:"demo"},{s:"Je fais l'inspection avant utilisation sans oublier de point.",tab:"ex"}],Gu=[{t:"Pratique au simulateur",d:"Les exercices not\xE9s de la section Conduite."},{t:"Pratique supervis\xE9e",d:"Sur un vrai pont roulant, avec votre instructeur, d'abord \xE0 vide."},{t:"\xC9valuation",d:"L'instructeur \xE9value l'inspection, l'\xE9lingage et les man\u0153uvres."},{t:"Autorisation de l'employeur",d:"L'employeur autorise l'op\xE9rateur pour les ponts de son milieu."},{t:"Mise \xE0 jour",d:"Formation de rappel selon la politique de l'employeur et les changements d'\xE9quipement."}],Ri=[{k:"zone",t:"Zone de travail",ok:"Zone d\xE9gag\xE9e, aucun obstacle sur le trajet du pont.",bad:"Une \xE9chelle est appuy\xE9e contre le chemin de roulement."},{k:"plaque",t:"Plaque de charge nominale",ok:"Plaque lisible du sol : 5 t.",bad:"Plaque absente : charge nominale inconnue."},{k:"boite",t:"Bo\xEEte de commande",ok:"Bo\xEEtier intact, boutons identifi\xE9s et lisibles.",bad:"Un bouton reste enfonc\xE9 quand on le rel\xE2che."},{k:"urgence",t:"Arr\xEAt d'urgence",ok:"L'arr\xEAt d'urgence coupe tous les mouvements.",bad:"Le pont continue de bouger apr\xE8s l'arr\xEAt d'urgence."},{k:"klaxon",t:"Klaxon",ok:"Le klaxon fonctionne.",bad:"Le klaxon ne fonctionne pas."},{k:"cable",t:"C\xE2ble de levage",ok:"C\xE2ble propre, bien enroul\xE9, aucun fil cass\xE9.",bad:"Plusieurs fils cass\xE9s et un \xE9crasement sur le c\xE2ble."},{k:"crochet",t:"Crochet",ok:"Crochet sans fissure, ouverture normale, il pivote librement.",bad:"Le crochet est ouvert : son ouverture est d\xE9form\xE9e."},{k:"linguet",t:"Linguet de s\xE9curit\xE9",ok:"Le linguet se ferme seul sur le crochet.",bad:"Le linguet est cass\xE9 et reste ouvert."},{k:"fdc",t:"Fin de course haute",ok:"\xC0 vide et lentement, la mont\xE9e s'arr\xEAte avant le tambour.",bad:"La mont\xE9e ne s'arr\xEAte pas : le bloc-crochet s'approche du tambour."},{k:"frein",t:"Frein du palan",ok:"Le crochet reste immobile quand on rel\xE2che le bouton.",bad:"Le crochet descend un peu apr\xE8s le rel\xE2chement du bouton."},{k:"marques",t:"Marques de direction",ok:"Les mouvements correspondent aux lettres N, S, E, O.",bad:"Le bouton Nord fait avancer le pont vers le sud."},{k:"elingue",t:"\xC9lingues",ok:"Sangles sans coupure, \xE9tiquettes lisibles.",bad:"Une sangle a une coupure et une \xE9tiquette illisible."}];var Uc=i=>Math.max(0,i.width)*Math.max(0,i.height);function qu(i,e){let t={left:i.left,top:i.top,width:i.width,height:i.height};for(let n of e){if(!n||n.width<2||n.height<2)continue;let s=t.left+t.width,r=t.top+t.height;if(n.right<=t.left||n.left>=s||n.bottom<=t.top||n.top>=r)continue;let a=[{left:t.left,top:t.top,width:n.left-t.left,height:t.height},{left:n.right,top:t.top,width:s-n.right,height:t.height},{left:t.left,top:t.top,width:t.width,height:n.top-t.top},{left:t.left,top:n.bottom,width:t.width,height:r-n.bottom}],o=a[0];for(let l of a)Uc(l)>Uc(o)&&(o=l);Uc(o)<1||(t=o)}return t}function Nc(i){let e=[];for(let t of i)for(let n of document.querySelectorAll(t)){if(!n.isConnected||n.hidden)continue;let s=getComputedStyle(n);if(s.display==="none"||s.visibility==="hidden"||+s.opacity==0)continue;let r=n.getBoundingClientRect();r.width>1&&r.height>1&&e.push(r)}return e}function Wu(i,e,t,n,s){let r=n.left+n.width/2,a=n.top+n.height/2,o=Math.max(r,e-r,1),l=Math.max(a,t-a,1);i.fov=2*vr.radToDeg(Math.atan(Math.tan(vr.degToRad(s)/2)*(2*l)/t)),i.aspect=o/l,i.setViewOffset(2*o,2*l,o-r,l-a,e,t),i.updateProjectionMatrix()}function Xu(i,e,t){i.clearViewOffset(),i.fov=e,i.aspect=t,i.updateProjectionMatrix()}function Ci(i,e){return new A(-Math.sin(i)*Math.cos(e),-Math.sin(e),-Math.cos(i)*Math.cos(e))}function Gs(i,e,t,n,s,r,a=.5){let o=Math.abs(t.y)>.98?new A(0,0,1):new A(0,1,0),l=new A().crossVectors(t,o).normalize(),c=new A().crossVectors(l,t).normalize(),h=new A,u=0,f=a*s/2,p=a*r/2;for(let g=0;g<8;g++){h.set(g&1?i.max.x:i.min.x,g&2?i.max.y:i.min.y,g&4?i.max.z:i.min.z).sub(e);let x=Math.abs(h.dot(l)),m=Math.abs(h.dot(c)),d=h.dot(t);u=Math.max(u,n*x/f-d,n*m/p-d,-d+.2)}return u}function Yu(i,e,t,n){let s=new Ds,r=0;for(let a of e){let o=a.clone().sub(i),l=o.length();s.set(i,o.normalize()),s.far=l+.01;let c=s.intersectObjects(n,!1)[0];(!c||t.has(c.object))&&r++}return e.length?r/e.length:1}var Q="#23272b",Ht="#4a4f55",In="#f5b800",Er="#d6d6d0",li="#fbfaf7",oi="#e2cfa8",Oc="#e4dfd5",ht="#c62828",Gt="#2e7d32",mn="#1f4e79",Bc="#e8c4a0",ju="#ff8a1f",pn=i=>Math.round(i*100)/100,Fc='stroke-dasharray="6 2 1 2"';function ce(i,e,t,{size:n=7.5,fill:s=Q,anchor:r="start",weight:a=600,upper:o=!0,cls:l="",ls:c=.04}={}){return`<text${l?` class="${l}"`:""} x="${i}" y="${e}" fill="${s}" font-size="${n}" font-weight="${a}" letter-spacing="${c}em" text-anchor="${r}">${o?t.toUpperCase():t}</text>`}function Tr(i,e,t,n,s=Q,r=4.5){let a=Math.hypot(t,n),o=t/a,l=n/a,c=i-o*r,h=e-l*r,u=-l*r*.36,f=o*r*.36;return`<path d="M${pn(i)} ${pn(e)} L${pn(c+u)} ${pn(h+f)} L${pn(c-u)} ${pn(h-f)} Z" fill="${s}"/>`}function fn(i,e,t,n,{c:s=mn,w:r=1.2,s:a=4.5,both:o=!1}={}){let l=Math.hypot(t-i,n-e),c=(t-i)/l,h=(n-e)/l,u=a*.8,f=o?i+c*u:i,p=o?e+h*u:e;return`<path d="M${pn(f)} ${pn(p)} L${pn(t-c*u)} ${pn(n-h*u)}" stroke="${s}" stroke-width="${r}"/>`+Tr(t,n,t-i,n-e,s,a)+(o?Tr(i,e,i-t,e-n,s,a):"")}var Pt=(i,e,t,n)=>`<path d="M${i} ${e} L${t} ${n}" stroke="${Q}" stroke-width=".7"/><circle cx="${i}" cy="${e}" r="1.3" fill="${Q}"/>`,qs=(i,e,t)=>`<rect x="${i}" y="${e}" width="9" height="9" fill="${li}" stroke="${Q}" stroke-width=".8"/>${ce(i+4.5,e+7,String(t),{size:7,anchor:"middle",weight:700,ls:0})}`;function Li(i,e,t,{d:n=5,step:s=4}={}){let r="";for(let a=i+n;a<=e;a+=s)r+=`M${pn(a)} ${t} l${-n} ${n}`;return`<path d="${r}" stroke="${Q}" stroke-width=".55"/><path d="M${i} ${t} H${e}" stroke="${Q}" stroke-width="1.5"/>`}var Ki=(i,e,t=1)=>`<g transform="translate(${i} ${e}) scale(${t})"><circle r="7" fill="${Gt}"/><path d="M-3.4 0.2 -1 2.8 3.6 -2.4" fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></g>`,Qi=(i,e,t=1)=>`<g transform="translate(${i} ${e}) scale(${t})"><circle r="7" fill="${ht}"/><path d="M-3 -3 3 3 M3 -3 -3 3" stroke="#fff" stroke-width="1.8" stroke-linecap="round"/></g>`,dn=i=>`<svg class="th-svg" viewBox="0 0 240 160" fill="none" stroke-linejoin="round">${i}</svg>`;function an(i,e,t){let n=`<rect x="${i}" y="${t}" width="${e-i}" height="9" fill="${In}" stroke="${Q}" stroke-width="1.1"/>`;for(let s=i+6;s<e-3;s+=12)n+=`<path d="M${s} ${t+1.5} l6 6" stroke="${Q}" stroke-width=".45" opacity=".55"/>`;return n}var Qt=(i,e)=>`<rect x="${i-11}" y="${e+9}" width="22" height="9" fill="${Er}" stroke="${Q}" stroke-width="1"/><circle cx="${i}" cy="${e+13.5}" r="3.2" fill="${li}" stroke="${Q}" stroke-width=".8"/>`;function Bt(i,e,t,{rope:n=!0}={}){return(n?`<path d="M${i-1.5} ${e} V${t-12} M${i+1.5} ${e} V${t-12}" stroke="${Ht}" stroke-width=".9"/>`:"")+`<rect x="${i-5}" y="${t-13}" width="10" height="8" rx="1" fill="${In}" stroke="${Q}" stroke-width=".9"/><path d="M${i} ${t-5} v3 c0 3 -4.5 4 -4.5 7.5 c0 2.6 4.5 3.6 6.6 0.6" stroke="${Q}" stroke-width="1.5" fill="none" stroke-linecap="round"/>`}function rn(i,e,t="",{helmet:n=In}={}){let s=e-64;return`<g stroke="${Q}" stroke-width="1" stroke-linecap="round"><path d="M${i-5} ${e} L${i-3} ${s+38} M${i+5} ${e} L${i+3} ${s+38}" stroke-width="3.2"/><rect x="${i-7}" y="${s+14}" width="14" height="25" rx="3" fill="${ju}"/><path d="M${i-7} ${s+24} h14 M${i-7} ${s+30} h14" stroke="#e8e8e8" stroke-width="1.4"/><circle cx="${i}" cy="${s+7}" r="5.2" fill="${Bc}"/><path d="M${i-6.5} ${s+5.5} a6.5 6.2 0 0 1 13 0 z" fill="${n}"/><path d="M${i-8} ${s+5.5} h16" stroke-width="1.2"/><g stroke-width="2.8" fill="none">${t}</g></g>`}var xe=120,ai=150,Ae=ai-64+18,Zu=(i,e)=>`<path d="M${i-6} ${e} a6 4 0 1 0 6 -4" stroke="${mn}" stroke-width="1.2" fill="none"/>`+Tr(i,e-4,1,0,mn,4),Hx={monter:"Monter",descendre:"Descendre",pont:"D\xE9placer le pont",chariot:"D\xE9placer le chariot",arret:"Arr\xEAt",urgence:"Arr\xEAt d'urgence",lentement:"Lentement"},Ku={monter:()=>rn(xe,ai,`<path d="M${xe+7} ${Ae} L${xe+20} ${Ae+12} L${xe+20} ${Ae-12}"/><path d="M${xe-7} ${Ae} L${xe-12} ${Ae+22}"/>`)+`<path d="M${xe+20} ${Ae-12} v-7" stroke="${Q}" stroke-width="1.6" stroke-linecap="round"/>`+Zu(xe+20,Ae-24)+fn(xe+34,Ae,xe+34,Ae-26,{c:Gt}),descendre:()=>rn(xe,ai,`<path d="M${xe+7} ${Ae} L${xe+22} ${Ae+26}"/><path d="M${xe-7} ${Ae} L${xe-12} ${Ae+22}"/>`)+`<path d="M${xe+22} ${Ae+26} l2 7" stroke="${Q}" stroke-width="1.6" stroke-linecap="round"/>`+Zu(xe+25,Ae+40)+fn(xe+40,Ae+8,xe+40,Ae+34,{c:Gt}),pont:()=>rn(xe,ai,`<path d="M${xe+7} ${Ae} L${xe+34} ${Ae-4}"/><path d="M${xe-7} ${Ae} L${xe-12} ${Ae+22}"/>`)+`<path d="M${xe+34} ${Ae-4} l5 -6 M${xe+34} ${Ae-4} l6 -2" stroke="${Q}" stroke-width="1.5" stroke-linecap="round"/>`+fn(xe+44,Ae-8,xe+64,Ae-8,{c:Gt}),chariot:()=>rn(xe,ai,`<path d="M${xe+7} ${Ae} L${xe+20} ${Ae+12} L${xe+34} ${Ae+6}"/><path d="M${xe-7} ${Ae} L${xe-12} ${Ae+22}"/>`)+`<circle cx="${xe+36}" cy="${Ae+5}" r="3" fill="${Bc}" stroke="${Q}" stroke-width=".8"/><path d="M${xe+38} ${Ae+3} l6 0" stroke="${Q}" stroke-width="1.6" stroke-linecap="round"/>`+fn(xe+48,Ae+3,xe+66,Ae+3,{c:Gt}),arret:()=>rn(xe,ai,`<path d="M${xe+7} ${Ae} L${xe+40} ${Ae}"/><path d="M${xe-7} ${Ae} L${xe-12} ${Ae+22}"/>`)+fn(xe+30,Ae-10,xe+52,Ae-10,{c:ht,both:!0}),urgence:()=>rn(xe,ai,`<path d="M${xe+7} ${Ae} L${xe+40} ${Ae}"/><path d="M${xe-7} ${Ae} L${xe-40} ${Ae}"/>`)+fn(xe+28,Ae-10,xe+52,Ae-10,{c:ht,both:!0})+fn(xe-52,Ae-10,xe-28,Ae-10,{c:ht,both:!0}),lentement:()=>rn(xe,ai,`<path d="M${xe+7} ${Ae} L${xe+20} ${Ae+12} L${xe+20} ${Ae-12}"/><path d="M${xe-7} ${Ae} L${xe+4} ${Ae+6} L${xe+18} ${Ae-2}"/>`)+`<path d="M${xe+20} ${Ae-12} v-7" stroke="${Q}" stroke-width="1.6" stroke-linecap="round"/>`+ce(xe+36,Ae-2,"Lent",{size:7,fill:mn})},Hc=i=>`<svg class="th-svg sig-svg" viewBox="52 74 150 82" fill="none" stroke-linejoin="round"><path d="M56 ${ai} H198" stroke="${Q}" stroke-width="1.2"/>${Ku[i]()}</svg>`,Ar={"Cadre l\xE9gal (Qu\xE9bec)":dn(ce(120,16,"Ce que la loi exige",{anchor:"middle",size:9,weight:700})+`<path d="M60 20 H180" stroke="${Q}" stroke-width=".7"/><rect x="10" y="30" width="68" height="92" fill="${li}" stroke="${Q}" stroke-width="1.2"/>`+qs(10,30,1)+`<rect x="18" y="46" width="52" height="32" fill="#fff" stroke="${Q}" stroke-width=".9"/><rect x="22" y="50" width="12" height="15" fill="${Oc}" stroke="${Q}" stroke-width=".7"/><circle cx="28" cy="55" r="3" fill="${Bc}" stroke="${Q}" stroke-width=".5"/><path d="M38 53 h26 M38 59 h22 M38 65 h26 M22 71 h42" stroke="${Q}" stroke-width=".7"/><rect x="35" y="90" width="18" height="18" fill="#fff" stroke="${Gt}" stroke-width="1.4"/><path class="th-draw" d="M38.5 99 l4 4 l8 -9" stroke="${Gt}" stroke-width="2" fill="none"/>`+ce(44,135,"Formation",{anchor:"middle",size:8,weight:700})+ce(44,145,"RSST 254.1",{anchor:"middle",size:6.5,fill:Ht})+`<rect x="86" y="30" width="68" height="92" fill="${li}" stroke="${Q}" stroke-width="1.2"/>`+qs(86,30,2)+an(92,148,48)+Qt(120,48)+Bt(120,66,98)+`<g class="th-blink">${Ki(140,100,.9)}</g>`+ce(120,135,"Inspection",{anchor:"middle",size:8,weight:700})+ce(120,145,"chaque quart",{anchor:"middle",size:6.5,fill:Ht})+`<rect x="162" y="30" width="68" height="92" fill="${li}" stroke="${Q}" stroke-width="1.2"/>`+qs(162,30,3)+`<path d="M172 44 h38 l10 10 v58 h-48 z" fill="#fff" stroke="${Q}" stroke-width="1"/><path d="M210 44 v10 h10" stroke="${Q}" stroke-width=".8"/>`+ce(176,60,"CSA B167",{size:7.5,weight:700})+`<path d="M177 70 h36 M177 76 h30 M177 82 h36 M177 88 h26 M177 94 h34" stroke="${Q}" stroke-width=".6"/>`+ce(196,135,"Norme",{anchor:"middle",size:8,weight:700})+ce(196,145,"CSA B167",{anchor:"middle",size:6.5,fill:Ht})),"Charge nominale":dn(an(8,232,14)+`<rect x="92" y="25" width="56" height="17" fill="${li}" stroke="${Q}" stroke-width="1"/>`+ce(120,32,"Charge nominale",{anchor:"middle",size:4.6,ls:0})+ce(120,40,"5 t",{anchor:"middle",size:8,weight:800})+Qt(60,14)+Bt(60,32,76)+`<path d="M60 76 L40 98 M60 76 L80 98" stroke="${Gt}" stroke-width="1.2"/><rect x="30" y="98" width="60" height="34" fill="${oi}" stroke="${Q}" stroke-width="1.1"/>`+ce(60,119,"4,2 t",{anchor:"middle",size:10,weight:800})+ce(60,150,"4,2 t + 0,1 t = 4,3 t",{anchor:"middle",size:6.5,upper:!1})+Ki(100,84)+Qt(180,14)+Bt(180,32,76)+`<path d="M180 76 L158 98 M180 76 L202 98" stroke="${ht}" stroke-width="1.2"/><rect x="148" y="98" width="64" height="34" fill="#9aa0a6" stroke="${Q}" stroke-width="1.1"/>`+ce(180,119,"6 t",{anchor:"middle",size:10,weight:800,fill:"#fff"})+`<g class="th-blink">${Qi(222,84)}</g>`+ce(180,150,"Surcharge : ne levez pas",{anchor:"middle",size:6.5,upper:!1,fill:ht})+Li(6,234,133,{d:3,step:5})),"\xC9lingage et angle des \xE9lingues":dn([[40,60,"1,15",Gt],[120,45,"1,41","#b07800"],[200,30,"2",ht]].map(([i,e,t,n])=>{let a=118-Math.tan(e*Math.PI/180)*26;return`<path d="M${i} ${a} L${i-26} 118 M${i} ${a} L${i+26} 118" stroke="${n}" stroke-width="1.8"/>`+Bt(i,Math.max(8,a-30),a+4)+`<rect x="${i-34}" y="118" width="68" height="16" fill="${oi}" stroke="${Q}" stroke-width="1"/><path d="M${i+26-12} 118 A12 12 0 0 0 ${pn(i+26-12*Math.cos(e*Math.PI/180))} ${pn(118-12*Math.sin(e*Math.PI/180))}" stroke="${Q}" stroke-width=".7"/>`+ce(i+8,115,`${e}\xB0`,{size:6.5,weight:700})+ce(i,150,`\xD7 ${t}`,{anchor:"middle",size:10,weight:800,fill:n,ls:0})+ce(i,129,"2 t",{anchor:"middle",size:7,weight:700})}).join("")+ce(120,160,"",{})),"Centre de gravit\xE9 et crochet":dn(an(8,112,10)+Qt(60,10)+Bt(60,28,70)+`<path d="M60 70 L36 96 M60 70 L84 96" stroke="${Q}" stroke-width="1.1"/><rect x="22" y="96" width="76" height="24" fill="${oi}" stroke="${Q}" stroke-width="1.1"/><path d="M22 96 h34 v24 h-34 z" fill="#b9a57d" stroke="${Q}" stroke-width=".6"/><path d="M60 30 V140" stroke="${mn}" stroke-width=".7" ${Fc}/><circle cx="60" cy="108" r="4" fill="${In}" stroke="${Q}" stroke-width="1"/>`+Ki(100,76)+ce(60,150,"Crochet centr\xE9",{anchor:"middle",size:7,weight:700})+an(128,232,10)+Qt(196,10)+Bt(196,28,70)+`<g class="th-wobble" style="transform-origin:196px 70px"><g transform="rotate(14 196 70)"><path d="M196 70 L172 96 M196 70 L220 96" stroke="${Q}" stroke-width="1.1"/><rect x="158" y="96" width="76" height="24" fill="${oi}" stroke="${Q}" stroke-width="1.1"/><path d="M158 96 h34 v24 h-34 z" fill="#b9a57d" stroke="${Q}" stroke-width=".6"/><circle cx="180" cy="108" r="4" fill="${In}" stroke="${Q}" stroke-width="1"/></g></g><path d="M196 30 V140" stroke="${mn}" stroke-width=".7" ${Fc}/><g class="th-blink">${Qi(228,64)}</g>`+ce(180,150,"Crochet d\xE9cal\xE9",{anchor:"middle",size:7,weight:700,fill:ht})),"Balancement de la charge":dn(an(6,234,12)+`<g class="pr-trolley">${Qt(80,12)}<g class="pr-pend" style="transform-origin:80px 30px">${Bt(80,30,96)}<path d="M80 96 L64 112 M80 96 L96 112" stroke="${Q}" stroke-width="1.1"/><rect x="56" y="112" width="48" height="20" fill="${oi}" stroke="${Q}" stroke-width="1.1"/></g></g><rect x="196" y="58" width="12" height="82" fill="${Oc}" stroke="${Q}" stroke-width="1"/>`+ce(202,54,"Colonne",{anchor:"middle",size:5.5})+fn(30,150,90,150,{c:mn})+ce(96,152,"D\xE9marrage brusque",{size:6.5,upper:!1})+`<path d="M80 30 V140" stroke="${mn}" stroke-width=".6" ${Fc}/>`+Li(4,236,140,{d:3,step:5}).replace("M4 140 H236","M4 140 H236")),"Zone de levage et personnes":dn(`<rect x="10" y="16" width="220" height="124" fill="${Oc}" stroke="${Q}" stroke-width="1.2"/>`+ce(14,12,"Vue de dessus",{size:6})+`<rect x="92" y="56" width="56" height="44" fill="#fff" stroke="${ht}" stroke-width="1.2" stroke-dasharray="4 2"/>`+ce(120,53,"Poste de travail",{anchor:"middle",size:5.5,fill:ht})+`<circle cx="120" cy="78" r="7" fill="${ju}" stroke="${Q}" stroke-width="1"/><circle cx="120" cy="78" r="3.4" fill="${In}" stroke="${Q}" stroke-width=".7"/><path d="M30 78 H210" stroke="${ht}" stroke-width="1.2" stroke-dasharray="3 3" opacity=".8"/><g class="th-blink">${Qi(120,110,.8)}</g><path d="M30 78 V30 H210 V78" stroke="${Gt}" stroke-width="2" stroke-dasharray="5 3"/>`+Tr(210,80,0,1,Gt,6)+Ki(120,30,.8)+`<rect x="22" y="70" width="16" height="16" fill="${oi}" stroke="${Q}" stroke-width="1"/>`+ce(30,98,"D\xE9part",{anchor:"middle",size:5.5})+`<rect x="202" y="88" width="16" height="16" fill="none" stroke="${Q}" stroke-width="1" stroke-dasharray="2 2"/>`+ce(210,114,"D\xE9pose",{anchor:"middle",size:5.5})+ce(120,152,"Jamais de charge au-dessus d'une personne",{anchor:"middle",size:7,upper:!1,weight:700})),"Communication et signaux":dn(["monter","descendre","pont","arret","urgence","chariot"].map((i,e)=>{let t=30+e%3*78,n=e<3?76:152;return`<g transform="translate(${t} ${n-10}) scale(.62) translate(-120 -150)">${Ku[i]()}</g>`+ce(t+12,n,Hx[i],{anchor:"middle",size:5.8,weight:700})}).join("")),"Inspection et fin de course":dn(an(6,160,10)+Qt(60,10)+`<rect x="74" y="20" width="10" height="7" fill="${ht}" stroke="${Q}" stroke-width=".8"/>`+Pt(79,27,100,40)+ce(102,42,"Fin de course",{size:5.5})+Bt(60,28,100)+Pt(58,54,30,50)+ce(4,47,"C\xE2ble",{size:5.5})+`<path d="M55.5 98 l3.5 -4" stroke="${Gt}" stroke-width="1.2"/>`+Pt(56,96,26,108)+ce(4,116,"Linguet",{size:5.5})+Pt(61,102,92,120)+ce(80,129,"Crochet",{size:5.5})+`<path d="M140 19 V58" stroke="${Q}" stroke-width=".8"/><rect x="128" y="58" width="24" height="56" rx="3" fill="${In}" stroke="${Q}" stroke-width="1.1"/><circle cx="140" cy="67" r="5" fill="${ht}" stroke="${Q}" stroke-width=".8"/>`+[0,1,2].map(i=>`<rect x="132" y="${77+i*11}" width="7" height="7" fill="#222" /><rect x="141" y="${77+i*11}" width="7" height="7" fill="#222"/>`).join("")+Pt(145,66,172,60)+ce(174,62,"Arr\xEAt d'urgence",{size:5.5})+Pt(152,96,172,98)+ce(174,100,"Bo\xEEte de commande",{size:5.5})+`<path d="M178 132 c10 -12 30 -12 40 0" stroke="${mn}" stroke-width="4" fill="none"/>`+ce(198,146,"\xC9lingues",{anchor:"middle",size:5.5})+`<rect x="194" y="120" width="8" height="5" fill="#fff" stroke="${Q}" stroke-width=".5"/>`),"\xC9nergie et cadenassage":dn(`<rect x="40" y="18" width="80" height="110" fill="${Er}" stroke="${Q}" stroke-width="1.3"/>`+ce(80,32,"Sectionneur",{anchor:"middle",size:7,weight:700})+ce(80,41,"principal",{anchor:"middle",size:6})+`<rect x="114" y="66" width="18" height="10" fill="${Ht}" stroke="${Q}" stroke-width="1"/><path d="M128 71 L148 96" stroke="${ht}" stroke-width="5" stroke-linecap="round"/>`+ce(108,60,"ON",{size:5.5,anchor:"end"})+ce(108,98,"OFF",{size:5.5,anchor:"end",weight:800})+`<path d="M150 100 v-8 a6 6 0 0 1 12 0 v8" stroke="${Q}" stroke-width="2" fill="none"/><rect x="146" y="100" width="20" height="16" rx="2" fill="${ht}" stroke="${Q}" stroke-width="1"/><path d="M156 116 v8" stroke="${Q}" stroke-width=".8"/><rect x="146" y="124" width="22" height="28" fill="#fff" stroke="${Q}" stroke-width="1"/>`+ce(157,133,"Danger",{anchor:"middle",size:5,fill:ht,weight:800})+ce(157,141,"Ne pas",{anchor:"middle",size:4.4})+ce(157,147,"utiliser",{anchor:"middle",size:4.4})+`<g class="th-blink">${Ki(196,108)}</g>`+ce(196,126,"Cadenass\xE9",{anchor:"middle",size:6,weight:700})+`<path d="M40 140 H120" stroke="${Q}" stroke-width=".7"/>`+ce(80,150,"Aucun d\xE9marrage possible",{anchor:"middle",size:6,upper:!1}))},wr=(i,e)=>`<svg class="th-svg" viewBox="0 0 240 120" fill="none" stroke-linejoin="round" role="img" aria-label="${e}">${i}</svg>`,Ju=(i,e,t)=>`<rect x="${i-4}" y="${e}" width="8" height="${t-e}" fill="${Er}" stroke="${Q}" stroke-width="1"/>`,Qu=[wr(Li(8,232,112)+Ju(30,22,112)+Ju(210,22,112)+`<rect x="20" y="20" width="200" height="5" fill="${Ht}" stroke="${Q}" stroke-width=".8"/>`+an(36,204,26)+Qt(132,26)+Bt(132,44,84)+`<rect x="118" y="88" width="28" height="22" fill="${oi}" stroke="${Q}" stroke-width="1"/>`+Pt(60,30,52,52)+ce(36,62,"Pont",{size:9})+Pt(140,38,176,56)+ce(160,66,"Chariot",{size:9})+Pt(26,22,8,10)+ce(8,8,"Chemin de roulement",{size:7.5}),"Vue d'ensemble du pont roulant"),wr(`<rect x="8" y="58" width="224" height="5" fill="${Ht}" stroke="${Q}" stroke-width=".8"/><rect x="30" y="40" width="34" height="18" fill="${In}" stroke="${Q}" stroke-width="1.1"/><circle cx="38" cy="58" r="4" fill="${li}" stroke="${Q}"/><circle cx="56" cy="58" r="4" fill="${li}" stroke="${Q}"/>`+an(64,196,42)+an(64,196,30)+`<rect x="196" y="40" width="20" height="18" fill="${In}" stroke="${Q}" stroke-width="1.1"/><rect x="220" y="46" width="10" height="12" fill="${ht}" stroke="${Q}" stroke-width="1"/>`+Pt(110,36,104,84)+ce(84,94,"Poutres",{size:9})+Pt(46,46,34,84)+ce(14,94,"Sommier",{size:9})+Pt(225,52,206,84)+ce(180,94,"Butoir",{size:9}),"Structure du pont : poutres, sommiers et butoir"),wr(an(8,232,10)+`<rect x="80" y="19" width="80" height="20" fill="${Er}" stroke="${Q}" stroke-width="1.1"/><rect x="94" y="23" width="40" height="12" rx="6" fill="${li}" stroke="${Q}" stroke-width="1"/><path d="M100 23 v12 M106 23 v12 M112 23 v12 M118 23 v12 M124 23 v12" stroke="${Ht}" stroke-width=".6"/>`+Bt(120,39,104)+Pt(150,30,186,40)+ce(172,50,"Chariot",{size:9})+Pt(100,29,54,48)+ce(14,58,"Tambour",{size:9})+Pt(122,70,170,78)+ce(158,88,"C\xE2ble",{size:9})+Pt(125,94,170,104)+ce(158,114,"Crochet",{size:9}),"Chariot et palan : tambour, c\xE2ble et crochet"),wr(`<path d="M70 4 V22" stroke="${Ht}" stroke-width="1.2"/><rect x="56" y="22" width="28" height="80" rx="4" fill="${In}" stroke="${Q}" stroke-width="1.2"/><circle cx="70" cy="34" r="7" fill="${ht}" stroke="${Q}"/>`+[50,62,74,86].map(i=>`<rect x="61" y="${i}" width="8" height="7" fill="${Ht}" stroke="${Q}" stroke-width=".6"/><rect x="71" y="${i}" width="8" height="7" fill="${Ht}" stroke="${Q}" stroke-width=".6"/>`).join("")+`<rect x="160" y="30" width="40" height="54" fill="${Er}" stroke="${Q}" stroke-width="1.2"/><rect x="176" y="46" width="8" height="22" fill="${ht}" stroke="${Q}"/><path d="M164 92 h32" stroke="${Q}"/>`+Pt(76,34,104,22)+ce(96,16,"Arr\xEAt d'urgence",{size:8})+Pt(84,70,108,84)+ce(92,96,"Bo\xEEte de",{size:8})+ce(92,105,"commande",{size:8})+ce(180,104,"Sectionneur",{size:8,anchor:"middle"}),"Commandes et s\xE9curit\xE9 : bo\xEEte de commande, arr\xEAt d'urgence et sectionneur"),wr(Bt(120,2,30)+`<path d="M118 30 L64 80 M122 30 L176 80" stroke="${mn}" stroke-width="3"/><rect x="50" y="80" width="140" height="28" fill="${oi}" stroke="${Q}" stroke-width="1.1"/><path d="M58 80 a6 6 0 0 1 12 0 M170 80 a6 6 0 0 1 12 0" stroke="${Q}" stroke-width="1.4"/>`+Li(8,232,112)+Pt(90,56,40,50)+ce(8,46,"\xC9lingue",{size:9})+Pt(176,78,204,62)+ce(188,56,"Manille",{size:9}),"Accessoires de levage : \xE9lingues et manille")],Sr=(i,e,t,n,s=oi)=>`<rect x="${i}" y="${e}" width="${t}" height="${n}" fill="${s}" stroke="${Q}" stroke-width="1.1"/>`,Ja=(i,e,t,n,s=mn)=>`<path d="M${i} ${e} L${i-n} ${t} M${i} ${e} L${i+n} ${t}" stroke="${s}" stroke-width="1.4"/>`,ji=(i,e,t,n)=>`<g transform="translate(${i} ${e}) scale(${t}) translate(${-i} ${-e})">${n}</g>`,Vx=(i,e)=>`<g class="th-horn"><path d="M${i} ${e-6} a8 8 0 0 1 0 12 M${i+5} ${e-10} a13 13 0 0 1 0 20 M${i+10} ${e-14} a18 18 0 0 1 0 28" stroke="${ht}" stroke-width="1.3" fill="none"/></g>`,ed={4:dn(an(8,232,10)+Qt(42,10)+Bt(42,28,58)+Ja(42,58,74,14)+Sr(24,74,36,22)+`<path d="M62 85 H110" stroke="${ht}" stroke-width="1.6" stroke-dasharray="4 3"/>`+Tr(116,85,1,0,ht)+`<rect x="74" y="74" width="36" height="22" fill="none" stroke="${ht}" stroke-width=".9" stroke-dasharray="3 2"/>`+ji(92,148,.7,rn(92,148))+`<g class="th-blink">${Qi(110,56)}</g>`+ce(64,156,"Au-dessus : non",{anchor:"middle",size:6.5,fill:ht,upper:!1})+`<path d="M126 18 V146" stroke="${Ht}" stroke-width=".6" stroke-dasharray="2 3"/>`+Qt(192,10)+Bt(192,28,58)+Ja(192,58,74,14)+Sr(174,74,36,22)+fn(212,85,232,85,{c:Gt,w:1.6})+ji(144,148,.7,rn(144,148))+fn(160,136,132,136,{c:Gt,w:1})+Ki(162,104)+ce(182,156,"Personne hors du trajet",{anchor:"middle",size:6.5,fill:Gt,upper:!1})+Li(6,234,148,{d:3,step:5})),5:dn(an(8,232,10)+Qt(62,10)+Bt(62,28,64)+Ja(62,64,96,26)+Sr(30,96,64,26)+ji(62,96,.55,rn(62,96,'<path d="M55 50 L46 62 M69 50 L66 56"/>'))+`<g class="th-blink">${Qi(104,58)}</g>`+ce(62,146,"Sur la charge : non",{anchor:"middle",size:6.5,fill:ht,upper:!1})+`<path d="M124 18 V140" stroke="${Ht}" stroke-width=".6" stroke-dasharray="2 3"/>`+Qt(178,10)+Bt(178,28,64)+ji(178,112,.55,rn(178,112,'<path d="M172 66 L176 30 M184 66 L180 30"/>'))+`<g class="th-blink">${Qi(214,58)}</g>`+ce(178,146,"Sur le crochet : non",{anchor:"middle",size:6.5,fill:ht,upper:!1})+Li(6,234,124,{d:3,step:5})),7:dn(an(8,232,12)+Qt(70,12)+Bt(70,30,62)+`<rect x="96" y="22" width="12" height="9" fill="${Ht}" stroke="${Q}" stroke-width=".8"/>`+Vx(110,26)+qs(8,26,1)+ce(22,34,"Klaxon",{size:7})+fn(150,40,214,40,{c:mn,w:1.6})+qs(150,46,3)+ce(164,54,"Le pont part",{size:7})+`<rect x="30" y="80" width="16" height="36" rx="2" fill="${In}" stroke="${Q}" stroke-width="1"/><circle cx="38" cy="87" r="3" fill="${ht}" stroke="${Q}" stroke-width=".6"/><rect class="th-blink" x="34" y="94" width="8" height="5" fill="${mn}" stroke="${Q}" stroke-width=".6"/><path d="M38 80 V66" stroke="${Ht}" stroke-width=".8"/>`+ji(54,150,.75,rn(54,150))+ji(170,150,.75,rn(170,150))+fn(186,128,226,128,{c:Gt,w:1.2})+qs(150,84,2)+ce(164,92,"Les personnes s'\xE9loignent",{size:6.5,upper:!1})+Li(6,234,150,{d:3,step:5})),9:dn(an(8,232,10)+Qt(58,10)+Bt(58,28,60)+Ja(58,60,78,18)+Sr(36,78,44,26)+ji(98,148,.7,rn(98,148))+fn(108,120,122,120,{c:ht,w:1.2})+`<g class="th-blink">${Qi(92,52)}</g>`+ce(64,158,"Charge suspendue, op\xE9rateur parti : non",{anchor:"middle",size:5.6,fill:ht,upper:!1})+`<path d="M130 18 V146" stroke="${Ht}" stroke-width=".6" stroke-dasharray="2 3"/>`+Qt(184,10)+Bt(184,28,52)+Sr(162,114,44,26)+`<rect x="166" y="140" width="10" height="8" fill="${Ht}" stroke="${Q}" stroke-width=".8"/><rect x="192" y="140" width="10" height="8" fill="${Ht}" stroke="${Q}" stroke-width=".8"/>`+Ki(220,100)+ce(184,158,"Charge d\xE9pos\xE9e sur des cales",{anchor:"middle",size:5.6,fill:Gt,upper:!1})+Li(6,234,148,{d:3,step:5}))};var Oe=i=>document.querySelector(i),Hn=i=>[...document.querySelectorAll(i)],zn=i=>String(i).replace(/[&<>"]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[e]),es=i=>zn(i).replace(/\*\*(.+?)\*\*/g,"<b>$1</b>"),Rr=(i,e,t)=>Math.max(e,Math.min(t,i)),Vc=i=>{let e=[...i];for(let t=e.length-1;t>0;t--){let n=Math.floor(Math.random()*(t+1));[e[t],e[n]]=[e[n],e[t]]}return e},Ka=["Un pont roulant est un appareil de levage. Il l\xE8ve et d\xE9place des charges lourdes dans un b\xE2timent, au-dessus du plancher.","Le pont de la formation est un **pont bipoutre de 5 t**. Il roule sur un chemin de roulement fix\xE9 aux colonnes. Le chariot porte le palan et roule sur les poutres.","Le pont fait **3 mouvements** : le pont (nord et sud), le chariot (est et ouest) et le levage (monter et descendre). L'op\xE9rateur commande les mouvements avec la **bo\xEEte de commande**.","Chaque mouvement a 2 vitesses. Un premier cran donne la vitesse lente. Un deuxi\xE8me cran donne la vitesse rapide."],St=-Math.PI/2,$c=55,Pi=1.6,ja=(i,e)=>i.getWorldPosition(new A).z>4,td=(i,e)=>i.getWorldPosition(new A).x<e.bridge.position.x,$x=i=>i.getWorldPosition(new A).y>5,Gx={chemin:{yaw:St-.6,pitch:-.22,fill:.72,focus:ja,clipX:9},poutre:{yaw:St+.25,pitch:-.3,fill:.74},sommier:{yaw:St-.55,pitch:.35,fill:.55,focus:ja},galets:{yaw:St-.55,pitch:-.3,fill:.45,focus:ja},butoirs:{yaw:St-.55,pitch:.3,fill:.55,focus:(i,e)=>ja(i)&&Math.abs(i.getWorldPosition(new A).x-e.bridge.position.x)<4},marques:{yaw:St,pitch:-.32,fill:.82,focus:td},chariot:{yaw:St+.6,pitch:.38,fill:.55},palan:{yaw:St+.6,pitch:.32,fill:.55},tambour:{yaw:St+.25,pitch:.35,fill:.5},cable:{yaw:St+.45,pitch:-.12,fill:.72},bloc:{yaw:St+.45,eye:Pi,fill:.42},crochet:{yaw:-.55,eye:Pi,fill:.4},linguet:{yaw:.35,pitch:.12,fill:.3},fdc:{yaw:Math.PI/2+.55,pitch:.3,fill:.4},boite:{yaw:St+.2,pitch:.35,fill:.5,box:"pendant"},urgence:{yaw:St+.2,pitch:.35,fill:.5,box:"button"},sectionneur:{yaw:St,eye:Pi,fill:.42},plaque:{yaw:St+.15,pitch:-.4,fill:.48,focus:td},klaxon:{yaw:St-.45,pitch:.12,fill:.3},gyrophare:{yaw:St+.5,pitch:.3,fill:.32,focus:$x},feston:{yaw:St-.4,pitch:-.3,fill:.68},collecteur:{yaw:St+.5,pitch:-.3,fill:.62,clipX:5},elingue:{yaw:St+.5,eye:Pi,fill:.5},chaine:{yaw:St+.5,eye:Pi,fill:.5},manille:{yaw:St+.5,eye:Pi,fill:.3,focus:i=>i.position.z>0&&i.position.y<-.95},palonnier:{yaw:St+.5,eye:Pi,fill:.55},guide:{yaw:St+.5,eye:Pi,fill:.55}},qx={yaw:-Math.PI/4,pitch:.3,fill:.86},nd={iso:[-Math.PI/4,.3],cote:[0,.12],face:[-Math.PI/2,.12],dessous:[-Math.PI/4,-.25]},Wx=2.65,Gc=i=>`${i.n}. ${i.d} ${i.r}`,Qa=class{constructor(e){this.app=e,this.idx=-1,this.seen=new Set(e.store.get("partsSeen",[])),this.filter=e.store.get("partsFilter","key"),this.orbit={yaw:-Math.PI/4,pitch:.35,dist:24,target:new A(0,6,0)},this.cam={yaw:-Math.PI/4,pitch:.35,dist:24,target:new A(0,6,0)},this.buildList(),addEventListener("keydown",t=>{e.mode!=="explore"||this.quiz||t.target.closest&&t.target.closest("input, select, textarea")||(t.key==="ArrowRight"&&(t.preventDefault(),this.step(1)),t.key==="ArrowLeft"&&(t.preventDefault(),this.step(-1)))}),Oe("#xp-side").addEventListener("click",t=>{let n=t.target.closest("[data-act]");n&&(n.dataset.act==="xp-prev"&&this.step(-1),n.dataset.act==="xp-next"&&this.step(1),n.dataset.act==="xq-start"&&this.startQuiz())}),Oe("#xp-foot").addEventListener("click",t=>{let n=t.target.closest("[data-act]");n&&n.dataset.act==="xp-prev"&&this.step(-1),n&&n.dataset.act==="xp-next"&&this.step(1)}),Hn("#xp-view [data-view]").forEach(t=>t.addEventListener("click",n=>{n.stopPropagation(),this.setView(t.dataset.view)})),Oe("#explore").insertAdjacentHTML("beforeend",`<button type="button" id="xp-whole" class="xp-whole" hidden title="Revenir \xE0 la vue d'ensemble du pont roulant">${Lt("overview")}<span>Vue d'ensemble</span></button>`),Oe("#xp-whole").addEventListener("click",t=>{t.stopPropagation(),this.overview()})}buildList(){let e=Ke.filter(s=>s.s).length;this.ref=new Map;let t=0;$s.forEach((s,r)=>Ke.forEach((a,o)=>{a.g===r&&this.ref.set(o,String(++t).padStart(2,"0"))}));let n=`<div class="xp-guide">
      <p class="xp-goal"><b>Objectif :</b> ${zn(Ai("discover").lead.replace(/^Objectif : /,""))}</p>
      <ol class="xp-steps"><li>Commencez par les pi\xE8ces <span class="star">\u2605</span> <b>essentielles</b>.</li><li>Choisissez une pi\xE8ce : elle <b>s'allume</b> sur le pont.</li><li>Lisez <b>\xE0 quoi elle sert</b> et sa <b>r\xE8gle de s\xE9curit\xE9</b>.</li></ol></div>
      <div class="xp-filter" role="group" aria-label="Pi\xE8ces affich\xE9es"><button data-filter="key"><span class="star">\u2605</span> Essentielles <small>${e}</small></button><button data-filter="all">Toutes <small>${Ke.length}</small></button></div>`;$s.forEach((s,r)=>{let a=Ke.map((o,l)=>[o,l]).filter(([o])=>o.g===r);n+=`<section class="xp-sec${a.some(([o])=>o.s)?" has-key":""}" data-cat="${r}"><div class="xp-cat"><span>${zn(s)}</span><span class="xp-cat-n"></span></div>`;for(let[o,l]of a)n+=`<button class="xp-item${o.s?" key":""}${this.seen.has(o.id)?" seen":""}" data-part="${l}"><span class="xp-star">${o.s?'<span class="star" title="Pi\xE8ce essentielle">\u2605</span>':""}</span><span class="xp-nm"><span class="xp-ref">${this.ref.get(l)}</span>${zn(o.n)}</span><span class="xp-ck" aria-label="vue">\u2714</span></button>`;n+="</section>"}),Oe("#xp-list").innerHTML=n,Oe("#xp-list").addEventListener("click",s=>{let r=s.target.closest("[data-filter]");if(r){this.setFilter(r.dataset.filter);return}let a=s.target.closest("[data-part]");a&&(this.select(+a.dataset.part),this.say())}),this.setFilter(this.filter,!0),this.buildTop()}buildTop(){let e=Oe("#xp-top");if(!e)return;let t=Ke.filter(s=>s.s).length;e.querySelector(".xt-cats").innerHTML=$s.map((s,r)=>`<button class="xt-cat" role="tab" data-cat="${r}"><span class="xt-pic">${Qu[r]||""}</span><span class="xt-word">${zn(s)}</span><span class="xt-n"></span></button>`).join("")+`<button class="xt-cat xt-qz" data-act="xq-start" title="Quiz : une pi\xE8ce s'allume, choisissez son nom parmi 4 noms"><span class="xt-pic"><svg class="sec-ico" aria-hidden="true"><use href="#ic-quiz"/></svg></span><span class="xt-word">Quiz</span></button>`;let n=document.createElement("div");n.className="xt-side",n.innerHTML=`<label class="xt-all"><input type="checkbox" id="xt-all"${this.filter==="all"?" checked":""}><span>Afficher toutes les pi\xE8ces</span><small>(${Ke.length} au lieu de ${t} essentielles)</small></label>`,n.querySelector("input").addEventListener("change",s=>this.setFilter(s.target.checked?"all":"key")),this.sideEl=n,e.addEventListener("click",s=>{if(s.target.closest('[data-act="xq-start"]')){this.startQuiz();return}let r=s.target.closest("[data-cat]");if(r){let o=this.order().filter(l=>Ke[l].g===+r.dataset.cat);o.length?(this.select(o[0]),this.say()):(this.topCat=+r.dataset.cat,this.syncTop());return}let a=s.target.closest("[data-part]");a&&(this.select(+a.dataset.part),this.say())}),this.syncTop()}syncTop(){var s;let e=Oe("#xp-top");if(!e)return;let t=this.idx>=0?Ke[this.idx].g:(s=this.topCat)!=null?s:-1;this.topCat=t,e.querySelectorAll(".xt-cat[data-cat]").forEach(r=>{let a=+r.dataset.cat,o=Ke.filter(c=>c.g===a&&(this.filter!=="key"||c.s)),l=o.filter(c=>this.seen.has(c.id)).length;r.classList.toggle("on",a===t),r.setAttribute("aria-selected",String(a===t)),r.classList.toggle("done",l===o.length&&l>0),r.querySelector(".xt-n").textContent=`${l} / ${o.length}`});let n=Ke.map((r,a)=>[r,a]).filter(([r])=>r.g===t&&(this.filter!=="key"||r.s));e.querySelector(".xt-parts").innerHTML=n.map(([r,a])=>`<button class="xt-part${a===this.idx?" on":""}${this.seen.has(r.id)?" seen":""}" data-part="${a}" aria-pressed="${a===this.idx}">${r.s?'<span class="star" title="Pi\xE8ce essentielle">\u2605</span>':""}<span class="xp-ref">${this.ref.get(a)}</span>${zn(r.n)}<span class="xp-ck" aria-hidden="true">${Lt("check")}</span></button>`).join("")}setFilter(e,t=!1){this.filter=e,t||this.app.store.set("partsFilter",e),Oe("#xp-list").classList.toggle("only-key",e==="key"),Hn(".xp-filter [data-filter]").forEach(s=>{let r=s.dataset.filter===e;s.classList.toggle("on",r),s.setAttribute("aria-pressed",String(r))});let n=document.getElementById("xt-all");n&&(n.checked=e==="all"),!t&&this.idx>=0&&this.order().indexOf(this.idx)<0&&this.select(this.order()[0]),this.syncProgress()}order(){let e=[];return $s.forEach((t,n)=>Ke.forEach((s,r)=>{s.g===n&&(this.filter!=="key"||s.s)&&e.push(r)})),e}step(e){let t=this.order(),n=t.indexOf(this.idx);this.select(n<0?e>0?t[0]:t[t.length-1]:t[((n+e)%t.length+t.length)%t.length]),this.say()}syncProgress(){let e=Ke.filter(r=>r.s),t=e.filter(r=>this.seen.has(r.id)).length;Oe("#xp-prog-txt").innerHTML=`<span class="star">\u2605</span> <b>${t} / ${e.length}</b> essentielles vues \xB7 ${this.seen.size} / ${Ke.length} en tout`,Oe("#xp-bar").style.width=`${t/e.length*100}%`,Hn(".xp-sec").forEach(r=>{let a=Ke.filter(c=>c.g===+r.dataset.cat&&(this.filter!=="key"||c.s)),o=a.filter(c=>this.seen.has(c.id)).length,l=r.querySelector(".xp-cat-n");l.textContent=`${o} / ${a.length}`,l.classList.toggle("done",o===a.length&&o>0)});let n=this.order(),s=n.indexOf(this.idx);Oe("#xp-count").textContent=s>=0?`${s+1} / ${n.length}`:`\u2013 / ${n.length}`,this.syncTop()}allKeySeen(){return Ke.every(e=>!e.s||this.seen.has(e.id))}start(e=null){let t=this.app;if(this.quiz=null,document.body.classList.remove("xp-quiz"),t.mode="explore",t.world.clear(),t.sim.reset({x:0,z:0,hookY:Wx}),t.crane.rig.visible=!0,t.crane.update(t.simState(),0),t.showScreen(null),Oe("#hud").classList.add("hidden"),Oe("#explore").classList.remove("hidden"),this.snap=!0,this.layoutKey=null,e===null){this.overview();return}this.select(Math.max(0,Ke.findIndex(n=>n.id===e)))}exit(e){let t=this.app;t.closeQuizInvite(),Oe("#explore").classList.add("hidden"),document.body.classList.remove("xp-catalog","xp-quiz"),Oe("#xp-label").style.display="none",t.crane.highlight(null),t.crane.rig.visible=!1,Oe("#xp-whole").hidden=!0,Xu(t.camera,$c,innerWidth/innerHeight),this.idx=-1,t.mode="menu",t.showScreen("#menu"),e&&t.selectTab(e)}catalog(){return!document.body.classList.contains("xp-quiz")&&!document.body.classList.contains("mobile")&&window.innerWidth>1e3}overview(){this.idx=-1,this.app.crane.highlight(null),this.viewMode="iso",Oe("#xp-label").style.display="none",Hn(".xp-detail").forEach(e=>e.remove()),Hn(".xp-item").forEach(e=>e.classList.remove("active")),this.syncProgress(),this.catalog()&&(this.syncViewBtns(),this.fillSheet()),this.aim()}select(e){this.hideLabel=!1;let t=Ke.length;this.idx=(e+t)%t;let n=Ke[this.idx];this.app.crane.highlight(n.id),this.viewMode=n.id==="pont"?"iso":"proche",Oe("#xp-label").textContent=n.n,Hn(".xp-detail").forEach(a=>a.remove()),Hn(".xp-item").forEach(a=>a.classList.toggle("active",+a.dataset.part===this.idx)),document.body.classList.contains("xp-quiz")||this.markSeen(n);let r=Oe(".xp-item.active");if(this.catalog()){this.syncProgress(),this.applyView(),this.fillSheet(),r&&requestAnimationFrame(()=>r.scrollIntoView({block:"nearest"}));return}if(r){let a=document.createElement("div");a.className="xp-detail",a.innerHTML=`<h4>\xC0 quoi \xE7a sert</h4><p>${es(n.d)}</p><div class="xp-safe"><h4>\u26A0 S\xE9curit\xE9</h4><p>${es(n.r)}</p></div>`,r.after(a),requestAnimationFrame(()=>{r.scrollIntoView({block:"nearest"}),a.scrollIntoView({block:"nearest"})})}this.aim(),this.syncProgress()}say(){this.idx>=0&&this.app.speakPage(Gc(Ke[this.idx]))}markSeen(e){if(this.seen.has(e.id))return;this.seen.add(e.id),this.app.store.set("partsSeen",[...this.seen]);let t=Oe(`.xp-item[data-part="${Ke.indexOf(e)}"]`);t&&t.classList.add("seen"),this.syncProgress(),this.app.settings.student&&this.app.syncSteps(),e.s&&this.allKeySeen()&&setTimeout(()=>{this.app.mode==="explore"&&!this.quiz&&this.app.inviteQuiz(Oe("#explore"),"xq-start","discover")},1200)}setView(e){this.viewMode=e,this.applyView()}applyView(){this.syncViewBtns(),this.aim()}syncViewBtns(){Hn("#xp-view [data-view]").forEach(e=>e.classList.toggle("on",e.dataset.view===this.viewMode))}layoutCatalog(){let e=this.app.mode==="explore"&&this.catalog();document.body.classList.toggle("xp-catalog",e);let t=this.wasCatalog;if(this.wasCatalog=e,!e){t&&(["#xp-right","#xp-sheet","#xp-view","#xp-foot","#xp-top"].forEach(E=>{let R=Oe(E);R&&["left","top","width","height"].forEach(I=>R.style.removeProperty(I))}),this.layoutKey=null);return}let n=window.innerWidth,s=window.innerHeight,r=12,a=this.app.navWidth(),o=this.app.uiScale||1,l=`${n}x${s}x${a}x${o}`;if(l===this.layoutKey)return;this.layoutKey=l;let c=Math.round(48*o),h=Math.round(22*o),u=Math.round(18*o),f=a+c,p=n-f-c,g=(E,R,I,b,y)=>{let L=Oe(E);L&&Object.assign(L.style,{left:`${R}px`,top:`${I}px`,width:`${b}px`,height:`${y}px`})},x=Oe("#xp-top");Object.assign(x.style,{left:`${f/o}px`,top:`${h/o}px`,width:`${p/o}px`,height:"auto"});let m=Math.round(x.getBoundingClientRect().height),d=h+r+m,S=s-d-u,w=Math.round(p*.6),v=p-w-r,C=Math.round((S-r)*.68);g("#xp-sheet",f,d,v,C),g("#xp-view",f+v+r,d,w,C),g("#xp-foot",f,d+C+r,p,S-C-r),requestAnimationFrame(()=>this.fitSheet()),document.fonts&&document.fonts.ready.then(()=>this.fitSheet())}fillSheet(){let e=Oe("#xp-sheet"),t=Oe("#xp-foot"),n=Ke[this.idx],s=`<div class="xs-nav"><div class="xs-pn"><button data-act="xp-prev" aria-label="Pi\xE8ce pr\xE9c\xE9dente">${Lt("back")} Pr\xE9c\xE9dente</button><span>${zn(Oe("#xp-count").textContent)}</span><button data-act="xp-next" class="primary" aria-label="Pi\xE8ce suivante">Suivante ${Lt("forward")}</button></div></div>`;n?(e.innerHTML=`<div class="xs-ref">R\xE9f. ${this.ref.get(this.idx)} \xB7 ${zn($s[n.g])}${n.s?' \xB7 <span class="star">\u2605</span> Pi\xE8ce essentielle':""}</div>
      <h2>${zn(n.n)}</h2><h4>Fonction</h4><p>${es(n.d)}</p>`,t.innerHTML=`<div class="xs-row"><div class="xs-text xs-safe"><h4>\u26A0 S\xE9curit\xE9</h4><p>${es(n.r)}</p></div>${s}</div>`):(e.innerHTML=`<div class="xs-ref">Catalogue des pi\xE8ces</div><h2>Le pont roulant bipoutre</h2>${Ka.slice(0,3).map(a=>`<p>${es(a)}</p>`).join("")}`,t.innerHTML=`<div class="xs-row"><div class="xs-text"><h4>Pr\xE9sentation</h4>${Ka.slice(3).map(a=>`<p>${es(a)}</p>`).join("")}<p>Choisissez une cat\xE9gorie en haut de l'\xE9cran, puis passez d'une pi\xE8ce \xE0 l'autre avec <b>Suivante</b>. Vous pouvez aussi cliquer sur une pi\xE8ce du pont : elle s'\xE9claire.</p></div>${s}</div>`);let r=Oe("#xp-foot .xs-row");r&&this.sideEl&&r.prepend(this.sideEl),this.fitSheet()}fitSheet(){if(document.body.classList.contains("xp-catalog"))for(let e of[Oe("#xp-sheet"),Oe("#xp-foot")]){if(!e)continue;e.style.fontSize="";let t=e.querySelector(".xs-nav");t&&(t.style.fontSize="");let n=parseFloat(getComputedStyle(e).fontSize),s=()=>{if(e.scrollHeight>e.clientHeight+1)return!0;let l=e.getBoundingClientRect().bottom-parseFloat(getComputedStyle(e).paddingBottom)*.5;return[...e.querySelectorAll("p, h2, h4, .xs-text")].some(c=>c.scrollHeight>c.clientHeight+1||c.getBoundingClientRect().bottom>l+1)};if(!s())continue;let r=n*.65,a=n;for(let l=0;l<7;l++){let c=(r+a)/2;e.style.fontSize=c+"px",s()?a=c:r=c}e.style.fontSize=r+"px";let o=e.querySelector(".xs-nav");o&&(o.style.fontSize=n*.8+"px")}}startQuiz(){this.app.closeQuizInvite(),document.body.classList.add("xp-quiz"),document.body.classList.remove("xp-catalog"),this.layoutKey=null;let t=Vc(Ke.filter(n=>n.s&&n.id!=="pont")).slice(0,10);this.quiz={pool:t,k:0,good:0},this.askQuiz()}askQuiz(){let e=this.quiz;if(e.k>=e.pool.length){let s=Math.round(e.good/e.pool.length*100);s>=80&&this.app.progressSet("partsQuiz"),Oe("#xq-body").innerHTML=`<div class="xq-head">Quiz en classe \xB7 Identification des pi\xE8ces</div>
        <h2>R\xE9sultat de la classe</h2><div class="rep-score">${e.good}<small> / ${e.pool.length}</small></div>
        <p class="quiz-verdict ${s>=80?"good":"bad"}">${s>=80?"\u2714 Objectif atteint":"\u21BA Objectif pas encore atteint"} (${s} %).</p>
        <div class="modal-actions"><button id="xq-again">Recommencer</button><button id="xq-end" class="primary">Terminer</button></div>`,Oe("#xq-again").onclick=()=>this.startQuiz(),Oe("#xq-end").onclick=()=>{this.quiz=null,document.body.classList.remove("xp-quiz"),this.layoutKey=null,this.overview()};return}let t=e.pool[e.k];this.select(Ke.indexOf(t)),Oe("#xp-label").style.display="none",this.hideLabel=!0;let n=Vc([t,...Vc(Ke.filter(s=>s!==t&&s.id!=="pont")).slice(0,3)]);Oe("#xq-body").innerHTML=`<div class="xq-head">Quiz en classe \xB7 Question ${e.k+1} / ${e.pool.length} \xB7 Score : ${e.good}</div>
      <p class="xq-q">Quelle est la pi\xE8ce allum\xE9e en bleu ?</p>
      <div class="xq-opts quiz-a">${n.map(s=>`<button data-xq="${Ke.indexOf(s)}">${zn(s.n)}</button>`).join("")}</div><div id="xq-fb"></div>`,Hn("#xq-body [data-xq]").forEach(s=>s.addEventListener("click",()=>{if(e.answered===e.k)return;e.answered=e.k;let r=+s.dataset.xq===Ke.indexOf(t);r&&e.good++,Hn("#xq-body [data-xq]").forEach(a=>{+a.dataset.xq===Ke.indexOf(t)&&a.classList.add("right")}),r||s.classList.add("wrong"),Oe("#xq-body .xq-opts").classList.add("answered"),this.hideLabel=!1,Oe("#xq-fb").innerHTML=`<div class="quiz-e">${r?'<b class="good">Bonne r\xE9ponse.</b>':`<b class="bad">C'est : ${zn(t.n)}.</b>`} ${es(t.d)}</div>
        <div class="modal-actions"><button class="primary" id="xq-next">Suivante \u25B6</button></div>`,Oe("#xq-next").onclick=()=>{e.k++,this.askQuiz()}}))}frameInfo(){let e=this.app.crane,t=new $t;e.root.updateMatrixWorld(!0),e.hookBlock.updateMatrixWorld(!0),e.rig.updateMatrixWorld(!0);let n=this.idx>=0?Ke[this.idx].id:"pont",s=Gx[n]||{},r=[];if(this.focusList=[],n==="pont")t.expandByObject(e.bridge),t.expandByObject(e.hookBlock),t.expandByObject(e.rig);else if(s.box==="pendant"||s.box==="button")r=e.parts.boite.concat(e.parts.urgence),t.expandByObject(e.pendantBox),s.box==="button"&&(t.makeEmpty(),e.parts.urgence.forEach(a=>t.expandByObject(a)),t.expandByScalar(.06)),this.focusList=s.box==="button"?e.parts.urgence:e.parts.boite.slice(1);else{r=e.parts[n]||[];let a=s.focus?r.filter(o=>s.focus(o,e)):r;if(this.focusList=a,a.forEach(o=>t.expandByObject(o)),s.clipX){let o=e.bridge.position.x;t.min.x=Math.max(t.min.x,o-s.clipX),t.max.x=Math.min(t.max.x,o+s.clipX)}}return{box:t.isEmpty()?null:t,own:new Set(r),id:n,V:s,list:this.focusList}}viewRect(){let e=document.body.classList.contains("xp-catalog"),t=e?Oe("#xp-view").getBoundingClientRect():{left:0,top:0,width:innerWidth,height:innerHeight},n=e?Nc(["#xp-view .xv-views","#xp-view .xv-hint"]):Nc(["#xp-right","#side-nav","#m-tabbar"]),s=qu({left:t.left,top:t.top,width:t.width,height:t.height},n),r=6;return{base:t,rect:{left:s.left-t.left+r,top:s.top-t.top+r,width:Math.max(40,s.width-2*r),height:Math.max(40,s.height-2*r)},abs:s}}aim(){var S,w,v,C;let e=this.app,t=e.crane,{box:n,own:s,id:r,V:a,list:o}=this.frameInfo();if(!n)return;let{base:l,rect:c}=this.viewRect();this.layoutKey2=`${Math.round(l.width)}x${Math.round(l.height)}:${Math.round(c.width)}x${Math.round(c.height)}`;let h=n.getCenter(new A),u=l.height/2/Math.tan(vr.degToRad($c)/2),f=this.viewMode==="proche"&&r!=="pont",p,g,x;f?{yaw:p,pitch:g,fill:x}={yaw:(S=a.yaw)!=null?S:St,pitch:(w=a.pitch)!=null?w:.2,fill:(v=a.fill)!=null?v:.5}:([p,g]=nd[this.viewMode]||nd.iso,x=r==="pont"?qx.fill:Math.min(.6,((C=a.fill)!=null?C:.5)+.05));let m=(E,R)=>{let I=1;for(let b=0;b<4&&(I=Math.max(.35,Gs(n,h,Ci(E,R),u,c.width,c.height,x)),!!(f&&a.eye!==void 0));b++)R=Rr(Math.asin(Rr((a.eye-h.y)/I,-1,1)),-.85,.6);return{yaw:E,pitch:R,dist:I}},d=m(p,g);if(f){let E=[];e.scene.traverse(P=>{P.isMesh&&P.visible&&P.material&&!P.material.transparent&&!P.material.isMeshBasicMaterial&&E.push(P)});let R=[],I=Math.max(1,Math.ceil(o.length/10)),b=new $t,y=new A;for(let P=0;P<o.length;P+=I){b.setFromObject(o[P]),b.getCenter(y),R.push(y.clone());for(let B of[0,3,5,6])R.push(new A(B&1?b.max.x:b.min.x,B&2?b.max.y:b.min.y,B&4?b.max.z:b.min.z).lerp(y,.25))}R.length||R.push(h.clone());let L=P=>h.clone().addScaledVector(Ci(P.yaw,P.pitch),-P.dist),z=-1;for(let[P,B]of[[0,0],[.3,0],[-.3,0],[0,.25],[.55,0],[-.55,0],[.3,.25],[-.3,.25],[0,-.25]]){let q=m(p+P,Rr(g+B,-1,1.2)),F=Yu(L(q),R,s,E),X=F-Math.abs(P)*.1-Math.abs(B)*.1;if(X>z+1e-6&&(z=X,d=q,this.lastVisible=F),X>=.999)break}}Object.assign(this.orbit,d),this.orbit.target.copy(h),this.goalDist=d.dist,this.size=n.getSize(new A).length(),window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches&&(this.snap=!0)}probe(){let e=this.app.camera,{box:t}=this.frameInfo();if(!t)return null;let{base:n,abs:s}=this.viewRect();e.updateMatrixWorld();let r=u=>(u.project(e),[n.left+(u.x*.5+.5)*n.width,n.top+(-u.y*.5+.5)*n.height]),a=r(t.getCenter(new A)),o=1e9,l=-1e9,c=1e9,h=-1e9;for(let u=0;u<8;u++){let[f,p]=r(new A(u&1?t.max.x:t.min.x,u&2?t.max.y:t.min.y,u&4?t.max.z:t.min.z));o=Math.min(o,f),l=Math.max(l,f),c=Math.min(c,p),h=Math.max(h,p)}return{center:a.map(Math.round),zone:[s.left,s.top,s.width,s.height].map(Math.round),share:+Math.max((l-o)/s.width,(h-c)/s.height).toFixed(2),visible:this.viewMode==="proche"&&this.lastVisible!==void 0?+this.lastVisible.toFixed(2):1}}bindPointer(){let e=this.app.renderer.domElement,t=null,n=new Map,s=r=>{let a=this.goalDist||this.orbit.dist,o=this.size||5;this.orbit.dist=Rr(this.orbit.dist*r,Math.max(.25,Math.min(a*.35,o*.6)),Math.max(a*3,8))};e.addEventListener("pointerdown",r=>{this.app.mode==="explore"&&(n.set(r.pointerId,[r.clientX,r.clientY]),t={x:r.clientX,y:r.clientY,moved:0})}),window.addEventListener("pointercancel",r=>{n.delete(r.pointerId),t=null}),window.addEventListener("pointermove",r=>{if(!t||this.app.mode!=="explore")return;if(n.has(r.pointerId)){let l=[...n.values()];if(n.set(r.pointerId,[r.clientX,r.clientY]),n.size>=2){let c=[...n.values()],h=Math.hypot(l[0][0]-l[1][0],l[0][1]-l[1][1]),u=Math.hypot(c[0][0]-c[1][0],c[0][1]-c[1][1]);h>10&&u>10&&s(h/u),t.moved+=99,t.x=r.clientX,t.y=r.clientY;return}}let a=r.clientX-t.x,o=r.clientY-t.y;t.moved+=Math.abs(a)+Math.abs(o),t.x=r.clientX,t.y=r.clientY,this.orbit.yaw-=a*.006,this.orbit.pitch=Rr(this.orbit.pitch+o*.005,-.6,1.35)}),window.addEventListener("pointerup",r=>{n.delete(r.pointerId),t&&t.moved<6&&this.app.mode==="explore"&&!this.quiz&&this.pick(r),t=null}),e.addEventListener("wheel",r=>{this.app.mode==="explore"&&s(r.deltaY>0?1.1:.9)},{passive:!0})}pick(e){let t=this.app,n=document.body.classList.contains("xp-catalog")?Oe("#xp-view").getBoundingClientRect():{left:0,top:0,width:innerWidth,height:innerHeight},s=new Re((e.clientX-n.left)/n.width*2-1,-((e.clientY-n.top)/n.height)*2+1);if(Math.abs(s.x)>1||Math.abs(s.y)>1)return;let r=new Ds;r.setFromCamera(s,t.camera);let a=[],o=new Map;for(let[u,f]of Object.entries(t.crane.parts))for(let p of f)a.push(p),o.set(p,u);let l=r.intersectObjects(a,!1)[0];if(!l)return;let c=o.get(l.object),h=Ke.findIndex(u=>u.id===c);h>=0&&(this.filter==="key"&&!Ke[h].s&&this.setFilter("all"),this.select(h),this.say())}update(e){let t=this.cam,n=this.orbit,s=this.snap?1:Math.min(1,e*5);this.snap=!1;let r=n.yaw-t.yaw;for(;r>Math.PI;)r-=2*Math.PI;for(;r<-Math.PI;)r+=2*Math.PI;t.yaw+=r*s,t.pitch+=(n.pitch-t.pitch)*s,t.dist=Math.exp(Math.log(t.dist)+(Math.log(n.dist)-Math.log(t.dist))*s),t.target.lerp(n.target,s);let a=this.app.camera;this.layoutCatalog();let{base:o,rect:l}=this.viewRect();`${Math.round(o.width)}x${Math.round(o.height)}:${Math.round(l.width)}x${Math.round(l.height)}`!==this.layoutKey2&&this.aim(),Wu(a,o.width,o.height,l,$c);let h=t.target;a.position.set(h.x+Math.sin(t.yaw)*Math.cos(t.pitch)*t.dist,h.y+Math.sin(t.pitch)*t.dist,h.z+Math.cos(t.yaw)*Math.cos(t.pitch)*t.dist),a.position.y<.3&&(a.position.y=.3),a.lookAt(h),a.updateMatrixWorld();let u=Oe("#xp-whole"),f=this.idx>=0&&Ke[this.idx].id!=="pont"&&!this.quiz;if(u.hidden===f&&(u.hidden=!f),f){let S=this.viewRect().abs;u.style.left=`${Math.round(S.left+8)}px`,u.style.top=`${Math.round(S.top+8)}px`}let p=Oe("#xp-label");if(this.idx<0||this.hideLabel||Ke[this.idx].id==="pont"){p.style.display="none";return}let g=this.frameInfo().box;if(!g)return;let x=g.getCenter(new A),m=new A(x.x,g.max.y,x.z).project(a),d=document.body.classList.contains("xp-catalog")?Oe("#xp-view").getBoundingClientRect():{left:0,top:0,width:innerWidth,height:innerHeight};p.style.left=`${d.left+(m.x*.5+.5)*d.width}px`,p.style.top=`${d.top+(-m.y*.5+.5)*d.height}px`,p.style.display=m.z<1&&Math.abs(m.x)<.98&&Math.abs(m.y)<.98?"block":"none"}};function Cr(i){return String(i||"").replace(/\*\*/g,"").replace(/[\u{1F000}-\u{1FFFF}\u{2190}-\u{21FF}\u{2300}-\u{27BF}\u{2B00}-\u{2BFF}\u{FE0F}]/gu,"").replace(/≈/g,"environ").replace(/ /g," ").replace(/\s+/g," ").trim()}function eo(i){return i.replace(/\s*\((?:RSST|CSA|art\.|article)[^)]*\)/gi,"").replace(/\b([Pp])lus (?=(?:votre|vos|le|la|les|l'|on|vous|il|elle|ils|elles|haut|bas|lourd|lourde|vite|loin|longue|long|grande|grand|forte|fort|stable|instable)\b)/g,"$1lu ").replace(/(\d)\s*km\/h/g,"$1 kilom\xE8tres-heure").replace(/(\d)\s*m\/s²/g,"$1 m\xE8tres par seconde carr\xE9e").replace(/(\d)\s*(kg|cm|mm|m)(?![\wÀ-ÿ])/g,(e,t,n)=>`${t} ${{kg:"kilos",cm:"centim\xE8tres",mm:"millim\xE8tres",m:"m\xE8tres"}[n]}`).replace(/(?<![\wÀ-ÿ])[A-ZÀÂÇÉÈÊËÎÏÔÛÙÜ]{2,}(?![\wÀ-ÿ])/g,e=>/^(RSST|CSA|ÉPI|SIMDUT|CNESST)$/.test(e)?e:e.toLowerCase()).replace(/…/g,".")}function to(i){let e=eo(Cr(i)),t=2166136261;for(let n=0;n<e.length;n++)t^=e.charCodeAt(n),t=Math.imul(t,16777619)>>>0;return t.toString(16).padStart(8,"0")}var Xx=1.1;var id="assets/voix/";function qc(i){if(!/^fr/i.test(i.lang))return-1;let e=0;return/natural|neural|online/i.test(i.name)?e+=20:/google/i.test(i.name)&&(e+=10),/fr[-_]CA/i.test(i.lang)&&(e+=5),i.localService&&(e+=1),e}var no=class{constructor(){var e,t;if(this.synth=typeof window!="undefined"&&window.speechSynthesis?window.speechSynthesis:null,this.enabled=!0,this.voice=null,this.current=null,this.pending=null,this.queue=[],this.rate=1,this.paused=!1,this.onchange=null,this.audio=typeof Audio!="undefined"?new Audio:null,this.audio&&(this.audio.preload="auto"),this.synth){let n=()=>{let s=this.synth.getVoices().filter(r=>qc(r)>=0).sort((r,a)=>qc(a)-qc(r));this.voice=s[0]||null};n(),(t=(e=this.synth).addEventListener)==null||t.call(e,"voiceschanged",n)}}get recordings(){return typeof window!="undefined"&&window.VOIX||{}}get recordedCount(){return Object.keys(this.recordings).length}hasRecording(e){return!!this.recordings[to(e)]}get available(){return!!this.audio||!!this.synth}get speaking(){return!!(this.current||this.pending||this.queue.length)}clean(e){return Cr(e)}prepare(e=[]){if(!(!this.enabled||typeof Audio=="undefined"))for(let t of e){let n=to(t);if(this.recordings[n]){let s=new Audio;s.preload="auto",s.src=id+n+".mp3"}}}say(e,t=!1){if(!this.enabled)return;let n=Cr(e);if(n){if(t&&this.stop(),this.current){this.pending=n;return}this.start(n)}}sayAll(e){if(!this.enabled)return;let t=e.map(n=>Cr(n)).filter(Boolean);t.length&&(this.stop(),this.queue=t.slice(1),this.start(t[0]))}setRate(e){this.rate=e,this.audio&&(this.audio.playbackRate=e)}changed(){this.onchange&&this.onchange()}start(e){let t={};this.current=t,this.paused=!1,this.changed();let n=()=>{if(this.current===t)if(this.current=null,this.pending){let r=this.pending;this.pending=null,this.start(r)}else this.queue.length?this.start(this.queue.shift()):this.changed()},s=to(e);if(this.audio&&this.recordings[s]){let r=()=>{this.current===t&&this.speakWeb(e,n)};this.audio.onended=n,this.audio.onerror=r,this.audio.src=id+s+".mp3",this.audio.playbackRate=this.rate,this.audio.defaultPlaybackRate=this.rate,this.audio.play().catch(r);return}this.speakWeb(e,n)}speakWeb(e,t){if(!this.synth){t();return}let n=this.current,s=eo(e).match(/[^.!?…:;]+[.!?…:;]*\s*/g)||[eo(e)],r=()=>{if(this.current!==n)return;let a=s.shift();if(!a||!a.trim()){s.length?r():t();return}let o=new SpeechSynthesisUtterance(a.trim());o.lang=this.voice?this.voice.lang:"fr-CA",this.voice&&(o.voice=this.voice),o.rate=Xx*this.rate,o.onend=()=>s.length?r():t(),o.onerror=t,this.synth.speak(o)};r()}stop(){let e=!!this.current;this.pending=null,this.queue=[],this.current=null,this.paused=!1,this.synth&&this.synth.cancel(),this.audio&&(this.audio.onended=null,this.audio.onerror=null,this.audio.pause()),e&&this.changed()}pause(){!this.current||this.paused||(this.paused=!0,this.audio&&!this.audio.paused&&this.audio.pause(),this.synth&&this.synth.speaking&&this.synth.pause(),this.changed())}resume(){this.paused&&(this.paused=!1,this.audio&&this.audio.src&&this.audio.paused&&this.current&&this.audio.play().catch(()=>{}),this.synth&&this.synth.resume(),this.changed())}setEnabled(e){this.enabled=e,e||this.stop()}};var io=7,sd=50,Yx=140,rd=-.07,ad=30,Lr=5,Zx=15,Jx=Math.PI/180,jx=i=>i<=0?0:i>=1?1:i*i*(3-2*i),Wc=(i,e,t)=>i+(e-i)*t,ci=[{k:"ov",d:22},{k:"tr",d:Lr},{k:"trolley",d:9},{k:"tr",d:Lr},{k:"ov",d:18},{k:"tr",d:Lr},{k:"hook",d:8},{k:"tr",d:Lr},{k:"pendant",d:8},{k:"tr",d:Lr}],od={trolley:{pitch:.42,fill:.62,spin:.25},hook:{pitch:.06,fill:.5,spin:.25},pendant:{pitch:.05,fill:.55,spin:.2}},so=class{constructor(e){this.app=e,this.cam=new Ot(ad,1,.1,160),this.cam.layers.set(io),this.angle=2.15,this.shot=0,this.st=0,this.zoom=1,this.userPitch=0,this.userT=0,this.ready=!1,this.failed=!1,this.rigOn=!1}el(){return document.getElementById("home-3d")}active(){let e=this.app,t=this.el(),n=document.getElementById("tab-home");return!this.failed&&e.mode==="menu"&&n&&n.classList.contains("active")&&t&&t.parentElement.offsetParent!==null&&getComputedStyle(t.parentElement).display!=="none"&&!document.hidden}setup(){let e=this.app,t=e.crane;for(let a of[t.bridge,t.hookBlock,t.rig,...t.ropes])a.traverse(o=>o.layers.enable(io));e.scene.traverse(a=>{a.isLight&&a.layers.enable(io)});let n=document.createElement("canvas");n.width=n.height=128;let s=n.getContext("2d"),r=s.createRadialGradient(64,64,4,64,64,64);r.addColorStop(0,"rgba(0,0,0,.30)"),r.addColorStop(.55,"rgba(0,0,0,.12)"),r.addColorStop(1,"rgba(0,0,0,0)"),s.fillStyle=r,s.fillRect(0,0,128,128),this.shadow=new de(new Ct(1,1),new It({map:new Ei(n),transparent:!0,depthWrite:!1})),this.shadow.rotation.x=-Math.PI/2,this.shadow.layers.set(io),e.scene.add(this.shadow),this.bind(),this.ready=!0}bind(){let e=this.el();if(!e||this.bound===e)return;this.bound=e;let t=e.parentElement,n=new Map,s=0,r=1,a=null,o=()=>t.classList.contains("live"),l=()=>{this.userT=Zx};t.addEventListener("wheel",u=>{o()&&(u.preventDefault(),l(),this.zoom=Math.min(3,Math.max(.6,this.zoom*Math.exp(-u.deltaY*(u.deltaMode===1?.05:.0015)))))},{passive:!1});let c=()=>{let[u,f]=[...n.values()];return Math.hypot(u.x-f.x,u.y-f.y)};t.addEventListener("pointerdown",u=>{o()&&(n.set(u.pointerId,{x:u.clientX,y:u.clientY}),n.size===2?(s=c(),r=this.zoom,a=null):u.pointerType==="mouse"&&(a={x:u.clientX,y:u.clientY}))}),t.addEventListener("pointermove",u=>{if(n.has(u.pointerId)){if(n.set(u.pointerId,{x:u.clientX,y:u.clientY}),n.size===2&&s>10){l(),this.zoom=Math.min(3,Math.max(.6,r*c()/s));return}a&&(l(),this.angle-=(u.clientX-a.x)*.008,this.userPitch=Math.max(-.35,Math.min(.9,this.userPitch+(u.clientY-a.y)*.005)),a={x:u.clientX,y:u.clientY})}});let h=u=>{n.delete(u.pointerId),s=0,a=null};t.addEventListener("pointerup",h),t.addEventListener("pointercancel",h),t.addEventListener("dblclick",()=>{this.zoom=1,this.userPitch=0,this.userT=0})}measure(e){let t=this.app.crane;t.update(e,0),t.root.updateMatrixWorld(!0),t.hookBlock.updateMatrixWorld(!0),t.rig.position.copy(t.hookPos),t.rig.updateMatrixWorld(!0);let n=new $t().expandByObject(t.bridge).expandByObject(t.hookBlock).expandByObject(t.rig);this.floorY=n.min.y-.25,this.box=n,this.center=n.getCenter(new A);let s=(a,o=0)=>new $t().setFromObject(a).expandByScalar(o),r=new $t;for(let a of t.trolley.children)a!==t.pendant&&!a.isLight&&r.expandByObject(a);this.parts={trolley:r.expandByScalar(.1),hook:s(t.hookBlock,.05),pendant:s(t.pendantBox,.12)},this.fitKey=null,this.key=`${e.x}|${e.z}|${e.hookY}`}pose(e){let t=this.angle;if(e==="ov"||!this.parts[e]){let a=rd,o=.3*this.dist+.7*Gs(this.box,this.center,Ci(t,a),this.f,this.w,this.h,.88);return{t:this.center,pitch:a,dist:o}}let n=od[e],s=this.parts[e],r=s.getCenter(new A);return{t:r,pitch:n.pitch,dist:Gs(s,r,Ci(t,n.pitch),this.f,this.w,this.h,n.fill)}}timeline(e,t){if(t)return this.shot=0,this.st=0,{p:this.pose("ov"),spin:sd/Yx};this.st+=e,this.st>=ci[this.shot].d&&(this.st-=ci[this.shot].d,this.shot=(this.shot+1)%ci.length);let n=ci[this.shot],s=h=>h==="ov"?1:od[h].spin;if(n.k!=="tr")return{p:this.pose(n.k),spin:s(n.k)};let r=ci[(this.shot+ci.length-1)%ci.length].k,a=ci[(this.shot+1)%ci.length].k,o=jx(this.st/n.d),l=this.pose(r),c=this.pose(a);return{p:{t:l.t.clone().lerp(c.t,o),pitch:Wc(l.pitch,c.pitch,o),dist:Math.exp(Wc(Math.log(l.dist),Math.log(c.dist),o))},spin:Wc(s(r),s(a),o)}}leave(){this.rigOn&&(this.rigOn=!1,this.app.mode!=="explore"&&(this.app.crane.rig.visible=!1))}update(e,t){if(!this.active()){this.leave();return}let n=this.app,s=n.crane,r=n.renderer;try{this.ready||this.setup();let a=n.simState();(!this.center||this.key!==`${a.x}|${a.z}|${a.hookY}`)&&this.measure(a),s.rig.visible=!0,this.rigOn=!0;let o=window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches;if(s.beaconOn=!1,s.update(a,t),this.acc=(this.acc||0)+e,this.acc<1/30&&this.el().parentElement.classList.contains("live"))return;let l=Math.min(.1,this.acc);this.acc=0;let c=this.el(),h=c.getBoundingClientRect(),u=r.getPixelRatio(),f=Math.max(40,Math.round(h.width)),p=Math.max(40,Math.round(h.height));if(p>innerHeight||f>innerWidth)return;(c.width!==Math.round(f*u)||c.height!==Math.round(p*u))&&(c.width=Math.round(f*u),c.height=Math.round(p*u));let g=this.cam;g.aspect=f/p;let x=`${f}x${p}|${this.key}`;if(this.fitKey!==x){this.w=f,this.h=p,this.f=p/2/Math.tan(ad*Jx/2);let P=0;for(let B=0;B<36;B++)P=Math.max(P,Gs(this.box,this.center,Ci(B*Math.PI/18,rd),this.f,f,p,.88));this.dist=P,this.fitKey=x}let m,d;if(this.userT>0)this.userT-=l,m=this.hold||this.pose("ov"),d=0;else{({p:m,spin:d}=this.timeline(l,o)),this.hold=m;let P=1-Math.exp(-l/1.5);this.zoom+=(1-this.zoom)*P,this.userPitch+=(0-this.userPitch)*P}this.angle+=l*d*(Math.PI*2/sd);let S=Math.max(-.5,Math.min(1.2,m.pitch+this.userPitch)),w=m.dist/this.zoom;g.position.copy(m.t).addScaledVector(Ci(this.angle,S),-w),g.lookAt(m.t),g.near=Math.max(.05,w*.02),g.updateProjectionMatrix();let v=s.hookPos;this.shadow.position.set(v.x,this.floorY,v.z),this.shadow.scale.set(5,5,1),this.shadow.visible=w>9;let C=n.scene,E=C.background,R=C.fog;C.background=null,C.fog=null;let I=r.getClearColor(new $e),b=r.getClearAlpha();r.setClearColor(this.paper(),1),r.setViewport(0,0,f,p),r.setScissor(0,0,f,p),r.setScissorTest(!0),r.clear(),r.render(C,g),r.setScissorTest(!1),r.setViewport(0,0,innerWidth,innerHeight),r.setClearColor(I,b),C.background=E,C.fog=R;let y=c.getContext("2d"),L=Math.round(p*u),z=Math.round(f*u);y.drawImage(r.domElement,0,r.domElement.height-L,z,L,0,0,z,L),c.parentElement.classList.add("live")}catch(a){console.warn("Accueil 3D indisponible",a),this.failed=!0;let o=this.el();o&&o.parentElement.classList.remove("live")}}paper(){let e=performance.now();if(this.paperC&&e-this.paperT<1e3)return this.paperC;this.paperT=e;let t=this.el().parentElement,n="rgb(255,255,255)";for(;t;){let r=getComputedStyle(t).backgroundColor;if(r&&!/rgba\(0, 0, 0, 0\)|transparent/.test(r)){n=r;break}t=t.parentElement}let s=n.match(/[\d.]+/g)||[255,255,255];return this.paperC=new $e(`rgb(${Math.round(s[0])},${Math.round(s[1])},${Math.round(s[2])})`),this.paperC}};var Ws="\xA0",ld="(?:km\\/h|m\\/s\xB2|m\\/s|kg|km|cm|mm|m|t|%|\xB0|ans|points?|h|min|s|L|V|Mo|po|pi)",Kx=[[/(\S) :(?=\s|$)/g,`$1${Ws}:`],[/« /g,`\xAB${Ws}`],[/ »/g,`${Ws}\xBB`],[new RegExp(`(\\d) (?=${ld}(?![\\w\xC0-\xFF]))`,"g"),`$1${Ws}`],[new RegExp(`(?<![\\d,.])(\\d{1,3})(\\d{3})(?=${Ws}${ld}(?![\\w\xC0-\xFF]))`,"g"),`$1${Ws}$2`]];function Qx(i){let e=i;for(let[t,n]of Kx)e=e.replace(t,n);return e}var cd=new Set(["SCRIPT","STYLE","TEXTAREA","INPUT","CODE","KBD"]);function ro(i){if(i.nodeType===3){let t=i.parentNode;if(!t||cd.has(t.nodeName))return;let n=i.nodeValue;if(!/[:«»\d]/.test(n))return;let s=Qx(n);s!==n&&(i.nodeValue=s);return}if(i.nodeType!==1||cd.has(i.nodeName))return;let e=document.createTreeWalker(i,NodeFilter.SHOW_TEXT);for(let t=e.nextNode();t;t=e.nextNode())ro(t)}function hd(i=document.body){ro(i),new MutationObserver(t=>{for(let n of t)n.type==="characterData"?ro(n.target):n.addedNodes.forEach(ro)}).observe(i,{childList:!0,subtree:!0,characterData:!0})}var D=i=>document.querySelector(i),Ge=i=>[...document.querySelectorAll(i)],Se=i=>String(i).replace(/[&<>"]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[e]),ud=i=>Se(i).replace(/\*\*(.+?)\*\*/g,"<b>$1</b>"),Dn=i=>{let e=[...i];for(let t=e.length-1;t>0;t--){let n=Math.floor(Math.random()*(t+1));[e[t],e[n]]=[e[n],e[t]]}return e},ts=(i,e=1)=>i.toFixed(e).replace(".",","),hi=(i,e,t)=>Math.max(e,Math.min(t,i)),mt={get(i,e){try{let t=localStorage.getItem("pont-"+i);return t===null?e:JSON.parse(t)}catch{return e}},set(i,e){try{localStorage.setItem("pont-"+i,JSON.stringify(e))}catch{}}},dd=i=>[i.t+".",i.d,...i.p].join(" "),fd=(i,e="")=>`<h3>${Se(i.t)}</h3>${i.d?`<p class="th-danger"><span class="th-warn" aria-label="Important">\u26A0</span> <span>${ud(i.d)}</span></p>`:""}<ul>${i.p.map(t=>`<li>${ud(t)}</li>`).join("")}</ul>${e}`,Ii=1/120,pd=["pointerdown","mousedown","touchstart","keydown","click","wheel"],ev=new A,md=new A,zi=[.8,.9,1,1.15,1.3,1.5],Xc=[.8,.9,1,1.15,1.3,1.5],Yc=class{constructor(){this.muted=!1,this.ctx=null}init(){if(!this.ctx)try{let e=window.AudioContext||window.webkitAudioContext;this.ctx=new e,this.master=this.ctx.createGain(),this.master.gain.value=.5,this.master.connect(this.ctx.destination);let t=this.ctx.createOscillator(),n=this.ctx.createBiquadFilter(),s=this.ctx.createGain();t.type="sawtooth",t.frequency.value=70,n.type="lowpass",n.frequency.value=300,s.gain.value=0,t.connect(n),n.connect(s),s.connect(this.master),t.start(),this.motor={o:t,g:s},document.addEventListener("visibilitychange",()=>{this.ctx&&(document.hidden?this.ctx.suspend():this.ctx.resume())})}catch{this.ctx=null}}setMuted(e){this.muted=e,this.master&&(this.master.gain.value=e?0:.5)}tone(e,t,n="square",s=.25,r=0){if(!this.ctx)return;let a=this.ctx.currentTime+r,o=this.ctx.createOscillator(),l=this.ctx.createGain();o.type=n,o.frequency.value=e,l.gain.setValueAtTime(s,a),l.gain.exponentialRampToValueAtTime(.001,a+t),o.connect(l),l.connect(this.master),o.start(a),o.stop(a+t+.05)}horn(){this.tone(440,.6,"square",.18),this.tone(554,.6,"square",.14)}thud(e=1){this.tone(70,.35*e+.1,"sine",.6*e),this.tone(140,.12,"triangle",.25*e)}snap(){this.tone(1800,.08,"square",.2),this.tone(900,.2,"sawtooth",.15,.03)}ding(){this.tone(880,.18,"sine",.2),this.tone(1320,.25,"sine",.15,.12)}buzz(){this.tone(160,.35,"sawtooth",.2)}setMotor(e,t){this.motor&&(this.motor.g.gain.setTargetAtTime(e*.12,this.ctx.currentTime,.08),this.motor.o.frequency.setTargetAtTime(60+e*50+(t?30:0),this.ctx.currentTime,.1))}},Zc=class{constructor(){this.keys=new Set,this.pd=new Set,this.zone=new Map,this.onAction=null,this.enabled=!1,this.device=matchMedia&&matchMedia("(pointer: coarse)").matches?"touch":"kbd",this.padWas=!1,this.onPad=null,this.onMenuA=null,addEventListener("keydown",e=>{if(e.target.closest&&e.target.closest("input, select, textarea"))return;e.repeat||(this.device="kbd");let t=e.key.length===1?e.key.toLowerCase():e.key;if(!(!this.enabled&&t!=="Escape")){if(["ArrowUp","ArrowDown","ArrowLeft","ArrowRight"," "].includes(t)&&e.preventDefault(),!e.repeat){let n={h:"horn",Enter:"rig"," ":"estop",e:"on",c:"camera",Escape:"pause"};n[t]&&this.onAction&&this.onAction(n[t])}this.keys.add(t),e.shiftKey&&this.keys.add("Shift")}}),addEventListener("keyup",e=>{let t=e.key.length===1?e.key.toLowerCase():e.key;this.keys.delete(t),e.shiftKey||this.keys.delete("Shift")}),addEventListener("blur",()=>{this.keys.clear(),this.pd.clear()}),this.padPrev={}}bindPendant(e,t){let n=e.querySelector(".pd-cross");if(e.querySelectorAll("[data-pd]").forEach(a=>{let o=a.dataset.pd,l=["up","down","n","s","e","o"].includes(o);if(a.addEventListener("pointerdown",c=>{if(!(c.pointerType!=="mouse"&&n&&n.contains(a)))if(c.preventDefault(),c.pointerType!=="mouse"&&(this.device="touch"),l){this.pd.add(o),a.classList.add("on"),a.dataset.y0=c.clientY;try{a.setPointerCapture(c.pointerId)}catch{}}else o==="fast"?(this.pd.has("fast")?this.pd.delete("fast"):this.pd.add("fast"),a.classList.toggle("on",this.pd.has("fast"))):t({estop:"estop",on:"on",horn:"horn",rig:"rig"}[o])}),l){(o==="up"||o==="down")&&a.addEventListener("pointermove",c=>{if(c.pointerType==="mouse"||!this.pd.has(o))return;let h=(c.clientY-+a.dataset.y0)*(o==="up"?-1:1);h>28?this.pd.add("fasth"):h<14&&this.pd.delete("fasth")});for(let c of["pointerup","pointercancel","lostpointercapture"])a.addEventListener(c,()=>{this.pd.delete(o),this.pd.delete("fasth"),a.classList.remove("on")})}}),!n)return;let s=()=>{let a=new Set;this.zone.forEach(o=>o.forEach(l=>a.add(l))),n.querySelectorAll("[data-pd]").forEach(o=>o.classList.toggle("on",a.has(o.dataset.pd))),n.classList.toggle("fast",a.has("fastz"))},r=a=>{let o=n.getBoundingClientRect(),l=a.clientX-(o.left+o.width/2),c=a.clientY-(o.top+o.height/2),h=Math.abs(l),u=Math.abs(c),f=new Set;Math.hypot(l,c)>Math.min(o.width,o.height)*.1&&(u>h*.45&&f.add(c<0?"n":"s"),h>u*.45&&f.add(l>0?"e":"o"),Math.max(h/(o.width/2),u/(o.height/2))>1.12&&f.add("fastz")),this.zone.set(a.pointerId,f),s()};n.addEventListener("pointerdown",a=>{if(a.pointerType!=="mouse"){a.preventDefault(),this.device="touch";try{n.setPointerCapture(a.pointerId)}catch{}r(a)}}),n.addEventListener("pointermove",a=>{this.zone.has(a.pointerId)&&r(a)});for(let a of["pointerup","pointercancel","lostpointercapture"])n.addEventListener(a,o=>{this.zone.delete(o.pointerId)&&s()})}read(){let e=this.keys,t=new Set(this.pd);this.zone.forEach(c=>c.forEach(h=>t.add(h)));let n=(...c)=>c.some(h=>e.has(h)),s=(n("ArrowUp","w")||t.has("n")?1:0)-(n("ArrowDown","s")||t.has("s")?1:0),r=(n("ArrowRight","d")||t.has("e")?1:0)-(n("ArrowLeft","a")||t.has("o")?1:0),a=(n("r")||t.has("up")?1:0)-(n("f")||t.has("down")?1:0),o=e.has("Shift")||t.has("fast")||t.has("fastz")||t.has("fasth"),l=navigator.getGamepads?[...navigator.getGamepads()].find(c=>c&&c.connected):null;if(!!l!==this.padWas&&(this.padWas=!!l,this.onPad&&this.onPad(!!l)),l){let c=v=>l.axes[v]||0,h=c(0),u=c(1),f=Math.hypot(h,u),p=f>.15?Math.min(1,(f-.15)/.75)/f:0,g=c(3),x=Math.abs(g)>.15?Math.min(1,(Math.abs(g)-.15)/.75):0,m=v=>!!(l.buttons[v]&&l.buttons[v].pressed),d=(m(12)?1:0)-(m(13)?1:0)||-u*p,S=(m(15)?1:0)-(m(14)?1:0)||h*p;(d||S||x||l.buttons.some(v=>v&&v.pressed))&&(this.device="pad"),s=s||d,r=r||S,a=a||-Math.sign(g)*x,o=o||l.buttons[7]&&l.buttons[7].value>.5;let w={0:"horn",1:"estop",2:"rig",3:"camera",8:"on",9:"pause"};for(let[v,C]of Object.entries(w)){let E=m(+v);E&&!this.padPrev[v]&&this.onAction&&(this.enabled||C==="pause"?this.onAction(C):+v==0&&this.onMenuA&&this.onMenuA()),this.padPrev[v]=E}}return this.enabled?{bridge:s,trolley:r,hoist:a,fast:o}:{bridge:0,trolley:0,hoist:0,fast:!1}}},Jc=class{constructor(){this.settings=Object.assign({inspection:!0,sound:!0,quality:"high",pass:75,scale:"auto",narration:!0,narrSlides:!1,student:!1},mt.get("settings",{})),this.store=mt,this.EXERCISES=br,this.DEMOS=pt,this.PARTS=Ke,this.mode="menu",this.camIdx=0,this.progress=mt.get("progress",{})||{},this.best=mt.get("best",{})||{},this.settings.drive||(this.settings.drive="initiation"),this.sfx=new Yc,this.sfx.setMuted(!this.settings.sound),this.narrator=new no,this.narrator.setEnabled(!0),this.input=new Zc,this.input.onAction=t=>this.action(t),this.input.onPad=t=>this.flash(t?"Manette connect\xE9e. Bouton Menu \u2630 : pause. Aide : Outils, Manette.":"Manette d\xE9branch\xE9e."),this.input.onMenuA=()=>this.padPrimary(),this.input.bindPendant(D("#pendant"),t=>this.action(t)),this.explorer=new Qa(this),this.home3d=new so(this),this.overview={yaw:.4,pitch:.5,dist:30},this.bindUI(),this.applyLook(),this.applyTouch(),this.buildMenu(),this.phone=Bu(this,{kicker:"Pont roulant",title:"Utilisation s\xE9curitaire du pont roulant",machine:"discover",machineLabel:"Le pont",practice:"ex",practiceTabs:["ex"],slide:t=>{this.mode==="menu"&&this.currentTab==="theory"&&(this.theoryUser=!0,this.showTheorySlide(this.theoryIdx+t))}}),this.applyLook(),this.clock=new Na,this.acc=0,D("#loading").classList.add("hidden"),this.syncNav(),this.need3D=()=>this.init3D();for(let t of pd)addEventListener(t,this.need3D,{capture:!0,passive:!0});let e=()=>{this.step3D()&&setTimeout(e,0)};requestAnimationFrame(()=>setTimeout(e,0)),setTimeout(()=>{this.steps3D||e()},250)}step3D(){if(this.ready3D||this.busy3D)return!1;let e=this.steps3D||(this.steps3D=[()=>{this.initRenderer(),this.explorer.bindPointer()},()=>{this.world=new Ga(this.scene),this.crane=new Va(this.scene),this.crane.addDisconnect(this.scene,et-.32,-Ue-.55,-Math.PI/2)},()=>{this.sim=new Wa(this.world),this.safety=new Xa(this.sim,this.world,(n,s,r)=>this.toast(n,s,r)),this.sim.on((n,s)=>this.onSimEvent(n,s));let t=new Jt().setFromPoints([new A,new A(0,-1,0)]);this.plumb=new Ea(t,new Ia({color:2847641,dashSize:.18,gapSize:.12,transparent:!0,opacity:.9})),this.plumb.computeLineDistances(),this.plumb.visible=!1,this.plumb.frustumCulled=!1,this.scene.add(this.plumb),this.clock.getDelta(),this.loop()}]);this.busy3D=!0;try{e.shift()()}catch(t){console.error(t),e.length=0;let n=D("#loading");n.textContent="Erreur : impossible de d\xE9marrer la formation. La formation exige WebGL. "+t.message,n.classList.remove("hidden")}finally{this.busy3D=!1}if(!e.length){this.ready3D=!0;for(let t of pd)removeEventListener(t,this.need3D,{capture:!0})}return!this.ready3D}init3D(){for(;this.step3D(););}ensure3D(){this.ready3D||this.init3D()}initRenderer(){let e=this.renderer=new _a({antialias:!0,preserveDrawingBuffer:!1});e.setPixelRatio(Math.min(2,window.devicePixelRatio||1)),e.setSize(innerWidth,innerHeight),e.shadowMap.enabled=this.settings.quality!=="low",e.shadowMap.type=hc,e.outputColorSpace=Nt,e.toneMapping=uc,e.toneMappingExposure=1.05,D("#app").appendChild(e.domElement);let t=this.scene=new Ps;t.background=new $e(13226973),t.fog=new ba(13226973,45,110);let n=new Ls(e);t.environment=n.fromScene(new Ha,.04).texture,t.environmentIntensity=.6,t.add(new Da(16777215,8422538,1));let s=new Ua(16777215,1.6);s.position.set(10,26,8),s.castShadow=!0,s.shadow.mapSize.set(2048,2048),Object.assign(s.shadow.camera,{left:-26,right:26,top:14,bottom:-14,near:1,far:70}),s.shadow.bias=-6e-4,t.add(s),this.camera=new Ot(55,innerWidth/innerHeight,.05,200),this.camera.position.set(-18,6,12),this.camera.lookAt(0,4,0),addEventListener("resize",()=>{e.setSize(innerWidth,innerHeight),this.camera.aspect=innerWidth/innerHeight,this.camera.updateProjectionMatrix(),this.settings.scale==="auto"&&this.applyLook(),this.fitHome(),this.fitSlideText(),this.demoPageCheck()});let r=null;e.domElement.addEventListener("pointerdown",a=>{r={x:a.clientX,y:a.clientY}}),addEventListener("pointerup",()=>{r=null}),addEventListener("pointermove",a=>{if(!r||this.mode==="explore")return;let o=this.overview;o.yaw-=(a.clientX-r.x)*.006,o.pitch=hi(o.pitch+(a.clientY-r.y)*.004,.1,1.4),r={x:a.clientX,y:a.clientY}}),e.domElement.addEventListener("wheel",a=>{this.mode!=="explore"&&(this.overview.dist=hi(this.overview.dist*(a.deltaY>0?1.1:.9),8,60))},{passive:!0})}simState(){let e=this.sim;return{x:e.x,z:e.z,hookY:e.hookY,swingX:e.thx,swingZ:e.thz}}loop(){requestAnimationFrame(()=>this.loop());let e=Math.min(.05,this.clock.getDelta()),t=this.clock.elapsedTime;this.mode==="play"?this.updatePlay(e):this.mode==="demo"?this.updateDemo(e):this.input.read(),this.world.update(this.mode==="demo"?0:e),this.crane.beaconOn=this.sim.moving,this.crane.update(this.simState(),t);let n=!!this.sim.hookFall;this.crane.ropes.forEach(s=>{s.visible=!n});for(let s of this.world.loads)s.updateSlings(this.crane.hookPos,(s===this.sim.load,-1));if(this.updatePlumb(),this.mode==="menu"?this.home3d.update(e,t):this.home3d.leave(),this.mode==="explore"?this.explorer.update(e):["play","demo","pause"].includes(this.mode)?this.updateCamera(e):this.mode!=="shot"&&this.idleCamera(t),this.render(),this.mode==="play"||this.mode==="demo"&&!this.demoPaused&&!this.demoRetenir){let s=Math.max(Math.abs(this.sim.vx)/.9,Math.abs(this.sim.vz)/.6,Math.abs(this.sim.vy)/.22);this.sfx.setMotor(Math.min(1,s),Math.abs(this.sim.vy)>.01)}else this.sfx.setMotor(0)}updatePlumb(){let e=this.mode==="play"&&this.sim.assist&&!this.sim.hookFall;if(this.plumb.visible=e,!e)return;let t=this.sim.load&&this.sim.load.lifted?this.sim.load:null,n=this.crane.hookPos,s=t?t.x:n.x,r=t?t.z:n.z,a=t?t.g.position.y:n.y-.25;this.plumb.position.set(s,a,r),this.plumb.scale.set(1,Math.max(.01,a-.02),1)}render(){let e=this.renderer;if(this.mode==="explore"&&document.body.classList.contains("xp-catalog")){let t=D("#xp-view").getBoundingClientRect(),n=innerHeight;e.setScissorTest(!1),e.setViewport(0,0,innerWidth,n),e.setClearColor(16184817,1),e.clear(),e.setViewport(t.left,n-t.bottom,t.width,t.height),e.setScissor(t.left,n-t.bottom,t.width,t.height),e.setScissorTest(!0),e.render(this.scene,this.camera),e.setScissorTest(!1),e.setViewport(0,0,innerWidth,n);return}if(this.mode==="demo"){let t=this.demoFrame();if(t){this.renderDemoFrame(t);return}}this.mode!=="explore"&&this.camera.aspect!==innerWidth/innerHeight&&(this.camera.aspect=innerWidth/innerHeight,this.camera.updateProjectionMatrix()),e.render(this.scene,this.camera)}idleCamera(e){let t=e*.04;this.camera.position.set(Math.sin(t)*22,7.5,Math.cos(t)*16),this.camera.lookAt(0,5.5,0)}updateCamera(e){let t=this.sim,n=this.crane.hookPos,s=this.camera,r=t.load&&t.load.lifted?t.load.g.position:null,a=ev.set(n.x,r?r.y+.4:hi(n.y*.7,1,4.5),n.z),o;if(this.mode==="demo"&&this.demo){let c=this.demo.cam;o=md.set(...c.pos);let h=(this.camLook||(this.camLook=new A)).set(...c.look).lerp(a,.35);this.shake>0&&(this.shake=Math.max(0,this.shake-e),o.y+=(Math.random()-.5)*this.shake*.4),s.position.lerp(o,this.camSnap?1:Math.min(1,e*2)),this.camSnap=!1,s.lookAt(h);return}let l=this.camIdx%3;if(l===0)o=md.set(hi(n.x-8.5,-et-2,et),1.7,hi(n.z+2.5,-Ue+.5,Ue+1.5)),this.opPos=this.opPos||o.clone(),this.opPos.lerp(o,Math.min(1,e*1.2)),s.position.copy(this.opPos),s.lookAt(a);else if(l===1){let c=this.overview;s.position.set(n.x-Math.cos(c.yaw)*Math.cos(c.pitch)*c.dist,1+Math.sin(c.pitch)*c.dist,n.z+Math.sin(c.yaw)*Math.cos(c.pitch)*c.dist),s.lookAt(n.x,2.5,n.z)}else{s.position.set(t.x-.01,22,t.z),s.up.set(1,0,0),s.lookAt(t.x,0,t.z),s.up.set(0,1,0);return}s.up.set(0,1,0)}showScreen(e){Ge(".screen").forEach(t=>t.classList.add("hidden")),e&&D(e).classList.remove("hidden"),e&&e!=="#pause"&&D("#hud").classList.add("hidden"),this.input.enabled=!e&&this.mode==="play",this.syncNav()}syncNav(){let e=["inspection","brief","play","pause","report"].includes(this.mode);document.body.classList.toggle("with-nav",!e),document.body.classList.toggle("in-play",this.mode==="play"||this.mode==="pause"),document.body.classList.toggle("demo",this.mode==="demo"||this.mode==="demo-end")}navWidth(){return!document.body.classList.contains("with-nav")||document.body.classList.contains("phone-ui")?0:D("#side-nav").getBoundingClientRect().right}selectTab(e){if(e==="help"&&this.currentTab!=="help"){let n=this.mode==="explore";this.helpFrom={tab:n?"discover":this.currentTab||"home",xpIdx:n&&this.explorer?this.explorer.idx:-1}}if(!this.unlocked(e)){let n=bn.findIndex(r=>r.tab===e),s=bn.slice(1,n).find(r=>!this.stepReq(r.tab).done);if(s){this.flash(`${Ai(e).practice?"Pratique verrouill\xE9e":"Section verrouill\xE9e"}. Terminez d'abord la section ${s.n}, ${s.title} : ${this.stepReq(s.tab).text}.`);return}}if(this.setNavOpen(!1),e==="demo"&&this.demoPageOn()){(this.mode==="demo"||this.mode==="demo-end")&&(this.demoPick=this.demoPick||this.demo,this.narrator.stop(),this.demoHide()),this.mode==="explore"&&this.explorer.exit(null),this.currentTab=e,Ge(".tabs button[data-tab]").forEach(n=>n.classList.toggle("active",n.dataset.tab===e)),Ge(".tab").forEach(n=>n.classList.toggle("active",n.id==="tab-"+e)),this.syncNavToggle(),this.openDemoPage(),this.quietIntro?this.syncSteps():this.enterStep(e);return}if((this.mode==="demo"||this.mode==="demo-end")&&this.quitDemo(!0),e==="discover"){this.ensure3D(),Ge(".tabs button[data-tab]").forEach(n=>n.classList.toggle("active",n.dataset.tab===e)),this.syncNavToggle(),this.currentTab=e,this.mode!=="explore"&&this.explorer.start(null),this.enterStep(e);return}this.mode==="explore"&&this.explorer.exit(null),this.mode==="quiz"&&(this.mode="menu"),this.mode="menu",this.showScreen("#menu"),this.currentTab=e,Ge(".tabs button[data-tab]").forEach(n=>n.classList.toggle("active",n.dataset.tab===e)),this.syncNavToggle(),Ge(".tab").forEach(n=>n.classList.toggle("active",n.id==="tab-"+e));let t=D(".menu-main");t&&(t.scrollTop=0),this.fitHome(),this.enterStep(e),e==="theory"&&requestAnimationFrame(()=>this.fitSlideText())}enterStep(e){let t=Ai(e);this.stepsSeen=this.stepsSeen||mt.get("stepsSeen",{}),t&&t.n&&(this.stepsSeen[e]=!0,mt.set("stepsSeen",this.stepsSeen)),this.syncSteps(),t&&this.speakPage(e==="home"?Mr:t.voice)}setNavOpen(e){document.body.classList.toggle("nav-open",e);let t=D("#nav-toggle");t&&t.setAttribute("aria-expanded",String(e))}syncNavToggle(){let e=D("#nav-toggle .nt-cur"),t=D(".tabs button.active");e&&t&&(e.innerHTML=t.innerHTML)}stepReq(e){let t=this.progress,n=this.settings.level,s=n==="experimente"&&!!t.placement;if(n==="connais"||s){if(e==="theory")return{done:!!t.theoryQuiz||s,text:`r\xE9ussir le quiz de s\xE9curit\xE9 (80 %)${t.theoryQuiz||s?" \u2714":""}`};if(e==="discover")return{done:!!t.partsQuiz||s,text:`r\xE9ussir le quiz des pi\xE8ces (80 %)${t.partsQuiz||s?" \u2714":""}`};if(e==="demo")return{done:!!t.demosQuiz||s||pt.every(r=>(this.demosSeen||{})[r.id]),text:`r\xE9ussir le quiz de pr\xE9vention ou voir toutes les d\xE9monstrations${t.demosQuiz||s?" \u2714":""}`};if(e==="synth")return{done:!!t.review||s,text:`r\xE9ussir le quiz de r\xE9vision (80 %)${t.review||s?" \u2714":""}`}}return e==="theory"?{done:sn.every(r=>this.theoryRead&&this.theoryRead[r.t])&&!!t.theoryQuiz,text:"voir toutes les vignettes et r\xE9ussir le quiz de s\xE9curit\xE9"}:e==="discover"?{done:this.explorer&&this.explorer.allKeySeen()&&!!t.partsQuiz,text:"voir les pi\xE8ces essentielles et r\xE9ussir le quiz des pi\xE8ces"}:e==="demo"?{done:pt.every(r=>(this.demosSeen||{})[r.id]),text:"voir toutes les d\xE9monstrations"}:e==="synth"?{done:!!t.review,text:"r\xE9ussir le quiz de r\xE9vision"}:e==="ex"?{done:!1,text:""}:{done:!0,text:""}}unlocked(e){if(!this.settings.student)return!0;if(this.settings.level==="experimente")return e!=="ex"||!!this.progress.placement;let t=bn.findIndex(n=>n.tab===e);return bn.slice(1,t).every(n=>this.stepReq(n.tab).done)}progressSet(e){this.progress[e]=!0,mt.set("progress",this.progress),this.syncSteps()}syncSteps(){for(let e of bn){let t=D(`.tabs button[data-tab="${e.tab}"]`);if(!t)continue;let n=e.n&&e.tab!=="home"&&(this.settings.student?this.stepReq(e.tab).done:(this.stepsSeen||{})[e.tab]);t.classList.toggle("done",!!n),t.classList.toggle("visited",!!n),t.classList.toggle("locked",!this.unlocked(e.tab));let s=D(`#course-path li[data-step="${e.tab}"]`);s&&(s.classList.toggle("done",!!n),s.classList.toggle("visited",!!n),s.classList.toggle("locked",!this.unlocked(e.tab)));let r=D(`[data-req="${e.tab}"]`);if(r){let a=this.stepReq(e.tab);r.hidden=!this.settings.student||!a.text,r.innerHTML=a.done?"<b>\u2714 Section termin\xE9e.</b> La section suivante est maintenant ouverte.":`<b>Pour terminer cette section :</b> ${Se(a.text)}.`}}document.body.classList.toggle("student",!!this.settings.student)}resetProgress(){this.progress={},mt.set("progress",{}),this.stepsSeen={},mt.set("stepsSeen",{}),this.theoryRead={},mt.set("theoryRead",{}),this.demosSeen={},mt.set("demosSeen",{}),Ge("#theory .sec-thumb[data-slide]").forEach(e=>e.classList.remove("read")),Ge("[data-demo]").forEach(e=>e.classList.remove("seen","read")),this.explorer&&this.explorer.resetSeen&&this.explorer.resetSeen(),this.syncSteps(),this.flash("Progression remise \xE0 z\xE9ro.")}flash(e){let t=D("#flash");t||(t=document.createElement("div"),t.id="flash",t.setAttribute("role","status"),document.body.appendChild(t)),t.textContent=e,t.classList.add("on"),clearTimeout(this.flashT),this.flashT=setTimeout(()=>t.classList.remove("on"),4200)}speakPage(e){!this.settings.narrSlides||!e||this.narrator.sayAll([e])}syncVoiceBtn(){let e=D("#voice-btn");if(e){let t=!!this.settings.narrSlides;e.classList.toggle("off",!t),e.setAttribute("aria-pressed",String(t)),e.title=t?"Narration activ\xE9e : la voix lit les pages et les diapositives. Cliquez pour la couper.":"Narration coup\xE9e : cliquez pour que la voix lise les pages et les diapositives."}this.narrator&&this.syncNarrCtl()}speakCurrent(){let e=this.currentTab||"home",t=Ai(e);if(this.mode==="menu"&&e==="theory"&&this.theoryIdx!==void 0){this.speakPage(dd(sn[this.theoryIdx]));return}this.speakPage(e==="home"?Mr:t&&t.voice)}buildMenu(){Ge(".app-version").forEach(n=>{n.textContent=`v${Ec}`});let e=n=>`<svg class="sec-ico" aria-hidden="true"><use href="#ic-${n}"/></svg>`;D("#home-fig").innerHTML=`<img src="assets/pont-roulant.webp?v=${Ec}" width="900" height="700" decoding="async" alt="Le pont roulant bipoutre de 5 t utilis\xE9 dans la formation"><canvas id="home-3d" aria-label="Le pont roulant bipoutre de 5 t utilis\xE9 dans la formation, en 3D" role="img"></canvas><span class="hf-wait" aria-hidden="true"></span>`,D("#course-path")&&(D("#course-path").innerHTML=bn.filter(n=>n.tab!=="home").map(n=>`<li data-step="${n.tab}"${n.practice?' class="practice"':""}><button data-goto="${n.tab}">${e(n.icon)}${n.practice?'<span class="p-tag">Pratique</span>':""}<span class="p-step">${n.practice?"":n.n+". "}${n.title}</span><span class="p-goal">${n.goal}</span></button></li>`).join(""));for(let n of bn){let s=D(`#tab-${n.tab} .sec-head`);if(!s)continue;let r=n.practice?"":`<span class="step-num" aria-hidden="true">${String(n.n).padStart(2,"0")}</span>`,a=n.tab==="theory"?'<div class="sec-tools"><button class="sec-reset" id="sec-reset" title="Pour un nouveau groupe, remettre toutes les vignettes \xE0 \xAB non consult\xE9e \xBB"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 12a9 9 0 1 0 3-6.7" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/><path d="M3 4v5h5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>Tout d\xE9cocher</button></div>':"";s.classList.toggle("teal",!!n.n&&n.n%2===0),s.classList.toggle("slim",!!n.practice),s.innerHTML=`${e(n.icon)}${r}<div><h2 class="tab-title">${n.title}</h2><p class="lead">${n.lead}</p><p class="req" data-req="${n.tab}" hidden></p></div>${a}`}let t=D("#sec-reset");t&&t.addEventListener("click",()=>this.resetTheory()),D("#level-row").innerHTML=zc.map(n=>`<button type="button" class="level-btn" role="radio" aria-checked="false" data-level="${n.id}"><b>${Se(n.t)}</b><span>${Se(n.d)}</span></button>`).join(""),Ge("#level-row [data-level]").forEach(n=>n.addEventListener("click",()=>this.setLevel(n.dataset.level))),this.syncLevel(),this.buildTheoryDeck(),this.buildCalc(),this.buildDemoCards(),this.buildExerciseCards(),this.buildSynth(),this.syncSteps(),this.syncVoiceBtn(),this.selectTab("home")}buildTheoryDeck(){this.theoryRead=mt.get("theoryRead",{})||{},D("#theory").innerHTML=`<div class="sec-deck">
      <div class="sec-strip" role="tablist">${sn.map((e,t)=>`<button class="sec-thumb${this.theoryRead[e.t]?" read":""}" role="tab" data-slide="${t}" title="${Se(e.t)}">
        <span class="th-mini">${Ar[e.t]||""}</span><span class="th-word">${Se(e.w)}</span><i class="seen">\u2714</i></button>`).join("")}
        <button class="sec-thumb sec-quiz" data-act="quiz-rules" data-from="theory" title="Quiz de la section : r\xE9viser les r\xE8gles de s\xE9curit\xE9"><span class="th-mini"><svg class="sec-ico" aria-hidden="true"><use href="#ic-quiz"/></svg></span><span class="th-word">Quiz</span><i class="seen">\u2714</i></button></div>
      <div class="sec-slide" id="sec-slide"></div>
    </div>`,Ge("#theory .sec-thumb[data-slide]").forEach(e=>e.addEventListener("click",()=>{this.theoryUser=!0,this.showTheorySlide(+e.dataset.slide)})),this.resetTheory=()=>{this.theoryRead={},mt.set("theoryRead",{}),Ge("#theory .sec-thumb[data-slide]").forEach(e=>e.classList.remove("read")),this.markTheoryRead(sn[this.theoryIdx])},this.showTheorySlide(0)}showTheorySlide(e){let t=sn.length;e=(e+t)%t,this.theoryIdx=e;let n=sn[e],s=D("#sec-slide"),r=n.w==="\xC9lingage"?`<p class="th-more"><button class="sec-link" data-act="calc">Calculateur d'\xE9lingage \u25B8</button></p>`:"",a=n.w==="Signaux";s.classList.toggle("sig-slide",a),s.innerHTML=`${a?this.signalsHTML():`<figure class="th-fig">${Ar[n.t]||""}${n.img?`<figcaption>${Se(n.img)}</figcaption>`:""}</figure>`}
      <div class="sec-text">${fd(n,r)}</div>`,Ge("#theory .sec-thumb[data-slide]").forEach(o=>{let l=+o.dataset.slide===e;o.classList.toggle("on",l),o.setAttribute("aria-selected",String(l))}),a&&this.bindSignals(),this.markTheoryRead(n),requestAnimationFrame(()=>this.fitSlideText()),this.theoryUser&&this.speakPage(dd(n))}fitSlideText(){let e=D("#sec-slide .sec-text");if(!e||e.offsetParent===null)return;let t=D("#sec-slide"),n=()=>{e.style.fontSize="",e.style.removeProperty("--read"),t.style.gridTemplateColumns="",t.classList.remove("fit-fig");let m=t.querySelector("figcaption");m&&(m.style.fontSize="");let d=t.querySelector(".th-svg");d&&(d.style.maxHeight="")};if(innerWidth<=1e3){document.body.classList.remove("sec-stack"),n();return}let s=this.uiScale||1;if(document.body.classList.remove("sec-stack"),t.classList.remove("sec-hug"),innerWidth/s<=700){document.body.classList.add("sec-stack"),n();return}let r=t.classList.contains("sig-slide"),a=t.querySelector(".th-fig"),o=a&&!r&&a.querySelector("figcaption"),l=a&&!r&&a.querySelector(".th-svg");t.style.gridTemplateColumns="",t.classList.toggle("fit-fig",!r);let c=()=>{let m=getComputedStyle(t);return t.clientHeight-parseFloat(m.paddingTop)-parseFloat(m.paddingBottom)},h=()=>{if(!l)return;l.style.maxHeight="";let m=a.scrollHeight-c();m>0&&(l.style.maxHeight=Math.max(80,l.getBoundingClientRect().height/(t.getBoundingClientRect().height/(t.offsetHeight||1)||1)-m)+"px")},u=()=>e.scrollHeight<=e.clientHeight+1,f=m=>{e.style.fontSize=m.toFixed(2)+"em",e.style.setProperty("--read",(18*m).toFixed(1)+"px"),o&&(o.style.fontSize=(18*.88*Math.min(1,m+.1)).toFixed(1)+"px"),h()},p=D("#tab-theory"),g=`${innerWidth}x${innerHeight}@${s}`;if(!r&&(!this.secFit||this.secFit.key!==g)){let m=e.innerHTML,d=sn.filter(E=>E.w!=="Signaux"&&Ar[E.t]),S=()=>{let E=1;for(f(1);!u()&&E>.7;)E-=.04,f(E);return E},w=()=>Math.min(...d.map(E=>(e.innerHTML=fd(E,E.w==="\xC9lingage"?'<p class="th-more"><button class="sec-link">Calculateur</button></p>':""),S())));p.classList.remove("sec-tight");let v=!1,C=w();C<1&&(p.classList.add("sec-tight"),v=!0,C=w()),e.innerHTML=m,this.secFit={key:g,z:C,tight:v}}this.secFit&&p.classList.toggle("sec-tight",this.secFit.tight);let x=r?1:this.secFit?this.secFit.z:1;for(f(x);!u()&&x>.62;)x-=.04,f(x);r||t.classList.add("sec-hug")}markTheoryRead(e){let t=sn.every(s=>this.theoryRead[s.t]);this.theoryRead[e.t]=!0,mt.set("theoryRead",this.theoryRead);let n=D(`#theory .sec-thumb[data-slide="${sn.indexOf(e)}"]`);n&&n.classList.add("read"),this.settings.student&&this.syncSteps(),!t&&sn.every(s=>this.theoryRead[s.t])&&this.inviteQuiz(D("#sec-slide .th-fig")||D("#sec-slide"),"quiz-rules","theory")}inviteQuiz(e,t,n){if(!e)return;this.closeQuizInvite();let s=document.createElement("div");s.className="quiz-invite",s.setAttribute("role","dialog"),s.innerHTML=`<div class="qi-card"><p class="qi-t">\u2714 Vous avez tout consult\xE9.</p><p class="qi-q">${Se(kc)}</p>
      <div class="qi-acts"><button class="primary" data-act="${t}" data-from="${n}">Commencer le quiz</button><button class="qi-later">Plus tard</button></div></div>`,s.addEventListener("click",r=>{let a=r.target.closest("[data-act]");if(a&&a.dataset.act==="xq-start"){this.closeQuizInvite(),this.explorer.startQuiz();return}(a||r.target.closest(".qi-later"))&&this.closeQuizInvite()}),e.appendChild(s),this.speakPage(kc)}closeQuizInvite(){Ge(".quiz-invite").forEach(e=>e.parentNode.removeChild(e))}signalsHTML(){return`<div class="th-fig sig-fig"><div class="sig-grid">${Vs.map(e=>`<button class="gold sig" data-sig="${e.id}" title="${Se(e.d)}"><span class="gold-pic">${Hc(e.id)}</span><span class="gold-r">${Se(e.t)}</span></button>`).join("")}</div><p class="sig-desc" id="sig-desc">Touchez un signal pour lire sa description.</p></div>`}bindSignals(){Ge("#sec-slide [data-sig]").forEach(e=>e.addEventListener("click",()=>{Ge("#sec-slide [data-sig]").forEach(n=>n.classList.toggle("on",n===e));let t=Vs.find(n=>n.id===e.dataset.sig);D("#sig-desc").innerHTML=`<b>${Se(t.t)} :</b> ${Se(t.d)}`,this.speakPage(`${t.t}. ${t.d}`)}))}buildCalc(){let e=this.calcBox=document.createElement("div");e.className="calc sling-calc",e.innerHTML=`<div class="sc-in">
        <label>Poids de la charge et des accessoires <span><input type="range" id="c-m" min="200" max="5000" step="100" value="2000"> <b id="c-m-t"></b></span></label>
        <label>Angle des \xE9lingues avec l'horizontale <span><input type="range" id="c-a" min="20" max="90" step="5" value="60"> <b id="c-a-t"></b></span></label>
        <label>Charge nominale de chaque \xE9lingue (levage vertical) <span><select id="c-wll"><option value="1000">1 000 kg</option><option value="1600">1 600 kg</option><option value="2000" selected>2 000 kg</option><option value="3200">3 200 kg</option></select></span></label>
        <p class="note">Calcul pour 2 brins porteurs. Pour 3 ou 4 brins, comptez seulement 2 brins : la charge n'est jamais r\xE9partie de fa\xE7on \xE9gale.</p>
        <p class="note">Valeur pour un <b>levage vertical</b>. En n\u0153ud coulant, la charge nominale de l'\xE9lingue est plus basse : lisez l'\xE9tiquette.</p>
      </div><div class="sc-out"><svg id="c-svg" viewBox="0 0 240 150"></svg><div id="c-res"></div></div>`;let t=()=>{let n=+D("#c-m").value,s=+D("#c-a").value,r=+D("#c-wll").value,a=1/Math.sin(s*Math.PI/180),o=n/2*a;D("#c-m-t").textContent=`${n.toLocaleString("fr-CA")} kg`,D("#c-a-t").textContent=`${s}\xB0`;let l=o<=r&&s>=30,c=s<60,h=Math.tan(s*Math.PI/180)*70,u=128,f=Math.max(10,u-Math.min(h,110)),p=l?c?"#b07800":"#2e7d32":"#c62828";D("#c-svg").innerHTML=`<path d="M120 0 V${f}" stroke="#4a4f55" stroke-width="2"/><path d="M120 ${f} L50 ${u} M120 ${f} L190 ${u}" stroke="${p}" stroke-width="3"/><rect x="36" y="${u}" width="168" height="18" fill="#e2cfa8" stroke="#23272b"/><path d="M76 ${u} A26 26 0 0 0 ${50+26*Math.cos(s*Math.PI/180)} ${u-26*Math.sin(s*Math.PI/180)}" fill="none" stroke="#23272b"/><text x="82" y="${u-6}" font-size="11" font-weight="700" fill="#23272b">${s}\xB0</text><text x="120" y="${u+13}" font-size="11" font-weight="700" text-anchor="middle" fill="#23272b">${n.toLocaleString("fr-CA")} kg</text>`,D("#c-res").innerHTML=`<div class="calc-key"><span>Facteur d'angle</span><b>\xD7 ${ts(a,2)}</b></div><div class="calc-key"><span>Force dans chaque \xE9lingue</span><b class="${l?"":"bad"}">${Math.round(o).toLocaleString("fr-CA")} kg</b></div>
        <p class="${l?c?"warn-t":"good":"bad"}"><b>${l?c?"\u26A0 Acceptable, mais visez 60\xB0 ou plus.":"\u2714 \xC9lingage conforme.":s<30?"\u2716 Angle sous 30\xB0 : ne levez pas.":"\u2716 \xC9lingues trop faibles : la force d\xE9passe leur charge nominale."}</b></p>`};D("#calc-slot-tools").appendChild(e),e.addEventListener("input",t),t()}buildDemoCards(){this.demosSeen=mt.get("demosSeen",{})||{},D("#demo-list").innerHTML=pt.map((e,t)=>`<button class="card vcard${this.demosSeen[e.id]?" seen":""}" data-demo="${t}" title="${Se(e.summary)}">
      <span class="vcard-pic"><img class="vcard-img" src="assets/cartes/demo-${t}.jpg" alt="" loading="lazy"><i class="vcard-play">\u25B6</i><i class="seen" aria-hidden="true">\u2714</i></span>
      <h3>${t+1}. ${Se(e.title)}</h3></button>`).join("")+'<button class="card vcard demo-quiz-card" data-act="quiz-demos" data-from="demo"><span class="vcard-pic vcard-ico"><svg class="sec-ico big" aria-hidden="true"><use href="#ic-quiz"/></svg></span><h3>Quiz de pr\xE9vention</h3></button>',D("#demo-strip").innerHTML=pt.map((e,t)=>`<button class="ds-card${this.demosSeen[e.id]?" read":""}" data-demo="${t}" title="${Se(e.summary)}">
      <span class="ds-pic"><img src="assets/cartes/demo-${t}.jpg" alt="" loading="lazy"><i class="seen" aria-hidden="true">\u2714</i></span>
      <span class="ds-word"><b>${t+1}</b> ${Se(e.title)}</span></button>`).join("")+`<button class="ds-card ds-quiz demo-quiz-card" data-act="quiz-demos" data-from="demo" title="Quiz de pr\xE9vention">
      <span class="ds-pic ds-ico"><svg class="sec-ico big" aria-hidden="true"><use href="#ic-quiz"/></svg></span>
      <span class="ds-word">Quiz</span></button>`,Ge("[data-demo]").forEach(e=>e.addEventListener("click",()=>{this.sfx.init(),this.startDemo(pt[+e.dataset.demo])}))}buildExerciseCards(){let e={D\u00E9butant:1,Interm\u00E9diaire:2,Avanc\u00E9:3,Libre:0},t=(s,r)=>{var a,o;return`<button class="card vcard ex-card" data-ex="${r}" title="${Se(s.text||"")}">
      <span class="vcard-pic"><img class="vcard-img" src="assets/cartes/ex-${(a=s.img)!=null?a:r}.jpg" alt="" loading="lazy">${r===0?'<i class="ex-reco">Pour commencer</i>':""}</span>
      <h3>${Se(s.title)}</h3><span class="meta"><span class="tag lvl lvl-${(o=e[s.level])!=null?o:0}">${Se(s.level)}</span><span class="tag">${s.free?"Sans consigne":`${s.steps.length} \xE9tape${s.steps.length>1?"s":""}`}</span>${this.best[s.id]!==void 0?` <span class="tag best">Meilleur : ${this.best[s.id]}</span>`:""}</span></button>`},n=br.map((s,r)=>[s,r]).sort((s,r)=>s[1]===0?-1:r[1]===0?1:(e[s[0].level]||9)-(e[r[0].level]||9)||s[1]-r[1]);D("#ex-free").innerHTML="",D("#ex-welcome").innerHTML=`<div class="exw-a"><h3>Man\u0153uvres dans l'atelier</h3>
      <p>Les exercices reproduisent des levages courants. Le simulateur observe vos man\u0153uvres et pr\xE9sente un bilan. Chaque exercice est not\xE9 sur 100. Le seuil de r\xE9ussite est de ${this.settings.pass}.</p>
      <p>Commencez au niveau <b>Initiation</b> : la vitesse 2 est bloqu\xE9e et la charge balance moins. Apr\xE8s 2 exercices sans faute grave, passez au niveau <b>Normal</b>.</p></div>
      <div class="exw-b"><details class="fold"><summary>Les fautes qui retirent des points (${Object.values(un).filter(s=>!s.critical&&!s.advice).length})</summary>
      <table class="rules-table rules-2col">${Object.values(un).filter(s=>!s.critical&&!s.advice).map(s=>`<tr><td><b>${Se(s.label)}</b><div class="rep-why">${Se(s.why)}</div></td><td>\u2212${s.pts}</td></tr>`).join("")}</table></details>
      <details class="fold"><summary>Les conseils, sans points (${Object.values(un).filter(s=>s.advice).length})</summary>
      <table class="rules-table rules-2col">${Object.values(un).filter(s=>s.advice).map(s=>`<tr><td><b>${Se(s.label)}</b><div class="rep-why">${Se(s.why)}</div></td><td>Conseil</td></tr>`).join("")}</table></details>
      <p class="crit"><b>\u26A0 Fautes graves :</b> ${Object.values(un).filter(s=>s.critical).map(s=>Se(s.label.toLowerCase())).join(" \xB7 ")}. Une faute grave met fin \xE0 l'exercice, comme lors d'une vraie \xE9valuation.</p>
      ${document.body.classList.contains("touch")?"<p><b>Commandes :</b> touchez la bo\xEEte de commande \xE0 l'\xE9cran. Pouce gauche : la croix (pont et chariot). Pouce droit : Monter et Descendre.</p>":"<p><b>Commandes :</b> fl\xE8ches (pont et chariot), R et F (levage), Maj (vitesse 2), H (klaxon), Entr\xE9e (\xE9linguer), Espace (arr\xEAt d'urgence). La bo\xEEte de commande \xE0 l'\xE9cran se touche aussi. Une manette fonctionne aussi (Outils, Manette).</p>"}</div>`,D("#ex-list").innerHTML=`<div class="cards ex-grid">${n.map(([s,r])=>t(s,r)).join("")}</div>`,Ge("[data-ex]").forEach(s=>{s.onclick=()=>{this.sfx.init(),this.prepareExercise(br[+s.dataset.ex])}})}buildSynth(){let e=n=>n.gold!==void 0?ed[n.gold]||"":n.th&&Ar[n.th]||"";D("#gold-grid").innerHTML=Za.map((n,s)=>`<button class="gold" data-gold="${s}"><span class="gold-pic">${e(n.art)}</span><span class="gold-n">${s+1}</span><span class="gold-r">${Se(n.r)}</span></button>`).join(""),Ge("#gold-grid .gold").forEach(n=>n.addEventListener("click",()=>{Ge("#gold-grid .gold").forEach(s=>s.classList.toggle("on",s===n)),this.speakPage(Za[+n.dataset.gold].v)}));let t=mt.get("ready",{})||{};D("#ready-list").innerHTML=$u.map((n,s)=>`<li><button class="ready${t[s]?" yes":""}" data-ready="${s}" aria-pressed="${!!t[s]}"><span class="box"></span>${Se(n.s)}</button><button class="ready-back" data-goto-step="${n.tab}">Revoir</button></li>`).join(""),Ge("#ready-list .ready").forEach(n=>n.addEventListener("click",()=>{let s=+n.dataset.ready;t[s]=!t[s],n.classList.toggle("yes",t[s]),n.setAttribute("aria-pressed",String(t[s])),mt.set("ready",t)})),Ge("#ready-list [data-goto-step]").forEach(n=>n.addEventListener("click",()=>this.selectTab(n.dataset.gotoStep))),D("#next-path").innerHTML=Gu.map(n=>`<li><b>${Se(n.t)}</b><span>${Se(n.d)}</span></li>`).join("")}bindUI(){document.addEventListener("click",s=>{let r=s.target.closest("[data-goto]");if(r){this.selectTab(r.dataset.goto);return}let a=s.target.closest(".tabs button[data-tab]");if(a){this.selectTab(a.dataset.tab);return}let o=s.target.closest("[data-act]");o&&!o.closest("#xp-side")&&!o.closest("#xp-foot")&&!o.closest(".quiz-invite #xq")&&this.uiAct(o.dataset.act,o)}),D("#nav-toggle").addEventListener("click",()=>this.setNavOpen(!document.body.classList.contains("nav-open"))),this.narrator.onchange=()=>this.syncNarrCtl(),D("#nc-toggle").addEventListener("click",()=>{this.narrator.paused?this.narrator.resume():this.narrator.pause()}),D("#nc-stop").addEventListener("click",()=>this.narrator.stop());let e=D("#nc-inline");if(e){e.querySelector(".nci-toggle").addEventListener("click",()=>{let r=this.narrator;r.paused?r.resume():r.speaking?r.pause():this.speakCurrent()}),e.querySelector(".nci-stop").addEventListener("click",()=>this.narrator.stop());let s=e.querySelector(".nci-rate");s&&s.addEventListener("click",()=>{let r=Xc.indexOf(this.settings.narrRate||1);this.setNarrRate(Xc[(r+1)%Xc.length])})}let t=this.settings,n=()=>mt.set("settings",t);D("#opt-inspection").checked=t.inspection,D("#opt-inspection").onchange=s=>{t.inspection=s.target.checked,n()},D("#opt-sound").checked=t.sound,D("#opt-sound").onchange=s=>{t.sound=s.target.checked,this.sfx.setMuted(!t.sound),n()},D("#opt-scale").value=t.scale,D("#opt-scale").onchange=s=>{t.scale=s.target.value,this.applyLook(),n()},D("#opt-quality").value=t.quality,D("#opt-quality").onchange=s=>{t.quality=s.target.value,this.renderer&&(this.renderer.shadowMap.enabled=t.quality!=="low"),n()},D("#opt-pass").value=t.pass,D("#opt-pass").onchange=s=>{t.pass=hi(+s.target.value||75,0,100),n()},D("#opt-narration").checked=t.narration,D("#opt-narration").onchange=s=>{t.narration=s.target.checked,n()},D("#opt-narr-slides").checked=t.narrSlides,D("#opt-narr-slides").onchange=s=>{t.narrSlides=s.target.checked,this.syncVoiceBtn(),n()},Ge('input[name="opt-mode"]').forEach(s=>{s.checked=s.value==="student"==!!t.student,s.onchange=()=>this.setStudent(s.value==="student")}),D("#narr-sheet").addEventListener("click",s=>{s.target.id==="narr-sheet"&&this.closeNarrSheet()}),document.addEventListener("keydown",s=>{s.key==="Escape"&&!D("#narr-sheet").classList.contains("hidden")&&(s.stopPropagation(),this.closeNarrSheet())},!0),D("#voice-info").textContent=this.narrator.recordedCount?`${this.narrator.recordedCount} phrases pr\xE9enregistr\xE9es (voix fr-CA). Les autres phrases sont lues par la voix de l'ordinateur.`:"Les phrases sont lues par la voix de l'ordinateur. Les enregistrements fr-CA sont g\xE9n\xE9r\xE9s \xE0 la publication.",this.syncMode(),this.setNarrRate(t.narrRate||1),D("#insp-cancel").onclick=()=>this.backToMenu("ex"),D("#insp-submit").onclick=()=>this.submitInspection(),D("#brief-back").onclick=()=>this.backToMenu("ex"),D("#brief-go").onclick=()=>this.startPlay(),this.syncFullscreenBtn(),document.addEventListener("fullscreenchange",()=>this.syncFullscreenBtn())}setNarrRate(e){this.settings.narrRate=e,mt.set("settings",this.settings),this.narrator.setRate(e);let t=`${String(e).replace(".",",")}\xD7`;Ge(".nci-rate").forEach(n=>{n.textContent=t,n.title=`Vitesse de la narration : ${t}. Cliquez pour changer la vitesse.`})}syncMode(){let e=D("#mode-badge");if(e){let t=this.settings.student?'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="3.6"/><path d="M5 20c0-3.9 3.1-6.5 7-6.5s7 2.6 7 6.5"/></svg>':'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="7.5" r="3"/><circle cx="5" cy="10" r="2.3"/><circle cx="19" cy="10" r="2.3"/><path d="M7 20c0-3.3 2.2-5.6 5-5.6s5 2.3 5 5.6M1.5 19c0-2.6 1.5-4.4 3.5-4.4 1 0 1.8.3 2.5.9M22.5 19c0-2.6-1.5-4.4-3.5-4.4-1 0-1.8.3-2.5.9"/></svg>';e.innerHTML=`${t}<span>${this.settings.student?"Individuel":"En classe"}</span>`,e.title=this.settings.student?"Mode individuel : l'\xE9l\xE8ve ouvre les sections dans l'ordre. Cliquez pour passer en mode en classe.":"Mode en classe : toutes les sections sont ouvertes. Cliquez pour passer en mode individuel.",e.classList.toggle("student",!!this.settings.student)}this.syncSteps()}syncNarrCtl(){let e=this.narrator,n=!(this.mode==="demo"||this.mode==="demo-end")&&(e.speaking||this.mode==="menu"&&!!this.settings.narrSlides),s=e.speaking&&!e.paused;document.body.classList.toggle("narr-explore",this.mode==="explore"),D("#narr-ctl").classList.add("hidden"),Ge(".voice-btn, .ab-voice").forEach(a=>a.classList.toggle("speaking",s));let r=D("#nc-inline");r&&(r.classList.toggle("hidden",!n),r.classList.toggle("paused",!s)),Ge(".nci-toggle, #nc-toggle").forEach(a=>{a.title=e.paused?"Reprendre la voix":e.speaking?"Mettre la voix en pause":"Lire la page",a.setAttribute("aria-label",e.paused?"Reprendre":e.speaking?"Pause":"Lire")})}syncFullscreenBtn(){let e=!!document.fullscreenElement,t=n=>`<svg class="fs-ico" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="square">${n.map((s,r)=>`<path class="c${r}" d="${s}"/>`).join("")}</svg>`;Ge(".fs-btn").forEach(n=>{n.innerHTML=t(e?["M9 4v5H4","M20 9h-5V4","M15 20v-5h5","M4 15h5v5"]:["M4 9V4h5","M15 4h5v5","M20 15v5h-5","M9 20H4v-5"]),n.title=e?"Quitter le plein \xE9cran":"Plein \xE9cran (F11)"})}applyLook(){document.body.classList.add("theme-cahier");let e=parseFloat(this.settings.scale);e>1.5&&(e=1.5,this.settings.scale="1.5");let t=matchMedia&&matchMedia("(pointer: coarse)").matches;!(e>0)&&document.body.classList.contains("phone-ui")&&(e=1),e>0||(e=innerWidth>=1800?1.5:innerWidth<1300||t?.85:.9),document.body.classList.toggle("compact",innerWidth<1300||t);let n=document.documentElement.style;n.setProperty("--ui-scale",e),n.setProperty("--hud-scale",Math.min(e,1.15)),n.setProperty("--page-scale",e),document.body.classList.toggle("big-ui",e>1.01),document.body.classList.toggle("ui-xl",e>=1.29),document.body.classList.toggle("ui-xxl",e>=1.45),this.uiScale=e,requestAnimationFrame(()=>this.fitNav());let s=D("#nav-tools .tt-pct");s&&(s.innerHTML=`${Math.round(e*100)}&nbsp;%`,s.classList.toggle("manual",parseFloat(this.settings.scale)>0),D("#nav-tools .tt-a-down").disabled=e<=zi[0]+.001,D("#nav-tools .tt-a-up").disabled=e>=zi[zi.length-1]-.001)}fitNav(){let e=D("#side-nav"),t=document.body.classList,n=["nav-tight","nav-tight2","nav-tight3"];if(n.forEach(s=>t.toggle(s,!1)),!(!e||e.offsetParent===null)){for(let s of n){if(e.scrollHeight<=e.clientHeight+1)break;t.toggle(s,!0)}this.fitNavLabels()}}fitNavLabels(){let e=Ge("#side-nav .tabs button[data-tab]").filter(s=>s.offsetParent!==null);if(e.forEach(s=>{s.style.fontSize=""}),!e.length||document.body.classList.contains("phone-ui"))return;let t=parseFloat(getComputedStyle(e[0]).fontSize),n=()=>e.some(s=>{let r=[...s.childNodes].reverse().find(c=>c.nodeType===3&&c.textContent.trim());if(!r)return!1;let a=document.createRange();a.selectNodeContents(r);let o=s.getBoundingClientRect(),l=o.width/(s.offsetWidth||1);return a.getBoundingClientRect().right>o.right-parseFloat(getComputedStyle(s).paddingRight)*l+1});for(let s=0;s<16&&n();s++)t-=.5,e.forEach(r=>{r.style.fontSize=t+"px"})}fitHome(){this.fitNav();let e=D(".menu-main"),t=D("#tab-home.active");if(Ge("#tab-home, #tab-demo, #tab-synth").forEach(a=>{a!==t&&(a.style.zoom="")}),!t||!e||e.offsetParent===null||(t.style.zoom="",innerWidth<=800||innerHeight<=500||document.body.classList.contains("mobile")))return;let n=()=>e.scrollHeight<=e.clientHeight+1;if(n())return;let s=.6,r=1;for(let a=0;a<7;a++){let o=(s+r)/2;t.style.zoom=String(o),n()?s=o:r=o}t.style.zoom=String(s)}stepScale(e){var r,a;let t=this.uiScale||1,n="auto";e>0?n=String((r=zi.find(o=>o>t+.001))!=null?r:zi[zi.length-1]):e<0&&(n=String((a=[...zi].reverse().find(o=>o<t-.001))!=null?a:zi[0])),this.settings.scale=n,mt.set("settings",this.settings);let s=D("#opt-scale");s&&([...s.options].some(o=>o.value===n)||s.add(new Option(`${Math.round(parseFloat(n)*100)} %`,n)),s.value=n),this.applyLook(),this.fitHome(),this.fitNav(),requestAnimationFrame(()=>this.fitSlideText())}setLevel(e){Dc(e)&&(this.settings.level=e,this.settings.student=e!=="enseignant",mt.set("settings",this.settings),Ge('input[name="opt-mode"]').forEach(t=>{t.checked=t.value==="student"===this.settings.student}),this.syncMode(),this.syncLevel())}setStudent(e){let t=this.settings.level;e?this.setLevel(t&&t!=="enseignant"?t:"decouvre"):this.setLevel("enseignant")}syncLevel(){let e=this.settings.level||(this.settings.student?"":"enseignant"),t=Dc(e);Ge("#level-row [data-level]").forEach(r=>{let a=r.dataset.level===e;r.classList.toggle("on",a),r.setAttribute("aria-checked",String(a))});let n=D("#level-path"),s=D("#level-go");n&&(n.textContent=t?t.path:"Choisissez votre niveau. Le parcours s'adapte \xE0 votre choix. Le contenu reste complet pour tous."),s&&(s.textContent=t?t.start:"D\xE9buter la section 1"),document.body.dataset.level=e||""}levelGo(){let e=this.settings.level;e==="connais"?this.startQuiz("rules","theory"):e==="experimente"?this.startQuiz("placement","synth"):this.selectTab("theory")}narrSheet(){let e=this.mode==="explore"?"discover":this.currentTab||"home",t=Ai(e),n=[];return e==="home"?n.push({h:"Bienvenue",p:[Mr]}):t&&t.voice&&n.push({h:t.title,p:[t.voice]}),e==="theory"&&(sn.forEach(s=>n.push({h:s.t,p:[s.d,...s.p,s.img].filter(Boolean)})),n.push({h:"Signaux \xE0 bras",p:Vs.map(s=>`**${s.t}** : ${s.d}`)})),e==="discover"&&(n.push({h:"Pr\xE9sentation",p:Ka}),Ke.filter(s=>s.s).forEach(s=>n.push({h:s.n,p:[Gc(s).slice(s.n.length+2)]}))),e==="demo"&&pt.forEach((s,r)=>n.push({h:`${r+1}. ${s.title}`,p:[s.predict,...s.bad.caps.map(a=>a[1]),...s.good.caps.map(a=>a[1]),...s.lesson]})),e==="synth"&&n.push({h:"Les 10 r\xE8gles d'or",p:Za.map(s=>s.v)}),e==="ex"&&br.forEach(s=>n.push({h:s.title,p:[s.text]})),{title:!t||e==="home"?"Accueil":t.practice?t.title:`${t.n}. ${t.title}`,sections:n}}openNarrSheet(){let{title:e,sections:t}=this.narrSheet(),n=h=>Se(String(h)).replace(/\*\*(.+?)\*\*/g,"<b>$1</b>");D("#ns-sub").textContent=e;let s=t.length?t.map(h=>`<section class="ns-sec"><h3>${Se(h.h)}</h3>${h.p.map(u=>`<p>${n(u)}</p>`).join("")}</section>`).join(""):"<p>Cette page n'a pas de narration.</p>",r=D("#ns-body"),a=s.replace(/<[^>]+>/g,"").length,o=innerWidth>800,l=o&&t.length>2;r.className="ns-body"+(l?" ns-grid":""),r.innerHTML=l?s:`<div class="ns-flow">${s}</div>`;let c=r.querySelector(".ns-flow");c&&(c.style.columnCount=o?a>2600?"3":a>900?"2":"1":"1"),D("#narr-sheet").classList.remove("hidden"),r.scrollTop=0,D("#narr-sheet .ns-close").focus()}closeNarrSheet(){D("#narr-sheet").classList.add("hidden")}applyTouch(){let e=matchMedia&&matchMedia("(pointer: coarse)").matches;document.body.classList.toggle("touch",e);let t=navigator.userAgent||"";document.body.classList.toggle("mobile",/Android.+Mobile|iPhone|iPod|Windows Phone|Mobile Safari|Opera Mini/i.test(t)||e&&Math.min(screen.width,screen.height)<=600)}uiAct(e,t){switch(this.sfx.init(),e){case"quiz-rules":this.startQuiz("rules",t.dataset.from);break;case"quiz-demos":this.startQuiz("demos",t.dataset.from);break;case"quiz-review":this.startQuiz("review",t.dataset.from);break;case"quiz-signals":this.startQuiz("signals",t.dataset.from);break;case"calc":this.selectTab("help"),requestAnimationFrame(()=>{let n=D("#calc-slot-tools").closest("details");n.open=!0,n.scrollIntoView({block:"start"})});break;case"voice":if(this.settings.narrSlides=!this.settings.narrSlides,mt.set("settings",this.settings),D("#opt-narr-slides").checked=this.settings.narrSlides,this.syncVoiceBtn(),!this.settings.narrSlides)this.narrator.stop();else{let n=Ai(this.currentTab||"home");this.speakPage(this.currentTab==="home"?Mr:n&&n.voice)}break;case"fullscreen":document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen().catch(()=>{});break;case"tools":this.selectTab("help");break;case"help-back":{let n=this.helpFrom||{tab:"home"};this.selectTab(n.tab==="help"?"home":n.tab),n.tab==="discover"&&n.xpIdx>=0&&this.explorer.select&&this.explorer.select(n.xpIdx);break}case"reset-all":window.confirm(`Recommencer la formation ?

Toute la progression est remise \xE0 z\xE9ro : sections consult\xE9es, pi\xE8ces vues, r\xE9sultats des quiz et liste \xAB Suis-je pr\xEAt ? \xBB.`)&&(this.resetProgress(),mt.set("ready",{}),Ge("#ready-list .ready").forEach(n=>{n.classList.remove("yes"),n.setAttribute("aria-pressed","false")}),this.setNavOpen(!1),this.selectTab("home"));break;case"level-go":this.levelGo();break;case"font-up":this.stepScale(1);break;case"font-down":this.stepScale(-1);break;case"font-reset":this.stepScale(0);break;case"narr-text":this.openNarrSheet();break;case"narr-text-close":this.closeNarrSheet();break;case"mode-toggle":this.setStudent(!this.settings.student);break;case"reset-progress":this.resetProgress();break;case"camera":this.action("camera");break;case"mute":this.settings.sound=!this.settings.sound,this.sfx.setMuted(!this.settings.sound),D("#mute-btn").textContent=this.settings.sound?"\u{1F50A}":"\u{1F507}",mt.set("settings",this.settings);break;case"pause":this.action("pause");break;case"resume":this.resume();break;case"restart":this.startPlay();break;case"drive-normal":this.setDrive("normal"),this.flash("Niveau Normal choisi. Il s'applique au prochain exercice."),t.disabled=!0;break;case"drive-toggle":this.setDrive(this.settings.drive==="initiation"?"normal":"initiation"),(this.mode==="pause"||this.mode==="play")&&this.flash(`Niveau ${this.settings.drive==="initiation"?"Initiation":"Normal"}.`);break;case"finish":this.finish(!1,!0);break;case"menu":this.backToMenu("ex");break;case"demo-go":this.setDemoPaused(!1);break;case"demo-quit":this.quitDemo();break;case"demo-replay":this.startDemo(this.demo);break;case"demo-menu":this.quitDemo();break;case"demo-next":{let n=pt.indexOf(this.demo);n+1<pt.length?this.startDemo(pt[n+1]):this.quitDemo();break}case"review-th":{let n=sn.findIndex(s=>s.t===t.dataset.th);this.backToMenu("theory"),this.theoryUser=!0,this.showTheorySlide(n);break}default:break}}startQuiz(e,t){this.narrator.stop(),this.quizFrom=t,this.quizKind=e;let n,s=()=>pt.map(o=>({...o.quiz,c:0})),r=()=>Vs.map(o=>({q:"Quel est ce signal ?",svg:Hc(o.id),a:[o.t,...Dn(Vs.filter(l=>l!==o)).slice(0,3).map(l=>l.t)],c:0,e:o.d}));e==="rules"?n=[...Dn(Ya.filter(o=>o.s==="theory")).slice(0,8),...Dn(r()).slice(0,2)]:e==="demos"?n=s():e==="signals"?n=r():e==="placement"?n=[...Dn(Ya).slice(0,10),...Dn(s()).slice(0,3),...Dn(r()).slice(0,2)]:n=[...Dn(Ya).slice(0,6),...Dn(s()).slice(0,2),...Dn(r()).slice(0,2)];let a=Dn(n).slice(0,e==="placement"?15:10).map(o=>({...o,order:Dn(o.a.map((l,c)=>c))}));this.quiz={qs:a,i:0,good:0,missed:[]},this.mode==="explore"&&this.explorer.exit(null),this.mode="quiz",this.showScreen("#quiz"),this.renderQuiz()}renderQuiz(){let e=this.quiz,t=D("#quiz-body");if(e.i>=e.qs.length){let s=Math.round(e.good/e.qs.length*100),r=s>=80;r&&this.progressSet({rules:"theoryQuiz",review:"review",demos:"demosQuiz",signals:"signalsQuiz",placement:"placement"}[this.quizKind]);let a=this.quizKind==="placement",o=a?null:this.nextSection({rules:"theory",demos:"demo",review:"synth"}[this.quizKind]);t.innerHTML=`<h2>${a?"R\xE9sultat du test de positionnement":this.settings.student?"Votre r\xE9sultat":"R\xE9sultat de la classe"}</h2><div class="rep-score">${e.good}<small> / ${e.qs.length}</small></div>
        <p class="quiz-verdict ${r?"good":"bad"}">${r?"\u2714 Objectif atteint":"\u21BA Objectif pas encore atteint"} (${s} %).</p>
        <p>${a?r?"Test r\xE9ussi. Toutes les sections et la conduite sont ouvertes. Revoyez les sections o\xF9 vous avez manqu\xE9 des questions.":"Lisez les sections de la formation. Ensuite, refaites le test.":r?this.quizKind==="signals"?"Objectif atteint.":"Objectif atteint. Passez \xE0 la section suivante.":"Revoyez ensemble les points ci-dessous. Ensuite, refaites le quiz."}</p>
        ${e.missed.length?`<h4>\xC0 revoir</h4><ul class="quiz-missed">${e.missed.map(l=>`<li><b>${Se(l.q==="Quel est ce signal ?"?"Signal : "+l.a[l.c]:l.q)}</b><br>${Se(l.e||"")}</li>`).join("")}</ul>`:""}
        <div class="modal-actions"><button id="qz-again">Recommencer</button>${r&&o?`<button id="qz-close">Terminer</button><button id="qz-nextsec" class="primary">Section suivante : ${Se(o.title)} \u25B6</button>`:'<button id="qz-close" class="primary">Terminer</button>'}</div>`,D("#qz-nextsec")&&(D("#qz-nextsec").onclick=()=>this.backToMenu(o.tab)),D("#qz-again").onclick=()=>this.startQuiz(this.quizKind,this.quizFrom),D("#qz-close").onclick=()=>this.backToMenu(this.quizFrom||"synth");return}let n=e.qs[e.i];t.innerHTML=`<div class="note">Question ${e.i+1} sur ${e.qs.length}</div>${n.svg?`<div class="quiz-sig">${n.svg}</div>`:""}<div class="quiz-q">${Se(n.q)}</div>
      <div class="quiz-a">${n.order.map(s=>`<button data-k="${s}">${Se(n.a[s])}</button>`).join("")}</div>
      <div id="qz-e"></div>
      <div class="modal-actions"><button id="qz-quit">Quitter</button><button id="qz-next" class="primary hidden">Suivante \u25B6</button></div>`,D("#qz-quit").onclick=()=>this.backToMenu(this.quizFrom||"synth"),t.querySelectorAll(".quiz-a button").forEach(s=>s.addEventListener("click",()=>{if(e.answered===e.i)return;e.answered=e.i;let r=+s.dataset.k,a=r===n.c;a?e.good++:e.missed.push(n),t.querySelectorAll(".quiz-a button").forEach(o=>{+o.dataset.k===n.c&&o.classList.add("right")}),a||s.classList.add("wrong"),t.querySelector(".quiz-a").classList.add("answered"),D("#qz-e").innerHTML=`<div class="quiz-e">${a?'<b class="good">Bonne r\xE9ponse.</b> ':'<b class="bad">R\xE9ponse inexacte.</b> '}${Se(n.e)}</div>`,D("#qz-next").classList.remove("hidden")})),D("#qz-next").onclick=()=>{e.i++,this.renderQuiz()}}nextSection(e){let t=bn.findIndex(n=>n.tab===e);return t>=0&&bn[t+1]?bn[t+1]:null}backToMenu(e){this.ensure3D(),(this.mode==="demo"||this.mode==="demo-end")&&this.quitDemo(!0),this.mode="menu",this.world.clear(),this.sim.reset(),D("#hud").classList.add("hidden"),this.showScreen("#menu"),this.selectTab(e)}prepareExercise(e){this.ensure3D(),this.narrator.stop(),this.ex=e,this.pendingFaults=[],this.settings.inspection?this.startInspection():this.showBrief()}startInspection(){this.mode="inspection",this.showScreen("#inspection");let e=Math.random()<.5?Math.floor(Math.random()*Ri.length):-1;this.insp={defect:e,ans:{}},D("#insp-list").classList.remove("locked"),D("#insp-result").classList.add("hidden"),D("#insp-submit").textContent="Valider l'inspection \u25B6",D("#insp-submit").onclick=()=>this.submitInspection(),D("#insp-list").innerHTML=`<div class="insp-grid">${Ri.map((t,n)=>`<div class="insp-card" data-i="${n}"><b>${n+1}. ${Se(t.t)}</b><p>${Se(n===e?t.bad:t.ok)}</p>
      <div class="insp-btns"><button data-v="ok">\u2714 Conforme</button><button data-v="bad">\u2716 D\xE9fectueux</button></div></div>`).join("")}</div>`,Ge("#insp-list .insp-card").forEach(t=>t.addEventListener("click",n=>{let s=n.target.closest("[data-v]");!s||D("#insp-list").classList.contains("locked")||(this.insp.ans[t.dataset.i]=s.dataset.v,t.querySelectorAll("[data-v]").forEach(r=>r.classList.toggle("on",r===s)),t.classList.toggle("marked-bad",s.dataset.v==="bad"))}))}submitInspection(){let e=this.insp,t=Ri.filter((o,l)=>!e.ans[l]).length,n=D("#insp-result");if(n.classList.remove("hidden"),t&&!e.warned){e.warned=!0,n.innerHTML=`<b class="warn-t">Inspection incompl\xE8te :</b> ${t} point${t>1?"s":""} non v\xE9rifi\xE9${t>1?"s":""}. V\xE9rifiez-${t>1?"les":"le"}, ou validez de nouveau pour continuer.`;return}D("#insp-list").classList.add("locked");let s=Ri.filter((o,l)=>l!==e.defect&&e.ans[l]==="bad").length,r=e.defect>=0&&e.ans[e.defect]==="bad";Ge("#insp-list .insp-card").forEach(o=>{let l=+o.dataset.i;o.classList.toggle("truth-bad",l===e.defect),o.classList.toggle("truth-ok",l!==e.defect)});let a;e.defect<0?a=s?`<b class="warn-t">Le pont \xE9tait conforme.</b> ${s} point(s) signal\xE9(s) \xE0 tort.`:'<b class="good">\u2714 Inspection juste : le pont est conforme.</b>':r?a=`<b class="good">\u2714 D\xE9fectuosit\xE9 d\xE9tect\xE9e : ${Se(Ri[e.defect].t)}.</b> Le pont est \xE9tiquet\xE9 et retir\xE9 du service. Votre superviseur vous assigne un pont conforme pour l'exercice.`:a=`<b class="bad">\u2716 D\xE9fectuosit\xE9 non d\xE9tect\xE9e : ${Se(Ri[e.defect].t)}.</b> ${Se(Ri[e.defect].bad)} Ce pont ne devait pas \xEAtre utilis\xE9 (\u2212${un.inspection.pts}).`,n.innerHTML=a,this.pendingFaults=[],e.defect>=0&&!r&&this.pendingFaults.push("inspection");for(let o=0;o<Math.min(2,s);o++)this.pendingFaults.push("inspection_false");D("#insp-submit").textContent="Continuer \u25B6",D("#insp-submit").onclick=()=>this.showBrief()}showBrief(){let e=this.ex;this.mode="brief",this.showScreen("#brief"),D("#brief-title").textContent=e.title,D("#brief-meta").textContent=`${e.level} \xB7 ${e.steps.length} \xE9tape${e.steps.length>1?"s":""} \xB7 not\xE9 sur 100${this.best[e.id]!==void 0?` \xB7 meilleur r\xE9sultat : ${this.best[e.id]}`:""}`,D("#brief-text").textContent=e.text,D("#brief-goals").innerHTML=e.goals.map(n=>`<li>${Se(n)}</li>`).join("");let t=D("#brief-keys");t||(D("#brief-goals").insertAdjacentHTML("afterend",'<div class="brief-extra"><div id="brief-drive"></div><div id="brief-keys" class="brief-keys"></div></div>'),t=D("#brief-keys")),D("#brief-drive").innerHTML=`<h4>Niveau de conduite</h4><div class="drive-seg" role="group" aria-label="Niveau de conduite">
      <button type="button" data-drive="initiation"><b>Initiation</b><small>Vitesse 2 bloqu\xE9e, balancement amorti, ligne d'aplomb sous la charge</small></button>
      <button type="button" data-drive="normal"><b>Normal</b><small>Comportement r\xE9el du pont, 2 vitesses</small></button></div>`,Ge("#brief-drive [data-drive]").forEach(n=>{n.onclick=()=>this.setDrive(n.dataset.drive)}),this.syncDrive(),t.innerHTML=this.controlsHelp()}controlsHelp(){let e=this.input.padWas?"pad":this.input.device,t="<li>La <b>tache bleue</b> au sol montre l'aplomb du crochet : visez avec elle.</li>";return e==="pad"?`<h4>Manette</h4><ul><li><b>Manche gauche</b> : pont (nord, sud) et chariot (est, ouest). Poussez peu = lent.</li><li><b>Manche droit</b> : monter, descendre. <b>G\xE2chette droite (RT)</b> : vitesse 2.</li><li><b>Bouton du bas (A)</b> : klaxon \xB7 <b>bouton de gauche (X)</b> : \xE9linguer \xB7 <b>bouton de droite (B)</b> : arr\xEAt d'urgence.</li><li><b>Bouton Menu \u2630</b> : pause.</li>${t}</ul>`:e==="touch"?`<h4>Bo\xEEte de commande</h4><ul><li><b>Pouce gauche</b> : la croix d\xE9place le pont (N, S) et le chariot (E, O). Glissez le pouce d'une fl\xE8che \xE0 l'autre.</li><li><b>Pouce droit</b> : Monter et Descendre. Arr\xEAt d'urgence en haut, \xE0 droite.</li><li>Niveau Normal : glissez le pouce vers l'ext\xE9rieur pour la vitesse 2.</li>${t}</ul>`:`<h4>Clavier</h4><ul><li><kbd>\u2191</kbd> <kbd>\u2193</kbd> : pont (nord, sud) \xB7 <kbd>\u2190</kbd> <kbd>\u2192</kbd> : chariot (ouest, est)</li><li><kbd>R</kbd> <kbd>F</kbd> : monter, descendre \xB7 <kbd>Maj</kbd> (maintenir) : vitesse 2</li><li><kbd>H</kbd> : klaxon \xB7 <kbd>Entr\xE9e</kbd> : \xE9linguer \xB7 <kbd>Espace</kbd> : arr\xEAt d'urgence \xB7 <kbd>\xC9chap</kbd> : pause</li>${t}</ul>`}startPlay(){this.ensure3D(),this.narrator.stop();let e=this.ex,t=this.settings.drive==="initiation";this.world.clear(),this.sim.reset({...e.pose,assist:t}),_r.extra=t?.3:0,this.safety.reset(),this.safety.fdcAllowed=!1,this.justDetached=null,D("#toasts").innerHTML="",e.setup.call(e,this);for(let n of this.pendingFaults||[])this.safety.cool={},this.safety.penalty(n);this.stepIdx=0,this.elapsed=0,this.camIdx=0,this.opPos=null,this.mode="play",this.showScreen(null),this.input.enabled=!0,D("#hud").classList.remove("hidden"),D("#ex-title").textContent=e.title,this.syncDrive(),this.showStep()}showStep(){let e=this.ex,t=e.steps[this.stepIdx];D("#step-count").textContent=e.free?"Libre":`${Math.min(this.stepIdx+1,e.steps.length)} / ${e.steps.length}`,D("#step-text").textContent=t?t.text:"",D("#step-hint").textContent=t&&t.hint?t.hint:"",D("#step-bar").style.width=`${this.stepIdx/e.steps.length*100}%`,this.safety.fdcAllowed=!!(t&&t.fdc)}action(e){if(e==="pause"){this.mode==="play"?(this.mode="pause",this.showScreen("#pause")):this.mode==="pause"?this.resume():this.mode==="demo"&&this.setDemoPaused(!this.demoPaused);return}if(e==="camera"){this.camIdx++,this.opPos=null,D("#cam-label").textContent=["Op\xE9rateur","Vue d'ensemble","Dessus"][this.camIdx%3];return}if(this.mode!=="play")return;let t=this.sim;if(e==="horn"&&(t.horn(),this.sfx.horn()),e==="estop"&&(t.setEstop(!0),this.toast(`Arr\xEAt d'urgence : tous les mouvements sont coup\xE9s. Appuyez sur Marche${this.key("on")} pour r\xE9armer.`,"warn")),e==="on"&&t.estop&&(t.setEstop(!1),this.toast("Pont r\xE9arm\xE9.","info")),e==="rig")if(t.load){let n=t.load;t.detach()?(this.justDetached={load:n,y:t.hookY},this.toast("\xC9lingues retir\xE9es par l'\xE9lingueur.","info")):this.toast("D\xE9posez la charge et donnez du mou au c\xE2ble avant de retirer les \xE9lingues.","warn")}else t.attach()?(this.justDetached=null,this.toast("Charge \xE9lingu\xE9e. Montez lentement pour tendre les \xE9lingues.","info")):this.toast(this.rigAdvice(),"warn")}key(e){let t=this.input.device,n={kbd:{rig:"Entr\xE9e",on:"E",horn:"H",estop:"Espace",fast:"Maj",pause:"\xC9chap",camera:"C"},pad:{rig:"bouton de gauche (X)",on:"bouton Affichage \u29C9",horn:"bouton du bas (A)",estop:"bouton de droite (B)",fast:"g\xE2chette droite (RT)",pause:"bouton Menu \u2630",camera:"bouton du haut (Y)"}}[t];return n&&n[e]?` (${n[e]})`:""}rigAdvice(){let e=this.sim,t=e.nearestLoad(2.5),n=e.hookPos;if(!t)return"Le crochet n'est pas en place. Arr\xEAtez le crochet au-dessus de la charge, puis descendez-le jusqu'au dessus de la charge.";let s=t.x-n.x,r=t.z-n.z,a=[];return Math.abs(s)>.15&&a.push(`${ts(Math.abs(s))} m vers le ${s>0?"nord":"sud"}`),Math.abs(r)>.15&&a.push(`${ts(Math.abs(r))} m vers l'${r>0?"est":"ouest"}`),a.length?`Centrez le crochet au-dessus de la charge : ${a.join(" et ")}.`:"Descendez le crochet jusqu'au dessus de la charge, puis faites \xE9linguer."}padPrimary(){let e=["#brief","#pause","#report","#inspection","#demo-end","#quiz"].map(n=>D(n)).find(n=>n&&!n.classList.contains("hidden")),t=e&&[...e.querySelectorAll("button.primary")].find(n=>n.offsetParent!==null);t&&t.click()}setDrive(e){this.settings.drive=e,mt.set("settings",this.settings),this.sim&&(this.sim.assist=e==="initiation"),_r.extra=e==="initiation"?.3:0,this.syncDrive()}syncDrive(){let e=this.settings.drive==="initiation";document.body.classList.toggle("drive-ini",e),Ge(".drive-chip").forEach(t=>{t.textContent=e?"Initiation":"Normal",t.title=e?"Niveau Initiation : vitesse 2 bloqu\xE9e, balancement amorti":"Niveau Normal"}),Ge("[data-drive]").forEach(t=>{t.classList.toggle("on",t.dataset.drive===this.settings.drive),t.setAttribute("aria-pressed",String(t.dataset.drive===this.settings.drive))})}resume(){this.mode="play",this.showScreen(null),this.input.enabled=!0,D("#hud").classList.remove("hidden")}updatePlay(e){this.elapsed+=e;let t=this.input.read();for(Object.assign(this.sim.cmd,t),this.acc+=e;this.acc>=Ii;)this.sim.step(Ii),this.acc-=Ii;this.safety.check(e);let n=this.ex;n.tick&&n.tick.call(n,this,e);let s=n.steps[this.stepIdx];if(s&&s.check.call(n,this)){if(this.stepIdx++,this.sfx.ding(),this.stepIdx>=n.steps.length){this.finish(!0);return}this.toast("\u2714 \xC9tape r\xE9ussie.","good"),this.showStep()}if(this.safety.failed){this.finish(!1);return}this.updateHud()}updateHud(){let e=this.sim,t=performance.now();if(t-(this.lastHud||0)<80)return;this.lastHud=t,D("#score").textContent=this.safety.score;let n=Math.floor(this.elapsed);D("#timer").textContent=`${Math.floor(n/60)}:${String(n%60).padStart(2,"0")}`,D("#st-power").classList.toggle("on",e.powered&&!e.estop),D("#st-estop").classList.toggle("bad",e.estop);let s=!!e.cmd.fast&&!e.assist;D("#st-speed").classList.toggle("on",s),D("#g-weight").textContent=`${e.weight.toLocaleString("fr-CA")} kg`,D("#cd-hook").textContent=`${ts(e.hookPos.y,2)} m`;let r=e.load;D("#cd-clear").textContent=r&&r.lifted?`${ts(Math.max(0,r.g.position.y-this.world.supportY(r.x,r.z,.3)),2)} m`:"\u2014";let a=e.swingDeg;D("#cd-swing").textContent=`${ts(a)}\xB0`,D("#cd-swing").classList.toggle("bad",a>6);let o=hi(Math.atan2(Math.sin(e.thx),1)*180/Math.PI*5,-60,60);D("#cd-needle").setAttribute("transform",`rotate(${-o} 60 2)`);let l=[];Math.abs(e.vx)>.02&&l.push(e.vx>0?"N":"S"),Math.abs(e.vz)>.02&&l.push(e.vz>0?"E":"O"),Math.abs(e.vy)>.005&&l.push(e.vy>0?"\u25B2":"\u25BC"),D("#cd-move").textContent=l.length?l.join(" ")+(s?" \xB7 V2":" \xB7 V1"):"\u2014";let c=D("#pendant .pd-rig");c.textContent=e.load?"Retirer les \xE9lingues":"\xC9linguer";let h=e.load?null:e.canAttach(),u=!!(e.load?e.canDetach():h);c.classList.toggle("ready",u);let f=this.justDetached;f&&(e.load||e.hookY>f.y+.5||h!==f.load)&&(this.justDetached=null),!e.load&&u&&!this.justDetached&&!this.rigTold&&t-(this.rigToldT||0)>8e3&&(this.rigTold=!0,this.rigToldT=t,this.toast(`\u2714 Crochet en place. Appuyez sur \xC9linguer${this.key("rig")}.`,"good"),this.sfx.ding()),(e.load||!u)&&(this.rigTold=!1);let p=D("#warn"),g=D("#toasts").children.length>0;this.safety.warn&&!g?(p.dataset.t!==this.safety.warn&&(p.dataset.t=this.safety.warn,p.textContent="\u26A0 "+this.safety.warn),p.classList.remove("hidden")):p.classList.add("hidden"),this.drawMap()}drawMap(){let e=D("#minimap"),t=e.getContext("2d"),n=e.width,s=e.height,r=Math.min(n/(2*Ue+3),s/(2*et+4)),a=(m,d)=>[n/2+d*r,s/2-m*r],o=(m,d,S,w)=>{let[v,C]=a(m,d),[E,R]=a(S,w);return[Math.min(v,E),Math.min(C,R),Math.abs(E-v),Math.abs(R-C)]};t.clearRect(0,0,n,s),t.fillStyle="rgba(20,28,36,.6)",t.fillRect(0,0,n,s),t.strokeStyle="rgba(255,255,255,.35)",t.lineWidth=2;for(let m of[-1,1]){let[d,S]=a(-et,m*Ue),[w,v]=a(et,m*Ue);t.beginPath(),t.moveTo(d,S),t.lineTo(w,v),t.stroke()}t.fillStyle="#6b7884";for(let m of this.world.obstacles)t.fillRect(...o(m.minX,m.minZ,m.maxX,m.maxZ));t.strokeStyle="#2ecc71",t.lineWidth=2;for(let m of this.world.zones)t.strokeRect(...o(m.x-m.w/2,m.z-m.d/2,m.x+m.w/2,m.z+m.d/2));for(let m of this.world.loads)t.fillStyle=m===this.sim.load?"#f5b800":"#c9a16a",t.fillRect(...o(m.x-m.size[0]/2,m.z-m.size[2]/2,m.x+m.size[0]/2,m.z+m.size[2]/2));for(let m of this.world.workers){let[d,S]=a(m.x,m.z);t.fillStyle="#ff7a00",t.beginPath(),t.arc(d,S,5,0,7),t.fill()}let[l,c]=a(this.sim.x,-Ue),[h]=a(this.sim.x,Ue);t.strokeStyle="#f5b800",t.lineWidth=4,t.beginPath(),t.moveTo(l,c),t.lineTo(h,c),t.stroke();let u=this.crane.hookPos,[f,p]=a(u.x,u.z);t.fillStyle="#2a7bff",t.beginPath(),t.arc(f,p,6,0,7),t.fill();let g=this.ex&&this.ex.steps[this.stepIdx],x=g&&g.target?g.target.call(this.ex,this):null;if(x){let[m,d]=a(x.x,x.z);t.strokeStyle="#00e5ff",t.setLineDash([6,5]),t.lineWidth=2,t.beginPath(),t.moveTo(f,p),t.lineTo(m,d),t.stroke(),t.setLineDash([]),t.beginPath(),t.arc(m,d,9,0,7),t.stroke()}t.fillStyle="rgba(255,255,255,.75)",t.font="700 30px Barlow Condensed, sans-serif",t.textAlign="center",t.fillText("N",n/2,28),t.fillText("S",n/2,s-6),t.fillText("E",n-14,s/2+10),t.fillText("O",16,s/2+10),t.textAlign="start"}finish(e,t=!1){let n=this.ex,s=this.safety;this.mode="report",this.input.enabled=!1;let r=s.failed,a=r?0:s.score,o=!r&&(e||n.free||t&&n.free)&&a>=this.settings.pass,l=Math.floor(this.elapsed),c={};for(let x of s.faults)c[x.id]=(c[x.id]||0)+1;let h=x=>un[x].critical?0:un[x].advice?2:1,u=Object.entries(c).sort((x,m)=>h(x[0])-h(m[0])).map(([x,m])=>{let d=un[x];return`<tr${d.advice?' class="advice"':""}><td><b>${Se(d.label)}</b>${m>1?` <span class="tag">\xD7 ${m}</span>`:""}<div class="rep-why">${Se(d.why)}</div>${d.th?`<button class="sec-link" data-act="review-th" data-th="${Se(d.th)}">Revoir la fiche \xAB ${Se(sn.find(S=>S.t===d.th).w)} \xBB \u25B8</button>`:""}</td><td>${d.critical?'<b class="bad">\xC9chec</b>':d.advice?"Conseil":`\u2212${d.pts*m}`}</td></tr>`}).join(""),f=this.best[n.id];!n.free&&e&&!r&&(f===void 0||a>f)&&(this.best[n.id]=a,mt.set("best",this.best),this.buildExerciseCards());let p=this.settings.drive==="initiation";p&&!r&&(e||n.free)?this.settings.cleanRuns=(this.settings.cleanRuns||0)+1:r&&(this.settings.cleanRuns=0),mt.set("settings",this.settings);let g=p&&this.settings.cleanRuns>=2&&!r;D("#report-body").innerHTML=`<h2>Bilan \xB7 ${Se(n.title)}</h2>
      <div class="rep-score ${o?"good":"bad"}">${a}<small> / 100</small></div>
      <p class="quiz-verdict ${o?"good":"bad"}">${r?`\u2716 Faute grave : ${Se(un[r].label.toLowerCase())}.`:!e&&!n.free?"\u21BA Exercice interrompu.":o?"\u2714 Exercice r\xE9ussi.":`\u21BA Seuil de r\xE9ussite non atteint (${this.settings.pass}).`}</p>
      <p class="meta">Dur\xE9e : ${Math.floor(l/60)} min ${l%60} s${n.free?"":` \xB7 \xC9tapes : ${Math.min(this.stepIdx,n.steps.length)} / ${n.steps.length}`}${n.maxSwing!==void 0?` \xB7 Balancement maximal : ${ts(n.maxSwing)}\xB0`:""} \xB7 Niveau ${p?"Initiation":"Normal"}${!n.free&&this.best[n.id]!==void 0?` \xB7 Meilleur r\xE9sultat : ${this.best[n.id]}`:""}</p>
      ${g?'<div class="drive-offer"><b>Bravo : 2 exercices sans faute grave.</b> Passez au niveau Normal : le pont a ses 2 vitesses et la charge balance comme sur un vrai pont. <button class="primary" data-act="drive-normal">Passer au niveau Normal</button></div>':""}
      ${u?`<table class="rules-table rules-2col">${u}</table>${Object.keys(c).some(x=>un[x].advice)?`<p class="meta">Les conseils ne retirent aucun point. Chaque conseil s'affiche une seule fois pendant l'exercice.</p>`:""}`:'<p class="good"><b>Aucune faute : man\u0153uvres s\xE9curitaires.</b></p>'}`,this.showScreen("#report"),this.sfx.setMotor(0)}onSimEvent(e,t){if(this.mode==="play"&&this.safety.onEvent(e,t),e==="setdown"&&this.mode==="play"&&this.ex&&this.ex.zone&&t.load===this.ex.load&&!ri(t.load,this.ex.zone,this.ex.zoneTol)&&this.toast("Charge hors de la zone verte. Remontez-la un peu, centrez-la au-dessus de la zone, puis d\xE9posez-la.","warn"),e==="setdown"&&this.mode==="play"&&this.ex&&this.ex.zone&&t.load===this.ex.load&&ri(t.load,this.ex.zone,this.ex.zoneTol)){let n=Math.hypot(t.load.x-this.ex.zone.x,t.load.z-this.ex.zone.z);this.toast(`\u2714 Charge d\xE9pos\xE9e \xE0 ${Math.round(n*100)} cm du centre de la zone.`,"good")}e==="horn"&&this.mode==="demo"&&this.sfx.horn(),e==="impact"&&(this.sfx.thud(Math.min(1,(t.speed||3)/6)),this.shake=.6),e==="collide"&&(this.sfx.thud(.4),this.mode==="play"&&t.what!=="personne"&&setTimeout(()=>{this.mode==="play"&&this.toast("Charge bloqu\xE9e. Arr\xEAtez, reculez, puis montez la charge au-dessus de l'obstacle.","warn")},1600)),(e==="drop"||e==="twoblock")&&this.sfx.snap(),e==="hit_person"&&t.worker&&t.worker.fall(t.load&&t.load.x>t.worker.x?-1:1),e==="overload"&&this.mode==="play"&&this.sfx.buzz(),e==="fdc"&&this.sfx.tone(600,.15,"square",.12)}toast(e,t="info",n=""){var h;let s=D("#toasts"),r=performance.now(),a=(h={info:0,good:1,warn:2,bad:3}[t])!=null?h:0,o=this.msg;if(o&&o.el.isConnected&&(o.text===e&&r-o.t<3e3||a<o.rank&&r-o.t<2500))return;s.innerHTML="";let l=document.createElement("div");l.className=`toast ${t}`;let c=document.body.classList.contains("mobile")||innerHeight<500;l.innerHTML=Se(e)+(n&&t==="bad"&&!c?`<small>${Se(n)}</small>`:""),s.appendChild(l),this.msg={el:l,text:e,rank:a,t:r},setTimeout(()=>{l.classList.add("out"),setTimeout(()=>l.remove(),400)},t==="bad"?6e3:3500)}demoPageOn(){let e=document.body.classList;return!e.contains("mobile")&&!e.contains("phone-ui")&&innerWidth>1e3&&innerWidth-this.navWidth()>=innerHeight*1.1}demoPageCheck(){let e=this.demoPageOn();this.mode==="demo"&&this.demoArmed&&!e?this.quitDemo():this.mode==="menu"&&this.currentTab==="demo"&&e&&(this.quietIntro=!0,this.selectTab("demo"),this.quietIntro=!1)}openDemoPage(){let e=this.demosSeen||{},t=this.demoPick||pt.find(n=>!e[n.id])||pt[0];this.demoPick=null,this.startDemo(t,!0)}startDemo(e,t=!1){this.ensure3D(),this.narrator.stop(),this.mode==="explore"&&this.explorer.exit(null),this.demo=e,this.mode="demo",this.showScreen(null),D("#menu").classList.add("hidden"),D("#hud").classList.remove("hidden"),document.body.classList.add("demo"),["#demo-cap","#demo-side","#demo-film"].forEach(n=>D(n).classList.remove("hidden")),Ge("#demo-strip [data-demo]").forEach(n=>n.classList.toggle("on",+n.dataset.demo===pt.indexOf(e))),this.demoRuns=[{kind:"bad",speed:1},{kind:"replay",speed:.4},{kind:"good",speed:1}],this.demoRetenir=!1,this.buildTimeline(),this.demoLayoutKey=null,this.layoutDemo(),document.fonts&&document.fonts.ready.then(()=>{this.demoLayoutKey=null,this.mode==="demo"&&this.layoutDemo()}),this.startRun(0),this.demoTick(),this.demoArmed=!0,document.body.classList.add("demo-wait"),D("#demo-go").classList.remove("hidden"),this.demoPaused=!0,this.syncDemoPlay(),this.sideSync(),t||this.setDemoPaused(!1)}demoWaitOff(){this.demoArmed=!1,document.body.classList.remove("demo-wait"),D("#demo-go").classList.add("hidden")}phaseOf(e){return e.kind==="good"?this.demo.good:this.demo.bad}startRun(e){this.runIdx=e;let t=this.demoRuns[e],n=this.phaseOf(t);this.world.clear(),this.sim.reset({x:0,z:0,hookY:5}),this.safety.reset(),this.safety.enabled=!1,this.demoT=0,this.acc=0,this.fired=n.script.map(()=>!1),n.setup.call(n,this),this.camSnap=!0,this.capIdx=-1,this.demoRetenir=!1,Ge("#demo-tl .dtl-seg").forEach((s,r)=>s.classList.toggle("on",r===e)),this.sideSync()}demoTick(){let e=this.demoRuns[this.runIdx],t=this.phaseOf(e);this.demoT+=Ii,t.script.forEach((n,s)=>{this.fired[s]||(n.t!==void 0&&this.demoT>=n.t||n.when&&n.when.call(t,this))&&(this.fired[s]=!0,n.do.call(t,this))}),this.sim.step(Ii),t.tick&&t.tick.call(t,this),this.world.update(Ii)}updateDemo(e){if(this.input.read(),this.layoutDemo(),this.demoRetenir)return;let t=this.demoRuns[this.runIdx],n=this.phaseOf(t);if(!this.demoPaused)for(this.acc+=e*t.speed;this.acc>=Ii;)this.demoTick(),this.acc-=Ii;let s=n.caps||[],r=-1;s.forEach((a,o)=>{this.demoT>=a[0]&&(r=o)}),r!==this.capIdx&&(this.capIdx=r,this.sideSync(),r>=0&&this.settings.narration&&!this.demoPaused&&t.kind!=="replay"&&this.narrator.say(s[r][1],!1)),this.syncTimeline(),this.demoT>=n.dur&&(this.runIdx+1<this.demoRuns.length?this.startRun(this.runIdx+1):this.startRetenir())}startRetenir(){this.demoRetenir=!0,this.sideSync();let e="\xC0 retenir. "+this.demo.lesson.join(" ");this.settings.narration&&this.narrator.say(e,!1);let t=this.demo;clearTimeout(this.retenirT),this.retenirT=setTimeout(()=>{this.mode==="demo"&&this.demo===t&&this.demoRetenir&&this.endDemo()},Math.max(3500,e.length*65))}sideSync(){var g;let e=this.demo;if(!e||!D("#demo-side"))return;let t=pt.indexOf(e),n=this.runIdx||0,s=this.demoRuns?this.demoRuns[n].kind:"bad",r="Pratique \xE0 risque",a="bad";this.demoRetenir?(r="\xC0 retenir",a="good"):s==="good"?(r="Bonne pratique",a="good"):s==="replay"&&(r="Reprise au ralenti",a="key"),D("#ds-num").textContent=`Situation ${t+1} sur ${pt.length}`;let o=D("#ds-badge");o.textContent!==r&&(o.textContent=r,o.className="ds-badge "+a),D("#ds-title").textContent=e.title;let l=(x,m)=>(m===1/0?x.caps:x.caps.filter((d,S)=>S<=m)).map(d=>({t:d[1]})),c=(g=this.capIdx)!=null?g:-1,h=[];this.demoArmed?h.push({cls:"key",h:"Que va-t-il se passer ?",items:[{t:e.predict},...e.focus?[{t:e.focus}]:[]]}):(h.push({cls:"bad",h:"Pratique \xE0 risque",items:l(e.bad,n>0?1/0:c)}),n>=1&&h.push({cls:"key",h:"Reprise au ralenti",items:[{t:e.focus||"La m\xEAme sc\xE8ne, au ralenti : observez le geste qui cr\xE9e le danger."}]}),n>=2&&h.push({cls:"good",h:"Bonne pratique",items:l(e.good,this.demoRetenir?1/0:c)}),this.demoRetenir&&h.push({cls:"ret",h:"\xC0 retenir",items:e.lesson.map(x=>({t:x}))}));let u=this.demoArmed?"key":this.demoRetenir?"ret":s==="good"?"good":s==="replay"?"key":"bad",f=h.filter(x=>x.items.length).map(x=>`<section class="dl-part ${x.cls}${x.cls===u?" act":""}"><h4>${Se(x.h)}</h4><ul>${x.items.map((m,d)=>`<li class="${x.cls===u&&d===x.items.length-1?"on":""}">${Se(m.t)}</li>`).join("")}</ul></section>`).join(""),p=D("#ds-log");if(p&&p.dataset.h!==f){p.innerHTML=f,p.dataset.h=f;let x=p.querySelector("li.on");x&&x.scrollIntoView({block:"nearest"})}}layoutDemo(){let e=D("#demo-side"),t=D("#demo-film"),n=D("#demo-cap");if(!e||!t||!n)return;let s=innerWidth,r=innerHeight,a=document.body.classList.contains("phone-ui"),o=a?Math.round(D("#side-nav").getBoundingClientRect().bottom):0,l=this.navWidth(),c=D("#demo-strip"),h=`${s}x${r}x${l}x${o}x${this.uiScale||1}x${n.offsetHeight}x${this.demoPageOn()}x${c?c.offsetHeight:0}`;if(h===this.demoLayoutKey)return;this.demoLayoutKey=h;let u=D("#hud").getBoundingClientRect(),f=u.left,p=u.top,g=(F,X,H,ne,ae)=>Object.assign(F.style,{left:`${X-f}px`,top:`${H-p}px`,width:`${ne}px`,height:ae==null?"":`${ae}px`}),x=s<1e3?8:16,m=Math.max(l,Math.round(u.left))+x,d=s-m-x,S=s<=800&&r>s||d<(r-o)*.95;document.body.classList.toggle("demo-portrait",S);let w=F=>document.body.classList.toggle("demo-wrapcap",F<1e3),v=D("#demo-strip");if(S){v.classList.add("hidden"),document.body.classList.remove("demo-wide"),w(d);let F=d,X=Math.round(Math.min(F*.9,(r-o)*.5));g(t,m,o+x,F,X),g(n,m,o+x+X+x,F,null);let H=o+x+X+x+n.offsetHeight+x;g(e,m,H,F,Math.max(80,r-H-x)),this.placeDemoGo();return}let C=!a&&this.demoPageOn();v.classList.toggle("hidden",!C),document.body.classList.toggle("demo-wide",C);let E=m,R=d,I=o+x,b=r-x,y=x;if(C){let F=this.uiScale||1,X=Math.round(48*F),H=Math.round(22*F),ne=Math.round(18*F);E=l+X,R=s-E-X,b=r-ne,y=12;let ae=pt.length+1,_e=(R/F-(ae-1)*8)/ae,De=Math.round(hi(Math.min(_e/2.2,r*.1/F),34,100));v.style.setProperty("--ds-ph",`${Math.round(De*F)}px`),Object.assign(v.style,{left:`${E-f}px`,top:`${H-p}px`,width:`${R}px`}),I=H+Math.round(v.getBoundingClientRect().height)+y}let L=Math.round(hi(R*(s<1e3?.36:.33),230,640)),z=E+L+y,P=E+R-z;w(P),g(e,E,I,L,b-I),g(n,z,0,P,null);let B=n.offsetHeight,q=b-I-y-B;g(t,z,I,P,q),n.style.top=`${I+q+y-p}px`,this.placeDemoGo()}placeDemoGo(){let e=D("#demo-go"),t=D("#demo-film");if(!e||!t)return;let n=t.getBoundingClientRect(),s=D("#hud").getBoundingClientRect(),r=parseFloat(getComputedStyle(e).zoom)||1;Object.assign(e.style,{left:`${Math.round((n.left+n.width/2-s.left)/r)}px`,top:`${Math.round((n.top+n.height/2-s.top)/r)}px`})}demoFrame(){let e=D("#demo-film");if(!e||e.classList.contains("hidden"))return null;let t=e.getBoundingClientRect();return t.width<20||t.height<20?null:(this.camera.aspect=t.width/t.height,this.camera.updateProjectionMatrix(),t)}renderDemoFrame(e){let t=this.renderer,n=innerHeight;t.setScissorTest(!1),t.setViewport(0,0,innerWidth,n),t.setClearColor(15331058,1),t.clear();let s=Math.round(e.left),r=Math.round(n-e.bottom),a=Math.round(e.width),o=Math.round(e.height);t.setViewport(s,r,a,o),t.setScissor(s,r,a,o),t.setScissorTest(!0),t.render(this.scene,this.camera),t.setScissorTest(!1),t.setViewport(0,0,innerWidth,n)}setDemoPaused(e){if(!e&&this.demoArmed){this.demoWaitOff(),this.narrator.stop(),this.startRun(0),this.demoPaused=!1,this.syncDemoPlay(),this.settings.narration&&this.narrator.say(this.demo.predict,!0);return}this.demoPaused=e,this.syncDemoPlay(),e?this.narrator.pause():this.narrator.paused&&this.narrator.resume()}syncDemoPlay(){let e=D("#demo-tl .dtl-play");e&&(e.classList.toggle("paused",!!this.demoPaused),e.title=this.demoPaused?"Lecture (\xC9chap)":"Pause (\xC9chap)");let t=D("#demo-tl");t&&t.classList.toggle("paused",!!this.demoPaused)}demoDur(e){let t=this.demoRuns[e];return this.phaseOf(t).dur/t.speed}demoPos(){let e=0;for(let t=0;t<this.runIdx;t++)e+=this.demoDur(t);return e+this.demoT/this.demoRuns[this.runIdx].speed}seekGlobal(e){this.demoArmed&&this.demoWaitOff();let t=0;for(e=Math.max(0,e);t<this.demoRuns.length-1&&e>this.demoDur(t);)e-=this.demoDur(t),t++;this.startRun(t);let n=Math.min(this.phaseOf(this.demoRuns[t]).dur-.05,e*this.demoRuns[t].speed);for(;this.demoT<n;)this.demoTick();this.camSnap=!0,this.narrator.stop(),this.sideSync()}buildTimeline(){let e=D("#demo-tl"),t=pt.indexOf(this.demo),n=pt.length,s=l=>`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${l}" fill="currentColor"/></svg>`,r={bad:"Pratique \xE0 risque",replay:"Ralenti",good:"Bonne pratique"};e.innerHTML=`<div class="dtl-trans" role="group" aria-label="Lecture">
        <button class="dtl-btn" data-tl="prev" title="D\xE9but de la situation" aria-label="D\xE9but de la situation">${s("M6 5h2v14H6zM20 5v14L9 12z")}</button>
        <button class="dtl-btn" data-tl="back" title="Reculer de 5 s" aria-label="Reculer de 5 secondes">${s("M11 6v12L3 12zM21 6v12l-8-6z")}</button>
        <button class="dtl-btn dtl-play" data-tl="play" title="Lecture ou pause (\xC9chap)" aria-label="Lecture ou pause"><svg class="i-pause" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 5h4v14H7zM13 5h4v14h-4z" fill="currentColor"/></svg><svg class="i-play" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 5v14l12-7z" fill="currentColor"/></svg></button>
        <button class="dtl-btn" data-tl="fwd" title="Avancer de 5 s" aria-label="Avancer de 5 secondes">${s("M13 6v12l8-6zM3 6v12l8-6z")}</button>
        <button class="dtl-btn" data-tl="next" title="${t+1<n?"Situation suivante":"Terminer"}" aria-label="Situation suivante">${s("M16 5h2v14h-2zM4 5v14l11-7z")}</button>
      </div>
      <div class="dtl-track"><div class="dtl-segs">${this.demoRuns.map((l,c)=>`<button class="dtl-seg ${l.kind}" data-run="${c}" style="flex:${this.demoDur(c).toFixed(2)}" title="${r[l.kind]}"><i></i><span>${r[l.kind]}</span></button>`).join("")}</div>
        <input type="range" id="dtl-range" min="0" max="100" step="0.05" value="0" aria-label="Position dans la situation"></div>
      <span id="dtl-time" class="dtl-time">0:00</span><span class="dtl-dn" title="${Se(this.demo.title)}">Situation ${t+1} / ${n}</span>`;let a=(l,c)=>e.querySelector(l).addEventListener("click",c);a('[data-tl="prev"]',()=>{this.seekGlobal(0),this.setDemoPaused(!1)}),a('[data-tl="back"]',()=>this.seekGlobal(this.demoPos()-5)),a('[data-tl="fwd"]',()=>this.seekGlobal(this.demoPos()+5)),a('[data-tl="play"]',()=>this.setDemoPaused(!this.demoPaused)),a('[data-tl="next"]',()=>{this.narrator.stop(),t+1<n?this.startDemo(pt[t+1]):this.endDemo()}),e.querySelectorAll("[data-run]").forEach(l=>l.addEventListener("click",()=>{this.demoArmed&&this.demoWaitOff(),this.narrator.stop(),this.startRun(+l.dataset.run),this.setDemoPaused(!1)}));let o=D("#dtl-range");o.addEventListener("input",()=>{let l=this.demoRuns.reduce((c,h,u)=>c+this.demoDur(u),0);this.seekGlobal(o.value/100*l)})}syncTimeline(){let e=this.demoRuns.reduce((o,l,c)=>o+this.demoDur(c),0),t=this.demoPos(),n=D("#dtl-range");n&&document.activeElement!==n&&(n.value=t/e*100);let s=o=>`${Math.floor(o/60)}:${String(Math.floor(o%60)).padStart(2,"0")}`,r=`${s(t)} / ${s(e)}`,a=D("#dtl-time");a.textContent!==r&&(a.textContent=r)}demoHide(){clearTimeout(this.retenirT),["#demo-side","#demo-film","#demo-cap","#demo-strip","#demo-go"].forEach(e=>D(e).classList.add("hidden")),document.body.classList.remove("demo-portrait","demo-wrapcap","demo-wait","demo-wide"),this.demoArmed=!1,this.demoRetenir=!1,this.camera&&(this.camera.aspect=innerWidth/innerHeight,this.camera.updateProjectionMatrix())}endDemo(){let e=this.demo,t=pt.indexOf(e),n=pt[t+1];this.demosSeen[e.id]=!0,mt.set("demosSeen",this.demosSeen),Ge(`#demo-list [data-demo="${t}"]`).forEach(s=>s.classList.add("seen")),Ge(`#demo-strip [data-demo="${t}"]`).forEach(s=>s.classList.add("read")),this.narrator.stop(),this.demoHide(),this.mode="demo-end",D("#hud").classList.add("hidden"),this.sfx.setMotor(0),D("#demo-end-body").innerHTML=`<p class="de-num">Situation ${t+1} sur ${pt.length}</p><h2>${Se(e.title)}</h2>${n?`<p class="de-next">Prochaine : ${t+2}. ${Se(n.title)}</p>`:'<p class="de-next">Cette situation est la derni\xE8re.</p>'}<h4>\xC0 retenir</h4><ul>${e.lesson.map(s=>`<li>${Se(s)}</li>`).join("")}</ul>`,D("#demo-next-btn").textContent=n?"Situation suivante \u25B6":"Quiz de pr\xE9vention \u25B6",D("#demo-next-btn").dataset.act=n?"demo-next":"quiz-demos",D("#demo-next-btn").dataset.from="demo",this.showScreen("#demo-end"),this.syncSteps()}quitDemo(e=!1){this.narrator.stop(),e||(this.demoPick=this.demo),this.demoHide(),document.body.classList.remove("demo"),this.world.clear(),this.sim.reset(),this.mode="menu",this.sfx.setMotor(0),D("#hud").classList.add("hidden"),e||(this.showScreen("#menu"),this.quietIntro=!0,this.selectTab("demo"),this.quietIntro=!1)}};addEventListener("DOMContentLoaded",()=>{try{window.app=new Jc,hd()}catch(i){console.error(i),document.getElementById("loading").textContent="Erreur : impossible de d\xE9marrer la formation. La formation exige WebGL. "+i.message}});})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
