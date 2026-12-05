(()=>{var jl="170";var sd=0,Xc=1,rd=2;var iu=1,Kl=2,kn=3,ci=0,Vt=1,On=2,oi=0,os=1,Yc=2,Zc=3,Jc=4,ad=5,Ci=100,od=101,ld=102,cd=103,hd=104,ud=200,dd=201,fd=202,pd=203,Lo=204,Po=205,md=206,gd=207,vd=208,xd=209,yd=210,_d=211,bd=212,Md=213,Sd=214,Io=0,Do=1,zo=2,us=3,Uo=4,ko=5,No=6,Oo=7,su=0,wd=1,Ed=2,li=0,Td=1,Ad=2,Rd=3,Ql=4,Cd=5,Ld=6,Pd=7;var ru=300,ds=301,fs=302,Fo=303,Bo=304,wa=306,Qs=1e3,Ii=1001,Ho=1002,vn=1003,Id=1004;var yr=1005;var wn=1006,Za=1007;var Di=1008;var Vn=1009,au=1010,ou=1011,er=1012,ec=1013,zi=1014,Fn=1015,lr=1016,tc=1017,nc=1018,ps=1020,lu=35902,cu=1021,hu=1022,gn=1023,uu=1024,du=1025,ls=1026,ms=1027,fu=1028,ic=1029,pu=1030,sc=1031;var rc=1033,$r=33776,Wr=33777,qr=33778,Xr=33779,Vo=35840,Go=35841,$o=35842,Wo=35843,qo=36196,Xo=37492,Yo=37496,Zo=37808,Jo=37809,jo=37810,Ko=37811,Qo=37812,el=37813,tl=37814,nl=37815,il=37816,sl=37817,rl=37818,al=37819,ol=37820,ll=37821,Yr=36492,cl=36494,hl=36495,mu=36283,ul=36284,dl=36285,fl=36286;var Zr=2300,pl=2301,Ja=2302,jc=2400,Kc=2401,Qc=2402;var Dd=3200,zd=3201;var gu=0,Ud=1,ai="",zt="srgb",Ss="srgb-linear",Ea="linear",ct="srgb";var Wi=7680;var eh=519,kd=512,Nd=513,Od=514,vu=515,Fd=516,Bd=517,Hd=518,Vd=519,th=35044;var nh="300 es",Bn=2e3,Jr=2001,hi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Bt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ih=1234567,Ys=Math.PI/180,tr=180/Math.PI;function ws(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Bt[i&255]+Bt[i>>8&255]+Bt[i>>16&255]+Bt[i>>24&255]+"-"+Bt[e&255]+Bt[e>>8&255]+"-"+Bt[e>>16&15|64]+Bt[e>>24&255]+"-"+Bt[t&63|128]+Bt[t>>8&255]+"-"+Bt[t>>16&255]+Bt[t>>24&255]+Bt[n&255]+Bt[n>>8&255]+Bt[n>>16&255]+Bt[n>>24&255]).toLowerCase()}function Nt(i,e,t){return Math.max(e,Math.min(t,i))}function ac(i,e){return(i%e+e)%e}function Gd(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function $d(i,e,t){return i!==e?(t-i)/(e-i):0}function Zs(i,e,t){return(1-t)*i+t*e}function Wd(i,e,t,n){return Zs(i,e,1-Math.exp(-t*n))}function qd(i,e=1){return e-Math.abs(ac(i,e*2)-e)}function Xd(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Yd(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Zd(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Jd(i,e){return i+Math.random()*(e-i)}function jd(i){return i*(.5-Math.random())}function Kd(i){i!==void 0&&(ih=i);let e=ih+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Qd(i){return i*Ys}function ef(i){return i*tr}function tf(i){return(i&i-1)===0&&i!==0}function nf(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function sf(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function rf(i,e,t,n,s){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),h=a((e+n)/2),u=r((e-n)/2),d=a((e-n)/2),p=r((n-e)/2),g=a((n-e)/2);switch(s){case"XYX":i.set(o*h,l*u,l*d,o*c);break;case"YZY":i.set(l*d,o*h,l*u,o*c);break;case"ZXZ":i.set(l*u,l*d,o*h,o*c);break;case"XZX":i.set(o*h,l*g,l*p,o*c);break;case"YXY":i.set(l*p,o*h,l*g,o*c);break;case"ZYZ":i.set(l*g,l*p,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function rs(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function qt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var cr={DEG2RAD:Ys,RAD2DEG:tr,generateUUID:ws,clamp:Nt,euclideanModulo:ac,mapLinear:Gd,inverseLerp:$d,lerp:Zs,damp:Wd,pingpong:qd,smoothstep:Xd,smootherstep:Yd,randInt:Zd,randFloat:Jd,randFloatSpread:jd,seededRandom:Kd,degToRad:Qd,radToDeg:ef,isPowerOfTwo:tf,ceilPowerOfTwo:nf,floorPowerOfTwo:sf,setQuaternionFromProperEuler:rf,normalize:qt,denormalize:rs},Te=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Nt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},He=class i{constructor(e,t,n,s,r,a,o,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],p=n[5],g=n[8],v=s[0],m=s[3],f=s[6],w=s[1],S=s[4],x=s[7],D=s[2],A=s[5],R=s[8];return r[0]=a*v+o*w+l*D,r[3]=a*m+o*S+l*A,r[6]=a*f+o*x+l*R,r[1]=c*v+h*w+u*D,r[4]=c*m+h*S+u*A,r[7]=c*f+h*x+u*R,r[2]=d*v+p*w+g*D,r[5]=d*m+p*S+g*A,r[8]=d*f+p*x+g*R,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,d=o*l-h*r,p=c*r-a*l,g=t*u+n*d+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return e[0]=u*v,e[1]=(s*c-h*n)*v,e[2]=(o*n-s*a)*v,e[3]=d*v,e[4]=(h*t-s*l)*v,e[5]=(s*r-o*t)*v,e[6]=p*v,e[7]=(n*l-c*t)*v,e[8]=(a*t-n*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(ja.makeScale(e,t)),this}rotate(e){return this.premultiply(ja.makeRotation(-e)),this}translate(e,t){return this.premultiply(ja.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},ja=new He;function xu(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function jr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function af(){let i=jr("canvas");return i.style.display="block",i}var sh={};function qs(i){i in sh||(sh[i]=!0,console.warn(i))}function of(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function lf(i){let e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function cf(i){let e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var nt={enabled:!0,workingColorSpace:Ss,spaces:{},convert:function(i,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===ct&&(i.r=Hn(i.r),i.g=Hn(i.g),i.b=Hn(i.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(i.applyMatrix3(this.spaces[e].toXYZ),i.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===ct&&(i.r=cs(i.r),i.g=cs(i.g),i.b=cs(i.b))),i},fromWorkingColorSpace:function(i,e){return this.convert(i,this.workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===ai?Ea:this.spaces[i].transfer},getLuminanceCoefficients:function(i,e=this.workingColorSpace){return i.fromArray(this.spaces[e].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,e,t){return i.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function Hn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function cs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var rh=[.64,.33,.3,.6,.15,.06],ah=[.2126,.7152,.0722],oh=[.3127,.329],lh=new He().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ch=new He().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);nt.define({[Ss]:{primaries:rh,whitePoint:oh,transfer:Ea,toXYZ:lh,fromXYZ:ch,luminanceCoefficients:ah,workingColorSpaceConfig:{unpackColorSpace:zt},outputColorSpaceConfig:{drawingBufferColorSpace:zt}},[zt]:{primaries:rh,whitePoint:oh,transfer:ct,toXYZ:lh,fromXYZ:ch,luminanceCoefficients:ah,outputColorSpaceConfig:{drawingBufferColorSpace:zt}}});var qi,ml=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement=="undefined")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{qi===void 0&&(qi=jr("canvas")),qi.width=e.width,qi.height=e.height;let n=qi.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=qi}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement!="undefined"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&e instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&e instanceof ImageBitmap){let t=jr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Hn(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Hn(t[n]/255)*255):t[n]=Hn(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},hf=0,Kr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:hf++}),this.uuid=ws(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Ka(s[a].image)):r.push(Ka(s[a]))}else r=Ka(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Ka(i){return typeof HTMLImageElement!="undefined"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&i instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&i instanceof ImageBitmap?ml.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var uf=0,tn=class i extends hi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Ii,s=Ii,r=wn,a=Di,o=gn,l=Vn,c=i.DEFAULT_ANISOTROPY,h=ai){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:uf++}),this.uuid=ws(),this.name="",this.source=new Kr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Te(0,0),this.repeat=new Te(1,1),this.center=new Te(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new He,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==ru)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Qs:e.x=e.x-Math.floor(e.x);break;case Ii:e.x=e.x<0?0:1;break;case Ho:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Qs:e.y=e.y-Math.floor(e.y);break;case Ii:e.y=e.y<0?0:1;break;case Ho:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};tn.DEFAULT_IMAGE=null;tn.DEFAULT_MAPPING=ru;tn.DEFAULT_ANISOTROPY=1;var ht=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],p=l[5],g=l[9],v=l[2],m=l[6],f=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+v)<.1&&Math.abs(g+m)<.1&&Math.abs(c+p+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let S=(c+1)/2,x=(p+1)/2,D=(f+1)/2,A=(h+d)/4,R=(u+v)/4,I=(g+m)/4;return S>x&&S>D?S<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(S),s=A/n,r=R/n):x>D?x<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),n=A/s,r=I/s):D<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(D),n=R/r,s=I/r),this.set(n,s,r,t),this}let w=Math.sqrt((m-g)*(m-g)+(u-v)*(u-v)+(d-h)*(d-h));return Math.abs(w)<.001&&(w=1),this.x=(m-g)/w,this.y=(u-v)/w,this.z=(d-h)/w,this.w=Math.acos((c+p+f-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},gl=class extends hi{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new ht(0,0,e,t),this.scissorTest=!1,this.viewport=new ht(0,0,e,t);let s={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:wn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new tn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,s=e.textures.length;n<s;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new Kr(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Gn=class extends gl{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Qr=class extends tn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=vn,this.minFilter=vn,this.wrapR=Ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var vl=class extends tn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=vn,this.minFilter=vn,this.wrapR=Ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var xn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],d=r[a+0],p=r[a+1],g=r[a+2],v=r[a+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(o===1){e[t+0]=d,e[t+1]=p,e[t+2]=g,e[t+3]=v;return}if(u!==v||l!==d||c!==p||h!==g){let m=1-o,f=l*d+c*p+h*g+u*v,w=f>=0?1:-1,S=1-f*f;if(S>Number.EPSILON){let D=Math.sqrt(S),A=Math.atan2(D,f*w);m=Math.sin(m*A)/D,o=Math.sin(o*A)/D}let x=o*w;if(l=l*m+d*x,c=c*m+p*x,h=h*m+g*x,u=u*m+v*x,m===1-o){let D=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=D,c*=D,h*=D,u*=D}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[a],d=r[a+1],p=r[a+2],g=r[a+3];return e[t]=o*g+h*u+l*p-c*d,e[t+1]=l*g+h*d+c*u-o*p,e[t+2]=c*g+h*p+o*d-l*u,e[t+3]=h*g-o*u-l*d-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(r/2),d=l(n/2),p=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*p*g,this._y=c*p*u-d*h*g,this._z=c*h*g+d*p*u,this._w=c*h*u-d*p*g;break;case"YXZ":this._x=d*h*u+c*p*g,this._y=c*p*u-d*h*g,this._z=c*h*g-d*p*u,this._w=c*h*u+d*p*g;break;case"ZXY":this._x=d*h*u-c*p*g,this._y=c*p*u+d*h*g,this._z=c*h*g+d*p*u,this._w=c*h*u-d*p*g;break;case"ZYX":this._x=d*h*u-c*p*g,this._y=c*p*u+d*h*g,this._z=c*h*g-d*p*u,this._w=c*h*u+d*p*g;break;case"YZX":this._x=d*h*u+c*p*g,this._y=c*p*u+d*h*g,this._z=c*h*g-d*p*u,this._w=c*h*u-d*p*g;break;case"XZY":this._x=d*h*u-c*p*g,this._y=c*p*u-d*h*g,this._z=c*h*g+d*p*u,this._w=c*h*u+d*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=n+o+u;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(n>o&&n>u){let p=2*Math.sqrt(1+n-o-u);this._w=(h-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(o>u){let p=2*Math.sqrt(1+o-n-u);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+u-n-o);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Nt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*e._w+n*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let p=1-t;return this._w=p*a+t*this._w,this._x=p*n+t*this._x,this._y=p*s+t*this._y,this._z=p*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-t)*h)/c,d=Math.sin(t*h)/c;return this._w=a*u+this._w*d,this._x=n*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},T=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(hh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(hh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),h=2*(o*t-r*s),u=2*(r*n-a*t);return this.x=t+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Qa.copy(this).projectOnVector(e),this.sub(Qa)}reflect(e){return this.sub(Qa.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Nt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Qa=new T,hh=new xn,Yt=class{constructor(e=new T(1/0,1/0,1/0),t=new T(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(fn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(fn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=fn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,fn):fn.fromBufferAttribute(r,a),fn.applyMatrix4(e.matrixWorld),this.expandByPoint(fn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),_r.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),_r.copy(n.boundingBox)),_r.applyMatrix4(e.matrixWorld),this.union(_r)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,fn),fn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Bs),br.subVectors(this.max,Bs),Xi.subVectors(e.a,Bs),Yi.subVectors(e.b,Bs),Zi.subVectors(e.c,Bs),ei.subVectors(Yi,Xi),ti.subVectors(Zi,Yi),Mi.subVectors(Xi,Zi);let t=[0,-ei.z,ei.y,0,-ti.z,ti.y,0,-Mi.z,Mi.y,ei.z,0,-ei.x,ti.z,0,-ti.x,Mi.z,0,-Mi.x,-ei.y,ei.x,0,-ti.y,ti.x,0,-Mi.y,Mi.x,0];return!eo(t,Xi,Yi,Zi,br)||(t=[1,0,0,0,1,0,0,0,1],!eo(t,Xi,Yi,Zi,br))?!1:(Mr.crossVectors(ei,ti),t=[Mr.x,Mr.y,Mr.z],eo(t,Xi,Yi,Zi,br))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,fn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(fn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Pn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Pn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Pn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Pn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Pn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Pn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Pn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Pn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Pn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Pn=[new T,new T,new T,new T,new T,new T,new T,new T],fn=new T,_r=new Yt,Xi=new T,Yi=new T,Zi=new T,ei=new T,ti=new T,Mi=new T,Bs=new T,br=new T,Mr=new T,Si=new T;function eo(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Si.fromArray(i,r);let o=s.x*Math.abs(Si.x)+s.y*Math.abs(Si.y)+s.z*Math.abs(Si.z),l=e.dot(Si),c=t.dot(Si),h=n.dot(Si);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var df=new Yt,Hs=new T,to=new T,gs=class{constructor(e=new T,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):df.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Hs.subVectors(e,this.center);let t=Hs.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Hs,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(to.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Hs.copy(e.center).add(to)),this.expandByPoint(Hs.copy(e.center).sub(to))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},In=new T,no=new T,Sr=new T,ni=new T,io=new T,wr=new T,so=new T,nr=class{constructor(e=new T,t=new T(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,In)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=In.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(In.copy(this.origin).addScaledVector(this.direction,t),In.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){no.copy(e).add(t).multiplyScalar(.5),Sr.copy(t).sub(e).normalize(),ni.copy(this.origin).sub(no);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Sr),o=ni.dot(this.direction),l=-ni.dot(Sr),c=ni.lengthSq(),h=Math.abs(1-a*a),u,d,p,g;if(h>0)if(u=a*l-o,d=a*o-l,g=r*h,u>=0)if(d>=-g)if(d<=g){let v=1/h;u*=v,d*=v,p=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),p=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-r,-l),r),p=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),p=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(no).addScaledVector(Sr,d),p}intersectSphere(e,t){In.subVectors(e.center,this.origin);let n=In.dot(this.direction),s=In.dot(In)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,In)!==null}intersectTriangle(e,t,n,s,r){io.subVectors(t,e),wr.subVectors(n,e),so.crossVectors(io,wr);let a=this.direction.dot(so),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;ni.subVectors(this.origin,e);let l=o*this.direction.dot(wr.crossVectors(ni,wr));if(l<0)return null;let c=o*this.direction.dot(io.cross(ni));if(c<0||l+c>a)return null;let h=-o*ni.dot(so);return h<0?null:this.at(h/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},_t=class i{constructor(e,t,n,s,r,a,o,l,c,h,u,d,p,g,v,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,h,u,d,p,g,v,m)}set(e,t,n,s,r,a,o,l,c,h,u,d,p,g,v,m){let f=this.elements;return f[0]=e,f[4]=t,f[8]=n,f[12]=s,f[1]=r,f[5]=a,f[9]=o,f[13]=l,f[2]=c,f[6]=h,f[10]=u,f[14]=d,f[3]=p,f[7]=g,f[11]=v,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/Ji.setFromMatrixColumn(e,0).length(),r=1/Ji.setFromMatrixColumn(e,1).length(),a=1/Ji.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=a*h,p=a*u,g=o*h,v=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=p+g*c,t[5]=d-v*c,t[9]=-o*l,t[2]=v-d*c,t[6]=g+p*c,t[10]=a*l}else if(e.order==="YXZ"){let d=l*h,p=l*u,g=c*h,v=c*u;t[0]=d+v*o,t[4]=g*o-p,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=p*o-g,t[6]=v+d*o,t[10]=a*l}else if(e.order==="ZXY"){let d=l*h,p=l*u,g=c*h,v=c*u;t[0]=d-v*o,t[4]=-a*u,t[8]=g+p*o,t[1]=p+g*o,t[5]=a*h,t[9]=v-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let d=a*h,p=a*u,g=o*h,v=o*u;t[0]=l*h,t[4]=g*c-p,t[8]=d*c+v,t[1]=l*u,t[5]=v*c+d,t[9]=p*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let d=a*l,p=a*c,g=o*l,v=o*c;t[0]=l*h,t[4]=v-d*u,t[8]=g*u+p,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=p*u+g,t[10]=d-v*u}else if(e.order==="XZY"){let d=a*l,p=a*c,g=o*l,v=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+v,t[5]=a*h,t[9]=p*u-g,t[2]=g*u-p,t[6]=o*h,t[10]=v*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(ff,e,pf)}lookAt(e,t,n){let s=this.elements;return Qt.subVectors(e,t),Qt.lengthSq()===0&&(Qt.z=1),Qt.normalize(),ii.crossVectors(n,Qt),ii.lengthSq()===0&&(Math.abs(n.z)===1?Qt.x+=1e-4:Qt.z+=1e-4,Qt.normalize(),ii.crossVectors(n,Qt)),ii.normalize(),Er.crossVectors(Qt,ii),s[0]=ii.x,s[4]=Er.x,s[8]=Qt.x,s[1]=ii.y,s[5]=Er.y,s[9]=Qt.y,s[2]=ii.z,s[6]=Er.z,s[10]=Qt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],p=n[13],g=n[2],v=n[6],m=n[10],f=n[14],w=n[3],S=n[7],x=n[11],D=n[15],A=s[0],R=s[4],I=s[8],M=s[12],_=s[1],L=s[5],C=s[9],P=s[13],F=s[2],W=s[6],H=s[10],Z=s[14],V=s[3],ne=s[7],oe=s[11],Me=s[15];return r[0]=a*A+o*_+l*F+c*V,r[4]=a*R+o*L+l*W+c*ne,r[8]=a*I+o*C+l*H+c*oe,r[12]=a*M+o*P+l*Z+c*Me,r[1]=h*A+u*_+d*F+p*V,r[5]=h*R+u*L+d*W+p*ne,r[9]=h*I+u*C+d*H+p*oe,r[13]=h*M+u*P+d*Z+p*Me,r[2]=g*A+v*_+m*F+f*V,r[6]=g*R+v*L+m*W+f*ne,r[10]=g*I+v*C+m*H+f*oe,r[14]=g*M+v*P+m*Z+f*Me,r[3]=w*A+S*_+x*F+D*V,r[7]=w*R+S*L+x*W+D*ne,r[11]=w*I+S*C+x*H+D*oe,r[15]=w*M+S*P+x*Z+D*Me,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],p=e[14],g=e[3],v=e[7],m=e[11],f=e[15];return g*(+r*l*u-s*c*u-r*o*d+n*c*d+s*o*p-n*l*p)+v*(+t*l*p-t*c*d+r*a*d-s*a*p+s*c*h-r*l*h)+m*(+t*c*u-t*o*p-r*a*u+n*a*p+r*o*h-n*c*h)+f*(-s*o*h-t*l*u+t*o*d+s*a*u-n*a*d+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],p=e[11],g=e[12],v=e[13],m=e[14],f=e[15],w=u*m*c-v*d*c+v*l*p-o*m*p-u*l*f+o*d*f,S=g*d*c-h*m*c-g*l*p+a*m*p+h*l*f-a*d*f,x=h*v*c-g*u*c+g*o*p-a*v*p-h*o*f+a*u*f,D=g*u*l-h*v*l-g*o*d+a*v*d+h*o*m-a*u*m,A=t*w+n*S+s*x+r*D;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/A;return e[0]=w*R,e[1]=(v*d*r-u*m*r-v*s*p+n*m*p+u*s*f-n*d*f)*R,e[2]=(o*m*r-v*l*r+v*s*c-n*m*c-o*s*f+n*l*f)*R,e[3]=(u*l*r-o*d*r-u*s*c+n*d*c+o*s*p-n*l*p)*R,e[4]=S*R,e[5]=(h*m*r-g*d*r+g*s*p-t*m*p-h*s*f+t*d*f)*R,e[6]=(g*l*r-a*m*r-g*s*c+t*m*c+a*s*f-t*l*f)*R,e[7]=(a*d*r-h*l*r+h*s*c-t*d*c-a*s*p+t*l*p)*R,e[8]=x*R,e[9]=(g*u*r-h*v*r-g*n*p+t*v*p+h*n*f-t*u*f)*R,e[10]=(a*v*r-g*o*r+g*n*c-t*v*c-a*n*f+t*o*f)*R,e[11]=(h*o*r-a*u*r-h*n*c+t*u*c+a*n*p-t*o*p)*R,e[12]=D*R,e[13]=(h*v*s-g*u*s+g*n*d-t*v*d-h*n*m+t*u*m)*R,e[14]=(g*o*s-a*v*s-g*n*l+t*v*l+a*n*m-t*o*m)*R,e[15]=(a*u*s-h*o*s+h*n*l-t*u*l-a*n*d+t*o*d)*R,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,u=o+o,d=r*c,p=r*h,g=r*u,v=a*h,m=a*u,f=o*u,w=l*c,S=l*h,x=l*u,D=n.x,A=n.y,R=n.z;return s[0]=(1-(v+f))*D,s[1]=(p+x)*D,s[2]=(g-S)*D,s[3]=0,s[4]=(p-x)*A,s[5]=(1-(d+f))*A,s[6]=(m+w)*A,s[7]=0,s[8]=(g+S)*R,s[9]=(m-w)*R,s[10]=(1-(d+v))*R,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=Ji.set(s[0],s[1],s[2]).length(),a=Ji.set(s[4],s[5],s[6]).length(),o=Ji.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],pn.copy(this);let c=1/r,h=1/a,u=1/o;return pn.elements[0]*=c,pn.elements[1]*=c,pn.elements[2]*=c,pn.elements[4]*=h,pn.elements[5]*=h,pn.elements[6]*=h,pn.elements[8]*=u,pn.elements[9]*=u,pn.elements[10]*=u,t.setFromRotationMatrix(pn),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,s,r,a,o=Bn){let l=this.elements,c=2*r/(t-e),h=2*r/(n-s),u=(t+e)/(t-e),d=(n+s)/(n-s),p,g;if(o===Bn)p=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===Jr)p=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=Bn){let l=this.elements,c=1/(t-e),h=1/(n-s),u=1/(a-r),d=(t+e)*c,p=(n+s)*h,g,v;if(o===Bn)g=(a+r)*u,v=-2*u;else if(o===Jr)g=r*u,v=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=v,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Ji=new T,pn=new _t,ff=new T(0,0,0),pf=new T(1,1,1),ii=new T,Er=new T,Qt=new T,uh=new _t,dh=new xn,ln=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(Nt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Nt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Nt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Nt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Nt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Nt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return uh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(uh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return dh.setFromEuler(this),this.setFromQuaternion(dh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ln.DEFAULT_ORDER="XYZ";var ir=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},mf=0,fh=new T,ji=new xn,Dn=new _t,Tr=new T,Vs=new T,gf=new T,vf=new xn,ph=new T(1,0,0),mh=new T(0,1,0),gh=new T(0,0,1),vh={type:"added"},xf={type:"removed"},Ki={type:"childadded",child:null},ro={type:"childremoved",child:null},Gt=class i extends hi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:mf++}),this.uuid=ws(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new T,t=new ln,n=new xn,s=new T(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new _t},normalMatrix:{value:new He}}),this.matrix=new _t,this.matrixWorld=new _t,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ir,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ji.setFromAxisAngle(e,t),this.quaternion.multiply(ji),this}rotateOnWorldAxis(e,t){return ji.setFromAxisAngle(e,t),this.quaternion.premultiply(ji),this}rotateX(e){return this.rotateOnAxis(ph,e)}rotateY(e){return this.rotateOnAxis(mh,e)}rotateZ(e){return this.rotateOnAxis(gh,e)}translateOnAxis(e,t){return fh.copy(e).applyQuaternion(this.quaternion),this.position.add(fh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ph,e)}translateY(e){return this.translateOnAxis(mh,e)}translateZ(e){return this.translateOnAxis(gh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Dn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Tr.copy(e):Tr.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Vs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Dn.lookAt(Vs,Tr,this.up):Dn.lookAt(Tr,Vs,this.up),this.quaternion.setFromRotationMatrix(Dn),s&&(Dn.extractRotation(s.matrixWorld),ji.setFromRotationMatrix(Dn),this.quaternion.premultiply(ji.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(vh),Ki.child=e,this.dispatchEvent(Ki),Ki.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(xf),ro.child=e,this.dispatchEvent(ro),ro.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Dn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Dn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Dn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(vh),Ki.child=e,this.dispatchEvent(Ki),Ki.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vs,e,gf),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vs,vf,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),p=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};Gt.DEFAULT_UP=new T(0,1,0);Gt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Gt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var mn=new T,zn=new T,ao=new T,Un=new T,Qi=new T,es=new T,xh=new T,oo=new T,lo=new T,co=new T,ho=new ht,uo=new ht,fo=new ht,Li=class i{constructor(e=new T,t=new T,n=new T){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),mn.subVectors(e,t),s.cross(mn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){mn.subVectors(s,t),zn.subVectors(n,t),ao.subVectors(e,t);let a=mn.dot(mn),o=mn.dot(zn),l=mn.dot(ao),c=zn.dot(zn),h=zn.dot(ao),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,p=(c*l-o*h)*d,g=(a*h-o*l)*d;return r.set(1-p-g,g,p)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Un)===null?!1:Un.x>=0&&Un.y>=0&&Un.x+Un.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,Un)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Un.x),l.addScaledVector(a,Un.y),l.addScaledVector(o,Un.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return ho.setScalar(0),uo.setScalar(0),fo.setScalar(0),ho.fromBufferAttribute(e,t),uo.fromBufferAttribute(e,n),fo.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(ho,r.x),a.addScaledVector(uo,r.y),a.addScaledVector(fo,r.z),a}static isFrontFacing(e,t,n,s){return mn.subVectors(n,t),zn.subVectors(e,t),mn.cross(zn).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return mn.subVectors(this.c,this.b),zn.subVectors(this.a,this.b),mn.cross(zn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;Qi.subVectors(s,n),es.subVectors(r,n),oo.subVectors(e,n);let l=Qi.dot(oo),c=es.dot(oo);if(l<=0&&c<=0)return t.copy(n);lo.subVectors(e,s);let h=Qi.dot(lo),u=es.dot(lo);if(h>=0&&u<=h)return t.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return a=l/(l-h),t.copy(n).addScaledVector(Qi,a);co.subVectors(e,r);let p=Qi.dot(co),g=es.dot(co);if(g>=0&&p<=g)return t.copy(r);let v=p*c-l*g;if(v<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(n).addScaledVector(es,o);let m=h*g-p*u;if(m<=0&&u-h>=0&&p-g>=0)return xh.subVectors(r,s),o=(u-h)/(u-h+(p-g)),t.copy(s).addScaledVector(xh,o);let f=1/(m+v+d);return a=v*f,o=d*f,t.copy(n).addScaledVector(Qi,a).addScaledVector(es,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},yu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},si={h:0,s:0,l:0},Ar={h:0,s:0,l:0};function po(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ve=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=zt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,nt.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=nt.workingColorSpace){return this.r=e,this.g=t,this.b=n,nt.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=nt.workingColorSpace){if(e=ac(e,1),t=Nt(t,0,1),n=Nt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=po(a,r,e+1/3),this.g=po(a,r,e),this.b=po(a,r,e-1/3)}return nt.toWorkingColorSpace(this,s),this}setStyle(e,t=zt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=zt){let n=yu[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Hn(e.r),this.g=Hn(e.g),this.b=Hn(e.b),this}copyLinearToSRGB(e){return this.r=cs(e.r),this.g=cs(e.g),this.b=cs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=zt){return nt.fromWorkingColorSpace(Ht.copy(this),e),Math.round(Nt(Ht.r*255,0,255))*65536+Math.round(Nt(Ht.g*255,0,255))*256+Math.round(Nt(Ht.b*255,0,255))}getHexString(e=zt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=nt.workingColorSpace){nt.fromWorkingColorSpace(Ht.copy(this),t);let n=Ht.r,s=Ht.g,r=Ht.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=nt.workingColorSpace){return nt.fromWorkingColorSpace(Ht.copy(this),t),e.r=Ht.r,e.g=Ht.g,e.b=Ht.b,e}getStyle(e=zt){nt.fromWorkingColorSpace(Ht.copy(this),e);let t=Ht.r,n=Ht.g,s=Ht.b;return e!==zt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(si),this.setHSL(si.h+e,si.s+t,si.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(si),e.getHSL(Ar);let n=Zs(si.h,Ar.h,t),s=Zs(si.s,Ar.s,t),r=Zs(si.l,Ar.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ht=new Ve;Ve.NAMES=yu;var yf=0,ui=class extends hi{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:yf++}),this.uuid=ws(),this.name="",this.blending=os,this.side=ci,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Lo,this.blendDst=Po,this.blendEquation=Ci,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ve(0,0,0),this.blendAlpha=0,this.depthFunc=us,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=eh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Wi,this.stencilZFail=Wi,this.stencilZPass=Wi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==os&&(n.blending=this.blending),this.side!==ci&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Lo&&(n.blendSrc=this.blendSrc),this.blendDst!==Po&&(n.blendDst=this.blendDst),this.blendEquation!==Ci&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==us&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==eh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Wi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Wi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Wi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Ct=class extends ui{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new Ve(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ln,this.combine=su,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var At=new T,Rr=new Te,on=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=th,this.updateRanges=[],this.gpuType=Fn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Rr.fromBufferAttribute(this,t),Rr.applyMatrix3(e),this.setXY(t,Rr.x,Rr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)At.fromBufferAttribute(this,t),At.applyMatrix3(e),this.setXYZ(t,At.x,At.y,At.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)At.fromBufferAttribute(this,t),At.applyMatrix4(e),this.setXYZ(t,At.x,At.y,At.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)At.fromBufferAttribute(this,t),At.applyNormalMatrix(e),this.setXYZ(t,At.x,At.y,At.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)At.fromBufferAttribute(this,t),At.transformDirection(e),this.setXYZ(t,At.x,At.y,At.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=rs(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=qt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=rs(t,this.array)),t}setX(e,t){return this.normalized&&(t=qt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=rs(t,this.array)),t}setY(e,t){return this.normalized&&(t=qt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=rs(t,this.array)),t}setZ(e,t){return this.normalized&&(t=qt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=rs(t,this.array)),t}setW(e,t){return this.normalized&&(t=qt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=qt(t,this.array),n=qt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=qt(t,this.array),n=qt(n,this.array),s=qt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=qt(t,this.array),n=qt(n,this.array),s=qt(s,this.array),r=qt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==th&&(e.usage=this.usage),e}};var ea=class extends on{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var ta=class extends on{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var ut=class extends on{constructor(e,t,n){super(new Float32Array(e),t,n)}},_f=0,an=new _t,mo=new Gt,ts=new T,en=new Yt,Gs=new Yt,Dt=new T,$t=class i extends hi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:_f++}),this.uuid=ws(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(xu(e)?ta:ea)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new He().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return an.makeRotationFromQuaternion(e),this.applyMatrix4(an),this}rotateX(e){return an.makeRotationX(e),this.applyMatrix4(an),this}rotateY(e){return an.makeRotationY(e),this.applyMatrix4(an),this}rotateZ(e){return an.makeRotationZ(e),this.applyMatrix4(an),this}translate(e,t,n){return an.makeTranslation(e,t,n),this.applyMatrix4(an),this}scale(e,t,n){return an.makeScale(e,t,n),this.applyMatrix4(an),this}lookAt(e){return mo.lookAt(e),mo.updateMatrix(),this.applyMatrix4(mo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ts).negate(),this.translate(ts.x,ts.y,ts.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ut(n,3))}else{for(let n=0,s=t.count;n<s;n++){let r=e[n];t.setXYZ(n,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Yt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new T(-1/0,-1/0,-1/0),new T(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];en.setFromBufferAttribute(r),this.morphTargetsRelative?(Dt.addVectors(this.boundingBox.min,en.min),this.boundingBox.expandByPoint(Dt),Dt.addVectors(this.boundingBox.max,en.max),this.boundingBox.expandByPoint(Dt)):(this.boundingBox.expandByPoint(en.min),this.boundingBox.expandByPoint(en.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new gs);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new T,1/0);return}if(e){let n=this.boundingSphere.center;if(en.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Gs.setFromBufferAttribute(o),this.morphTargetsRelative?(Dt.addVectors(en.min,Gs.min),en.expandByPoint(Dt),Dt.addVectors(en.max,Gs.max),en.expandByPoint(Dt)):(en.expandByPoint(Gs.min),en.expandByPoint(Gs.max))}en.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Dt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Dt));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Dt.fromBufferAttribute(o,c),l&&(ts.fromBufferAttribute(e,c),Dt.add(ts)),s=Math.max(s,n.distanceToSquared(Dt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new on(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let I=0;I<n.count;I++)o[I]=new T,l[I]=new T;let c=new T,h=new T,u=new T,d=new Te,p=new Te,g=new Te,v=new T,m=new T;function f(I,M,_){c.fromBufferAttribute(n,I),h.fromBufferAttribute(n,M),u.fromBufferAttribute(n,_),d.fromBufferAttribute(r,I),p.fromBufferAttribute(r,M),g.fromBufferAttribute(r,_),h.sub(c),u.sub(c),p.sub(d),g.sub(d);let L=1/(p.x*g.y-g.x*p.y);isFinite(L)&&(v.copy(h).multiplyScalar(g.y).addScaledVector(u,-p.y).multiplyScalar(L),m.copy(u).multiplyScalar(p.x).addScaledVector(h,-g.x).multiplyScalar(L),o[I].add(v),o[M].add(v),o[_].add(v),l[I].add(m),l[M].add(m),l[_].add(m))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let I=0,M=w.length;I<M;++I){let _=w[I],L=_.start,C=_.count;for(let P=L,F=L+C;P<F;P+=3)f(e.getX(P+0),e.getX(P+1),e.getX(P+2))}let S=new T,x=new T,D=new T,A=new T;function R(I){D.fromBufferAttribute(s,I),A.copy(D);let M=o[I];S.copy(M),S.sub(D.multiplyScalar(D.dot(M))).normalize(),x.crossVectors(A,M);let L=x.dot(l[I])<0?-1:1;a.setXYZW(I,S.x,S.y,S.z,L)}for(let I=0,M=w.length;I<M;++I){let _=w[I],L=_.start,C=_.count;for(let P=L,F=L+C;P<F;P+=3)R(e.getX(P+0)),R(e.getX(P+1)),R(e.getX(P+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new on(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);let s=new T,r=new T,a=new T,o=new T,l=new T,c=new T,h=new T,u=new T;if(e)for(let d=0,p=e.count;d<p;d+=3){let g=e.getX(d+0),v=e.getX(d+1),m=e.getX(d+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,v),a.fromBufferAttribute(t,m),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,p=t.count;d<p;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Dt.fromBufferAttribute(e,t),Dt.normalize(),e.setXYZ(t,Dt.x,Dt.y,Dt.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),p=0,g=0;for(let v=0,m=l.length;v<m;v++){o.isInterleavedBufferAttribute?p=l[v]*o.data.stride+o.offset:p=l[v]*h;for(let f=0;f<h;f++)d[g++]=c[p++]}return new on(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],p=e(d,n);l.push(p)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let p=c[u];h.push(p.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,p=u.length;d<p;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},yh=new _t,wi=new nr,Cr=new gs,_h=new T,Lr=new T,Pr=new T,Ir=new T,go=new T,Dr=new T,bh=new T,zr=new T,he=class extends Gt{constructor(e=new $t,t=new Ct){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){Dr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&(go.fromBufferAttribute(u,e),a?Dr.addScaledVector(go,h):Dr.addScaledVector(go.sub(t),h))}t.add(Dr)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Cr.copy(n.boundingSphere),Cr.applyMatrix4(r),wi.copy(e.ray).recast(e.near),!(Cr.containsPoint(wi.origin)===!1&&(wi.intersectSphere(Cr,_h)===null||wi.origin.distanceToSquared(_h)>(e.far-e.near)**2))&&(yh.copy(r).invert(),wi.copy(e.ray).applyMatrix4(yh),!(n.boundingBox!==null&&wi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,wi)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,v=d.length;g<v;g++){let m=d[g],f=a[m.materialIndex],w=Math.max(m.start,p.start),S=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let x=w,D=S;x<D;x+=3){let A=o.getX(x),R=o.getX(x+1),I=o.getX(x+2);s=Ur(this,f,e,n,c,h,u,A,R,I),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,p.start),v=Math.min(o.count,p.start+p.count);for(let m=g,f=v;m<f;m+=3){let w=o.getX(m),S=o.getX(m+1),x=o.getX(m+2);s=Ur(this,a,e,n,c,h,u,w,S,x),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,v=d.length;g<v;g++){let m=d[g],f=a[m.materialIndex],w=Math.max(m.start,p.start),S=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let x=w,D=S;x<D;x+=3){let A=x,R=x+1,I=x+2;s=Ur(this,f,e,n,c,h,u,A,R,I),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,p.start),v=Math.min(l.count,p.start+p.count);for(let m=g,f=v;m<f;m+=3){let w=m,S=m+1,x=m+2;s=Ur(this,a,e,n,c,h,u,w,S,x),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function bf(i,e,t,n,s,r,a,o){let l;if(e.side===Vt?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===ci,o),l===null)return null;zr.copy(o),zr.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(zr);return c<t.near||c>t.far?null:{distance:c,point:zr.clone(),object:i}}function Ur(i,e,t,n,s,r,a,o,l,c){i.getVertexPosition(o,Lr),i.getVertexPosition(l,Pr),i.getVertexPosition(c,Ir);let h=bf(i,e,t,n,Lr,Pr,Ir,bh);if(h){let u=new T;Li.getBarycoord(bh,Lr,Pr,Ir,u),s&&(h.uv=Li.getInterpolatedAttribute(s,o,l,c,u,new Te)),r&&(h.uv1=Li.getInterpolatedAttribute(r,o,l,c,u,new Te)),a&&(h.normal=Li.getInterpolatedAttribute(a,o,l,c,u,new T),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new T,materialIndex:0};Li.getNormal(Lr,Pr,Ir,d.normal),h.face=d,h.barycoord=u}return h}var qe=class i extends $t{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,p=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,s,a,2),g("x","z","y",1,-1,e,n,-t,s,a,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new ut(c,3)),this.setAttribute("normal",new ut(h,3)),this.setAttribute("uv",new ut(u,2));function g(v,m,f,w,S,x,D,A,R,I,M){let _=x/R,L=D/I,C=x/2,P=D/2,F=A/2,W=R+1,H=I+1,Z=0,V=0,ne=new T;for(let oe=0;oe<H;oe++){let Me=oe*L-P;for(let Ne=0;Ne<W;Ne++){let st=Ne*_-C;ne[v]=st*w,ne[m]=Me*S,ne[f]=F,c.push(ne.x,ne.y,ne.z),ne[v]=0,ne[m]=0,ne[f]=A>0?1:-1,h.push(ne.x,ne.y,ne.z),u.push(Ne/R),u.push(1-oe/I),Z+=1}}for(let oe=0;oe<I;oe++)for(let Me=0;Me<R;Me++){let Ne=d+Me+W*oe,st=d+Me+W*(oe+1),X=d+(Me+1)+W*(oe+1),Q=d+(Me+1)+W*oe;l.push(Ne,st,Q),l.push(st,X,Q),V+=6}o.addGroup(p,V,M),p+=V,d+=Z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function vs(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function Xt(i){let e={};for(let t=0;t<i.length;t++){let n=vs(i[t]);for(let s in n)e[s]=n[s]}return e}function Mf(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function _u(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:nt.workingColorSpace}var Sf={clone:vs,merge:Xt},wf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ef=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,En=class extends ui{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=wf,this.fragmentShader=Ef,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=vs(e.uniforms),this.uniformsGroups=Mf(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},na=class extends Gt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new _t,this.projectionMatrix=new _t,this.projectionMatrixInverse=new _t,this.coordinateSystem=Bn}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ri=new T,Mh=new Te,Sh=new Te,Ut=class extends na{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=tr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ys*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return tr*2*Math.atan(Math.tan(Ys*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ri.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ri.x,ri.y).multiplyScalar(-e/ri.z),ri.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ri.x,ri.y).multiplyScalar(-e/ri.z)}getViewSize(e,t){return this.getViewBounds(e,Mh,Sh),t.subVectors(Sh,Mh)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ys*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},ns=-90,is=1,xl=class extends Gt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ut(ns,is,e,t);s.layers=this.layers,this.add(s);let r=new Ut(ns,is,e,t);r.layers=this.layers,this.add(r);let a=new Ut(ns,is,e,t);a.layers=this.layers,this.add(a);let o=new Ut(ns,is,e,t);o.layers=this.layers,this.add(o);let l=new Ut(ns,is,e,t);l.layers=this.layers,this.add(l);let c=new Ut(ns,is,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===Bn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Jr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,a),e.setRenderTarget(n,2,s),e.render(t,o),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,c),n.texture.generateMipmaps=v,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(u,d,p),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},ia=class extends tn{constructor(e,t,n,s,r,a,o,l,c,h){e=e!==void 0?e:[],t=t!==void 0?t:ds,super(e,t,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},yl=class extends Gn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new ia(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:wn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new qe(5,5,5),r=new En({name:"CubemapFromEquirect",uniforms:vs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Vt,blending:oi});r.uniforms.tEquirect.value=t;let a=new he(s,r),o=t.minFilter;return t.minFilter===Di&&(t.minFilter=wn),new xl(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,s){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},vo=new T,Tf=new T,Af=new He,Nn=class{constructor(e=new T(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=vo.subVectors(n,t).cross(Tf.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(vo),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Af.getNormalMatrix(e),s=this.coplanarPoint(vo).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ei=new gs,kr=new T,sr=class{constructor(e=new Nn,t=new Nn,n=new Nn,s=new Nn,r=new Nn,a=new Nn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Bn){let n=this.planes,s=e.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],h=s[5],u=s[6],d=s[7],p=s[8],g=s[9],v=s[10],m=s[11],f=s[12],w=s[13],S=s[14],x=s[15];if(n[0].setComponents(l-r,d-c,m-p,x-f).normalize(),n[1].setComponents(l+r,d+c,m+p,x+f).normalize(),n[2].setComponents(l+a,d+h,m+g,x+w).normalize(),n[3].setComponents(l-a,d-h,m-g,x-w).normalize(),n[4].setComponents(l-o,d-u,m-v,x-S).normalize(),t===Bn)n[5].setComponents(l+o,d+u,m+v,x+S).normalize();else if(t===Jr)n[5].setComponents(o,u,v,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ei.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ei.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ei)}intersectsSprite(e){return Ei.center.set(0,0,0),Ei.radius=.7071067811865476,Ei.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ei)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(kr.x=s.normal.x>0?e.max.x:e.min.x,kr.y=s.normal.y>0?e.max.y:e.min.y,kr.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(kr)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function bu(){let i=null,e=!1,t=null,n=null;function s(r,a){t(r,a),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Rf(i){let e=new WeakMap;function t(o,l){let c=o.array,h=o.usage,u=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,h),o.onUploadCallback();let p;if(c instanceof Float32Array)p=i.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=i.SHORT;else if(c instanceof Uint32Array)p=i.UNSIGNED_INT;else if(c instanceof Int32Array)p=i.INT;else if(c instanceof Int8Array)p=i.BYTE;else if(c instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,o),u.length===0)i.bufferSubData(c,0,h);else{u.sort((p,g)=>p.start-g.start);let d=0;for(let p=1;p<u.length;p++){let g=u[d],v=u[p];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++d,u[d]=v)}u.length=d+1;for(let p=0,g=u.length;p<g;p++){let v=u[p];i.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var Rt=class i extends $t{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=e/o,d=t/l,p=[],g=[],v=[],m=[];for(let f=0;f<h;f++){let w=f*d-a;for(let S=0;S<c;S++){let x=S*u-r;g.push(x,-w,0),v.push(0,0,1),m.push(S/o),m.push(1-f/l)}}for(let f=0;f<l;f++)for(let w=0;w<o;w++){let S=w+c*f,x=w+c*(f+1),D=w+1+c*(f+1),A=w+1+c*f;p.push(S,x,A),p.push(x,D,A)}this.setIndex(p),this.setAttribute("position",new ut(g,3)),this.setAttribute("normal",new ut(v,3)),this.setAttribute("uv",new ut(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Cf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Lf=`#ifdef USE_ALPHAHASH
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
#endif`,Pf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,If=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Df=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,zf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Uf=`#ifdef USE_AOMAP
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
#endif`,kf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Nf=`#ifdef USE_BATCHING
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
#endif`,Of=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ff=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Bf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Hf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Vf=`#ifdef USE_IRIDESCENCE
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
#endif`,Gf=`#ifdef USE_BUMPMAP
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
#endif`,$f=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Wf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,qf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Xf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Yf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Zf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Jf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,jf=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Kf=`#define PI 3.141592653589793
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
} // validated`,Qf=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,ep=`vec3 transformedNormal = objectNormal;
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
#endif`,tp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,np=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ip=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,sp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,rp="gl_FragColor = linearToOutputTexel( gl_FragColor );",ap=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,op=`#ifdef USE_ENVMAP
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
#endif`,lp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,cp=`#ifdef USE_ENVMAP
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
#endif`,hp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,up=`#ifdef USE_ENVMAP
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
#endif`,dp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,pp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,mp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gp=`#ifdef USE_GRADIENTMAP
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
}`,vp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,xp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,yp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,_p=`uniform bool receiveShadow;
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
#endif`,bp=`#ifdef USE_ENVMAP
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
#endif`,Mp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Sp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,wp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ep=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Tp=`PhysicalMaterial material;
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
#endif`,Ap=`struct PhysicalMaterial {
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
}`,Rp=`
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
#endif`,Cp=`#if defined( RE_IndirectDiffuse )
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
#endif`,Lp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Pp=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ip=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Dp=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,zp=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Up=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,kp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Np=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Op=`#if defined( USE_POINTS_UV )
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
#endif`,Fp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Bp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Hp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Vp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Gp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$p=`#ifdef USE_MORPHTARGETS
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
#endif`,Wp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,qp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Xp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Yp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Zp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Jp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,jp=`#ifdef USE_NORMALMAP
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
#endif`,Kp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Qp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,em=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,tm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,nm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,im=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,sm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,rm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,am=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,om=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,lm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,cm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,hm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,um=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,dm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,fm=`float getShadowMask() {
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
}`,pm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,mm=`#ifdef USE_SKINNING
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
#endif`,gm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,vm=`#ifdef USE_SKINNING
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
#endif`,xm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ym=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,_m=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,bm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Mm=`#ifdef USE_TRANSMISSION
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
#endif`,Sm=`#ifdef USE_TRANSMISSION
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
#endif`,wm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Em=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Tm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Am=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Rm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Cm=`uniform sampler2D t2D;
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
}`,Lm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Pm=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Im=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Dm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,zm=`#include <common>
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
}`,Um=`#if DEPTH_PACKING == 3200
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
}`,km=`#define DISTANCE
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
}`,Nm=`#define DISTANCE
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
}`,Om=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Fm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Bm=`uniform float scale;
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
}`,Hm=`uniform vec3 diffuse;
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
}`,Vm=`#include <common>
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
}`,Gm=`uniform vec3 diffuse;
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
}`,$m=`#define LAMBERT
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
}`,Wm=`#define LAMBERT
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
}`,qm=`#define MATCAP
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
}`,Xm=`#define MATCAP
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
}`,Ym=`#define NORMAL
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
}`,Zm=`#define NORMAL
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
}`,Jm=`#define PHONG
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
}`,jm=`#define PHONG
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
}`,Km=`#define STANDARD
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
}`,Qm=`#define STANDARD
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
}`,eg=`#define TOON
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
}`,tg=`#define TOON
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
}`,ng=`uniform float size;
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
}`,ig=`uniform vec3 diffuse;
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
}`,sg=`#include <common>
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
}`,rg=`uniform vec3 color;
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
}`,ag=`uniform float rotation;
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
}`,og=`uniform vec3 diffuse;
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
}`,We={alphahash_fragment:Cf,alphahash_pars_fragment:Lf,alphamap_fragment:Pf,alphamap_pars_fragment:If,alphatest_fragment:Df,alphatest_pars_fragment:zf,aomap_fragment:Uf,aomap_pars_fragment:kf,batching_pars_vertex:Nf,batching_vertex:Of,begin_vertex:Ff,beginnormal_vertex:Bf,bsdfs:Hf,iridescence_fragment:Vf,bumpmap_pars_fragment:Gf,clipping_planes_fragment:$f,clipping_planes_pars_fragment:Wf,clipping_planes_pars_vertex:qf,clipping_planes_vertex:Xf,color_fragment:Yf,color_pars_fragment:Zf,color_pars_vertex:Jf,color_vertex:jf,common:Kf,cube_uv_reflection_fragment:Qf,defaultnormal_vertex:ep,displacementmap_pars_vertex:tp,displacementmap_vertex:np,emissivemap_fragment:ip,emissivemap_pars_fragment:sp,colorspace_fragment:rp,colorspace_pars_fragment:ap,envmap_fragment:op,envmap_common_pars_fragment:lp,envmap_pars_fragment:cp,envmap_pars_vertex:hp,envmap_physical_pars_fragment:bp,envmap_vertex:up,fog_vertex:dp,fog_pars_vertex:fp,fog_fragment:pp,fog_pars_fragment:mp,gradientmap_pars_fragment:gp,lightmap_pars_fragment:vp,lights_lambert_fragment:xp,lights_lambert_pars_fragment:yp,lights_pars_begin:_p,lights_toon_fragment:Mp,lights_toon_pars_fragment:Sp,lights_phong_fragment:wp,lights_phong_pars_fragment:Ep,lights_physical_fragment:Tp,lights_physical_pars_fragment:Ap,lights_fragment_begin:Rp,lights_fragment_maps:Cp,lights_fragment_end:Lp,logdepthbuf_fragment:Pp,logdepthbuf_pars_fragment:Ip,logdepthbuf_pars_vertex:Dp,logdepthbuf_vertex:zp,map_fragment:Up,map_pars_fragment:kp,map_particle_fragment:Np,map_particle_pars_fragment:Op,metalnessmap_fragment:Fp,metalnessmap_pars_fragment:Bp,morphinstance_vertex:Hp,morphcolor_vertex:Vp,morphnormal_vertex:Gp,morphtarget_pars_vertex:$p,morphtarget_vertex:Wp,normal_fragment_begin:qp,normal_fragment_maps:Xp,normal_pars_fragment:Yp,normal_pars_vertex:Zp,normal_vertex:Jp,normalmap_pars_fragment:jp,clearcoat_normal_fragment_begin:Kp,clearcoat_normal_fragment_maps:Qp,clearcoat_pars_fragment:em,iridescence_pars_fragment:tm,opaque_fragment:nm,packing:im,premultiplied_alpha_fragment:sm,project_vertex:rm,dithering_fragment:am,dithering_pars_fragment:om,roughnessmap_fragment:lm,roughnessmap_pars_fragment:cm,shadowmap_pars_fragment:hm,shadowmap_pars_vertex:um,shadowmap_vertex:dm,shadowmask_pars_fragment:fm,skinbase_vertex:pm,skinning_pars_vertex:mm,skinning_vertex:gm,skinnormal_vertex:vm,specularmap_fragment:xm,specularmap_pars_fragment:ym,tonemapping_fragment:_m,tonemapping_pars_fragment:bm,transmission_fragment:Mm,transmission_pars_fragment:Sm,uv_pars_fragment:wm,uv_pars_vertex:Em,uv_vertex:Tm,worldpos_vertex:Am,background_vert:Rm,background_frag:Cm,backgroundCube_vert:Lm,backgroundCube_frag:Pm,cube_vert:Im,cube_frag:Dm,depth_vert:zm,depth_frag:Um,distanceRGBA_vert:km,distanceRGBA_frag:Nm,equirect_vert:Om,equirect_frag:Fm,linedashed_vert:Bm,linedashed_frag:Hm,meshbasic_vert:Vm,meshbasic_frag:Gm,meshlambert_vert:$m,meshlambert_frag:Wm,meshmatcap_vert:qm,meshmatcap_frag:Xm,meshnormal_vert:Ym,meshnormal_frag:Zm,meshphong_vert:Jm,meshphong_frag:jm,meshphysical_vert:Km,meshphysical_frag:Qm,meshtoon_vert:eg,meshtoon_frag:tg,points_vert:ng,points_frag:ig,shadow_vert:sg,shadow_frag:rg,sprite_vert:ag,sprite_frag:og},se={common:{diffuse:{value:new Ve(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new He},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new He}},envmap:{envMap:{value:null},envMapRotation:{value:new He},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new He}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new He}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new He},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new He},normalScale:{value:new Te(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new He},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new He}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new He}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new He}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ve(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ve(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0},uvTransform:{value:new He}},sprite:{diffuse:{value:new Ve(16777215)},opacity:{value:1},center:{value:new Te(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new He},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0}}},Sn={basic:{uniforms:Xt([se.common,se.specularmap,se.envmap,se.aomap,se.lightmap,se.fog]),vertexShader:We.meshbasic_vert,fragmentShader:We.meshbasic_frag},lambert:{uniforms:Xt([se.common,se.specularmap,se.envmap,se.aomap,se.lightmap,se.emissivemap,se.bumpmap,se.normalmap,se.displacementmap,se.fog,se.lights,{emissive:{value:new Ve(0)}}]),vertexShader:We.meshlambert_vert,fragmentShader:We.meshlambert_frag},phong:{uniforms:Xt([se.common,se.specularmap,se.envmap,se.aomap,se.lightmap,se.emissivemap,se.bumpmap,se.normalmap,se.displacementmap,se.fog,se.lights,{emissive:{value:new Ve(0)},specular:{value:new Ve(1118481)},shininess:{value:30}}]),vertexShader:We.meshphong_vert,fragmentShader:We.meshphong_frag},standard:{uniforms:Xt([se.common,se.envmap,se.aomap,se.lightmap,se.emissivemap,se.bumpmap,se.normalmap,se.displacementmap,se.roughnessmap,se.metalnessmap,se.fog,se.lights,{emissive:{value:new Ve(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:We.meshphysical_vert,fragmentShader:We.meshphysical_frag},toon:{uniforms:Xt([se.common,se.aomap,se.lightmap,se.emissivemap,se.bumpmap,se.normalmap,se.displacementmap,se.gradientmap,se.fog,se.lights,{emissive:{value:new Ve(0)}}]),vertexShader:We.meshtoon_vert,fragmentShader:We.meshtoon_frag},matcap:{uniforms:Xt([se.common,se.bumpmap,se.normalmap,se.displacementmap,se.fog,{matcap:{value:null}}]),vertexShader:We.meshmatcap_vert,fragmentShader:We.meshmatcap_frag},points:{uniforms:Xt([se.points,se.fog]),vertexShader:We.points_vert,fragmentShader:We.points_frag},dashed:{uniforms:Xt([se.common,se.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:We.linedashed_vert,fragmentShader:We.linedashed_frag},depth:{uniforms:Xt([se.common,se.displacementmap]),vertexShader:We.depth_vert,fragmentShader:We.depth_frag},normal:{uniforms:Xt([se.common,se.bumpmap,se.normalmap,se.displacementmap,{opacity:{value:1}}]),vertexShader:We.meshnormal_vert,fragmentShader:We.meshnormal_frag},sprite:{uniforms:Xt([se.sprite,se.fog]),vertexShader:We.sprite_vert,fragmentShader:We.sprite_frag},background:{uniforms:{uvTransform:{value:new He},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:We.background_vert,fragmentShader:We.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new He}},vertexShader:We.backgroundCube_vert,fragmentShader:We.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:We.cube_vert,fragmentShader:We.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:We.equirect_vert,fragmentShader:We.equirect_frag},distanceRGBA:{uniforms:Xt([se.common,se.displacementmap,{referencePosition:{value:new T},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:We.distanceRGBA_vert,fragmentShader:We.distanceRGBA_frag},shadow:{uniforms:Xt([se.lights,se.fog,{color:{value:new Ve(0)},opacity:{value:1}}]),vertexShader:We.shadow_vert,fragmentShader:We.shadow_frag}};Sn.physical={uniforms:Xt([Sn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new He},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new He},clearcoatNormalScale:{value:new Te(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new He},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new He},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new He},sheen:{value:0},sheenColor:{value:new Ve(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new He},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new He},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new He},transmissionSamplerSize:{value:new Te},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new He},attenuationDistance:{value:0},attenuationColor:{value:new Ve(0)},specularColor:{value:new Ve(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new He},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new He},anisotropyVector:{value:new Te},anisotropyMap:{value:null},anisotropyMapTransform:{value:new He}}]),vertexShader:We.meshphysical_vert,fragmentShader:We.meshphysical_frag};var Nr={r:0,b:0,g:0},Ti=new ln,lg=new _t;function cg(i,e,t,n,s,r,a){let o=new Ve(0),l=r===!0?0:1,c,h,u=null,d=0,p=null;function g(w){let S=w.isScene===!0?w.background:null;return S&&S.isTexture&&(S=(w.backgroundBlurriness>0?t:e).get(S)),S}function v(w){let S=!1,x=g(w);x===null?f(o,l):x&&x.isColor&&(f(x,1),S=!0);let D=i.xr.getEnvironmentBlendMode();D==="additive"?n.buffers.color.setClear(0,0,0,1,a):D==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||S)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(w,S){let x=g(S);x&&(x.isCubeTexture||x.mapping===wa)?(h===void 0&&(h=new he(new qe(1,1,1),new En({name:"BackgroundCubeMaterial",uniforms:vs(Sn.backgroundCube.uniforms),vertexShader:Sn.backgroundCube.vertexShader,fragmentShader:Sn.backgroundCube.fragmentShader,side:Vt,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(D,A,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Ti.copy(S.backgroundRotation),Ti.x*=-1,Ti.y*=-1,Ti.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(Ti.y*=-1,Ti.z*=-1),h.material.uniforms.envMap.value=x,h.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(lg.makeRotationFromEuler(Ti)),h.material.toneMapped=nt.getTransfer(x.colorSpace)!==ct,(u!==x||d!==x.version||p!==i.toneMapping)&&(h.material.needsUpdate=!0,u=x,d=x.version,p=i.toneMapping),h.layers.enableAll(),w.unshift(h,h.geometry,h.material,0,0,null)):x&&x.isTexture&&(c===void 0&&(c=new he(new Rt(2,2),new En({name:"BackgroundMaterial",uniforms:vs(Sn.background.uniforms),vertexShader:Sn.background.vertexShader,fragmentShader:Sn.background.fragmentShader,side:ci,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=x,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.toneMapped=nt.getTransfer(x.colorSpace)!==ct,x.matrixAutoUpdate===!0&&x.updateMatrix(),c.material.uniforms.uvTransform.value.copy(x.matrix),(u!==x||d!==x.version||p!==i.toneMapping)&&(c.material.needsUpdate=!0,u=x,d=x.version,p=i.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null))}function f(w,S){w.getRGB(Nr,_u(i)),n.buffers.color.setClear(Nr.r,Nr.g,Nr.b,S,a)}return{getClearColor:function(){return o},setClearColor:function(w,S=1){o.set(w),l=S,f(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(w){l=w,f(o,l)},render:v,addToRenderList:m}}function hg(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(_,L,C,P,F){let W=!1,H=u(P,C,L);r!==H&&(r=H,c(r.object)),W=p(_,P,C,F),W&&g(_,P,C,F),F!==null&&e.update(F,i.ELEMENT_ARRAY_BUFFER),(W||a)&&(a=!1,x(_,L,C,P),F!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(F).buffer))}function l(){return i.createVertexArray()}function c(_){return i.bindVertexArray(_)}function h(_){return i.deleteVertexArray(_)}function u(_,L,C){let P=C.wireframe===!0,F=n[_.id];F===void 0&&(F={},n[_.id]=F);let W=F[L.id];W===void 0&&(W={},F[L.id]=W);let H=W[P];return H===void 0&&(H=d(l()),W[P]=H),H}function d(_){let L=[],C=[],P=[];for(let F=0;F<t;F++)L[F]=0,C[F]=0,P[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:C,attributeDivisors:P,object:_,attributes:{},index:null}}function p(_,L,C,P){let F=r.attributes,W=L.attributes,H=0,Z=C.getAttributes();for(let V in Z)if(Z[V].location>=0){let oe=F[V],Me=W[V];if(Me===void 0&&(V==="instanceMatrix"&&_.instanceMatrix&&(Me=_.instanceMatrix),V==="instanceColor"&&_.instanceColor&&(Me=_.instanceColor)),oe===void 0||oe.attribute!==Me||Me&&oe.data!==Me.data)return!0;H++}return r.attributesNum!==H||r.index!==P}function g(_,L,C,P){let F={},W=L.attributes,H=0,Z=C.getAttributes();for(let V in Z)if(Z[V].location>=0){let oe=W[V];oe===void 0&&(V==="instanceMatrix"&&_.instanceMatrix&&(oe=_.instanceMatrix),V==="instanceColor"&&_.instanceColor&&(oe=_.instanceColor));let Me={};Me.attribute=oe,oe&&oe.data&&(Me.data=oe.data),F[V]=Me,H++}r.attributes=F,r.attributesNum=H,r.index=P}function v(){let _=r.newAttributes;for(let L=0,C=_.length;L<C;L++)_[L]=0}function m(_){f(_,0)}function f(_,L){let C=r.newAttributes,P=r.enabledAttributes,F=r.attributeDivisors;C[_]=1,P[_]===0&&(i.enableVertexAttribArray(_),P[_]=1),F[_]!==L&&(i.vertexAttribDivisor(_,L),F[_]=L)}function w(){let _=r.newAttributes,L=r.enabledAttributes;for(let C=0,P=L.length;C<P;C++)L[C]!==_[C]&&(i.disableVertexAttribArray(C),L[C]=0)}function S(_,L,C,P,F,W,H){H===!0?i.vertexAttribIPointer(_,L,C,F,W):i.vertexAttribPointer(_,L,C,P,F,W)}function x(_,L,C,P){v();let F=P.attributes,W=C.getAttributes(),H=L.defaultAttributeValues;for(let Z in W){let V=W[Z];if(V.location>=0){let ne=F[Z];if(ne===void 0&&(Z==="instanceMatrix"&&_.instanceMatrix&&(ne=_.instanceMatrix),Z==="instanceColor"&&_.instanceColor&&(ne=_.instanceColor)),ne!==void 0){let oe=ne.normalized,Me=ne.itemSize,Ne=e.get(ne);if(Ne===void 0)continue;let st=Ne.buffer,X=Ne.type,Q=Ne.bytesPerElement,ve=X===i.INT||X===i.UNSIGNED_INT||ne.gpuType===ec;if(ne.isInterleavedBufferAttribute){let ie=ne.data,Re=ie.stride,Ie=ne.offset;if(ie.isInstancedInterleavedBuffer){for(let Oe=0;Oe<V.locationSize;Oe++)f(V.location+Oe,ie.meshPerAttribute);_.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=ie.meshPerAttribute*ie.count)}else for(let Oe=0;Oe<V.locationSize;Oe++)m(V.location+Oe);i.bindBuffer(i.ARRAY_BUFFER,st);for(let Oe=0;Oe<V.locationSize;Oe++)S(V.location+Oe,Me/V.locationSize,X,oe,Re*Q,(Ie+Me/V.locationSize*Oe)*Q,ve)}else{if(ne.isInstancedBufferAttribute){for(let ie=0;ie<V.locationSize;ie++)f(V.location+ie,ne.meshPerAttribute);_.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=ne.meshPerAttribute*ne.count)}else for(let ie=0;ie<V.locationSize;ie++)m(V.location+ie);i.bindBuffer(i.ARRAY_BUFFER,st);for(let ie=0;ie<V.locationSize;ie++)S(V.location+ie,Me/V.locationSize,X,oe,Me*Q,Me/V.locationSize*ie*Q,ve)}}else if(H!==void 0){let oe=H[Z];if(oe!==void 0)switch(oe.length){case 2:i.vertexAttrib2fv(V.location,oe);break;case 3:i.vertexAttrib3fv(V.location,oe);break;case 4:i.vertexAttrib4fv(V.location,oe);break;default:i.vertexAttrib1fv(V.location,oe)}}}}w()}function D(){I();for(let _ in n){let L=n[_];for(let C in L){let P=L[C];for(let F in P)h(P[F].object),delete P[F];delete L[C]}delete n[_]}}function A(_){if(n[_.id]===void 0)return;let L=n[_.id];for(let C in L){let P=L[C];for(let F in P)h(P[F].object),delete P[F];delete L[C]}delete n[_.id]}function R(_){for(let L in n){let C=n[L];if(C[_.id]===void 0)continue;let P=C[_.id];for(let F in P)h(P[F].object),delete P[F];delete C[_.id]}}function I(){M(),a=!0,r!==s&&(r=s,c(r.object))}function M(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:I,resetDefaultState:M,dispose:D,releaseStatesOfGeometry:A,releaseStatesOfProgram:R,initAttributes:v,enableAttribute:m,disableUnusedAttributes:w}}function ug(i,e,t){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),t.update(h,n,1)}function a(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),t.update(h,n,u))}function o(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let p=0;for(let g=0;g<u;g++)p+=h[g];t.update(p,n,1)}function l(c,h,u,d){if(u===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<c.length;g++)a(c[g],h[g],d[g]);else{p.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,u);let g=0;for(let v=0;v<u;v++)g+=h[v]*d[v];t.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function dg(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let R=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(R){return!(R!==gn&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(R){let I=R===lr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(R!==Vn&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==Fn&&!I)}function l(R){if(R==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.logarithmicDepthBuffer===!0,d=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),w=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),D=g>0,A=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:p,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:w,maxVaryings:S,maxFragmentUniforms:x,vertexTextures:D,maxSamples:A}}function fg(i){let e=this,t=null,n=0,s=!1,r=!1,a=new Nn,o=new He,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let p=u.length!==0||d||n!==0||s;return s=d,n=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,p){let g=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,f=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let w=r?0:n,S=w*4,x=f.clippingState||null;l.value=x,x=h(g,d,S,p);for(let D=0;D!==S;++D)x[D]=t[D];f.clippingState=x,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=w}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,p,g){let v=u!==null?u.length:0,m=null;if(v!==0){if(m=l.value,g!==!0||m===null){let f=p+v*4,w=d.matrixWorldInverse;o.getNormalMatrix(w),(m===null||m.length<f)&&(m=new Float32Array(f));for(let S=0,x=p;S!==v;++S,x+=4)a.copy(u[S]).applyMatrix4(w,o),a.normal.toArray(m,x),m[x+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}function pg(i){let e=new WeakMap;function t(a,o){return o===Fo?a.mapping=ds:o===Bo&&(a.mapping=fs),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===Fo||o===Bo)if(e.has(a)){let l=e.get(a).texture;return t(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new yl(l.height);return c.fromEquirectangularTexture(i,a),e.set(a,c),a.addEventListener("dispose",s),t(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var sa=class extends na{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},as=4,wh=[.125,.215,.35,.446,.526,.582],Pi=20,xo=new sa,Eh=new Ve,yo=null,_o=0,bo=0,Mo=!1,Ri=(1+Math.sqrt(5))/2,ss=1/Ri,Th=[new T(-Ri,ss,0),new T(Ri,ss,0),new T(-ss,0,Ri),new T(ss,0,Ri),new T(0,Ri,-ss),new T(0,Ri,ss),new T(-1,1,-1),new T(1,1,-1),new T(-1,1,1),new T(1,1,1)],xs=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100){yo=this._renderer.getRenderTarget(),_o=this._renderer.getActiveCubeFace(),bo=this._renderer.getActiveMipmapLevel(),Mo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ch(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Rh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(yo,_o,bo),this._renderer.xr.enabled=Mo,e.scissorTest=!1,Or(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ds||e.mapping===fs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),yo=this._renderer.getRenderTarget(),_o=this._renderer.getActiveCubeFace(),bo=this._renderer.getActiveMipmapLevel(),Mo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:wn,minFilter:wn,generateMipmaps:!1,type:lr,format:gn,colorSpace:Ss,depthBuffer:!1},s=Ah(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ah(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=mg(r)),this._blurMaterial=gg(r,e,t)}return s}_compileMaterial(e){let t=new he(this._lodPlanes[0],e);this._renderer.compile(t,xo)}_sceneToCubeUV(e,t,n,s){let o=new Ut(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(Eh),h.toneMapping=li,h.autoClear=!1;let p=new Ct({name:"PMREM.Background",side:Vt,depthWrite:!1,depthTest:!1}),g=new he(new qe,p),v=!1,m=e.background;m?m.isColor&&(p.color.copy(m),e.background=null,v=!0):(p.color.copy(Eh),v=!0);for(let f=0;f<6;f++){let w=f%3;w===0?(o.up.set(0,l[f],0),o.lookAt(c[f],0,0)):w===1?(o.up.set(0,0,l[f]),o.lookAt(0,c[f],0)):(o.up.set(0,l[f],0),o.lookAt(0,0,c[f]));let S=this._cubeSize;Or(s,w*S,f>2?S:0,S,S),h.setRenderTarget(s),v&&h.render(g,o),h.render(e,o)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=u,e.background=m}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===ds||e.mapping===fs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ch()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Rh());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new he(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;let l=this._cubeSize;Or(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(a,xo)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Th[(s-r-1)%Th.length];this._blur(e,r-1,r,a,o)}t.autoClear=n}_blur(e,t,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,s,"latitudinal",r),this._halfBlur(a,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new he(this._lodPlanes[s],c),d=c.uniforms,p=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*Pi-1),v=r/g,m=isFinite(r)?1+Math.floor(h*v):Pi;m>Pi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Pi}`);let f=[],w=0;for(let R=0;R<Pi;++R){let I=R/v,M=Math.exp(-I*I/2);f.push(M),R===0?w+=M:R<m&&(w+=2*M)}for(let R=0;R<f.length;R++)f[R]=f[R]/w;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=f,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:S}=this;d.dTheta.value=g,d.mipInt.value=S-n;let x=this._sizeLods[s],D=3*x*(s>S-as?s-S+as:0),A=4*(this._cubeSize-x);Or(t,D,A,3*x,2*x),l.setRenderTarget(t),l.render(u,xo)}};function mg(i){let e=[],t=[],n=[],s=i,r=i-as+1+wh.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);t.push(o);let l=1/o;a>i-as?l=wh[a-i+as-1]:a===0&&(l=0),n.push(l);let c=1/(o-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],p=6,g=6,v=3,m=2,f=1,w=new Float32Array(v*g*p),S=new Float32Array(m*g*p),x=new Float32Array(f*g*p);for(let A=0;A<p;A++){let R=A%3*2/3-1,I=A>2?0:-1,M=[R,I,0,R+2/3,I,0,R+2/3,I+1,0,R,I,0,R+2/3,I+1,0,R,I+1,0];w.set(M,v*g*A),S.set(d,m*g*A);let _=[A,A,A,A,A,A];x.set(_,f*g*A)}let D=new $t;D.setAttribute("position",new on(w,v)),D.setAttribute("uv",new on(S,m)),D.setAttribute("faceIndex",new on(x,f)),e.push(D),s>as&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Ah(i,e,t){let n=new Gn(i,e,t);return n.texture.mapping=wa,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Or(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function gg(i,e,t){let n=new Float32Array(Pi),s=new T(0,1,0);return new En({name:"SphericalGaussianBlur",defines:{n:Pi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:oc(),fragmentShader:`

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
		`,blending:oi,depthTest:!1,depthWrite:!1})}function Rh(){return new En({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:oc(),fragmentShader:`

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
		`,blending:oi,depthTest:!1,depthWrite:!1})}function Ch(){return new En({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:oc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:oi,depthTest:!1,depthWrite:!1})}function oc(){return`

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
	`}function vg(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){let l=o.mapping,c=l===Fo||l===Bo,h=l===ds||l===fs;if(c||h){let u=e.get(o),d=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return t===null&&(t=new xs(i)),u=c?t.fromEquirectangular(o,u):t.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),u.texture;if(u!==void 0)return u.texture;{let p=o.image;return c&&p&&p.height>0||h&&p&&s(p)?(t===null&&(t=new xs(i)),u=c?t.fromEquirectangular(o):t.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function s(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function xg(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&qs("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function yg(i,e,t,n){let s={},r=new WeakMap;function a(u){let d=u.target;d.index!==null&&e.remove(d.index);for(let g in d.attributes)e.remove(d.attributes[g]);for(let g in d.morphAttributes){let v=d.morphAttributes[g];for(let m=0,f=v.length;m<f;m++)e.remove(v[m])}d.removeEventListener("dispose",a),delete s[d.id];let p=r.get(d);p&&(e.remove(p),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function o(u,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,t.memory.geometries++),d}function l(u){let d=u.attributes;for(let g in d)e.update(d[g],i.ARRAY_BUFFER);let p=u.morphAttributes;for(let g in p){let v=p[g];for(let m=0,f=v.length;m<f;m++)e.update(v[m],i.ARRAY_BUFFER)}}function c(u){let d=[],p=u.index,g=u.attributes.position,v=0;if(p!==null){let w=p.array;v=p.version;for(let S=0,x=w.length;S<x;S+=3){let D=w[S+0],A=w[S+1],R=w[S+2];d.push(D,A,A,R,R,D)}}else if(g!==void 0){let w=g.array;v=g.version;for(let S=0,x=w.length/3-1;S<x;S+=3){let D=S+0,A=S+1,R=S+2;d.push(D,A,A,R,R,D)}}else return;let m=new(xu(d)?ta:ea)(d,1);m.version=v;let f=r.get(u);f&&e.remove(f),r.set(u,m)}function h(u){let d=r.get(u);if(d){let p=u.index;p!==null&&d.version<p.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function _g(i,e,t){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,p){i.drawElements(n,p,r,d*a),t.update(p,n,1)}function c(d,p,g){g!==0&&(i.drawElementsInstanced(n,p,r,d*a,g),t.update(p,n,g))}function h(d,p,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,d,0,g);let m=0;for(let f=0;f<g;f++)m+=p[f];t.update(m,n,1)}function u(d,p,g,v){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<d.length;f++)c(d[f]/a,p[f],v[f]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,r,d,0,v,0,g);let f=0;for(let w=0;w<g;w++)f+=p[w]*v[w];t.update(f,n,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function bg(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Mg(i,e,t){let n=new WeakMap,s=new ht;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(o);if(d===void 0||d.count!==u){let M=function(){R.dispose(),n.delete(o),o.removeEventListener("dispose",M)};d!==void 0&&d.texture.dispose();let p=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],f=o.morphAttributes.normal||[],w=o.morphAttributes.color||[],S=0;p===!0&&(S=1),g===!0&&(S=2),v===!0&&(S=3);let x=o.attributes.position.count*S,D=1;x>e.maxTextureSize&&(D=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);let A=new Float32Array(x*D*4*u),R=new Qr(A,x,D,u);R.type=Fn,R.needsUpdate=!0;let I=S*4;for(let _=0;_<u;_++){let L=m[_],C=f[_],P=w[_],F=x*D*4*_;for(let W=0;W<L.count;W++){let H=W*I;p===!0&&(s.fromBufferAttribute(L,W),A[F+H+0]=s.x,A[F+H+1]=s.y,A[F+H+2]=s.z,A[F+H+3]=0),g===!0&&(s.fromBufferAttribute(C,W),A[F+H+4]=s.x,A[F+H+5]=s.y,A[F+H+6]=s.z,A[F+H+7]=0),v===!0&&(s.fromBufferAttribute(P,W),A[F+H+8]=s.x,A[F+H+9]=s.y,A[F+H+10]=s.z,A[F+H+11]=P.itemSize===4?s.w:1)}}d={count:u,texture:R,size:new Te(x,D)},n.set(o,d),o.addEventListener("dispose",M)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let p=0;for(let v=0;v<c.length;v++)p+=c[v];let g=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function Sg(i,e,t,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=e.get(l,h);if(s.get(u)!==c&&(e.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return u}function a(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:a}}var ra=class extends tn{constructor(e,t,n,s,r,a,o,l,c,h=ls){if(h!==ls&&h!==ms)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===ls&&(n=zi),n===void 0&&h===ms&&(n=ps),super(null,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:vn,this.minFilter=l!==void 0?l:vn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Mu=new tn,Lh=new ra(1,1),Su=new Qr,wu=new vl,Eu=new ia,Ph=[],Ih=[],Dh=new Float32Array(16),zh=new Float32Array(9),Uh=new Float32Array(4);function Es(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Ph[s];if(r===void 0&&(r=new Float32Array(s),Ph[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Lt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Pt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Ta(i,e){let t=Ih[e];t===void 0&&(t=new Int32Array(e),Ih[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function wg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Eg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Lt(t,e))return;i.uniform2fv(this.addr,e),Pt(t,e)}}function Tg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Lt(t,e))return;i.uniform3fv(this.addr,e),Pt(t,e)}}function Ag(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Lt(t,e))return;i.uniform4fv(this.addr,e),Pt(t,e)}}function Rg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Lt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Pt(t,e)}else{if(Lt(t,n))return;Uh.set(n),i.uniformMatrix2fv(this.addr,!1,Uh),Pt(t,n)}}function Cg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Lt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Pt(t,e)}else{if(Lt(t,n))return;zh.set(n),i.uniformMatrix3fv(this.addr,!1,zh),Pt(t,n)}}function Lg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Lt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Pt(t,e)}else{if(Lt(t,n))return;Dh.set(n),i.uniformMatrix4fv(this.addr,!1,Dh),Pt(t,n)}}function Pg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Ig(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Lt(t,e))return;i.uniform2iv(this.addr,e),Pt(t,e)}}function Dg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Lt(t,e))return;i.uniform3iv(this.addr,e),Pt(t,e)}}function zg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Lt(t,e))return;i.uniform4iv(this.addr,e),Pt(t,e)}}function Ug(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function kg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Lt(t,e))return;i.uniform2uiv(this.addr,e),Pt(t,e)}}function Ng(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Lt(t,e))return;i.uniform3uiv(this.addr,e),Pt(t,e)}}function Og(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Lt(t,e))return;i.uniform4uiv(this.addr,e),Pt(t,e)}}function Fg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Lh.compareFunction=vu,r=Lh):r=Mu,t.setTexture2D(e||r,s)}function Bg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||wu,s)}function Hg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Eu,s)}function Vg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Su,s)}function Gg(i){switch(i){case 5126:return wg;case 35664:return Eg;case 35665:return Tg;case 35666:return Ag;case 35674:return Rg;case 35675:return Cg;case 35676:return Lg;case 5124:case 35670:return Pg;case 35667:case 35671:return Ig;case 35668:case 35672:return Dg;case 35669:case 35673:return zg;case 5125:return Ug;case 36294:return kg;case 36295:return Ng;case 36296:return Og;case 35678:case 36198:case 36298:case 36306:case 35682:return Fg;case 35679:case 36299:case 36307:return Bg;case 35680:case 36300:case 36308:case 36293:return Hg;case 36289:case 36303:case 36311:case 36292:return Vg}}function $g(i,e){i.uniform1fv(this.addr,e)}function Wg(i,e){let t=Es(e,this.size,2);i.uniform2fv(this.addr,t)}function qg(i,e){let t=Es(e,this.size,3);i.uniform3fv(this.addr,t)}function Xg(i,e){let t=Es(e,this.size,4);i.uniform4fv(this.addr,t)}function Yg(i,e){let t=Es(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Zg(i,e){let t=Es(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Jg(i,e){let t=Es(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function jg(i,e){i.uniform1iv(this.addr,e)}function Kg(i,e){i.uniform2iv(this.addr,e)}function Qg(i,e){i.uniform3iv(this.addr,e)}function e0(i,e){i.uniform4iv(this.addr,e)}function t0(i,e){i.uniform1uiv(this.addr,e)}function n0(i,e){i.uniform2uiv(this.addr,e)}function i0(i,e){i.uniform3uiv(this.addr,e)}function s0(i,e){i.uniform4uiv(this.addr,e)}function r0(i,e,t){let n=this.cache,s=e.length,r=Ta(t,s);Lt(n,r)||(i.uniform1iv(this.addr,r),Pt(n,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||Mu,r[a])}function a0(i,e,t){let n=this.cache,s=e.length,r=Ta(t,s);Lt(n,r)||(i.uniform1iv(this.addr,r),Pt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||wu,r[a])}function o0(i,e,t){let n=this.cache,s=e.length,r=Ta(t,s);Lt(n,r)||(i.uniform1iv(this.addr,r),Pt(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||Eu,r[a])}function l0(i,e,t){let n=this.cache,s=e.length,r=Ta(t,s);Lt(n,r)||(i.uniform1iv(this.addr,r),Pt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Su,r[a])}function c0(i){switch(i){case 5126:return $g;case 35664:return Wg;case 35665:return qg;case 35666:return Xg;case 35674:return Yg;case 35675:return Zg;case 35676:return Jg;case 5124:case 35670:return jg;case 35667:case 35671:return Kg;case 35668:case 35672:return Qg;case 35669:case 35673:return e0;case 5125:return t0;case 36294:return n0;case 36295:return i0;case 36296:return s0;case 35678:case 36198:case 36298:case 36306:case 35682:return r0;case 35679:case 36299:case 36307:return a0;case 35680:case 36300:case 36308:case 36293:return o0;case 36289:case 36303:case 36311:case 36292:return l0}}var _l=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Gg(t.type)}},bl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=c0(t.type)}},Ml=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},So=/(\w+)(\])?(\[|\.)?/g;function kh(i,e){i.seq.push(e),i.map[e.id]=e}function h0(i,e,t){let n=i.name,s=n.length;for(So.lastIndex=0;;){let r=So.exec(n),a=So.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){kh(t,c===void 0?new _l(o,i,e):new bl(o,i,e));break}else{let u=t.map[o];u===void 0&&(u=new Ml(o),kh(t,u)),t=u}}}var hs=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);h0(r,a,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function Nh(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var u0=37297,d0=0;function f0(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Oh=new He;function p0(i){nt._getMatrix(Oh,nt.workingColorSpace,i);let e=`mat3( ${Oh.elements.map(t=>t.toFixed(4))} )`;switch(nt.getTransfer(i)){case Ea:return[e,"LinearTransferOETF"];case ct:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Fh(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+f0(i.getShaderSource(e),a)}else return s}function m0(i,e){let t=p0(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function g0(i,e){let t;switch(e){case Td:t="Linear";break;case Ad:t="Reinhard";break;case Rd:t="Cineon";break;case Ql:t="ACESFilmic";break;case Ld:t="AgX";break;case Pd:t="Neutral";break;case Cd:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Fr=new T;function v0(){nt.getLuminanceCoefficients(Fr);let i=Fr.x.toFixed(4),e=Fr.y.toFixed(4),t=Fr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function x0(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Xs).join(`
`)}function y0(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function _0(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Xs(i){return i!==""}function Bh(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Hh(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var b0=/^[ \t]*#include +<([\w\d./]+)>/gm;function Sl(i){return i.replace(b0,S0)}var M0=new Map;function S0(i,e){let t=We[e];if(t===void 0){let n=M0.get(e);if(n!==void 0)t=We[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Sl(t)}var w0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Vh(i){return i.replace(w0,E0)}function E0(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Gh(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function T0(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===iu?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Kl?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===kn&&(e="SHADOWMAP_TYPE_VSM"),e}function A0(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case ds:case fs:e="ENVMAP_TYPE_CUBE";break;case wa:e="ENVMAP_TYPE_CUBE_UV";break}return e}function R0(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case fs:e="ENVMAP_MODE_REFRACTION";break}return e}function C0(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case su:e="ENVMAP_BLENDING_MULTIPLY";break;case wd:e="ENVMAP_BLENDING_MIX";break;case Ed:e="ENVMAP_BLENDING_ADD";break}return e}function L0(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:n,maxMip:t}}function P0(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=T0(t),c=A0(t),h=R0(t),u=C0(t),d=L0(t),p=x0(t),g=y0(r),v=s.createProgram(),m,f,w=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Xs).join(`
`),m.length>0&&(m+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Xs).join(`
`),f.length>0&&(f+=`
`)):(m=[Gh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Xs).join(`
`),f=[Gh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==li?"#define TONE_MAPPING":"",t.toneMapping!==li?We.tonemapping_pars_fragment:"",t.toneMapping!==li?g0("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",We.colorspace_pars_fragment,m0("linearToOutputTexel",t.outputColorSpace),v0(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Xs).join(`
`)),a=Sl(a),a=Bh(a,t),a=Hh(a,t),o=Sl(o),o=Bh(o,t),o=Hh(o,t),a=Vh(a),o=Vh(o),t.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,f=["#define varying in",t.glslVersion===nh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===nh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let S=w+m+a,x=w+f+o,D=Nh(s,s.VERTEX_SHADER,S),A=Nh(s,s.FRAGMENT_SHADER,x);s.attachShader(v,D),s.attachShader(v,A),t.index0AttributeName!==void 0?s.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function R(L){if(i.debug.checkShaderErrors){let C=s.getProgramInfoLog(v).trim(),P=s.getShaderInfoLog(D).trim(),F=s.getShaderInfoLog(A).trim(),W=!0,H=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(W=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,D,A);else{let Z=Fh(s,D,"vertex"),V=Fh(s,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+C+`
`+Z+`
`+V)}else C!==""?console.warn("THREE.WebGLProgram: Program Info Log:",C):(P===""||F==="")&&(H=!1);H&&(L.diagnostics={runnable:W,programLog:C,vertexShader:{log:P,prefix:m},fragmentShader:{log:F,prefix:f}})}s.deleteShader(D),s.deleteShader(A),I=new hs(s,v),M=_0(s,v)}let I;this.getUniforms=function(){return I===void 0&&R(this),I};let M;this.getAttributes=function(){return M===void 0&&R(this),M};let _=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=s.getProgramParameter(v,u0)),_},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=d0++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=D,this.fragmentShader=A,this}var I0=0,wl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new El(e),t.set(e,n)),n}},El=class{constructor(e){this.id=I0++,this.code=e,this.usedTimes=0}};function D0(i,e,t,n,s,r,a){let o=new ir,l=new wl,c=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures,p=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(M){return c.add(M),M===0?"uv":`uv${M}`}function m(M,_,L,C,P){let F=C.fog,W=P.geometry,H=M.isMeshStandardMaterial?C.environment:null,Z=(M.isMeshStandardMaterial?t:e).get(M.envMap||H),V=Z&&Z.mapping===wa?Z.image.height:null,ne=g[M.type];M.precision!==null&&(p=s.getMaxPrecision(M.precision),p!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",p,"instead."));let oe=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,Me=oe!==void 0?oe.length:0,Ne=0;W.morphAttributes.position!==void 0&&(Ne=1),W.morphAttributes.normal!==void 0&&(Ne=2),W.morphAttributes.color!==void 0&&(Ne=3);let st,X,Q,ve;if(ne){let lt=Sn[ne];st=lt.vertexShader,X=lt.fragmentShader}else st=M.vertexShader,X=M.fragmentShader,l.update(M),Q=l.getVertexShaderID(M),ve=l.getFragmentShaderID(M);let ie=i.getRenderTarget(),Re=i.state.buffers.depth.getReversed(),Ie=P.isInstancedMesh===!0,Oe=P.isBatchedMesh===!0,ft=!!M.map,je=!!M.matcap,xe=!!Z,U=!!M.aoMap,Zt=!!M.lightMap,Ye=!!M.bumpMap,Ge=!!M.normalMap,Le=!!M.displacementMap,vt=!!M.emissiveMap,Ce=!!M.metalnessMap,E=!!M.roughnessMap,y=M.anisotropy>0,B=M.clearcoat>0,J=M.dispersion>0,K=M.iridescence>0,Y=M.sheen>0,Se=M.transmission>0,ae=y&&!!M.anisotropyMap,fe=B&&!!M.clearcoatMap,tt=B&&!!M.clearcoatNormalMap,ee=B&&!!M.clearcoatRoughnessMap,pe=K&&!!M.iridescenceMap,Pe=K&&!!M.iridescenceThicknessMap,ze=Y&&!!M.sheenColorMap,me=Y&&!!M.sheenRoughnessMap,Qe=!!M.specularMap,$e=!!M.specularColorMap,pt=!!M.specularIntensityMap,z=Se&&!!M.transmissionMap,re=Se&&!!M.thicknessMap,q=!!M.gradientMap,j=!!M.alphaMap,ue=M.alphaTest>0,le=!!M.alphaHash,Fe=!!M.extensions,Tt=li;M.toneMapped&&(ie===null||ie.isXRRenderTarget===!0)&&(Tt=i.toneMapping);let Ft={shaderID:ne,shaderType:M.type,shaderName:M.name,vertexShader:st,fragmentShader:X,defines:M.defines,customVertexShaderID:Q,customFragmentShaderID:ve,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:p,batching:Oe,batchingColor:Oe&&P._colorsTexture!==null,instancing:Ie,instancingColor:Ie&&P.instanceColor!==null,instancingMorph:Ie&&P.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:ie===null?i.outputColorSpace:ie.isXRRenderTarget===!0?ie.texture.colorSpace:Ss,alphaToCoverage:!!M.alphaToCoverage,map:ft,matcap:je,envMap:xe,envMapMode:xe&&Z.mapping,envMapCubeUVHeight:V,aoMap:U,lightMap:Zt,bumpMap:Ye,normalMap:Ge,displacementMap:d&&Le,emissiveMap:vt,normalMapObjectSpace:Ge&&M.normalMapType===Ud,normalMapTangentSpace:Ge&&M.normalMapType===gu,metalnessMap:Ce,roughnessMap:E,anisotropy:y,anisotropyMap:ae,clearcoat:B,clearcoatMap:fe,clearcoatNormalMap:tt,clearcoatRoughnessMap:ee,dispersion:J,iridescence:K,iridescenceMap:pe,iridescenceThicknessMap:Pe,sheen:Y,sheenColorMap:ze,sheenRoughnessMap:me,specularMap:Qe,specularColorMap:$e,specularIntensityMap:pt,transmission:Se,transmissionMap:z,thicknessMap:re,gradientMap:q,opaque:M.transparent===!1&&M.blending===os&&M.alphaToCoverage===!1,alphaMap:j,alphaTest:ue,alphaHash:le,combine:M.combine,mapUv:ft&&v(M.map.channel),aoMapUv:U&&v(M.aoMap.channel),lightMapUv:Zt&&v(M.lightMap.channel),bumpMapUv:Ye&&v(M.bumpMap.channel),normalMapUv:Ge&&v(M.normalMap.channel),displacementMapUv:Le&&v(M.displacementMap.channel),emissiveMapUv:vt&&v(M.emissiveMap.channel),metalnessMapUv:Ce&&v(M.metalnessMap.channel),roughnessMapUv:E&&v(M.roughnessMap.channel),anisotropyMapUv:ae&&v(M.anisotropyMap.channel),clearcoatMapUv:fe&&v(M.clearcoatMap.channel),clearcoatNormalMapUv:tt&&v(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ee&&v(M.clearcoatRoughnessMap.channel),iridescenceMapUv:pe&&v(M.iridescenceMap.channel),iridescenceThicknessMapUv:Pe&&v(M.iridescenceThicknessMap.channel),sheenColorMapUv:ze&&v(M.sheenColorMap.channel),sheenRoughnessMapUv:me&&v(M.sheenRoughnessMap.channel),specularMapUv:Qe&&v(M.specularMap.channel),specularColorMapUv:$e&&v(M.specularColorMap.channel),specularIntensityMapUv:pt&&v(M.specularIntensityMap.channel),transmissionMapUv:z&&v(M.transmissionMap.channel),thicknessMapUv:re&&v(M.thicknessMap.channel),alphaMapUv:j&&v(M.alphaMap.channel),vertexTangents:!!W.attributes.tangent&&(Ge||y),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!W.attributes.uv&&(ft||j),fog:!!F,useFog:M.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Re,skinning:P.isSkinnedMesh===!0,morphTargets:W.morphAttributes.position!==void 0,morphNormals:W.morphAttributes.normal!==void 0,morphColors:W.morphAttributes.color!==void 0,morphTargetsCount:Me,morphTextureStride:Ne,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&L.length>0,shadowMapType:i.shadowMap.type,toneMapping:Tt,decodeVideoTexture:ft&&M.map.isVideoTexture===!0&&nt.getTransfer(M.map.colorSpace)===ct,decodeVideoTextureEmissive:vt&&M.emissiveMap.isVideoTexture===!0&&nt.getTransfer(M.emissiveMap.colorSpace)===ct,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===On,flipSided:M.side===Vt,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Fe&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Fe&&M.extensions.multiDraw===!0||Oe)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return Ft.vertexUv1s=c.has(1),Ft.vertexUv2s=c.has(2),Ft.vertexUv3s=c.has(3),c.clear(),Ft}function f(M){let _=[];if(M.shaderID?_.push(M.shaderID):(_.push(M.customVertexShaderID),_.push(M.customFragmentShaderID)),M.defines!==void 0)for(let L in M.defines)_.push(L),_.push(M.defines[L]);return M.isRawShaderMaterial===!1&&(w(_,M),S(_,M),_.push(i.outputColorSpace)),_.push(M.customProgramCacheKey),_.join()}function w(M,_){M.push(_.precision),M.push(_.outputColorSpace),M.push(_.envMapMode),M.push(_.envMapCubeUVHeight),M.push(_.mapUv),M.push(_.alphaMapUv),M.push(_.lightMapUv),M.push(_.aoMapUv),M.push(_.bumpMapUv),M.push(_.normalMapUv),M.push(_.displacementMapUv),M.push(_.emissiveMapUv),M.push(_.metalnessMapUv),M.push(_.roughnessMapUv),M.push(_.anisotropyMapUv),M.push(_.clearcoatMapUv),M.push(_.clearcoatNormalMapUv),M.push(_.clearcoatRoughnessMapUv),M.push(_.iridescenceMapUv),M.push(_.iridescenceThicknessMapUv),M.push(_.sheenColorMapUv),M.push(_.sheenRoughnessMapUv),M.push(_.specularMapUv),M.push(_.specularColorMapUv),M.push(_.specularIntensityMapUv),M.push(_.transmissionMapUv),M.push(_.thicknessMapUv),M.push(_.combine),M.push(_.fogExp2),M.push(_.sizeAttenuation),M.push(_.morphTargetsCount),M.push(_.morphAttributeCount),M.push(_.numDirLights),M.push(_.numPointLights),M.push(_.numSpotLights),M.push(_.numSpotLightMaps),M.push(_.numHemiLights),M.push(_.numRectAreaLights),M.push(_.numDirLightShadows),M.push(_.numPointLightShadows),M.push(_.numSpotLightShadows),M.push(_.numSpotLightShadowsWithMaps),M.push(_.numLightProbes),M.push(_.shadowMapType),M.push(_.toneMapping),M.push(_.numClippingPlanes),M.push(_.numClipIntersection),M.push(_.depthPacking)}function S(M,_){o.disableAll(),_.supportsVertexTextures&&o.enable(0),_.instancing&&o.enable(1),_.instancingColor&&o.enable(2),_.instancingMorph&&o.enable(3),_.matcap&&o.enable(4),_.envMap&&o.enable(5),_.normalMapObjectSpace&&o.enable(6),_.normalMapTangentSpace&&o.enable(7),_.clearcoat&&o.enable(8),_.iridescence&&o.enable(9),_.alphaTest&&o.enable(10),_.vertexColors&&o.enable(11),_.vertexAlphas&&o.enable(12),_.vertexUv1s&&o.enable(13),_.vertexUv2s&&o.enable(14),_.vertexUv3s&&o.enable(15),_.vertexTangents&&o.enable(16),_.anisotropy&&o.enable(17),_.alphaHash&&o.enable(18),_.batching&&o.enable(19),_.dispersion&&o.enable(20),_.batchingColor&&o.enable(21),M.push(o.mask),o.disableAll(),_.fog&&o.enable(0),_.useFog&&o.enable(1),_.flatShading&&o.enable(2),_.logarithmicDepthBuffer&&o.enable(3),_.reverseDepthBuffer&&o.enable(4),_.skinning&&o.enable(5),_.morphTargets&&o.enable(6),_.morphNormals&&o.enable(7),_.morphColors&&o.enable(8),_.premultipliedAlpha&&o.enable(9),_.shadowMapEnabled&&o.enable(10),_.doubleSided&&o.enable(11),_.flipSided&&o.enable(12),_.useDepthPacking&&o.enable(13),_.dithering&&o.enable(14),_.transmission&&o.enable(15),_.sheen&&o.enable(16),_.opaque&&o.enable(17),_.pointsUvs&&o.enable(18),_.decodeVideoTexture&&o.enable(19),_.decodeVideoTextureEmissive&&o.enable(20),_.alphaToCoverage&&o.enable(21),M.push(o.mask)}function x(M){let _=g[M.type],L;if(_){let C=Sn[_];L=Sf.clone(C.uniforms)}else L=M.uniforms;return L}function D(M,_){let L;for(let C=0,P=h.length;C<P;C++){let F=h[C];if(F.cacheKey===_){L=F,++L.usedTimes;break}}return L===void 0&&(L=new P0(i,_,M,r),h.push(L)),L}function A(M){if(--M.usedTimes===0){let _=h.indexOf(M);h[_]=h[h.length-1],h.pop(),M.destroy()}}function R(M){l.remove(M)}function I(){l.dispose()}return{getParameters:m,getProgramCacheKey:f,getUniforms:x,acquireProgram:D,releaseProgram:A,releaseShaderCache:R,programs:h,dispose:I}}function z0(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function U0(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function $h(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Wh(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(u,d,p,g,v,m){let f=i[e];return f===void 0?(f={id:u.id,object:u,geometry:d,material:p,groupOrder:g,renderOrder:u.renderOrder,z:v,group:m},i[e]=f):(f.id=u.id,f.object=u,f.geometry=d,f.material=p,f.groupOrder=g,f.renderOrder=u.renderOrder,f.z=v,f.group=m),e++,f}function o(u,d,p,g,v,m){let f=a(u,d,p,g,v,m);p.transmission>0?n.push(f):p.transparent===!0?s.push(f):t.push(f)}function l(u,d,p,g,v,m){let f=a(u,d,p,g,v,m);p.transmission>0?n.unshift(f):p.transparent===!0?s.unshift(f):t.unshift(f)}function c(u,d){t.length>1&&t.sort(u||U0),n.length>1&&n.sort(d||$h),s.length>1&&s.sort(d||$h)}function h(){for(let u=e,d=i.length;u<d;u++){let p=i[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function k0(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new Wh,i.set(n,[a])):s>=r.length?(a=new Wh,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function N0(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new T,color:new Ve};break;case"SpotLight":t={position:new T,direction:new T,color:new Ve,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new T,color:new Ve,distance:0,decay:0};break;case"HemisphereLight":t={direction:new T,skyColor:new Ve,groundColor:new Ve};break;case"RectAreaLight":t={color:new Ve,position:new T,halfWidth:new T,halfHeight:new T};break}return i[e.id]=t,t}}}function O0(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Te};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Te};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Te,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var F0=0;function B0(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function H0(i){let e=new N0,t=O0(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new T);let s=new T,r=new _t,a=new _t;function o(c){let h=0,u=0,d=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let p=0,g=0,v=0,m=0,f=0,w=0,S=0,x=0,D=0,A=0,R=0;c.sort(B0);for(let M=0,_=c.length;M<_;M++){let L=c[M],C=L.color,P=L.intensity,F=L.distance,W=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)h+=C.r*P,u+=C.g*P,d+=C.b*P;else if(L.isLightProbe){for(let H=0;H<9;H++)n.probe[H].addScaledVector(L.sh.coefficients[H],P);R++}else if(L.isDirectionalLight){let H=e.get(L);if(H.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let Z=L.shadow,V=t.get(L);V.shadowIntensity=Z.intensity,V.shadowBias=Z.bias,V.shadowNormalBias=Z.normalBias,V.shadowRadius=Z.radius,V.shadowMapSize=Z.mapSize,n.directionalShadow[p]=V,n.directionalShadowMap[p]=W,n.directionalShadowMatrix[p]=L.shadow.matrix,w++}n.directional[p]=H,p++}else if(L.isSpotLight){let H=e.get(L);H.position.setFromMatrixPosition(L.matrixWorld),H.color.copy(C).multiplyScalar(P),H.distance=F,H.coneCos=Math.cos(L.angle),H.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),H.decay=L.decay,n.spot[v]=H;let Z=L.shadow;if(L.map&&(n.spotLightMap[D]=L.map,D++,Z.updateMatrices(L),L.castShadow&&A++),n.spotLightMatrix[v]=Z.matrix,L.castShadow){let V=t.get(L);V.shadowIntensity=Z.intensity,V.shadowBias=Z.bias,V.shadowNormalBias=Z.normalBias,V.shadowRadius=Z.radius,V.shadowMapSize=Z.mapSize,n.spotShadow[v]=V,n.spotShadowMap[v]=W,x++}v++}else if(L.isRectAreaLight){let H=e.get(L);H.color.copy(C).multiplyScalar(P),H.halfWidth.set(L.width*.5,0,0),H.halfHeight.set(0,L.height*.5,0),n.rectArea[m]=H,m++}else if(L.isPointLight){let H=e.get(L);if(H.color.copy(L.color).multiplyScalar(L.intensity),H.distance=L.distance,H.decay=L.decay,L.castShadow){let Z=L.shadow,V=t.get(L);V.shadowIntensity=Z.intensity,V.shadowBias=Z.bias,V.shadowNormalBias=Z.normalBias,V.shadowRadius=Z.radius,V.shadowMapSize=Z.mapSize,V.shadowCameraNear=Z.camera.near,V.shadowCameraFar=Z.camera.far,n.pointShadow[g]=V,n.pointShadowMap[g]=W,n.pointShadowMatrix[g]=L.shadow.matrix,S++}n.point[g]=H,g++}else if(L.isHemisphereLight){let H=e.get(L);H.skyColor.copy(L.color).multiplyScalar(P),H.groundColor.copy(L.groundColor).multiplyScalar(P),n.hemi[f]=H,f++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=se.LTC_FLOAT_1,n.rectAreaLTC2=se.LTC_FLOAT_2):(n.rectAreaLTC1=se.LTC_HALF_1,n.rectAreaLTC2=se.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let I=n.hash;(I.directionalLength!==p||I.pointLength!==g||I.spotLength!==v||I.rectAreaLength!==m||I.hemiLength!==f||I.numDirectionalShadows!==w||I.numPointShadows!==S||I.numSpotShadows!==x||I.numSpotMaps!==D||I.numLightProbes!==R)&&(n.directional.length=p,n.spot.length=v,n.rectArea.length=m,n.point.length=g,n.hemi.length=f,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.pointShadow.length=S,n.pointShadowMap.length=S,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=w,n.pointShadowMatrix.length=S,n.spotLightMatrix.length=x+D-A,n.spotLightMap.length=D,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=R,I.directionalLength=p,I.pointLength=g,I.spotLength=v,I.rectAreaLength=m,I.hemiLength=f,I.numDirectionalShadows=w,I.numPointShadows=S,I.numSpotShadows=x,I.numSpotMaps=D,I.numLightProbes=R,n.version=F0++)}function l(c,h){let u=0,d=0,p=0,g=0,v=0,m=h.matrixWorldInverse;for(let f=0,w=c.length;f<w;f++){let S=c[f];if(S.isDirectionalLight){let x=n.directional[u];x.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),u++}else if(S.isSpotLight){let x=n.spot[p];x.position.setFromMatrixPosition(S.matrixWorld),x.position.applyMatrix4(m),x.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),p++}else if(S.isRectAreaLight){let x=n.rectArea[g];x.position.setFromMatrixPosition(S.matrixWorld),x.position.applyMatrix4(m),a.identity(),r.copy(S.matrixWorld),r.premultiply(m),a.extractRotation(r),x.halfWidth.set(S.width*.5,0,0),x.halfHeight.set(0,S.height*.5,0),x.halfWidth.applyMatrix4(a),x.halfHeight.applyMatrix4(a),g++}else if(S.isPointLight){let x=n.point[d];x.position.setFromMatrixPosition(S.matrixWorld),x.position.applyMatrix4(m),d++}else if(S.isHemisphereLight){let x=n.hemi[v];x.direction.setFromMatrixPosition(S.matrixWorld),x.direction.transformDirection(m),v++}}}return{setup:o,setupView:l,state:n}}function qh(i){let e=new H0(i),t=[],n=[];function s(h){c.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function a(h){n.push(h)}function o(){e.setup(t)}function l(h){e.setupView(t,h)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function V0(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new qh(i),e.set(s,[o])):r>=a.length?(o=new qh(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var Tl=class extends ui{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Dd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Al=class extends ui{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},G0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,$0=`uniform sampler2D shadow_pass;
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
}`;function W0(i,e,t){let n=new sr,s=new Te,r=new Te,a=new ht,o=new Tl({depthPacking:zd}),l=new Al,c={},h=t.maxTextureSize,u={[ci]:Vt,[Vt]:ci,[On]:On},d=new En({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Te},radius:{value:4}},vertexShader:G0,fragmentShader:$0}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let g=new $t;g.setAttribute("position",new on(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new he(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=iu;let f=this.type;this.render=function(A,R,I){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;let M=i.getRenderTarget(),_=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),C=i.state;C.setBlending(oi),C.buffers.color.setClear(1,1,1,1),C.buffers.depth.setTest(!0),C.setScissorTest(!1);let P=f!==kn&&this.type===kn,F=f===kn&&this.type!==kn;for(let W=0,H=A.length;W<H;W++){let Z=A[W],V=Z.shadow;if(V===void 0){console.warn("THREE.WebGLShadowMap:",Z,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);let ne=V.getFrameExtents();if(s.multiply(ne),r.copy(V.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ne.x),s.x=r.x*ne.x,V.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ne.y),s.y=r.y*ne.y,V.mapSize.y=r.y)),V.map===null||P===!0||F===!0){let Me=this.type!==kn?{minFilter:vn,magFilter:vn}:{};V.map!==null&&V.map.dispose(),V.map=new Gn(s.x,s.y,Me),V.map.texture.name=Z.name+".shadowMap",V.camera.updateProjectionMatrix()}i.setRenderTarget(V.map),i.clear();let oe=V.getViewportCount();for(let Me=0;Me<oe;Me++){let Ne=V.getViewport(Me);a.set(r.x*Ne.x,r.y*Ne.y,r.x*Ne.z,r.y*Ne.w),C.viewport(a),V.updateMatrices(Z,Me),n=V.getFrustum(),x(R,I,V.camera,Z,this.type)}V.isPointLightShadow!==!0&&this.type===kn&&w(V,I),V.needsUpdate=!1}f=this.type,m.needsUpdate=!1,i.setRenderTarget(M,_,L)};function w(A,R){let I=e.update(v);d.defines.VSM_SAMPLES!==A.blurSamples&&(d.defines.VSM_SAMPLES=A.blurSamples,p.defines.VSM_SAMPLES=A.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new Gn(s.x,s.y)),d.uniforms.shadow_pass.value=A.map.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(R,null,I,d,v,null),p.uniforms.shadow_pass.value=A.mapPass.texture,p.uniforms.resolution.value=A.mapSize,p.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(R,null,I,p,v,null)}function S(A,R,I,M){let _=null,L=I.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(L!==void 0)_=L;else if(_=I.isPointLight===!0?l:o,i.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0){let C=_.uuid,P=R.uuid,F=c[C];F===void 0&&(F={},c[C]=F);let W=F[P];W===void 0&&(W=_.clone(),F[P]=W,R.addEventListener("dispose",D)),_=W}if(_.visible=R.visible,_.wireframe=R.wireframe,M===kn?_.side=R.shadowSide!==null?R.shadowSide:R.side:_.side=R.shadowSide!==null?R.shadowSide:u[R.side],_.alphaMap=R.alphaMap,_.alphaTest=R.alphaTest,_.map=R.map,_.clipShadows=R.clipShadows,_.clippingPlanes=R.clippingPlanes,_.clipIntersection=R.clipIntersection,_.displacementMap=R.displacementMap,_.displacementScale=R.displacementScale,_.displacementBias=R.displacementBias,_.wireframeLinewidth=R.wireframeLinewidth,_.linewidth=R.linewidth,I.isPointLight===!0&&_.isMeshDistanceMaterial===!0){let C=i.properties.get(_);C.light=I}return _}function x(A,R,I,M,_){if(A.visible===!1)return;if(A.layers.test(R.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&_===kn)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,A.matrixWorld);let P=e.update(A),F=A.material;if(Array.isArray(F)){let W=P.groups;for(let H=0,Z=W.length;H<Z;H++){let V=W[H],ne=F[V.materialIndex];if(ne&&ne.visible){let oe=S(A,ne,M,_);A.onBeforeShadow(i,A,R,I,P,oe,V),i.renderBufferDirect(I,null,P,oe,A,V),A.onAfterShadow(i,A,R,I,P,oe,V)}}}else if(F.visible){let W=S(A,F,M,_);A.onBeforeShadow(i,A,R,I,P,W,null),i.renderBufferDirect(I,null,P,W,A,null),A.onAfterShadow(i,A,R,I,P,W,null)}}let C=A.children;for(let P=0,F=C.length;P<F;P++)x(C[P],R,I,M,_)}function D(A){A.target.removeEventListener("dispose",D);for(let I in c){let M=c[I],_=A.target.uuid;_ in M&&(M[_].dispose(),delete M[_])}}}var q0={[Io]:Do,[zo]:No,[Uo]:Oo,[us]:ko,[Do]:Io,[No]:zo,[Oo]:Uo,[ko]:us};function X0(i,e){function t(){let z=!1,re=new ht,q=null,j=new ht(0,0,0,0);return{setMask:function(ue){q!==ue&&!z&&(i.colorMask(ue,ue,ue,ue),q=ue)},setLocked:function(ue){z=ue},setClear:function(ue,le,Fe,Tt,Ft){Ft===!0&&(ue*=Tt,le*=Tt,Fe*=Tt),re.set(ue,le,Fe,Tt),j.equals(re)===!1&&(i.clearColor(ue,le,Fe,Tt),j.copy(re))},reset:function(){z=!1,q=null,j.set(-1,0,0,0)}}}function n(){let z=!1,re=!1,q=null,j=null,ue=null;return{setReversed:function(le){if(re!==le){let Fe=e.get("EXT_clip_control");re?Fe.clipControlEXT(Fe.LOWER_LEFT_EXT,Fe.ZERO_TO_ONE_EXT):Fe.clipControlEXT(Fe.LOWER_LEFT_EXT,Fe.NEGATIVE_ONE_TO_ONE_EXT);let Tt=ue;ue=null,this.setClear(Tt)}re=le},getReversed:function(){return re},setTest:function(le){le?ie(i.DEPTH_TEST):Re(i.DEPTH_TEST)},setMask:function(le){q!==le&&!z&&(i.depthMask(le),q=le)},setFunc:function(le){if(re&&(le=q0[le]),j!==le){switch(le){case Io:i.depthFunc(i.NEVER);break;case Do:i.depthFunc(i.ALWAYS);break;case zo:i.depthFunc(i.LESS);break;case us:i.depthFunc(i.LEQUAL);break;case Uo:i.depthFunc(i.EQUAL);break;case ko:i.depthFunc(i.GEQUAL);break;case No:i.depthFunc(i.GREATER);break;case Oo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}j=le}},setLocked:function(le){z=le},setClear:function(le){ue!==le&&(re&&(le=1-le),i.clearDepth(le),ue=le)},reset:function(){z=!1,q=null,j=null,ue=null,re=!1}}}function s(){let z=!1,re=null,q=null,j=null,ue=null,le=null,Fe=null,Tt=null,Ft=null;return{setTest:function(lt){z||(lt?ie(i.STENCIL_TEST):Re(i.STENCIL_TEST))},setMask:function(lt){re!==lt&&!z&&(i.stencilMask(lt),re=lt)},setFunc:function(lt,un,Cn){(q!==lt||j!==un||ue!==Cn)&&(i.stencilFunc(lt,un,Cn),q=lt,j=un,ue=Cn)},setOp:function(lt,un,Cn){(le!==lt||Fe!==un||Tt!==Cn)&&(i.stencilOp(lt,un,Cn),le=lt,Fe=un,Tt=Cn)},setLocked:function(lt){z=lt},setClear:function(lt){Ft!==lt&&(i.clearStencil(lt),Ft=lt)},reset:function(){z=!1,re=null,q=null,j=null,ue=null,le=null,Fe=null,Tt=null,Ft=null}}}let r=new t,a=new n,o=new s,l=new WeakMap,c=new WeakMap,h={},u={},d=new WeakMap,p=[],g=null,v=!1,m=null,f=null,w=null,S=null,x=null,D=null,A=null,R=new Ve(0,0,0),I=0,M=!1,_=null,L=null,C=null,P=null,F=null,W=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,Z=0,V=i.getParameter(i.VERSION);V.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(V)[1]),H=Z>=1):V.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),H=Z>=2);let ne=null,oe={},Me=i.getParameter(i.SCISSOR_BOX),Ne=i.getParameter(i.VIEWPORT),st=new ht().fromArray(Me),X=new ht().fromArray(Ne);function Q(z,re,q,j){let ue=new Uint8Array(4),le=i.createTexture();i.bindTexture(z,le),i.texParameteri(z,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(z,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Fe=0;Fe<q;Fe++)z===i.TEXTURE_3D||z===i.TEXTURE_2D_ARRAY?i.texImage3D(re,0,i.RGBA,1,1,j,0,i.RGBA,i.UNSIGNED_BYTE,ue):i.texImage2D(re+Fe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ue);return le}let ve={};ve[i.TEXTURE_2D]=Q(i.TEXTURE_2D,i.TEXTURE_2D,1),ve[i.TEXTURE_CUBE_MAP]=Q(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ve[i.TEXTURE_2D_ARRAY]=Q(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ve[i.TEXTURE_3D]=Q(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ie(i.DEPTH_TEST),a.setFunc(us),Ye(!1),Ge(Xc),ie(i.CULL_FACE),U(oi);function ie(z){h[z]!==!0&&(i.enable(z),h[z]=!0)}function Re(z){h[z]!==!1&&(i.disable(z),h[z]=!1)}function Ie(z,re){return u[z]!==re?(i.bindFramebuffer(z,re),u[z]=re,z===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=re),z===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=re),!0):!1}function Oe(z,re){let q=p,j=!1;if(z){q=d.get(re),q===void 0&&(q=[],d.set(re,q));let ue=z.textures;if(q.length!==ue.length||q[0]!==i.COLOR_ATTACHMENT0){for(let le=0,Fe=ue.length;le<Fe;le++)q[le]=i.COLOR_ATTACHMENT0+le;q.length=ue.length,j=!0}}else q[0]!==i.BACK&&(q[0]=i.BACK,j=!0);j&&i.drawBuffers(q)}function ft(z){return g!==z?(i.useProgram(z),g=z,!0):!1}let je={[Ci]:i.FUNC_ADD,[od]:i.FUNC_SUBTRACT,[ld]:i.FUNC_REVERSE_SUBTRACT};je[cd]=i.MIN,je[hd]=i.MAX;let xe={[ud]:i.ZERO,[dd]:i.ONE,[fd]:i.SRC_COLOR,[Lo]:i.SRC_ALPHA,[yd]:i.SRC_ALPHA_SATURATE,[vd]:i.DST_COLOR,[md]:i.DST_ALPHA,[pd]:i.ONE_MINUS_SRC_COLOR,[Po]:i.ONE_MINUS_SRC_ALPHA,[xd]:i.ONE_MINUS_DST_COLOR,[gd]:i.ONE_MINUS_DST_ALPHA,[_d]:i.CONSTANT_COLOR,[bd]:i.ONE_MINUS_CONSTANT_COLOR,[Md]:i.CONSTANT_ALPHA,[Sd]:i.ONE_MINUS_CONSTANT_ALPHA};function U(z,re,q,j,ue,le,Fe,Tt,Ft,lt){if(z===oi){v===!0&&(Re(i.BLEND),v=!1);return}if(v===!1&&(ie(i.BLEND),v=!0),z!==ad){if(z!==m||lt!==M){if((f!==Ci||x!==Ci)&&(i.blendEquation(i.FUNC_ADD),f=Ci,x=Ci),lt)switch(z){case os:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Yc:i.blendFunc(i.ONE,i.ONE);break;case Zc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Jc:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}else switch(z){case os:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Yc:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Zc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Jc:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}w=null,S=null,D=null,A=null,R.set(0,0,0),I=0,m=z,M=lt}return}ue=ue||re,le=le||q,Fe=Fe||j,(re!==f||ue!==x)&&(i.blendEquationSeparate(je[re],je[ue]),f=re,x=ue),(q!==w||j!==S||le!==D||Fe!==A)&&(i.blendFuncSeparate(xe[q],xe[j],xe[le],xe[Fe]),w=q,S=j,D=le,A=Fe),(Tt.equals(R)===!1||Ft!==I)&&(i.blendColor(Tt.r,Tt.g,Tt.b,Ft),R.copy(Tt),I=Ft),m=z,M=!1}function Zt(z,re){z.side===On?Re(i.CULL_FACE):ie(i.CULL_FACE);let q=z.side===Vt;re&&(q=!q),Ye(q),z.blending===os&&z.transparent===!1?U(oi):U(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),a.setFunc(z.depthFunc),a.setTest(z.depthTest),a.setMask(z.depthWrite),r.setMask(z.colorWrite);let j=z.stencilWrite;o.setTest(j),j&&(o.setMask(z.stencilWriteMask),o.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),o.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),vt(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?ie(i.SAMPLE_ALPHA_TO_COVERAGE):Re(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ye(z){_!==z&&(z?i.frontFace(i.CW):i.frontFace(i.CCW),_=z)}function Ge(z){z!==sd?(ie(i.CULL_FACE),z!==L&&(z===Xc?i.cullFace(i.BACK):z===rd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Re(i.CULL_FACE),L=z}function Le(z){z!==C&&(H&&i.lineWidth(z),C=z)}function vt(z,re,q){z?(ie(i.POLYGON_OFFSET_FILL),(P!==re||F!==q)&&(i.polygonOffset(re,q),P=re,F=q)):Re(i.POLYGON_OFFSET_FILL)}function Ce(z){z?ie(i.SCISSOR_TEST):Re(i.SCISSOR_TEST)}function E(z){z===void 0&&(z=i.TEXTURE0+W-1),ne!==z&&(i.activeTexture(z),ne=z)}function y(z,re,q){q===void 0&&(ne===null?q=i.TEXTURE0+W-1:q=ne);let j=oe[q];j===void 0&&(j={type:void 0,texture:void 0},oe[q]=j),(j.type!==z||j.texture!==re)&&(ne!==q&&(i.activeTexture(q),ne=q),i.bindTexture(z,re||ve[z]),j.type=z,j.texture=re)}function B(){let z=oe[ne];z!==void 0&&z.type!==void 0&&(i.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function J(){try{i.compressedTexImage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function K(){try{i.compressedTexImage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Y(){try{i.texSubImage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Se(){try{i.texSubImage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ae(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function fe(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function tt(){try{i.texStorage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ee(){try{i.texStorage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function pe(){try{i.texImage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Pe(){try{i.texImage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ze(z){st.equals(z)===!1&&(i.scissor(z.x,z.y,z.z,z.w),st.copy(z))}function me(z){X.equals(z)===!1&&(i.viewport(z.x,z.y,z.z,z.w),X.copy(z))}function Qe(z,re){let q=c.get(re);q===void 0&&(q=new WeakMap,c.set(re,q));let j=q.get(z);j===void 0&&(j=i.getUniformBlockIndex(re,z.name),q.set(z,j))}function $e(z,re){let j=c.get(re).get(z);l.get(re)!==j&&(i.uniformBlockBinding(re,j,z.__bindingPointIndex),l.set(re,j))}function pt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},ne=null,oe={},u={},d=new WeakMap,p=[],g=null,v=!1,m=null,f=null,w=null,S=null,x=null,D=null,A=null,R=new Ve(0,0,0),I=0,M=!1,_=null,L=null,C=null,P=null,F=null,st.set(0,0,i.canvas.width,i.canvas.height),X.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ie,disable:Re,bindFramebuffer:Ie,drawBuffers:Oe,useProgram:ft,setBlending:U,setMaterial:Zt,setFlipSided:Ye,setCullFace:Ge,setLineWidth:Le,setPolygonOffset:vt,setScissorTest:Ce,activeTexture:E,bindTexture:y,unbindTexture:B,compressedTexImage2D:J,compressedTexImage3D:K,texImage2D:pe,texImage3D:Pe,updateUBOMapping:Qe,uniformBlockBinding:$e,texStorage2D:tt,texStorage3D:ee,texSubImage2D:Y,texSubImage3D:Se,compressedTexSubImage2D:ae,compressedTexSubImage3D:fe,scissor:ze,viewport:me,reset:pt}}function Xh(i,e,t,n){let s=Y0(n);switch(t){case cu:return i*e;case uu:return i*e;case du:return i*e*2;case fu:return i*e/s.components*s.byteLength;case ic:return i*e/s.components*s.byteLength;case pu:return i*e*2/s.components*s.byteLength;case sc:return i*e*2/s.components*s.byteLength;case hu:return i*e*3/s.components*s.byteLength;case gn:return i*e*4/s.components*s.byteLength;case rc:return i*e*4/s.components*s.byteLength;case $r:case Wr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case qr:case Xr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Go:case Wo:return Math.max(i,16)*Math.max(e,8)/4;case Vo:case $o:return Math.max(i,8)*Math.max(e,8)/2;case qo:case Xo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Yo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Zo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Jo:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case jo:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Ko:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Qo:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case el:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case tl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case nl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case il:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case sl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case rl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case al:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case ol:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case ll:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Yr:case cl:case hl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case mu:case ul:return Math.ceil(i/4)*Math.ceil(e/4)*8;case dl:case fl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Y0(i){switch(i){case Vn:case au:return{byteLength:1,components:1};case er:case ou:case lr:return{byteLength:2,components:1};case tc:case nc:return{byteLength:2,components:4};case zi:case ec:case Fn:return{byteLength:4,components:1};case lu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function Z0(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Te,h=new WeakMap,u,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(E,y){return p?new OffscreenCanvas(E,y):jr("canvas")}function v(E,y,B){let J=1,K=Ce(E);if((K.width>B||K.height>B)&&(J=B/Math.max(K.width,K.height)),J<1)if(typeof HTMLImageElement!="undefined"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&E instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&E instanceof ImageBitmap||typeof VideoFrame!="undefined"&&E instanceof VideoFrame){let Y=Math.floor(J*K.width),Se=Math.floor(J*K.height);u===void 0&&(u=g(Y,Se));let ae=y?g(Y,Se):u;return ae.width=Y,ae.height=Se,ae.getContext("2d").drawImage(E,0,0,Y,Se),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+K.width+"x"+K.height+") to ("+Y+"x"+Se+")."),ae}else return"data"in E&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+K.width+"x"+K.height+")."),E;return E}function m(E){return E.generateMipmaps}function f(E){i.generateMipmap(E)}function w(E){return E.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?i.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(E,y,B,J,K=!1){if(E!==null){if(i[E]!==void 0)return i[E];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let Y=y;if(y===i.RED&&(B===i.FLOAT&&(Y=i.R32F),B===i.HALF_FLOAT&&(Y=i.R16F),B===i.UNSIGNED_BYTE&&(Y=i.R8)),y===i.RED_INTEGER&&(B===i.UNSIGNED_BYTE&&(Y=i.R8UI),B===i.UNSIGNED_SHORT&&(Y=i.R16UI),B===i.UNSIGNED_INT&&(Y=i.R32UI),B===i.BYTE&&(Y=i.R8I),B===i.SHORT&&(Y=i.R16I),B===i.INT&&(Y=i.R32I)),y===i.RG&&(B===i.FLOAT&&(Y=i.RG32F),B===i.HALF_FLOAT&&(Y=i.RG16F),B===i.UNSIGNED_BYTE&&(Y=i.RG8)),y===i.RG_INTEGER&&(B===i.UNSIGNED_BYTE&&(Y=i.RG8UI),B===i.UNSIGNED_SHORT&&(Y=i.RG16UI),B===i.UNSIGNED_INT&&(Y=i.RG32UI),B===i.BYTE&&(Y=i.RG8I),B===i.SHORT&&(Y=i.RG16I),B===i.INT&&(Y=i.RG32I)),y===i.RGB_INTEGER&&(B===i.UNSIGNED_BYTE&&(Y=i.RGB8UI),B===i.UNSIGNED_SHORT&&(Y=i.RGB16UI),B===i.UNSIGNED_INT&&(Y=i.RGB32UI),B===i.BYTE&&(Y=i.RGB8I),B===i.SHORT&&(Y=i.RGB16I),B===i.INT&&(Y=i.RGB32I)),y===i.RGBA_INTEGER&&(B===i.UNSIGNED_BYTE&&(Y=i.RGBA8UI),B===i.UNSIGNED_SHORT&&(Y=i.RGBA16UI),B===i.UNSIGNED_INT&&(Y=i.RGBA32UI),B===i.BYTE&&(Y=i.RGBA8I),B===i.SHORT&&(Y=i.RGBA16I),B===i.INT&&(Y=i.RGBA32I)),y===i.RGB&&B===i.UNSIGNED_INT_5_9_9_9_REV&&(Y=i.RGB9_E5),y===i.RGBA){let Se=K?Ea:nt.getTransfer(J);B===i.FLOAT&&(Y=i.RGBA32F),B===i.HALF_FLOAT&&(Y=i.RGBA16F),B===i.UNSIGNED_BYTE&&(Y=Se===ct?i.SRGB8_ALPHA8:i.RGBA8),B===i.UNSIGNED_SHORT_4_4_4_4&&(Y=i.RGBA4),B===i.UNSIGNED_SHORT_5_5_5_1&&(Y=i.RGB5_A1)}return(Y===i.R16F||Y===i.R32F||Y===i.RG16F||Y===i.RG32F||Y===i.RGBA16F||Y===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Y}function x(E,y){let B;return E?y===null||y===zi||y===ps?B=i.DEPTH24_STENCIL8:y===Fn?B=i.DEPTH32F_STENCIL8:y===er&&(B=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===zi||y===ps?B=i.DEPTH_COMPONENT24:y===Fn?B=i.DEPTH_COMPONENT32F:y===er&&(B=i.DEPTH_COMPONENT16),B}function D(E,y){return m(E)===!0||E.isFramebufferTexture&&E.minFilter!==vn&&E.minFilter!==wn?Math.log2(Math.max(y.width,y.height))+1:E.mipmaps!==void 0&&E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?y.mipmaps.length:1}function A(E){let y=E.target;y.removeEventListener("dispose",A),I(y),y.isVideoTexture&&h.delete(y)}function R(E){let y=E.target;y.removeEventListener("dispose",R),_(y)}function I(E){let y=n.get(E);if(y.__webglInit===void 0)return;let B=E.source,J=d.get(B);if(J){let K=J[y.__cacheKey];K.usedTimes--,K.usedTimes===0&&M(E),Object.keys(J).length===0&&d.delete(B)}n.remove(E)}function M(E){let y=n.get(E);i.deleteTexture(y.__webglTexture);let B=E.source,J=d.get(B);delete J[y.__cacheKey],a.memory.textures--}function _(E){let y=n.get(E);if(E.depthTexture&&(E.depthTexture.dispose(),n.remove(E.depthTexture)),E.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(y.__webglFramebuffer[J]))for(let K=0;K<y.__webglFramebuffer[J].length;K++)i.deleteFramebuffer(y.__webglFramebuffer[J][K]);else i.deleteFramebuffer(y.__webglFramebuffer[J]);y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer[J])}else{if(Array.isArray(y.__webglFramebuffer))for(let J=0;J<y.__webglFramebuffer.length;J++)i.deleteFramebuffer(y.__webglFramebuffer[J]);else i.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&i.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let J=0;J<y.__webglColorRenderbuffer.length;J++)y.__webglColorRenderbuffer[J]&&i.deleteRenderbuffer(y.__webglColorRenderbuffer[J]);y.__webglDepthRenderbuffer&&i.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let B=E.textures;for(let J=0,K=B.length;J<K;J++){let Y=n.get(B[J]);Y.__webglTexture&&(i.deleteTexture(Y.__webglTexture),a.memory.textures--),n.remove(B[J])}n.remove(E)}let L=0;function C(){L=0}function P(){let E=L;return E>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+E+" texture units while this GPU supports only "+s.maxTextures),L+=1,E}function F(E){let y=[];return y.push(E.wrapS),y.push(E.wrapT),y.push(E.wrapR||0),y.push(E.magFilter),y.push(E.minFilter),y.push(E.anisotropy),y.push(E.internalFormat),y.push(E.format),y.push(E.type),y.push(E.generateMipmaps),y.push(E.premultiplyAlpha),y.push(E.flipY),y.push(E.unpackAlignment),y.push(E.colorSpace),y.join()}function W(E,y){let B=n.get(E);if(E.isVideoTexture&&Le(E),E.isRenderTargetTexture===!1&&E.version>0&&B.__version!==E.version){let J=E.image;if(J===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{X(B,E,y);return}}t.bindTexture(i.TEXTURE_2D,B.__webglTexture,i.TEXTURE0+y)}function H(E,y){let B=n.get(E);if(E.version>0&&B.__version!==E.version){X(B,E,y);return}t.bindTexture(i.TEXTURE_2D_ARRAY,B.__webglTexture,i.TEXTURE0+y)}function Z(E,y){let B=n.get(E);if(E.version>0&&B.__version!==E.version){X(B,E,y);return}t.bindTexture(i.TEXTURE_3D,B.__webglTexture,i.TEXTURE0+y)}function V(E,y){let B=n.get(E);if(E.version>0&&B.__version!==E.version){Q(B,E,y);return}t.bindTexture(i.TEXTURE_CUBE_MAP,B.__webglTexture,i.TEXTURE0+y)}let ne={[Qs]:i.REPEAT,[Ii]:i.CLAMP_TO_EDGE,[Ho]:i.MIRRORED_REPEAT},oe={[vn]:i.NEAREST,[Id]:i.NEAREST_MIPMAP_NEAREST,[yr]:i.NEAREST_MIPMAP_LINEAR,[wn]:i.LINEAR,[Za]:i.LINEAR_MIPMAP_NEAREST,[Di]:i.LINEAR_MIPMAP_LINEAR},Me={[kd]:i.NEVER,[Vd]:i.ALWAYS,[Nd]:i.LESS,[vu]:i.LEQUAL,[Od]:i.EQUAL,[Hd]:i.GEQUAL,[Fd]:i.GREATER,[Bd]:i.NOTEQUAL};function Ne(E,y){if(y.type===Fn&&e.has("OES_texture_float_linear")===!1&&(y.magFilter===wn||y.magFilter===Za||y.magFilter===yr||y.magFilter===Di||y.minFilter===wn||y.minFilter===Za||y.minFilter===yr||y.minFilter===Di)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(E,i.TEXTURE_WRAP_S,ne[y.wrapS]),i.texParameteri(E,i.TEXTURE_WRAP_T,ne[y.wrapT]),(E===i.TEXTURE_3D||E===i.TEXTURE_2D_ARRAY)&&i.texParameteri(E,i.TEXTURE_WRAP_R,ne[y.wrapR]),i.texParameteri(E,i.TEXTURE_MAG_FILTER,oe[y.magFilter]),i.texParameteri(E,i.TEXTURE_MIN_FILTER,oe[y.minFilter]),y.compareFunction&&(i.texParameteri(E,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(E,i.TEXTURE_COMPARE_FUNC,Me[y.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===vn||y.minFilter!==yr&&y.minFilter!==Di||y.type===Fn&&e.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||n.get(y).__currentAnisotropy){let B=e.get("EXT_texture_filter_anisotropic");i.texParameterf(E,B.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy}}}function st(E,y){let B=!1;E.__webglInit===void 0&&(E.__webglInit=!0,y.addEventListener("dispose",A));let J=y.source,K=d.get(J);K===void 0&&(K={},d.set(J,K));let Y=F(y);if(Y!==E.__cacheKey){K[Y]===void 0&&(K[Y]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,B=!0),K[Y].usedTimes++;let Se=K[E.__cacheKey];Se!==void 0&&(K[E.__cacheKey].usedTimes--,Se.usedTimes===0&&M(y)),E.__cacheKey=Y,E.__webglTexture=K[Y].texture}return B}function X(E,y,B){let J=i.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(J=i.TEXTURE_2D_ARRAY),y.isData3DTexture&&(J=i.TEXTURE_3D);let K=st(E,y),Y=y.source;t.bindTexture(J,E.__webglTexture,i.TEXTURE0+B);let Se=n.get(Y);if(Y.version!==Se.__version||K===!0){t.activeTexture(i.TEXTURE0+B);let ae=nt.getPrimaries(nt.workingColorSpace),fe=y.colorSpace===ai?null:nt.getPrimaries(y.colorSpace),tt=y.colorSpace===ai||ae===fe?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,tt);let ee=v(y.image,!1,s.maxTextureSize);ee=vt(y,ee);let pe=r.convert(y.format,y.colorSpace),Pe=r.convert(y.type),ze=S(y.internalFormat,pe,Pe,y.colorSpace,y.isVideoTexture);Ne(J,y);let me,Qe=y.mipmaps,$e=y.isVideoTexture!==!0,pt=Se.__version===void 0||K===!0,z=Y.dataReady,re=D(y,ee);if(y.isDepthTexture)ze=x(y.format===ms,y.type),pt&&($e?t.texStorage2D(i.TEXTURE_2D,1,ze,ee.width,ee.height):t.texImage2D(i.TEXTURE_2D,0,ze,ee.width,ee.height,0,pe,Pe,null));else if(y.isDataTexture)if(Qe.length>0){$e&&pt&&t.texStorage2D(i.TEXTURE_2D,re,ze,Qe[0].width,Qe[0].height);for(let q=0,j=Qe.length;q<j;q++)me=Qe[q],$e?z&&t.texSubImage2D(i.TEXTURE_2D,q,0,0,me.width,me.height,pe,Pe,me.data):t.texImage2D(i.TEXTURE_2D,q,ze,me.width,me.height,0,pe,Pe,me.data);y.generateMipmaps=!1}else $e?(pt&&t.texStorage2D(i.TEXTURE_2D,re,ze,ee.width,ee.height),z&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ee.width,ee.height,pe,Pe,ee.data)):t.texImage2D(i.TEXTURE_2D,0,ze,ee.width,ee.height,0,pe,Pe,ee.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){$e&&pt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,re,ze,Qe[0].width,Qe[0].height,ee.depth);for(let q=0,j=Qe.length;q<j;q++)if(me=Qe[q],y.format!==gn)if(pe!==null)if($e){if(z)if(y.layerUpdates.size>0){let ue=Xh(me.width,me.height,y.format,y.type);for(let le of y.layerUpdates){let Fe=me.data.subarray(le*ue/me.data.BYTES_PER_ELEMENT,(le+1)*ue/me.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,q,0,0,le,me.width,me.height,1,pe,Fe)}y.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,q,0,0,0,me.width,me.height,ee.depth,pe,me.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,q,ze,me.width,me.height,ee.depth,0,me.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else $e?z&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,q,0,0,0,me.width,me.height,ee.depth,pe,Pe,me.data):t.texImage3D(i.TEXTURE_2D_ARRAY,q,ze,me.width,me.height,ee.depth,0,pe,Pe,me.data)}else{$e&&pt&&t.texStorage2D(i.TEXTURE_2D,re,ze,Qe[0].width,Qe[0].height);for(let q=0,j=Qe.length;q<j;q++)me=Qe[q],y.format!==gn?pe!==null?$e?z&&t.compressedTexSubImage2D(i.TEXTURE_2D,q,0,0,me.width,me.height,pe,me.data):t.compressedTexImage2D(i.TEXTURE_2D,q,ze,me.width,me.height,0,me.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):$e?z&&t.texSubImage2D(i.TEXTURE_2D,q,0,0,me.width,me.height,pe,Pe,me.data):t.texImage2D(i.TEXTURE_2D,q,ze,me.width,me.height,0,pe,Pe,me.data)}else if(y.isDataArrayTexture)if($e){if(pt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,re,ze,ee.width,ee.height,ee.depth),z)if(y.layerUpdates.size>0){let q=Xh(ee.width,ee.height,y.format,y.type);for(let j of y.layerUpdates){let ue=ee.data.subarray(j*q/ee.data.BYTES_PER_ELEMENT,(j+1)*q/ee.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,j,ee.width,ee.height,1,pe,Pe,ue)}y.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ee.width,ee.height,ee.depth,pe,Pe,ee.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,ze,ee.width,ee.height,ee.depth,0,pe,Pe,ee.data);else if(y.isData3DTexture)$e?(pt&&t.texStorage3D(i.TEXTURE_3D,re,ze,ee.width,ee.height,ee.depth),z&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ee.width,ee.height,ee.depth,pe,Pe,ee.data)):t.texImage3D(i.TEXTURE_3D,0,ze,ee.width,ee.height,ee.depth,0,pe,Pe,ee.data);else if(y.isFramebufferTexture){if(pt)if($e)t.texStorage2D(i.TEXTURE_2D,re,ze,ee.width,ee.height);else{let q=ee.width,j=ee.height;for(let ue=0;ue<re;ue++)t.texImage2D(i.TEXTURE_2D,ue,ze,q,j,0,pe,Pe,null),q>>=1,j>>=1}}else if(Qe.length>0){if($e&&pt){let q=Ce(Qe[0]);t.texStorage2D(i.TEXTURE_2D,re,ze,q.width,q.height)}for(let q=0,j=Qe.length;q<j;q++)me=Qe[q],$e?z&&t.texSubImage2D(i.TEXTURE_2D,q,0,0,pe,Pe,me):t.texImage2D(i.TEXTURE_2D,q,ze,pe,Pe,me);y.generateMipmaps=!1}else if($e){if(pt){let q=Ce(ee);t.texStorage2D(i.TEXTURE_2D,re,ze,q.width,q.height)}z&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,pe,Pe,ee)}else t.texImage2D(i.TEXTURE_2D,0,ze,pe,Pe,ee);m(y)&&f(J),Se.__version=Y.version,y.onUpdate&&y.onUpdate(y)}E.__version=y.version}function Q(E,y,B){if(y.image.length!==6)return;let J=st(E,y),K=y.source;t.bindTexture(i.TEXTURE_CUBE_MAP,E.__webglTexture,i.TEXTURE0+B);let Y=n.get(K);if(K.version!==Y.__version||J===!0){t.activeTexture(i.TEXTURE0+B);let Se=nt.getPrimaries(nt.workingColorSpace),ae=y.colorSpace===ai?null:nt.getPrimaries(y.colorSpace),fe=y.colorSpace===ai||Se===ae?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,fe);let tt=y.isCompressedTexture||y.image[0].isCompressedTexture,ee=y.image[0]&&y.image[0].isDataTexture,pe=[];for(let j=0;j<6;j++)!tt&&!ee?pe[j]=v(y.image[j],!0,s.maxCubemapSize):pe[j]=ee?y.image[j].image:y.image[j],pe[j]=vt(y,pe[j]);let Pe=pe[0],ze=r.convert(y.format,y.colorSpace),me=r.convert(y.type),Qe=S(y.internalFormat,ze,me,y.colorSpace),$e=y.isVideoTexture!==!0,pt=Y.__version===void 0||J===!0,z=K.dataReady,re=D(y,Pe);Ne(i.TEXTURE_CUBE_MAP,y);let q;if(tt){$e&&pt&&t.texStorage2D(i.TEXTURE_CUBE_MAP,re,Qe,Pe.width,Pe.height);for(let j=0;j<6;j++){q=pe[j].mipmaps;for(let ue=0;ue<q.length;ue++){let le=q[ue];y.format!==gn?ze!==null?$e?z&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,ue,0,0,le.width,le.height,ze,le.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,ue,Qe,le.width,le.height,0,le.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):$e?z&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,ue,0,0,le.width,le.height,ze,me,le.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,ue,Qe,le.width,le.height,0,ze,me,le.data)}}}else{if(q=y.mipmaps,$e&&pt){q.length>0&&re++;let j=Ce(pe[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,re,Qe,j.width,j.height)}for(let j=0;j<6;j++)if(ee){$e?z&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,pe[j].width,pe[j].height,ze,me,pe[j].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,Qe,pe[j].width,pe[j].height,0,ze,me,pe[j].data);for(let ue=0;ue<q.length;ue++){let Fe=q[ue].image[j].image;$e?z&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,ue+1,0,0,Fe.width,Fe.height,ze,me,Fe.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,ue+1,Qe,Fe.width,Fe.height,0,ze,me,Fe.data)}}else{$e?z&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,ze,me,pe[j]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,Qe,ze,me,pe[j]);for(let ue=0;ue<q.length;ue++){let le=q[ue];$e?z&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,ue+1,0,0,ze,me,le.image[j]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,ue+1,Qe,ze,me,le.image[j])}}}m(y)&&f(i.TEXTURE_CUBE_MAP),Y.__version=K.version,y.onUpdate&&y.onUpdate(y)}E.__version=y.version}function ve(E,y,B,J,K,Y){let Se=r.convert(B.format,B.colorSpace),ae=r.convert(B.type),fe=S(B.internalFormat,Se,ae,B.colorSpace),tt=n.get(y),ee=n.get(B);if(ee.__renderTarget=y,!tt.__hasExternalTextures){let pe=Math.max(1,y.width>>Y),Pe=Math.max(1,y.height>>Y);K===i.TEXTURE_3D||K===i.TEXTURE_2D_ARRAY?t.texImage3D(K,Y,fe,pe,Pe,y.depth,0,Se,ae,null):t.texImage2D(K,Y,fe,pe,Pe,0,Se,ae,null)}t.bindFramebuffer(i.FRAMEBUFFER,E),Ge(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,J,K,ee.__webglTexture,0,Ye(y)):(K===i.TEXTURE_2D||K>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&K<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,J,K,ee.__webglTexture,Y),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ie(E,y,B){if(i.bindRenderbuffer(i.RENDERBUFFER,E),y.depthBuffer){let J=y.depthTexture,K=J&&J.isDepthTexture?J.type:null,Y=x(y.stencilBuffer,K),Se=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ae=Ye(y);Ge(y)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ae,Y,y.width,y.height):B?i.renderbufferStorageMultisample(i.RENDERBUFFER,ae,Y,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,Y,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Se,i.RENDERBUFFER,E)}else{let J=y.textures;for(let K=0;K<J.length;K++){let Y=J[K],Se=r.convert(Y.format,Y.colorSpace),ae=r.convert(Y.type),fe=S(Y.internalFormat,Se,ae,Y.colorSpace),tt=Ye(y);B&&Ge(y)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,tt,fe,y.width,y.height):Ge(y)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,tt,fe,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,fe,y.width,y.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Re(E,y){if(y&&y.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,E),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let J=n.get(y.depthTexture);J.__renderTarget=y,(!J.__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)&&(y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0),W(y.depthTexture,0);let K=J.__webglTexture,Y=Ye(y);if(y.depthTexture.format===ls)Ge(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,K,0,Y):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,K,0);else if(y.depthTexture.format===ms)Ge(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,K,0,Y):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,K,0);else throw new Error("Unknown depthTexture format")}function Ie(E){let y=n.get(E),B=E.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==E.depthTexture){let J=E.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),J){let K=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,J.removeEventListener("dispose",K)};J.addEventListener("dispose",K),y.__depthDisposeCallback=K}y.__boundDepthTexture=J}if(E.depthTexture&&!y.__autoAllocateDepthBuffer){if(B)throw new Error("target.depthTexture not supported in Cube render targets");Re(y.__webglFramebuffer,E)}else if(B){y.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[J]),y.__webglDepthbuffer[J]===void 0)y.__webglDepthbuffer[J]=i.createRenderbuffer(),ie(y.__webglDepthbuffer[J],E,!1);else{let K=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Y=y.__webglDepthbuffer[J];i.bindRenderbuffer(i.RENDERBUFFER,Y),i.framebufferRenderbuffer(i.FRAMEBUFFER,K,i.RENDERBUFFER,Y)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=i.createRenderbuffer(),ie(y.__webglDepthbuffer,E,!1);else{let J=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,K=y.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,K),i.framebufferRenderbuffer(i.FRAMEBUFFER,J,i.RENDERBUFFER,K)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Oe(E,y,B){let J=n.get(E);y!==void 0&&ve(J.__webglFramebuffer,E,E.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),B!==void 0&&Ie(E)}function ft(E){let y=E.texture,B=n.get(E),J=n.get(y);E.addEventListener("dispose",R);let K=E.textures,Y=E.isWebGLCubeRenderTarget===!0,Se=K.length>1;if(Se||(J.__webglTexture===void 0&&(J.__webglTexture=i.createTexture()),J.__version=y.version,a.memory.textures++),Y){B.__webglFramebuffer=[];for(let ae=0;ae<6;ae++)if(y.mipmaps&&y.mipmaps.length>0){B.__webglFramebuffer[ae]=[];for(let fe=0;fe<y.mipmaps.length;fe++)B.__webglFramebuffer[ae][fe]=i.createFramebuffer()}else B.__webglFramebuffer[ae]=i.createFramebuffer()}else{if(y.mipmaps&&y.mipmaps.length>0){B.__webglFramebuffer=[];for(let ae=0;ae<y.mipmaps.length;ae++)B.__webglFramebuffer[ae]=i.createFramebuffer()}else B.__webglFramebuffer=i.createFramebuffer();if(Se)for(let ae=0,fe=K.length;ae<fe;ae++){let tt=n.get(K[ae]);tt.__webglTexture===void 0&&(tt.__webglTexture=i.createTexture(),a.memory.textures++)}if(E.samples>0&&Ge(E)===!1){B.__webglMultisampledFramebuffer=i.createFramebuffer(),B.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let ae=0;ae<K.length;ae++){let fe=K[ae];B.__webglColorRenderbuffer[ae]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,B.__webglColorRenderbuffer[ae]);let tt=r.convert(fe.format,fe.colorSpace),ee=r.convert(fe.type),pe=S(fe.internalFormat,tt,ee,fe.colorSpace,E.isXRRenderTarget===!0),Pe=Ye(E);i.renderbufferStorageMultisample(i.RENDERBUFFER,Pe,pe,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ae,i.RENDERBUFFER,B.__webglColorRenderbuffer[ae])}i.bindRenderbuffer(i.RENDERBUFFER,null),E.depthBuffer&&(B.__webglDepthRenderbuffer=i.createRenderbuffer(),ie(B.__webglDepthRenderbuffer,E,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Y){t.bindTexture(i.TEXTURE_CUBE_MAP,J.__webglTexture),Ne(i.TEXTURE_CUBE_MAP,y);for(let ae=0;ae<6;ae++)if(y.mipmaps&&y.mipmaps.length>0)for(let fe=0;fe<y.mipmaps.length;fe++)ve(B.__webglFramebuffer[ae][fe],E,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,fe);else ve(B.__webglFramebuffer[ae],E,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0);m(y)&&f(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Se){for(let ae=0,fe=K.length;ae<fe;ae++){let tt=K[ae],ee=n.get(tt);t.bindTexture(i.TEXTURE_2D,ee.__webglTexture),Ne(i.TEXTURE_2D,tt),ve(B.__webglFramebuffer,E,tt,i.COLOR_ATTACHMENT0+ae,i.TEXTURE_2D,0),m(tt)&&f(i.TEXTURE_2D)}t.unbindTexture()}else{let ae=i.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(ae=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ae,J.__webglTexture),Ne(ae,y),y.mipmaps&&y.mipmaps.length>0)for(let fe=0;fe<y.mipmaps.length;fe++)ve(B.__webglFramebuffer[fe],E,y,i.COLOR_ATTACHMENT0,ae,fe);else ve(B.__webglFramebuffer,E,y,i.COLOR_ATTACHMENT0,ae,0);m(y)&&f(ae),t.unbindTexture()}E.depthBuffer&&Ie(E)}function je(E){let y=E.textures;for(let B=0,J=y.length;B<J;B++){let K=y[B];if(m(K)){let Y=w(E),Se=n.get(K).__webglTexture;t.bindTexture(Y,Se),f(Y),t.unbindTexture()}}}let xe=[],U=[];function Zt(E){if(E.samples>0){if(Ge(E)===!1){let y=E.textures,B=E.width,J=E.height,K=i.COLOR_BUFFER_BIT,Y=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Se=n.get(E),ae=y.length>1;if(ae)for(let fe=0;fe<y.length;fe++)t.bindFramebuffer(i.FRAMEBUFFER,Se.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+fe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Se.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+fe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Se.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Se.__webglFramebuffer);for(let fe=0;fe<y.length;fe++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(K|=i.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(K|=i.STENCIL_BUFFER_BIT)),ae){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Se.__webglColorRenderbuffer[fe]);let tt=n.get(y[fe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,tt,0)}i.blitFramebuffer(0,0,B,J,0,0,B,J,K,i.NEAREST),l===!0&&(xe.length=0,U.length=0,xe.push(i.COLOR_ATTACHMENT0+fe),E.depthBuffer&&E.resolveDepthBuffer===!1&&(xe.push(Y),U.push(Y),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,U)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,xe))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ae)for(let fe=0;fe<y.length;fe++){t.bindFramebuffer(i.FRAMEBUFFER,Se.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+fe,i.RENDERBUFFER,Se.__webglColorRenderbuffer[fe]);let tt=n.get(y[fe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Se.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+fe,i.TEXTURE_2D,tt,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Se.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.resolveDepthBuffer===!1&&l){let y=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[y])}}}function Ye(E){return Math.min(s.maxSamples,E.samples)}function Ge(E){let y=n.get(E);return E.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function Le(E){let y=a.render.frame;h.get(E)!==y&&(h.set(E,y),E.update())}function vt(E,y){let B=E.colorSpace,J=E.format,K=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||B!==Ss&&B!==ai&&(nt.getTransfer(B)===ct?(J!==gn||K!==Vn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",B)),y}function Ce(E){return typeof HTMLImageElement!="undefined"&&E instanceof HTMLImageElement?(c.width=E.naturalWidth||E.width,c.height=E.naturalHeight||E.height):typeof VideoFrame!="undefined"&&E instanceof VideoFrame?(c.width=E.displayWidth,c.height=E.displayHeight):(c.width=E.width,c.height=E.height),c}this.allocateTextureUnit=P,this.resetTextureUnits=C,this.setTexture2D=W,this.setTexture2DArray=H,this.setTexture3D=Z,this.setTextureCube=V,this.rebindTextures=Oe,this.setupRenderTarget=ft,this.updateRenderTargetMipmap=je,this.updateMultisampleRenderTarget=Zt,this.setupDepthRenderbuffer=Ie,this.setupFrameBufferTexture=ve,this.useMultisampledRTT=Ge}function J0(i,e){function t(n,s=ai){let r,a=nt.getTransfer(s);if(n===Vn)return i.UNSIGNED_BYTE;if(n===tc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===nc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===lu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===au)return i.BYTE;if(n===ou)return i.SHORT;if(n===er)return i.UNSIGNED_SHORT;if(n===ec)return i.INT;if(n===zi)return i.UNSIGNED_INT;if(n===Fn)return i.FLOAT;if(n===lr)return i.HALF_FLOAT;if(n===cu)return i.ALPHA;if(n===hu)return i.RGB;if(n===gn)return i.RGBA;if(n===uu)return i.LUMINANCE;if(n===du)return i.LUMINANCE_ALPHA;if(n===ls)return i.DEPTH_COMPONENT;if(n===ms)return i.DEPTH_STENCIL;if(n===fu)return i.RED;if(n===ic)return i.RED_INTEGER;if(n===pu)return i.RG;if(n===sc)return i.RG_INTEGER;if(n===rc)return i.RGBA_INTEGER;if(n===$r||n===Wr||n===qr||n===Xr)if(a===ct)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===$r)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Wr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===qr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Xr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===$r)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Wr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===qr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Xr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Vo||n===Go||n===$o||n===Wo)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Vo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Go)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===$o)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Wo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===qo||n===Xo||n===Yo)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===qo||n===Xo)return a===ct?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Yo)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Zo||n===Jo||n===jo||n===Ko||n===Qo||n===el||n===tl||n===nl||n===il||n===sl||n===rl||n===al||n===ol||n===ll)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Zo)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Jo)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===jo)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ko)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Qo)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===el)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===tl)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===nl)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===il)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===sl)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===rl)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===al)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ol)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ll)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Yr||n===cl||n===hl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Yr)return a===ct?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===cl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===hl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===mu||n===ul||n===dl||n===fl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Yr)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ul)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===dl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===fl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ps?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Rl=class extends Ut{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},Et=class extends Gt{constructor(){super(),this.isGroup=!0,this.type="Group"}},j0={type:"move"},Js=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Et,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Et,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new T,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new T),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Et,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new T,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new T),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let v of e.hand.values()){let m=t.getJointPose(v,n),f=this._getHandJoint(c,v);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),p=.02,g=.005;c.inputState.pinching&&d>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(j0)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Et;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},K0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Q0=`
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

}`,Cl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let s=new tn,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new En({vertexShader:K0,fragmentShader:Q0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new he(new Rt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ll=class extends hi{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,p=null,g=null,v=new Cl,m=t.getContextAttributes(),f=null,w=null,S=[],x=[],D=new Te,A=null,R=new Ut;R.viewport=new ht;let I=new Ut;I.viewport=new ht;let M=[R,I],_=new Rl,L=null,C=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let Q=S[X];return Q===void 0&&(Q=new Js,S[X]=Q),Q.getTargetRaySpace()},this.getControllerGrip=function(X){let Q=S[X];return Q===void 0&&(Q=new Js,S[X]=Q),Q.getGripSpace()},this.getHand=function(X){let Q=S[X];return Q===void 0&&(Q=new Js,S[X]=Q),Q.getHandSpace()};function P(X){let Q=x.indexOf(X.inputSource);if(Q===-1)return;let ve=S[Q];ve!==void 0&&(ve.update(X.inputSource,X.frame,c||a),ve.dispatchEvent({type:X.type,data:X.inputSource}))}function F(){s.removeEventListener("select",P),s.removeEventListener("selectstart",P),s.removeEventListener("selectend",P),s.removeEventListener("squeeze",P),s.removeEventListener("squeezestart",P),s.removeEventListener("squeezeend",P),s.removeEventListener("end",F),s.removeEventListener("inputsourceschange",W);for(let X=0;X<S.length;X++){let Q=x[X];Q!==null&&(x[X]=null,S[X].disconnect(Q))}L=null,C=null,v.reset(),e.setRenderTarget(f),p=null,d=null,u=null,s=null,w=null,st.stop(),n.isPresenting=!1,e.setPixelRatio(A),e.setSize(D.width,D.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){r=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){o=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(X){c=X},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(X){if(s=X,s!==null){if(f=e.getRenderTarget(),s.addEventListener("select",P),s.addEventListener("selectstart",P),s.addEventListener("selectend",P),s.addEventListener("squeeze",P),s.addEventListener("squeezestart",P),s.addEventListener("squeezeend",P),s.addEventListener("end",F),s.addEventListener("inputsourceschange",W),m.xrCompatible!==!0&&await t.makeXRCompatible(),A=e.getPixelRatio(),e.getSize(D),s.renderState.layers===void 0){let Q={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,Q),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),w=new Gn(p.framebufferWidth,p.framebufferHeight,{format:gn,type:Vn,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let Q=null,ve=null,ie=null;m.depth&&(ie=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Q=m.stencil?ms:ls,ve=m.stencil?ps:zi);let Re={colorFormat:t.RGBA8,depthFormat:ie,scaleFactor:r};u=new XRWebGLBinding(s,t),d=u.createProjectionLayer(Re),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),w=new Gn(d.textureWidth,d.textureHeight,{format:gn,type:Vn,depthTexture:new ra(d.textureWidth,d.textureHeight,ve,void 0,void 0,void 0,void 0,void 0,void 0,Q),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),st.setContext(s),st.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function W(X){for(let Q=0;Q<X.removed.length;Q++){let ve=X.removed[Q],ie=x.indexOf(ve);ie>=0&&(x[ie]=null,S[ie].disconnect(ve))}for(let Q=0;Q<X.added.length;Q++){let ve=X.added[Q],ie=x.indexOf(ve);if(ie===-1){for(let Ie=0;Ie<S.length;Ie++)if(Ie>=x.length){x.push(ve),ie=Ie;break}else if(x[Ie]===null){x[Ie]=ve,ie=Ie;break}if(ie===-1)break}let Re=S[ie];Re&&Re.connect(ve)}}let H=new T,Z=new T;function V(X,Q,ve){H.setFromMatrixPosition(Q.matrixWorld),Z.setFromMatrixPosition(ve.matrixWorld);let ie=H.distanceTo(Z),Re=Q.projectionMatrix.elements,Ie=ve.projectionMatrix.elements,Oe=Re[14]/(Re[10]-1),ft=Re[14]/(Re[10]+1),je=(Re[9]+1)/Re[5],xe=(Re[9]-1)/Re[5],U=(Re[8]-1)/Re[0],Zt=(Ie[8]+1)/Ie[0],Ye=Oe*U,Ge=Oe*Zt,Le=ie/(-U+Zt),vt=Le*-U;if(Q.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(vt),X.translateZ(Le),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert(),Re[10]===-1)X.projectionMatrix.copy(Q.projectionMatrix),X.projectionMatrixInverse.copy(Q.projectionMatrixInverse);else{let Ce=Oe+Le,E=ft+Le,y=Ye-vt,B=Ge+(ie-vt),J=je*ft/E*Ce,K=xe*ft/E*Ce;X.projectionMatrix.makePerspective(y,B,J,K,Ce,E),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}}function ne(X,Q){Q===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(Q.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(s===null)return;let Q=X.near,ve=X.far;v.texture!==null&&(v.depthNear>0&&(Q=v.depthNear),v.depthFar>0&&(ve=v.depthFar)),_.near=I.near=R.near=Q,_.far=I.far=R.far=ve,(L!==_.near||C!==_.far)&&(s.updateRenderState({depthNear:_.near,depthFar:_.far}),L=_.near,C=_.far),R.layers.mask=X.layers.mask|2,I.layers.mask=X.layers.mask|4,_.layers.mask=R.layers.mask|I.layers.mask;let ie=X.parent,Re=_.cameras;ne(_,ie);for(let Ie=0;Ie<Re.length;Ie++)ne(Re[Ie],ie);Re.length===2?V(_,R,I):_.projectionMatrix.copy(R.projectionMatrix),oe(X,_,ie)};function oe(X,Q,ve){ve===null?X.matrix.copy(Q.matrixWorld):(X.matrix.copy(ve.matrixWorld),X.matrix.invert(),X.matrix.multiply(Q.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(Q.projectionMatrix),X.projectionMatrixInverse.copy(Q.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=tr*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return _},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function(X){l=X,d!==null&&(d.fixedFoveation=X),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=X)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(_)};let Me=null;function Ne(X,Q){if(h=Q.getViewerPose(c||a),g=Q,h!==null){let ve=h.views;p!==null&&(e.setRenderTargetFramebuffer(w,p.framebuffer),e.setRenderTarget(w));let ie=!1;ve.length!==_.cameras.length&&(_.cameras.length=0,ie=!0);for(let Ie=0;Ie<ve.length;Ie++){let Oe=ve[Ie],ft=null;if(p!==null)ft=p.getViewport(Oe);else{let xe=u.getViewSubImage(d,Oe);ft=xe.viewport,Ie===0&&(e.setRenderTargetTextures(w,xe.colorTexture,d.ignoreDepthValues?void 0:xe.depthStencilTexture),e.setRenderTarget(w))}let je=M[Ie];je===void 0&&(je=new Ut,je.layers.enable(Ie),je.viewport=new ht,M[Ie]=je),je.matrix.fromArray(Oe.transform.matrix),je.matrix.decompose(je.position,je.quaternion,je.scale),je.projectionMatrix.fromArray(Oe.projectionMatrix),je.projectionMatrixInverse.copy(je.projectionMatrix).invert(),je.viewport.set(ft.x,ft.y,ft.width,ft.height),Ie===0&&(_.matrix.copy(je.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale)),ie===!0&&_.cameras.push(je)}let Re=s.enabledFeatures;if(Re&&Re.includes("depth-sensing")){let Ie=u.getDepthInformation(ve[0]);Ie&&Ie.isValid&&Ie.texture&&v.init(e,Ie,s.renderState)}}for(let ve=0;ve<S.length;ve++){let ie=x[ve],Re=S[ve];ie!==null&&Re!==void 0&&Re.update(ie,Q,c||a)}Me&&Me(X,Q),Q.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Q}),g=null}let st=new bu;st.setAnimationLoop(Ne),this.setAnimationLoop=function(X){Me=X},this.dispose=function(){}}},Ai=new ln,ev=new _t;function tv(i,e){function t(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function n(m,f){f.color.getRGB(m.fogColor.value,_u(i)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function s(m,f,w,S,x){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(m,f):f.isMeshToonMaterial?(r(m,f),u(m,f)):f.isMeshPhongMaterial?(r(m,f),h(m,f)):f.isMeshStandardMaterial?(r(m,f),d(m,f),f.isMeshPhysicalMaterial&&p(m,f,x)):f.isMeshMatcapMaterial?(r(m,f),g(m,f)):f.isMeshDepthMaterial?r(m,f):f.isMeshDistanceMaterial?(r(m,f),v(m,f)):f.isMeshNormalMaterial?r(m,f):f.isLineBasicMaterial?(a(m,f),f.isLineDashedMaterial&&o(m,f)):f.isPointsMaterial?l(m,f,w,S):f.isSpriteMaterial?c(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,t(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===Vt&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,t(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===Vt&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,t(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,t(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);let w=e.get(f),S=w.envMap,x=w.envMapRotation;S&&(m.envMap.value=S,Ai.copy(x),Ai.x*=-1,Ai.y*=-1,Ai.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(Ai.y*=-1,Ai.z*=-1),m.envMapRotation.value.setFromMatrix4(ev.makeRotationFromEuler(Ai)),m.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,m.aoMapTransform))}function a(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform))}function o(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function l(m,f,w,S){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*w,m.scale.value=S*.5,f.map&&(m.map.value=f.map,t(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function c(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function h(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function u(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function d(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function p(m,f,w){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Vt&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=w.texture,m.transmissionSamplerSize.value.set(w.width,w.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,f){f.matcap&&(m.matcap.value=f.matcap)}function v(m,f){let w=e.get(f).light;m.referencePosition.value.setFromMatrixPosition(w.matrixWorld),m.nearDistance.value=w.shadow.camera.near,m.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function nv(i,e,t,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(w,S){let x=S.program;n.uniformBlockBinding(w,x)}function c(w,S){let x=s[w.id];x===void 0&&(g(w),x=h(w),s[w.id]=x,w.addEventListener("dispose",m));let D=S.program;n.updateUBOMapping(w,D);let A=e.render.frame;r[w.id]!==A&&(d(w),r[w.id]=A)}function h(w){let S=u();w.__bindingPointIndex=S;let x=i.createBuffer(),D=w.__size,A=w.usage;return i.bindBuffer(i.UNIFORM_BUFFER,x),i.bufferData(i.UNIFORM_BUFFER,D,A),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,S,x),x}function u(){for(let w=0;w<o;w++)if(a.indexOf(w)===-1)return a.push(w),w;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(w){let S=s[w.id],x=w.uniforms,D=w.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let A=0,R=x.length;A<R;A++){let I=Array.isArray(x[A])?x[A]:[x[A]];for(let M=0,_=I.length;M<_;M++){let L=I[M];if(p(L,A,M,D)===!0){let C=L.__offset,P=Array.isArray(L.value)?L.value:[L.value],F=0;for(let W=0;W<P.length;W++){let H=P[W],Z=v(H);typeof H=="number"||typeof H=="boolean"?(L.__data[0]=H,i.bufferSubData(i.UNIFORM_BUFFER,C+F,L.__data)):H.isMatrix3?(L.__data[0]=H.elements[0],L.__data[1]=H.elements[1],L.__data[2]=H.elements[2],L.__data[3]=0,L.__data[4]=H.elements[3],L.__data[5]=H.elements[4],L.__data[6]=H.elements[5],L.__data[7]=0,L.__data[8]=H.elements[6],L.__data[9]=H.elements[7],L.__data[10]=H.elements[8],L.__data[11]=0):(H.toArray(L.__data,F),F+=Z.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,C,L.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(w,S,x,D){let A=w.value,R=S+"_"+x;if(D[R]===void 0)return typeof A=="number"||typeof A=="boolean"?D[R]=A:D[R]=A.clone(),!0;{let I=D[R];if(typeof A=="number"||typeof A=="boolean"){if(I!==A)return D[R]=A,!0}else if(I.equals(A)===!1)return I.copy(A),!0}return!1}function g(w){let S=w.uniforms,x=0,D=16;for(let R=0,I=S.length;R<I;R++){let M=Array.isArray(S[R])?S[R]:[S[R]];for(let _=0,L=M.length;_<L;_++){let C=M[_],P=Array.isArray(C.value)?C.value:[C.value];for(let F=0,W=P.length;F<W;F++){let H=P[F],Z=v(H),V=x%D,ne=V%Z.boundary,oe=V+ne;x+=ne,oe!==0&&D-oe<Z.storage&&(x+=D-oe),C.__data=new Float32Array(Z.storage/Float32Array.BYTES_PER_ELEMENT),C.__offset=x,x+=Z.storage}}}let A=x%D;return A>0&&(x+=D-A),w.__size=x,w.__cache={},this}function v(w){let S={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(S.boundary=4,S.storage=4):w.isVector2?(S.boundary=8,S.storage=8):w.isVector3||w.isColor?(S.boundary=16,S.storage=12):w.isVector4?(S.boundary=16,S.storage=16):w.isMatrix3?(S.boundary=48,S.storage=48):w.isMatrix4?(S.boundary=64,S.storage=64):w.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",w),S}function m(w){let S=w.target;S.removeEventListener("dispose",m);let x=a.indexOf(S.__bindingPointIndex);a.splice(x,1),i.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function f(){for(let w in s)i.deleteBuffer(s[w]);a=[],s={},r={}}return{bind:l,update:c,dispose:f}}var aa=class{constructor(e={}){let{canvas:t=af(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext!="undefined"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let g=new Uint32Array(4),v=new Int32Array(4),m=null,f=null,w=[],S=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=zt,this.toneMapping=li,this.toneMappingExposure=1;let x=this,D=!1,A=0,R=0,I=null,M=-1,_=null,L=new ht,C=new ht,P=null,F=new Ve(0),W=0,H=t.width,Z=t.height,V=1,ne=null,oe=null,Me=new ht(0,0,H,Z),Ne=new ht(0,0,H,Z),st=!1,X=new sr,Q=!1,ve=!1,ie=new _t,Re=new _t,Ie=new T,Oe=new ht,ft={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},je=!1;function xe(){return I===null?V:1}let U=n;function Zt(b,k){return t.getContext(b,k)}try{let b={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${jl}`),t.addEventListener("webglcontextlost",j,!1),t.addEventListener("webglcontextrestored",ue,!1),t.addEventListener("webglcontextcreationerror",le,!1),U===null){let k="webgl2";if(U=Zt(k,b),U===null)throw Zt(k)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(b){throw console.error("THREE.WebGLRenderer: "+b.message),b}let Ye,Ge,Le,vt,Ce,E,y,B,J,K,Y,Se,ae,fe,tt,ee,pe,Pe,ze,me,Qe,$e,pt,z;function re(){Ye=new xg(U),Ye.init(),$e=new J0(U,Ye),Ge=new dg(U,Ye,e,$e),Le=new X0(U,Ye),Ge.reverseDepthBuffer&&d&&Le.buffers.depth.setReversed(!0),vt=new bg(U),Ce=new z0,E=new Z0(U,Ye,Le,Ce,Ge,$e,vt),y=new pg(x),B=new vg(x),J=new Rf(U),pt=new hg(U,J),K=new yg(U,J,vt,pt),Y=new Sg(U,K,J,vt),ze=new Mg(U,Ge,E),ee=new fg(Ce),Se=new D0(x,y,B,Ye,Ge,pt,ee),ae=new tv(x,Ce),fe=new k0,tt=new V0(Ye),Pe=new cg(x,y,B,Le,Y,p,l),pe=new W0(x,Y,Ge),z=new nv(U,vt,Ge,Le),me=new ug(U,Ye,vt),Qe=new _g(U,Ye,vt),vt.programs=Se.programs,x.capabilities=Ge,x.extensions=Ye,x.properties=Ce,x.renderLists=fe,x.shadowMap=pe,x.state=Le,x.info=vt}re();let q=new Ll(x,U);this.xr=q,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let b=Ye.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=Ye.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(b){b!==void 0&&(V=b,this.setSize(H,Z,!1))},this.getSize=function(b){return b.set(H,Z)},this.setSize=function(b,k,G=!0){if(q.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}H=b,Z=k,t.width=Math.floor(b*V),t.height=Math.floor(k*V),G===!0&&(t.style.width=b+"px",t.style.height=k+"px"),this.setViewport(0,0,b,k)},this.getDrawingBufferSize=function(b){return b.set(H*V,Z*V).floor()},this.setDrawingBufferSize=function(b,k,G){H=b,Z=k,V=G,t.width=Math.floor(b*G),t.height=Math.floor(k*G),this.setViewport(0,0,b,k)},this.getCurrentViewport=function(b){return b.copy(L)},this.getViewport=function(b){return b.copy(Me)},this.setViewport=function(b,k,G,$){b.isVector4?Me.set(b.x,b.y,b.z,b.w):Me.set(b,k,G,$),Le.viewport(L.copy(Me).multiplyScalar(V).round())},this.getScissor=function(b){return b.copy(Ne)},this.setScissor=function(b,k,G,$){b.isVector4?Ne.set(b.x,b.y,b.z,b.w):Ne.set(b,k,G,$),Le.scissor(C.copy(Ne).multiplyScalar(V).round())},this.getScissorTest=function(){return st},this.setScissorTest=function(b){Le.setScissorTest(st=b)},this.setOpaqueSort=function(b){ne=b},this.setTransparentSort=function(b){oe=b},this.getClearColor=function(b){return b.copy(Pe.getClearColor())},this.setClearColor=function(){Pe.setClearColor.apply(Pe,arguments)},this.getClearAlpha=function(){return Pe.getClearAlpha()},this.setClearAlpha=function(){Pe.setClearAlpha.apply(Pe,arguments)},this.clear=function(b=!0,k=!0,G=!0){let $=0;if(b){let N=!1;if(I!==null){let te=I.texture.format;N=te===rc||te===sc||te===ic}if(N){let te=I.texture.type,ce=te===Vn||te===zi||te===er||te===ps||te===tc||te===nc,ye=Pe.getClearColor(),_e=Pe.getClearAlpha(),ke=ye.r,Be=ye.g,be=ye.b;ce?(g[0]=ke,g[1]=Be,g[2]=be,g[3]=_e,U.clearBufferuiv(U.COLOR,0,g)):(v[0]=ke,v[1]=Be,v[2]=be,v[3]=_e,U.clearBufferiv(U.COLOR,0,v))}else $|=U.COLOR_BUFFER_BIT}k&&($|=U.DEPTH_BUFFER_BIT),G&&($|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",j,!1),t.removeEventListener("webglcontextrestored",ue,!1),t.removeEventListener("webglcontextcreationerror",le,!1),fe.dispose(),tt.dispose(),Ce.dispose(),y.dispose(),B.dispose(),Y.dispose(),pt.dispose(),z.dispose(),Se.dispose(),q.dispose(),q.removeEventListener("sessionstart",Fc),q.removeEventListener("sessionend",Bc),bi.stop()};function j(b){b.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),D=!0}function ue(){console.log("THREE.WebGLRenderer: Context Restored."),D=!1;let b=vt.autoReset,k=pe.enabled,G=pe.autoUpdate,$=pe.needsUpdate,N=pe.type;re(),vt.autoReset=b,pe.enabled=k,pe.autoUpdate=G,pe.needsUpdate=$,pe.type=N}function le(b){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function Fe(b){let k=b.target;k.removeEventListener("dispose",Fe),Tt(k)}function Tt(b){Ft(b),Ce.remove(b)}function Ft(b){let k=Ce.get(b).programs;k!==void 0&&(k.forEach(function(G){Se.releaseProgram(G)}),b.isShaderMaterial&&Se.releaseShaderCache(b))}this.renderBufferDirect=function(b,k,G,$,N,te){k===null&&(k=ft);let ce=N.isMesh&&N.matrixWorld.determinant()<0,ye=td(b,k,G,$,N);Le.setMaterial($,ce);let _e=G.index,ke=1;if($.wireframe===!0){if(_e=K.getWireframeAttribute(G),_e===void 0)return;ke=2}let Be=G.drawRange,be=G.attributes.position,it=Be.start*ke,mt=(Be.start+Be.count)*ke;te!==null&&(it=Math.max(it,te.start*ke),mt=Math.min(mt,(te.start+te.count)*ke)),_e!==null?(it=Math.max(it,0),mt=Math.min(mt,_e.count)):be!=null&&(it=Math.max(it,0),mt=Math.min(mt,be.count));let xt=mt-it;if(xt<0||xt===1/0)return;pt.setup(N,$,ye,G,_e);let Jt,rt=me;if(_e!==null&&(Jt=J.get(_e),rt=Qe,rt.setIndex(Jt)),N.isMesh)$.wireframe===!0?(Le.setLineWidth($.wireframeLinewidth*xe()),rt.setMode(U.LINES)):rt.setMode(U.TRIANGLES);else if(N.isLine){let we=$.linewidth;we===void 0&&(we=1),Le.setLineWidth(we*xe()),N.isLineSegments?rt.setMode(U.LINES):N.isLineLoop?rt.setMode(U.LINE_LOOP):rt.setMode(U.LINE_STRIP)}else N.isPoints?rt.setMode(U.POINTS):N.isSprite&&rt.setMode(U.TRIANGLES);if(N.isBatchedMesh)if(N._multiDrawInstances!==null)rt.renderMultiDrawInstances(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount,N._multiDrawInstances);else if(Ye.get("WEBGL_multi_draw"))rt.renderMultiDraw(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount);else{let we=N._multiDrawStarts,Ln=N._multiDrawCounts,at=N._multiDrawCount,dn=_e?J.get(_e).bytesPerElement:1,$i=Ce.get($).currentProgram.getUniforms();for(let Kt=0;Kt<at;Kt++)$i.setValue(U,"_gl_DrawID",Kt),rt.render(we[Kt]/dn,Ln[Kt])}else if(N.isInstancedMesh)rt.renderInstances(it,xt,N.count);else if(G.isInstancedBufferGeometry){let we=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,Ln=Math.min(G.instanceCount,we);rt.renderInstances(it,xt,Ln)}else rt.render(it,xt)};function lt(b,k,G){b.transparent===!0&&b.side===On&&b.forceSinglePass===!1?(b.side=Vt,b.needsUpdate=!0,xr(b,k,G),b.side=ci,b.needsUpdate=!0,xr(b,k,G),b.side=On):xr(b,k,G)}this.compile=function(b,k,G=null){G===null&&(G=b),f=tt.get(G),f.init(k),S.push(f),G.traverseVisible(function(N){N.isLight&&N.layers.test(k.layers)&&(f.pushLight(N),N.castShadow&&f.pushShadow(N))}),b!==G&&b.traverseVisible(function(N){N.isLight&&N.layers.test(k.layers)&&(f.pushLight(N),N.castShadow&&f.pushShadow(N))}),f.setupLights();let $=new Set;return b.traverse(function(N){if(!(N.isMesh||N.isPoints||N.isLine||N.isSprite))return;let te=N.material;if(te)if(Array.isArray(te))for(let ce=0;ce<te.length;ce++){let ye=te[ce];lt(ye,G,N),$.add(ye)}else lt(te,G,N),$.add(te)}),S.pop(),f=null,$},this.compileAsync=function(b,k,G=null){let $=this.compile(b,k,G);return new Promise(N=>{function te(){if($.forEach(function(ce){Ce.get(ce).currentProgram.isReady()&&$.delete(ce)}),$.size===0){N(b);return}setTimeout(te,10)}Ye.get("KHR_parallel_shader_compile")!==null?te():setTimeout(te,10)})};let un=null;function Cn(b){un&&un(b)}function Fc(){bi.stop()}function Bc(){bi.start()}let bi=new bu;bi.setAnimationLoop(Cn),typeof self!="undefined"&&bi.setContext(self),this.setAnimationLoop=function(b){un=b,q.setAnimationLoop(b),b===null?bi.stop():bi.start()},q.addEventListener("sessionstart",Fc),q.addEventListener("sessionend",Bc),this.render=function(b,k){if(k!==void 0&&k.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),q.enabled===!0&&q.isPresenting===!0&&(q.cameraAutoUpdate===!0&&q.updateCamera(k),k=q.getCamera()),b.isScene===!0&&b.onBeforeRender(x,b,k,I),f=tt.get(b,S.length),f.init(k),S.push(f),Re.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),X.setFromProjectionMatrix(Re),ve=this.localClippingEnabled,Q=ee.init(this.clippingPlanes,ve),m=fe.get(b,w.length),m.init(),w.push(m),q.enabled===!0&&q.isPresenting===!0){let te=x.xr.getDepthSensingMesh();te!==null&&Ya(te,k,-1/0,x.sortObjects)}Ya(b,k,0,x.sortObjects),m.finish(),x.sortObjects===!0&&m.sort(ne,oe),je=q.enabled===!1||q.isPresenting===!1||q.hasDepthSensing()===!1,je&&Pe.addToRenderList(m,b),this.info.render.frame++,Q===!0&&ee.beginShadows();let G=f.state.shadowsArray;pe.render(G,b,k),Q===!0&&ee.endShadows(),this.info.autoReset===!0&&this.info.reset();let $=m.opaque,N=m.transmissive;if(f.setupLights(),k.isArrayCamera){let te=k.cameras;if(N.length>0)for(let ce=0,ye=te.length;ce<ye;ce++){let _e=te[ce];Vc($,N,b,_e)}je&&Pe.render(b);for(let ce=0,ye=te.length;ce<ye;ce++){let _e=te[ce];Hc(m,b,_e,_e.viewport)}}else N.length>0&&Vc($,N,b,k),je&&Pe.render(b),Hc(m,b,k);I!==null&&(E.updateMultisampleRenderTarget(I),E.updateRenderTargetMipmap(I)),b.isScene===!0&&b.onAfterRender(x,b,k),pt.resetDefaultState(),M=-1,_=null,S.pop(),S.length>0?(f=S[S.length-1],Q===!0&&ee.setGlobalState(x.clippingPlanes,f.state.camera)):f=null,w.pop(),w.length>0?m=w[w.length-1]:m=null};function Ya(b,k,G,$){if(b.visible===!1)return;if(b.layers.test(k.layers)){if(b.isGroup)G=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(k);else if(b.isLight)f.pushLight(b),b.castShadow&&f.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||X.intersectsSprite(b)){$&&Oe.setFromMatrixPosition(b.matrixWorld).applyMatrix4(Re);let ce=Y.update(b),ye=b.material;ye.visible&&m.push(b,ce,ye,G,Oe.z,null)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||X.intersectsObject(b))){let ce=Y.update(b),ye=b.material;if($&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),Oe.copy(b.boundingSphere.center)):(ce.boundingSphere===null&&ce.computeBoundingSphere(),Oe.copy(ce.boundingSphere.center)),Oe.applyMatrix4(b.matrixWorld).applyMatrix4(Re)),Array.isArray(ye)){let _e=ce.groups;for(let ke=0,Be=_e.length;ke<Be;ke++){let be=_e[ke],it=ye[be.materialIndex];it&&it.visible&&m.push(b,ce,it,G,Oe.z,be)}}else ye.visible&&m.push(b,ce,ye,G,Oe.z,null)}}let te=b.children;for(let ce=0,ye=te.length;ce<ye;ce++)Ya(te[ce],k,G,$)}function Hc(b,k,G,$){let N=b.opaque,te=b.transmissive,ce=b.transparent;f.setupLightsView(G),Q===!0&&ee.setGlobalState(x.clippingPlanes,G),$&&Le.viewport(L.copy($)),N.length>0&&vr(N,k,G),te.length>0&&vr(te,k,G),ce.length>0&&vr(ce,k,G),Le.buffers.depth.setTest(!0),Le.buffers.depth.setMask(!0),Le.buffers.color.setMask(!0),Le.setPolygonOffset(!1)}function Vc(b,k,G,$){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[$.id]===void 0&&(f.state.transmissionRenderTarget[$.id]=new Gn(1,1,{generateMipmaps:!0,type:Ye.has("EXT_color_buffer_half_float")||Ye.has("EXT_color_buffer_float")?lr:Vn,minFilter:Di,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:nt.workingColorSpace}));let te=f.state.transmissionRenderTarget[$.id],ce=$.viewport||L;te.setSize(ce.z,ce.w);let ye=x.getRenderTarget();x.setRenderTarget(te),x.getClearColor(F),W=x.getClearAlpha(),W<1&&x.setClearColor(16777215,.5),x.clear(),je&&Pe.render(G);let _e=x.toneMapping;x.toneMapping=li;let ke=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),f.setupLightsView($),Q===!0&&ee.setGlobalState(x.clippingPlanes,$),vr(b,G,$),E.updateMultisampleRenderTarget(te),E.updateRenderTargetMipmap(te),Ye.has("WEBGL_multisampled_render_to_texture")===!1){let Be=!1;for(let be=0,it=k.length;be<it;be++){let mt=k[be],xt=mt.object,Jt=mt.geometry,rt=mt.material,we=mt.group;if(rt.side===On&&xt.layers.test($.layers)){let Ln=rt.side;rt.side=Vt,rt.needsUpdate=!0,Gc(xt,G,$,Jt,rt,we),rt.side=Ln,rt.needsUpdate=!0,Be=!0}}Be===!0&&(E.updateMultisampleRenderTarget(te),E.updateRenderTargetMipmap(te))}x.setRenderTarget(ye),x.setClearColor(F,W),ke!==void 0&&($.viewport=ke),x.toneMapping=_e}function vr(b,k,G){let $=k.isScene===!0?k.overrideMaterial:null;for(let N=0,te=b.length;N<te;N++){let ce=b[N],ye=ce.object,_e=ce.geometry,ke=$===null?ce.material:$,Be=ce.group;ye.layers.test(G.layers)&&Gc(ye,k,G,_e,ke,Be)}}function Gc(b,k,G,$,N,te){b.onBeforeRender(x,k,G,$,N,te),b.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),N.onBeforeRender(x,k,G,$,b,te),N.transparent===!0&&N.side===On&&N.forceSinglePass===!1?(N.side=Vt,N.needsUpdate=!0,x.renderBufferDirect(G,k,$,N,b,te),N.side=ci,N.needsUpdate=!0,x.renderBufferDirect(G,k,$,N,b,te),N.side=On):x.renderBufferDirect(G,k,$,N,b,te),b.onAfterRender(x,k,G,$,N,te)}function xr(b,k,G){k.isScene!==!0&&(k=ft);let $=Ce.get(b),N=f.state.lights,te=f.state.shadowsArray,ce=N.state.version,ye=Se.getParameters(b,N.state,te,k,G),_e=Se.getProgramCacheKey(ye),ke=$.programs;$.environment=b.isMeshStandardMaterial?k.environment:null,$.fog=k.fog,$.envMap=(b.isMeshStandardMaterial?B:y).get(b.envMap||$.environment),$.envMapRotation=$.environment!==null&&b.envMap===null?k.environmentRotation:b.envMapRotation,ke===void 0&&(b.addEventListener("dispose",Fe),ke=new Map,$.programs=ke);let Be=ke.get(_e);if(Be!==void 0){if($.currentProgram===Be&&$.lightsStateVersion===ce)return Wc(b,ye),Be}else ye.uniforms=Se.getUniforms(b),b.onBeforeCompile(ye,x),Be=Se.acquireProgram(ye,_e),ke.set(_e,Be),$.uniforms=ye.uniforms;let be=$.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(be.clippingPlanes=ee.uniform),Wc(b,ye),$.needsLights=id(b),$.lightsStateVersion=ce,$.needsLights&&(be.ambientLightColor.value=N.state.ambient,be.lightProbe.value=N.state.probe,be.directionalLights.value=N.state.directional,be.directionalLightShadows.value=N.state.directionalShadow,be.spotLights.value=N.state.spot,be.spotLightShadows.value=N.state.spotShadow,be.rectAreaLights.value=N.state.rectArea,be.ltc_1.value=N.state.rectAreaLTC1,be.ltc_2.value=N.state.rectAreaLTC2,be.pointLights.value=N.state.point,be.pointLightShadows.value=N.state.pointShadow,be.hemisphereLights.value=N.state.hemi,be.directionalShadowMap.value=N.state.directionalShadowMap,be.directionalShadowMatrix.value=N.state.directionalShadowMatrix,be.spotShadowMap.value=N.state.spotShadowMap,be.spotLightMatrix.value=N.state.spotLightMatrix,be.spotLightMap.value=N.state.spotLightMap,be.pointShadowMap.value=N.state.pointShadowMap,be.pointShadowMatrix.value=N.state.pointShadowMatrix),$.currentProgram=Be,$.uniformsList=null,Be}function $c(b){if(b.uniformsList===null){let k=b.currentProgram.getUniforms();b.uniformsList=hs.seqWithValue(k.seq,b.uniforms)}return b.uniformsList}function Wc(b,k){let G=Ce.get(b);G.outputColorSpace=k.outputColorSpace,G.batching=k.batching,G.batchingColor=k.batchingColor,G.instancing=k.instancing,G.instancingColor=k.instancingColor,G.instancingMorph=k.instancingMorph,G.skinning=k.skinning,G.morphTargets=k.morphTargets,G.morphNormals=k.morphNormals,G.morphColors=k.morphColors,G.morphTargetsCount=k.morphTargetsCount,G.numClippingPlanes=k.numClippingPlanes,G.numIntersection=k.numClipIntersection,G.vertexAlphas=k.vertexAlphas,G.vertexTangents=k.vertexTangents,G.toneMapping=k.toneMapping}function td(b,k,G,$,N){k.isScene!==!0&&(k=ft),E.resetTextureUnits();let te=k.fog,ce=$.isMeshStandardMaterial?k.environment:null,ye=I===null?x.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:Ss,_e=($.isMeshStandardMaterial?B:y).get($.envMap||ce),ke=$.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,Be=!!G.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),be=!!G.morphAttributes.position,it=!!G.morphAttributes.normal,mt=!!G.morphAttributes.color,xt=li;$.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(xt=x.toneMapping);let Jt=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,rt=Jt!==void 0?Jt.length:0,we=Ce.get($),Ln=f.state.lights;if(Q===!0&&(ve===!0||b!==_)){let rn=b===_&&$.id===M;ee.setState($,b,rn)}let at=!1;$.version===we.__version?(we.needsLights&&we.lightsStateVersion!==Ln.state.version||we.outputColorSpace!==ye||N.isBatchedMesh&&we.batching===!1||!N.isBatchedMesh&&we.batching===!0||N.isBatchedMesh&&we.batchingColor===!0&&N.colorTexture===null||N.isBatchedMesh&&we.batchingColor===!1&&N.colorTexture!==null||N.isInstancedMesh&&we.instancing===!1||!N.isInstancedMesh&&we.instancing===!0||N.isSkinnedMesh&&we.skinning===!1||!N.isSkinnedMesh&&we.skinning===!0||N.isInstancedMesh&&we.instancingColor===!0&&N.instanceColor===null||N.isInstancedMesh&&we.instancingColor===!1&&N.instanceColor!==null||N.isInstancedMesh&&we.instancingMorph===!0&&N.morphTexture===null||N.isInstancedMesh&&we.instancingMorph===!1&&N.morphTexture!==null||we.envMap!==_e||$.fog===!0&&we.fog!==te||we.numClippingPlanes!==void 0&&(we.numClippingPlanes!==ee.numPlanes||we.numIntersection!==ee.numIntersection)||we.vertexAlphas!==ke||we.vertexTangents!==Be||we.morphTargets!==be||we.morphNormals!==it||we.morphColors!==mt||we.toneMapping!==xt||we.morphTargetsCount!==rt)&&(at=!0):(at=!0,we.__version=$.version);let dn=we.currentProgram;at===!0&&(dn=xr($,k,N));let $i=!1,Kt=!1,Os=!1,yt=dn.getUniforms(),Mn=we.uniforms;if(Le.useProgram(dn.program)&&($i=!0,Kt=!0,Os=!0),$.id!==M&&(M=$.id,Kt=!0),$i||_!==b){Le.buffers.depth.getReversed()?(ie.copy(b.projectionMatrix),lf(ie),cf(ie),yt.setValue(U,"projectionMatrix",ie)):yt.setValue(U,"projectionMatrix",b.projectionMatrix),yt.setValue(U,"viewMatrix",b.matrixWorldInverse);let Kn=yt.map.cameraPosition;Kn!==void 0&&Kn.setValue(U,Ie.setFromMatrixPosition(b.matrixWorld)),Ge.logarithmicDepthBuffer&&yt.setValue(U,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&yt.setValue(U,"isOrthographic",b.isOrthographicCamera===!0),_!==b&&(_=b,Kt=!0,Os=!0)}if(N.isSkinnedMesh){yt.setOptional(U,N,"bindMatrix"),yt.setOptional(U,N,"bindMatrixInverse");let rn=N.skeleton;rn&&(rn.boneTexture===null&&rn.computeBoneTexture(),yt.setValue(U,"boneTexture",rn.boneTexture,E))}N.isBatchedMesh&&(yt.setOptional(U,N,"batchingTexture"),yt.setValue(U,"batchingTexture",N._matricesTexture,E),yt.setOptional(U,N,"batchingIdTexture"),yt.setValue(U,"batchingIdTexture",N._indirectTexture,E),yt.setOptional(U,N,"batchingColorTexture"),N._colorsTexture!==null&&yt.setValue(U,"batchingColorTexture",N._colorsTexture,E));let Fs=G.morphAttributes;if((Fs.position!==void 0||Fs.normal!==void 0||Fs.color!==void 0)&&ze.update(N,G,dn),(Kt||we.receiveShadow!==N.receiveShadow)&&(we.receiveShadow=N.receiveShadow,yt.setValue(U,"receiveShadow",N.receiveShadow)),$.isMeshGouraudMaterial&&$.envMap!==null&&(Mn.envMap.value=_e,Mn.flipEnvMap.value=_e.isCubeTexture&&_e.isRenderTargetTexture===!1?-1:1),$.isMeshStandardMaterial&&$.envMap===null&&k.environment!==null&&(Mn.envMapIntensity.value=k.environmentIntensity),Kt&&(yt.setValue(U,"toneMappingExposure",x.toneMappingExposure),we.needsLights&&nd(Mn,Os),te&&$.fog===!0&&ae.refreshFogUniforms(Mn,te),ae.refreshMaterialUniforms(Mn,$,V,Z,f.state.transmissionRenderTarget[b.id]),hs.upload(U,$c(we),Mn,E)),$.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(hs.upload(U,$c(we),Mn,E),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&yt.setValue(U,"center",N.center),yt.setValue(U,"modelViewMatrix",N.modelViewMatrix),yt.setValue(U,"normalMatrix",N.normalMatrix),yt.setValue(U,"modelMatrix",N.matrixWorld),$.isShaderMaterial||$.isRawShaderMaterial){let rn=$.uniformsGroups;for(let Kn=0,Qn=rn.length;Kn<Qn;Kn++){let qc=rn[Kn];z.update(qc,dn),z.bind(qc,dn)}}return dn}function nd(b,k){b.ambientLightColor.needsUpdate=k,b.lightProbe.needsUpdate=k,b.directionalLights.needsUpdate=k,b.directionalLightShadows.needsUpdate=k,b.pointLights.needsUpdate=k,b.pointLightShadows.needsUpdate=k,b.spotLights.needsUpdate=k,b.spotLightShadows.needsUpdate=k,b.rectAreaLights.needsUpdate=k,b.hemisphereLights.needsUpdate=k}function id(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(b,k,G){Ce.get(b.texture).__webglTexture=k,Ce.get(b.depthTexture).__webglTexture=G;let $=Ce.get(b);$.__hasExternalTextures=!0,$.__autoAllocateDepthBuffer=G===void 0,$.__autoAllocateDepthBuffer||Ye.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),$.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(b,k){let G=Ce.get(b);G.__webglFramebuffer=k,G.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(b,k=0,G=0){I=b,A=k,R=G;let $=!0,N=null,te=!1,ce=!1;if(b){let _e=Ce.get(b);if(_e.__useDefaultFramebuffer!==void 0)Le.bindFramebuffer(U.FRAMEBUFFER,null),$=!1;else if(_e.__webglFramebuffer===void 0)E.setupRenderTarget(b);else if(_e.__hasExternalTextures)E.rebindTextures(b,Ce.get(b.texture).__webglTexture,Ce.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){let be=b.depthTexture;if(_e.__boundDepthTexture!==be){if(be!==null&&Ce.has(be)&&(b.width!==be.image.width||b.height!==be.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");E.setupDepthRenderbuffer(b)}}let ke=b.texture;(ke.isData3DTexture||ke.isDataArrayTexture||ke.isCompressedArrayTexture)&&(ce=!0);let Be=Ce.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Be[k])?N=Be[k][G]:N=Be[k],te=!0):b.samples>0&&E.useMultisampledRTT(b)===!1?N=Ce.get(b).__webglMultisampledFramebuffer:Array.isArray(Be)?N=Be[G]:N=Be,L.copy(b.viewport),C.copy(b.scissor),P=b.scissorTest}else L.copy(Me).multiplyScalar(V).floor(),C.copy(Ne).multiplyScalar(V).floor(),P=st;if(Le.bindFramebuffer(U.FRAMEBUFFER,N)&&$&&Le.drawBuffers(b,N),Le.viewport(L),Le.scissor(C),Le.setScissorTest(P),te){let _e=Ce.get(b.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+k,_e.__webglTexture,G)}else if(ce){let _e=Ce.get(b.texture),ke=k||0;U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,_e.__webglTexture,G||0,ke)}M=-1},this.readRenderTargetPixels=function(b,k,G,$,N,te,ce){if(!(b&&b.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ye=Ce.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&ce!==void 0&&(ye=ye[ce]),ye){Le.bindFramebuffer(U.FRAMEBUFFER,ye);try{let _e=b.texture,ke=_e.format,Be=_e.type;if(!Ge.textureFormatReadable(ke)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ge.textureTypeReadable(Be)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=b.width-$&&G>=0&&G<=b.height-N&&U.readPixels(k,G,$,N,$e.convert(ke),$e.convert(Be),te)}finally{let _e=I!==null?Ce.get(I).__webglFramebuffer:null;Le.bindFramebuffer(U.FRAMEBUFFER,_e)}}},this.readRenderTargetPixelsAsync=async function(b,k,G,$,N,te,ce){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ye=Ce.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&ce!==void 0&&(ye=ye[ce]),ye){let _e=b.texture,ke=_e.format,Be=_e.type;if(!Ge.textureFormatReadable(ke))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ge.textureTypeReadable(Be))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(k>=0&&k<=b.width-$&&G>=0&&G<=b.height-N){Le.bindFramebuffer(U.FRAMEBUFFER,ye);let be=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,be),U.bufferData(U.PIXEL_PACK_BUFFER,te.byteLength,U.STREAM_READ),U.readPixels(k,G,$,N,$e.convert(ke),$e.convert(Be),0);let it=I!==null?Ce.get(I).__webglFramebuffer:null;Le.bindFramebuffer(U.FRAMEBUFFER,it);let mt=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await of(U,mt,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,be),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,te),U.deleteBuffer(be),U.deleteSync(mt),te}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(b,k=null,G=0){b.isTexture!==!0&&(qs("WebGLRenderer: copyFramebufferToTexture function signature has changed."),k=arguments[0]||null,b=arguments[1]);let $=Math.pow(2,-G),N=Math.floor(b.image.width*$),te=Math.floor(b.image.height*$),ce=k!==null?k.x:0,ye=k!==null?k.y:0;E.setTexture2D(b,0),U.copyTexSubImage2D(U.TEXTURE_2D,G,0,0,ce,ye,N,te),Le.unbindTexture()},this.copyTextureToTexture=function(b,k,G=null,$=null,N=0){b.isTexture!==!0&&(qs("WebGLRenderer: copyTextureToTexture function signature has changed."),$=arguments[0]||null,b=arguments[1],k=arguments[2],N=arguments[3]||0,G=null);let te,ce,ye,_e,ke,Be,be,it,mt,xt=b.isCompressedTexture?b.mipmaps[N]:b.image;G!==null?(te=G.max.x-G.min.x,ce=G.max.y-G.min.y,ye=G.isBox3?G.max.z-G.min.z:1,_e=G.min.x,ke=G.min.y,Be=G.isBox3?G.min.z:0):(te=xt.width,ce=xt.height,ye=xt.depth||1,_e=0,ke=0,Be=0),$!==null?(be=$.x,it=$.y,mt=$.z):(be=0,it=0,mt=0);let Jt=$e.convert(k.format),rt=$e.convert(k.type),we;k.isData3DTexture?(E.setTexture3D(k,0),we=U.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(E.setTexture2DArray(k,0),we=U.TEXTURE_2D_ARRAY):(E.setTexture2D(k,0),we=U.TEXTURE_2D),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,k.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,k.unpackAlignment);let Ln=U.getParameter(U.UNPACK_ROW_LENGTH),at=U.getParameter(U.UNPACK_IMAGE_HEIGHT),dn=U.getParameter(U.UNPACK_SKIP_PIXELS),$i=U.getParameter(U.UNPACK_SKIP_ROWS),Kt=U.getParameter(U.UNPACK_SKIP_IMAGES);U.pixelStorei(U.UNPACK_ROW_LENGTH,xt.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,xt.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,_e),U.pixelStorei(U.UNPACK_SKIP_ROWS,ke),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Be);let Os=b.isDataArrayTexture||b.isData3DTexture,yt=k.isDataArrayTexture||k.isData3DTexture;if(b.isRenderTargetTexture||b.isDepthTexture){let Mn=Ce.get(b),Fs=Ce.get(k),rn=Ce.get(Mn.__renderTarget),Kn=Ce.get(Fs.__renderTarget);Le.bindFramebuffer(U.READ_FRAMEBUFFER,rn.__webglFramebuffer),Le.bindFramebuffer(U.DRAW_FRAMEBUFFER,Kn.__webglFramebuffer);for(let Qn=0;Qn<ye;Qn++)Os&&U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ce.get(b).__webglTexture,N,Be+Qn),b.isDepthTexture?(yt&&U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ce.get(k).__webglTexture,N,mt+Qn),U.blitFramebuffer(_e,ke,te,ce,be,it,te,ce,U.DEPTH_BUFFER_BIT,U.NEAREST)):yt?U.copyTexSubImage3D(we,N,be,it,mt+Qn,_e,ke,te,ce):U.copyTexSubImage2D(we,N,be,it,mt+Qn,_e,ke,te,ce);Le.bindFramebuffer(U.READ_FRAMEBUFFER,null),Le.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else yt?b.isDataTexture||b.isData3DTexture?U.texSubImage3D(we,N,be,it,mt,te,ce,ye,Jt,rt,xt.data):k.isCompressedArrayTexture?U.compressedTexSubImage3D(we,N,be,it,mt,te,ce,ye,Jt,xt.data):U.texSubImage3D(we,N,be,it,mt,te,ce,ye,Jt,rt,xt):b.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,N,be,it,te,ce,Jt,rt,xt.data):b.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,N,be,it,xt.width,xt.height,Jt,xt.data):U.texSubImage2D(U.TEXTURE_2D,N,be,it,te,ce,Jt,rt,xt);U.pixelStorei(U.UNPACK_ROW_LENGTH,Ln),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,at),U.pixelStorei(U.UNPACK_SKIP_PIXELS,dn),U.pixelStorei(U.UNPACK_SKIP_ROWS,$i),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Kt),N===0&&k.generateMipmaps&&U.generateMipmap(we),Le.unbindTexture()},this.copyTextureToTexture3D=function(b,k,G=null,$=null,N=0){return b.isTexture!==!0&&(qs("WebGLRenderer: copyTextureToTexture3D function signature has changed."),G=arguments[0]||null,$=arguments[1]||null,b=arguments[2],k=arguments[3],N=arguments[4]||0),qs('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(b,k,G,$,N)},this.initRenderTarget=function(b){Ce.get(b).__webglFramebuffer===void 0&&E.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?E.setTextureCube(b,0):b.isData3DTexture?E.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?E.setTexture2DArray(b,0):E.setTexture2D(b,0),Le.unbindTexture()},this.resetState=function(){A=0,R=0,I=null,Le.reset(),pt.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Bn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=nt._getDrawingBufferColorSpace(e),t.unpackColorSpace=nt._getUnpackColorSpace()}};var oa=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Ve(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},ys=class extends Gt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ln,this.environmentIntensity=1,this.environmentRotation=new ln,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var la=class extends ui{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new Ve(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},ca=new T,ha=new T,Yh=new _t,$s=new nr,Br=new gs,wo=new T,Zh=new T,ua=class extends Gt{constructor(e=new $t,t=new la){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)ca.fromBufferAttribute(t,s-1),ha.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=ca.distanceTo(ha);e.setAttribute("lineDistance",new ut(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Br.copy(n.boundingSphere),Br.applyMatrix4(s),Br.radius+=r,e.ray.intersectsSphere(Br)===!1)return;Yh.copy(s).invert(),$s.copy(e.ray).applyMatrix4(Yh);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let p=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let v=p,m=g-1;v<m;v+=c){let f=h.getX(v),w=h.getX(v+1),S=Hr(this,e,$s,l,f,w);S&&t.push(S)}if(this.isLineLoop){let v=h.getX(g-1),m=h.getX(p),f=Hr(this,e,$s,l,v,m);f&&t.push(f)}}else{let p=Math.max(0,a.start),g=Math.min(d.count,a.start+a.count);for(let v=p,m=g-1;v<m;v+=c){let f=Hr(this,e,$s,l,v,v+1);f&&t.push(f)}if(this.isLineLoop){let v=Hr(this,e,$s,l,g-1,p);v&&t.push(v)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Hr(i,e,t,n,s,r){let a=i.geometry.attributes.position;if(ca.fromBufferAttribute(a,s),ha.fromBufferAttribute(a,r),t.distanceSqToSegment(ca,ha,wo,Zh)>n)return;wo.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(wo);if(!(l<e.near||l>e.far))return{distance:l,point:Zh.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}var di=class extends tn{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},yn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],d=n[s+1]-h,p=(a-h)/d;return(s+p)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new Te:new T);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new T,s=[],r=[],a=[],o=new T,l=new _t;for(let p=0;p<=e;p++){let g=p/e;s[p]=this.getTangentAt(g,new T)}r[0]=new T,a[0]=new T;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let p=1;p<=e;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(s[p-1],s[p]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(Nt(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(o,g))}a[p].crossVectors(s[p],r[p])}if(t===!0){let p=Math.acos(Nt(r[0].dot(r[e]),-1,1));p/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(p=-p);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],p*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},da=class extends yn{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new Te){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,p=c-this.aY;l=d*h-p*u+this.aX,c=d*u+p*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Pl=class extends da{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function lc(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,p=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,p*=h,s(a,o,d,p)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var Vr=new T,Eo=new lc,To=new lc,Ao=new lc,rr=class extends yn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new T){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Vr.subVectors(s[0],s[1]).add(s[0]),c=Vr);let u=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Vr.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Vr),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),p),v=Math.pow(u.distanceToSquared(d),p),m=Math.pow(d.distanceToSquared(h),p);v<1e-4&&(v=1),g<1e-4&&(g=v),m<1e-4&&(m=v),Eo.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,g,v,m),To.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,g,v,m),Ao.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,g,v,m)}else this.curveType==="catmullrom"&&(Eo.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),To.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),Ao.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(Eo.calc(l),To.calc(l),Ao.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new T().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Jh(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,l=i*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*i+t}function iv(i,e){let t=1-i;return t*t*e}function sv(i,e){return 2*(1-i)*i*e}function rv(i,e){return i*i*e}function js(i,e,t,n){return iv(i,e)+sv(i,t)+rv(i,n)}function av(i,e){let t=1-i;return t*t*t*e}function ov(i,e){let t=1-i;return 3*t*t*i*e}function lv(i,e){return 3*(1-i)*i*i*e}function cv(i,e){return i*i*i*e}function Ks(i,e,t,n,s){return av(i,e)+ov(i,t)+lv(i,n)+cv(i,s)}var Il=class extends yn{constructor(e=new Te,t=new Te,n=new Te,s=new Te){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Te){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ks(e,s.x,r.x,a.x,o.x),Ks(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Dl=class extends yn{constructor(e=new T,t=new T,n=new T,s=new T){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new T){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ks(e,s.x,r.x,a.x,o.x),Ks(e,s.y,r.y,a.y,o.y),Ks(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},zl=class extends yn{constructor(e=new Te,t=new Te){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Te){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Te){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ul=class extends yn{constructor(e=new T,t=new T){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new T){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new T){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},kl=class extends yn{constructor(e=new Te,t=new Te,n=new Te){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Te){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(js(e,s.x,r.x,a.x),js(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},fa=class extends yn{constructor(e=new T,t=new T,n=new T){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new T){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(js(e,s.x,r.x,a.x),js(e,s.y,r.y,a.y),js(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Nl=class extends yn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Te){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(Jh(o,l.x,c.x,h.x,u.x),Jh(o,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Te().fromArray(s))}return this}},hv=Object.freeze({__proto__:null,ArcCurve:Pl,CatmullRomCurve3:rr,CubicBezierCurve:Il,CubicBezierCurve3:Dl,EllipseCurve:da,LineCurve:zl,LineCurve3:Ul,QuadraticBezierCurve:kl,QuadraticBezierCurve3:fa,SplineCurve:Nl});var pa=class i extends $t{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],l=[],c=new T,h=new Te;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let p=n+u/t*s;c.x=e*Math.cos(p),c.y=e*Math.sin(p),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/e+1)/2,h.y=(a[d+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new ut(a,3)),this.setAttribute("normal",new ut(o,3)),this.setAttribute("uv",new ut(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Tn=class i extends $t{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],p=[],g=0,v=[],m=n/2,f=0;w(),a===!1&&(e>0&&S(!0),t>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new ut(u,3)),this.setAttribute("normal",new ut(d,3)),this.setAttribute("uv",new ut(p,2));function w(){let x=new T,D=new T,A=0,R=(t-e)/n;for(let I=0;I<=r;I++){let M=[],_=I/r,L=_*(t-e)+e;for(let C=0;C<=s;C++){let P=C/s,F=P*l+o,W=Math.sin(F),H=Math.cos(F);D.x=L*W,D.y=-_*n+m,D.z=L*H,u.push(D.x,D.y,D.z),x.set(W,R,H).normalize(),d.push(x.x,x.y,x.z),p.push(P,1-_),M.push(g++)}v.push(M)}for(let I=0;I<s;I++)for(let M=0;M<r;M++){let _=v[M][I],L=v[M+1][I],C=v[M+1][I+1],P=v[M][I+1];(e>0||M!==0)&&(h.push(_,L,P),A+=3),(t>0||M!==r-1)&&(h.push(L,C,P),A+=3)}c.addGroup(f,A,0),f+=A}function S(x){let D=g,A=new Te,R=new T,I=0,M=x===!0?e:t,_=x===!0?1:-1;for(let C=1;C<=s;C++)u.push(0,m*_,0),d.push(0,_,0),p.push(.5,.5),g++;let L=g;for(let C=0;C<=s;C++){let F=C/s*l+o,W=Math.cos(F),H=Math.sin(F);R.x=M*H,R.y=m*_,R.z=M*W,u.push(R.x,R.y,R.z),d.push(0,_,0),A.x=W*.5+.5,A.y=H*.5*_+.5,p.push(A.x,A.y),g++}for(let C=0;C<s;C++){let P=D+C,F=L+C;x===!0?h.push(F,F+1,P):h.push(F+1,F,P),I+=3}c.addGroup(f,I,x===!0?1:2),f+=I}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},ma=class i extends Tn{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var ga=class i extends $t{constructor(e=.5,t=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],l=[],c=[],h=[],u=e,d=(t-e)/s,p=new T,g=new Te;for(let v=0;v<=s;v++){for(let m=0;m<=n;m++){let f=r+m/n*a;p.x=u*Math.cos(f),p.y=u*Math.sin(f),l.push(p.x,p.y,p.z),c.push(0,0,1),g.x=(p.x/t+1)/2,g.y=(p.y/t+1)/2,h.push(g.x,g.y)}u+=d}for(let v=0;v<s;v++){let m=v*(n+1);for(let f=0;f<n;f++){let w=f+m,S=w,x=w+n+1,D=w+n+2,A=w+1;o.push(S,x,A),o.push(x,D,A)}}this.setIndex(o),this.setAttribute("position",new ut(l,3)),this.setAttribute("normal",new ut(c,3)),this.setAttribute("uv",new ut(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var ar=class i extends $t{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new T,d=new T,p=[],g=[],v=[],m=[];for(let f=0;f<=n;f++){let w=[],S=f/n,x=0;f===0&&a===0?x=.5/t:f===n&&l===Math.PI&&(x=-.5/t);for(let D=0;D<=t;D++){let A=D/t;u.x=-e*Math.cos(s+A*r)*Math.sin(a+S*o),u.y=e*Math.cos(a+S*o),u.z=e*Math.sin(s+A*r)*Math.sin(a+S*o),g.push(u.x,u.y,u.z),d.copy(u).normalize(),v.push(d.x,d.y,d.z),m.push(A+x,1-S),w.push(c++)}h.push(w)}for(let f=0;f<n;f++)for(let w=0;w<t;w++){let S=h[f][w+1],x=h[f][w],D=h[f+1][w],A=h[f+1][w+1];(f!==0||a>0)&&p.push(S,x,A),(f!==n-1||l<Math.PI)&&p.push(x,D,A)}this.setIndex(p),this.setAttribute("position",new ut(g,3)),this.setAttribute("normal",new ut(v,3)),this.setAttribute("uv",new ut(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var $n=class i extends $t{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let a=[],o=[],l=[],c=[],h=new T,u=new T,d=new T;for(let p=0;p<=n;p++)for(let g=0;g<=s;g++){let v=g/s*r,m=p/n*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(v),u.y=(e+t*Math.cos(m))*Math.sin(v),u.z=t*Math.sin(m),o.push(u.x,u.y,u.z),h.x=e*Math.cos(v),h.y=e*Math.sin(v),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(g/s),c.push(p/n)}for(let p=1;p<=n;p++)for(let g=1;g<=s;g++){let v=(s+1)*p+g-1,m=(s+1)*(p-1)+g-1,f=(s+1)*(p-1)+g,w=(s+1)*p+g;a.push(v,m,w),a.push(m,f,w)}this.setIndex(a),this.setAttribute("position",new ut(o,3)),this.setAttribute("normal",new ut(l,3)),this.setAttribute("uv",new ut(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var va=class i extends $t{constructor(e=new fa(new T(-1,-1,0),new T(-1,1,0),new T(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new T,l=new T,c=new Te,h=new T,u=[],d=[],p=[],g=[];v(),this.setIndex(g),this.setAttribute("position",new ut(u,3)),this.setAttribute("normal",new ut(d,3)),this.setAttribute("uv",new ut(p,2));function v(){for(let S=0;S<t;S++)m(S);m(r===!1?t:0),w(),f()}function m(S){h=e.getPointAt(S/t,h);let x=a.normals[S],D=a.binormals[S];for(let A=0;A<=s;A++){let R=A/s*Math.PI*2,I=Math.sin(R),M=-Math.cos(R);l.x=M*x.x+I*D.x,l.y=M*x.y+I*D.y,l.z=M*x.z+I*D.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,u.push(o.x,o.y,o.z)}}function f(){for(let S=1;S<=t;S++)for(let x=1;x<=s;x++){let D=(s+1)*(S-1)+(x-1),A=(s+1)*S+(x-1),R=(s+1)*S+x,I=(s+1)*(S-1)+x;g.push(D,A,I),g.push(A,R,I)}}function w(){for(let S=0;S<=t;S++)for(let x=0;x<=s;x++)c.x=S/t,c.y=x/s,p.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new hv[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var jt=class extends ui{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Ve(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ve(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=gu,this.normalScale=new Te(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ln,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var xa=class extends la{static get type(){return"LineDashedMaterial"}constructor(e){super(),this.isLineDashedMaterial=!0,this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(e)}copy(e){return super.copy(e),this.scale=e.scale,this.dashSize=e.dashSize,this.gapSize=e.gapSize,this}};function Gr(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function uv(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var _s=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Ol=class extends _s{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:jc,endingEnd:jc}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Kc:r=e,o=2*t-n;break;case Qc:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Kc:a=e,l=2*n-t;break;case Qc:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,p=this._weightNext,g=(n-t)/(s-t),v=g*g,m=v*g,f=-d*m+2*d*v-d*g,w=(1+d)*m+(-1.5-2*d)*v+(-.5+d)*g+1,S=(-1-p)*m+(1.5+p)*v+.5*g,x=p*m-p*v;for(let D=0;D!==o;++D)r[D]=f*a[h+D]+w*a[c+D]+S*a[l+D]+x*a[u+D];return r}},Fl=class extends _s{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(s-t),u=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*u+a[l+d]*h;return r}},Bl=class extends _s{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},_n=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Gr(t,this.TimeBufferType),this.values=Gr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Gr(e.times,Array),values:Gr(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Bl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Fl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ol(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Zr:t=this.InterpolantFactoryMethodDiscrete;break;case pl:t=this.InterpolantFactoryMethodLinear;break;case Ja:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Zr;case this.InterpolantFactoryMethodLinear:return pl;case this.InterpolantFactoryMethodSmooth:return Ja}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&uv(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ja,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let u=o*n,d=u-n,p=u+n;for(let g=0;g!==n;++g){let v=t[u+g];if(v!==t[d+g]||v!==t[p+g]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let u=o*n,d=a*n;for(let p=0;p!==n;++p)t[d+p]=t[u+p]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};_n.prototype.TimeBufferType=Float32Array;_n.prototype.ValueBufferType=Float32Array;_n.prototype.DefaultInterpolation=pl;var Ui=class extends _n{constructor(e,t,n){super(e,t,n)}};Ui.prototype.ValueTypeName="bool";Ui.prototype.ValueBufferType=Array;Ui.prototype.DefaultInterpolation=Zr;Ui.prototype.InterpolantFactoryMethodLinear=void 0;Ui.prototype.InterpolantFactoryMethodSmooth=void 0;var Hl=class extends _n{};Hl.prototype.ValueTypeName="color";var Vl=class extends _n{};Vl.prototype.ValueTypeName="number";var Gl=class extends _s{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)xn.slerpFlat(r,0,a,c-o,a,c,l);return r}},ya=class extends _n{InterpolantFactoryMethodLinear(e){return new Gl(this.times,this.values,this.getValueSize(),e)}};ya.prototype.ValueTypeName="quaternion";ya.prototype.InterpolantFactoryMethodSmooth=void 0;var ki=class extends _n{constructor(e,t,n){super(e,t,n)}};ki.prototype.ValueTypeName="string";ki.prototype.ValueBufferType=Array;ki.prototype.DefaultInterpolation=Zr;ki.prototype.InterpolantFactoryMethodLinear=void 0;ki.prototype.InterpolantFactoryMethodSmooth=void 0;var $l=class extends _n{};$l.prototype.ValueTypeName="vector";var Wl=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let p=c[u],g=c[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return g}return null}}},dv=new Wl,ql=class{constructor(e){this.manager=e!==void 0?e:dv,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};ql.DEFAULT_MATERIAL_NAME="__DEFAULT";var or=class extends Gt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ve(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},_a=class extends or{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Gt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ve(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Ro=new _t,jh=new T,Kh=new T,ba=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Te(512,512),this.map=null,this.mapPass=null,this.matrix=new _t,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new sr,this._frameExtents=new Te(1,1),this._viewportCount=1,this._viewports=[new ht(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;jh.setFromMatrixPosition(e.matrixWorld),t.position.copy(jh),Kh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Kh),t.updateMatrixWorld(),Ro.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ro),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ro)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Qh=new _t,Ws=new T,Co=new T,Xl=class extends ba{constructor(){super(new Ut(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Te(4,2),this._viewportCount=6,this._viewports=[new ht(2,1,1,1),new ht(0,1,1,1),new ht(3,1,1,1),new ht(1,1,1,1),new ht(3,0,1,1),new ht(1,0,1,1)],this._cubeDirections=[new T(1,0,0),new T(-1,0,0),new T(0,0,1),new T(0,0,-1),new T(0,1,0),new T(0,-1,0)],this._cubeUps=[new T(0,1,0),new T(0,1,0),new T(0,1,0),new T(0,1,0),new T(0,0,1),new T(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Ws.setFromMatrixPosition(e.matrixWorld),n.position.copy(Ws),Co.copy(n.position),Co.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Co),n.updateMatrixWorld(),s.makeTranslation(-Ws.x,-Ws.y,-Ws.z),Qh.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Qh)}},bs=class extends or{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Xl}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Yl=class extends ba{constructor(){super(new sa(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ma=class extends or{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Gt.DEFAULT_UP),this.updateMatrix(),this.target=new Gt,this.shadow=new Yl}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Sa=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=eu(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=eu();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};function eu(){return performance.now()}var cc="\\[\\]\\.:\\/",fv=new RegExp("["+cc+"]","g"),hc="[^"+cc+"]",pv="[^"+cc.replace("\\.","")+"]",mv=/((?:WC+[\/:])*)/.source.replace("WC",hc),gv=/(WCOD+)?/.source.replace("WCOD",pv),vv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",hc),xv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",hc),yv=new RegExp("^"+mv+gv+vv+xv+"$"),_v=["material","materials","bones","map"],Zl=class{constructor(e,t,n){let s=n||Mt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Mt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(fv,"")}static parseTrackName(e){let t=yv.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);_v.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Mt.Composite=Zl;Mt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Mt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Mt.prototype.GetterByBindingType=[Mt.prototype._getValue_direct,Mt.prototype._getValue_array,Mt.prototype._getValue_arrayElement,Mt.prototype._getValue_toArray];Mt.prototype.SetterByBindingTypeAndVersioning=[[Mt.prototype._setValue_direct,Mt.prototype._setValue_direct_setNeedsUpdate,Mt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Mt.prototype._setValue_array,Mt.prototype._setValue_array_setNeedsUpdate,Mt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Mt.prototype._setValue_arrayElement,Mt.prototype._setValue_arrayElement_setNeedsUpdate,Mt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Mt.prototype._setValue_fromArray,Mt.prototype._setValue_fromArray_setNeedsUpdate,Mt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Fv=new Float32Array(1);var tu=new _t,Ms=class{constructor(e,t,n=0,s=1/0){this.ray=new nr(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new ir,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return tu.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(tu),this}intersectObject(e,t=!0,n=[]){return Jl(e,this,n,t),n.sort(nu),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Jl(e[s],this,n,t);return n.sort(nu),n}};function nu(i,e){return i.distance-e.distance}function Jl(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)Jl(r[a],e,t,!0)}}typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:jl}}));typeof window!="undefined"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=jl);var Ze=(i,e=document)=>e.querySelector(i),It=(i,e=document)=>[...e.querySelectorAll(i)],Ot=(i,e="")=>`<svg class="i${e?" "+e:""}" aria-hidden="true"><use href="#i-${i}"/></svg>`,Au={play:'<path d="M8 5.5v13a.8.8 0 0 0 1.2.7l10.3-6.5a.8.8 0 0 0 0-1.4L9.2 4.8A.8.8 0 0 0 8 5.5z"/>',pause:'<rect x="6.5" y="5" width="3.5" height="14" rx="1"/><rect x="14" y="5" width="3.5" height="14" rx="1"/>',prev:'<path d="M6 5v14"/><path d="M18.5 5.8v12.4a.8.8 0 0 1-1.2.7L9.4 12.7a.8.8 0 0 1 0-1.4l7.9-6.2a.8.8 0 0 1 1.2.7z"/>',next:'<path d="M18 5v14"/><path d="M5.5 5.8v12.4a.8.8 0 0 0 1.2.7l7.9-6.2a.8.8 0 0 0 0-1.4L6.7 5.1a.8.8 0 0 0-1.2.7z"/>',stop:'<rect x="6" y="6" width="12" height="12" rx="2"/>',volume:'<path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z"/><path d="M15.5 9a4 4 0 0 1 0 6M18 6.5a7.5 7.5 0 0 1 0 11"/>',mute:'<path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z"/><path d="m16 9.5 5 5M21 9.5l-5 5"/>',text:'<path d="M14 3H6.5A1.5 1.5 0 0 0 5 4.5v15A1.5 1.5 0 0 0 6.5 21h11a1.5 1.5 0 0 0 1.5-1.5V8z"/><path d="M14 3v5h5M8.5 12.5h7M8.5 16h7M8.5 9h3"/>',gear:'<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>',overview:'<path d="M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5"/><path d="m12 7.5 4 2.2v4.6L12 16.5l-4-2.2V9.7z"/><path d="M8 9.7l4 2.3 4-2.3M12 12v4.5"/>',close:'<path d="M6 6l12 12M18 6 6 18"/>',back:'<path d="m15 5-7 7 7 7"/>',forward:'<path d="m9 5 7 7-7 7"/>',camera:'<rect x="2.5" y="7" width="13" height="10" rx="2"/><path d="m15.5 10.5 6-3.5v10l-6-3.5z"/>',fullscreen:'<path d="M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5"/>',menu:'<path d="M4 7h16M4 12h16M4 17h16"/>',more:'<circle cx="5" cy="12" r="1.2"/><circle cx="12" cy="12" r="1.2"/><circle cx="19" cy="12" r="1.2"/>',check:'<path d="m5 12.5 4.5 4.5L19 7.5"/>',x:'<circle cx="12" cy="12" r="9"/><path d="m9 9 6 6M15 9l-6 6"/>',help:'<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .9-1 1.6v.6"/><path d="M12 17h.01"/>',replay:'<path d="M4 12a8 8 0 1 0 2.4-5.7"/><path d="M4 4.5v4h4"/>',search:'<circle cx="10.5" cy="10.5" r="6"/><path d="m15 15 5 5"/>',gamepad:'<path d="M7 7h10a5 5 0 0 1 4.8 6.3l-.9 3.5a2.2 2.2 0 0 1-3.8.9L15.5 16h-7l-1.6 1.7a2.2 2.2 0 0 1-3.8-.9l-.9-3.5A5 5 0 0 1 7 7z"/><path d="M7.5 10v4M5.5 12h4"/><path d="M15.5 11h.01M17.5 13h.01"/>',warning:'<path d="M10.3 4.2 2.6 17.5A2 2 0 0 0 4.3 20.5h15.4a2 2 0 0 0 1.7-3L13.7 4.2a2 2 0 0 0-3.4 0z"/><path d="M12 9.5v4.5M12 17h.01"/>',phone:'<rect x="7" y="2.5" width="10" height="19" rx="2.5"/><path d="M11 18.5h2"/>',book:'<path d="M12 6.5C10.2 5 7.6 4.3 4 4.3v13.5c3.6 0 6.2.7 8 2.2 1.8-1.5 4.4-2.2 8-2.2V4.3c-3.6 0-6.2.7-8 2.2z"/><path d="M12 6.5V20"/>',grid:'<rect x="3.5" y="3.5" width="7" height="7" rx="2"/><rect x="13.5" y="3.5" width="7" height="7" rx="2"/><rect x="3.5" y="13.5" width="7" height="7" rx="2"/><circle cx="17" cy="17" r="3.5"/>',group:'<circle cx="12" cy="7.5" r="3"/><circle cx="5" cy="10" r="2.3"/><circle cx="19" cy="10" r="2.3"/><path d="M7 20c0-3.3 2.2-5.6 5-5.6s5 2.3 5 5.6M1.5 19c0-2.6 1.5-4.4 3.5-4.4 1 0 1.8.3 2.5.9M22.5 19c0-2.6-1.5-4.4-3.5-4.4-1 0-1.8.3-2.5.9"/>',size:'<path d="M3 19 8 5l5 14M4.8 14.5h6.4M14 19l3.5-9 3.5 9M15.2 16h4.6"/>'},dc='<svg class="talk-ico i" viewBox="0 0 24 24" aria-hidden="true"><circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c0-3.6 2.9-6 6.5-6s6.5 2.4 6.5 6"/><path class="talk-w1" d="M16.5 6.5a3.5 3.5 0 0 1 0 4"/><path class="talk-w2" d="M19 4.5a7 7 0 0 1 0 8"/></svg>';function bv(){if(Ze("#i-play"))return;let e=document.createElementNS("http://www.w3.org/2000/svg","svg");e.setAttribute("width","0"),e.setAttribute("height","0"),e.setAttribute("aria-hidden","true"),e.style.position="absolute",e.innerHTML=Object.entries(Au).map(([t,n])=>`<symbol id="i-${t}" viewBox="0 0 24 24">${n}</symbol>`).join(""),document.body.prepend(e)}function Mv(){let i=(e,t)=>It(e).forEach(n=>{let s=n.querySelector("svg");s&&(s.outerHTML=Ot(t))});It("svg.talk-ico:not(.i)").forEach(e=>{e.outerHTML=dc}),i(".nci-prev, #nc-prev","prev"),i(".nci-next, #nc-next","next"),i(".nci-stop, #nc-stop","stop"),i(".narr-text-btn","text"),i(".gear-btn","gear"),It(".nci-toggle, #nc-toggle").forEach(e=>{It("svg",e).forEach(t=>t.remove()),e.insertAdjacentHTML("afterbegin",Ot("pause","i-pause")+Ot("play","i-play"))}),It("svg.nci-vol-ico").forEach(e=>{e.outerHTML='<svg class="nci-vol-ico i" aria-hidden="true"><use href="#i-volume"/></svg>'})}var Sv={"\u25C0":"back","\u25B6":"play","\u23F8":"pause","\u21BA":"replay","\u21BB":"replay","\u{1F3A5}":"camera","\u{1F50A}":"volume","\u{1F507}":"mute","\u{1F4E2}":"volume","\u2714":"check","\u2716":"x","\u{1F3AE}":"gamepad","\u{1F50D}":"search"};function Tu(i){for(let e of[...i.childNodes]){if(e.nodeType!==3)continue;let t=e.nodeValue,n="",s="",r=t.match(/^(\s*)(◀|▶|⏸|↺|↻|🎥|🔊|🔇|📢|✔|✖|🎮|🔍)\uFE0F?\s*/u);r&&(n=Sv[r[2]],t=t.slice(r[0].length));let a=t.match(/\s*▶\s*$/);if(a&&(s="forward",t=t.slice(0,a.index)),!n&&!s)continue;let o=document.createElement("span");o.innerHTML=(n?Ot(n):"")+(n&&t?" ":"");let l=[...o.childNodes];if(t&&l.push(document.createTextNode(t)),s){let c=document.createElement("span");c.innerHTML=(t?" ":"")+Ot(s),l.push(...c.childNodes)}e.replaceWith(...l)}}function uc(i){if(i.nodeType!==1&&(i=i.parentElement),!i)return;let e=i.closest("button");e&&Tu(e),i.querySelectorAll&&i.querySelectorAll("button").forEach(Tu)}function Ru(i,e){bv(),Mv(),uc(document.body),new MutationObserver(C=>{for(let P of C)P.type==="characterData"?uc(P.target):P.addedNodes.forEach(F=>{(F.nodeType===1||F.parentElement&&F.parentElement.closest("button"))&&uc(F)})}).observe(document.body,{subtree:!0,childList:!0,characterData:!0});let t=document.body,n=Ze("#side-nav"),s=Ze("#nav-tabs"),r=Ze("#nav-toggle");r.insertAdjacentHTML("afterend",`<button type="button" class="ab-title" title="Revenir en haut de la page"><small class="ab-kicker">${e.kicker}</small><b class="ab-sec"></b></button>
    <div class="ab-prog" role="progressbar" aria-label="Progression dans la formation" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0"><i></i></div>
    <div class="ab-actions"><button type="button" class="ab-btn ab-voice off" data-act="voice" aria-pressed="false" aria-label="Narration" title="Narration : activer ou couper la voix">${dc}</button><button type="button" class="ab-btn ab-more" id="ab-more" aria-haspopup="dialog" aria-controls="m-sheet" aria-expanded="false" aria-label="Options : narration, taille du texte, mode" title="Options : narration, taille du texte, mode">${Ot("more")}</button></div>`),s.setAttribute("aria-label","Sections de la formation"),s.insertAdjacentHTML("afterbegin",`<div class="nd-grip" aria-hidden="true"></div><div class="nd-head"><h2 class="nd-h">Parcours de formation</h2><button type="button" class="nd-close" data-nav-close aria-label="Fermer le parcours">${Ot("close")}</button></div><p class="nd-title">${e.title||""}</p>`),s.insertAdjacentHTML("beforeend",'<div class="nd-foot"><small>Formation offerte par</small><img src="assets/logo-sae.webp" width="540" height="106" loading="lazy" decoding="async" alt="Service aux entreprises Kamouraska\u2013Rivi\xE8re-du-Loup (SAE)"></div>');let a=(()=>{let C=Ze(`.tabs button[data-tab="${e.machine}"] .ico`);return C?C.innerHTML:Ot("gear")})(),o=(()=>{let C=Ze(`.tabs button[data-tab="${e.practice}"] .ico`);return C?C.innerHTML:Ot("gamepad")})(),l=(()=>{let C=Ze('.tabs button[data-tab="home"] .ico');return C?C.innerHTML:""})(),c=C=>`<svg class="sec-ico" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${Au[C]}</svg>`;t.insertAdjacentHTML("beforeend",`<div id="narr-dock" class="narr-dock" role="toolbar" aria-label="Narration"></div>
<div id="m-scrim" class="m-scrim" aria-hidden="true"></div>
<div id="m-sheet" class="m-sheet" role="dialog" aria-modal="true" aria-labelledby="ms-title" hidden>
  <div class="ms-grip" aria-hidden="true"></div>
  <header class="ms-head"><h2 id="ms-title">Options</h2><button type="button" class="ms-close" data-sheet-close>OK</button></header>
  <div class="ms-group">
    <button type="button" class="ms-row ms-voice" data-act="voice" role="switch" aria-checked="false"><span class="ms-ico ms-ico-talk">${dc}</span><span class="ms-lab">Narration<small>Une voix lit les pages et les diapositives.</small></span><i class="ms-switch" aria-hidden="true"></i></button>
    <button type="button" class="ms-row" data-act="narr-text" data-sheet-close><span class="ms-ico">${Ot("text")}</span><span class="ms-lab">Texte de la narration<small>Lisez le texte \xE0 votre rythme.</small></span>${Ot("forward","ms-chev")}</button>
  </div>
  <div class="ms-group">
    <div class="ms-row ms-font"><span class="ms-ico">${Ot("size")}</span><span class="ms-lab">Taille du texte</span><span class="ms-step" role="group" aria-label="Taille du texte"><button type="button" class="ms-a ms-a-down" data-act="font-down" aria-label="Texte plus petit">A\u2212</button><button type="button" class="ms-pct" data-act="font-reset" aria-label="Taille du texte : revenir \xE0 la taille automatique">100&nbsp;%</button><button type="button" class="ms-a ms-a-up" data-act="font-up" aria-label="Texte plus gros">A+</button></span></div>
    <button type="button" class="ms-row ms-mode" data-act="mode-toggle"><span class="ms-ico">${Ot("group")}</span><span class="ms-lab">Mode d'utilisation<small class="ms-mode-sub"></small></span><b class="ms-val"></b></button>
  </div>
  <div class="ms-group">
    <button type="button" class="ms-row" data-goto="help" data-sheet-close><span class="ms-ico">${Ot("gear")}</span><span class="ms-lab">R\xE9glages et aide<small>Narration, son, manette, progression, aide.</small></span>${Ot("forward","ms-chev")}</button>
  </div>
  <p class="ms-ver">Version <span class="app-version">${(Ze(".app-version")||{}).textContent||""}</span></p>
</div>
<nav id="m-tabbar" class="m-tabbar" aria-label="Navigation principale">
  <button type="button" data-tb="home">${l}<span>Accueil</span></button>
  <button type="button" data-tb="cours" aria-haspopup="dialog" aria-controls="nav-tabs">${c("book")}<span>Cours</span></button>
  <button type="button" data-tb="${e.machine}">${a}<span>${e.machineLabel}</span></button>
  <button type="button" data-tb="${e.practice}">${o}<span>Pratique</span></button>
  <button type="button" data-tb="help">${c("grid")}<span>Plus</span></button>
</nav>`);let h=Ze("#m-sheet"),u=Ze("#ab-more"),d=Ze("#narr-dock"),p=Ze("#nc-inline"),g=p?{parent:p.parentNode,next:p.nextSibling}:null,v=()=>matchMedia("(prefers-reduced-motion: reduce)").matches,m=()=>{let C=Ze(".menu-main");C&&i.mode==="menu"&&C.scrollTo({top:0,behavior:v()?"auto":"smooth"})},f=C=>{t.classList.toggle("nav-open",C),r.setAttribute("aria-expanded",String(C)),C&&(s.tabIndex=-1,s.focus({preventScroll:!0}))},w=C=>{let P=t.classList.contains("sheet-open");t.classList.toggle("sheet-open",C),h.hidden=!C,u.setAttribute("aria-expanded",String(C)),C?(S(),h.tabIndex=-1,h.focus({preventScroll:!0})):P&&h.contains(document.activeElement)&&u.focus({preventScroll:!0})};if(i.setNavOpen){let C=i.setNavOpen.bind(i);i.setNavOpen=P=>{C(P),f(P)}}function S(){let C=innerWidth<=800||t.classList.contains("mobile");t.classList.contains("phone-ui")!==C&&t.classList.toggle("phone-ui",C);let P=Ze(".tabs button[data-tab].active"),F=Ze(".ab-sec",n),W=Ze(".ab-kicker",n);if(P){let xe=(Ze(".step-n",P)||{}).textContent||"",U=[...P.childNodes].filter(Ge=>Ge.nodeType===3).map(Ge=>Ge.textContent).join("").trim(),Zt=It(".tabs button[data-tab] .step-n").filter(Ge=>/\d/.test(Ge.textContent)).length;F.textContent!==U&&(F.textContent=U);let Ye=xe?`\xC9tape ${xe} sur ${Zt}`:e.kicker;W.textContent!==Ye&&(W.textContent=Ye)}else i.currentTab==="help"&&F.textContent!=="Outils et r\xE9glages"&&(F.textContent="Outils et r\xE9glages",W.textContent=e.kicker);let H=It(".tabs button[data-tab]").filter(xe=>xe.dataset.tab!=="home"),Z=H.length?Math.round(100*H.filter(xe=>xe.classList.contains("visited")).length/H.length):0,V=Ze(".ab-prog",n);V.getAttribute("aria-valuenow")!==String(Z)&&(V.setAttribute("aria-valuenow",String(Z)),V.firstElementChild.style.width=`${Z}%`);let ne=P?P.dataset.tab:i.currentTab,oe=ne==="home"||ne===e.machine||ne==="help"?ne:e.practiceTabs.includes(ne)?e.practice:"cours";It("#m-tabbar [data-tb]").forEach(xe=>{let U=xe.dataset.tb===oe;xe.classList.contains("on")!==U&&(xe.classList.toggle("on",U),U?xe.setAttribute("aria-current","page"):xe.removeAttribute("aria-current"))});let Me=Ze("#voice-btn"),Ne=Me?!Me.classList.contains("off"):!1;It(".ab-voice").forEach(xe=>{xe.classList.contains("off")===Ne&&(xe.classList.toggle("off",!Ne),xe.setAttribute("aria-pressed",String(Ne)))}),It(".ms-voice").forEach(xe=>{xe.getAttribute("aria-checked")!==String(Ne)&&xe.setAttribute("aria-checked",String(Ne))});let st=Ze("#mode-badge"),X=st?/Individuel/.test(st.textContent):!1,Q=X?"Individuel":"En classe",ve=X?"L'\xE9l\xE8ve ouvre les \xE9tapes dans l'ordre.":"Toutes les \xE9tapes sont ouvertes.";It(".ms-mode .ms-val").forEach(xe=>{xe.textContent!==Q&&(xe.textContent=Q)}),It(".ms-mode .ms-mode-sub").forEach(xe=>{xe.textContent!==ve&&(xe.textContent=ve)});let ie=Ze("#menu .tt-pct");ie&&It(".ms-pct").forEach(xe=>{xe.innerHTML!==ie.innerHTML&&(xe.innerHTML=ie.innerHTML)});let Re=Ze("#menu .tt-a-down"),Ie=Ze("#menu .tt-a-up");It(".ms-a-down").forEach(xe=>{Re&&xe.disabled!==Re.disabled&&(xe.disabled=Re.disabled)}),It(".ms-a-up").forEach(xe=>{Ie&&xe.disabled!==Ie.disabled&&(xe.disabled=Ie.disabled)});let Oe=!1,ft=Ze(".menu-main"),je=Ze("#menu");if(C&&i.mode==="menu"&&je&&!je.classList.contains("hidden")&&ft){let xe=Ze(".menu-main > .tab.active .tab-title, .menu-main > .tab.active h2");xe&&xe.offsetParent!==null&&(Oe=xe.getBoundingClientRect().bottom>ft.getBoundingClientRect().top+2)}t.classList.contains("ab-top")!==Oe&&t.classList.toggle("ab-top",Oe),x(C)}function x(C){if(!p)return;let P=i.mode==="menu"&&!Ze("#menu").classList.contains("hidden"),F=C?Ze(".ab-actions",n):P?g.parent:d,W=!p.classList.contains("hidden");d.classList.contains("on")!==(F===d&&W)&&d.classList.toggle("on",F===d&&W),p.parentNode!==F&&(F===g.parent?F.insertBefore(p,g.next):F.insertBefore(p,F.firstChild));let H=p.classList.contains("paused");if(It(".voice-btn, .ab-voice").forEach(Z=>{let V=W&&!H;Z.classList.contains("speaking")!==V&&Z.classList.toggle("speaking",V)}),F===d&&W){let Z="",V=Ze("#xp-right");if(i.mode==="explore"&&V&&V.offsetParent!==null){let ne=V.getBoundingClientRect(),oe=d.getBoundingClientRect();ne.width>0&&ne.top<oe.bottom+6&&ne.left<oe.right+6&&ne.right>oe.left-6&&(Z=`${Math.round(innerWidth-ne.left+12)}px`)}d.style.right!==Z&&(d.style.right=Z)}}let D=0,A=()=>{D||(D=requestAnimationFrame(()=>{D=0,S()}))},R=new MutationObserver(A);R.observe(t,{subtree:!0,attributes:!0,attributeFilter:["class","hidden","disabled"]});let I=Ze("#menu .top-tools");I&&R.observe(I,{subtree:!0,childList:!0,characterData:!0}),addEventListener("resize",A);let M=Ze(".menu-main");M&&M.addEventListener("scroll",A,{passive:!0}),It("[data-nav-close]").forEach(C=>C.addEventListener("click",()=>i.setNavOpen?i.setNavOpen(!1):f(!1))),u.addEventListener("click",C=>{C.stopPropagation(),f(!1),w(!t.classList.contains("sheet-open"))}),Ze("#m-scrim").addEventListener("click",()=>{i.setNavOpen?i.setNavOpen(!1):f(!1),w(!1)}),It("[data-sheet-close]",h).forEach(C=>C.addEventListener("click",()=>w(!1))),document.addEventListener("keydown",C=>{C.key==="Escape"&&t.classList.contains("sheet-open")&&(C.stopPropagation(),w(!1))},!0),Ze(".ab-title",n).addEventListener("click",m),It("#m-tabbar [data-tb]").forEach(C=>C.addEventListener("click",P=>{P.stopPropagation(),w(!1);let F=C.dataset.tb;if(F==="cours"){let W=!t.classList.contains("nav-open");i.setNavOpen?i.setNavOpen(W):f(W);return}if(i.setNavOpen?i.setNavOpen(!1):f(!1),F===i.currentTab&&i.mode==="menu"){m();return}i.selectTab(F)}));let _=(C,P,F)=>{let W=null,H=0;P.style.touchAction="none",P.addEventListener("pointerdown",V=>{V.target.closest("button")||V.button>0||(W=V.clientY,H=0,C.style.transition="none",P.setPointerCapture(V.pointerId))}),P.addEventListener("pointermove",V=>{W!=null&&(H=Math.max(0,V.clientY-W),C.style.transform=`translateY(${H}px)`)});let Z=()=>{W!=null&&(W=null,C.style.transition="",C.style.transform="",H>70&&F())};P.addEventListener("pointerup",Z),P.addEventListener("pointercancel",Z)},L=()=>i.setNavOpen?i.setNavOpen(!1):f(!1);if(_(h,Ze(".ms-grip",h),()=>w(!1)),_(h,Ze(".ms-head",h),()=>w(!1)),_(s,Ze(".nd-grip",s),L),_(s,Ze(".nd-head",s),L),M&&e.slide){let C=null,P=null;M.addEventListener("touchstart",W=>{P=W.target.closest(".sec-slide");let H=W.touches.length===1?W.touches[0].clientX:-1;C=P&&H>24&&H<innerWidth-24&&!W.target.closest("button, a, input, select")?{x:H,y:W.touches[0].clientY,dir:null}:null},{passive:!0}),M.addEventListener("touchmove",W=>{if(!C||W.touches.length!==1)return;let H=W.touches[0].clientX-C.x,Z=W.touches[0].clientY-C.y;!C.dir&&Math.hypot(H,Z)>8&&(C.dir=Math.abs(H)>Math.abs(Z)?"x":"y"),!(C.dir!=="x"||v())&&(P.style.transition="none",P.style.transform=`translateX(${H}px)`)},{passive:!0});let F=W=>{if(!C)return;let H=W.changedTouches&&W.changedTouches[0],Z=H?H.clientX-C.x:0,V=H?H.clientY-C.y:0;C=null,P.style.transition=v()?"":"transform .22s cubic-bezier(.2, .8, .2, 1)",P.style.transform="",Math.abs(Z)>=50&&Math.abs(Z)>=1.5*Math.abs(V)&&e.slide(Z<0?1:-1)};M.addEventListener("touchend",F,{passive:!0}),M.addEventListener("touchcancel",F,{passive:!0})}return S(),{sync:S,setSheet:w}}var Aa=class extends ys{constructor(){super();let e=new qe;e.deleteAttribute("uv");let t=new jt({side:Vt}),n=new jt,s=new bs(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new he(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let a=new he(e,n);a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),this.add(a);let o=new he(e,n);o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),this.add(o);let l=new he(e,n);l.position.set(6.167,.857,7.803),l.rotation.set(0,.561,0),l.scale.set(3.927,6.285,3.687),this.add(l);let c=new he(e,n);c.position.set(-2.017,.018,6.124),c.rotation.set(0,.333,0),c.scale.set(2.002,4.566,2.064),this.add(c);let h=new he(e,n);h.position.set(2.291,-.756,-2.621),h.rotation.set(0,-.286,0),h.scale.set(1.546,1.552,1.496),this.add(h);let u=new he(e,n);u.position.set(-2.193,-.369,-5.547),u.rotation.set(0,.516,0),u.scale.set(3.875,3.487,2.986),this.add(u);let d=new he(e,As(50));d.position.set(-16.116,14.37,8.208),d.scale.set(.1,2.428,2.739),this.add(d);let p=new he(e,As(50));p.position.set(-16.109,18.021,-8.207),p.scale.set(.1,2.425,2.751),this.add(p);let g=new he(e,As(17));g.position.set(14.904,12.198,-1.832),g.scale.set(.15,4.265,6.331),this.add(g);let v=new he(e,As(43));v.position.set(-.462,8.89,14.52),v.scale.set(4.38,5.441,.088),this.add(v);let m=new he(e,As(20));m.position.set(3.235,11.486,-12.541),m.scale.set(2.5,2,.1),this.add(m);let f=new he(e,As(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function As(i){let e=new Ct;return e.color.setScalar(i),e}var fc="0.5.0";var gt=8,Ue=9,Ke=21,fi=9.65,An=.55,Ca=7.45,Cu=8,pc=7.6,mc=19.2,et={yellow:15906565,steel:9278619,dark:2830390,black:1447963,red:12986408,blue:2056127,orange:16742938,white:16053488,rail:5988712};function Wn(i,{w:e=512,h:t=256,bg:n="#fbfaf7",fg:s="#16181b",border:r="#16181b",font:a="Barlow Condensed, Arial Narrow, sans-serif",sizes:o=null}={}){let l=document.createElement("canvas");l.width=e,l.height=t;let c=l.getContext("2d");c.fillStyle=n,c.fillRect(0,0,e,t),r&&(c.strokeStyle=r,c.lineWidth=Math.max(6,e/60),c.strokeRect(c.lineWidth/2,c.lineWidth/2,e-c.lineWidth,t-c.lineWidth)),c.fillStyle=s,c.textAlign="center",c.textBaseline="middle";let h=i.length;i.forEach((d,p)=>{let g=o?o[p]:t/(h+.8);c.font=`700 ${g}px ${a}`,c.fillText(d,e/2,t/(h+1)*(p+1)+0)});let u=new di(l);return u.userData.lines=i,u.colorSpace=zt,u.anisotropy=4,u}var Ra=class{constructor(e){this.scene=e,this.parts={},this.root=new Et,e.add(this.root),this.buildRunway(),this.buildBridge(),this.buildTrolley(),this.buildHook(),this.buildPendant(),this.buildRig(),this.ropes=[];for(let n=0;n<4;n++){let s=new he(new Tn(.014,.014,1,6),this.mat(et.steel,"cable",{metalness:.8,roughness:.35}));s.castShadow=!0,this.scene.add(s),this.reg("cable",s),this.ropes.push(s)}let t=this.spot=new he(new pa(.32,32),new Ct({color:2784255,transparent:!0,opacity:.55,depthWrite:!1}));t.rotation.x=-Math.PI/2,t.position.y=.025,e.add(t),this.reg("gyrophare",t),this.state={x:0,z:0,hookY:5,swingX:0,swingZ:0},this.beaconOn=!1,this.update(this.state,0)}mat(e,t,n={}){var s,r,a,o;return new jt({color:e,roughness:(s=n.roughness)!=null?s:.55,metalness:(r=n.metalness)!=null?r:.35,map:n.map||null,transparent:!!n.transparent,emissive:(a=n.emissive)!=null?a:0,emissiveIntensity:(o=n.ei)!=null?o:1})}reg(e,...t){(this.parts[e]=this.parts[e]||[]).push(...t)}box(e,t,n,s,r,a,o=0,l=0,c=0,h={}){let u=new he(new qe(e,t,n),this.mat(s,r,h));return u.position.set(o,l,c),u.castShadow=h.shadow!==!1,u.receiveShadow=!0,a.add(u),r&&this.reg(r,u),u}cyl(e,t,n,s,r,a,o,l,c="y",h={}){var d;let u=new he(new Tn((d=h.r2)!=null?d:e,e,t,h.seg||20),this.mat(n,s,h));return c==="x"&&(u.rotation.z=Math.PI/2),c==="z"&&(u.rotation.x=Math.PI/2),u.position.set(a,o,l),u.castShadow=!0,u.receiveShadow=!0,r.add(u),s&&this.reg(s,u),u}label(e,t,n,s,r,a,o,l=0,c=null){let h=new he(new Rt(n,s),new jt({map:t,roughness:.7,metalness:0}));return h.position.set(r,a,o),h.rotation.y=l,e.add(h),c&&this.reg(c,h),h}buildRunway(){let e=this.runway=new Et;this.root.add(e);for(let t of[-1,1]){this.box(2*Ke+1.2,.55,.36,et.dark,"chemin",e,0,gt-.43,t*Ue),this.box(2*Ke+1.2,.12,.08,et.rail,"chemin",e,0,gt-.08,t*Ue,{metalness:.8,roughness:.3});for(let n of[-1,1])this.box(.25,.4,.4,et.red,"butoirs",e,n*(Ke+.3),gt+.1,t*Ue)}for(let t=0;t<3;t++)this.box(2*Ke,.03,.03,t===0?14263296:et.red,"collecteur",e,0,gt-.85-t*.09,-Ue-.32,{shadow:!1});for(let t=-Ke;t<=Ke;t+=3)this.box(.04,.3,.3,et.dark,"collecteur",e,t,gt-.9,-Ue-.2,{shadow:!1})}buildBridge(){let e=this.bridge=new Et;this.root.add(e);for(let o of[-1,1])this.box(.36,1,2*Ue+.4,et.yellow,"poutre",e,o*.56,gt+.8,0),this.box(.08,.08,2*Ue-.2,et.rail,"poutre",e,o*.56,gt+1.34,0,{metalness:.8});for(let o of[-1,1]){this.box(3.2,.5,.42,et.yellow,"sommier",e,0,gt+.38,o*Ue),this.box(3.2,.08,.5,et.dark,"sommier",e,0,gt+.66,o*Ue);for(let l of[-1,1])this.cyl(.2,.48,et.dark,"galets",e,l*1.2,gt+.2,o*Ue,"z",{metalness:.7}),this.cyl(.11,.3,et.black,"butoirs",e,l*1.75,gt+.38,o*Ue,"x",{roughness:.9,metalness:0});this.cyl(.13,.35,4026293,"galets",e,.9,gt+.4,o*(Ue-.42),"z")}let t=Wn(["CHARGE NOMINALE","5 t"],{w:512,h:300,sizes:[44,150]});for(let o of[-1,1])this.label(e,t,1.5,.88,o*.745,gt+.8,0,o>0?Math.PI/2:-Math.PI/2,"plaque");let n=(o,l=384)=>Wn([o],{w:l,h:256,bg:"#16181b",fg:"#f2b705",border:"#f2b705",sizes:[150]}),s={Er:n("E \u2192"),El:n("\u2190 E"),Or:n("O \u2192"),Ol:n("\u2190 O")};this.label(e,s.El,1.2,.8,.745,gt+.8,6.5,Math.PI/2,"marques"),this.label(e,s.Or,1.2,.8,.745,gt+.8,-6.5,Math.PI/2,"marques"),this.label(e,s.Er,1.2,.8,-.745,gt+.8,6.5,-Math.PI/2,"marques"),this.label(e,s.Ol,1.2,.8,-.745,gt+.8,-6.5,-Math.PI/2,"marques");let r=n("N",256),a=n("S",256);for(let o of[-1,1])this.label(e,r,.42,.42,1.56,gt+.92,o*Ue,Math.PI/2,"marques"),this.label(e,a,.42,.42,-1.56,gt+.92,o*Ue,-Math.PI/2,"marques");this.cyl(.07,.2,et.red,"klaxon",e,-.9,gt+.75,Ue-.2,"x",{r2:.13}),this.festoon=[];for(let o=0;o<7;o++){let l=new Et;this.box(.12,.08,.14,et.dark,"feston",l,0,0,0);let c=new he(new $n(.3,.025,6,20,Math.PI),this.mat(et.black,"feston",{roughness:.9,metalness:0}));c.rotation.z=Math.PI,c.rotation.y=Math.PI/2,c.position.set(0,-.02,.3),l.add(c),this.reg("feston",c),l.position.set(-.85,gt+1.25,0),e.add(l),this.festoon.push(l)}this.box(.03,.03,2*Ue,et.dark,"feston",e,-.85,gt+1.31,0)}buildTrolley(){let e=this.trolley=new Et;this.bridge.add(e);let t=gt+1.38;this.box(1.7,.16,1.5,et.yellow,"chariot",e,0,t+.1,0);for(let n of[-1,1])for(let s of[-1,1])this.cyl(.11,.08,et.dark,"chariot",e,n*.56,t+.04,s*.55,"x");this.drum=this.cyl(.25,.95,10133928,"tambour",e,0,t+.5,0,"z",{metalness:.75,roughness:.3});for(let n=-4;n<=4;n++)this.cyl(.255,.012,6054505,"tambour",e,0,t+.5,n*.1,"z",{metalness:.7});this.cyl(.21,.55,4026293,"palan",e,0,t+.5,.82,"z"),this.box(.5,.5,.25,et.dark,"palan",e,0,t+.45,-.68),this.cyl(.16,.12,7024431,"palan",e,0,t+.5,1.13,"z");for(let n of[-1,1])this.box(.6,.55,.06,et.yellow,"palan",e,0,t+.43,n*.5);this.box(.16,.16,.12,et.red,"fdc",e,.42,t+.28,-.3),this.fdcArm=this.box(.03,.03,.4,et.dark,"fdc",e,.42,t+.17,-.1),this.box(.08,.08,.08,et.dark,"fdc",e,.42,t+.08,.1),this.beacon=this.cyl(.08,.14,et.orange,"gyrophare",e,-.6,t+.28,.55,"y",{emissive:0,transparent:!0}),this.beaconLight=new bs(16747050,0,6),this.beaconLight.position.set(-.6,t+.45,.55),e.add(this.beaconLight),this.pivotY=fi}buildHook(){let e=this.hookBlock=new Et;this.scene.add(e),this.box(.5,.42,.26,et.yellow,"bloc",e,0,An,0);for(let n of[-.12,.12])this.cyl(.17,.05,10133928,"bloc",e,n,An+.08,0,"x",{metalness:.7});this.box(.3,.05,.14,et.dark,"bloc",e,0,An-.24,0),this.cyl(.035,.22,et.dark,"crochet",e,0,.2,0,"y",{metalness:.6});let t=new he(new $n(.11,.04,10,24,Math.PI*1.45),this.mat(et.dark,"crochet",{metalness:.6,roughness:.35}));t.position.set(0,.1,0),t.rotation.z=Math.PI*.78,t.castShadow=!0,e.add(t),this.reg("crochet",t),this.latch=this.box(.018,.16,.05,et.yellow,"linguet",e,.075,.13,0),this.latch.rotation.z=-.55}buildPendant(){let e=this.pendant=new Et;this.trolley.add(e);let t=gt+1.3,n=1.35;this.pendantCable=this.cyl(.012,t-n,et.black,"boite",e,0,(t+n)/2,0,"y",{roughness:.9,metalness:0}),this.pendantBox=this.box(.16,.42,.1,et.yellow,"boite",e,0,n-.2,0),this.cyl(.04,.04,et.red,"urgence",e,0,n-.06,.06,"z",{r2:.045});let s=[["\u25B2","\u25BC"],["N","S"],["O","E"],["MARCHE","KLAXON"]],r=[["up","down"],["n","s"],["o","e"],["on","horn"]];this.pendantButtons={},s.forEach((a,o)=>a.forEach((l,c)=>{let h=c?1:-1,u=Wn([l],{w:128,h:128,bg:o===3&&!c?"#1f7a45":"#16181b",fg:"#f2f2f2",border:null,sizes:[o===3?27:96]}),d=Array.from({length:6},(g,v)=>new jt(v===4?{map:u,roughness:.6}:{color:et.black,roughness:.6})),p=new he(new qe(.045,.045,.02),d);p.position.set(h*.035,n-.15-o*.065,.055),e.add(p),this.reg("boite",p),this.pendantButtons[r[o][c]]=p})),e.position.set(1,0,.75),e.rotation.y=-Math.PI/2}buildRig(e=-2.65){let t=this.rig=new Et;t.visible=!1,this.scene.add(t);let n=this.mat(8160138,"chaine",{metalness:.75,roughness:.35}),s=new $n(.032,.009,6,12),r=(x,D,A,R,I,M)=>{let _=new he(x,D);return _.position.set(R,I,M),_.castShadow=!0,t.add(_),this.reg(A,_),_},a=r(new $n(.085,.018,8,20),n,"chaine",0,.02,0);a.rotation.y=Math.PI/2;let o=-.95,l=.6;for(let x of[-1,1]){let D=new T(0,-.06,x*.03),R=new T(0,o+.22,x*l).clone().sub(D),I=Math.round(R.length()/.055),M=new xn().setFromUnitVectors(new T(0,1,0),R.clone().normalize());for(let _=0;_<=I;_++){let L=r(s,n,"chaine",0,0,0);L.position.copy(D).addScaledVector(R,_/I),L.quaternion.copy(M).multiply(new xn().setFromEuler(new ln(0,_%2?Math.PI/2:0,Math.PI/2))),L.scale.set(1.35,.8,1)}}let c=this.mat(14242590,"palonnier",{metalness:.3});r(new qe(.12,.16,1.7),c,"palonnier",0,o,0);for(let x of[-1,1])r(new qe(.03,.12,.12),c,"palonnier",0,o+.13,x*l),r(new qe(.03,.12,.12),c,"palonnier",0,o-.13,x*.75);let h=this.mat(12107460,"manille",{metalness:.7,roughness:.3}),u=new $n(.045,.012,8,16,Math.PI),d=new Tn(.012,.012,.11,10);for(let[x,D,A]of[[o+.19,-l,1],[o+.19,l,1],[o-.19,-.75,-1],[o-.19,.75,-1]]){let R=r(u,h,"manille",0,x,D);R.rotation.y=Math.PI/2,A<0&&(R.rotation.z=Math.PI);let I=r(d,h,"manille",0,x-A*.005,D);I.rotation.z=Math.PI/2}let p=.9,g=.7,v=o-.75,m=v-g/2,f=new he(new qe(p,g,1.8),new jt({color:13214058,roughness:.85}));f.position.set(0,m,0),f.castShadow=!0,t.add(f);let w=this.mat(3050298,"elingue",{roughness:.9,metalness:0});for(let x of[-1,1]){let D=x*.75,A=new T(0,o-.24,D);for(let R of[-1,1]){let I=new T(R*(p/2+.008),v,D),M=I.clone().sub(A),_=r(new qe(.014,M.length(),.07),w,"elingue",0,0,0);_.position.copy(A).addScaledVector(M,.5),_.quaternion.setFromUnitVectors(new T(0,1,0),M.normalize()),r(new qe(.014,g,.07),w,"elingue",R*(p/2+.008),m,D)}r(new qe(p+.03,.014,.07),w,"elingue",0,v-g-.008,D),r(new qe(.004,.07,.05),this.mat(16053488,"elingue"),"elingue",-p/2-.018,v-.18,D)}let S=[new T(-p/2,m-.1,-.9),new T(-.8,m-.25,-1.2),new T(-1.3,e+.15,-1.5),new T(-1.9,e+.02,-1.7)];r(new va(new rr(S),24,.02,6),this.mat(15759898,"guide",{roughness:.8,metalness:0}),"guide",0,0,0),r(new $n(.03,.007,6,12),this.mat(15759898,"guide",{roughness:.8,metalness:0}),"guide",-p/2-.01,m-.1,-.88).rotation.y=Math.PI/2}addDisconnect(e,t,n,s=0){let r=new Et;this.box(.5,.7,.22,10133670,"sectionneur",r,0,0,0);let a=this.box(.06,.32,.06,et.red,"sectionneur",r,.29,.05,0);a.rotation.z=.3,this.box(.3,.16,.01,16513783,"sectionneur",r,0,.18,.115,{map:Wn(["SECTIONNEUR","PONT ROULANT"],{w:256,h:128,sizes:[36,30]})}),r.position.set(t,1.5,n),r.rotation.y=s,e.add(r)}update(e,t){this.state=e,this.bridge.position.x=e.x,this.trolley.position.z=e.z;let n=Math.max(.3,fi-(e.hookY+An+.2)),s=e.x+Math.sin(e.swingX)*n,r=e.z+Math.sin(e.swingZ)*n,a=fi-Math.cos(e.swingX)*Math.cos(e.swingZ)*n,o=a-An-.2;this.hookPos=new T(s,o,r),this.hookBlock.position.copy(this.hookPos),this.hookBlock.rotation.set(-e.swingZ,0,e.swingX),this.hookBlock.rotation.z=e.swingX,this.hookBlock.rotation.x=-e.swingZ,this.rig.visible&&(this.rig.position.copy(this.hookPos),this.rig.rotation.copy(this.hookBlock.rotation));let l=[-.15,-.09,.09,.15];this.ropes.forEach((d,p)=>{let g=new T(e.x+l[p],fi,e.z),m=new T(s+l[p]*.8,a+.02,r).clone().sub(g),f=m.length();d.position.copy(g).addScaledVector(m,.5),d.scale.set(1,f,1),d.quaternion.setFromUnitVectors(new T(0,1,0),m.normalize())});let c=-Ue+.2,h=e.z-.9;this.festoon.forEach((d,p)=>{d.position.z=c+(h-c)*(p/(this.festoon.length-1))}),this.spot.position.x=s,this.spot.position.z=r;let u=this.beaconOn&&Math.floor(t*3)%2===0;this.beacon.material.emissive.setHex(u?16738816:0),this.beaconLight.intensity=u?3:0,this.drum.rotation.y=-e.hookY*2.2}highlight(e){for(let[t,n]of Object.entries(this.parts))for(let s of n){let r=e&&(t===e||e==="pont"&&["poutre","sommier"].includes(t));for(let a of[].concat(s.material||[]))a.emissive&&(a.userData.base===void 0&&(a.userData.base=a.emissive.getHex()),a.emissive.setHex(r?2780415:a.userData.base),a.emissiveIntensity=r?.55:1)}}partCenter(e){let t=this.parts[e];if(!t||!t.length)return new T(0,6,0);let n=new Yt;return t.forEach(s=>n.expandByObject(s)),n.getCenter(new T)}partSize(e){let t=this.parts[e];if(!t||!t.length)return 6;let n=new Yt;return t.forEach(s=>n.expandByObject(s)),n.getSize(new T).length()}};var kt=(i,e={})=>{var t,n;return new jt({color:i,roughness:(t=e.r)!=null?t:.8,metalness:(n=e.m)!=null?n:.05,map:e.map||null})};function wv(){let i=document.createElement("canvas");i.width=i.height=1024;let e=i.getContext("2d");e.fillStyle="#b9b6ae",e.fillRect(0,0,1024,1024);for(let n=0;n<9e3;n++){let s=150+Math.random()*60|0;e.fillStyle=`rgba(${s},${s-3},${s-8},${Math.random()*.18})`,e.fillRect(Math.random()*1024,Math.random()*1024,2+Math.random()*6,2+Math.random()*6)}e.strokeStyle="rgba(70,70,70,.35)",e.lineWidth=3;for(let n=0;n<=1024;n+=256)e.beginPath(),e.moveTo(n,0),e.lineTo(n,1024),e.stroke(),e.beginPath(),e.moveTo(0,n),e.lineTo(1024,n),e.stroke();let t=new di(i);return t.wrapS=t.wrapT=Qs,t.repeat.set(11,5),t.colorSpace=zt,t.anisotropy=8,t}var gc=class{constructor(e,t,n,{ry:s=0,helmet:r=15906565,label:a=""}={}){let o=this.g=new Et,l=u=>new jt({color:u,roughness:.8}),c=(u,d,p,g,v)=>{let m=new he(u,d);return m.position.set(p,g,v),m.castShadow=!0,o.add(m),m};this.legs=[-.11,.11].map(u=>c(new qe(.16,.85,.2),l(2964047),u,.43,0)),c(new qe(.46,.62,.28),l(16742938),0,1.17,0),c(new qe(.47,.05,.29),l(15263968),0,1.06,0),c(new qe(.47,.05,.29),l(15263968),0,1.24,0),this.arms=[-.3,.3].map(u=>c(new qe(.12,.58,.14),l(16742938),u,1.16,0)),c(new ar(.13,16,12),l(14726284),0,1.62,0),c(new ar(.155,16,10,0,Math.PI*2,0,Math.PI/2),l(r),0,1.66,0).scale.set(1,.8,1.1),o.position.set(t,0,n),o.rotation.y=s,e.add(o),this.scene=e,this.fallen=0,this.walkT=0,this.path=null,this.label=a,this.r=.35}get x(){return this.g.position.x}get z(){return this.g.position.z}walkTo(e,t,n=1.1){this.path={x:e,z:t,speed:n}}fall(e=1){this.fallen||(this.fallen=1e-4),this.fallDir=e}update(e){if(this.path&&!this.fallen){let t=this.path.x-this.x,n=this.path.z-this.z,s=Math.hypot(t,n);if(s<.05)this.path=null,this.legs.forEach(r=>{r.rotation.x=0});else{let r=Math.min(s,this.path.speed*e);this.g.position.x+=t/s*r,this.g.position.z+=n/s*r,this.g.rotation.y=Math.atan2(t,n),this.walkT+=e*7,this.legs[0].rotation.x=Math.sin(this.walkT)*.45,this.legs[1].rotation.x=-Math.sin(this.walkT)*.45}}this.fallen&&this.fallen<1&&(this.fallen=Math.min(1,this.fallen+e*1.6),this.g.rotation.x=this.fallDir*this.fallen*Math.PI/2*.97,this.g.position.y=.12*this.fallen)}reset(){this.fallen=0,this.g.rotation.x=0,this.g.position.y=0}dispose(){this.scene.remove(this.g)}},vc=class{constructor(e,{kind:t="caisse",size:n=[1.2,1,1.2],mass:s=800,x:r=0,z:a=0,y:o=0,label:l="",sling:c=1.6,slingColor:h=2056127,tag:u=!1,accessory:d=0}={}){this.scene=e,this.kind=t,this.size=n,this.mass=s,this.accessory=d,this.sling=c,this.tag=u,this.label=l;let p=this.g=new Et,g;if(t==="rouleau")g=new he(new Tn(n[1]/2,n[1]/2,n[2],32),kt(9080984,{m:.8,r:.35})),g.rotation.x=Math.PI/2,g.position.y=n[1]/2;else{let m={caisse:13214058,bloc:7304572,poutre:3959464,moule:5791850,lourde:4869973}[t]||13214058;if(g=new he(new qe(...n),kt(m,{m:t==="caisse"?.02:.6,r:t==="caisse"?.85:.45})),g.position.y=n[1]/2,t==="caisse"){let f=kt(10254924);for(let w of[.08,n[1]-.08])for(let S of[-1,1]){let x=new he(new qe(n[0]+.02,.1,.04),f);x.position.set(0,w,S*n[2]/2),p.add(x)}}if(t==="poutre"){g.geometry=new qe(n[0],n[1],n[2]*.3);for(let f of[.02,n[1]-.02]){let w=new he(new qe(n[0],.04,n[2]),g.material);w.position.y=f,w.castShadow=!0,p.add(w)}}}if(g.castShadow=!0,g.receiveShadow=!0,p.add(g),this.mesh=g,l){let m=Wn([l],{w:256,h:128,sizes:[70]}),f=new he(new Rt(.7,.35),new jt({map:m,roughness:.8}));f.position.set(0,n[1]*.55,n[2]/2+.012),p.add(f);let w=f.clone();if(w.rotation.y=Math.PI,w.position.z=-f.position.z,p.add(w),n[2]>=.8)for(let S of[-1,1]){let x=f.clone();x.rotation.y=S*Math.PI/2,x.position.set(S*(n[0]/2+.012),f.position.y,0),p.add(x)}}let v=n[0]>2.5?2:4;this.attach=v===2?[[-n[0]*.3,0],[n[0]*.3,0]]:[[-n[0]*.42,-n[2]*.42],[n[0]*.42,-n[2]*.42],[n[0]*.42,n[2]*.42],[-n[0]*.42,n[2]*.42]],this.slings=this.attach.map(()=>{let m=new he(new qe(.06,1,.012),kt(h,{r:.9}));return m.castShadow=!0,m.visible=!1,e.add(m),m}),u&&(this.tagLine=new he(new Tn(.012,.012,1,5),kt(15258458)),this.tagLine.visible=!1,e.add(this.tagLine)),p.position.set(r,o,a),e.add(p),this.restY=o,this.attached=!1,this.lifted=!1,this.dropped=!1,this.tilt=0,this.vy=0}get x(){return this.g.position.x}get z(){return this.g.position.z}get h(){return this.size[1]}get total(){return this.mass+this.accessory}get radius(){return Math.hypot(this.size[0],this.size[2])/2}hookYWhenTaut(){return this.g.position.y+this.size[1]+this.sling}updateSlings(e,t=-1){let n=this.attached&&!this.dropped;if(this.slings.forEach((s,r)=>{if(!n||r===t){s.visible=!1;return}s.visible=!0;let[a,o]=this.attach[r],l=new T(a,this.size[1],o),c=this.g.localToWorld(l.clone()),u=new T(e.x,e.y+.06,e.z).clone().sub(c),d=u.length();s.position.copy(c).addScaledVector(u,.5),s.scale.set(1,d,1),s.quaternion.setFromUnitVectors(new T(0,1,0),u.normalize())}),this.tagLine){let s=this.tagHolder;if(this.tagLine.visible=!!(this.attached&&s&&!this.dropped),this.tagLine.visible){let r=this.g.localToWorld(new T(this.size[0]/2,this.size[1]*.5,0)),o=new T(s.x,1.15,s.z).clone().sub(r),l=o.length();this.tagLine.position.copy(r).addScaledVector(o,.5),this.tagLine.scale.set(1,l,1),this.tagLine.quaternion.setFromUnitVectors(new T(0,1,0),o.normalize())}}}dispose(){this.scene.remove(this.g),this.slings.forEach(e=>this.scene.remove(e)),this.tagLine&&this.scene.remove(this.tagLine)}},La=class{constructor(e){this.scene=e,this.dyn=[],this.obstacles=[],this.workers=[],this.loads=[],this.zones=[],this.build()}build(){let e=this.scene,t=new he(new Rt(2*Ke+8,2*Ue+6),kt(16777215,{map:wv(),r:.92}));t.rotation.x=-Math.PI/2,t.receiveShadow=!0,e.add(t);let n=(l,c,h,u,d=15906565,p=.12)=>{let g=Math.hypot(h-l,u-c),v=new he(new Rt(g,p),new Ct({color:d}));return v.rotation.x=-Math.PI/2,v.rotation.z=-Math.atan2(u-c,h-l),v.position.set((l+h)/2,.012,(c+u)/2),e.add(v),v};n(-Ke-2,Ue-.4,Ke+2,Ue-.4),n(-Ke-2,Ue+1.2,Ke+2,Ue+1.2);let s=(l,c,h,u)=>{let d=Wn([l],{w:256,h:256,bg:"rgba(0,0,0,0)",fg:"#1d1f22",border:null,sizes:[210]}),p=new he(new Rt(1.4,1.4),new Ct({map:d,transparent:!0,depthWrite:!1}));p.rotation.x=-Math.PI/2,p.rotation.z=u,p.position.set(c,.015,h),e.add(p)};s("N",Ke-.5,0,-Math.PI/2),s("S",-Ke+.5,0,-Math.PI/2),s("E",0,Ue-1.4,-Math.PI/2),s("O",0,-Ue+1.2,-Math.PI/2);let r=kt(4871520,{m:.5,r:.5});for(let l=-Ke;l<=Ke;l+=6)for(let c of[-1,1]){let h=new he(new qe(.42,12,.42),r);h.position.set(l,6,c*(Ue+.55)),h.castShadow=!0,h.receiveShadow=!0,e.add(h);let u=new he(new qe(.4,.4,.7),r);u.position.set(l,gt-.9,c*(Ue+.2)),e.add(u),this.addStatic(l-.21,l+.21,c*(Ue+.55)-.21,c*(Ue+.55)+.21,12)}for(let l=-Ke;l<=Ke;l+=6){let c=new he(new qe(.25,.6,2*Ue+2),kt(5858158,{m:.4}));c.position.set(l,12.2,0),e.add(c)}let a=kt(14212578,{r:.9}),o=kt(10134443,{r:.95});for(let l of[-1,1]){let c=new he(new Rt(2*Ke+8,13),a);c.position.set(0,6.5,l*(Ue+3)),c.rotation.y=l>0?Math.PI:0,c.receiveShadow=!0,e.add(c);let h=new he(new qe(2*Ke+8,2.4,.2),o);h.position.set(0,1.2,l*(Ue+2.9)),e.add(h);for(let u=-Ke+3;u<Ke;u+=6){let d=new he(new Rt(3.6,1.6),new Ct({color:15332351}));d.position.set(u,10,l*(Ue+2.95)),d.rotation.y=l>0?Math.PI:0,e.add(d)}}for(let l of[-1,1]){let c=new he(new Rt(2*Ue+6,13),a);if(c.position.set(l*(Ke+4),6.5,0),c.rotation.y=l>0?-Math.PI/2:Math.PI/2,e.add(c),l>0){let h=new he(new Rt(6,5.5),kt(9082014,{m:.4}));h.position.set(Ke+3.95,2.75,3),h.rotation.y=-Math.PI/2,e.add(h)}}for(let l=-Ke+3;l<Ke;l+=6)for(let c of[-4,4]){let h=new he(new qe(1.2,.08,.3),new Ct({color:16777215}));h.position.set(l,11.6,c),e.add(h)}this.decor(-Ke+1.5,-Ue+.6,2.2,.9,.8,4941188),this.decor(-Ke+1,Ue-1.6,1.2,1.9,.6,6978186)}decor(e,t,n,s,r,a){let o=new he(new qe(n,s,r),kt(a,{m:.3,r:.6}));return o.position.set(e,s/2,t),o.castShadow=!0,o.receiveShadow=!0,this.scene.add(o),this.addStatic(e-n/2,e+n/2,t-r/2,t+r/2,s),o}addStatic(e,t,n,s,r){(this.statics=this.statics||[]).push({minX:e,maxX:t,minZ:n,maxZ:s,h:r,label:"structure"})}clear(){for(let e of this.dyn)this.scene.remove(e);this.workers.forEach(e=>e.dispose()),this.loads.forEach(e=>e.dispose()),this.dyn=[],this.obstacles=[],this.workers=[],this.loads=[],this.zones=[]}obstacle(e,t,n,s,r,{color:a=6123651,label:o="obstacle",kind:l="machine"}={}){let c=new Et;if(l==="pile")for(let u=0;u<Math.round(s/.6);u++){let d=new he(new qe(n*(.94+Math.random()*.06),.58,r*(.94+Math.random()*.06)),kt(13214058,{r:.85}));d.position.y=.3+u*.6,d.rotation.y=(Math.random()-.5)*.06,d.castShadow=!0,d.receiveShadow=!0,c.add(d)}else{let u=new he(new qe(n,s,r),kt(a,{m:.4,r:.55}));u.position.y=s/2,u.castShadow=!0,u.receiveShadow=!0,c.add(u);let d=new he(new qe(n*.4,.3,r*.5),kt(2830390,{m:.5}));d.position.set(n*.15,s+.15,0),c.add(d)}c.position.set(e,0,t),this.scene.add(c),this.dyn.push(c);let h={minX:e-n/2,maxX:e+n/2,minZ:t-r/2,maxZ:t+r/2,h:l==="machine"?s+.3:s,label:o,mesh:c};return this.obstacles.push(h),h}zone(e,t,n,s,{label:r="Zone de d\xE9pose",cales:a=!0,color:o=2071893}={}){let l=new Et,c=new Ct({color:o});for(let[v,m,f,w]of[[0,-s/2,n,.12],[0,s/2,n,.12],[-n/2,0,.12,s],[n/2,0,.12,s]]){let S=new he(new Rt(f,w),c);S.rotation.x=-Math.PI/2,S.position.set(v,.014,m),l.add(S)}let h=0;if(a){h=.12;for(let v of[-1,1]){let m=new he(new qe(.16,.12,s*.8),kt(9136707));m.position.set(v*n*.25,.06,0),m.castShadow=!0,m.receiveShadow=!0,l.add(m)}}let u=Wn([r],{w:512,h:96,bg:"rgba(0,0,0,0)",fg:"#1f7a45",border:null,sizes:[56]}),d=Math.max(s,2.2),p=new he(new Rt(d,d*96/512),new Ct({map:u,transparent:!0,depthWrite:!1}));p.rotation.x=-Math.PI/2,p.rotation.z=-Math.PI/2,p.position.set(-(n/2+.3),.016,0),l.add(p),l.position.set(e,0,t),this.scene.add(l),this.dyn.push(l);let g={x:e,z:t,w:n,d:s,restY:h,label:r,mesh:l};return this.zones.push(g),g}target(e,t,n){let s=new Et,r=new he(new ga(.45,.6,40),new Ct({color:2519744}));r.rotation.x=-Math.PI/2,r.position.y=.016,s.add(r);let a=Wn([String(n)],{w:128,h:128,bg:"rgba(0,0,0,0)",fg:"#2672c0",border:null,sizes:[100]}),o=new he(new Rt(.6,.6),new Ct({map:a,transparent:!0,depthWrite:!1}));return o.rotation.x=-Math.PI/2,o.rotation.z=-Math.PI/2,o.position.y=.017,s.add(o),s.position.set(e,0,t),this.scene.add(s),this.dyn.push(s),{x:e,z:t,mesh:s,ring:r}}barrier(e){let t=new Et,n=kt(16739584,{r:.6});for(let[s,r]of e){let a=new he(new ma(.17,.6,16),n);a.position.set(s,.3,r),a.castShadow=!0,t.add(a)}for(let s=0;s<e.length-1;s++){let[r,a]=e[s],[o,l]=e[s+1],c=Math.hypot(o-r,l-a),h=new he(new qe(c,.03,.03),kt(13770527));h.position.set((r+o)/2,.5,(a+l)/2),h.rotation.y=-Math.atan2(l-a,o-r),t.add(h)}this.scene.add(t),this.dyn.push(t)}worker(e,t,n){let s=new gc(this.scene,e,t,n);return this.workers.push(s),s}load(e){let t=new vc(this.scene,e);return this.loads.push(t),t}update(e){this.workers.forEach(t=>t.update(e))}supportY(e,t,n=.4,s=null,r=null){let a=r?r[0]:n,o=r?r[1]:n,l=0;for(let c of this.zones)Math.abs(e-c.x)<c.w/2&&Math.abs(t-c.z)<c.d/2&&(l=Math.max(l,c.restY));for(let c of this.obstacles)e+a>c.minX&&e-a<c.maxX&&t+o>c.minZ&&t-o<c.maxZ&&(l=Math.max(l,c.h));for(let c of this.loads)c===s||c.lifted||c.dropped&&!c.landed||Math.abs(e-c.x)<a+c.size[0]/2&&Math.abs(t-c.z)<o+c.size[2]/2&&(l=Math.max(l,c.g.position.y+c.h));return l}};var Pa=5e3,xc=9.81,Lu={bridge:[.3,.9],trolley:[.22,.6],hoist:[.07,.22]},yc={bridge:.5,trolley:.45,hoist:.45},Ia=class{constructor(e){this.world=e,this.listeners=[],this.reset()}on(e){this.listeners.push(e)}emit(e,t={}){this.listeners.forEach(n=>n(e,t))}reset(e={}){var t,n,s,r,a;this.x=(t=e.x)!=null?t:0,this.z=(n=e.z)!=null?n:0,this.hookY=(s=e.hookY)!=null?s:5,this.vx=0,this.vz=0,this.vy=0,this.thx=0,this.thz=0,this.wx=0,this.wz=0,this.cmd={bridge:0,trolley:0,hoist:0,fast:!1},this.estop=!1,this.powered=(r=e.powered)!=null?r:!0,this.fdcWorking=(a=e.fdcWorking)!=null?a:!0,this.brakeSlip=!1,this.load=null,this.hookFall=null,this.lastHorn=-99,this.time=0,this.fdcHit=!1,this.brokenSling=-1,this.timeScale=1,this.inContact=!1,this.lastHitT=-9,this.assist=!!e.assist}get moving(){return Math.abs(this.vx)>.01||Math.abs(this.vz)>.01||Math.abs(this.vy)>.005}get swingDeg(){return Math.hypot(this.thx,this.thz)*180/Math.PI}get ropeLen(){return Math.max(.3,fi-(this.hookY+An+.2))}get pendLen(){let e=this.ropeLen+.25,t=this.load;return t&&t.lifted?this.ropeLen+.2+An+t.sling+t.h/2:e}get hookPos(){let e=this.ropeLen,t=Math.sin(this.thx),n=Math.sin(this.thz),s=fi-Math.cos(this.thx)*Math.cos(this.thz)*e;return{x:this.x+t*e,y:s-An-.2,z:this.z+n*e}}get weight(){return this.load&&this.load.lifted?this.load.total:0}horn(){this.lastHorn=this.time,this.emit("horn")}setEstop(e){this.estop=e,e&&this.emit("estop")}canAttach(){if(this.load||this.hookFall)return null;let e=this.hookPos,t=null,n=.35;for(let s of this.world.loads){if(s.dropped)continue;let r=Math.hypot(s.x-e.x,s.z-e.z),a=s.g.position.y+s.h;r<n&&e.y>a-.05&&e.y<s.hookYWhenTaut()+1&&(t=s,n=r)}return t}nearestLoad(e=2){let t=this.hookPos,n=null,s=e;for(let r of this.world.loads){if(r.dropped||r.lifted)continue;let a=Math.hypot(r.x-t.x,r.z-t.z);a<s&&(n=r,s=a)}return n}attach(e=this.canAttach()){return e?(this.load=e,e.attached=!0,e.lifted=!1,this.emit("attach",{load:e}),!0):!1}hookFloor(){let e=0;for(let t of[...this.world.obstacles,...this.world.statics||[]])if(this.x>t.minX-.1&&this.x<t.maxX+.1&&this.z>t.minZ-.1&&this.z<t.maxZ+.1){let n=t.h+.08;this.hookY>=n-.3&&(e=Math.max(e,n))}for(let t of this.world.loads)if(!(t.dropped||t.lifted)&&Math.abs(this.x-t.x)<t.size[0]/2+.1&&Math.abs(this.z-t.z)<t.size[2]/2+.1){let n=t.g.position.y+t.h+.08;this.hookY>=n-.3&&(e=Math.max(e,n),this.hookY<=n&&this.vy<0&&(this.vy=0))}return e}canDetach(){return!!(this.load&&!this.load.lifted&&this.hookY<this.load.hookYWhenTaut()-.1)}detach(){if(!this.canDetach())return!1;let e=this.load;return e.attached=!1,this.load=null,e.updateSlings(this.hookPos),this.emit("detach",{load:e}),!0}step(e){this.time+=e;let t=this.cmd,n=this.powered&&!this.estop&&!this.hookFall,s=(g,v)=>n&&v?v*Lu[g][t.fast&&!this.assist?1:0]:0,r=(g,v,m)=>{v&&g*v<0&&Math.abs(g)>Lu[m][0]*.8&&this.emit("reversal",{axis:m})};r(this.vx,t.bridge,"bridge"),r(this.vz,t.trolley,"trolley");let a=(g,v,m)=>g<v?Math.min(v,g+m*e):Math.max(v,g-m*e),o=this.vx,l=this.vz,c=this.estop?2.4:1;this.vx=a(this.vx,s("bridge",t.bridge),yc.bridge*c),this.vz=a(this.vz,s("trolley",t.trolley),yc.trolley*c);let h=s("hoist",t.hoist),u=this.load;if(u&&!u.lifted&&h>0&&u.total>Pa&&this.hookY>=u.hookYWhenTaut()-.01?(h=0,this.vy=0,this.overloadSent||(this.overloadSent=!0,this.emit("overload",{load:u}))):u&&u.total>Pa||(this.overloadSent=!1),this.vy=a(this.vy,h,yc.hoist*2),this.brakeSlip&&!t.hoist&&(this.hookY-=.02*e),this.x+=this.vx*e,this.z+=this.vz*e,Math.abs(this.x)>mc&&(Math.abs(this.vx)>.2&&this.emit("bumper",{axis:"bridge"}),this.x=Math.sign(this.x)*mc,this.vx=0),Math.abs(this.z)>pc&&(Math.abs(this.vz)>.2&&this.emit("bumper",{axis:"trolley"}),this.z=Math.sign(this.z)*pc,this.vz=0),!this.hookFall){this.hookY+=this.vy*e,this.fdcWorking&&this.hookY>=Ca?(this.hookY=Ca,this.vy=Math.min(0,this.vy),this.fdcHit||(this.fdcHit=!0,this.emit("fdc"))):this.hookY<Ca-.15&&(this.fdcHit=!1),!this.fdcWorking&&this.hookY>=Cu&&this.twoBlock();let g=Math.max(.35,this.hookFloor());this.hookY<=g&&(this.hookY=g,this.vy<0&&(this.vy=0))}let d=(this.vx-o)/e,p=(this.vz-l)/e;if(u&&!u.lifted&&!u.dropped&&this.hookY>u.hookYWhenTaut()+.002&&u.total<=Pa){let g=this.hookPos,v=u.x-g.x,m=u.z-g.z,f=Math.hypot(v,m);u.lifted=!0,u.liftT=this.time;let w=this.pendLen;this.thx=Math.asin(Math.max(-.9,Math.min(.9,(u.x-this.x)/w))),this.thz=Math.asin(Math.max(-.9,Math.min(.9,(u.z-this.z)/w))),this.wx=0,this.wz=0,this.emit("liftoff",{load:u,offset:f})}if(!this.hookFall){let g=this.pendLen,v=this.assist?u&&u.lifted?.32:.5:u&&u.lifted?.06:.12,m=-this.vy,f=(x,D,A)=>-(xc/g)*Math.sin(x)-A/g*Math.cos(x)-v*D-2*(m/g)*D,w=4,S=e/w;for(let x=0;x<w;x++)this.wx+=f(this.thx,this.wx,d)*S,this.thx+=this.wx*S,this.wz+=f(this.thz,this.wz,p)*S,this.thz+=this.wz*S}if(u&&u.lifted&&!u.dropped){let g={thx:this.thx,thz:this.thz},v=u.g.position.y;this.placeLoad(u);let m=this.world.supportY(u.x,u.z,0,u,[u.size[0]/2*.9,u.size[2]/2*.9]),f=u.g.position.y<=m+.001,w=f&&v>=m-.06?null:this.collide(u);if(f&&!w){let S=Math.hypot(this.vx+this.wx*this.pendLen,this.vz+this.wz*this.pendLen);u.lifted=!1,u.restY=m,u.g.position.y=m,u.g.rotation.set(0,0,0),this.thx*=.2,this.thz*=.2,this.wx=0,this.wz=0,this.emit("setdown",{load:u,vy:-this.vy,vh:S})}else if(w){this.thx=g.thx-this.wx*e*2,this.thz=g.thz-this.wz*e*2;let S=Math.hypot(this.wx,this.wz)*this.pendLen;this.wx*=-.3,this.wz*=-.3,this.vy<0&&(this.vy=0),this.placeLoad(u),this.inContact||this.emit("collide",{load:u,what:w,speed:S}),this.inContact=!0,this.lastHitT=this.time}this.inContact&&this.time-this.lastHitT>1&&(this.inContact=!1)}for(let g of this.world.loads)g.dropped&&!g.landed&&this.fall(g,e);this.hookFall&&this.fallHook(e)}placeLoad(e){let t=this.ropeLen+.2+An+e.sling+e.h,n=Math.sin(this.thx),s=Math.sin(this.thz);e.g.position.set(this.x+n*t,fi-Math.cos(this.thx)*Math.cos(this.thz)*t,this.z+s*t),e.g.rotation.set(-this.thz*.85,0,this.thx*.85)}collide(e){let t=e.g.position,n=e.size[0]/2,s=e.size[2]/2,r=t.y,a=t.y+e.h,o=[...this.world.obstacles,...this.world.statics||[]];for(let l of o)if(t.x+n>l.minX&&t.x-n<l.maxX&&t.z+s>l.minZ&&t.z-s<l.maxZ&&r<l.h)return l.label||"obstacle";for(let l of this.world.loads)if(!(l===e||l.lifted||l.dropped)&&Math.abs(t.x-l.x)<n+l.size[0]/2&&Math.abs(t.z-l.z)<s+l.size[2]/2&&r<l.g.position.y+l.h&&a>l.g.position.y)return"charge";for(let l of this.world.workers){if(l.fallen||l.ghost)continue;let c=Math.max(0,Math.abs(t.x-l.x)-n),h=Math.max(0,Math.abs(t.z-l.z)-s);if(Math.hypot(c,h)<l.r&&r<1.8)return this.emit("hit_person",{worker:l,load:e}),"personne"}return null}breakSling(e=0){let t=this.load;t&&(this.brokenSling=e,t.dropped=!0,t.lifted=!1,t.attached=!1,t.vy=0,t.tiltV=(e%2?1:-1)*2.2,this.load=null,this.emit("drop",{load:t}))}dropLoad(){this.breakSling(0)}twoBlock(){if(this.emit("twoblock"),this.hookFall={y:this.hookY,vy:0},this.load){let e=this.load;e.dropped=!0,e.lifted=!1,e.attached=!1,e.vy=0,e.tiltV=.6,this.load=null,this.emit("drop",{load:e})}}fall(e,t){e.vy-=xc*t,e.g.position.y+=e.vy*t,e.g.rotation.z+=(e.tiltV||0)*t,e.g.rotation.z=Math.max(-1.2,Math.min(1.2,e.g.rotation.z));let n=this.world.supportY(e.x,e.z,.3,e);if(e.g.position.y<=n){e.g.position.y=n,e.landed=!0,e.g.rotation.z=Math.sign(e.g.rotation.z)*Math.min(Math.abs(e.g.rotation.z),.25),this.emit("impact",{load:e,speed:-e.vy});for(let s of this.world.workers)!s.fallen&&Math.hypot(s.x-e.x,s.z-e.z)<e.radius+.5&&this.emit("hit_person",{worker:s,load:e})}}fallHook(e){let t=this.hookFall;t.done||(t.vy-=xc*e,t.y+=t.vy*e,t.y<=.2&&(t.y=.2,t.done=!0,this.emit("impact",{speed:-t.vy})),this.hookY=t.y)}};var nn={over_person:{label:"Charge au-dessus d'une personne",critical:!0,th:"Zone de levage et personnes",why:"Une charge suspendue peut tomber \xE0 tout moment. Contournez les personnes ou attendez qu'elles s'\xE9loignent."},hit_person:{label:"Personne heurt\xE9e",critical:!0,th:"Zone de levage et personnes",why:"La charge ou le bloc-crochet a frapp\xE9 une personne. Gardez la zone de levage libre et d\xE9placez la charge lentement."},overload:{label:"Charge au-dessus de la charge nominale",critical:!0,th:"Charge nominale",why:"Le limiteur a bloqu\xE9 la lev\xE9e. Lisez la plaque et l'\xE9tiquette de la charge avant de lever."},drop:{label:"Chute de la charge",critical:!0,th:"\xC9lingage et angle des \xE9lingues",why:"La charge est tomb\xE9e. V\xE9rifiez l'\xE9lingage, l'angle des \xE9lingues et la lev\xE9e d'essai."},collide:{label:"Charge qui heurte un obstacle",pts:10,th:"Balancement de la charge",why:"La charge a frapp\xE9 un obstacle. Montez la charge assez haut et ralentissez pr\xE8s des obstacles."},swing:{advice:!0,label:"Balancement excessif",pts:5,th:"Balancement de la charge",why:"La charge a balanc\xE9 de plus de 6\xB0. D\xE9marrez et arr\xEAtez doucement, en vitesse lente d'abord."},oblique:{label:"Lev\xE9e en biais",pts:10,th:"Centre de gravit\xE9 et crochet",why:"Le crochet n'\xE9tait pas \xE0 la verticale de la charge au d\xE9collage. Centrez le crochet avant de lever."},no_trial:{label:"Pas de lev\xE9e d'essai",pts:10,th:"Centre de gravit\xE9 et crochet",why:"Arr\xEAtez la charge \xE0 environ 10 cm du sol pour v\xE9rifier l'\xE9quilibre, les \xE9lingues et le frein."},low:{advice:!0,label:"Charge tra\xEEn\xE9e ou trop basse",pts:5,th:"Zone de levage et personnes",why:"Pendant le d\xE9placement, gardez la charge \xE0 au moins 30 cm au-dessus du sol ou de l'obstacle qu'elle survole."},high:{advice:!0,label:"Charge transport\xE9e trop haut",pts:5,th:"Zone de levage et personnes",why:"D\xE9placez la charge le plus bas possible : environ 50 cm au-dessus de l'obstacle le plus haut du trajet. Sans obstacle, restez \xE0 moins de 2 m du sol."},no_horn:{advice:!0,label:"Pas de klaxon avant le d\xE9placement",pts:5,th:"Zone de levage et personnes",why:"Klaxonnez avant de d\xE9placer le pont quand des personnes travaillent dans la trav\xE9e."},fast_near:{advice:!0,label:"Vitesse rapide pr\xE8s d'un obstacle ou d'une personne",pts:5,th:"Balancement de la charge",why:"Utilisez la vitesse lente \xE0 moins de 3 m d'un obstacle, d'une personne ou de la zone de d\xE9pose."},reversal:{advice:!0,label:"Inversion du mouvement sans arr\xEAt",pts:5,th:"Balancement de la charge",why:"Arr\xEAtez compl\xE8tement avant d'inverser le sens : l'inversion brusque fait balancer la charge."},fdc:{label:"Fin de course utilis\xE9e comme arr\xEAt",pts:10,th:"Inspection et fin de course",why:"La fin de course haute est un dispositif de s\xE9curit\xE9. Arr\xEAtez la mont\xE9e avant."},hard_set:{advice:!0,label:"D\xE9pose brusque",pts:5,th:"Balancement de la charge",why:"D\xE9posez la charge en vitesse lente, sans balancement."},bumper:{advice:!0,label:"Butoir heurt\xE9",pts:5,th:"Inspection et fin de course",why:"Ralentissez en vitesse lente pr\xE8s des extr\xE9mit\xE9s du pont et du chariot."},inspection:{label:"D\xE9fectuosit\xE9 non d\xE9tect\xE9e",pts:25,th:"Inspection et fin de course",why:"Un point de l'inspection \xE9tait d\xE9fectueux. Un pont d\xE9fectueux ne doit pas \xEAtre utilis\xE9."},inspection_false:{advice:!0,label:"Point conforme signal\xE9 d\xE9fectueux",pts:5,th:"Inspection et fin de course",why:"Regardez chaque point avec attention : un faux signalement arr\xEAte la production sans raison."}},Da=class{constructor(e,t,n){this.sim=e,this.world=t,this.notify=n,this.reset()}reset(){this.score=100,this.faults=[],this.failed=null,this.cool={},this.counts={},this.trialDone=!1,this.wasBridge=!1,this.warn=null,this.on={},this.offT={},this.needHorn=!0,this.idleT=0,this.hornCheckAt=null,this.enabled=!0}penalty(e,t=""){let n=nn[e];if(!n||this.failed||!this.enabled)return;let s=this.sim.time;if(this.cool[e]&&s-this.cool[e]<1)return;this.cool[e]=s;let r=!this.counts[e];if(this.counts[e]=(this.counts[e]||0)+1,n.critical){this.failed=e,this.faults.push({id:e,t:s}),this.notify(n.label,"bad",n.why);return}if(n.advice){this.faults.push({id:e,t:s,pts:0}),r&&this.notify(`Conseil : ${n.label.charAt(0).toLowerCase()+n.label.slice(1)}${t}`,"info",n.why);return}this.score=Math.max(0,this.score-n.pts),this.faults.push({id:e,t:s,pts:n.pts}),this.notify(`${n.label} (\u2212${n.pts})${t}`,"warn",n.why)}episode(e,t,n,s=2){t?(this.on[e]||this.penalty(e),this.on[e]=!0,this.offT[e]=0):this.on[e]&&(this.offT[e]=(this.offT[e]||0)+n,this.offT[e]>s&&(this.on[e]=!1))}onEvent(e,t){e==="liftoff"&&(t.offset>.35&&this.penalty("oblique"),this.trialDone=!1,this.trialT=0),e==="overload"&&this.penalty("overload"),e==="collide"&&this.penalty(t.what==="personne"?"hit_person":"collide"),e==="hit_person"&&this.penalty("hit_person"),e==="drop"&&this.penalty("drop"),e==="reversal"&&this.penalty("reversal"),e==="bumper"&&this.penalty("bumper"),e==="fdc"&&!this.fdcAllowed&&this.penalty("fdc"),e==="setdown"&&(t.vy>.12||t.vh>.35)&&this.penalty("hard_set"),e==="horn"&&(this.needHorn=!1)}check(e){let t=this.sim,n=t.load,s=this.world;if(this.warn=null,!this.enabled||this.failed)return;let r=Math.abs(t.vx)>.03||Math.abs(t.vz)>.03;if(n&&!n.lifted&&!n.dropped){let l=t.hookPos,c=Math.hypot(l.x-n.x,l.z-n.z);c>.35&&(this.warn=`Crochet d\xE9centr\xE9 de ${String(c.toFixed(1)).replace(".",",")} m : centrez-le au-dessus de la charge avant de lever.`)}if(n&&n.lifted){let l=n.g.position.y-s.supportY(n.x,n.z,.3);this.trialDone||(l>.03&&l<.3&&Math.abs(t.vy)<.01&&!r&&t.swingDeg<2?(this.trialT+=e,this.trialT>1&&(this.trialDone=!0,this.notify("\u2714 Lev\xE9e d'essai faite : \xE9quilibre et frein v\xE9rifi\xE9s.","good"))):l>.5||r&&l>.03?(this.trialDone=!0,this.penalty("no_trial")):this.warn=l<.3&&t.swingDeg>=2?"Lev\xE9e d'essai : attendez que la charge ne balance plus.":"Lev\xE9e d'essai : arr\xEAtez la charge \xE0 environ 10 cm du sol.");let c=r&&this.trialDone;this.episode("low",c&&l<.25,e),this.episode("high",c&&l>2.2&&n.g.position.y>this.obstacleTop(n.x,n.z,8)+1.2,e),this.episode("swing",t.swingDeg>6||this.on.swing&&t.swingDeg>3,e,1),t.swingDeg>4&&t.swingDeg<=6&&(this.warn=`Balancement : ${t.swingDeg.toFixed(1).replace(".",",")}\xB0. Ralentissez doucement.`);for(let h of s.workers){if(h.fallen||h.tagHolder)continue;let u=Math.max(0,Math.abs(n.x-h.x)-n.size[0]/2),d=Math.max(0,Math.abs(n.z-h.z)-n.size[2]/2),p=Math.hypot(u,d);p<.2?this.penalty("over_person"):p<2&&(this.warn="Personne pr\xE8s du trajet de la charge : contournez-la.")}this.episode("fast_near",!!t.cmd.fast&&r&&(this.nearObstacle(n.x,n.z,3)||s.workers.some(h=>!h.tagHolder&&Math.hypot(h.x-n.x,h.z-n.z)<3+n.radius)),e)}else this.on.swing=!1,this.on.low=!1,this.on.high=!1;t.moving?this.idleT=0:(this.idleT+=e,this.idleT>15&&(this.needHorn=!0));let a=Math.abs(t.vx)>.03,o=s.workers.some(l=>!l.fallen);a&&!this.wasBridge&&o&&this.needHorn&&this.hornCheckAt===null&&(this.hornCheckAt=t.time+1.5),this.hornCheckAt!==null&&t.time>=this.hornCheckAt&&(this.needHorn&&this.penalty("no_horn"),this.needHorn=!1,this.hornCheckAt=null),this.wasBridge=a}nearObstacle(e,t,n){return[...this.world.obstacles].some(s=>e>s.minX-n&&e<s.maxX+n&&t>s.minZ-n&&t<s.maxZ+n)}obstacleTop(e,t,n){let s=0;for(let r of this.world.obstacles)e>r.minX-n&&e<r.maxX+n&&t>r.minZ-n&&t<r.maxZ+n&&(s=Math.max(s,r.h));for(let r of this.world.loads)!r.lifted&&Math.hypot(r.x-e,r.z-t)<n&&(s=Math.max(s,r.g.position.y+r.h));return s}};var Rs=(i,e,t)=>Math.hypot(i.x-e.x,i.z-e.z)<t,_c=i=>!i.moving,hr={extra:0},qn=(i,e,t=.35)=>Math.abs(i.x-e.x)<e.w/2-t+.3+hr.extra&&Math.abs(i.z-e.z)<e.d/2-t+.3+hr.extra;function Ev(i,e,t){let n=i.sim;n.x=e.x,n.z=e.z,n.hookY=e.g.position.y+e.h+e.sling+.01,n.attach(e),n.step(.001),n.hookY=e.g.position.y+e.h+e.sling+t,n.step(.001),i.safety.trialDone=!0}var pi=[{id:"prise",level:"D\xE9butant",title:"Prise en main",img:0,text:"Le crochet est vide. D\xE9placez le pont et le chariot jusqu'aux 3 cibles bleues, en vitesse lente. Arr\xEAtez le crochet au-dessus de chaque cible. Klaxonnez avant de d\xE9placer le pont : un travailleur est dans la trav\xE9e.",goals:["Relier chaque bouton au bon sens (N, S, E, O)","D\xE9marrer et arr\xEAter doucement","Klaxonner avant de d\xE9placer le pont","Faire l'essai de la fin de course haute, \xE0 vide et lentement"],pose:{x:-12,z:0,hookY:6},setup(i){let e=i.world;this.t=[e.target(-4,4,1),e.target(6,-5,2),e.target(14,3,3)],e.worker(2,8.3,{ry:Math.PI}),e.obstacle(0,-2,2.4,1.4,1.6,{label:"machine"})},steps:[{text:"Faites l'essai de la fin de course haute : montez le crochet \xE0 vide, en vitesse lente, jusqu'\xE0 l'arr\xEAt automatique.",hint:"Monter, en vitesse 1. La mont\xE9e s'arr\xEAte seule.",fdc:!0,check(i){return i.sim.fdcHit&&!this.fastClimb},target:null},{text:"Descendez le crochet \xE0 environ 5 m.",check:i=>i.sim.hookY<5.5&&i.sim.hookY>2,target:null},{text:"Klaxonnez, puis amenez le crochet au-dessus de la cible 1. Arr\xEAtez.",check(i){return Rs(i.sim.hookPos,i.ex.t[0],.6)&&_c(i.sim)&&i.sim.swingDeg<3},target:i=>i.ex.t[0]},{text:"Amenez le crochet au-dessus de la cible 2. Contournez la machine. Arr\xEAtez.",check(i){return Rs(i.sim.hookPos,i.ex.t[1],.6)&&_c(i.sim)&&i.sim.swingDeg<3},target:i=>i.ex.t[1]},{text:"Amenez le crochet au-dessus de la cible 3. Arr\xEAtez sans balancement.",check(i){return Rs(i.sim.hookPos,i.ex.t[2],.6)&&_c(i.sim)&&i.sim.swingDeg<2},target:i=>i.ex.t[2]}],tick(i){let e=i.sim.cmd;i.stepIdx===0&&e.hoist>0&&e.fast&&!i.sim.assist&&!this.fastClimb&&(this.fastClimb=!0,i.toast("Essai de la fin de course : montez en vitesse 1. Descendez un peu, puis refaites l'essai.","warn")),e.hoist<0&&(this.fastClimb=!1)}},{id:"caisse",level:"D\xE9butant",title:"Levage d'une caisse",img:1,text:"Une caisse de 800 kg est \xE9lingu\xE9e avec 4 sangles. Centrez le crochet au-dessus de la caisse, faites une lev\xE9e d'essai \xE0 10 cm, puis d\xE9posez la caisse sur les cales de la zone verte. Passez par-dessus le muret de caisses.",goals:["Centrer le crochet avant de lever","Faire la lev\xE9e d'essai \xE0 10 cm","Transporter la charge entre 30 cm et 2 m du sol","D\xE9poser doucement sur les cales"],pose:{x:-10,z:-3,hookY:5},setup(i){let e=i.world;this.load=e.load({kind:"caisse",size:[1.2,1,1.2],mass:800,x:-6,z:2,label:"800 kg"}),this.zone=e.zone(8,-2,2.4,2.4),e.obstacle(1,0,1.2,1.2,7,{kind:"pile",label:"pile de caisses"}),e.worker(-2,8.3,{ry:Math.PI})},steps:[{text:"Klaxonnez. Amenez le crochet au-dessus de la caisse. Descendez-le jusqu'\xE0 ce qu'il touche le dessus de la caisse, puis faites \xE9linguer la charge.",hint:"Quand le bouton \xC9linguer devient jaune, appuyez dessus : l'\xE9lingueur accroche les \xE9lingues au crochet.",check:i=>i.sim.load===i.ex.load,target:i=>i.ex.load},{text:"Montez lentement. Arr\xEAtez la caisse \xE0 environ 10 cm du sol : c'est la lev\xE9e d'essai.",check:i=>i.safety.trialDone,target:null},{text:"Montez la caisse au-dessus du muret, puis transportez-la vers la zone verte.",check:i=>i.ex.load.lifted&&Rs(i.ex.load,i.ex.zone,1.6),target:i=>i.ex.zone},{text:"D\xE9posez la caisse sur les cales, en vitesse lente.",check:i=>!i.ex.load.lifted&&qn(i.ex.load,i.ex.zone),target:i=>i.ex.zone},{text:"Faites retirer les \xE9lingues, puis montez le crochet au-dessus de la hauteur des t\xEAtes.",check:i=>!i.sim.load&&i.sim.hookY>2.5,target:null}]},{id:"balance",level:"Interm\xE9diaire",title:"Contr\xF4le du balancement",img:2,text:"Un bloc d'acier de 2 000 kg doit traverser un couloir \xE9troit entre 2 machines. Le balancement doit rester sous 4\xB0. D\xE9marrez en vitesse lente, acc\xE9l\xE9rez, puis ralentissez t\xF4t. Pour arr\xEAter un balancement, faites un petit mouvement dans le sens de la charge.",goals:["D\xE9marrer et arr\xEAter sans \xE0-coup","Garder le balancement sous 4\xB0","Ne toucher aucune machine","D\xE9poser dans la zone verte"],pose:{x:-14,z:0,hookY:4.5},setup(i){let e=i.world;this.load=e.load({kind:"bloc",size:[1,.8,1],mass:2e3,x:-14,z:0,label:"2 000 kg",sling:1.4,slingColor:7040885}),e.obstacle(-2,-2.6,8,2.2,2,{label:"machine",color:5073542}),e.obstacle(-2,2.6,8,2.2,2,{label:"machine",color:5073542}),this.zone=e.zone(12,0,2.2,2.2),this.maxSwing=0},steps:[{text:"Faites \xE9linguer le bloc, puis faites la lev\xE9e d'essai \xE0 10 cm.",hint:"Descendez le crochet sur le dessus de la charge. Quand le bouton \xC9linguer devient jaune, appuyez dessus.",check:i=>i.sim.load===i.ex.load&&i.safety.trialDone,target:i=>i.ex.load},{text:"Montez le bloc \xE0 environ 1 m du sol. Traversez le couloir entre les machines, sans les toucher.",check:i=>i.ex.load.lifted&&i.ex.load.x>4,target:i=>({x:4,z:0})},{text:"Arr\xEAtez le bloc au-dessus de la zone verte, sans balancement. D\xE9posez-le.",check:i=>!i.ex.load.lifted&&qn(i.ex.load,i.ex.zone),target:i=>i.ex.zone}],tick(i){this.maxSwing=Math.max(this.maxSwing,i.sim.swingDeg)}},{id:"personnes",level:"Interm\xE9diaire",title:"Zone de travail occup\xE9e",img:3,text:"Un rouleau d'acier de 2 500 kg doit traverser l'atelier. Deux travailleurs sont \xE0 leur poste, sur le trajet direct. Klaxonnez et contournez les postes : ne passez jamais la charge au-dessus d'une personne.",goals:["Klaxonner avant de d\xE9placer le pont","Contourner les postes de travail","Vitesse lente pr\xE8s des personnes","D\xE9poser dans la zone verte"],pose:{x:-15,z:-4,hookY:4.5},setup(i){let e=i.world;this.load=e.load({kind:"rouleau",size:[1.2,1.2,1],mass:2500,x:-15,z:-4,label:"2 500 kg",sling:1.3,slingColor:7040885}),e.worker(-4,-4,{ry:.4}),e.worker(5,-3.5,{ry:-.6}),e.obstacle(-4,-5.4,1.8,.9,.8,{label:"\xE9tabli",color:6978186}),e.obstacle(5,-5,1.8,.9,.8,{label:"\xE9tabli",color:6978186}),e.barrier([[-6,-2.5],[-2,-2.5]]),e.barrier([[3,-2],[7,-2]]),this.zone=e.zone(15,-4,2.4,2.4)},steps:[{text:"Faites \xE9linguer le rouleau, puis faites la lev\xE9e d'essai.",hint:"Descendez le crochet sur le dessus de la charge. Quand le bouton \xC9linguer devient jaune, appuyez dessus.",check:i=>i.sim.load===i.ex.load&&i.safety.trialDone,target:i=>i.ex.load},{text:"Klaxonnez. Transportez le rouleau par le c\xF4t\xE9 est, loin des postes de travail.",check:i=>i.ex.load.lifted&&i.ex.load.x>9,target:()=>({x:9,z:3})},{text:"D\xE9posez le rouleau dans la zone verte, en vitesse lente.",check:i=>!i.ex.load.lifted&&qn(i.ex.load,i.ex.zone),target:i=>i.ex.zone}]},{id:"poutre",level:"Avanc\xE9",title:"Poutre longue et c\xE2ble guide",img:4,zoneTol:.6,text:"Une poutre de 6 m (1 200 kg) est \xE9lingu\xE9e avec 2 sangles. Un \xE9lingueur la contr\xF4le avec un c\xE2ble guide, \xE0 distance. D\xE9placez la poutre lentement entre les colonnes et les piles, sans la faire tourner contre un obstacle.",goals:["Mouvements lents et progressifs","Garder la poutre loin des colonnes","Ne jamais passer au-dessus de l'\xE9lingueur","D\xE9poser sur les cales"],pose:{x:-12,z:-5,hookY:5},setup(i){let e=i.world;this.load=e.load({kind:"poutre",size:[6,.4,.3],mass:1200,x:-12,z:-5,label:"1 200 kg",sling:2.4,tag:!0});let t=e.worker(-12,-8.2,{ry:0,helmet:16777215});t.tagHolder=!0,this.load.tagHolder=t,this.holder=t,e.obstacle(-2,-6,1.2,1.8,3,{kind:"pile",label:"pile de caisses"}),e.obstacle(-2,4,1.2,1.8,3,{kind:"pile",label:"pile de caisses"}),this.zone=e.zone(10,-1,6.6,1.6)},steps:[{text:"Faites \xE9linguer la poutre. Faites la lev\xE9e d'essai.",hint:"Descendez le crochet sur le dessus de la charge. Quand le bouton \xC9linguer devient jaune, appuyez dessus.",check:i=>i.sim.load===i.ex.load&&i.safety.trialDone,target:i=>i.ex.load},{text:"Montez la poutre \xE0 environ 50 cm au-dessus des piles (2,3 m du sol), puis transportez-la vers la zone verte.",check:i=>i.ex.load.lifted&&Rs(i.ex.load,i.ex.zone,2),target:i=>i.ex.zone},{text:"D\xE9posez la poutre sur les cales.",check:i=>!i.ex.load.lifted&&qn(i.ex.load,i.ex.zone,.6),target:i=>i.ex.zone}],tick(i){let e=this.load,t=this.holder;if(e.attached&&!t.fallen){let n=e.x+3.4,s=Math.max(-8.4,e.z-3.2);Math.hypot(n-t.x,s-t.z)>.4&&t.walkTo(n,s,1.2)}}},{id:"capacite",level:"Avanc\xE9",title:"Plaque et charge nominale",img:5,text:"Trois charges attendent. La plaque du pont indique 5 t. Lisez l'\xE9tiquette de chaque charge et additionnez le poids du palonnier, s'il y en a un. D\xE9posez dans la zone verte la seule charge admissible. Une charge trop lourde est une faute grave.",goals:["Lire la plaque de charge nominale","Compter le poids des accessoires","Choisir la charge admissible","La d\xE9poser dans la zone verte"],pose:{x:-8,z:0,hookY:5},setup(i){let e=i.world;e.load({kind:"lourde",size:[1.4,1.1,1.4],mass:6e3,x:-12,z:-4,label:"6 000 kg",sling:1.4,slingColor:7040885}),e.load({kind:"moule",size:[1.6,.9,1.2],mass:4800,accessory:400,x:-12,z:.5,label:"4 800 kg + palonnier 400 kg",sling:1.4,slingColor:7040885}),this.load=e.load({kind:"moule",size:[1.3,.9,1.1],mass:3200,accessory:50,x:-12,z:5,label:"3 200 kg + manilles 50 kg",sling:1.4,slingColor:7040885}),this.zone=e.zone(10,2,2.4,2.4)},steps:[{text:"Choisissez la charge admissible. Faites-la \xE9linguer.",hint:"Descendez le crochet sur le dessus de la charge. Quand le bouton \xC9linguer devient jaune, appuyez dessus.",check:i=>i.sim.load===i.ex.load,target:null},{text:"Faites la lev\xE9e d'essai, puis transportez la charge vers la zone verte.",check:i=>i.sim.load===i.ex.load&&i.ex.load.lifted&&Rs(i.ex.load,i.ex.zone,1.6),target:i=>i.ex.zone},{text:"D\xE9posez la charge sur les cales.",check:i=>!i.ex.load.lifted&&qn(i.ex.load,i.ex.zone),target:i=>i.ex.zone}]},{id:"libre",level:"Libre",title:"Conduite libre",img:6,free:!0,text:"D\xE9placez librement les charges de l'atelier. Le simulateur v\xE9rifie toutes les r\xE8gles. Pour voir le bilan, ouvrez la pause, puis Voir le bilan.",goals:["Appliquer toutes les r\xE8gles","Inspection, lev\xE9e d'essai, trajet, d\xE9pose"],pose:{x:0,z:0,hookY:5},setup(i){let e=i.world;e.load({kind:"caisse",size:[1.2,1,1.2],mass:800,x:-10,z:4,label:"800 kg"}),e.load({kind:"rouleau",size:[1.2,1.2,1],mass:2500,x:-12,z:-4,label:"2 500 kg",sling:1.3,slingColor:7040885}),e.load({kind:"poutre",size:[6,.4,.3],mass:1200,x:8,z:-5,label:"1 200 kg",sling:2.4}),e.load({kind:"lourde",size:[1.4,1.1,1.4],mass:6e3,x:14,z:5,label:"6 000 kg",sling:1.4,slingColor:7040885}),e.obstacle(0,0,2.4,1.4,2,{label:"machine"}),e.obstacle(-4,-6,1.2,1.8,3,{kind:"pile",label:"pile de caisses"}),e.zone(6,4,2.4,2.4),e.zone(-16,0,2.4,2.4),e.worker(4,-3,{ry:1}),e.worker(-6,8.3,{ry:Math.PI})},steps:[{text:"Conduite libre : toutes les r\xE8gles sont surveill\xE9es. Pause, puis Voir le bilan.",check:()=>!1,target:null}]},{id:"arret",level:"D\xE9butant",title:"Arr\xEAter le balancement",img:2,text:"Le bloc de 1 000 kg est suspendu \xE0 1 m du sol et il balance. Arr\xEAtez le balancement : quand la charge arrive au bout de sa course, faites un petit mouvement dans le m\xEAme sens. Ensuite, d\xE9posez le bloc dans la zone verte.",goals:["Lire le balancement sur le cadran","Suivre la charge par de petits mouvements en vitesse lente","Balancement sous 1,5\xB0","D\xE9poser dans la zone verte"],pose:{x:-6,z:0,hookY:5},setup(i){let e=i.world;this.load=e.load({kind:"bloc",size:[1,.8,1],mass:1e3,x:-6,z:0,label:"1 000 kg",sling:1.4,slingColor:7040885}),this.zone=e.zone(-2,0,2.4,2.4),this.calmT=0,this.kicked=!1,Ev(i,this.load,1)},steps:[{text:"Arr\xEAtez le balancement de la charge. Faites de petits mouvements vers le nord ou le sud, en vitesse lente.",hint:"Regardez le cadran Balancement. Quand la charge est au bout de sa course, avancez un peu dans le m\xEAme sens.",check(i){return this.calmT>2},target:null},{text:"Amenez le bloc au-dessus de la zone verte, puis d\xE9posez-le en vitesse lente.",check:i=>!i.ex.load.lifted&&qn(i.ex.load,i.ex.zone),target:i=>i.ex.zone}],tick(i,e){let t=i.sim;!this.kicked&&this.load.lifted&&(this.kicked=!0,t.thx=6*Math.PI/180,t.wx=0,i.safety.trialDone=!0,i.safety.on.swing=!0),this.calmT=t.swingDeg<1.5&&!t.moving?this.calmT+(e||1/60):0}}];var Xe=(i,e)=>Object.assign(i.sim.cmd,{bridge:0,trolley:0,hoist:0,fast:!1},e);function Ni(i,e,t){let n=i.sim;n.x=e.x,n.z=e.z,n.hookY=e.g.position.y+e.h+e.sling+.01,n.attach(e),n.step(.001),n.hookY=e.g.position.y+e.h+e.sling+t,n.step(.001),i.safety.trialDone=!0}var St=[{id:"personne",title:"Charge au-dessus d'un travailleur",icon:"\u26A0",summary:"L'op\xE9rateur d\xE9place la charge en ligne droite au-dessus d'un travailleur.",predict:"Un travailleur est \xE0 son poste, sur le trajet de la charge. Que va-t-il se passer ?",focus:"Observez le trajet de la charge et la position du travailleur.",quiz:{q:"Quel geste pr\xE9vient la chute d'une charge sur un travailleur ?",a:["Contourner le poste, ou attendre que la personne parte","Klaxonner, puis passer au-dessus en vitesse lente","Monter la charge plus haut avant de passer au-dessus","Passer vite pour r\xE9duire le temps au-dessus de lui"],e:"Une sangle peut c\xE9der \xE0 tout moment. Le klaxon avertit, mais il ne prot\xE8ge pas : ne passez jamais une charge au-dessus d'une personne."},lesson:["Ne d\xE9placez jamais une charge au-dessus d'une personne.","Klaxonnez avant de d\xE9placer le pont.","Contournez les postes de travail, ou attendez que la personne s'\xE9loigne."],cam:{pos:[-5,4.4,-8.5],look:[-3,1.6,1]},bad:{dur:14,setup(i){let e=i.world;this.ld=e.load({kind:"caisse",size:[1.2,1,1.2],mass:900,x:-10,z:0,label:"900 kg"}),this.wk=e.worker(-1.5,.3,{ry:Math.PI/2}),e.obstacle(-1.5,1.3,1.6,.9,.7,{label:"\xE9tabli",color:6978186}),Ni(i,this.ld,1.6)},script:[{t:.6,do:i=>Xe(i,{bridge:1,fast:!0})},{when(i){return i.sim.load&&Math.abs(i.sim.load.x- -1.5)<.35},do(i){i.sim.breakSling(1),Xe(i,{})}}],caps:[[0,"Aucun klaxon. Le pont part en vitesse rapide, en ligne droite."],[5,"La charge passe au-dessus du poste de travail."],[9,"Une sangle c\xE8de : la charge tombe sur le travailleur."]]},good:{dur:30,setup(i){St[0].bad.setup.call(this,i)},script:[{t:.3,do:i=>i.sim.horn()},{t:1.2,do:i=>Xe(i,{trolley:1})},{t:3.2,do:i=>Xe(i,{trolley:1,fast:!0})},{when(i){return i.sim.z>3.6},do:i=>Xe(i,{trolley:1})},{when(i){return i.sim.z>4.4},do:i=>Xe(i,{})},{when(i){return i.sim.z>4.4&&!i.sim.moving&&i.sim.swingDeg<1.5},do:i=>{i.sim.horn(),Xe(i,{bridge:1})}},{when(i){return i.sim.x>-8.5},do:i=>Xe(i,{bridge:1,fast:!0})},{when(i){return i.sim.x>3.5},do:i=>Xe(i,{bridge:1})},{when(i){return i.sim.x>5},do:i=>Xe(i,{})}],caps:[[0,"Klaxon. Le chariot part en vitesse lente, puis rapide."],[7,"La charge contourne le poste de travail par l'est."],[18,"Personne ne se trouve sous la charge."]]}},{id:"balancement",title:"Arr\xEAt brusque et balancement",icon:"\u2194",summary:"L'op\xE9rateur d\xE9marre en vitesse rapide et arr\xEAte la charge d'un coup, pr\xE8s d'une pile de caisses.",predict:"Le bloc d'acier doit s'arr\xEAter devant une pile de caisses. Que va-t-il se passer ?",focus:"Observez la vitesse du pont au d\xE9part et \xE0 l'arr\xEAt.",quiz:{q:"Quel geste pr\xE9vient le balancement de la charge \xE0 l'arr\xEAt ?",a:["Ralentir t\xF4t, avant la zone de d\xE9pose","Arr\xEAter d'un coup, juste devant la pile","Garder la vitesse rapide jusqu'\xE0 la pile","Inverser le mouvement pour freiner la charge"],e:"Apr\xE8s un arr\xEAt brusque, la charge continue sur sa lanc\xE9e. D\xE9marrez en vitesse lente et ralentissez t\xF4t : la charge reste sous le crochet."},lesson:["D\xE9marrez en vitesse lente, puis acc\xE9l\xE9rez.","Ralentissez t\xF4t, avant la zone de d\xE9pose.","Pour arr\xEAter le balancement, faites un petit mouvement dans le sens de la charge."],cam:{pos:[-7.5,3.2,8],look:[-6,1.5,0]},bad:{dur:13,setup(i){let e=i.world;this.ld=e.load({kind:"bloc",size:[1,.8,1],mass:2e3,x:-13,z:0,label:"2 000 kg",sling:1.4,slingColor:7040885}),e.obstacle(-3.6,0,1.2,2.4,2.4,{kind:"pile",label:"pile de caisses"}),this.wk=e.worker(-3,3.2,{ry:-1.8}),Ni(i,this.ld,.6)},script:[{t:.5,do:i=>Xe(i,{bridge:1,fast:!0})},{when(i){return i.sim.x>-6.6},do(i){Xe(i,{}),i.sim.setEstop(!0)}}],caps:[[0,"D\xE9marrage direct en vitesse rapide."],[5,"Arr\xEAt d'un coup, pr\xE8s de la pile."],[7,"La charge continue sur sa lanc\xE9e et frappe la pile."]]},good:{dur:24,setup(i){St[1].bad.setup.call(this,i)},script:[{t:.5,do:i=>Xe(i,{bridge:1})},{t:3,do:i=>Xe(i,{bridge:1,fast:!0})},{when(i){return i.sim.x>-9.4},do:i=>Xe(i,{bridge:1})},{when(i){return i.sim.x>-7.4},do:i=>Xe(i,{})},{when(i){return!i.sim.moving&&i.sim.thx>.02},do:i=>Xe(i,{bridge:1})},{when(i){return i.sim.vx>.12},do:i=>Xe(i,{})}],caps:[[0,"D\xE9marrage en vitesse lente, puis rapide."],[8,"Ralentissement t\xF4t, avant la pile."],[13,"Un petit mouvement dans le sens de la charge arr\xEAte le balancement."]]}},{id:"biais",title:"Lev\xE9e en biais",icon:"\u2197",summary:"L'op\xE9rateur l\xE8ve la charge sans centrer le crochet au-dessus.",predict:"Le crochet n'est pas au-dessus de la caisse. L'\xE9lingueur se tient du m\xEAme c\xF4t\xE9 que le crochet. Que va-t-il se passer ?",focus:"Observez la position du crochet par rapport au centre de la caisse.",quiz:{q:"Quel geste pr\xE9vient le d\xE9part en balancier de la charge au d\xE9collage ?",a:["Centrer le crochet au-dessus de la charge","Lever vite pour d\xE9coller la charge d'un coup","Faire retenir la charge par l'\xE9lingueur","Tirer la charge vers le crochet avec le palan"],e:"Si le crochet n'est pas au-dessus du centre, la charge part en balancier au d\xE9collage. Centrez le crochet, faites une lev\xE9e d'essai \xE0 10 cm et tenez-vous loin de la charge."},lesson:["Placez le crochet \xE0 la verticale du centre de gravit\xE9.","Faites une lev\xE9e d'essai \xE0 10 cm du sol.","Tenez-vous loin de la charge au d\xE9collage."],cam:{pos:[-1,2.4,7],look:[-1,1.2,0]},bad:{dur:12,setup(i){let e=i.world;this.ld=e.load({kind:"caisse",size:[1.2,1,1.2],mass:1e3,x:1.2,z:0,label:"1 000 kg",sling:1.8}),this.wk=e.worker(-2.7,.5,{ry:Math.PI/2});let t=i.sim;t.x=-1.2,t.z=0,t.hookY=this.ld.hookYWhenTaut()-.3,t.attach(this.ld)},script:[{t:.8,do:i=>Xe(i,{hoist:1,fast:!0})},{t:4.2,do:i=>Xe(i,{})}],caps:[[0,"Le crochet est \xE0 2,4 m de la caisse. Mont\xE9e en vitesse rapide."],[3,"Au d\xE9collage, la caisse part en balancier."],[5,"Elle frappe l'\xE9lingueur."]]},good:{dur:16,setup(i){St[2].bad.setup.call(this,i),this.wk.g.position.set(-2.7,0,3.4)},script:[{t:.5,do:i=>Xe(i,{bridge:1})},{when(i){return i.sim.x>1.1},do:i=>Xe(i,{})},{when(i){return i.sim.x>1.1&&!i.sim.moving},do:i=>Xe(i,{hoist:1})},{when(i){return i.sim.load&&i.sim.load.lifted&&i.sim.load.g.position.y>.1},do:i=>Xe(i,{})}],caps:[[0,"Le pont avance lentement : le crochet se place au-dessus du centre de la caisse."],[6,"L'\xE9lingueur se tient loin. Lev\xE9e d'essai \xE0 10 cm."],[11,"La caisse d\xE9colle \xE0 la verticale, sans balancement."]]}},{id:"angle",title:"Angle des \xE9lingues trop petit",icon:"\u2220",summary:"L'op\xE9rateur l\xE8ve une poutre longue avec des \xE9lingues trop courtes, \xE0 un angle de 18\xB0.",predict:"Les \xE9lingues sont courtes : elles font un angle de 18\xB0 avec la poutre. Que va-t-il se passer ?",focus:"Observez l'angle entre les \xE9lingues et la poutre.",quiz:{q:"Quel geste pr\xE9vient la rupture d'une \xE9lingue trop \xE0 plat ?",a:["Prendre des \xE9lingues plus longues ou un palonnier","Prendre des \xE9lingues plus courtes pour lever plus haut","Lever plus lentement pour r\xE9duire la force","Prot\xE9ger les coins de la poutre avec des cales"],e:"\xC0 18\xB0, la force dans chaque \xE9lingue est multipli\xE9e par 3,2. Des \xE9lingues plus longues ou un palonnier donnent un angle de 60\xB0 ou plus. La vitesse ne change pas cette force."},lesson:["Gardez un angle d'au moins 60\xB0 entre l'\xE9lingue et l'horizontale.","\xC0 30\xB0, chaque \xE9lingue porte toute la charge.","Pour une charge longue, utilisez des \xE9lingues plus longues ou un palonnier."],cam:{pos:[3,2.8,8],look:[0,2,0]},bad:{dur:12,setup(i){this.ld=i.world.load({kind:"poutre",size:[6,.4,.3],mass:1500,x:0,z:0,label:"1 500 kg",sling:.6}),i.world.worker(4.5,3.5,{ry:-2.2}),Ni(i,this.ld,.05)},script:[{t:.5,do:i=>Xe(i,{hoist:1})},{t:3,do:i=>Xe(i,{hoist:1,fast:!0})},{when(i){return i.sim.load&&i.sim.load.g.position.y>.9},do(i){Xe(i,{}),i.sim.breakSling(1)}}],caps:[[0,"Angle de 18\xB0 : la force dans chaque \xE9lingue est multipli\xE9e par 3,2."],[3,"La sangle d\xE9passe sa charge nominale."],[6,"Elle c\xE8de : la poutre tombe."]]},good:{dur:12,setup(i){this.ld=i.world.load({kind:"poutre",size:[6,.4,.3],mass:1500,x:0,z:0,label:"1 500 kg",sling:3.1}),i.world.worker(4.5,3.5,{ry:-2.2}),Ni(i,this.ld,.05)},script:[{t:.5,do:i=>Xe(i,{hoist:1})},{when(i){return i.sim.load&&i.sim.load.g.position.y>1.2},do:i=>Xe(i,{})}],caps:[[0,"\xC9lingues plus longues : angle de 60\xB0."],[4,"La force dans chaque \xE9lingue est multipli\xE9e par 1,15 seulement."],[8,"La poutre monte sans danger."]]}},{id:"fdc",title:"Fin de course d\xE9fectueuse",icon:"\u2912",summary:"L'op\xE9rateur monte la charge sans regarder, avec une fin de course qui ne fonctionne pas.",predict:"La fin de course haute ne fonctionne pas. L'op\xE9rateur monte la charge et regarde ailleurs. Que va-t-il se passer ?",focus:"Observez la distance entre le bloc-crochet et le tambour.",quiz:{q:"Quel geste pr\xE9vient le choc du bloc-crochet contre le tambour ?",a:["Essayer la fin de course \xE0 vide, au d\xE9but du quart","Monter jusqu'\xE0 la fin de course \xE0 chaque levage","Monter en vitesse rapide pour finir la lev\xE9e plus t\xF4t","Regarder la charge seulement au d\xE9but de la mont\xE9e"],e:"L'essai \xE0 vide trouve une fin de course d\xE9fectueuse avant le levage. Ensuite, regardez le crochet et arr\xEAtez toujours la mont\xE9e vous-m\xEAme."},lesson:["Faites l'essai de la fin de course au d\xE9but du quart, \xE0 vide et lentement.","Si elle ne fonctionne pas, retirez le pont du service.","Arr\xEAtez toujours la mont\xE9e avant la fin de course."],cam:{pos:[5,3,7],look:[0,4.5,0]},bad:{dur:16,setup(i){this.ld=i.world.load({kind:"caisse",size:[1.2,1,1.2],mass:700,x:0,z:0,label:"700 kg",sling:1.4}),i.world.worker(4,3,{ry:-2}),Ni(i,this.ld,3.8),i.sim.fdcWorking=!1},script:[{t:.5,do:i=>Xe(i,{hoist:1,fast:!0})}],caps:[[0,"La mont\xE9e continue en vitesse rapide."],[5.5,"La fin de course ne coupe pas la mont\xE9e."],[8.6,"Le bloc-crochet frappe le tambour : le c\xE2ble se rompt."]]},good:{dur:16,setup(i){i.world.worker(4,3,{ry:-2});let e=i.sim;e.x=0,e.z=0,e.hookY=5.5,i.safety.fdcAllowed=!0},script:[{t:.5,do:i=>Xe(i,{hoist:1})},{when(i){return i.sim.fdcHit},do:i=>Xe(i,{})},{t:9,do:i=>Xe(i,{hoist:-1})},{t:12,do:i=>Xe(i,{})}],caps:[[0,"Au d\xE9but du quart : essai de la fin de course, \xE0 vide et en vitesse lente."],[6,"La mont\xE9e s'arr\xEAte seule : la fin de course fonctionne."],[10,"Pendant le travail, l'op\xE9rateur arr\xEAte toujours la mont\xE9e avant."]]}},{id:"mains",title:"Charge guid\xE9e avec les mains",icon:"\u270B",summary:"Un travailleur guide une poutre avec les mains, entre la charge et une colonne.",predict:"Un travailleur tient la poutre avec les mains, pr\xE8s d'une colonne. Que va-t-il se passer ?",focus:"Observez l'espace entre la poutre, le travailleur et la colonne.",quiz:{q:"Quel geste pr\xE9vient l'\xE9crasement entre la charge et une colonne ?",a:["Guider la charge avec un c\xE2ble guide, \xE0 distance","Guider la charge avec des gants, \xE0 deux mains","Se placer entre la charge et la colonne pour la freiner","Pousser la charge avec le pied quand elle approche"],e:"La charge balance et peut coincer une personne contre un obstacle. Le c\xE2ble guide garde la personne loin de la charge."},lesson:["Ne guidez jamais une charge avec les mains.","Utilisez un c\xE2ble guide, \xE0 distance de la charge.","Ne vous placez jamais entre la charge et un obstacle."],cam:{pos:[5,3,.5],look:[-3,1.3,8]},bad:{dur:12,setup(i){this.ld=i.world.load({kind:"poutre",size:[6,.4,.3],mass:1200,x:-3,z:6.4,label:"1 200 kg",sling:2.4}),this.wk=i.world.worker(-3,6.9,{ry:Math.PI}),this.wk.ghost=!0,Ni(i,this.ld,.8)},script:[{t:.5,do:i=>Xe(i,{trolley:1,fast:!0})},{t:3.2,do:i=>Xe(i,{})},{when(i){return i.sim.load&&i.sim.load.z>8.1},do(i){St[5].bad.wk.fall(-1)}}],tick(i){let e=this.ld,t=this.wk;!t.fallen&&e&&(t.g.position.z=Math.min(9,e.z+.5))},caps:[[0,"Le travailleur tient la poutre avec les mains."],[3,"Le chariot avance vers la colonne."],[5,"La poutre balance : le travailleur est coinc\xE9 contre la colonne."]]},good:{dur:12,setup(i){this.ld=i.world.load({kind:"poutre",size:[6,.4,.3],mass:1200,x:-3,z:5.4,label:"1 200 kg",sling:2.4,tag:!0}),this.wk=i.world.worker(3.2,7.8,{ry:-2,helmet:16777215}),this.wk.tagHolder=!0,this.ld.tagHolder=this.wk,Ni(i,this.ld,.8)},script:[{t:.5,do:i=>Xe(i,{trolley:1})},{t:5,do:i=>Xe(i,{})}],caps:[[0,"Le travailleur tient un c\xE2ble guide, \xE0 4 m de la poutre."],[4,"Vitesse lente : la poutre ne balance presque pas."],[8,"Personne ne se trouve entre la charge et la colonne."]]}}];var Xn=[{tab:"home",n:0,title:"Accueil",icon:"accueil",goal:"Situer la formation",lead:""},{tab:"theory",n:1,title:"S\xE9curit\xE9",icon:"securite",goal:"Reconna\xEEtre les risques",lead:"Objectif : reconna\xEEtre les situations \xE0 risque du levage et appliquer les r\xE8gles de pr\xE9vention.",voice:"\xC9tape 1 : la s\xE9curit\xE9. Objectif : reconna\xEEtre les situations \xE0 risque du levage, et appliquer les r\xE8gles de pr\xE9vention. Chaque vignette pr\xE9sente un risque, avec une image. Regardez l'image : elle montre ce qui se passe."},{tab:"discover",n:2,title:"Le pont roulant",icon:"pont",goal:"Conna\xEEtre ses pi\xE8ces",lead:"Objectif : nommer les pi\xE8ces essentielles du pont roulant et savoir \xE0 quoi elles servent.",voice:"\xC9tape 2 : le pont roulant. Objectif : nommer les pi\xE8ces du pont roulant, et savoir \xE0 quoi elles servent. Choisissez une pi\xE8ce dans la liste : elle s'allume sur le pont. Pour chaque pi\xE8ce marqu\xE9e d'une \xE9toile, retenez son r\xF4le et la r\xE8gle de s\xE9curit\xE9 qui va avec."},{tab:"demo",n:3,title:"Pr\xE9vention",icon:"demos",goal:"Retenir les bons gestes",lead:"Objectif : reconna\xEEtre une situation \xE0 risque dans des sc\xE8nes r\xE9elles et retenir le geste s\xE9curitaire.",voice:"\xC9tape 3 : la pr\xE9vention. Chaque film reconstitue une situation de travail r\xE9elle. Le film montre d'abord la pratique \xE0 risque, puis la m\xEAme sc\xE8ne au ralenti, puis la bonne pratique. Avant chaque film, demandez-vous : quel est le risque ?"},{tab:"synth",n:4,title:"R\xE9vision",icon:"synthese",goal:"R\xE9viser et se pr\xE9parer",lead:"Objectif : r\xE9viser toute la mati\xE8re et retenir les r\xE8gles d'or avant la pratique. Seuil de r\xE9ussite : 80 %.",voice:"\xC9tape 4 : la r\xE9vision. Faites le quiz de r\xE9vision. Ensuite, relisez les dix r\xE8gles d'or. V\xE9rifiez si vous \xEAtes pr\xEAt, et voyez la suite : la pratique sur un vrai pont roulant, avec votre instructeur."},{tab:"ex",n:5,title:"Conduite",icon:"conduite",practice:!0,goal:"Appliquer les r\xE8gles",lead:"Objectif : man\u0153uvrer le pont roulant selon les r\xE8gles, de l'inspection \xE0 la d\xE9pose de la charge.",voice:"La conduite. Chaque exercice commence par l'inspection avant utilisation. Pendant l'exercice, le simulateur surveille les r\xE8gles de s\xE9curit\xE9. Un bilan s'affiche \xE0 la fin."}],bc=[{id:"decouvre",t:"Je d\xE9couvre",d:"Je n'ai jamais utilis\xE9 de pont roulant.",path:"Faites les \xE9tapes dans l'ordre. Chaque \xE9tape s'ouvre quand la pr\xE9c\xE9dente est termin\xE9e.",start:"Commencer l'\xE9tape 1"},{id:"connais",t:"Je connais d\xE9j\xE0",d:"J'ai d\xE9j\xE0 utilis\xE9 un pont roulant.",path:"Chaque \xE9tape commence par son quiz. Si vous r\xE9ussissez le quiz (80 %), l'\xE9tape est termin\xE9e. Sinon, lisez l'\xE9tape, puis refaites le quiz.",start:"Faire le quiz de l'\xE9tape 1"},{id:"experimente",t:"Je suis exp\xE9riment\xE9",d:"J'utilise un pont roulant depuis plusieurs ann\xE9es.",path:"Faites d'abord le test de positionnement sur toute la mati\xE8re (15 questions). Si vous le r\xE9ussissez (80 %), toutes les \xE9tapes et la conduite s'ouvrent.",start:"Faire le test de positionnement"},{id:"enseignant",t:"Je suis enseignant",d:"J'anime la formation en classe.",path:"Toutes les \xE9tapes sont ouvertes. Les outils de l'animateur sont dans le menu \u2699.",start:"Ouvrir l'\xE9tape 1"}],Mc=i=>bc.find(e=>e.id===i)||null,Pu=4,Cs=i=>Xn.find(e=>e.tab===i),za="Bienvenue dans la formation sur l'utilisation s\xE9curitaire du pont roulant. Une charge suspendue est une \xE9nergie en attente : si elle tombe ou si elle balance, elle blesse. La formation pr\xE9sente les r\xE8gles de s\xE9curit\xE9, les pi\xE8ces du pont roulant, des situations r\xE9elles reconstitu\xE9es et une r\xE9vision. Ensuite, le simulateur permet de pratiquer sans danger.",cn=[{t:"Cadre l\xE9gal (Qu\xE9bec)",w:"Loi",d:"Si vous n'\xEAtes pas form\xE9, vous ne voyez pas les **dangers**. C'est pourquoi la loi vous oblige \xE0 suivre une **formation** avant d'utiliser un pont roulant.",p:["Un instructeur doit vous donner une formation **th\xE9orique et pratique** (RSST, art. 254.1).","Vous apprenez \xE0 **v\xE9rifier le pont** et les \xE9lingues, et \xE0 suivre les **r\xE8gles de s\xE9curit\xE9**.","La norme **CSA B167** donne les r\xE8gles pour construire, v\xE9rifier, r\xE9parer et utiliser un pont roulant (CSA B167, \xE9dition en vigueur).","Votre employeur a aussi ses **propres r\xE8gles** : o\xF9 lever, qui fait les signaux, quelles \xE9lingues utiliser. Suivez-les."],img:"Trois exigences : \xEAtre form\xE9, v\xE9rifier le pont \xE0 chaque quart, suivre la norme CSA B167."},{t:"Charge nominale",w:"Capacit\xE9",d:"Une charge trop lourde peut **casser le c\xE2ble** ou une \xE9lingue. La charge tombe d'un coup.",p:["La **charge nominale** est le poids maximal que le pont peut lever. Elle est \xE9crite sur la **plaque** du pont. Ne la d\xE9passez jamais.","Additionnez le poids de la charge **et** le poids des \xE9lingues, des manilles et du palonnier.","Chaque \xE9lingue a une **\xE9tiquette** avec son poids maximal. Pas d'\xE9tiquette ou \xE9tiquette illisible : n'utilisez pas l'\xE9lingue.","Vous ne connaissez pas le poids ? **Ne levez pas.** Cherchez le poids sur le bon de livraison ou sur la pi\xE8ce.","Certains ponts ont un **limiteur de charge**. Il prot\xE8ge le pont, mais il ne sert pas \xE0 peser la charge."],img:"Pont de 5 t : 4,2 t + 0,1 t d'accessoires, c'est permis. 6 t, c'est trop lourd."},{t:"\xC9lingage et angle des \xE9lingues",w:"\xC9lingage",d:"Plus les \xE9lingues sont **\xE0 plat**, plus elles forcent. \xC0 30\xB0, chaque \xE9lingue porte **tout le poids** de la charge.",p:["Gardez les \xE9lingues **bien droites** : au moins **60\xB0** avec le dessus de la charge. Sous **30\xB0**, ne levez pas.","\xC0 60\xB0, chaque \xE9lingue force un peu plus (\xD7 **1,15**). \xC0 45\xB0, \xD7 **1,41**. \xC0 30\xB0, \xD7 **2**.","Le **type d'\xE9lingage** change la charge nominale de l'\xE9lingue : **vertical**, **n\u0153ud coulant** ou **panier**. En n\u0153ud coulant, elle est plus basse. Lisez l'\xE9tiquette.","Mettez des **protections** sur les coins coupants de la charge.","Ne faites **jamais de n\u0153ud** dans une \xE9lingue. Ne la r\xE9parez pas vous-m\xEAme."],img:"M\xEAme charge, 2 \xE9lingues. Plus les \xE9lingues sont \xE0 plat, plus elles forcent."},{t:"Centre de gravit\xE9 et crochet",w:"\xC9quilibre",d:"Si le crochet n'est pas **juste au-dessus du centre** de la charge, la charge **penche** quand elle quitte le sol. Elle peut glisser des \xE9lingues.",p:["Placez le **crochet juste au-dessus du centre** de la charge.","Montez la charge de **10 cm** seulement, puis arr\xEAtez. V\xE9rifiez qu'elle reste droite et que les \xE9lingues tiennent.","Ne tirez **jamais** une charge de c\xF4t\xE9. Ne la tra\xEEnez pas sur le plancher.","Accrochez l'\xE9lingue **au fond du crochet**, pas sur la pointe. Le **linguet** (la petite barri\xE8re) doit \xEAtre ferm\xE9."],img:"Crochet au-dessus du centre (point jaune) : la charge reste droite. Crochet \xE0 c\xF4t\xE9 : la charge penche."},{t:"Balancement de la charge",w:"Balancement",d:"Si vous partez ou arr\xEAtez **trop vite**, la charge **se balance**. Elle peut frapper une personne ou un objet.",p:["Partez et arr\xEAtez **doucement**. Allez **lentement** pr\xE8s des obstacles et pour d\xE9poser la charge.","Pour arr\xEAter le balancement, faites un **petit mouvement** dans le **m\xEAme sens** que la charge.","Pour une charge longue, l'\xE9lingueur la guide avec un **c\xE2ble guide**, de loin. Ne guidez jamais une charge avec vos mains.","Attendez que le pont soit **arr\xEAt\xE9** avant de changer de direction.","Avec la bo\xEEte de commande, **marchez \xE0 c\xF4t\xE9** de la charge, **jamais dessous ni \xE0 reculons**. Gardez une voie libre pour vous retirer."],img:"Le chariot part d'un coup : la charge reste en arri\xE8re, puis elle se balance."},{t:"Zone de levage et personnes",w:"Personnes",d:"Une charge suspendue peut **tomber** \xE0 tout moment. Si quelqu'un est dessous, il peut **mourir**.",p:["Ne passez **jamais une charge au-dessus d'une personne**. Faites le tour.","Mettez des **c\xF4nes ou un ruban** autour de la zone. Personne ne passe sous la charge.","**Klaxonnez** avant de d\xE9placer le pont pr\xE8s des travailleurs.","Transportez la charge **le plus bas possible**, juste assez haut pour passer au-dessus des obstacles.","Ne laissez **jamais** une charge suspendue sans surveillance.","**Ne montez jamais** sur la charge ou sur le crochet. Le pont roulant ne l\xE8ve **pas de personnes**."],img:"La charge (pointill\xE9) fait le tour du poste de travail. Personne n'est sous la charge."},{t:"Communication et signaux",w:"Signaux",d:"Si vous comprenez mal un signal, vous faites le **mauvais mouvement**. La charge peut frapper l'\xE9lingueur.",p:["Si vous ne voyez pas bien la charge, un **signaleur** vous guide. Le signaleur est la personne d\xE9sign\xE9e pour donner les signaux.","Utilisez les **signaux \xE0 bras officiels**. Seul le signaleur donne les signaux de mouvement.","**Tout le monde** peut donner le signal d'**arr\xEAt d'urgence**. Arr\xEAtez tout de suite.","Un signal n'est **pas clair** ? Arr\xEAtez et demandez de le refaire."],img:"Les signaux \xE0 bras : monter, descendre, d\xE9placer le pont, d\xE9placer le chariot, arr\xEAt, arr\xEAt d'urgence."},{t:"Inspection et fin de course",w:"Inspection",d:"Un c\xE2ble us\xE9, un crochet ouvert ou un frein faible **cassent sans avertir**.",p:["**V\xE9rifiez** le pont et les \xE9lingues **au d\xE9but de chaque quart**.","Essayez \xE0 vide et lentement : l'**arr\xEAt d'urgence**, le **frein**, le **klaxon** et la **fin de course haute**.","La **fin de course haute** arr\xEAte le crochet avant qu'il frappe le haut du pont. C'est une s\xE9curit\xE9 : ne vous en servez pas pour arr\xEAter.","Un probl\xE8me ? **N'utilisez pas** le pont. Mettez une \xE9tiquette et avertissez votre superviseur.","Une personne qualifi\xE9e fait aussi l'**inspection p\xE9riodique** du pont. Elle note les r\xE9sultats dans le **registre** (CSA B167)."],img:"\xC0 v\xE9rifier : c\xE2ble, crochet et linguet, \xE9lingues, bo\xEEte de commande, arr\xEAt d'urgence, fin de course."},{t:"\xC9nergie et cadenassage",w:"\xC9nergie",d:"Pendant un entretien ou une r\xE9paration, si le pont **d\xE9marre**, il peut \xE9craser le travailleur. Les **barres collectrices** du pont sont sous tension.",p:["Avant un **entretien**, une **r\xE9paration** ou un **d\xE9blocage**, il faut **cadenasser** le pont (RSST, art. 188.1 \xE0 188.13).","Coupez le courant avec le **sectionneur principal** et mettez votre **cadenas personnel**.","Ne montez jamais sur le pont sans permission. Restez **loin des barres collectrices**.","**Panne de courant** avec une charge en l'air ? Rel\xE2chez tous les boutons. Faites d\xE9gager la zone sous la charge. Restez pr\xE8s de la charge.","\xC0 la fin du quart, **d\xE9posez la charge**, montez le crochet plus haut que les t\xEAtes et coupez le courant."],img:"Sectionneur principal coup\xE9 et cadenass\xE9 : le pont ne peut pas d\xE9marrer pendant l'entretien."}],Ls=[{id:"monter",t:"Monter",d:"L'avant-bras est vertical, l'index pointe vers le haut. La main fait de petits cercles."},{id:"descendre",t:"Descendre",d:"Le bras est tendu vers le bas, l'index pointe vers le sol. La main fait de petits cercles."},{id:"pont",t:"D\xE9placer le pont",d:"Le bras est tendu vers l'avant, la main ouverte et un peu lev\xE9e. La main pousse dans le sens du d\xE9placement."},{id:"chariot",t:"D\xE9placer le chariot",d:"La paume est vers le haut, les doigts sont ferm\xE9s. Le pouce indique le sens du d\xE9placement."},{id:"arret",t:"Arr\xEAt",d:"Le bras est tendu, la paume vers le bas. Le bras bouge de gauche \xE0 droite."},{id:"urgence",t:"Arr\xEAt d'urgence",d:"Les 2 bras sont tendus, les paumes vers le bas. Les bras bougent vite de gauche \xE0 droite."},{id:"lentement",t:"Lentement",d:"Une main donne le signal du mouvement. L'autre main reste immobile devant la premi\xE8re."}],ur=["Vue d'ensemble","Structure","Chariot et palan","Commandes et s\xE9curit\xE9","Accessoires de levage"],ot=[{id:"pont",g:0,s:!0,n:"Pont roulant (vue d'ensemble)",d:"Le pont roulant l\xE8ve et d\xE9place des charges dans un b\xE2timent. Il se d\xE9place sur 2 rails fix\xE9s en hauteur. Il fait 3 mouvements : le pont, le chariot et le levage.",r:"Le pont roulant couvre toute la zone de travail : la charge peut passer au-dessus de n'importe quel poste. Planifiez le trajet avant de lever."},{id:"chemin",g:0,s:!1,n:"Chemin de roulement",d:"Les 2 poutres fix\xE9es aux colonnes du b\xE2timent portent les rails. Le pont roule sur ces rails, sur toute la longueur de la trav\xE9e.",r:"Ne rangez rien sur le chemin de roulement. Un objet peut tomber quand le pont passe."},{id:"poutre",g:1,s:!0,n:"Poutres principales",d:"Les 2 poutres principales traversent la trav\xE9e. Elles portent le chariot et la charge. La plaque, sur une poutre, indique la charge nominale.",r:"Ne d\xE9passez jamais la charge nominale du pont. Une surcharge peut d\xE9former la structure."},{id:"sommier",g:1,s:!0,n:"Sommiers",d:"Les sommiers sont aux 2 extr\xE9mit\xE9s des poutres principales. Ils portent les galets qui roulent sur les rails.",r:"Un bruit anormal ou un pont qui se met en travers indique un probl\xE8me de galet. Arr\xEAtez et avisez."},{id:"galets",g:1,s:!1,n:"Galets de roulement",d:"Les galets roulent sur les rails du chemin de roulement. Un moteur et un frein entra\xEEnent le pont.",r:"Le pont prend une distance pour s'arr\xEAter. Anticipez l'arr\xEAt, surtout avec une charge lourde."},{id:"butoirs",g:1,s:!0,n:"Butoirs et arr\xEAts de fin de voie",d:"Les butoirs amortissent le choc en fin de course. Les arr\xEAts emp\xEAchent le pont et le chariot de sortir des rails.",r:"Ne frappez pas les butoirs volontairement. Ralentissez en vitesse lente pr\xE8s des extr\xE9mit\xE9s."},{id:"marques",g:1,s:!0,n:"Marques de direction",d:"Les lettres N, S, E et O sur le pont et au sol indiquent le sens des mouvements. Elles correspondent aux boutons de la bo\xEEte de commande.",r:"Avant de bouger, v\xE9rifiez la marque de direction. Un bouton mal choisi envoie la charge dans le mauvais sens."},{id:"chariot",g:2,s:!0,n:"Chariot",d:"Le chariot porte le palan. Il roule sur les poutres principales, d'un c\xF4t\xE9 \xE0 l'autre de la trav\xE9e.",r:"Le mouvement du chariot fait balancer la charge comme le mouvement du pont. D\xE9marrez doucement."},{id:"palan",g:2,s:!0,n:"Palan",d:"Le palan monte et descend la charge. Il comprend le moteur de levage, le r\xE9ducteur, le tambour et le frein.",r:"Faites une lev\xE9e d'essai \xE0 10 cm : le frein du palan doit retenir la charge sans glisser."},{id:"tambour",g:2,s:!0,n:"Tambour",d:"Le tambour enroule le c\xE2ble de levage dans des rainures. Il tourne dans un sens pour monter, dans l'autre pour descendre.",r:"Gardez au moins 2 tours de c\xE2ble sur le tambour quand le crochet est au plus bas."},{id:"cable",g:2,s:!0,n:"C\xE2ble de levage",d:"Le c\xE2ble d'acier relie le tambour au bloc-crochet. Il passe dans les poulies plusieurs fois : c'est le mouflage.",r:"Si le c\xE2ble a des fils cass\xE9s, un \xE9crasement, une boucle ou de la rouille, n'utilisez pas le pont."},{id:"bloc",g:2,s:!0,n:"Bloc-crochet",d:"Le bloc-crochet porte les poulies et le crochet. Son poids garde le c\xE2ble tendu \xE0 vide.",r:"Ne laissez pas le bloc-crochet frapper une personne. \xC0 vide, il balance aussi."},{id:"crochet",g:2,s:!0,n:"Crochet",d:"Le crochet re\xE7oit les \xE9lingues. Il pivote pour orienter la charge.",r:"Un crochet ouvert ou tordu est retir\xE9 du service. Placez la charge au fond du crochet, jamais sur la pointe."},{id:"linguet",g:2,s:!0,n:"Linguet de s\xE9curit\xE9",d:"Le linguet ferme l'ouverture du crochet. Il emp\xEAche les \xE9lingues de sortir du crochet.",r:"Si le linguet est absent, bloqu\xE9 ouvert ou cass\xE9, n'utilisez pas le crochet."},{id:"fdc",g:2,s:!0,n:"Fin de course haute",d:"L'interrupteur de fin de course arr\xEAte la mont\xE9e avant que le bloc-crochet touche le tambour.",r:"Faites l'essai au d\xE9but du quart, \xE0 vide et lentement. Ne l'utilisez jamais comme arr\xEAt normal."},{id:"boite",g:3,s:!0,n:"Bo\xEEte de commande",d:"La bo\xEEte de commande suspendue porte les boutons des mouvements, le klaxon et l'arr\xEAt d'urgence. Un premier cran donne la vitesse lente, un deuxi\xE8me la vitesse rapide.",r:"Si vous rel\xE2chez un bouton, le mouvement s'arr\xEAte. Ne bloquez jamais un bouton."},{id:"urgence",g:3,s:!0,n:"Bouton d'arr\xEAt d'urgence",d:"Le bouton rouge en forme de champignon coupe tous les mouvements. Tournez-le pour le r\xE9armer.",r:"Faites l'essai au d\xE9but du quart. En cas de doute, appuyez."},{id:"sectionneur",g:3,s:!0,n:"Sectionneur principal",d:"Le sectionneur, au mur, coupe l'alimentation \xE9lectrique du pont roulant.",r:"Pour l'entretien, ouvrez-le et cadenassez-le. Chaque travailleur pose son propre cadenas."},{id:"plaque",g:3,s:!0,n:"Plaque de charge nominale",d:"La plaque indique la charge maximale que le pont peut lever. Elle est lisible du sol.",r:"Le poids de la charge et des accessoires ne d\xE9passe jamais cette valeur."},{id:"klaxon",g:3,s:!1,n:"Klaxon",d:"Le klaxon avertit les personnes avant et pendant un mouvement.",r:"Klaxonnez avant de d\xE9placer le pont pr\xE8s des travailleurs."},{id:"gyrophare",g:3,s:!1,n:"Gyrophare et point lumineux",d:"Le gyrophare tourne pendant les mouvements. Le point lumineux au sol montre o\xF9 se trouve la charge.",r:"Le point lumineux n'enl\xE8ve pas l'obligation de regarder la charge pendant tout le trajet."},{id:"feston",g:3,s:!1,n:"Feston",d:"Les c\xE2bles \xE9lectriques souples suspendus \xE0 des chariots alimentent le palan et la bo\xEEte de commande.",r:"Ne tirez pas sur le c\xE2ble de la bo\xEEte de commande. Tenez la bo\xEEte, pas son c\xE2ble."},{id:"collecteur",g:3,s:!1,n:"Barres collectrices",d:"Les barres le long du chemin de roulement am\xE8nent le courant au pont.",r:"Les barres sont sous tension. Ne vous en approchez pas sans cadenassage."},{id:"elingue",g:4,s:!0,n:"\xC9lingue en sangle",d:"La sangle en polyester entoure la charge. Elle ne raye pas les surfaces. Une \xE9tiquette indique sa charge nominale.",r:"Si la sangle a une coupure, une br\xFBlure ou une \xE9tiquette illisible, retirez-la du service."},{id:"chaine",g:4,s:!1,n:"\xC9lingue en cha\xEEne",d:"L'\xE9lingue en cha\xEEne d'alliage r\xE9siste aux ar\xEAtes et \xE0 la chaleur. Une plaque indique sa charge nominale.",r:"Si un maillon est allong\xE9, tordu ou us\xE9, retirez l'\xE9lingue du service."},{id:"manille",g:4,s:!1,n:"Manille",d:"La manille relie une \xE9lingue \xE0 un point de levage. Son axe se visse.",r:"Vissez l'axe \xE0 fond. Ne remplacez jamais l'axe par un boulon."},{id:"palonnier",g:4,s:!1,n:"Palonnier",d:"Le palonnier est une poutre de levage. Il r\xE9partit la charge et garde les \xE9lingues presque verticales.",r:"Le palonnier a sa propre plaque de charge nominale. Son poids compte dans le poids \xE0 lever."},{id:"guide",g:4,s:!0,n:"C\xE2ble guide",d:"Le c\xE2ble guide est attach\xE9 \xE0 la charge. L'\xE9lingueur le tient pour contr\xF4ler la rotation et le balancement.",r:"Tenez-vous loin de la charge. Ne guidez jamais une charge avec les mains."}],Ua=[{s:"theory",q:"Un nouvel employ\xE9 conna\xEEt les boutons de la bo\xEEte de commande. Peut-il utiliser le pont roulant ?",a:["Non, pas avant une formation th\xE9orique et pratique","Oui, s'il lit d'abord la plaque de charge nominale du pont","Oui, si un coll\xE8gue exp\xE9riment\xE9 le regarde faire","Non, seul le superviseur peut utiliser le pont"],c:0,e:"Conna\xEEtre les boutons ne suffit pas : il faut aussi savoir v\xE9rifier le pont, \xE9linguer et lire les signaux. Un instructeur donne une formation th\xE9orique et pratique (RSST, art. 254.1)."},{s:"theory",q:"Le pont a une charge nominale de 5 t. La charge p\xE8se 4,9 t et le palonnier 0,3 t. Que faites-vous ?",a:["Je ne l\xE8ve pas : le total est de 5,2 t","Je l\xE8ve : la charge seule p\xE8se moins de 5 t","Je l\xE8ve en vitesse lente pour r\xE9duire l'effort","Je l\xE8ve : le limiteur bloquera une surcharge"],c:0,e:"Le poids des accessoires compte : 4,9 t + 0,3 t = 5,2 t. La vitesse lente ne r\xE9duit pas le poids. Le limiteur prot\xE8ge le pont, mais il ne sert pas \xE0 peser."},{s:"theory",q:"Le pont a un limiteur de charge. Vous ne connaissez pas le poids de la caisse. Que faites-vous ?",a:["Je trouve le poids de la caisse avant de lever","Je l\xE8ve : le limiteur bloque si c'est trop lourd","Je l\xE8ve de 10 cm pour voir si le limiteur bloque","Je l\xE8ve en vitesse lente pour m\xE9nager le pont"],c:0,e:"Le limiteur ne sert pas \xE0 peser. Une \xE9lingue peut casser avant que le limiteur bloque la lev\xE9e. Cherchez le poids sur le bon de livraison ou sur la pi\xE8ce."},{s:"theory",q:"Les 2 \xE9lingues font un angle de 30\xB0 avec l'horizontale. Que faites-vous ?",a:["Je prends des \xE9lingues plus longues","Je l\xE8ve : \xE0 30\xB0, chaque \xE9lingue porte la moiti\xE9","Je l\xE8ve lentement pour r\xE9duire la force des \xE9lingues","Je prot\xE8ge les coins de la charge, puis je l\xE8ve"],c:0,e:"\xC0 30\xB0, la force dans chaque \xE9lingue double : chaque \xE9lingue porte tout le poids de la charge. La vitesse ne change pas cette force. Visez 60\xB0 ou plus ; sous 30\xB0, ne levez pas."},{s:"theory",q:"La charge p\xE8se 2 000 kg. Les 2 \xE9lingues font un angle de 30\xB0 avec l'horizontale. Quelle force porte chaque \xE9lingue ?",a:["2 000 kg","1 000 kg","1 150 kg","4 000 kg"],c:0,e:"Chaque \xE9lingue porte la moiti\xE9 du poids (1 000 kg), multipli\xE9e par le facteur d'angle. \xC0 30\xB0, le facteur est 2 : 1 000 kg \xD7 2 = 2 000 kg."},{s:"theory",q:"Une \xE9lingue a une charge nominale de 2 000 kg en levage vertical. Vous l'utilisez en n\u0153ud coulant. Que faites-vous ?",a:["Je lis l'\xE9tiquette : en n\u0153ud coulant, la valeur est plus basse","Je compte 2 000 kg : le type d'\xE9lingage ne change pas la valeur","Je compte 4 000 kg : le n\u0153ud coulant serre mieux la charge","Je compte 2 000 kg si l'angle reste de 60\xB0 ou plus"],c:0,e:"En n\u0153ud coulant, l'\xE9lingue se plie autour de la charge : sa charge nominale baisse. L'\xE9tiquette donne la valeur pour chaque type d'\xE9lingage : vertical, n\u0153ud coulant et panier."},{s:"theory",q:"Pourquoi arr\xEAter la charge \xE0 10 cm du sol apr\xE8s le d\xE9collage ?",a:["Pour v\xE9rifier l'\xE9quilibre, les \xE9lingues et le frein","Pour laisser le limiteur peser la charge","Pour laisser le c\xE2ble se placer dans les rainures du tambour","Pour v\xE9rifier que la vitesse lente fonctionne"],c:0,e:"\xC0 10 cm, un probl\xE8me d'\xE9quilibre, d'\xE9lingage ou de frein est visible sans danger : la charge ne tombe pas de haut. Si la charge penche, d\xE9posez-la et corrigez l'\xE9lingage."},{s:"theory",q:"Le crochet est \xE0 1 m du centre de la caisse. Que faites-vous avant de lever ?",a:["Je centre le crochet avec le pont ou le chariot","Je l\xE8ve lentement : la caisse va se centrer seule sous le crochet","Je demande \xE0 l'\xE9lingueur de retenir la caisse","Je raccourcis une \xE9lingue pour compenser l'\xE9cart"],c:0,e:"Une lev\xE9e en biais fait balancer la charge au d\xE9collage. La charge peut frapper l'\xE9lingueur, et le c\xE2ble peut sortir des rainures du tambour."},{s:"theory",q:"Apr\xE8s un arr\xEAt, la charge se balance vers le nord. Comment arr\xEAter le balancement ?",a:["Un petit mouvement vers le nord","Un mouvement rapide vers le sud, contre la charge","L'\xE9lingueur retient la charge avec les mains","Je descends la charge au sol en vitesse rapide"],c:0,e:"Un petit mouvement dans le sens du balancement replace le crochet au-dessus de la charge. Un mouvement rapide en sens contraire augmente le balancement."},{s:"theory",q:"Un travailleur est \xE0 son poste, sur le trajet de la charge. Que faites-vous ?",a:["Je klaxonne, puis je contourne ou j'attends qu'il parte","Je monte la charge plus haut que sa t\xEAte et je passe au-dessus","Je klaxonne et je passe vite au-dessus de son poste","Je passe en vitesse lente au-dessus de son poste"],c:0,e:"Une charge suspendue peut tomber \xE0 tout moment. Ne passez jamais au-dessus d'une personne : m\xEAme haut, m\xEAme lentement, m\xEAme apr\xE8s le klaxon."},{s:"theory",q:"\xC0 quelle hauteur transportez-vous la charge ?",a:["Le plus bas possible, juste au-dessus des obstacles","Le plus haut possible, au-dessus des t\xEAtes","\xC0 la hauteur des yeux, pour bien la voir","Au ras du sol, pour pouvoir la poser vite en cas de besoin"],c:0,e:"Une charge basse tombe de moins haut et balance moins. Elle doit quand m\xEAme passer au-dessus des obstacles sans les toucher."},{s:"theory",q:"Un coll\xE8gue veut monter sur le crochet pour atteindre une lumi\xE8re au plafond. Que faites-vous ?",a:["Je refuse : le pont roulant ne l\xE8ve pas de personnes","J'accepte s'il porte un harnais attach\xE9 au bloc-crochet","J'accepte si je monte le crochet en vitesse lente","J'accepte s'il se tient \xE0 la charge, pas au crochet"],c:0,e:"Le pont roulant l\xE8ve des charges, jamais des personnes. Un mouvement impr\xE9vu ou une chute peut tuer. Pour le travail en hauteur, utilisez un \xE9quipement fait pour lever des personnes."},{s:"theory",q:"Vous d\xE9placez une charge avec la bo\xEEte de commande. O\xF9 marchez-vous ?",a:["\xC0 c\xF4t\xE9 de la charge, face au trajet","Devant la charge, \xE0 reculons, pour la voir","Sous la charge, pour la garder droite","Derri\xE8re la charge, pr\xE8s de l'\xE9lingue"],c:0,e:"\xC0 c\xF4t\xE9 de la charge, vous voyez la charge et le trajet. \xC0 reculons, vous pouvez tr\xE9bucher. Sous la charge, vous \xEAtes dans la zone de chute."},{s:"theory",q:"Un travailleur qui n'est pas le signaleur fait le signal d'arr\xEAt d'urgence. Que faites-vous ?",a:["J'arr\xEAte tout de suite","Je continue : seul le signaleur donne les signaux","Je demande au signaleur de confirmer","Je termine le mouvement, puis j'arr\xEAte"],c:0,e:"Toute personne peut donner le signal d'arr\xEAt d'urgence. Ob\xE9issez tout de suite : la personne voit peut-\xEAtre un danger que vous ne voyez pas."},{s:"theory",q:"Le signaleur fait un signal que vous ne comprenez pas. Que faites-vous ?",a:["J'arr\xEAte et je demande de refaire le signal","Je fais le mouvement le plus probable, lentement","Je continue le mouvement en cours","Je klaxonne et je continue le mouvement"],c:0,e:"Un mauvais mouvement peut frapper l'\xE9lingueur. Un signal pas clair veut dire : arr\xEAtez."},{s:"theory",q:"\xC0 quoi sert la fin de course haute ?",a:["\xC0 couper la mont\xE9e si le bloc-crochet s'approche du tambour","\xC0 arr\xEAter la mont\xE9e \xE0 la bonne hauteur pendant chaque levage","\xC0 r\xE9duire la vitesse de mont\xE9e pr\xE8s du plafond","\xC0 bloquer la mont\xE9e si la charge est trop lourde"],c:0,e:"La fin de course haute est une s\xE9curit\xE9, pas une commande. Faites-en l'essai au d\xE9but du quart, \xE0 vide et lentement. Ensuite, arr\xEAtez toujours la mont\xE9e vous-m\xEAme."},{s:"theory",q:"Pendant l'inspection, vous trouvez des fils cass\xE9s sur le c\xE2ble de levage. Que faites-vous ?",a:["Je l'\xE9tiquette hors service et j'avise","J'utilise le pont seulement pour des charges l\xE9g\xE8res","Je coupe les fils qui d\xE9passent et je continue","Je note le d\xE9faut et je fais la lev\xE9e pr\xE9vue"],c:0,e:"Un c\xE2ble endommag\xE9 peut casser sans avertir, m\xEAme avec une charge l\xE9g\xE8re. Le pont reste hors service jusqu'\xE0 la r\xE9paration."},{s:"theory",q:"Une pi\xE8ce est coinc\xE9e dans le chariot. Le m\xE9canicien doit monter pour la d\xE9bloquer. Que faut-il faire avant ?",a:["Ouvrir le sectionneur principal et le cadenasser","Appuyer sur l'arr\xEAt d'urgence de la bo\xEEte de commande","Monter le crochet au plus haut, hors du passage","Dire \xE0 l'op\xE9rateur de ne pas toucher aux boutons"],c:0,e:"Un d\xE9blocage demande un cadenassage, comme un entretien ou une r\xE9paration. Un arr\xEAt d'urgence se r\xE9arme, et un avertissement s'oublie : seul le cadenas emp\xEAche un d\xE9marrage impr\xE9vu (RSST, art. 188.1 \xE0 188.13)."},{s:"theory",q:"Le courant coupe pendant que la charge est en l'air. Que faites-vous ?",a:["Je rel\xE2che les boutons et je reste l\xE0","Je pars chercher le m\xE9canicien, puis je reviens pr\xE8s de la charge","J'appuie plusieurs fois sur Monter pour relancer","Je demande \xE0 l'\xE9lingueur de soutenir la charge"],c:0,e:"Rel\xE2chez les boutons : au retour du courant, le pont ne repartira pas seul. Restez pr\xE8s de la charge et faites d\xE9gager la zone en dessous jusqu'\xE0 la d\xE9pose."},{s:"theory",q:"La charge est en l'air et vous devez quitter le poste. Que faites-vous ?",a:["Je d\xE9pose la charge avant de partir","Je monte la charge au-dessus des t\xEAtes et je pars","Je coupe le courant au sectionneur et je pars","J'appuie sur l'arr\xEAt d'urgence et je pars"],c:0,e:"Une charge suspendue peut tomber ou \xEAtre heurt\xE9e. Ne la laissez jamais sans surveillance : d\xE9posez-la avant de quitter le poste."},{s:"theory",q:"Une poutre de 6 m tourne pendant le transport. Comment l'\xE9lingueur la contr\xF4le-t-il ?",a:["Avec un c\xE2ble guide, loin de la charge","Avec les mains, du c\xF4t\xE9 oppos\xE9 \xE0 la colonne","Devant la poutre, pour la freiner","Avec une barre, en poussant le bout"],c:0,e:"Le c\xE2ble guide garde l'\xE9lingueur loin de la charge. Pr\xE8s de la charge, il peut \xEAtre coinc\xE9 entre la charge et un obstacle."},{s:"discover",q:"Quelle pi\xE8ce emp\xEAche les \xE9lingues de sortir du crochet ?",a:["Le linguet de s\xE9curit\xE9","Le bloc-crochet","La goupille de la manille","Le tambour"],c:0,e:"Le linguet ferme l'ouverture du crochet. S'il est cass\xE9, absent ou bloqu\xE9 ouvert, n'utilisez pas le crochet."},{s:"discover",q:"Sur la bo\xEEte de commande, quel bouton coupe tous les mouvements ?",a:["Le bouton d'arr\xEAt d'urgence","Le bouton Marche de la bo\xEEte","Le bouton Vitesse 2","Le bouton Descendre"],c:0,e:"Le bouton rouge en forme de champignon coupe tous les mouvements. Faites-en l'essai au d\xE9but du quart."},{s:"discover",q:"O\xF9 lisez-vous la charge maximale que le pont peut lever ?",a:["Sur la plaque de charge nominale","Sur l'\xE9tiquette de chaque \xE9lingue","Sur la bo\xEEte de commande","Sur le sectionneur principal"],c:0,e:"La plaque est sur une poutre, lisible du sol. L'\xE9tiquette de l'\xE9lingue donne seulement la charge nominale de l'\xE9lingue."},{s:"discover",q:"\xC0 quoi servent les marques N, S, E, O ?",a:["\xC0 relier chaque bouton au sens du mouvement","\xC0 indiquer le chemin vers les sorties de secours","\xC0 d\xE9limiter la zone de levage au sol","\xC0 indiquer o\xF9 ranger la bo\xEEte de commande"],c:0,e:"V\xE9rifiez la marque avant de bouger : un mauvais bouton envoie la charge dans le mauvais sens."},{s:"discover",q:"Crochet au plus bas, combien de tours de c\xE2ble restent sur le tambour ?",a:["Au moins 2 tours","Au moins un demi-tour","Aucun, si le c\xE2ble est neuf","Au moins 10 tours"],c:0,e:"Les tours qui restent sur le tambour soulagent la fixation du c\xE2ble. Sans eux, la fixation porte toute la charge et peut c\xE9der."},{s:"discover",q:"Quel accessoire garde l'\xE9lingueur loin de la charge ?",a:["Le c\xE2ble guide","Le palonnier","La manille","Le linguet de s\xE9curit\xE9"],c:0,e:"L'\xE9lingueur tient le c\xE2ble guide \xE0 distance. Il contr\xF4le la rotation de la charge sans se placer pr\xE8s d'elle."},{s:"discover",q:"Quelle pi\xE8ce coupe l'alimentation du pont pour l'entretien ?",a:["Le sectionneur principal","Le bouton d'arr\xEAt d'urgence","La fin de course haute","Le bouton Marche"],c:0,e:"Le sectionneur se cadenasse. L'arr\xEAt d'urgence ne remplace pas le cadenassage : une autre personne peut le r\xE9armer."},{s:"discover",q:"\xC0 quoi sert un palonnier ?",a:["\xC0 garder les \xE9lingues presque verticales","\xC0 augmenter la charge nominale du pont roulant","\xC0 remplacer les \xE9lingues us\xE9es","\xC0 amortir le balancement de la charge"],c:0,e:"Le palonnier r\xE9partit la charge et r\xE9duit l'angle des \xE9lingues. Il a sa propre plaque de charge nominale, et son poids compte dans le poids \xE0 lever."}],Sc="Toutes les vignettes de l'\xE9tape sont vues. Faites le quiz de l'\xE9tape pour v\xE9rifier ce que vous avez retenu.",ka=[{r:"Inspectez le pont et les accessoires avant chaque quart",art:{th:"Inspection et fin de course"}},{r:"Respectez la charge nominale, accessoires compris",art:{th:"Charge nominale"}},{r:"Gardez un angle des \xE9lingues de 60\xB0 ou plus",art:{th:"\xC9lingage et angle des \xE9lingues"}},{r:"Centrez le crochet sur la charge et faites une lev\xE9e d'essai \xE0 10 cm",art:{th:"Centre de gravit\xE9 et crochet"}},{r:"Ne passez jamais une charge au-dessus d'une personne",art:{th:"Zone de levage et personnes"}},{r:"Ne montez jamais sur la charge ou sur le crochet",art:{th:"Zone de levage et personnes"}},{r:"D\xE9marrez et arr\xEAtez doucement",art:{th:"Balancement de la charge"}},{r:"Klaxonnez avant de d\xE9placer le pont",art:{th:"Zone de levage et personnes"}},{r:"Arr\xEAtez si le signal n'est pas clair",art:{th:"Communication et signaux"}},{r:"Ne laissez jamais une charge suspendue sans surveillance",art:{th:"Zone de levage et personnes"}}].map((i,e)=>({...i,v:`R\xE8gle ${e+1}. ${i.r}.`})),Iu=[{s:"Je reconnais les situations \xE0 risque et les r\xE8gles de pr\xE9vention.",tab:"theory"},{s:"Je nomme les pi\xE8ces essentielles du pont roulant et leur fonction.",tab:"discover"},{s:"Je calcule l'effet de l'angle des \xE9lingues sur la force.",tab:"theory"},{s:"Je connais les signaux \xE0 bras normalis\xE9s.",tab:"theory"},{s:"Je sais quel geste pr\xE9vient chaque situation de la section Pr\xE9vention.",tab:"demo"},{s:"Je fais l'inspection avant utilisation sans oublier de point.",tab:"ex"}],Du=[{t:"Pratique au simulateur",d:"Les exercices not\xE9s de la section Conduite."},{t:"Pratique supervis\xE9e",d:"Sur un vrai pont roulant, avec votre instructeur, d'abord \xE0 vide."},{t:"\xC9valuation",d:"L'instructeur \xE9value l'inspection, l'\xE9lingage et les man\u0153uvres."},{t:"Autorisation de l'employeur",d:"L'employeur autorise l'op\xE9rateur pour les ponts de son milieu."},{t:"Mise \xE0 jour",d:"Formation de rappel selon la politique de l'employeur et les changements d'\xE9quipement."}],mi=[{k:"zone",t:"Zone de travail",ok:"Zone d\xE9gag\xE9e, aucun obstacle sur le trajet du pont.",bad:"Une \xE9chelle est appuy\xE9e contre le chemin de roulement."},{k:"plaque",t:"Plaque de charge nominale",ok:"Plaque lisible du sol : 5 t.",bad:"Plaque absente : charge nominale inconnue."},{k:"boite",t:"Bo\xEEte de commande",ok:"Bo\xEEtier intact, boutons identifi\xE9s et lisibles.",bad:"Un bouton reste enfonc\xE9 quand on le rel\xE2che."},{k:"urgence",t:"Arr\xEAt d'urgence",ok:"L'arr\xEAt d'urgence coupe tous les mouvements.",bad:"Le pont continue de bouger apr\xE8s l'arr\xEAt d'urgence."},{k:"klaxon",t:"Klaxon",ok:"Le klaxon fonctionne.",bad:"Le klaxon ne fonctionne pas."},{k:"cable",t:"C\xE2ble de levage",ok:"C\xE2ble propre, bien enroul\xE9, aucun fil cass\xE9.",bad:"Plusieurs fils cass\xE9s et un \xE9crasement sur le c\xE2ble."},{k:"crochet",t:"Crochet",ok:"Crochet sans fissure, ouverture normale, il pivote librement.",bad:"Le crochet est ouvert : son ouverture est d\xE9form\xE9e."},{k:"linguet",t:"Linguet de s\xE9curit\xE9",ok:"Le linguet se ferme seul sur le crochet.",bad:"Le linguet est cass\xE9 et reste ouvert."},{k:"fdc",t:"Fin de course haute",ok:"\xC0 vide et lentement, la mont\xE9e s'arr\xEAte avant le tambour.",bad:"La mont\xE9e ne s'arr\xEAte pas : le bloc-crochet s'approche du tambour."},{k:"frein",t:"Frein du palan",ok:"Le crochet reste immobile quand on rel\xE2che le bouton.",bad:"Le crochet descend un peu apr\xE8s le rel\xE2chement du bouton."},{k:"marques",t:"Marques de direction",ok:"Les mouvements correspondent aux lettres N, S, E, O.",bad:"Le bouton Nord fait avancer le pont vers le sud."},{k:"elingue",t:"\xC9lingues",ok:"Sangles sans coupure, \xE9tiquettes lisibles.",bad:"Une sangle a une coupure et une \xE9tiquette illisible."}];var wc=i=>Math.max(0,i.width)*Math.max(0,i.height);function zu(i,e){let t={left:i.left,top:i.top,width:i.width,height:i.height};for(let n of e){if(!n||n.width<2||n.height<2)continue;let s=t.left+t.width,r=t.top+t.height;if(n.right<=t.left||n.left>=s||n.bottom<=t.top||n.top>=r)continue;let a=[{left:t.left,top:t.top,width:n.left-t.left,height:t.height},{left:n.right,top:t.top,width:s-n.right,height:t.height},{left:t.left,top:t.top,width:t.width,height:n.top-t.top},{left:t.left,top:n.bottom,width:t.width,height:r-n.bottom}],o=a[0];for(let l of a)wc(l)>wc(o)&&(o=l);wc(o)<1||(t=o)}return t}function Ec(i){let e=[];for(let t of i)for(let n of document.querySelectorAll(t)){if(!n.isConnected||n.hidden)continue;let s=getComputedStyle(n);if(s.display==="none"||s.visibility==="hidden"||+s.opacity==0)continue;let r=n.getBoundingClientRect();r.width>1&&r.height>1&&e.push(r)}return e}function Uu(i,e,t,n,s){let r=n.left+n.width/2,a=n.top+n.height/2,o=Math.max(r,e-r,1),l=Math.max(a,t-a,1);i.fov=2*cr.radToDeg(Math.atan(Math.tan(cr.degToRad(s)/2)*(2*l)/t)),i.aspect=o/l,i.setViewOffset(2*o,2*l,o-r,l-a,e,t),i.updateProjectionMatrix()}function ku(i,e,t){i.clearViewOffset(),i.fov=e,i.aspect=t,i.updateProjectionMatrix()}function Ps(i,e){return new T(-Math.sin(i)*Math.cos(e),-Math.sin(e),-Math.cos(i)*Math.cos(e))}function dr(i,e,t,n,s,r,a=.5){let o=Math.abs(t.y)>.98?new T(0,0,1):new T(0,1,0),l=new T().crossVectors(t,o).normalize(),c=new T().crossVectors(l,t).normalize(),h=new T,u=0,d=a*s/2,p=a*r/2;for(let g=0;g<8;g++){h.set(g&1?i.max.x:i.min.x,g&2?i.max.y:i.min.y,g&4?i.max.z:i.min.z).sub(e);let v=Math.abs(h.dot(l)),m=Math.abs(h.dot(c)),f=h.dot(t);u=Math.max(u,n*v/d-f,n*m/p-f,-f+.2)}return u}function Nu(i,e,t,n){let s=new Ms,r=0;for(let a of e){let o=a.clone().sub(i),l=o.length();s.set(i,o.normalize()),s.far=l+.01;let c=s.intersectObjects(n,!1)[0];(!c||t.has(c.object))&&r++}return e.length?r/e.length:1}var Je=i=>document.querySelector(i),Rn=i=>[...document.querySelectorAll(i)],Yn=i=>String(i).replace(/[&<>"]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[e]),Oi=i=>Yn(i).replace(/\*\*(.+?)\*\*/g,"<b>$1</b>"),Is=(i,e,t)=>Math.max(e,Math.min(t,i)),Tc=i=>{let e=[...i];for(let t=e.length-1;t>0;t--){let n=Math.floor(Math.random()*(t+1));[e[t],e[n]]=[e[n],e[t]]}return e},Oa=["Un pont roulant est un appareil de levage. Il l\xE8ve et d\xE9place des charges lourdes dans un b\xE2timent, au-dessus du plancher.","Le pont de la formation est un **pont bipoutre de 5 t**. Il roule sur un chemin de roulement fix\xE9 aux colonnes. Le chariot porte le palan et roule sur les poutres.","Le pont fait **3 mouvements** : le pont (nord et sud), le chariot (est et ouest) et le levage (monter et descendre). L'op\xE9rateur commande les mouvements avec la **bo\xEEte de commande**.","Chaque mouvement a 2 vitesses. Un premier cran donne la vitesse lente. Un deuxi\xE8me cran donne la vitesse rapide."],bt=-Math.PI/2,Ac=55,gi=1.6,Na=(i,e)=>i.getWorldPosition(new T).z>4,Ou=(i,e)=>i.getWorldPosition(new T).x<e.bridge.position.x,Tv=i=>i.getWorldPosition(new T).y>5,Av={chemin:{yaw:bt-.6,pitch:-.22,fill:.72,focus:Na,clipX:9},poutre:{yaw:bt+.25,pitch:-.3,fill:.74},sommier:{yaw:bt-.55,pitch:.35,fill:.55,focus:Na},galets:{yaw:bt-.55,pitch:-.3,fill:.45,focus:Na},butoirs:{yaw:bt-.55,pitch:.3,fill:.55,focus:(i,e)=>Na(i)&&Math.abs(i.getWorldPosition(new T).x-e.bridge.position.x)<4},marques:{yaw:bt,pitch:-.32,fill:.82,focus:Ou},chariot:{yaw:bt+.6,pitch:.38,fill:.55},palan:{yaw:bt+.6,pitch:.32,fill:.55},tambour:{yaw:bt+.25,pitch:.35,fill:.5},cable:{yaw:bt+.45,pitch:-.12,fill:.72},bloc:{yaw:bt+.45,eye:gi,fill:.42},crochet:{yaw:-.55,eye:gi,fill:.4},linguet:{yaw:.35,pitch:.12,fill:.3},fdc:{yaw:Math.PI/2+.55,pitch:.3,fill:.4},boite:{yaw:bt+.2,pitch:.35,fill:.5,box:"pendant"},urgence:{yaw:bt+.2,pitch:.35,fill:.5,box:"button"},sectionneur:{yaw:bt,eye:gi,fill:.42},plaque:{yaw:bt+.15,pitch:-.4,fill:.48,focus:Ou},klaxon:{yaw:bt-.45,pitch:.12,fill:.3},gyrophare:{yaw:bt+.5,pitch:.3,fill:.32,focus:Tv},feston:{yaw:bt-.4,pitch:-.3,fill:.68},collecteur:{yaw:bt+.5,pitch:-.3,fill:.62,clipX:5},elingue:{yaw:bt+.5,eye:gi,fill:.5},chaine:{yaw:bt+.5,eye:gi,fill:.5},manille:{yaw:bt+.5,eye:gi,fill:.3,focus:i=>i.position.z>0&&i.position.y<-.95},palonnier:{yaw:bt+.5,eye:gi,fill:.55},guide:{yaw:bt+.5,eye:gi,fill:.55}},Rv={yaw:-Math.PI/4,pitch:.3,fill:.86},Fu={iso:[-Math.PI/4,.3],cote:[0,.12],face:[-Math.PI/2,.12],dessous:[-Math.PI/4,-.25]},Cv=2.65,Rc=i=>`${i.n}. ${i.d} ${i.r}`,Fa=class{constructor(e){this.app=e,this.idx=-1,this.seen=new Set(e.store.get("partsSeen",[])),this.filter=e.store.get("partsFilter","key"),this.orbit={yaw:-Math.PI/4,pitch:.35,dist:24,target:new T(0,6,0)},this.cam={yaw:-Math.PI/4,pitch:.35,dist:24,target:new T(0,6,0)},this.buildList(),addEventListener("keydown",t=>{e.mode!=="explore"||this.quiz||t.target.closest&&t.target.closest("input, select, textarea")||(t.key==="ArrowRight"&&(t.preventDefault(),this.step(1)),t.key==="ArrowLeft"&&(t.preventDefault(),this.step(-1)))}),Je("#xp-side").addEventListener("click",t=>{let n=t.target.closest("[data-act]");n&&(n.dataset.act==="xp-prev"&&this.step(-1),n.dataset.act==="xp-next"&&this.step(1),n.dataset.act==="xq-start"&&this.startQuiz())}),Je("#xp-foot").addEventListener("click",t=>{let n=t.target.closest("[data-act]");n&&n.dataset.act==="xp-prev"&&this.step(-1),n&&n.dataset.act==="xp-next"&&this.step(1)}),Rn("#xp-view [data-view]").forEach(t=>t.addEventListener("click",n=>{n.stopPropagation(),this.setView(t.dataset.view)})),Je("#explore").insertAdjacentHTML("beforeend",`<button type="button" id="xp-whole" class="xp-whole" hidden title="Revenir \xE0 la vue d'ensemble du pont roulant">${Ot("overview")}<span>Vue d'ensemble</span></button>`),Je("#xp-whole").addEventListener("click",t=>{t.stopPropagation(),this.overview()})}buildList(){let e=ot.filter(s=>s.s).length;this.ref=new Map;let t=0;ur.forEach((s,r)=>ot.forEach((a,o)=>{a.g===r&&this.ref.set(o,String(++t).padStart(2,"0"))}));let n=`<div class="xp-guide">
      <p class="xp-goal"><b>Objectif :</b> ${Yn(Cs("discover").lead.replace(/^Objectif : /,""))}</p>
      <ol class="xp-steps"><li>Commencez par les pi\xE8ces <span class="star">\u2605</span> <b>essentielles</b>.</li><li>Choisissez une pi\xE8ce : elle <b>s'allume</b> sur le pont.</li><li>Lisez <b>\xE0 quoi elle sert</b> et sa <b>r\xE8gle de s\xE9curit\xE9</b>.</li></ol></div>
      <div class="xp-filter" role="group" aria-label="Pi\xE8ces affich\xE9es"><button data-filter="key"><span class="star">\u2605</span> Essentielles <small>${e}</small></button><button data-filter="all">Toutes <small>${ot.length}</small></button></div>`;ur.forEach((s,r)=>{let a=ot.map((o,l)=>[o,l]).filter(([o])=>o.g===r);n+=`<section class="xp-sec${a.some(([o])=>o.s)?" has-key":""}" data-cat="${r}"><div class="xp-cat"><span>${Yn(s)}</span><span class="xp-cat-n"></span></div>`;for(let[o,l]of a)n+=`<button class="xp-item${o.s?" key":""}${this.seen.has(o.id)?" seen":""}" data-part="${l}"><span class="xp-star">${o.s?'<span class="star" title="Pi\xE8ce essentielle">\u2605</span>':""}</span><span class="xp-nm"><span class="xp-ref">${this.ref.get(l)}</span>${Yn(o.n)}</span><span class="xp-ck" aria-label="vue">\u2714</span></button>`;n+="</section>"}),Je("#xp-list").innerHTML=n,Je("#xp-list").addEventListener("click",s=>{let r=s.target.closest("[data-filter]");if(r){this.setFilter(r.dataset.filter);return}let a=s.target.closest("[data-part]");a&&(this.select(+a.dataset.part),this.say())}),this.setFilter(this.filter,!0)}setFilter(e,t=!1){this.filter=e,t||this.app.store.set("partsFilter",e),Je("#xp-list").classList.toggle("only-key",e==="key"),Rn(".xp-filter [data-filter]").forEach(n=>{let s=n.dataset.filter===e;n.classList.toggle("on",s),n.setAttribute("aria-pressed",String(s))}),!t&&this.idx>=0&&this.order().indexOf(this.idx)<0&&this.select(this.order()[0]),this.syncProgress()}order(){let e=[];return ur.forEach((t,n)=>ot.forEach((s,r)=>{s.g===n&&(this.filter!=="key"||s.s)&&e.push(r)})),e}step(e){let t=this.order(),n=t.indexOf(this.idx);this.select(n<0?e>0?t[0]:t[t.length-1]:t[((n+e)%t.length+t.length)%t.length]),this.say()}syncProgress(){let e=ot.filter(r=>r.s),t=e.filter(r=>this.seen.has(r.id)).length;Je("#xp-prog-txt").innerHTML=`<span class="star">\u2605</span> <b>${t} / ${e.length}</b> essentielles vues \xB7 ${this.seen.size} / ${ot.length} en tout`,Je("#xp-bar").style.width=`${t/e.length*100}%`,Rn(".xp-sec").forEach(r=>{let a=ot.filter(c=>c.g===+r.dataset.cat&&(this.filter!=="key"||c.s)),o=a.filter(c=>this.seen.has(c.id)).length,l=r.querySelector(".xp-cat-n");l.textContent=`${o} / ${a.length}`,l.classList.toggle("done",o===a.length&&o>0)});let n=this.order(),s=n.indexOf(this.idx);Je("#xp-count").textContent=s>=0?`${s+1} / ${n.length}`:`\u2013 / ${n.length}`}allKeySeen(){return ot.every(e=>!e.s||this.seen.has(e.id))}start(e=null){let t=this.app;if(this.quiz=null,document.body.classList.remove("xp-quiz"),t.mode="explore",t.world.clear(),t.sim.reset({x:0,z:0,hookY:Cv}),t.crane.rig.visible=!0,t.crane.update(t.simState(),0),t.showScreen(null),Je("#hud").classList.add("hidden"),Je("#explore").classList.remove("hidden"),this.snap=!0,this.layoutKey=null,e===null){this.overview();return}this.select(Math.max(0,ot.findIndex(n=>n.id===e)))}exit(e){let t=this.app;t.closeQuizInvite(),Je("#explore").classList.add("hidden"),document.body.classList.remove("xp-catalog","xp-quiz"),Je("#xp-label").style.display="none",t.crane.highlight(null),t.crane.rig.visible=!1,Je("#xp-whole").hidden=!0,ku(t.camera,Ac,innerWidth/innerHeight),this.idx=-1,t.mode="menu",t.showScreen("#menu"),e&&t.selectTab(e)}catalog(){return!document.body.classList.contains("xp-quiz")&&!document.body.classList.contains("mobile")&&window.innerWidth>1e3}overview(){this.idx=-1,this.app.crane.highlight(null),this.viewMode="iso",Je("#xp-label").style.display="none",Rn(".xp-detail").forEach(e=>e.remove()),Rn(".xp-item").forEach(e=>e.classList.remove("active")),this.syncProgress(),this.catalog()&&(this.syncViewBtns(),this.fillSheet()),this.aim()}select(e){this.hideLabel=!1;let t=ot.length;this.idx=(e+t)%t;let n=ot[this.idx];this.app.crane.highlight(n.id),this.viewMode=n.id==="pont"?"iso":"proche",Je("#xp-label").textContent=n.n,Rn(".xp-detail").forEach(a=>a.remove()),Rn(".xp-item").forEach(a=>a.classList.toggle("active",+a.dataset.part===this.idx)),document.body.classList.contains("xp-quiz")||this.markSeen(n);let r=Je(".xp-item.active");if(this.catalog()){this.syncProgress(),this.applyView(),this.fillSheet(),r&&requestAnimationFrame(()=>r.scrollIntoView({block:"nearest"}));return}if(r){let a=document.createElement("div");a.className="xp-detail",a.innerHTML=`<h4>\xC0 quoi \xE7a sert</h4><p>${Oi(n.d)}</p><div class="xp-safe"><h4>\u26A0 S\xE9curit\xE9</h4><p>${Oi(n.r)}</p></div>`,r.after(a),requestAnimationFrame(()=>{r.scrollIntoView({block:"nearest"}),a.scrollIntoView({block:"nearest"})})}this.aim(),this.syncProgress()}say(){this.idx>=0&&this.app.speakPage(Rc(ot[this.idx]))}markSeen(e){if(this.seen.has(e.id))return;this.seen.add(e.id),this.app.store.set("partsSeen",[...this.seen]);let t=Je(`.xp-item[data-part="${ot.indexOf(e)}"]`);t&&t.classList.add("seen"),this.syncProgress(),this.app.settings.student&&this.app.syncSteps(),e.s&&this.allKeySeen()&&setTimeout(()=>{this.app.mode==="explore"&&!this.quiz&&this.app.inviteQuiz(Je("#explore"),"xq-start","discover")},1200)}setView(e){this.viewMode=e,this.applyView()}applyView(){this.syncViewBtns(),this.aim()}syncViewBtns(){Rn("#xp-view [data-view]").forEach(e=>e.classList.toggle("on",e.dataset.view===this.viewMode))}layoutCatalog(){let e=this.app.mode==="explore"&&this.catalog();if(document.body.classList.toggle("xp-catalog",e),!e)return;let t=window.innerWidth,n=window.innerHeight,s=12,r=this.app.navWidth(),a=`${t}x${n}x${r}`;if(a===this.layoutKey)return;this.layoutKey=a;let o=r+s,l=Is(t*.19,290,380),c=o+l+s,h=t-c-s,u=Math.round(h*.6),d=h-u-s,p=Math.round((n-3*s)*.74),g=(v,m,f,w,S)=>Object.assign(Je(v).style,{left:`${m}px`,top:`${f}px`,width:`${w}px`,height:`${S}px`});g("#xp-right",o,s,l,n-2*s),g("#xp-sheet",c,s,d,p),g("#xp-view",c+d+s,s,u,p),g("#xp-foot",c,2*s+p,h,n-3*s-p)}fillSheet(){let e=Je("#xp-sheet"),t=Je("#xp-foot"),n=ot[this.idx],s=`<div class="xs-nav"><button data-act="xp-prev">\u25C0 Pr\xE9c\xE9dente</button><span>${Yn(Je("#xp-count").textContent)}</span><button data-act="xp-next" class="primary">Suivante \u25B6</button></div>`;if(!n){e.innerHTML=`<div class="xs-ref">Catalogue des pi\xE8ces</div><h2>Le pont roulant bipoutre</h2>${Oa.slice(0,2).map(r=>`<p>${Oi(r)}</p>`).join("")}`,t.innerHTML=`<div class="xs-row"><div class="xs-text"><h4>Pr\xE9sentation</h4>${Oa.slice(2).map(r=>`<p>${Oi(r)}</p>`).join("")}<p>Choisissez une pi\xE8ce dans l'index. La pi\xE8ce s'\xE9claire sur le pont.</p></div>${s}</div>`;return}e.innerHTML=`<div class="xs-ref">R\xE9f. ${this.ref.get(this.idx)} \xB7 ${Yn(ur[n.g])}${n.s?' \xB7 <span class="star">\u2605</span> Pi\xE8ce essentielle':""}</div>
      <h2>${Yn(n.n)}</h2><h4>Fonction</h4><p>${Oi(n.d)}</p>`,t.innerHTML=`<div class="xs-row"><div class="xs-text xs-safe"><h4>\u26A0 S\xE9curit\xE9</h4><p>${Oi(n.r)}</p></div>${s}</div>`}startQuiz(){this.app.closeQuizInvite(),document.body.classList.add("xp-quiz"),document.body.classList.remove("xp-catalog"),this.layoutKey=null;let t=Tc(ot.filter(n=>n.s&&n.id!=="pont")).slice(0,10);this.quiz={pool:t,k:0,good:0},this.askQuiz()}askQuiz(){let e=this.quiz;if(e.k>=e.pool.length){let s=Math.round(e.good/e.pool.length*100);s>=80&&this.app.progressSet("partsQuiz"),Je("#xq-body").innerHTML=`<div class="xq-head">Quiz en classe \xB7 Identification des pi\xE8ces</div>
        <h2>R\xE9sultat de la classe</h2><div class="rep-score">${e.good}<small> / ${e.pool.length}</small></div>
        <p class="quiz-verdict ${s>=80?"good":"bad"}">${s>=80?"\u2714 Objectif atteint":"\u21BA Objectif pas encore atteint"} (${s} %).</p>
        <div class="modal-actions"><button id="xq-again">Recommencer</button><button id="xq-end" class="primary">Terminer</button></div>`,Je("#xq-again").onclick=()=>this.startQuiz(),Je("#xq-end").onclick=()=>{this.quiz=null,document.body.classList.remove("xp-quiz"),this.layoutKey=null,this.overview()};return}let t=e.pool[e.k];this.select(ot.indexOf(t)),Je("#xp-label").style.display="none",this.hideLabel=!0;let n=Tc([t,...Tc(ot.filter(s=>s!==t&&s.id!=="pont")).slice(0,3)]);Je("#xq-body").innerHTML=`<div class="xq-head">Quiz en classe \xB7 Question ${e.k+1} / ${e.pool.length} \xB7 Score : ${e.good}</div>
      <p class="xq-q">Quelle est la pi\xE8ce allum\xE9e en bleu ?</p>
      <div class="xq-opts quiz-a">${n.map(s=>`<button data-xq="${ot.indexOf(s)}">${Yn(s.n)}</button>`).join("")}</div><div id="xq-fb"></div>`,Rn("#xq-body [data-xq]").forEach(s=>s.addEventListener("click",()=>{if(e.answered===e.k)return;e.answered=e.k;let r=+s.dataset.xq===ot.indexOf(t);r&&e.good++,Rn("#xq-body [data-xq]").forEach(a=>{+a.dataset.xq===ot.indexOf(t)&&a.classList.add("right")}),r||s.classList.add("wrong"),Je("#xq-body .xq-opts").classList.add("answered"),this.hideLabel=!1,Je("#xq-fb").innerHTML=`<div class="quiz-e">${r?'<b class="good">Bonne r\xE9ponse.</b>':`<b class="bad">C'est : ${Yn(t.n)}.</b>`} ${Oi(t.d)}</div>
        <div class="modal-actions"><button class="primary" id="xq-next">Suivante \u25B6</button></div>`,Je("#xq-next").onclick=()=>{e.k++,this.askQuiz()}}))}frameInfo(){let e=this.app.crane,t=new Yt;e.root.updateMatrixWorld(!0),e.hookBlock.updateMatrixWorld(!0),e.rig.updateMatrixWorld(!0);let n=this.idx>=0?ot[this.idx].id:"pont",s=Av[n]||{},r=[];if(this.focusList=[],n==="pont")t.expandByObject(e.bridge),t.expandByObject(e.hookBlock),t.expandByObject(e.rig);else if(s.box==="pendant"||s.box==="button")r=e.parts.boite.concat(e.parts.urgence),t.expandByObject(e.pendantBox),s.box==="button"&&(t.makeEmpty(),e.parts.urgence.forEach(a=>t.expandByObject(a)),t.expandByScalar(.06)),this.focusList=s.box==="button"?e.parts.urgence:e.parts.boite.slice(1);else{r=e.parts[n]||[];let a=s.focus?r.filter(o=>s.focus(o,e)):r;if(this.focusList=a,a.forEach(o=>t.expandByObject(o)),s.clipX){let o=e.bridge.position.x;t.min.x=Math.max(t.min.x,o-s.clipX),t.max.x=Math.min(t.max.x,o+s.clipX)}}return{box:t.isEmpty()?null:t,own:new Set(r),id:n,V:s,list:this.focusList}}viewRect(){let e=document.body.classList.contains("xp-catalog"),t=e?Je("#xp-view").getBoundingClientRect():{left:0,top:0,width:innerWidth,height:innerHeight},n=e?Ec(["#xp-view .xv-views","#xp-view .xv-hint"]):Ec(["#xp-right","#side-nav","#m-tabbar"]),s=zu({left:t.left,top:t.top,width:t.width,height:t.height},n),r=6;return{base:t,rect:{left:s.left-t.left+r,top:s.top-t.top+r,width:Math.max(40,s.width-2*r),height:Math.max(40,s.height-2*r)},abs:s}}aim(){var w,S,x,D;let e=this.app,t=e.crane,{box:n,own:s,id:r,V:a,list:o}=this.frameInfo();if(!n)return;let{base:l,rect:c}=this.viewRect();this.layoutKey2=`${Math.round(l.width)}x${Math.round(l.height)}:${Math.round(c.width)}x${Math.round(c.height)}`;let h=n.getCenter(new T),u=l.height/2/Math.tan(cr.degToRad(Ac)/2),d=this.viewMode==="proche"&&r!=="pont",p,g,v;d?{yaw:p,pitch:g,fill:v}={yaw:(w=a.yaw)!=null?w:bt,pitch:(S=a.pitch)!=null?S:.2,fill:(x=a.fill)!=null?x:.5}:([p,g]=Fu[this.viewMode]||Fu.iso,v=r==="pont"?Rv.fill:Math.min(.6,((D=a.fill)!=null?D:.5)+.05));let m=(A,R)=>{let I=1;for(let M=0;M<4&&(I=Math.max(.35,dr(n,h,Ps(A,R),u,c.width,c.height,v)),!!(d&&a.eye!==void 0));M++)R=Is(Math.asin(Is((a.eye-h.y)/I,-1,1)),-.85,.6);return{yaw:A,pitch:R,dist:I}},f=m(p,g);if(d){let A=[];e.scene.traverse(P=>{P.isMesh&&P.visible&&P.material&&!P.material.transparent&&!P.material.isMeshBasicMaterial&&A.push(P)});let R=[],I=Math.max(1,Math.ceil(o.length/10)),M=new Yt,_=new T;for(let P=0;P<o.length;P+=I){M.setFromObject(o[P]),M.getCenter(_),R.push(_.clone());for(let F of[0,3,5,6])R.push(new T(F&1?M.max.x:M.min.x,F&2?M.max.y:M.min.y,F&4?M.max.z:M.min.z).lerp(_,.25))}R.length||R.push(h.clone());let L=P=>h.clone().addScaledVector(Ps(P.yaw,P.pitch),-P.dist),C=-1;for(let[P,F]of[[0,0],[.3,0],[-.3,0],[0,.25],[.55,0],[-.55,0],[.3,.25],[-.3,.25],[0,-.25]]){let W=m(p+P,Is(g+F,-1,1.2)),H=Nu(L(W),R,s,A),Z=H-Math.abs(P)*.1-Math.abs(F)*.1;if(Z>C+1e-6&&(C=Z,f=W,this.lastVisible=H),Z>=.999)break}}Object.assign(this.orbit,f),this.orbit.target.copy(h),this.goalDist=f.dist,this.size=n.getSize(new T).length(),window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches&&(this.snap=!0)}probe(){let e=this.app.camera,{box:t}=this.frameInfo();if(!t)return null;let{base:n,abs:s}=this.viewRect();e.updateMatrixWorld();let r=u=>(u.project(e),[n.left+(u.x*.5+.5)*n.width,n.top+(-u.y*.5+.5)*n.height]),a=r(t.getCenter(new T)),o=1e9,l=-1e9,c=1e9,h=-1e9;for(let u=0;u<8;u++){let[d,p]=r(new T(u&1?t.max.x:t.min.x,u&2?t.max.y:t.min.y,u&4?t.max.z:t.min.z));o=Math.min(o,d),l=Math.max(l,d),c=Math.min(c,p),h=Math.max(h,p)}return{center:a.map(Math.round),zone:[s.left,s.top,s.width,s.height].map(Math.round),share:+Math.max((l-o)/s.width,(h-c)/s.height).toFixed(2),visible:this.viewMode==="proche"&&this.lastVisible!==void 0?+this.lastVisible.toFixed(2):1}}bindPointer(){let e=this.app.renderer.domElement,t=null,n=new Map,s=r=>{let a=this.goalDist||this.orbit.dist,o=this.size||5;this.orbit.dist=Is(this.orbit.dist*r,Math.max(.25,Math.min(a*.35,o*.6)),Math.max(a*3,8))};e.addEventListener("pointerdown",r=>{this.app.mode==="explore"&&(n.set(r.pointerId,[r.clientX,r.clientY]),t={x:r.clientX,y:r.clientY,moved:0})}),window.addEventListener("pointercancel",r=>{n.delete(r.pointerId),t=null}),window.addEventListener("pointermove",r=>{if(!t||this.app.mode!=="explore")return;if(n.has(r.pointerId)){let l=[...n.values()];if(n.set(r.pointerId,[r.clientX,r.clientY]),n.size>=2){let c=[...n.values()],h=Math.hypot(l[0][0]-l[1][0],l[0][1]-l[1][1]),u=Math.hypot(c[0][0]-c[1][0],c[0][1]-c[1][1]);h>10&&u>10&&s(h/u),t.moved+=99,t.x=r.clientX,t.y=r.clientY;return}}let a=r.clientX-t.x,o=r.clientY-t.y;t.moved+=Math.abs(a)+Math.abs(o),t.x=r.clientX,t.y=r.clientY,this.orbit.yaw-=a*.006,this.orbit.pitch=Is(this.orbit.pitch+o*.005,-.6,1.35)}),window.addEventListener("pointerup",r=>{n.delete(r.pointerId),t&&t.moved<6&&this.app.mode==="explore"&&!this.quiz&&this.pick(r),t=null}),e.addEventListener("wheel",r=>{this.app.mode==="explore"&&s(r.deltaY>0?1.1:.9)},{passive:!0})}pick(e){let t=this.app,n=document.body.classList.contains("xp-catalog")?Je("#xp-view").getBoundingClientRect():{left:0,top:0,width:innerWidth,height:innerHeight},s=new Te((e.clientX-n.left)/n.width*2-1,-((e.clientY-n.top)/n.height)*2+1);if(Math.abs(s.x)>1||Math.abs(s.y)>1)return;let r=new Ms;r.setFromCamera(s,t.camera);let a=[],o=new Map;for(let[u,d]of Object.entries(t.crane.parts))for(let p of d)a.push(p),o.set(p,u);let l=r.intersectObjects(a,!1)[0];if(!l)return;let c=o.get(l.object),h=ot.findIndex(u=>u.id===c);h>=0&&(this.filter==="key"&&!ot[h].s&&this.setFilter("all"),this.select(h),this.say())}update(e){let t=this.cam,n=this.orbit,s=this.snap?1:Math.min(1,e*5);this.snap=!1;let r=n.yaw-t.yaw;for(;r>Math.PI;)r-=2*Math.PI;for(;r<-Math.PI;)r+=2*Math.PI;t.yaw+=r*s,t.pitch+=(n.pitch-t.pitch)*s,t.dist=Math.exp(Math.log(t.dist)+(Math.log(n.dist)-Math.log(t.dist))*s),t.target.lerp(n.target,s);let a=this.app.camera;this.layoutCatalog();let{base:o,rect:l}=this.viewRect();`${Math.round(o.width)}x${Math.round(o.height)}:${Math.round(l.width)}x${Math.round(l.height)}`!==this.layoutKey2&&this.aim(),Uu(a,o.width,o.height,l,Ac);let h=t.target;a.position.set(h.x+Math.sin(t.yaw)*Math.cos(t.pitch)*t.dist,h.y+Math.sin(t.pitch)*t.dist,h.z+Math.cos(t.yaw)*Math.cos(t.pitch)*t.dist),a.position.y<.3&&(a.position.y=.3),a.lookAt(h),a.updateMatrixWorld();let u=Je("#xp-whole"),d=this.idx>=0&&ot[this.idx].id!=="pont"&&!this.quiz;if(u.hidden===d&&(u.hidden=!d),d){let w=this.viewRect().abs;u.style.left=`${Math.round(w.left+8)}px`,u.style.top=`${Math.round(w.top+8)}px`}let p=Je("#xp-label");if(this.idx<0||this.hideLabel||ot[this.idx].id==="pont"){p.style.display="none";return}let g=this.frameInfo().box;if(!g)return;let v=g.getCenter(new T),m=new T(v.x,g.max.y,v.z).project(a),f=document.body.classList.contains("xp-catalog")?Je("#xp-view").getBoundingClientRect():{left:0,top:0,width:innerWidth,height:innerHeight};p.style.left=`${f.left+(m.x*.5+.5)*f.width}px`,p.style.top=`${f.top+(-m.y*.5+.5)*f.height}px`,p.style.display=m.z<1&&Math.abs(m.x)<.98&&Math.abs(m.y)<.98?"block":"none"}};function fr(i){return String(i||"").replace(/\*\*/g,"").replace(/[\u{1F000}-\u{1FFFF}\u{2190}-\u{21FF}\u{2300}-\u{27BF}\u{2B00}-\u{2BFF}\u{FE0F}]/gu,"").replace(/≈/g,"environ").replace(/ /g," ").replace(/\s+/g," ").trim()}function Ba(i){return i.replace(/\s*\((?:RSST|CSA|art\.|article)[^)]*\)/gi,"").replace(/\b([Pp])lus (?=(?:votre|vos|le|la|les|l'|on|vous|il|elle|ils|elles|haut|bas|lourd|lourde|vite|loin|longue|long|grande|grand|forte|fort|stable|instable)\b)/g,"$1lu ").replace(/(\d)\s*km\/h/g,"$1 kilom\xE8tres-heure").replace(/(\d)\s*m\/s²/g,"$1 m\xE8tres par seconde carr\xE9e").replace(/(\d)\s*(kg|cm|mm|m)(?![\wÀ-ÿ])/g,(e,t,n)=>`${t} ${{kg:"kilos",cm:"centim\xE8tres",mm:"millim\xE8tres",m:"m\xE8tres"}[n]}`).replace(/(?<![\wÀ-ÿ])[A-ZÀÂÇÉÈÊËÎÏÔÛÙÜ]{2,}(?![\wÀ-ÿ])/g,e=>/^(RSST|CSA|ÉPI|SIMDUT|CNESST)$/.test(e)?e:e.toLowerCase()).replace(/…/g,".")}function Ha(i){let e=Ba(fr(i)),t=2166136261;for(let n=0;n<e.length;n++)t^=e.charCodeAt(n),t=Math.imul(t,16777619)>>>0;return t.toString(16).padStart(8,"0")}var Lv=1.1;var Bu="assets/voix/";function Cc(i){if(!/^fr/i.test(i.lang))return-1;let e=0;return/natural|neural|online/i.test(i.name)?e+=20:/google/i.test(i.name)&&(e+=10),/fr[-_]CA/i.test(i.lang)&&(e+=5),i.localService&&(e+=1),e}var Va=class{constructor(){var e,t;if(this.synth=typeof window!="undefined"&&window.speechSynthesis?window.speechSynthesis:null,this.enabled=!0,this.voice=null,this.current=null,this.pending=null,this.queue=[],this.rate=1,this.paused=!1,this.onchange=null,this.audio=typeof Audio!="undefined"?new Audio:null,this.audio&&(this.audio.preload="auto"),this.synth){let n=()=>{let s=this.synth.getVoices().filter(r=>Cc(r)>=0).sort((r,a)=>Cc(a)-Cc(r));this.voice=s[0]||null};n(),(t=(e=this.synth).addEventListener)==null||t.call(e,"voiceschanged",n)}}get recordings(){return typeof window!="undefined"&&window.VOIX||{}}get recordedCount(){return Object.keys(this.recordings).length}hasRecording(e){return!!this.recordings[Ha(e)]}get available(){return!!this.audio||!!this.synth}get speaking(){return!!(this.current||this.pending||this.queue.length)}clean(e){return fr(e)}prepare(e=[]){if(!(!this.enabled||typeof Audio=="undefined"))for(let t of e){let n=Ha(t);if(this.recordings[n]){let s=new Audio;s.preload="auto",s.src=Bu+n+".mp3"}}}say(e,t=!1){if(!this.enabled)return;let n=fr(e);if(n){if(t&&this.stop(),this.current){this.pending=n;return}this.start(n)}}sayAll(e){if(!this.enabled)return;let t=e.map(n=>fr(n)).filter(Boolean);t.length&&(this.stop(),this.queue=t.slice(1),this.start(t[0]))}setRate(e){this.rate=e,this.audio&&(this.audio.playbackRate=e)}changed(){this.onchange&&this.onchange()}start(e){let t={};this.current=t,this.paused=!1,this.changed();let n=()=>{if(this.current===t)if(this.current=null,this.pending){let r=this.pending;this.pending=null,this.start(r)}else this.queue.length?this.start(this.queue.shift()):this.changed()},s=Ha(e);if(this.audio&&this.recordings[s]){let r=()=>{this.current===t&&this.speakWeb(e,n)};this.audio.onended=n,this.audio.onerror=r,this.audio.src=Bu+s+".mp3",this.audio.playbackRate=this.rate,this.audio.defaultPlaybackRate=this.rate,this.audio.play().catch(r);return}this.speakWeb(e,n)}speakWeb(e,t){if(!this.synth){t();return}let n=this.current,s=Ba(e).match(/[^.!?…:;]+[.!?…:;]*\s*/g)||[Ba(e)],r=()=>{if(this.current!==n)return;let a=s.shift();if(!a||!a.trim()){s.length?r():t();return}let o=new SpeechSynthesisUtterance(a.trim());o.lang=this.voice?this.voice.lang:"fr-CA",this.voice&&(o.voice=this.voice),o.rate=Lv*this.rate,o.onend=()=>s.length?r():t(),o.onerror=t,this.synth.speak(o)};r()}stop(){let e=!!this.current;this.pending=null,this.queue=[],this.current=null,this.paused=!1,this.synth&&this.synth.cancel(),this.audio&&(this.audio.onended=null,this.audio.onerror=null,this.audio.pause()),e&&this.changed()}pause(){!this.current||this.paused||(this.paused=!0,this.audio&&!this.audio.paused&&this.audio.pause(),this.synth&&this.synth.speaking&&this.synth.pause(),this.changed())}resume(){this.paused&&(this.paused=!1,this.audio&&this.audio.src&&this.audio.paused&&this.current&&this.audio.play().catch(()=>{}),this.synth&&this.synth.resume(),this.changed())}setEnabled(e){this.enabled=e,e||this.stop()}};var Ga=7,Pv=40,pr=.38,Hu=30,Iv=Math.PI/180,Dv=i=>i<=0?0:i>=1?1:i*i*(3-2*i),Vu=[{key:"dz",d:9,keys:[[0,0],[3.5,3],[5.5,3],[9,0]]},{key:"dy",d:8,keys:[[0,0],[3,1.6],[4.5,1.6],[8,0]]},{key:"dx",d:9,keys:[[0,0],[3.5,-1.5],[5.5,-1.5],[9,0]]},{key:"beacon",d:5}];function Gu(i,e){for(let t=1;t<i.length;t++){let[n,s]=i[t-1],[r,a]=i[t];if(e<=r)return s+(a-s)*Dv((e-n)/(r-n))}return i[i.length-1][1]}var $a=class{constructor(e){this.app=e,this.cam=new Ut(Hu,1,.5,120),this.cam.layers.set(Ga),this.angle=-2.2,this.next=3,this.move=null,this.n=0,this.ready=!1,this.failed=!1}el(){return document.getElementById("home-3d")}active(){let e=this.app,t=this.el(),n=document.getElementById("tab-home");return!this.failed&&e.mode==="menu"&&n&&n.classList.contains("active")&&t&&t.parentElement.offsetParent!==null&&getComputedStyle(t.parentElement).display!=="none"&&!document.hidden}setup(){let e=this.app,t=e.crane;for(let a of[t.bridge,t.hookBlock,...t.ropes])a.traverse(o=>o.layers.enable(Ga));e.scene.traverse(a=>{a.isLight&&a.layers.enable(Ga)});let n=document.createElement("canvas");n.width=n.height=128;let s=n.getContext("2d"),r=s.createRadialGradient(64,64,4,64,64,64);r.addColorStop(0,"rgba(0,0,0,.30)"),r.addColorStop(.55,"rgba(0,0,0,.12)"),r.addColorStop(1,"rgba(0,0,0,0)"),s.fillStyle=r,s.fillRect(0,0,128,128),this.shadow=new he(new Rt(1,1),new Ct({map:new di(n),transparent:!0,depthWrite:!1})),this.shadow.rotation.x=-Math.PI/2,this.shadow.layers.set(Ga),e.scene.add(this.shadow),this.ready=!0}measure(e){let t=this.app.crane;t.update(e,0),t.root.updateMatrixWorld(!0),t.hookBlock.updateMatrixWorld(!0);let n=new Yt().expandByObject(t.bridge).expandByObject(t.hookBlock);this.floorY=n.min.y-1.2,n.min.y=this.floorY,this.center=n.getCenter(new T),this.box=n,this.fitKey=null,this.key=`${e.x}|${e.z}|${e.hookY}`}update(e,t){if(!this.active()){this.move=null,this.next=3;return}let n=this.app,s=n.crane,r=n.renderer;try{this.ready||this.setup();let a=n.simState();(!this.center||this.key!==`${a.x}|${a.z}|${a.hookY}`)&&this.measure(a);let o=window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches;o||(this.angle+=e*(Math.PI*2/Pv));let l={...a},c=!1;if(!o&&(this.move||(this.next-=e,this.next<=0&&(this.move={m:Vu[this.n++%Vu.length],t:0})),this.move)){let{m:C}=this.move;this.move.t+=e,C.key==="beacon"?c=!0:C.key==="dy"?l.hookY+=Gu(C.keys,this.move.t):l[C.key==="dx"?"x":"z"]+=Gu(C.keys,this.move.t),this.move.t>=C.d&&(this.move=null,this.next=5+Math.random()*5)}if(s.beaconOn=c,s.update(l,t),this.acc=(this.acc||0)+e,this.acc<1/30&&this.el().parentElement.classList.contains("live"))return;this.acc=0;let h=this.el(),u=h.getBoundingClientRect(),d=r.getPixelRatio(),p=Math.max(40,Math.round(u.width)),g=Math.max(40,Math.round(u.height));if(g>innerHeight||p>innerWidth)return;(h.width!==Math.round(p*d)||h.height!==Math.round(g*d))&&(h.width=Math.round(p*d),h.height=Math.round(g*d));let v=this.cam;v.aspect=p/g;let m=`${p}x${g}|${this.key}`;if(this.fitKey!==m){let C=g/2/Math.tan(Hu*Iv/2),P=0;for(let F=0;F<36;F++)P=Math.max(P,dr(this.box,this.center,Ps(F*Math.PI/18,pr),C,p,g,.95));this.dist=P,this.fitKey=m,this.f=C}let f=.5*(this.dist+dr(this.box,this.center,Ps(this.angle,pr),this.f,p,g,.95)),w=this.center;v.position.set(w.x+Math.sin(this.angle)*Math.cos(pr)*f,w.y+Math.sin(pr)*f,w.z+Math.cos(this.angle)*Math.cos(pr)*f),v.lookAt(w),v.updateProjectionMatrix();let S=s.hookPos;this.shadow.position.set(S.x,this.floorY,S.z),this.shadow.scale.set(4,4,1);let x=n.scene,D=x.background,A=x.fog;x.background=null,x.fog=null;let R=r.getClearColor(new Ve),I=r.getClearAlpha();r.setClearColor(this.paper(),1),r.setViewport(0,0,p,g),r.setScissor(0,0,p,g),r.setScissorTest(!0),r.clear(),r.render(x,v),r.setScissorTest(!1),r.setViewport(0,0,innerWidth,innerHeight),r.setClearColor(R,I),x.background=D,x.fog=A;let M=h.getContext("2d"),_=Math.round(g*d),L=Math.round(p*d);M.drawImage(r.domElement,0,r.domElement.height-_,L,_,0,0,L,_),h.parentElement.classList.add("live")}catch(a){console.warn("Accueil 3D indisponible",a),this.failed=!0;let o=this.el();o&&o.parentElement.classList.remove("live")}}paper(){let e=performance.now();if(this.paperC&&e-this.paperT<1e3)return this.paperC;this.paperT=e;let t=this.el().parentElement,n="rgb(255,255,255)";for(;t;){let r=getComputedStyle(t).backgroundColor;if(r&&!/rgba\(0, 0, 0, 0\)|transparent/.test(r)){n=r;break}t=t.parentElement}let s=n.match(/[\d.]+/g)||[255,255,255];return this.paperC=new Ve(`rgb(${Math.round(s[0])},${Math.round(s[1])},${Math.round(s[2])})`),this.paperC}};var Ds="\xA0",$u="(?:km\\/h|m\\/s\xB2|m\\/s|kg|km|cm|mm|m|t|%|\xB0|ans|points?|h|min|s|L|V|Mo|po|pi)",zv=[[/(\S) :(?=\s|$)/g,`$1${Ds}:`],[/« /g,`\xAB${Ds}`],[/ »/g,`${Ds}\xBB`],[new RegExp(`(\\d) (?=${$u}(?![\\w\xC0-\xFF]))`,"g"),`$1${Ds}`],[new RegExp(`(?<![\\d,.])(\\d{1,3})(\\d{3})(?=${Ds}${$u}(?![\\w\xC0-\xFF]))`,"g"),`$1${Ds}$2`]];function Uv(i){let e=i;for(let[t,n]of zv)e=e.replace(t,n);return e}var Wu=new Set(["SCRIPT","STYLE","TEXTAREA","INPUT","CODE","KBD"]);function Wa(i){if(i.nodeType===3){let t=i.parentNode;if(!t||Wu.has(t.nodeName))return;let n=i.nodeValue;if(!/[:«»\d]/.test(n))return;let s=Uv(n);s!==n&&(i.nodeValue=s);return}if(i.nodeType!==1||Wu.has(i.nodeName))return;let e=document.createTreeWalker(i,NodeFilter.SHOW_TEXT);for(let t=e.nextNode();t;t=e.nextNode())Wa(t)}function qu(i=document.body){Wa(i),new MutationObserver(t=>{for(let n of t)n.type==="characterData"?Wa(n.target):n.addedNodes.forEach(Wa)}).observe(i,{childList:!0,subtree:!0,characterData:!0})}var de="#23272b",gr="#4a4f55",Hi="#f5b800",Zu="#d6d6d0",Ns="#fbfaf7",zs="#e2cfa8",Lc="#e4dfd5",Wt="#c62828",hn="#2e7d32",jn="#1f4e79",zc="#e8c4a0",Ju="#ff8a1f",sn=i=>Math.round(i*100)/100,Pc='stroke-dasharray="6 2 1 2"';function De(i,e,t,{size:n=7.5,fill:s=de,anchor:r="start",weight:a=600,upper:o=!0,cls:l="",ls:c=.04}={}){return`<text${l?` class="${l}"`:""} x="${i}" y="${e}" fill="${s}" font-size="${n}" font-weight="${a}" letter-spacing="${c}em" text-anchor="${r}">${o?t.toUpperCase():t}</text>`}function qa(i,e,t,n,s=de,r=4.5){let a=Math.hypot(t,n),o=t/a,l=n/a,c=i-o*r,h=e-l*r,u=-l*r*.36,d=o*r*.36;return`<path d="M${sn(i)} ${sn(e)} L${sn(c+u)} ${sn(h+d)} L${sn(c-u)} ${sn(h-d)} Z" fill="${s}"/>`}function xi(i,e,t,n,{c:s=jn,w:r=1.2,s:a=4.5,both:o=!1}={}){let l=Math.hypot(t-i,n-e),c=(t-i)/l,h=(n-e)/l,u=a*.8,d=o?i+c*u:i,p=o?e+h*u:e;return`<path d="M${sn(d)} ${sn(p)} L${sn(t-c*u)} ${sn(n-h*u)}" stroke="${s}" stroke-width="${r}"/>`+qa(t,n,t-i,n-e,s,a)+(o?qa(i,e,i-t,e-n,s,a):"")}var Us=(i,e,t,n)=>`<path d="M${i} ${e} L${t} ${n}" stroke="${de}" stroke-width=".7"/><circle cx="${i}" cy="${e}" r="1.3" fill="${de}"/>`,Ic=(i,e,t)=>`<rect x="${i}" y="${e}" width="9" height="9" fill="${Ns}" stroke="${de}" stroke-width=".8"/>${De(i+4.5,e+7,String(t),{size:7,anchor:"middle",weight:700,ls:0})}`;function Xu(i,e,t,{d:n=5,step:s=4}={}){let r="";for(let a=i+n;a<=e;a+=s)r+=`M${sn(a)} ${t} l${-n} ${n}`;return`<path d="${r}" stroke="${de}" stroke-width=".55"/><path d="M${i} ${t} H${e}" stroke="${de}" stroke-width="1.5"/>`}var mr=(i,e,t=1)=>`<g transform="translate(${i} ${e}) scale(${t})"><circle r="7" fill="${hn}"/><path d="M-3.4 0.2 -1 2.8 3.6 -2.4" fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></g>`,Dc=(i,e,t=1)=>`<g transform="translate(${i} ${e}) scale(${t})"><circle r="7" fill="${Wt}"/><path d="M-3 -3 3 3 M3 -3 -3 3" stroke="#fff" stroke-width="1.8" stroke-linecap="round"/></g>`,Zn=i=>`<svg class="th-svg" viewBox="0 0 240 160" fill="none" stroke-linejoin="round">${i}</svg>`;function ks(i,e,t){let n=`<rect x="${i}" y="${t}" width="${e-i}" height="9" fill="${Hi}" stroke="${de}" stroke-width="1.1"/>`;for(let s=i+6;s<e-3;s+=12)n+=`<path d="M${s} ${t+1.5} l6 6" stroke="${de}" stroke-width=".45" opacity=".55"/>`;return n}var Fi=(i,e)=>`<rect x="${i-11}" y="${e+9}" width="22" height="9" fill="${Zu}" stroke="${de}" stroke-width="1"/><circle cx="${i}" cy="${e+13.5}" r="3.2" fill="${Ns}" stroke="${de}" stroke-width=".8"/>`;function vi(i,e,t,{rope:n=!0}={}){return(n?`<path d="M${i-1.5} ${e} V${t-12} M${i+1.5} ${e} V${t-12}" stroke="${gr}" stroke-width=".9"/>`:"")+`<rect x="${i-5}" y="${t-13}" width="10" height="8" rx="1" fill="${Hi}" stroke="${de}" stroke-width=".9"/><path d="M${i} ${t-5} v3 c0 3 -4.5 4 -4.5 7.5 c0 2.6 4.5 3.6 6.6 0.6" stroke="${de}" stroke-width="1.5" fill="none" stroke-linecap="round"/>`}function Bi(i,e,t="",{helmet:n=Hi}={}){let s=e-64;return`<g stroke="${de}" stroke-width="1" stroke-linecap="round"><path d="M${i-5} ${e} L${i-3} ${s+38} M${i+5} ${e} L${i+3} ${s+38}" stroke-width="3.2"/><rect x="${i-7}" y="${s+14}" width="14" height="25" rx="3" fill="${Ju}"/><path d="M${i-7} ${s+24} h14 M${i-7} ${s+30} h14" stroke="#e8e8e8" stroke-width="1.4"/><circle cx="${i}" cy="${s+7}" r="5.2" fill="${zc}"/><path d="M${i-6.5} ${s+5.5} a6.5 6.2 0 0 1 13 0 z" fill="${n}"/><path d="M${i-8} ${s+5.5} h16" stroke-width="1.2"/><g stroke-width="2.8" fill="none">${t}</g></g>`}var ge=120,Jn=150,Ee=Jn-64+18,Yu=(i,e)=>`<path d="M${i-6} ${e} a6 4 0 1 0 6 -4" stroke="${jn}" stroke-width="1.2" fill="none"/>`+qa(i,e-4,1,0,jn,4),kv={monter:"Monter",descendre:"Descendre",pont:"D\xE9placer le pont",chariot:"D\xE9placer le chariot",arret:"Arr\xEAt",urgence:"Arr\xEAt d'urgence",lentement:"Lentement"},ju={monter:()=>Bi(ge,Jn,`<path d="M${ge+7} ${Ee} L${ge+20} ${Ee+12} L${ge+20} ${Ee-12}"/><path d="M${ge-7} ${Ee} L${ge-12} ${Ee+22}"/>`)+`<path d="M${ge+20} ${Ee-12} v-7" stroke="${de}" stroke-width="1.6" stroke-linecap="round"/>`+Yu(ge+20,Ee-24)+xi(ge+34,Ee,ge+34,Ee-26,{c:hn}),descendre:()=>Bi(ge,Jn,`<path d="M${ge+7} ${Ee} L${ge+22} ${Ee+26}"/><path d="M${ge-7} ${Ee} L${ge-12} ${Ee+22}"/>`)+`<path d="M${ge+22} ${Ee+26} l2 7" stroke="${de}" stroke-width="1.6" stroke-linecap="round"/>`+Yu(ge+25,Ee+40)+xi(ge+40,Ee+8,ge+40,Ee+34,{c:hn}),pont:()=>Bi(ge,Jn,`<path d="M${ge+7} ${Ee} L${ge+34} ${Ee-4}"/><path d="M${ge-7} ${Ee} L${ge-12} ${Ee+22}"/>`)+`<path d="M${ge+34} ${Ee-4} l5 -6 M${ge+34} ${Ee-4} l6 -2" stroke="${de}" stroke-width="1.5" stroke-linecap="round"/>`+xi(ge+44,Ee-8,ge+64,Ee-8,{c:hn}),chariot:()=>Bi(ge,Jn,`<path d="M${ge+7} ${Ee} L${ge+20} ${Ee+12} L${ge+34} ${Ee+6}"/><path d="M${ge-7} ${Ee} L${ge-12} ${Ee+22}"/>`)+`<circle cx="${ge+36}" cy="${Ee+5}" r="3" fill="${zc}" stroke="${de}" stroke-width=".8"/><path d="M${ge+38} ${Ee+3} l6 0" stroke="${de}" stroke-width="1.6" stroke-linecap="round"/>`+xi(ge+48,Ee+3,ge+66,Ee+3,{c:hn}),arret:()=>Bi(ge,Jn,`<path d="M${ge+7} ${Ee} L${ge+40} ${Ee}"/><path d="M${ge-7} ${Ee} L${ge-12} ${Ee+22}"/>`)+xi(ge+30,Ee-10,ge+52,Ee-10,{c:Wt,both:!0}),urgence:()=>Bi(ge,Jn,`<path d="M${ge+7} ${Ee} L${ge+40} ${Ee}"/><path d="M${ge-7} ${Ee} L${ge-40} ${Ee}"/>`)+xi(ge+28,Ee-10,ge+52,Ee-10,{c:Wt,both:!0})+xi(ge-52,Ee-10,ge-28,Ee-10,{c:Wt,both:!0}),lentement:()=>Bi(ge,Jn,`<path d="M${ge+7} ${Ee} L${ge+20} ${Ee+12} L${ge+20} ${Ee-12}"/><path d="M${ge-7} ${Ee} L${ge+4} ${Ee+6} L${ge+18} ${Ee-2}"/>`)+`<path d="M${ge+20} ${Ee-12} v-7" stroke="${de}" stroke-width="1.6" stroke-linecap="round"/>`+De(ge+36,Ee-2,"Lent",{size:7,fill:jn})},Uc=i=>`<svg class="th-svg sig-svg" viewBox="52 74 150 82" fill="none" stroke-linejoin="round"><path d="M56 ${Jn} H198" stroke="${de}" stroke-width="1.2"/>${ju[i]()}</svg>`,Xa={"Cadre l\xE9gal (Qu\xE9bec)":Zn(De(120,16,"Ce que la loi exige",{anchor:"middle",size:9,weight:700})+`<path d="M60 20 H180" stroke="${de}" stroke-width=".7"/><rect x="10" y="30" width="68" height="92" fill="${Ns}" stroke="${de}" stroke-width="1.2"/>`+Ic(10,30,1)+`<rect x="18" y="46" width="52" height="32" fill="#fff" stroke="${de}" stroke-width=".9"/><rect x="22" y="50" width="12" height="15" fill="${Lc}" stroke="${de}" stroke-width=".7"/><circle cx="28" cy="55" r="3" fill="${zc}" stroke="${de}" stroke-width=".5"/><path d="M38 53 h26 M38 59 h22 M38 65 h26 M22 71 h42" stroke="${de}" stroke-width=".7"/><rect x="35" y="90" width="18" height="18" fill="#fff" stroke="${hn}" stroke-width="1.4"/><path class="th-draw" d="M38.5 99 l4 4 l8 -9" stroke="${hn}" stroke-width="2" fill="none"/>`+De(44,135,"Formation",{anchor:"middle",size:8,weight:700})+De(44,145,"RSST 254.1",{anchor:"middle",size:6.5,fill:gr})+`<rect x="86" y="30" width="68" height="92" fill="${Ns}" stroke="${de}" stroke-width="1.2"/>`+Ic(86,30,2)+ks(92,148,48)+Fi(120,48)+vi(120,66,98)+`<g class="th-blink">${mr(140,100,.9)}</g>`+De(120,135,"Inspection",{anchor:"middle",size:8,weight:700})+De(120,145,"chaque quart",{anchor:"middle",size:6.5,fill:gr})+`<rect x="162" y="30" width="68" height="92" fill="${Ns}" stroke="${de}" stroke-width="1.2"/>`+Ic(162,30,3)+`<path d="M172 44 h38 l10 10 v58 h-48 z" fill="#fff" stroke="${de}" stroke-width="1"/><path d="M210 44 v10 h10" stroke="${de}" stroke-width=".8"/>`+De(176,60,"CSA B167",{size:7.5,weight:700})+`<path d="M177 70 h36 M177 76 h30 M177 82 h36 M177 88 h26 M177 94 h34" stroke="${de}" stroke-width=".6"/>`+De(196,135,"Norme",{anchor:"middle",size:8,weight:700})+De(196,145,"CSA B167",{anchor:"middle",size:6.5,fill:gr})),"Charge nominale":Zn(ks(8,232,14)+`<rect x="92" y="25" width="56" height="17" fill="${Ns}" stroke="${de}" stroke-width="1"/>`+De(120,32,"Charge nominale",{anchor:"middle",size:4.6,ls:0})+De(120,40,"5 t",{anchor:"middle",size:8,weight:800})+Fi(60,14)+vi(60,32,76)+`<path d="M60 76 L40 98 M60 76 L80 98" stroke="${hn}" stroke-width="1.2"/><rect x="30" y="98" width="60" height="34" fill="${zs}" stroke="${de}" stroke-width="1.1"/>`+De(60,119,"4,2 t",{anchor:"middle",size:10,weight:800})+De(60,150,"4,2 t + 0,1 t = 4,3 t",{anchor:"middle",size:6.5,upper:!1})+mr(100,84)+Fi(180,14)+vi(180,32,76)+`<path d="M180 76 L158 98 M180 76 L202 98" stroke="${Wt}" stroke-width="1.2"/><rect x="148" y="98" width="64" height="34" fill="#9aa0a6" stroke="${de}" stroke-width="1.1"/>`+De(180,119,"6 t",{anchor:"middle",size:10,weight:800,fill:"#fff"})+`<g class="th-blink">${Dc(222,84)}</g>`+De(180,150,"Surcharge : ne levez pas",{anchor:"middle",size:6.5,upper:!1,fill:Wt})+Xu(6,234,133,{d:3,step:5})),"\xC9lingage et angle des \xE9lingues":Zn([[40,60,"1,15",hn],[120,45,"1,41","#b07800"],[200,30,"2",Wt]].map(([i,e,t,n])=>{let a=118-Math.tan(e*Math.PI/180)*26;return`<path d="M${i} ${a} L${i-26} 118 M${i} ${a} L${i+26} 118" stroke="${n}" stroke-width="1.8"/>`+vi(i,Math.max(8,a-30),a+4)+`<rect x="${i-34}" y="118" width="68" height="16" fill="${zs}" stroke="${de}" stroke-width="1"/><path d="M${i+26-12} 118 A12 12 0 0 0 ${sn(i+26-12*Math.cos(e*Math.PI/180))} ${sn(118-12*Math.sin(e*Math.PI/180))}" stroke="${de}" stroke-width=".7"/>`+De(i+8,115,`${e}\xB0`,{size:6.5,weight:700})+De(i,150,`\xD7 ${t}`,{anchor:"middle",size:10,weight:800,fill:n,ls:0})+De(i,129,"2 t",{anchor:"middle",size:7,weight:700})}).join("")+De(120,160,"",{})),"Centre de gravit\xE9 et crochet":Zn(ks(8,112,10)+Fi(60,10)+vi(60,28,70)+`<path d="M60 70 L36 96 M60 70 L84 96" stroke="${de}" stroke-width="1.1"/><rect x="22" y="96" width="76" height="24" fill="${zs}" stroke="${de}" stroke-width="1.1"/><path d="M22 96 h34 v24 h-34 z" fill="#b9a57d" stroke="${de}" stroke-width=".6"/><path d="M60 30 V140" stroke="${jn}" stroke-width=".7" ${Pc}/><circle cx="60" cy="108" r="4" fill="${Hi}" stroke="${de}" stroke-width="1"/>`+mr(100,76)+De(60,150,"Crochet centr\xE9",{anchor:"middle",size:7,weight:700})+ks(128,232,10)+Fi(196,10)+vi(196,28,70)+`<g class="th-wobble" style="transform-origin:196px 70px"><g transform="rotate(14 196 70)"><path d="M196 70 L172 96 M196 70 L220 96" stroke="${de}" stroke-width="1.1"/><rect x="158" y="96" width="76" height="24" fill="${zs}" stroke="${de}" stroke-width="1.1"/><path d="M158 96 h34 v24 h-34 z" fill="#b9a57d" stroke="${de}" stroke-width=".6"/><circle cx="180" cy="108" r="4" fill="${Hi}" stroke="${de}" stroke-width="1"/></g></g><path d="M196 30 V140" stroke="${jn}" stroke-width=".7" ${Pc}/><g class="th-blink">${Dc(228,64)}</g>`+De(180,150,"Crochet d\xE9cal\xE9",{anchor:"middle",size:7,weight:700,fill:Wt})),"Balancement de la charge":Zn(ks(6,234,12)+`<g class="pr-trolley">${Fi(80,12)}<g class="pr-pend" style="transform-origin:80px 30px">${vi(80,30,96)}<path d="M80 96 L64 112 M80 96 L96 112" stroke="${de}" stroke-width="1.1"/><rect x="56" y="112" width="48" height="20" fill="${zs}" stroke="${de}" stroke-width="1.1"/></g></g><rect x="196" y="58" width="12" height="82" fill="${Lc}" stroke="${de}" stroke-width="1"/>`+De(202,54,"Colonne",{anchor:"middle",size:5.5})+xi(30,150,90,150,{c:jn})+De(96,152,"D\xE9marrage brusque",{size:6.5,upper:!1})+`<path d="M80 30 V140" stroke="${jn}" stroke-width=".6" ${Pc}/>`+Xu(4,236,140,{d:3,step:5}).replace("M4 140 H236","M4 140 H236")),"Zone de levage et personnes":Zn(`<rect x="10" y="16" width="220" height="124" fill="${Lc}" stroke="${de}" stroke-width="1.2"/>`+De(14,12,"Vue de dessus",{size:6})+`<rect x="92" y="56" width="56" height="44" fill="#fff" stroke="${Wt}" stroke-width="1.2" stroke-dasharray="4 2"/>`+De(120,53,"Poste de travail",{anchor:"middle",size:5.5,fill:Wt})+`<circle cx="120" cy="78" r="7" fill="${Ju}" stroke="${de}" stroke-width="1"/><circle cx="120" cy="78" r="3.4" fill="${Hi}" stroke="${de}" stroke-width=".7"/><path d="M30 78 H210" stroke="${Wt}" stroke-width="1.2" stroke-dasharray="3 3" opacity=".8"/><g class="th-blink">${Dc(120,110,.8)}</g><path d="M30 78 V30 H210 V78" stroke="${hn}" stroke-width="2" stroke-dasharray="5 3"/>`+qa(210,80,0,1,hn,6)+mr(120,30,.8)+`<rect x="22" y="70" width="16" height="16" fill="${zs}" stroke="${de}" stroke-width="1"/>`+De(30,98,"D\xE9part",{anchor:"middle",size:5.5})+`<rect x="202" y="88" width="16" height="16" fill="none" stroke="${de}" stroke-width="1" stroke-dasharray="2 2"/>`+De(210,114,"D\xE9pose",{anchor:"middle",size:5.5})+De(120,152,"Jamais de charge au-dessus d'une personne",{anchor:"middle",size:7,upper:!1,weight:700})),"Communication et signaux":Zn(["monter","descendre","pont","arret","urgence","chariot"].map((i,e)=>{let t=30+e%3*78,n=e<3?76:152;return`<g transform="translate(${t} ${n-10}) scale(.62) translate(-120 -150)">${ju[i]()}</g>`+De(t+12,n,kv[i],{anchor:"middle",size:5.8,weight:700})}).join("")),"Inspection et fin de course":Zn(ks(6,160,10)+Fi(60,10)+`<rect x="74" y="20" width="10" height="7" fill="${Wt}" stroke="${de}" stroke-width=".8"/>`+Us(79,27,100,40)+De(102,42,"Fin de course",{size:5.5})+vi(60,28,100)+Us(58,54,30,50)+De(4,47,"C\xE2ble",{size:5.5})+`<path d="M55.5 98 l3.5 -4" stroke="${hn}" stroke-width="1.2"/>`+Us(56,96,26,108)+De(4,116,"Linguet",{size:5.5})+Us(61,102,92,120)+De(80,129,"Crochet",{size:5.5})+`<path d="M140 19 V58" stroke="${de}" stroke-width=".8"/><rect x="128" y="58" width="24" height="56" rx="3" fill="${Hi}" stroke="${de}" stroke-width="1.1"/><circle cx="140" cy="67" r="5" fill="${Wt}" stroke="${de}" stroke-width=".8"/>`+[0,1,2].map(i=>`<rect x="132" y="${77+i*11}" width="7" height="7" fill="#222" /><rect x="141" y="${77+i*11}" width="7" height="7" fill="#222"/>`).join("")+Us(145,66,172,60)+De(174,62,"Arr\xEAt d'urgence",{size:5.5})+Us(152,96,172,98)+De(174,100,"Bo\xEEte de commande",{size:5.5})+`<path d="M178 132 c10 -12 30 -12 40 0" stroke="${jn}" stroke-width="4" fill="none"/>`+De(198,146,"\xC9lingues",{anchor:"middle",size:5.5})+`<rect x="194" y="120" width="8" height="5" fill="#fff" stroke="${de}" stroke-width=".5"/>`),"\xC9nergie et cadenassage":Zn(`<rect x="40" y="18" width="80" height="110" fill="${Zu}" stroke="${de}" stroke-width="1.3"/>`+De(80,32,"Sectionneur",{anchor:"middle",size:7,weight:700})+De(80,41,"principal",{anchor:"middle",size:6})+`<rect x="114" y="66" width="18" height="10" fill="${gr}" stroke="${de}" stroke-width="1"/><path d="M128 71 L148 96" stroke="${Wt}" stroke-width="5" stroke-linecap="round"/>`+De(108,60,"ON",{size:5.5,anchor:"end"})+De(108,98,"OFF",{size:5.5,anchor:"end",weight:800})+`<path d="M150 100 v-8 a6 6 0 0 1 12 0 v8" stroke="${de}" stroke-width="2" fill="none"/><rect x="146" y="100" width="20" height="16" rx="2" fill="${Wt}" stroke="${de}" stroke-width="1"/><path d="M156 116 v8" stroke="${de}" stroke-width=".8"/><rect x="146" y="124" width="22" height="28" fill="#fff" stroke="${de}" stroke-width="1"/>`+De(157,133,"Danger",{anchor:"middle",size:5,fill:Wt,weight:800})+De(157,141,"Ne pas",{anchor:"middle",size:4.4})+De(157,147,"utiliser",{anchor:"middle",size:4.4})+`<g class="th-blink">${mr(196,108)}</g>`+De(196,126,"Cadenass\xE9",{anchor:"middle",size:6,weight:700})+`<path d="M40 140 H120" stroke="${de}" stroke-width=".7"/>`+De(80,150,"Aucun d\xE9marrage possible",{anchor:"middle",size:6,upper:!1}))};var O=i=>document.querySelector(i),dt=i=>[...document.querySelectorAll(i)],Ae=i=>String(i).replace(/[&<>"]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[e]),Ku=i=>Ae(i).replace(/\*\*(.+?)\*\*/g,"<b>$1</b>"),bn=i=>{let e=[...i];for(let t=e.length-1;t>0;t--){let n=Math.floor(Math.random()*(t+1));[e[t],e[n]]=[e[n],e[t]]}return e},Vi=(i,e=1)=>i.toFixed(e).replace(".",","),Gi=(i,e,t)=>Math.max(e,Math.min(t,i)),wt={get(i,e){try{let t=localStorage.getItem("pont-"+i);return t===null?e:JSON.parse(t)}catch{return e}},set(i,e){try{localStorage.setItem("pont-"+i,JSON.stringify(e))}catch{}}},Nv=i=>[i.t+".",i.d,...i.p].join(" "),yi=1/120,Qu=["pointerdown","mousedown","touchstart","keydown","click","wheel"],Ov=new T,ed=new T,_i=[.8,.9,1,1.15,1.3,1.5,1.75],kc=class{constructor(){this.muted=!1,this.ctx=null}init(){if(!this.ctx)try{let e=window.AudioContext||window.webkitAudioContext;this.ctx=new e,this.master=this.ctx.createGain(),this.master.gain.value=.5,this.master.connect(this.ctx.destination);let t=this.ctx.createOscillator(),n=this.ctx.createBiquadFilter(),s=this.ctx.createGain();t.type="sawtooth",t.frequency.value=70,n.type="lowpass",n.frequency.value=300,s.gain.value=0,t.connect(n),n.connect(s),s.connect(this.master),t.start(),this.motor={o:t,g:s}}catch{this.ctx=null}}setMuted(e){this.muted=e,this.master&&(this.master.gain.value=e?0:.5)}tone(e,t,n="square",s=.25,r=0){if(!this.ctx)return;let a=this.ctx.currentTime+r,o=this.ctx.createOscillator(),l=this.ctx.createGain();o.type=n,o.frequency.value=e,l.gain.setValueAtTime(s,a),l.gain.exponentialRampToValueAtTime(.001,a+t),o.connect(l),l.connect(this.master),o.start(a),o.stop(a+t+.05)}horn(){this.tone(440,.6,"square",.18),this.tone(554,.6,"square",.14)}thud(e=1){this.tone(70,.35*e+.1,"sine",.6*e),this.tone(140,.12,"triangle",.25*e)}snap(){this.tone(1800,.08,"square",.2),this.tone(900,.2,"sawtooth",.15,.03)}ding(){this.tone(880,.18,"sine",.2),this.tone(1320,.25,"sine",.15,.12)}buzz(){this.tone(160,.35,"sawtooth",.2)}setMotor(e,t){this.motor&&(this.motor.g.gain.setTargetAtTime(e*.12,this.ctx.currentTime,.08),this.motor.o.frequency.setTargetAtTime(60+e*50+(t?30:0),this.ctx.currentTime,.1))}},Nc=class{constructor(){this.keys=new Set,this.pd=new Set,this.zone=new Map,this.onAction=null,this.enabled=!1,this.device=matchMedia&&matchMedia("(pointer: coarse)").matches?"touch":"kbd",this.padWas=!1,this.onPad=null,this.onMenuA=null,addEventListener("keydown",e=>{if(e.target.closest&&e.target.closest("input, select, textarea"))return;e.repeat||(this.device="kbd");let t=e.key.length===1?e.key.toLowerCase():e.key;if(!(!this.enabled&&t!=="Escape")){if(["ArrowUp","ArrowDown","ArrowLeft","ArrowRight"," "].includes(t)&&e.preventDefault(),!e.repeat){let n={h:"horn",Enter:"rig"," ":"estop",e:"on",c:"camera",Escape:"pause"};n[t]&&this.onAction&&this.onAction(n[t])}this.keys.add(t),e.shiftKey&&this.keys.add("Shift")}}),addEventListener("keyup",e=>{let t=e.key.length===1?e.key.toLowerCase():e.key;this.keys.delete(t),e.shiftKey||this.keys.delete("Shift")}),addEventListener("blur",()=>{this.keys.clear(),this.pd.clear()}),this.padPrev={}}bindPendant(e,t){let n=e.querySelector(".pd-cross");if(e.querySelectorAll("[data-pd]").forEach(a=>{let o=a.dataset.pd,l=["up","down","n","s","e","o"].includes(o);if(a.addEventListener("pointerdown",c=>{if(!(c.pointerType!=="mouse"&&n&&n.contains(a)))if(c.preventDefault(),c.pointerType!=="mouse"&&(this.device="touch"),l){this.pd.add(o),a.classList.add("on"),a.dataset.y0=c.clientY;try{a.setPointerCapture(c.pointerId)}catch{}}else o==="fast"?(this.pd.has("fast")?this.pd.delete("fast"):this.pd.add("fast"),a.classList.toggle("on",this.pd.has("fast"))):t({estop:"estop",on:"on",horn:"horn",rig:"rig"}[o])}),l){(o==="up"||o==="down")&&a.addEventListener("pointermove",c=>{if(c.pointerType==="mouse"||!this.pd.has(o))return;let h=(c.clientY-+a.dataset.y0)*(o==="up"?-1:1);h>28?this.pd.add("fasth"):h<14&&this.pd.delete("fasth")});for(let c of["pointerup","pointercancel","lostpointercapture"])a.addEventListener(c,()=>{this.pd.delete(o),this.pd.delete("fasth"),a.classList.remove("on")})}}),!n)return;let s=()=>{let a=new Set;this.zone.forEach(o=>o.forEach(l=>a.add(l))),n.querySelectorAll("[data-pd]").forEach(o=>o.classList.toggle("on",a.has(o.dataset.pd))),n.classList.toggle("fast",a.has("fastz"))},r=a=>{let o=n.getBoundingClientRect(),l=a.clientX-(o.left+o.width/2),c=a.clientY-(o.top+o.height/2),h=Math.abs(l),u=Math.abs(c),d=new Set;Math.hypot(l,c)>Math.min(o.width,o.height)*.1&&(u>h*.45&&d.add(c<0?"n":"s"),h>u*.45&&d.add(l>0?"e":"o"),Math.max(h/(o.width/2),u/(o.height/2))>1.12&&d.add("fastz")),this.zone.set(a.pointerId,d),s()};n.addEventListener("pointerdown",a=>{if(a.pointerType!=="mouse"){a.preventDefault(),this.device="touch";try{n.setPointerCapture(a.pointerId)}catch{}r(a)}}),n.addEventListener("pointermove",a=>{this.zone.has(a.pointerId)&&r(a)});for(let a of["pointerup","pointercancel","lostpointercapture"])n.addEventListener(a,o=>{this.zone.delete(o.pointerId)&&s()})}read(){let e=this.keys,t=new Set(this.pd);this.zone.forEach(c=>c.forEach(h=>t.add(h)));let n=(...c)=>c.some(h=>e.has(h)),s=(n("ArrowUp","w")||t.has("n")?1:0)-(n("ArrowDown","s")||t.has("s")?1:0),r=(n("ArrowRight","d")||t.has("e")?1:0)-(n("ArrowLeft","a")||t.has("o")?1:0),a=(n("r")||t.has("up")?1:0)-(n("f")||t.has("down")?1:0),o=e.has("Shift")||t.has("fast")||t.has("fastz")||t.has("fasth"),l=navigator.getGamepads?[...navigator.getGamepads()].find(c=>c&&c.connected):null;if(!!l!==this.padWas&&(this.padWas=!!l,this.onPad&&this.onPad(!!l)),l){let c=x=>l.axes[x]||0,h=c(0),u=c(1),d=Math.hypot(h,u),p=d>.15?Math.min(1,(d-.15)/.75)/d:0,g=c(3),v=Math.abs(g)>.15?Math.min(1,(Math.abs(g)-.15)/.75):0,m=x=>!!(l.buttons[x]&&l.buttons[x].pressed),f=(m(12)?1:0)-(m(13)?1:0)||-u*p,w=(m(15)?1:0)-(m(14)?1:0)||h*p;(f||w||v||l.buttons.some(x=>x&&x.pressed))&&(this.device="pad"),s=s||f,r=r||w,a=a||-Math.sign(g)*v,o=o||l.buttons[7]&&l.buttons[7].value>.5;let S={0:"horn",1:"estop",2:"rig",3:"camera",8:"on",9:"pause"};for(let[x,D]of Object.entries(S)){let A=m(+x);A&&!this.padPrev[x]&&this.onAction&&(this.enabled||D==="pause"?this.onAction(D):+x==0&&this.onMenuA&&this.onMenuA()),this.padPrev[x]=A}}return this.enabled?{bridge:s,trolley:r,hoist:a,fast:o}:{bridge:0,trolley:0,hoist:0,fast:!1}}},Oc=class{constructor(){this.settings=Object.assign({inspection:!0,sound:!0,quality:"high",pass:75,scale:"auto",narration:!0,narrSlides:!1,student:!1},wt.get("settings",{})),this.store=wt,this.EXERCISES=pi,this.DEMOS=St,this.PARTS=ot,this.mode="menu",this.camIdx=0,this.progress=wt.get("progress",{})||{},this.best=wt.get("best",{})||{},this.settings.drive||(this.settings.drive="initiation"),this.sfx=new kc,this.sfx.setMuted(!this.settings.sound),this.narrator=new Va,this.narrator.setEnabled(!0),this.input=new Nc,this.input.onAction=t=>this.action(t),this.input.onPad=t=>this.flash(t?"Manette connect\xE9e. Bouton Menu \u2630 : pause. Aide : Outils, Manette.":"Manette d\xE9branch\xE9e."),this.input.onMenuA=()=>this.padPrimary(),this.input.bindPendant(O("#pendant"),t=>this.action(t)),this.explorer=new Fa(this),this.home3d=new $a(this),this.overview={yaw:.4,pitch:.5,dist:30},this.bindUI(),this.applyLook(),this.applyTouch(),this.buildMenu(),this.phone=Ru(this,{kicker:"Pont roulant",title:"Utilisation s\xE9curitaire du pont roulant",machine:"discover",machineLabel:"Le pont",practice:"ex",practiceTabs:["ex"],slide:t=>{this.mode==="menu"&&this.currentTab==="theory"&&(this.theoryUser=!0,this.showTheorySlide(this.theoryIdx+t))}}),this.applyLook(),this.clock=new Sa,this.acc=0,O("#loading").classList.add("hidden"),this.syncNav(),this.need3D=()=>this.init3D();for(let t of Qu)addEventListener(t,this.need3D,{capture:!0,passive:!0});let e=()=>{this.step3D()&&setTimeout(e,0)};requestAnimationFrame(()=>setTimeout(e,0)),setTimeout(()=>{this.steps3D||e()},250)}step3D(){if(this.ready3D||this.busy3D)return!1;let e=this.steps3D||(this.steps3D=[()=>{this.initRenderer(),this.explorer.bindPointer()},()=>{this.world=new La(this.scene),this.crane=new Ra(this.scene),this.crane.addDisconnect(this.scene,Ke-.32,-Ue-.55,-Math.PI/2)},()=>{this.sim=new Ia(this.world),this.safety=new Da(this.sim,this.world,(n,s,r)=>this.toast(n,s,r)),this.sim.on((n,s)=>this.onSimEvent(n,s));let t=new $t().setFromPoints([new T,new T(0,-1,0)]);this.plumb=new ua(t,new xa({color:2847641,dashSize:.18,gapSize:.12,transparent:!0,opacity:.9})),this.plumb.computeLineDistances(),this.plumb.visible=!1,this.plumb.frustumCulled=!1,this.scene.add(this.plumb),this.clock.getDelta(),this.loop()}]);this.busy3D=!0;try{e.shift()()}catch(t){console.error(t),e.length=0;let n=O("#loading");n.textContent="Erreur : impossible de d\xE9marrer la formation. La formation exige WebGL. "+t.message,n.classList.remove("hidden")}finally{this.busy3D=!1}if(!e.length){this.ready3D=!0;for(let t of Qu)removeEventListener(t,this.need3D,{capture:!0})}return!this.ready3D}init3D(){for(;this.step3D(););}ensure3D(){this.ready3D||this.init3D()}initRenderer(){let e=this.renderer=new aa({antialias:!0,preserveDrawingBuffer:!1});e.setPixelRatio(Math.min(2,window.devicePixelRatio||1)),e.setSize(innerWidth,innerHeight),e.shadowMap.enabled=this.settings.quality!=="low",e.shadowMap.type=Kl,e.outputColorSpace=zt,e.toneMapping=Ql,e.toneMappingExposure=1.05,O("#app").appendChild(e.domElement);let t=this.scene=new ys;t.background=new Ve(13226973),t.fog=new oa(13226973,45,110);let n=new xs(e);t.environment=n.fromScene(new Aa,.04).texture,t.environmentIntensity=.6,t.add(new _a(16777215,8422538,1));let s=new Ma(16777215,1.6);s.position.set(10,26,8),s.castShadow=!0,s.shadow.mapSize.set(2048,2048),Object.assign(s.shadow.camera,{left:-26,right:26,top:14,bottom:-14,near:1,far:70}),s.shadow.bias=-6e-4,t.add(s),this.camera=new Ut(55,innerWidth/innerHeight,.05,200),this.camera.position.set(-18,6,12),this.camera.lookAt(0,4,0),addEventListener("resize",()=>{e.setSize(innerWidth,innerHeight),this.camera.aspect=innerWidth/innerHeight,this.camera.updateProjectionMatrix(),this.settings.scale==="auto"&&this.applyLook(),this.fitSlideText()});let r=null;e.domElement.addEventListener("pointerdown",a=>{r={x:a.clientX,y:a.clientY}}),addEventListener("pointerup",()=>{r=null}),addEventListener("pointermove",a=>{if(!r||this.mode==="explore")return;let o=this.overview;o.yaw-=(a.clientX-r.x)*.006,o.pitch=Gi(o.pitch+(a.clientY-r.y)*.004,.1,1.4),r={x:a.clientX,y:a.clientY}}),e.domElement.addEventListener("wheel",a=>{this.mode!=="explore"&&(this.overview.dist=Gi(this.overview.dist*(a.deltaY>0?1.1:.9),8,60))},{passive:!0})}simState(){let e=this.sim;return{x:e.x,z:e.z,hookY:e.hookY,swingX:e.thx,swingZ:e.thz}}loop(){requestAnimationFrame(()=>this.loop());let e=Math.min(.05,this.clock.getDelta()),t=this.clock.elapsedTime;this.mode==="play"?this.updatePlay(e):this.mode==="demo"?this.updateDemo(e):this.input.read(),this.world.update(this.mode==="demo"?0:e),this.crane.beaconOn=this.sim.moving,this.crane.update(this.simState(),t);let n=!!this.sim.hookFall;this.crane.ropes.forEach(s=>{s.visible=!n});for(let s of this.world.loads)s.updateSlings(this.crane.hookPos,(s===this.sim.load,-1));if(this.updatePlumb(),this.mode==="menu"&&this.home3d.update(e,t),this.mode==="explore"?this.explorer.update(e):["play","demo","pause"].includes(this.mode)?this.updateCamera(e):this.mode!=="shot"&&this.idleCamera(t),this.render(),this.mode==="play"||this.mode==="demo"){let s=Math.max(Math.abs(this.sim.vx)/.9,Math.abs(this.sim.vz)/.6,Math.abs(this.sim.vy)/.22);this.sfx.setMotor(Math.min(1,s),Math.abs(this.sim.vy)>.01)}else this.sfx.setMotor(0)}updatePlumb(){let e=this.mode==="play"&&this.sim.assist&&!this.sim.hookFall;if(this.plumb.visible=e,!e)return;let t=this.sim.load&&this.sim.load.lifted?this.sim.load:null,n=this.crane.hookPos,s=t?t.x:n.x,r=t?t.z:n.z,a=t?t.g.position.y:n.y-.25;this.plumb.position.set(s,a,r),this.plumb.scale.set(1,Math.max(.01,a-.02),1)}render(){let e=this.renderer;if(this.mode==="explore"&&document.body.classList.contains("xp-catalog")){let t=O("#xp-view").getBoundingClientRect(),n=innerHeight;e.setScissorTest(!1),e.setViewport(0,0,innerWidth,n),e.setClearColor(14673644,1),e.clear(),e.setViewport(t.left,n-t.bottom,t.width,t.height),e.setScissor(t.left,n-t.bottom,t.width,t.height),e.setScissorTest(!0),e.render(this.scene,this.camera),e.setScissorTest(!1),e.setViewport(0,0,innerWidth,n);return}this.mode!=="explore"&&this.camera.aspect!==innerWidth/innerHeight&&(this.camera.aspect=innerWidth/innerHeight,this.camera.updateProjectionMatrix()),e.render(this.scene,this.camera)}idleCamera(e){let t=e*.04;this.camera.position.set(Math.sin(t)*22,7.5,Math.cos(t)*16),this.camera.lookAt(0,5.5,0)}updateCamera(e){let t=this.sim,n=this.crane.hookPos,s=this.camera,r=t.load&&t.load.lifted?t.load.g.position:null,a=Ov.set(n.x,r?r.y+.4:Gi(n.y*.7,1,4.5),n.z),o;if(this.mode==="demo"&&this.demo){let c=this.demo.cam;o=ed.set(...c.pos);let h=(this.camLook||(this.camLook=new T)).set(...c.look).lerp(a,.35);this.shake>0&&(this.shake=Math.max(0,this.shake-e),o.y+=(Math.random()-.5)*this.shake*.4),s.position.lerp(o,this.camSnap?1:Math.min(1,e*2)),this.camSnap=!1,s.lookAt(h);return}let l=this.camIdx%3;if(l===0)o=ed.set(Gi(n.x-8.5,-Ke-2,Ke),1.7,Gi(n.z+2.5,-Ue+.5,Ue+1.5)),this.opPos=this.opPos||o.clone(),this.opPos.lerp(o,Math.min(1,e*1.2)),s.position.copy(this.opPos),s.lookAt(a);else if(l===1){let c=this.overview;s.position.set(n.x-Math.cos(c.yaw)*Math.cos(c.pitch)*c.dist,1+Math.sin(c.pitch)*c.dist,n.z+Math.sin(c.yaw)*Math.cos(c.pitch)*c.dist),s.lookAt(n.x,2.5,n.z)}else{s.position.set(t.x-.01,22,t.z),s.up.set(1,0,0),s.lookAt(t.x,0,t.z),s.up.set(0,1,0);return}s.up.set(0,1,0)}showScreen(e){dt(".screen").forEach(t=>t.classList.add("hidden")),e&&O(e).classList.remove("hidden"),e&&e!=="#pause"&&O("#hud").classList.add("hidden"),this.input.enabled=!e&&this.mode==="play",this.syncNav()}syncNav(){let e=["inspection","brief","play","pause","report","demo","demo-end"].includes(this.mode);document.body.classList.toggle("with-nav",!e),document.body.classList.toggle("in-play",this.mode==="play"||this.mode==="pause"),document.body.classList.toggle("demo",this.mode==="demo"||this.mode==="demo-end")}navWidth(){return!document.body.classList.contains("with-nav")||document.body.classList.contains("phone-ui")?0:O("#side-nav").getBoundingClientRect().right}selectTab(e){if(!this.unlocked(e)){let n=Xn.findIndex(r=>r.tab===e),s=Xn.slice(1,n).find(r=>!this.stepReq(r.tab).done);if(s){this.flash(`\xC9tape verrouill\xE9e. Terminez d'abord l'\xE9tape ${s.n}, ${s.title} : ${this.stepReq(s.tab).text}.`);return}}if(this.setNavOpen(!1),(this.mode==="demo"||this.mode==="demo-end")&&this.quitDemo(!0),e==="discover"){this.ensure3D(),dt(".tabs button[data-tab]").forEach(n=>n.classList.toggle("active",n.dataset.tab===e)),this.syncNavToggle(),this.currentTab=e,this.mode!=="explore"&&this.explorer.start(null),this.enterStep(e);return}this.mode==="explore"&&this.explorer.exit(null),this.mode==="quiz"&&(this.mode="menu"),this.mode="menu",this.showScreen("#menu"),this.currentTab=e,dt(".tabs button[data-tab]").forEach(n=>n.classList.toggle("active",n.dataset.tab===e)),this.syncNavToggle(),dt(".tab").forEach(n=>n.classList.toggle("active",n.id==="tab-"+e));let t=O(".menu-main");t&&(t.scrollTop=0),this.enterStep(e),e==="theory"&&requestAnimationFrame(()=>this.fitSlideText())}enterStep(e){let t=Cs(e);this.stepsSeen=this.stepsSeen||wt.get("stepsSeen",{}),t&&t.n&&(this.stepsSeen[e]=!0,wt.set("stepsSeen",this.stepsSeen)),this.syncSteps(),t&&this.speakPage(e==="home"?za:t.voice)}setNavOpen(e){document.body.classList.toggle("nav-open",e);let t=O("#nav-toggle");t&&t.setAttribute("aria-expanded",String(e))}syncNavToggle(){let e=O("#nav-toggle .nt-cur"),t=O(".tabs button.active");e&&t&&(e.innerHTML=t.innerHTML)}stepReq(e){let t=this.progress,n=this.settings.level,s=n==="experimente"&&!!t.placement;if(n==="connais"||s){if(e==="theory")return{done:!!t.theoryQuiz||s,text:`r\xE9ussir le quiz de s\xE9curit\xE9 (80 %)${t.theoryQuiz||s?" \u2714":""}`};if(e==="discover")return{done:!!t.partsQuiz||s,text:`r\xE9ussir le quiz des pi\xE8ces (80 %)${t.partsQuiz||s?" \u2714":""}`};if(e==="demo")return{done:!!t.demosQuiz||s||St.every(r=>(this.demosSeen||{})[r.id]),text:`r\xE9ussir le quiz de pr\xE9vention ou voir toutes les d\xE9monstrations${t.demosQuiz||s?" \u2714":""}`};if(e==="synth")return{done:!!t.review||s,text:`r\xE9ussir le quiz de r\xE9vision (80 %)${t.review||s?" \u2714":""}`}}return e==="theory"?{done:cn.every(r=>this.theoryRead&&this.theoryRead[r.t])&&!!t.theoryQuiz,text:"voir toutes les vignettes et r\xE9ussir le quiz de s\xE9curit\xE9"}:e==="discover"?{done:this.explorer&&this.explorer.allKeySeen()&&!!t.partsQuiz,text:"voir les pi\xE8ces essentielles et r\xE9ussir le quiz des pi\xE8ces"}:e==="demo"?{done:St.every(r=>(this.demosSeen||{})[r.id]),text:"voir toutes les d\xE9monstrations"}:e==="synth"?{done:!!t.review,text:"r\xE9ussir le quiz de r\xE9vision"}:e==="ex"?{done:!1,text:""}:{done:!0,text:""}}unlocked(e){if(!this.settings.student)return!0;if(this.settings.level==="experimente")return e!=="ex"||!!this.progress.placement;let t=Xn.findIndex(n=>n.tab===e);return Xn.slice(1,t).every(n=>this.stepReq(n.tab).done)}progressSet(e){this.progress[e]=!0,wt.set("progress",this.progress),this.syncSteps()}syncSteps(){for(let e of Xn){let t=O(`.tabs button[data-tab="${e.tab}"]`);if(!t)continue;let n=e.n&&e.tab!=="home"&&(this.settings.student?this.stepReq(e.tab).done:(this.stepsSeen||{})[e.tab]);t.classList.toggle("done",!!n),t.classList.toggle("visited",!!n),t.classList.toggle("locked",!this.unlocked(e.tab));let s=O(`#course-path li[data-step="${e.tab}"]`);s&&(s.classList.toggle("done",!!n),s.classList.toggle("visited",!!n),s.classList.toggle("locked",!this.unlocked(e.tab)));let r=O(`[data-req="${e.tab}"]`);if(r){let a=this.stepReq(e.tab);r.hidden=!this.settings.student||!a.text,r.innerHTML=a.done?"<b>\u2714 \xC9tape termin\xE9e.</b> L'\xE9tape suivante est ouverte dans le menu des sections.":`<b>Pour terminer cette \xE9tape :</b> ${Ae(a.text)}.`}}document.body.classList.toggle("student",!!this.settings.student)}flash(e){let t=O("#flash");t||(t=document.createElement("div"),t.id="flash",t.setAttribute("role","status"),document.body.appendChild(t)),t.textContent=e,t.classList.add("on"),clearTimeout(this.flashT),this.flashT=setTimeout(()=>t.classList.remove("on"),4200)}speakPage(e){!this.settings.narrSlides||!e||this.narrator.sayAll([e])}syncVoiceBtn(){let e=O("#voice-btn");e&&(e.classList.toggle("off",!this.settings.narrSlides),e.setAttribute("aria-pressed",String(!!this.settings.narrSlides)))}buildMenu(){dt(".app-version").forEach(n=>{n.textContent=`v${fc}`});let e=n=>`<svg class="sec-ico" aria-hidden="true"><use href="#ic-${n}"/></svg>`;O("#home-fig").innerHTML=`<img src="assets/pont-roulant.webp?v=${fc}" width="900" height="700" decoding="async" alt="Le pont roulant bipoutre de 5 t utilis\xE9 dans la formation"><canvas id="home-3d" aria-hidden="true"></canvas>`,O("#course-path").innerHTML=Xn.filter(n=>n.tab!=="home").map(n=>`<li data-step="${n.tab}"${n.practice?' class="practice"':""}><button data-goto="${n.tab}">${e(n.icon)}${n.practice?'<span class="p-tag">Pratique</span>':""}<span class="p-step">${n.practice?"":n.n+". "}${n.title}</span><span class="p-goal">${n.goal}</span></button></li>`).join("");for(let n of Xn){let s=O(`#tab-${n.tab} .sec-head`);if(!s)continue;let r=n.practice?"":`<span class="step-num" aria-hidden="true">${String(n.n).padStart(2,"0")}</span>`,a=n.practice?"":`\xC9tape ${n.n} sur ${Pu}`,o=n.tab==="theory"?'<div class="sec-tools"><button class="sec-reset" id="sec-reset" title="Pour un nouveau groupe, remettre toutes les vignettes \xE0 \xAB non consult\xE9e \xBB"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 12a9 9 0 1 0 3-6.7" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/><path d="M3 4v5h5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>Tout d\xE9cocher</button></div>':"";s.classList.toggle("teal",!!n.n&&n.n%2===0),s.classList.toggle("slim",!!n.practice),s.innerHTML=`${e(n.icon)}${r}<div>${a?`<span class="kicker">${a}</span>`:""}<h2 class="tab-title">${n.title}</h2><p class="lead">${n.lead}</p><p class="req" data-req="${n.tab}" hidden></p></div>${o}`}let t=O("#sec-reset");t&&t.addEventListener("click",()=>this.resetTheory()),O("#level-row").innerHTML=bc.map(n=>`<button type="button" class="level-btn" role="radio" aria-checked="false" data-level="${n.id}"><b>${Ae(n.t)}</b><span>${Ae(n.d)}</span></button>`).join(""),dt("#level-row [data-level]").forEach(n=>n.addEventListener("click",()=>this.setLevel(n.dataset.level))),this.syncLevel(),this.buildTheoryDeck(),this.buildCalc(),this.buildDemoCards(),this.buildExerciseCards(),this.buildSynth(),this.syncSteps(),this.syncVoiceBtn(),this.selectTab("home")}buildTheoryDeck(){this.theoryRead=wt.get("theoryRead",{})||{},O("#theory").innerHTML=`<div class="sec-deck">
      <div class="sec-strip" role="tablist">${cn.map((e,t)=>`<button class="sec-thumb${this.theoryRead[e.t]?" read":""}" role="tab" data-slide="${t}" title="${Ae(e.t)}">
        <span class="th-mini">${Xa[e.t]||""}</span><span class="th-word">${Ae(e.w)}</span><i class="seen">\u2714</i></button>`).join("")}
        <button class="sec-thumb sec-quiz" data-act="quiz-rules" data-from="theory" title="Quiz de l'\xE9tape : r\xE9viser les r\xE8gles de s\xE9curit\xE9"><span class="th-mini"><svg class="sec-ico" aria-hidden="true"><use href="#ic-quiz"/></svg></span><span class="th-word">Quiz</span><i class="seen">\u2714</i></button></div>
      <div class="sec-slide" id="sec-slide"></div>
    </div>`,dt("#theory .sec-thumb[data-slide]").forEach(e=>e.addEventListener("click",()=>{this.theoryUser=!0,this.showTheorySlide(+e.dataset.slide)})),this.resetTheory=()=>{this.theoryRead={},wt.set("theoryRead",{}),dt("#theory .sec-thumb[data-slide]").forEach(e=>e.classList.remove("read")),this.markTheoryRead(cn[this.theoryIdx])},this.showTheorySlide(0)}showTheorySlide(e){let t=cn.length;e=(e+t)%t,this.theoryIdx=e;let n=cn[e],s=O("#sec-slide"),r=n.w==="\xC9lingage"?`<p class="th-more"><button class="sec-link" data-act="calc">Calculateur d'\xE9lingage \u25B8</button></p>`:"",a=n.w==="Signaux";s.classList.toggle("sig-slide",a),s.innerHTML=`${a?this.signalsHTML():`<figure class="th-fig">${Xa[n.t]||""}${n.img?`<figcaption>${Ae(n.img)}</figcaption>`:""}</figure>`}
      <div class="sec-text"><h3>${Ae(n.t)}</h3><p class="th-danger"><span class="th-warn" aria-label="Important">\u26A0</span> <span>${Ku(n.d)}</span></p><ul>${n.p.map(o=>`<li>${Ku(o)}</li>`).join("")}</ul>${r}</div>`,dt("#theory .sec-thumb[data-slide]").forEach(o=>{let l=+o.dataset.slide===e;o.classList.toggle("on",l),o.setAttribute("aria-selected",String(l))}),a&&this.bindSignals(),this.markTheoryRead(n),requestAnimationFrame(()=>this.fitSlideText()),this.theoryUser&&this.speakPage(Nv(n))}fitSlideText(){let e=O("#sec-slide .sec-text");if(!e||e.offsetParent===null)return;if(innerWidth<=1e3){e.style.fontSize="";return}let t=1.25;for(e.style.fontSize=t+"em";e.scrollHeight>e.clientHeight+1&&t>.68;)t-=.03,e.style.fontSize=t.toFixed(2)+"em"}markTheoryRead(e){let t=cn.every(s=>this.theoryRead[s.t]);this.theoryRead[e.t]=!0,wt.set("theoryRead",this.theoryRead);let n=O(`#theory .sec-thumb[data-slide="${cn.indexOf(e)}"]`);n&&n.classList.add("read"),this.settings.student&&this.syncSteps(),!t&&cn.every(s=>this.theoryRead[s.t])&&this.inviteQuiz(O("#sec-slide .th-fig")||O("#sec-slide"),"quiz-rules","theory")}inviteQuiz(e,t,n){if(!e)return;this.closeQuizInvite();let s=document.createElement("div");s.className="quiz-invite",s.setAttribute("role","dialog"),s.innerHTML=`<div class="qi-card"><p class="qi-t">\u2714 Vous avez tout consult\xE9.</p><p class="qi-q">${Ae(Sc)}</p>
      <div class="qi-acts"><button class="primary" data-act="${t}" data-from="${n}">Commencer le quiz</button><button class="qi-later">Plus tard</button></div></div>`,s.addEventListener("click",r=>{let a=r.target.closest("[data-act]");if(a&&a.dataset.act==="xq-start"){this.closeQuizInvite(),this.explorer.startQuiz();return}(a||r.target.closest(".qi-later"))&&this.closeQuizInvite()}),e.appendChild(s),this.speakPage(Sc)}closeQuizInvite(){dt(".quiz-invite").forEach(e=>e.parentNode.removeChild(e))}signalsHTML(){return`<div class="th-fig sig-fig"><div class="sig-grid">${Ls.map(e=>`<button class="gold sig" data-sig="${e.id}" title="${Ae(e.d)}"><span class="gold-pic">${Uc(e.id)}</span><span class="gold-r">${Ae(e.t)}</span></button>`).join("")}</div><p class="sig-desc" id="sig-desc">Touchez un signal pour lire sa description.</p></div>`}bindSignals(){dt("#sec-slide [data-sig]").forEach(e=>e.addEventListener("click",()=>{dt("#sec-slide [data-sig]").forEach(n=>n.classList.toggle("on",n===e));let t=Ls.find(n=>n.id===e.dataset.sig);O("#sig-desc").innerHTML=`<b>${Ae(t.t)} :</b> ${Ae(t.d)}`,this.speakPage(`${t.t}. ${t.d}`)}))}buildCalc(){let e=this.calcBox=document.createElement("div");e.className="calc sling-calc",e.innerHTML=`<div class="sc-in">
        <label>Poids de la charge et des accessoires <span><input type="range" id="c-m" min="200" max="5000" step="100" value="2000"> <b id="c-m-t"></b></span></label>
        <label>Angle des \xE9lingues avec l'horizontale <span><input type="range" id="c-a" min="20" max="90" step="5" value="60"> <b id="c-a-t"></b></span></label>
        <label>Charge nominale de chaque \xE9lingue (levage vertical) <span><select id="c-wll"><option value="1000">1 000 kg</option><option value="1600">1 600 kg</option><option value="2000" selected>2 000 kg</option><option value="3200">3 200 kg</option></select></span></label>
        <p class="note">Calcul pour 2 brins porteurs. Pour 3 ou 4 brins, comptez seulement 2 brins : la charge n'est jamais r\xE9partie de fa\xE7on \xE9gale.</p>
        <p class="note">Valeur pour un <b>levage vertical</b>. En n\u0153ud coulant, la charge nominale de l'\xE9lingue est plus basse : lisez l'\xE9tiquette.</p>
      </div><div class="sc-out"><svg id="c-svg" viewBox="0 0 240 150"></svg><div id="c-res"></div></div>`;let t=()=>{let n=+O("#c-m").value,s=+O("#c-a").value,r=+O("#c-wll").value,a=1/Math.sin(s*Math.PI/180),o=n/2*a;O("#c-m-t").textContent=`${n.toLocaleString("fr-CA")} kg`,O("#c-a-t").textContent=`${s}\xB0`;let l=o<=r&&s>=30,c=s<60,h=Math.tan(s*Math.PI/180)*70,u=128,d=Math.max(10,u-Math.min(h,110)),p=l?c?"#b07800":"#2e7d32":"#c62828";O("#c-svg").innerHTML=`<path d="M120 0 V${d}" stroke="#4a4f55" stroke-width="2"/><path d="M120 ${d} L50 ${u} M120 ${d} L190 ${u}" stroke="${p}" stroke-width="3"/><rect x="36" y="${u}" width="168" height="18" fill="#e2cfa8" stroke="#23272b"/><path d="M76 ${u} A26 26 0 0 0 ${50+26*Math.cos(s*Math.PI/180)} ${u-26*Math.sin(s*Math.PI/180)}" fill="none" stroke="#23272b"/><text x="82" y="${u-6}" font-size="11" font-weight="700" fill="#23272b">${s}\xB0</text><text x="120" y="${u+13}" font-size="11" font-weight="700" text-anchor="middle" fill="#23272b">${n.toLocaleString("fr-CA")} kg</text>`,O("#c-res").innerHTML=`<div class="calc-key"><span>Facteur d'angle</span><b>\xD7 ${Vi(a,2)}</b></div><div class="calc-key"><span>Force dans chaque \xE9lingue</span><b class="${l?"":"bad"}">${Math.round(o).toLocaleString("fr-CA")} kg</b></div>
        <p class="${l?c?"warn-t":"good":"bad"}"><b>${l?c?"\u26A0 Acceptable, mais visez 60\xB0 ou plus.":"\u2714 \xC9lingage conforme.":s<30?"\u2716 Angle sous 30\xB0 : ne levez pas.":"\u2716 \xC9lingues trop faibles : la force d\xE9passe leur charge nominale."}</b></p>`};O("#calc-slot-tools").appendChild(e),e.addEventListener("input",t),t()}buildDemoCards(){this.demosSeen=wt.get("demosSeen",{})||{},O("#demo-list").innerHTML=St.map((e,t)=>`<button class="card vcard${this.demosSeen[e.id]?" seen":""}" data-demo="${t}" title="${Ae(e.summary)}">
      <span class="vcard-pic"><img class="vcard-img" src="assets/cartes/demo-${t}.jpg" alt="" loading="lazy"><i class="vcard-play">\u25B6</i><i class="seen" aria-hidden="true">\u2714</i></span>
      <h3>${t+1}. ${Ae(e.title)}</h3></button>`).join("")+'<button class="card vcard demo-quiz-card" data-act="quiz-demos" data-from="demo"><span class="vcard-pic vcard-ico"><svg class="sec-ico big" aria-hidden="true"><use href="#ic-quiz"/></svg></span><h3>Quiz de pr\xE9vention</h3></button>',dt("[data-demo]").forEach(e=>e.addEventListener("click",()=>{this.sfx.init(),this.startDemo(St[+e.dataset.demo])}))}buildExerciseCards(){let e=(n,s)=>{var r;return`<button class="card vcard" data-ex="${s}">
      <span class="vcard-pic"><img class="vcard-img" src="assets/cartes/ex-${(r=n.img)!=null?r:s}.jpg" alt="" loading="lazy"></span>
      <h3>${Ae(n.title)}</h3><span class="meta"><span class="tag">${n.steps.length} \xE9tape${n.steps.length>1?"s":""}</span>${this.best[n.id]!==void 0?` <span class="tag best">Meilleur : ${this.best[n.id]}</span>`:""}</span></button>`},t=pi.findIndex(n=>n.free);O("#ex-free").innerHTML=`<button class="card vcard free-card" data-ex="0">
      <span class="vcard-pic"><img class="vcard-img" src="assets/cartes/ex-0.jpg" alt="" loading="lazy"></span>
      <span class="free-txt"><span class="free-kick">Recommand\xE9 pour commencer</span><h3>${Ae(pi[0].title)}</h3>
      <span class="free-d">${Ae(pi[0].text)}</span><span class="free-go">Prendre les commandes \u25B6</span></span></button>`,O("#ex-welcome").innerHTML=`<h3>Man\u0153uvres dans l'atelier</h3>
      <p>Les exercices reproduisent des levages courants. Le simulateur observe vos man\u0153uvres et pr\xE9sente un bilan \xE0 la fin. Chaque exercice est not\xE9 sur 100. Le seuil de r\xE9ussite est de ${this.settings.pass}.</p>
      <p>Commencez au niveau <b>Initiation</b> : la vitesse 2 est bloqu\xE9e et la charge balance moins. Apr\xE8s 2 exercices sans faute grave, passez au niveau <b>Normal</b>. Vous choisissez le niveau avant chaque exercice.</p>
      <details class="fold"><summary>Les fautes qui retirent des points (${Object.values(nn).filter(n=>!n.critical&&!n.advice).length})</summary>
      <table class="rules-table rules-2col">${Object.values(nn).filter(n=>!n.critical&&!n.advice).map(n=>`<tr><td><b>${Ae(n.label)}</b><div class="rep-why">${Ae(n.why)}</div></td><td>\u2212${n.pts}</td></tr>`).join("")}</table></details>
      <details class="fold"><summary>Les conseils, sans points (${Object.values(nn).filter(n=>n.advice).length})</summary>
      <table class="rules-table rules-2col">${Object.values(nn).filter(n=>n.advice).map(n=>`<tr><td><b>${Ae(n.label)}</b><div class="rep-why">${Ae(n.why)}</div></td><td>Conseil</td></tr>`).join("")}</table></details>
      <p class="crit"><b>\u26A0 Fautes graves :</b> ${Object.values(nn).filter(n=>n.critical).map(n=>Ae(n.label.toLowerCase())).join(" \xB7 ")}. Une faute grave met fin \xE0 l'exercice, comme lors d'une vraie \xE9valuation.</p>
      ${document.body.classList.contains("touch")?"<p><b>Commandes :</b> touchez la bo\xEEte de commande \xE0 l'\xE9cran. Pouce gauche : la croix (pont et chariot). Pouce droit : Monter et Descendre.</p>":"<p><b>Commandes :</b> fl\xE8ches (pont et chariot), R et F (levage), Maj (vitesse 2), H (klaxon), Entr\xE9e (\xE9linguer), Espace (arr\xEAt d'urgence). La bo\xEEte de commande \xE0 l'\xE9cran se touche aussi. Une manette fonctionne aussi (Outils, Manette).</p>"}`,O("#ex-list").innerHTML=["D\xE9butant","Interm\xE9diaire","Avanc\xE9","Libre"].map(n=>{let s=pi.map((r,a)=>[r,a]).filter(([r],a)=>r.level===n&&a!==0);return s.length?`<div class="lvl-group"><h4 class="lvl-t lvl-${{D\u00E9butant:1,Interm\u00E9diaire:2,Avanc\u00E9:3,Libre:1}[n]}">${n}<span>${s.length} exercice${s.length>1?"s":""}</span></h4>
        <div class="cards">${s.map(([r,a])=>e(r,a)).join("")}</div></div>`:""}).join(""),dt("[data-ex]").forEach(n=>{n.onclick=()=>{this.sfx.init(),this.prepareExercise(pi[+n.dataset.ex])}})}buildSynth(){let e=n=>n.th&&Xa[n.th]||"";O("#gold-grid").innerHTML=ka.map((n,s)=>`<button class="gold" data-gold="${s}"><span class="gold-pic">${e(n.art)}</span><span class="gold-n">${s+1}</span><span class="gold-r">${Ae(n.r)}</span></button>`).join(""),dt("#gold-grid .gold").forEach(n=>n.addEventListener("click",()=>{dt("#gold-grid .gold").forEach(s=>s.classList.toggle("on",s===n)),this.speakPage(ka[+n.dataset.gold].v)}));let t=wt.get("ready",{})||{};O("#ready-list").innerHTML=Iu.map((n,s)=>`<li><button class="ready${t[s]?" yes":""}" data-ready="${s}" aria-pressed="${!!t[s]}"><span class="box"></span>${Ae(n.s)}</button><button class="ready-back" data-goto-step="${n.tab}">Revoir</button></li>`).join(""),dt("#ready-list .ready").forEach(n=>n.addEventListener("click",()=>{let s=+n.dataset.ready;t[s]=!t[s],n.classList.toggle("yes",t[s]),n.setAttribute("aria-pressed",String(t[s])),wt.set("ready",t)})),dt("#ready-list [data-goto-step]").forEach(n=>n.addEventListener("click",()=>this.selectTab(n.dataset.gotoStep))),O("#next-path").innerHTML=Du.map(n=>`<li><b>${Ae(n.t)}</b><span>${Ae(n.d)}</span></li>`).join("")}bindUI(){document.addEventListener("click",s=>{let r=s.target.closest("[data-goto]");if(r){this.selectTab(r.dataset.goto);return}let a=s.target.closest(".tabs button[data-tab]");if(a){this.selectTab(a.dataset.tab);return}let o=s.target.closest("[data-act]");o&&!o.closest("#xp-side")&&!o.closest("#xp-foot")&&!o.closest(".quiz-invite #xq")&&this.uiAct(o.dataset.act,o)}),O("#nav-toggle").addEventListener("click",()=>this.setNavOpen(!document.body.classList.contains("nav-open"))),this.narrator.onchange=()=>this.syncNarrCtl(),O("#nc-toggle").addEventListener("click",()=>{this.narrator.paused?this.narrator.resume():this.narrator.pause()}),O("#nc-stop").addEventListener("click",()=>this.narrator.stop());let e=O("#nc-inline");if(e){e.querySelector(".nci-toggle").addEventListener("click",()=>{this.narrator.paused?this.narrator.resume():this.narrator.pause()}),e.querySelector(".nci-stop").addEventListener("click",()=>this.narrator.stop());let s=e.querySelector(".nci-rate");s&&(s.style.display="none")}let t=this.settings,n=()=>wt.set("settings",t);O("#opt-inspection").checked=t.inspection,O("#opt-inspection").onchange=s=>{t.inspection=s.target.checked,n()},O("#opt-sound").checked=t.sound,O("#opt-sound").onchange=s=>{t.sound=s.target.checked,this.sfx.setMuted(!t.sound),n()},O("#opt-scale").value=t.scale,O("#opt-scale").onchange=s=>{t.scale=s.target.value,this.applyLook(),n()},O("#opt-quality").value=t.quality,O("#opt-quality").onchange=s=>{t.quality=s.target.value,this.renderer&&(this.renderer.shadowMap.enabled=t.quality!=="low"),n()},O("#opt-pass").value=t.pass,O("#opt-pass").onchange=s=>{t.pass=Gi(+s.target.value||75,0,100),n()},O("#opt-narration").checked=t.narration,O("#opt-narration").onchange=s=>{t.narration=s.target.checked,n()},O("#opt-narr-slides").checked=t.narrSlides,O("#opt-narr-slides").onchange=s=>{t.narrSlides=s.target.checked,this.syncVoiceBtn(),n()},dt('input[name="opt-mode"]').forEach(s=>{s.checked=s.value==="student"==!!t.student,s.onchange=()=>this.setStudent(s.value==="student")}),O("#narr-sheet").addEventListener("click",s=>{s.target.id==="narr-sheet"&&this.closeNarrSheet()}),document.addEventListener("keydown",s=>{s.key==="Escape"&&!O("#narr-sheet").classList.contains("hidden")&&(s.stopPropagation(),this.closeNarrSheet())},!0),O("#voice-info").textContent=this.narrator.recordedCount?`${this.narrator.recordedCount} phrases pr\xE9enregistr\xE9es (voix fr-CA). Les autres phrases sont lues par la voix de l'ordinateur.`:"Les phrases sont lues par la voix de l'ordinateur. Les enregistrements fr-CA sont g\xE9n\xE9r\xE9s \xE0 la publication.",this.syncMode(),O("#insp-cancel").onclick=()=>this.backToMenu("ex"),O("#insp-submit").onclick=()=>this.submitInspection(),O("#brief-back").onclick=()=>this.backToMenu("ex"),O("#brief-go").onclick=()=>this.startPlay(),this.syncFullscreenBtn(),document.addEventListener("fullscreenchange",()=>this.syncFullscreenBtn())}syncMode(){let e=O("#mode-badge");e&&(e.innerHTML=`<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><circle cx="9" cy="8" r="3"/><path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6"/>${this.settings.student?"":'<circle cx="17" cy="9" r="2.4"/><path d="M15.5 14.2c3 .2 5.5 2.6 5.5 5.8"/>'}</svg><span>${this.settings.student?"Individuel":"En classe"}</span>`),this.syncSteps()}syncNarrCtl(){let e=this.narrator,t=this.mode==="demo"||this.mode==="demo-end",n=e.speaking&&!t,s=this.mode==="menu";document.body.classList.toggle("narr-explore",this.mode==="explore"),O("#narr-ctl").classList.toggle("hidden",!n||s),O("#narr-ctl").classList.toggle("paused",!!e.paused);let r=O("#nc-inline");r&&(r.classList.toggle("hidden",!n),r.classList.toggle("paused",!!e.paused))}syncFullscreenBtn(){let e=!!document.fullscreenElement,t=n=>`<svg class="fs-ico" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="square">${n.map((s,r)=>`<path class="c${r}" d="${s}"/>`).join("")}</svg>`;dt(".fs-btn").forEach(n=>{n.innerHTML=t(e?["M9 4v5H4","M20 9h-5V4","M15 20v-5h5","M4 15h5v5"]:["M4 9V4h5","M15 4h5v5","M20 15v5h-5","M9 20H4v-5"]),n.title=e?"Quitter le plein \xE9cran":"Plein \xE9cran (F11)"})}applyLook(){document.body.classList.add("theme-cahier");let e=parseFloat(this.settings.scale),t=matchMedia&&matchMedia("(pointer: coarse)").matches;!(e>0)&&document.body.classList.contains("phone-ui")&&(e=1),e>0||(e=innerWidth>=2400?1.3:innerWidth>=1800?1:innerWidth<1300||t?.85:.9),document.body.classList.toggle("compact",innerWidth<1300||t),document.documentElement.style.setProperty("--ui-scale",e),document.body.classList.toggle("big-ui",e>1.01),this.uiScale=e;let n=O("#menu .tt-pct");n&&(n.innerHTML=`${Math.round(e*100)}&nbsp;%`,n.classList.toggle("manual",parseFloat(this.settings.scale)>0),O("#menu .tt-a-down").disabled=e<=_i[0]+.001,O("#menu .tt-a-up").disabled=e>=_i[_i.length-1]-.001)}stepScale(e){var r,a;let t=this.uiScale||1,n="auto";e>0?n=String((r=_i.find(o=>o>t+.001))!=null?r:_i[_i.length-1]):e<0&&(n=String((a=[..._i].reverse().find(o=>o<t-.001))!=null?a:_i[0])),this.settings.scale=n,wt.set("settings",this.settings);let s=O("#opt-scale");s&&([...s.options].some(o=>o.value===n)||s.add(new Option(`${Math.round(parseFloat(n)*100)} %`,n)),s.value=n),this.applyLook(),this.fitSlideText()}setLevel(e){Mc(e)&&(this.settings.level=e,this.settings.student=e!=="enseignant",wt.set("settings",this.settings),dt('input[name="opt-mode"]').forEach(t=>{t.checked=t.value==="student"===this.settings.student}),this.syncMode(),this.syncLevel())}setStudent(e){let t=this.settings.level;e?this.setLevel(t&&t!=="enseignant"?t:"decouvre"):this.setLevel("enseignant")}syncLevel(){let e=this.settings.level||(this.settings.student?"":"enseignant"),t=Mc(e);dt("#level-row [data-level]").forEach(r=>{let a=r.dataset.level===e;r.classList.toggle("on",a),r.setAttribute("aria-checked",String(a))});let n=O("#level-path"),s=O("#level-go");n&&(n.textContent=t?t.path:"Choisissez votre niveau. Le parcours s'adapte \xE0 votre choix. Le contenu reste complet pour tous."),s&&(s.textContent=t?t.start:"Commencer l'\xE9tape 1"),document.body.dataset.level=e||""}levelGo(){let e=this.settings.level;e==="connais"?this.startQuiz("rules","theory"):e==="experimente"?this.startQuiz("placement","synth"):this.selectTab("theory")}narrSheet(){let e=this.mode==="explore"?"discover":this.currentTab||"home",t=Cs(e),n=[];return e==="home"?n.push({h:"Bienvenue",p:[za]}):t&&t.voice&&n.push({h:t.title,p:[t.voice]}),e==="theory"&&(cn.forEach(s=>n.push({h:s.t,p:[s.d,...s.p,s.img].filter(Boolean)})),n.push({h:"Signaux \xE0 bras",p:Ls.map(s=>`**${s.t}** : ${s.d}`)})),e==="discover"&&(n.push({h:"Pr\xE9sentation",p:Oa}),ot.filter(s=>s.s).forEach(s=>n.push({h:s.n,p:[Rc(s).slice(s.n.length+2)]}))),e==="demo"&&St.forEach((s,r)=>n.push({h:`${r+1}. ${s.title}`,p:[s.predict,...s.bad.caps.map(a=>a[1]),...s.good.caps.map(a=>a[1]),...s.lesson]})),e==="synth"&&n.push({h:"Les 10 r\xE8gles d'or",p:ka.map(s=>s.v)}),e==="ex"&&pi.forEach(s=>n.push({h:s.title,p:[s.text]})),{title:!t||e==="home"?"Accueil":t.practice?t.title:`${t.n}. ${t.title}`,sections:n}}openNarrSheet(){let{title:e,sections:t}=this.narrSheet(),n=h=>Ae(String(h)).replace(/\*\*(.+?)\*\*/g,"<b>$1</b>");O("#ns-sub").textContent=e;let s=t.length?t.map(h=>`<section class="ns-sec"><h3>${Ae(h.h)}</h3>${h.p.map(u=>`<p>${n(u)}</p>`).join("")}</section>`).join(""):"<p>Cette page n'a pas de narration.</p>",r=O("#ns-body"),a=s.replace(/<[^>]+>/g,"").length,o=innerWidth>800,l=o&&t.length>2;r.className="ns-body"+(l?" ns-grid":""),r.innerHTML=l?s:`<div class="ns-flow">${s}</div>`;let c=r.querySelector(".ns-flow");c&&(c.style.columnCount=o?a>2600?"3":a>900?"2":"1":"1"),O("#narr-sheet").classList.remove("hidden"),r.scrollTop=0,O("#narr-sheet .ns-close").focus()}closeNarrSheet(){O("#narr-sheet").classList.add("hidden")}applyTouch(){let e=matchMedia&&matchMedia("(pointer: coarse)").matches;document.body.classList.toggle("touch",e);let t=navigator.userAgent||"";document.body.classList.toggle("mobile",/Android.+Mobile|iPhone|iPod|Windows Phone|Mobile Safari|Opera Mini/i.test(t)||e&&Math.min(screen.width,screen.height)<=600)}uiAct(e,t){switch(this.sfx.init(),e){case"quiz-rules":this.startQuiz("rules",t.dataset.from);break;case"quiz-demos":this.startQuiz("demos",t.dataset.from);break;case"quiz-review":this.startQuiz("review",t.dataset.from);break;case"quiz-signals":this.startQuiz("signals",t.dataset.from);break;case"calc":this.selectTab("help"),requestAnimationFrame(()=>{let n=O("#calc-slot-tools").closest("details");n.open=!0,n.scrollIntoView({block:"start"})});break;case"voice":if(this.settings.narrSlides=!this.settings.narrSlides,wt.set("settings",this.settings),O("#opt-narr-slides").checked=this.settings.narrSlides,this.syncVoiceBtn(),!this.settings.narrSlides)this.narrator.stop();else{let n=Cs(this.currentTab||"home");this.speakPage(this.currentTab==="home"?za:n&&n.voice)}break;case"fullscreen":document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen().catch(()=>{});break;case"tools":this.selectTab("help");break;case"level-go":this.levelGo();break;case"font-up":this.stepScale(1);break;case"font-down":this.stepScale(-1);break;case"font-reset":this.stepScale(0);break;case"narr-text":this.openNarrSheet();break;case"narr-text-close":this.closeNarrSheet();break;case"mode-toggle":this.setStudent(!this.settings.student);break;case"reset-progress":this.progress={},wt.set("progress",{}),this.stepsSeen={},wt.set("stepsSeen",{}),this.syncSteps(),this.flash("Progression effac\xE9e.");break;case"camera":this.action("camera");break;case"mute":this.settings.sound=!this.settings.sound,this.sfx.setMuted(!this.settings.sound),O("#mute-btn").textContent=this.settings.sound?"\u{1F50A}":"\u{1F507}",wt.set("settings",this.settings);break;case"pause":this.action("pause");break;case"resume":this.resume();break;case"restart":this.startPlay();break;case"drive-normal":this.setDrive("normal"),this.flash("Niveau Normal choisi. Il s'applique au prochain exercice."),t.disabled=!0;break;case"drive-toggle":this.setDrive(this.settings.drive==="initiation"?"normal":"initiation"),(this.mode==="pause"||this.mode==="play")&&this.flash(`Niveau ${this.settings.drive==="initiation"?"Initiation":"Normal"}.`);break;case"finish":this.finish(!1,!0);break;case"menu":this.backToMenu("ex");break;case"predict-go":this.endPrediction();break;case"demo-quit":this.quitDemo();break;case"demo-replay":this.startDemo(this.demo);break;case"demo-menu":this.quitDemo();break;case"demo-next":{let n=St.indexOf(this.demo);n+1<St.length?this.startDemo(St[n+1]):this.quitDemo();break}case"review-th":{let n=cn.findIndex(s=>s.t===t.dataset.th);this.backToMenu("theory"),this.theoryUser=!0,this.showTheorySlide(n);break}default:break}}startQuiz(e,t){this.narrator.stop(),this.quizFrom=t,this.quizKind=e;let n,s=()=>St.map(o=>({...o.quiz,c:0})),r=()=>Ls.map(o=>({q:"Quel est ce signal ?",svg:Uc(o.id),a:[o.t,...bn(Ls.filter(l=>l!==o)).slice(0,3).map(l=>l.t)],c:0,e:o.d}));e==="rules"?n=[...bn(Ua.filter(o=>o.s==="theory")).slice(0,8),...bn(r()).slice(0,2)]:e==="demos"?n=s():e==="signals"?n=r():e==="placement"?n=[...bn(Ua).slice(0,10),...bn(s()).slice(0,3),...bn(r()).slice(0,2)]:n=[...bn(Ua).slice(0,6),...bn(s()).slice(0,2),...bn(r()).slice(0,2)];let a=bn(n).slice(0,e==="placement"?15:10).map(o=>({...o,order:bn(o.a.map((l,c)=>c))}));this.quiz={qs:a,i:0,good:0,missed:[]},this.mode==="explore"&&this.explorer.exit(null),this.mode="quiz",this.showScreen("#quiz"),this.renderQuiz()}renderQuiz(){let e=this.quiz,t=O("#quiz-body");if(e.i>=e.qs.length){let s=Math.round(e.good/e.qs.length*100),r=s>=80;r&&this.progressSet({rules:"theoryQuiz",review:"review",demos:"demosQuiz",signals:"signalsQuiz",placement:"placement"}[this.quizKind]);let a=this.quizKind==="placement";t.innerHTML=`<h2>${a?"R\xE9sultat du test de positionnement":this.settings.student?"Votre r\xE9sultat":"R\xE9sultat de la classe"}</h2><div class="rep-score">${e.good}<small> / ${e.qs.length}</small></div>
        <p class="quiz-verdict ${r?"good":"bad"}">${r?"\u2714 Objectif atteint":"\u21BA Objectif pas encore atteint"} (${s} %).</p>
        <p>${a?r?"Test r\xE9ussi. Toutes les \xE9tapes et la conduite sont ouvertes. Revoyez les sections o\xF9 vous avez manqu\xE9 des questions.":"Lisez les sections de la formation. Ensuite, refaites le test.":r?this.quizKind==="signals"?"Objectif atteint.":"Objectif atteint. Passez \xE0 l'\xE9tape suivante dans le menu des sections.":"Revoyez ensemble les points ci-dessous. Ensuite, refaites le quiz."}</p>
        ${e.missed.length?`<h4>\xC0 revoir</h4><ul class="quiz-missed">${e.missed.map(o=>`<li><b>${Ae(o.q==="Quel est ce signal ?"?"Signal : "+o.a[o.c]:o.q)}</b><br>${Ae(o.e||"")}</li>`).join("")}</ul>`:""}
        <div class="modal-actions"><button id="qz-again">Recommencer</button><button id="qz-close" class="primary">Terminer</button></div>`,O("#qz-again").onclick=()=>this.startQuiz(this.quizKind,this.quizFrom),O("#qz-close").onclick=()=>this.backToMenu(this.quizFrom||"synth");return}let n=e.qs[e.i];t.innerHTML=`<div class="note">Question ${e.i+1} sur ${e.qs.length}</div>${n.svg?`<div class="quiz-sig">${n.svg}</div>`:""}<div class="quiz-q">${Ae(n.q)}</div>
      <div class="quiz-a">${n.order.map(s=>`<button data-k="${s}">${Ae(n.a[s])}</button>`).join("")}</div>
      <div id="qz-e"></div>
      <div class="modal-actions"><button id="qz-quit">Quitter</button><button id="qz-next" class="primary hidden">Suivante \u25B6</button></div>`,O("#qz-quit").onclick=()=>this.backToMenu(this.quizFrom||"synth"),t.querySelectorAll(".quiz-a button").forEach(s=>s.addEventListener("click",()=>{if(e.answered===e.i)return;e.answered=e.i;let r=+s.dataset.k,a=r===n.c;a?e.good++:e.missed.push(n),t.querySelectorAll(".quiz-a button").forEach(o=>{+o.dataset.k===n.c&&o.classList.add("right")}),a||s.classList.add("wrong"),t.querySelector(".quiz-a").classList.add("answered"),O("#qz-e").innerHTML=`<div class="quiz-e">${a?'<b class="good">Bonne r\xE9ponse.</b> ':'<b class="bad">R\xE9ponse inexacte.</b> '}${Ae(n.e)}</div>`,O("#qz-next").classList.remove("hidden")})),O("#qz-next").onclick=()=>{e.i++,this.renderQuiz()}}backToMenu(e){this.ensure3D(),(this.mode==="demo"||this.mode==="demo-end")&&this.quitDemo(!0),this.mode="menu",this.world.clear(),this.sim.reset(),O("#hud").classList.add("hidden"),this.showScreen("#menu"),this.selectTab(e)}prepareExercise(e){this.ensure3D(),this.narrator.stop(),this.ex=e,this.pendingFaults=[],this.settings.inspection?this.startInspection():this.showBrief()}startInspection(){this.mode="inspection",this.showScreen("#inspection");let e=Math.random()<.5?Math.floor(Math.random()*mi.length):-1;this.insp={defect:e,ans:{}},O("#insp-list").classList.remove("locked"),O("#insp-result").classList.add("hidden"),O("#insp-submit").textContent="Valider l'inspection \u25B6",O("#insp-submit").onclick=()=>this.submitInspection(),O("#insp-list").innerHTML=`<div class="insp-grid">${mi.map((t,n)=>`<div class="insp-card" data-i="${n}"><b>${n+1}. ${Ae(t.t)}</b><p>${Ae(n===e?t.bad:t.ok)}</p>
      <div class="insp-btns"><button data-v="ok">\u2714 Conforme</button><button data-v="bad">\u2716 D\xE9fectueux</button></div></div>`).join("")}</div>`,dt("#insp-list .insp-card").forEach(t=>t.addEventListener("click",n=>{let s=n.target.closest("[data-v]");!s||O("#insp-list").classList.contains("locked")||(this.insp.ans[t.dataset.i]=s.dataset.v,t.querySelectorAll("[data-v]").forEach(r=>r.classList.toggle("on",r===s)),t.classList.toggle("marked-bad",s.dataset.v==="bad"))}))}submitInspection(){let e=this.insp,t=mi.filter((o,l)=>!e.ans[l]).length,n=O("#insp-result");if(n.classList.remove("hidden"),t&&!e.warned){e.warned=!0,n.innerHTML=`<b class="warn-t">Inspection incompl\xE8te :</b> ${t} point${t>1?"s":""} non v\xE9rifi\xE9${t>1?"s":""}. V\xE9rifiez-${t>1?"les":"le"}, ou validez de nouveau pour continuer.`;return}O("#insp-list").classList.add("locked");let s=mi.filter((o,l)=>l!==e.defect&&e.ans[l]==="bad").length,r=e.defect>=0&&e.ans[e.defect]==="bad";dt("#insp-list .insp-card").forEach(o=>{let l=+o.dataset.i;o.classList.toggle("truth-bad",l===e.defect),o.classList.toggle("truth-ok",l!==e.defect)});let a;e.defect<0?a=s?`<b class="warn-t">Le pont \xE9tait conforme.</b> ${s} point(s) signal\xE9(s) \xE0 tort.`:'<b class="good">\u2714 Inspection juste : le pont est conforme.</b>':r?a=`<b class="good">\u2714 D\xE9fectuosit\xE9 d\xE9tect\xE9e : ${Ae(mi[e.defect].t)}.</b> Le pont est \xE9tiquet\xE9 et retir\xE9 du service. Votre superviseur vous assigne un pont conforme pour l'exercice.`:a=`<b class="bad">\u2716 D\xE9fectuosit\xE9 non d\xE9tect\xE9e : ${Ae(mi[e.defect].t)}.</b> ${Ae(mi[e.defect].bad)} Ce pont ne devait pas \xEAtre utilis\xE9 (\u2212${nn.inspection.pts}).`,n.innerHTML=a,this.pendingFaults=[],e.defect>=0&&!r&&this.pendingFaults.push("inspection");for(let o=0;o<Math.min(2,s);o++)this.pendingFaults.push("inspection_false");O("#insp-submit").textContent="Continuer \u25B6",O("#insp-submit").onclick=()=>this.showBrief()}showBrief(){let e=this.ex;this.mode="brief",this.showScreen("#brief"),O("#brief-title").textContent=e.title,O("#brief-meta").textContent=`${e.level} \xB7 ${e.steps.length} \xE9tape${e.steps.length>1?"s":""} \xB7 not\xE9 sur 100${this.best[e.id]!==void 0?` \xB7 meilleur r\xE9sultat : ${this.best[e.id]}`:""}`,O("#brief-text").textContent=e.text,O("#brief-goals").innerHTML=e.goals.map(n=>`<li>${Ae(n)}</li>`).join("");let t=O("#brief-keys");t||(O("#brief-goals").insertAdjacentHTML("afterend",'<div class="brief-extra"><div id="brief-drive"></div><div id="brief-keys" class="brief-keys"></div></div>'),t=O("#brief-keys")),O("#brief-drive").innerHTML=`<h4>Niveau de conduite</h4><div class="drive-seg" role="group" aria-label="Niveau de conduite">
      <button type="button" data-drive="initiation"><b>Initiation</b><small>Vitesse 2 bloqu\xE9e, balancement amorti, ligne d'aplomb sous la charge</small></button>
      <button type="button" data-drive="normal"><b>Normal</b><small>Comportement r\xE9el du pont, 2 vitesses</small></button></div>`,dt("#brief-drive [data-drive]").forEach(n=>{n.onclick=()=>this.setDrive(n.dataset.drive)}),this.syncDrive(),t.innerHTML=this.controlsHelp()}controlsHelp(){let e=this.input.padWas?"pad":this.input.device,t="<li>La <b>tache bleue</b> au sol montre l'aplomb du crochet : visez avec elle.</li>";return e==="pad"?`<h4>Manette</h4><ul><li><b>Manche gauche</b> : pont (nord, sud) et chariot (est, ouest). Poussez peu = lent.</li><li><b>Manche droit</b> : monter, descendre. <b>G\xE2chette droite (RT)</b> : vitesse 2.</li><li><b>Bouton du bas (A)</b> : klaxon \xB7 <b>bouton de gauche (X)</b> : \xE9linguer \xB7 <b>bouton de droite (B)</b> : arr\xEAt d'urgence.</li><li><b>Bouton Menu \u2630</b> : pause.</li>${t}</ul>`:e==="touch"?`<h4>Bo\xEEte de commande</h4><ul><li><b>Pouce gauche</b> : la croix d\xE9place le pont (N, S) et le chariot (E, O). Glissez le pouce d'une fl\xE8che \xE0 l'autre.</li><li><b>Pouce droit</b> : Monter et Descendre. Arr\xEAt d'urgence en haut, \xE0 droite.</li><li>Niveau Normal : glissez le pouce vers l'ext\xE9rieur pour la vitesse 2.</li>${t}</ul>`:`<h4>Clavier</h4><ul><li><kbd>\u2191</kbd> <kbd>\u2193</kbd> : pont (nord, sud) \xB7 <kbd>\u2190</kbd> <kbd>\u2192</kbd> : chariot (ouest, est)</li><li><kbd>R</kbd> <kbd>F</kbd> : monter, descendre \xB7 <kbd>Maj</kbd> (maintenir) : vitesse 2</li><li><kbd>H</kbd> : klaxon \xB7 <kbd>Entr\xE9e</kbd> : \xE9linguer \xB7 <kbd>Espace</kbd> : arr\xEAt d'urgence \xB7 <kbd>\xC9chap</kbd> : pause</li>${t}</ul>`}startPlay(){this.ensure3D(),this.narrator.stop();let e=this.ex,t=this.settings.drive==="initiation";this.world.clear(),this.sim.reset({...e.pose,assist:t}),hr.extra=t?.3:0,this.safety.reset(),this.safety.fdcAllowed=!1,this.justDetached=null,O("#toasts").innerHTML="",e.setup.call(e,this);for(let n of this.pendingFaults||[])this.safety.cool={},this.safety.penalty(n);this.stepIdx=0,this.elapsed=0,this.camIdx=0,this.opPos=null,this.mode="play",this.showScreen(null),this.input.enabled=!0,O("#hud").classList.remove("hidden"),O("#ex-title").textContent=e.title,this.syncDrive(),this.showStep()}showStep(){let e=this.ex,t=e.steps[this.stepIdx];O("#step-count").textContent=e.free?"Libre":`${Math.min(this.stepIdx+1,e.steps.length)} / ${e.steps.length}`,O("#step-text").textContent=t?t.text:"",O("#step-hint").textContent=t&&t.hint?t.hint:"",O("#step-bar").style.width=`${this.stepIdx/e.steps.length*100}%`,this.safety.fdcAllowed=!!(t&&t.fdc)}action(e){if(e==="pause"){this.mode==="play"?(this.mode="pause",this.showScreen("#pause")):this.mode==="pause"?this.resume():this.mode==="demo"&&(O("#demo-predict").classList.contains("hidden")?this.setDemoPaused(!this.demoPaused):this.endPrediction());return}if(e==="camera"){this.camIdx++,this.opPos=null,O("#cam-label").textContent=["Op\xE9rateur","Vue d'ensemble","Dessus"][this.camIdx%3];return}if(this.mode!=="play")return;let t=this.sim;if(e==="horn"&&(t.horn(),this.sfx.horn()),e==="estop"&&(t.setEstop(!0),this.toast(`Arr\xEAt d'urgence : tous les mouvements sont coup\xE9s. Appuyez sur Marche${this.key("on")} pour r\xE9armer.`,"warn")),e==="on"&&t.estop&&(t.setEstop(!1),this.toast("Pont r\xE9arm\xE9.","info")),e==="rig")if(t.load){let n=t.load;t.detach()?(this.justDetached={load:n,y:t.hookY},this.toast("\xC9lingues retir\xE9es par l'\xE9lingueur.","info")):this.toast("D\xE9posez la charge et donnez du mou au c\xE2ble avant de retirer les \xE9lingues.","warn")}else t.attach()?(this.justDetached=null,this.toast("Charge \xE9lingu\xE9e. Montez lentement pour tendre les \xE9lingues.","info")):this.toast(this.rigAdvice(),"warn")}key(e){let t=this.input.device,n={kbd:{rig:"Entr\xE9e",on:"E",horn:"H",estop:"Espace",fast:"Maj",pause:"\xC9chap",camera:"C"},pad:{rig:"bouton de gauche (X)",on:"bouton Affichage \u29C9",horn:"bouton du bas (A)",estop:"bouton de droite (B)",fast:"g\xE2chette droite (RT)",pause:"bouton Menu \u2630",camera:"bouton du haut (Y)"}}[t];return n&&n[e]?` (${n[e]})`:""}rigAdvice(){let e=this.sim,t=e.nearestLoad(2.5),n=e.hookPos;if(!t)return"Le crochet n'est pas en place. Arr\xEAtez le crochet au-dessus de la charge, puis descendez-le jusqu'au dessus de la charge.";let s=t.x-n.x,r=t.z-n.z,a=[];return Math.abs(s)>.15&&a.push(`${Vi(Math.abs(s))} m vers le ${s>0?"nord":"sud"}`),Math.abs(r)>.15&&a.push(`${Vi(Math.abs(r))} m vers l'${r>0?"est":"ouest"}`),a.length?`Centrez le crochet au-dessus de la charge : ${a.join(" et ")}.`:"Descendez le crochet jusqu'au dessus de la charge, puis faites \xE9linguer."}padPrimary(){let e=["#brief","#pause","#report","#inspection","#demo-end","#quiz"].map(n=>O(n)).find(n=>n&&!n.classList.contains("hidden")),t=e&&[...e.querySelectorAll("button.primary")].find(n=>n.offsetParent!==null);t&&t.click()}setDrive(e){this.settings.drive=e,wt.set("settings",this.settings),this.sim&&(this.sim.assist=e==="initiation"),hr.extra=e==="initiation"?.3:0,this.syncDrive()}syncDrive(){let e=this.settings.drive==="initiation";document.body.classList.toggle("drive-ini",e),dt(".drive-chip").forEach(t=>{t.textContent=e?"Initiation":"Normal",t.title=e?"Niveau Initiation : vitesse 2 bloqu\xE9e, balancement amorti":"Niveau Normal"}),dt("[data-drive]").forEach(t=>{t.classList.toggle("on",t.dataset.drive===this.settings.drive),t.setAttribute("aria-pressed",String(t.dataset.drive===this.settings.drive))})}resume(){this.mode="play",this.showScreen(null),this.input.enabled=!0,O("#hud").classList.remove("hidden")}updatePlay(e){this.elapsed+=e;let t=this.input.read();for(Object.assign(this.sim.cmd,t),this.acc+=e;this.acc>=yi;)this.sim.step(yi),this.acc-=yi;this.safety.check(e);let n=this.ex;n.tick&&n.tick.call(n,this,e);let s=n.steps[this.stepIdx];if(s&&s.check.call(n,this)){if(this.stepIdx++,this.sfx.ding(),this.stepIdx>=n.steps.length){this.finish(!0);return}this.toast("\u2714 \xC9tape r\xE9ussie.","good"),this.showStep()}if(this.safety.failed){this.finish(!1);return}this.updateHud()}updateHud(){let e=this.sim,t=performance.now();if(t-(this.lastHud||0)<80)return;this.lastHud=t,O("#score").textContent=this.safety.score;let n=Math.floor(this.elapsed);O("#timer").textContent=`${Math.floor(n/60)}:${String(n%60).padStart(2,"0")}`,O("#st-power").classList.toggle("on",e.powered&&!e.estop),O("#st-estop").classList.toggle("bad",e.estop);let s=!!e.cmd.fast&&!e.assist;O("#st-speed").classList.toggle("on",s),O("#g-weight").textContent=`${e.weight.toLocaleString("fr-CA")} kg`,O("#cd-hook").textContent=`${Vi(e.hookPos.y,2)} m`;let r=e.load;O("#cd-clear").textContent=r&&r.lifted?`${Vi(Math.max(0,r.g.position.y-this.world.supportY(r.x,r.z,.3)),2)} m`:"\u2014";let a=e.swingDeg;O("#cd-swing").textContent=`${Vi(a)}\xB0`,O("#cd-swing").classList.toggle("bad",a>6);let o=Gi(Math.atan2(Math.sin(e.thx),1)*180/Math.PI*5,-60,60);O("#cd-needle").setAttribute("transform",`rotate(${-o} 60 2)`);let l=[];Math.abs(e.vx)>.02&&l.push(e.vx>0?"N":"S"),Math.abs(e.vz)>.02&&l.push(e.vz>0?"E":"O"),Math.abs(e.vy)>.005&&l.push(e.vy>0?"\u25B2":"\u25BC"),O("#cd-move").textContent=l.length?l.join(" ")+(s?" \xB7 V2":" \xB7 V1"):"\u2014";let c=O("#pendant .pd-rig");c.textContent=e.load?"Retirer les \xE9lingues":"\xC9linguer";let h=e.load?null:e.canAttach(),u=!!(e.load?e.canDetach():h);c.classList.toggle("ready",u);let d=this.justDetached;d&&(e.load||e.hookY>d.y+.5||h!==d.load)&&(this.justDetached=null),!e.load&&u&&!this.justDetached&&!this.rigTold&&t-(this.rigToldT||0)>8e3&&(this.rigTold=!0,this.rigToldT=t,this.toast(`\u2714 Crochet en place. Appuyez sur \xC9linguer${this.key("rig")}.`,"good"),this.sfx.ding()),(e.load||!u)&&(this.rigTold=!1);let p=O("#warn"),g=O("#toasts").children.length>0;this.safety.warn&&!g?(p.dataset.t!==this.safety.warn&&(p.dataset.t=this.safety.warn,p.textContent="\u26A0 "+this.safety.warn),p.classList.remove("hidden")):p.classList.add("hidden"),this.drawMap()}drawMap(){let e=O("#minimap"),t=e.getContext("2d"),n=e.width,s=e.height,r=Math.min(n/(2*Ue+3),s/(2*Ke+4)),a=(m,f)=>[n/2+f*r,s/2-m*r],o=(m,f,w,S)=>{let[x,D]=a(m,f),[A,R]=a(w,S);return[Math.min(x,A),Math.min(D,R),Math.abs(A-x),Math.abs(R-D)]};t.clearRect(0,0,n,s),t.fillStyle="rgba(20,28,36,.6)",t.fillRect(0,0,n,s),t.strokeStyle="rgba(255,255,255,.35)",t.lineWidth=2;for(let m of[-1,1]){let[f,w]=a(-Ke,m*Ue),[S,x]=a(Ke,m*Ue);t.beginPath(),t.moveTo(f,w),t.lineTo(S,x),t.stroke()}t.fillStyle="#6b7884";for(let m of this.world.obstacles)t.fillRect(...o(m.minX,m.minZ,m.maxX,m.maxZ));t.strokeStyle="#2ecc71",t.lineWidth=2;for(let m of this.world.zones)t.strokeRect(...o(m.x-m.w/2,m.z-m.d/2,m.x+m.w/2,m.z+m.d/2));for(let m of this.world.loads)t.fillStyle=m===this.sim.load?"#f5b800":"#c9a16a",t.fillRect(...o(m.x-m.size[0]/2,m.z-m.size[2]/2,m.x+m.size[0]/2,m.z+m.size[2]/2));for(let m of this.world.workers){let[f,w]=a(m.x,m.z);t.fillStyle="#ff7a00",t.beginPath(),t.arc(f,w,5,0,7),t.fill()}let[l,c]=a(this.sim.x,-Ue),[h]=a(this.sim.x,Ue);t.strokeStyle="#f5b800",t.lineWidth=4,t.beginPath(),t.moveTo(l,c),t.lineTo(h,c),t.stroke();let u=this.crane.hookPos,[d,p]=a(u.x,u.z);t.fillStyle="#2a7bff",t.beginPath(),t.arc(d,p,6,0,7),t.fill();let g=this.ex&&this.ex.steps[this.stepIdx],v=g&&g.target?g.target.call(this.ex,this):null;if(v){let[m,f]=a(v.x,v.z);t.strokeStyle="#00e5ff",t.setLineDash([6,5]),t.lineWidth=2,t.beginPath(),t.moveTo(d,p),t.lineTo(m,f),t.stroke(),t.setLineDash([]),t.beginPath(),t.arc(m,f,9,0,7),t.stroke()}t.fillStyle="rgba(255,255,255,.75)",t.font="700 30px Barlow Condensed, sans-serif",t.textAlign="center",t.fillText("N",n/2,28),t.fillText("S",n/2,s-6),t.fillText("E",n-14,s/2+10),t.fillText("O",16,s/2+10),t.textAlign="start"}finish(e,t=!1){let n=this.ex,s=this.safety;this.mode="report",this.input.enabled=!1;let r=s.failed,a=r?0:s.score,o=!r&&(e||n.free||t&&n.free)&&a>=this.settings.pass,l=Math.floor(this.elapsed),c={};for(let v of s.faults)c[v.id]=(c[v.id]||0)+1;let h=v=>nn[v].critical?0:nn[v].advice?2:1,u=Object.entries(c).sort((v,m)=>h(v[0])-h(m[0])).map(([v,m])=>{let f=nn[v];return`<tr${f.advice?' class="advice"':""}><td><b>${Ae(f.label)}</b>${m>1?` <span class="tag">\xD7 ${m}</span>`:""}<div class="rep-why">${Ae(f.why)}</div>${f.th?`<button class="sec-link" data-act="review-th" data-th="${Ae(f.th)}">Revoir la fiche \xAB ${Ae(cn.find(w=>w.t===f.th).w)} \xBB \u25B8</button>`:""}</td><td>${f.critical?'<b class="bad">\xC9chec</b>':f.advice?"Conseil":`\u2212${f.pts*m}`}</td></tr>`}).join(""),d=this.best[n.id];!n.free&&e&&!r&&(d===void 0||a>d)&&(this.best[n.id]=a,wt.set("best",this.best),this.buildExerciseCards());let p=this.settings.drive==="initiation";p&&!r&&(e||n.free)?this.settings.cleanRuns=(this.settings.cleanRuns||0)+1:r&&(this.settings.cleanRuns=0),wt.set("settings",this.settings);let g=p&&this.settings.cleanRuns>=2&&!r;O("#report-body").innerHTML=`<h2>Bilan \xB7 ${Ae(n.title)}</h2>
      <div class="rep-score ${o?"good":"bad"}">${a}<small> / 100</small></div>
      <p class="quiz-verdict ${o?"good":"bad"}">${r?`\u2716 Faute grave : ${Ae(nn[r].label.toLowerCase())}.`:!e&&!n.free?"\u21BA Exercice interrompu.":o?"\u2714 Exercice r\xE9ussi.":`\u21BA Seuil de r\xE9ussite non atteint (${this.settings.pass}).`}</p>
      <p class="meta">Dur\xE9e : ${Math.floor(l/60)} min ${l%60} s${n.free?"":` \xB7 \xC9tapes : ${Math.min(this.stepIdx,n.steps.length)} / ${n.steps.length}`}${n.maxSwing!==void 0?` \xB7 Balancement maximal : ${Vi(n.maxSwing)}\xB0`:""} \xB7 Niveau ${p?"Initiation":"Normal"}${!n.free&&this.best[n.id]!==void 0?` \xB7 Meilleur r\xE9sultat : ${this.best[n.id]}`:""}</p>
      ${g?'<div class="drive-offer"><b>Bravo : 2 exercices sans faute grave.</b> Passez au niveau Normal : le pont a ses 2 vitesses et la charge balance comme sur un vrai pont. <button class="primary" data-act="drive-normal">Passer au niveau Normal</button></div>':""}
      ${u?`<table class="rules-table rules-2col">${u}</table>${Object.keys(c).some(v=>nn[v].advice)?`<p class="meta">Les conseils ne retirent aucun point. Chaque conseil s'affiche une seule fois pendant l'exercice.</p>`:""}`:'<p class="good"><b>Aucune faute : man\u0153uvres s\xE9curitaires.</b></p>'}`,this.showScreen("#report"),this.sfx.setMotor(0)}onSimEvent(e,t){if(this.mode==="play"&&this.safety.onEvent(e,t),e==="setdown"&&this.mode==="play"&&this.ex&&this.ex.zone&&t.load===this.ex.load&&!qn(t.load,this.ex.zone,this.ex.zoneTol)&&this.toast("Charge hors de la zone verte. Remontez-la un peu, centrez-la au-dessus de la zone, puis d\xE9posez-la.","warn"),e==="setdown"&&this.mode==="play"&&this.ex&&this.ex.zone&&t.load===this.ex.load&&qn(t.load,this.ex.zone,this.ex.zoneTol)){let n=Math.hypot(t.load.x-this.ex.zone.x,t.load.z-this.ex.zone.z);this.toast(`\u2714 Charge d\xE9pos\xE9e \xE0 ${Math.round(n*100)} cm du centre de la zone.`,"good")}e==="horn"&&this.mode==="demo"&&this.sfx.horn(),e==="impact"&&(this.sfx.thud(Math.min(1,(t.speed||3)/6)),this.shake=.6),e==="collide"&&this.sfx.thud(.4),(e==="drop"||e==="twoblock")&&this.sfx.snap(),e==="hit_person"&&t.worker&&t.worker.fall(t.load&&t.load.x>t.worker.x?-1:1),e==="overload"&&this.mode==="play"&&this.sfx.buzz(),e==="fdc"&&this.sfx.tone(600,.15,"square",.12)}toast(e,t="info",n=""){var h;let s=O("#toasts"),r=performance.now(),a=(h={info:0,good:1,warn:2,bad:3}[t])!=null?h:0,o=this.msg;if(o&&o.el.isConnected&&(o.text===e&&r-o.t<3e3||a<o.rank&&r-o.t<2500))return;s.innerHTML="";let l=document.createElement("div");l.className=`toast ${t}`;let c=document.body.classList.contains("mobile")||innerHeight<500;l.innerHTML=Ae(e)+(n&&t==="bad"&&!c?`<small>${Ae(n)}</small>`:""),s.appendChild(l),this.msg={el:l,text:e,rank:a,t:r},setTimeout(()=>{l.classList.add("out"),setTimeout(()=>l.remove(),400)},t==="bad"?6e3:3500)}startDemo(e){this.ensure3D(),this.mode==="explore"&&this.explorer.exit(null),this.demo=e,this.mode="demo",this.showScreen(null),O("#menu").classList.add("hidden"),O("#hud").classList.remove("hidden"),document.body.classList.add("demo"),this.demoRuns=[{kind:"bad",speed:1},{kind:"replay",speed:.4},{kind:"good",speed:1}],this.buildTimeline(),this.startRun(0);let t=St.indexOf(e);O("#sc-num").textContent=String(t+1).padStart(2,"0"),O("#sc-of").textContent=`D\xE9monstration ${t+1} sur ${St.length}`,O("#sc-title").textContent=e.title,O("#demo-predict .dp-sub").textContent=e.predict,O("#dp-focus").textContent=e.focus||"",O("#demo-predict").classList.remove("hidden"),this.demoPaused=!0,this.syncDemoPlay(),this.settings.narration&&this.narrator.say(e.predict,!0)}endPrediction(){O("#demo-predict").classList.contains("hidden")||(O("#demo-predict").classList.add("hidden"),this.setDemoPaused(!1))}phaseOf(e){return e.kind==="good"?this.demo.good:this.demo.bad}startRun(e){this.runIdx=e;let t=this.demoRuns[e],n=this.phaseOf(t);this.world.clear(),this.sim.reset({x:0,z:0,hookY:5}),this.safety.reset(),this.safety.enabled=!1,this.demoT=0,this.acc=0,this.fired=n.script.map(()=>!1),n.setup.call(n,this),this.camSnap=!0,this.capIdx=-1;let s=O("#demo-phase");s.className=t.kind==="good"?"good":t.kind==="replay"?"bad replay":"bad",s.innerHTML=`<span class="dp-title">D\xE9monstration ${St.indexOf(this.demo)+1} \xB7 ${Ae(this.demo.title)}</span>`+(t.kind==="replay"?"\u{1F501} Reprise au ralenti <small>pratique \xE0 risque</small>":t.kind==="bad"?"\u26A0 Pratique \xE0 risque":"\u2714 Bonne pratique"),O("#demo-slowmo").classList.toggle("hidden",t.kind!=="replay"),O("#demo-cap").classList.remove("hidden"),O("#dtl-kind").textContent={bad:"Pratique \xE0 risque",replay:"Ralenti",good:"Bonne pratique"}[t.kind],O("#dtl-kind").className=`dtl-kind ${t.kind}`,dt("#demo-tl .dtl-seg").forEach((r,a)=>r.classList.toggle("on",a===e))}demoTick(){let e=this.demoRuns[this.runIdx],t=this.phaseOf(e);this.demoT+=yi,t.script.forEach((n,s)=>{this.fired[s]||(n.t!==void 0&&this.demoT>=n.t||n.when&&n.when.call(t,this))&&(this.fired[s]=!0,n.do.call(t,this))}),this.sim.step(yi),t.tick&&t.tick.call(t,this),this.world.update(yi)}updateDemo(e){this.input.read();let t=this.demoRuns[this.runIdx],n=this.phaseOf(t);if(!this.demoPaused)for(this.acc+=e*t.speed;this.acc>=yi;)this.demoTick(),this.acc-=yi;let s=n.caps||[],r=-1;s.forEach((a,o)=>{this.demoT>=a[0]&&(r=o)}),r!==this.capIdx&&(this.capIdx=r,O("#demo-text").textContent=r>=0?s[r][1]:"",r>=0&&this.settings.narration&&!this.demoPaused&&this.narrator.say(s[r][1],t.kind!=="replay")),this.syncTimeline(),this.demoT>=n.dur&&(this.runIdx+1<this.demoRuns.length?this.startRun(this.runIdx+1):this.endDemo())}setDemoPaused(e){this.demoPaused=e,this.syncDemoPlay(),e?this.narrator.pause():this.narrator.paused&&this.narrator.resume()}syncDemoPlay(){let e=O("#demo-tl .dtl-play");e&&e.classList.toggle("paused",!!this.demoPaused)}demoDur(e){let t=this.demoRuns[e];return this.phaseOf(t).dur/t.speed}demoPos(){let e=0;for(let t=0;t<this.runIdx;t++)e+=this.demoDur(t);return e+this.demoT/this.demoRuns[this.runIdx].speed}seekGlobal(e){let t=0;for(e=Math.max(0,e);t<this.demoRuns.length-1&&e>this.demoDur(t);)e-=this.demoDur(t),t++;this.startRun(t);let n=Math.min(this.phaseOf(this.demoRuns[t]).dur-.05,e*this.demoRuns[t].speed);for(;this.demoT<n;)this.demoTick();this.camSnap=!0,this.narrator.stop()}buildTimeline(){let e=O("#demo-tl"),t=St.indexOf(this.demo),n=St.length,s=l=>`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${l}" fill="currentColor"/></svg>`,r={bad:"Pratique \xE0 risque",replay:"Ralenti",good:"Bonne pratique"};e.innerHTML=`<div class="dtl-trans" role="group" aria-label="Lecture">
        <button class="dtl-btn" data-tl="prev" title="D\xE9but de la d\xE9monstration">${s("M6 5h2v14H6zM20 5v14L9 12z")}</button>
        <button class="dtl-btn" data-tl="back" title="Reculer de 5 s">${s("M11 6v12L3 12zM21 6v12l-8-6z")}</button>
        <button class="dtl-btn dtl-play" data-tl="play" title="Lecture ou pause (\xC9chap)"><svg class="i-pause" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 5h4v14H7zM13 5h4v14h-4z" fill="currentColor"/></svg><svg class="i-play" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 5v14l12-7z" fill="currentColor"/></svg></button>
        <button class="dtl-btn" data-tl="fwd" title="Avancer de 5 s">${s("M13 6v12l8-6zM3 6v12l8-6z")}</button>
        <button class="dtl-btn" data-tl="next" title="${t+1<n?"D\xE9monstration suivante":"Terminer"}">${s("M16 5h2v14h-2zM4 5v14l11-7z")}</button>
      </div>
      <div class="dtl-track"><div class="dtl-segs">${this.demoRuns.map((l,c)=>`<button class="dtl-seg ${l.kind}" data-run="${c}" style="flex:${this.demoDur(c).toFixed(2)}" title="${r[l.kind]}"><i></i><span>${r[l.kind]}</span></button>`).join("")}</div>
        <input type="range" id="dtl-range" min="0" max="100" step="0.05" value="0" aria-label="Position dans la d\xE9monstration"></div>
      <span id="dtl-time" class="dtl-time">0:00</span><span class="dtl-dn">D\xE9mo ${t+1} / ${n}</span>`;let a=(l,c)=>e.querySelector(l).addEventListener("click",()=>{this.endPrediction(),c()});a('[data-tl="prev"]',()=>{this.seekGlobal(0),this.setDemoPaused(!1)}),a('[data-tl="back"]',()=>this.seekGlobal(this.demoPos()-5)),a('[data-tl="fwd"]',()=>this.seekGlobal(this.demoPos()+5)),a('[data-tl="play"]',()=>this.setDemoPaused(!this.demoPaused)),a('[data-tl="next"]',()=>{t+1<n?this.startDemo(St[t+1]):this.endDemo()}),e.querySelectorAll("[data-run]").forEach(l=>l.addEventListener("click",()=>{this.endPrediction(),this.startRun(+l.dataset.run),this.setDemoPaused(!1)}));let o=O("#dtl-range");o.addEventListener("input",()=>{let l=this.demoRuns.reduce((c,h,u)=>c+this.demoDur(u),0);this.endPrediction(),this.seekGlobal(o.value/100*l)})}syncTimeline(){let e=this.demoRuns.reduce((r,a,o)=>r+this.demoDur(o),0),t=this.demoPos(),n=O("#dtl-range");n&&document.activeElement!==n&&(n.value=t/e*100);let s=Math.floor(t);O("#dtl-time").textContent=`${Math.floor(s/60)}:${String(s%60).padStart(2,"0")}`}endDemo(){let e=this.demo,t=St.indexOf(e),n=St[t+1];this.demosSeen[e.id]=!0,wt.set("demosSeen",this.demosSeen);let s=O(`[data-demo="${t}"]`);s&&s.classList.add("seen"),this.mode="demo-end",O("#demo-cap").classList.add("hidden"),O("#demo-phase").classList.add("hidden"),O("#demo-slowmo").classList.add("hidden"),O("#demo-end-body").innerHTML=`<p class="de-num">D\xE9monstration ${t+1} sur ${St.length}</p><h2>${e.icon} ${Ae(e.title)}</h2>${n?`<p class="de-next">Prochaine : ${t+2}. ${Ae(n.title)}</p>`:'<p class="de-next">Cette d\xE9monstration est la derni\xE8re.</p>'}<h4>\xC0 retenir</h4><ul>${e.lesson.map(r=>`<li>${Ae(r)}</li>`).join("")}</ul>`,O("#demo-next-btn").textContent=n?"D\xE9monstration suivante \u25B6":"Quiz de pr\xE9vention \u25B6",O("#demo-next-btn").dataset.act=n?"demo-next":"quiz-demos",O("#demo-next-btn").dataset.from="demo",this.showScreen("#demo-end"),this.settings.narration&&this.narrator.say("\xC0 retenir. "+e.lesson.join(" "),!0),this.syncSteps()}quitDemo(e=!1){this.narrator.stop(),["#demo-cap","#demo-phase","#demo-slowmo","#demo-predict"].forEach(t=>O(t).classList.add("hidden")),document.body.classList.remove("demo"),this.world.clear(),this.sim.reset(),this.mode="menu",O("#hud").classList.add("hidden"),e||(this.showScreen("#menu"),this.selectTab("demo"))}};addEventListener("DOMContentLoaded",()=>{try{window.app=new Oc,qu()}catch(i){console.error(i),document.getElementById("loading").textContent="Erreur : impossible de d\xE9marrer la formation. La formation exige WebGL. "+i.message}});})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
