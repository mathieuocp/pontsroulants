(()=>{var Tl="170";var Eu=0,_c=1,Tu=2;var Rh=1,Al=2,In=3,ri=0,Ft=1,zn=2,ii=0,is=1,bc=2,Mc=3,Sc=4,Au=5,Ei=100,Cu=101,Ru=102,Lu=103,Pu=104,Iu=200,Du=201,zu=202,Uu=203,uo=204,fo=205,ku=206,Nu=207,Ou=208,Fu=209,Bu=210,Hu=211,Vu=212,Gu=213,$u=214,po=0,mo=1,go=2,os=3,vo=4,xo=5,yo=6,_o=7,Lh=0,Wu=1,qu=2,si=0,Xu=1,Yu=2,Zu=3,Cl=4,Ju=5,ju=6,Ku=7;var Ph=300,ls=301,cs=302,bo=303,Mo=304,ha=306,$s=1e3,Ci=1001,So=1002,mn=1003,Qu=1004;var lr=1005;var _n=1006,za=1007;var Ri=1008;var On=1009,Ih=1010,Dh=1011,Ws=1012,Rl=1013,Li=1014,Un=1015,Qs=1016,Ll=1017,Pl=1018,hs=1020,zh=35902,Uh=1021,kh=1022,pn=1023,Nh=1024,Oh=1025,ss=1026,us=1027,Fh=1028,Il=1029,Bh=1030,Dl=1031;var zl=1033,Ir=33776,Dr=33777,zr=33778,Ur=33779,wo=35840,Eo=35841,To=35842,Ao=35843,Co=36196,Ro=37492,Lo=37496,Po=37808,Io=37809,Do=37810,zo=37811,Uo=37812,ko=37813,No=37814,Oo=37815,Fo=37816,Bo=37817,Ho=37818,Vo=37819,Go=37820,$o=37821,kr=36492,Wo=36494,qo=36495,Hh=36283,Xo=36284,Yo=36285,Zo=36286;var Nr=2300,Jo=2301,Ua=2302,wc=2400,Ec=2401,Tc=2402;var ed=3200,td=3201;var Vh=0,nd=1,ni="",Dt="srgb",xs="srgb-linear",ua="linear",ct="srgb";var Hi=7680;var Ac=519,id=512,sd=513,rd=514,Gh=515,ad=516,od=517,ld=518,cd=519,Cc=35044;var Rc="300 es",kn=2e3,Or=2001,ai=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Nt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Lc=1234567,Hs=Math.PI/180,qs=180/Math.PI;function ys(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Nt[i&255]+Nt[i>>8&255]+Nt[i>>16&255]+Nt[i>>24&255]+"-"+Nt[e&255]+Nt[e>>8&255]+"-"+Nt[e>>16&15|64]+Nt[e>>24&255]+"-"+Nt[t&63|128]+Nt[t>>8&255]+"-"+Nt[t>>16&255]+Nt[t>>24&255]+Nt[n&255]+Nt[n>>8&255]+Nt[n>>16&255]+Nt[n>>24&255]).toLowerCase()}function $t(i,e,t){return Math.max(e,Math.min(t,i))}function Ul(i,e){return(i%e+e)%e}function hd(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function ud(i,e,t){return i!==e?(t-i)/(e-i):0}function Vs(i,e,t){return(1-t)*i+t*e}function dd(i,e,t,n){return Vs(i,e,1-Math.exp(-t*n))}function fd(i,e=1){return e-Math.abs(Ul(i,e*2)-e)}function pd(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function md(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function gd(i,e){return i+Math.floor(Math.random()*(e-i+1))}function vd(i,e){return i+Math.random()*(e-i)}function xd(i){return i*(.5-Math.random())}function yd(i){i!==void 0&&(Lc=i);let e=Lc+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function _d(i){return i*Hs}function bd(i){return i*qs}function Md(i){return(i&i-1)===0&&i!==0}function Sd(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function wd(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Ed(i,e,t,n,s){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),h=a((e+n)/2),u=r((e-n)/2),f=a((e-n)/2),m=r((n-e)/2),g=a((n-e)/2);switch(s){case"XYX":i.set(o*h,l*u,l*f,o*c);break;case"YZY":i.set(l*f,o*h,l*u,o*c);break;case"ZXZ":i.set(l*u,l*f,o*h,o*c);break;case"XZX":i.set(o*h,l*g,l*m,o*c);break;case"YXY":i.set(l*m,o*h,l*g,o*c);break;case"ZYZ":i.set(l*g,l*m,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function ts(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Vt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var $h={DEG2RAD:Hs,RAD2DEG:qs,generateUUID:ys,clamp:$t,euclideanModulo:Ul,mapLinear:hd,inverseLerp:ud,lerp:Vs,damp:dd,pingpong:fd,smoothstep:pd,smootherstep:md,randInt:gd,randFloat:vd,randFloatSpread:xd,seededRandom:yd,degToRad:_d,radToDeg:bd,isPowerOfTwo:Md,ceilPowerOfTwo:Sd,floorPowerOfTwo:wd,setQuaternionFromProperEuler:Ed,normalize:Vt,denormalize:ts},Ze=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos($t(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Be=class i{constructor(e,t,n,s,r,a,o,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],m=n[5],g=n[8],v=s[0],p=s[3],d=s[6],w=s[1],S=s[4],y=s[7],O=s[2],T=s[5],A=s[8];return r[0]=a*v+o*w+l*O,r[3]=a*p+o*S+l*T,r[6]=a*d+o*y+l*A,r[1]=c*v+h*w+u*O,r[4]=c*p+h*S+u*T,r[7]=c*d+h*y+u*A,r[2]=f*v+m*w+g*O,r[5]=f*p+m*S+g*T,r[8]=f*d+m*y+g*A,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,f=o*l-h*r,m=c*r-a*l,g=t*u+n*f+s*m;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return e[0]=u*v,e[1]=(s*c-h*n)*v,e[2]=(o*n-s*a)*v,e[3]=f*v,e[4]=(h*t-s*l)*v,e[5]=(s*r-o*t)*v,e[6]=m*v,e[7]=(n*l-c*t)*v,e[8]=(a*t-n*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(ka.makeScale(e,t)),this}rotate(e){return this.premultiply(ka.makeRotation(-e)),this}translate(e,t){return this.premultiply(ka.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},ka=new Be;function Wh(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Fr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Td(){let i=Fr("canvas");return i.style.display="block",i}var Pc={};function Fs(i){i in Pc||(Pc[i]=!0,console.warn(i))}function Ad(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function Cd(i){let e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Rd(i){let e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var tt={enabled:!0,workingColorSpace:xs,spaces:{},convert:function(i,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===ct&&(i.r=Nn(i.r),i.g=Nn(i.g),i.b=Nn(i.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(i.applyMatrix3(this.spaces[e].toXYZ),i.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===ct&&(i.r=rs(i.r),i.g=rs(i.g),i.b=rs(i.b))),i},fromWorkingColorSpace:function(i,e){return this.convert(i,this.workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===ni?ua:this.spaces[i].transfer},getLuminanceCoefficients:function(i,e=this.workingColorSpace){return i.fromArray(this.spaces[e].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,e,t){return i.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function Nn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function rs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ic=[.64,.33,.3,.6,.15,.06],Dc=[.2126,.7152,.0722],zc=[.3127,.329],Uc=new Be().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),kc=new Be().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);tt.define({[xs]:{primaries:Ic,whitePoint:zc,transfer:ua,toXYZ:Uc,fromXYZ:kc,luminanceCoefficients:Dc,workingColorSpaceConfig:{unpackColorSpace:Dt},outputColorSpaceConfig:{drawingBufferColorSpace:Dt}},[Dt]:{primaries:Ic,whitePoint:zc,transfer:ct,toXYZ:Uc,fromXYZ:kc,luminanceCoefficients:Dc,outputColorSpaceConfig:{drawingBufferColorSpace:Dt}}});var Vi,jo=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement=="undefined")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Vi===void 0&&(Vi=Fr("canvas")),Vi.width=e.width,Vi.height=e.height;let n=Vi.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Vi}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement!="undefined"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&e instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&e instanceof ImageBitmap){let t=Fr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Nn(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Nn(t[n]/255)*255):t[n]=Nn(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Ld=0,Br=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Ld++}),this.uuid=ys(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Na(s[a].image)):r.push(Na(s[a]))}else r=Na(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Na(i){return typeof HTMLImageElement!="undefined"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&i instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&i instanceof ImageBitmap?jo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Pd=0,Qt=class i extends ai{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Ci,s=Ci,r=_n,a=Ri,o=pn,l=On,c=i.DEFAULT_ANISOTROPY,h=ni){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Pd++}),this.uuid=ys(),this.name="",this.source=new Br(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ze(0,0),this.repeat=new Ze(1,1),this.center=new Ze(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Be,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ph)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case $s:e.x=e.x-Math.floor(e.x);break;case Ci:e.x=e.x<0?0:1;break;case So:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case $s:e.y=e.y-Math.floor(e.y);break;case Ci:e.y=e.y<0?0:1;break;case So:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Qt.DEFAULT_IMAGE=null;Qt.DEFAULT_MAPPING=Ph;Qt.DEFAULT_ANISOTROPY=1;var ht=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],f=l[1],m=l[5],g=l[9],v=l[2],p=l[6],d=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-v)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+v)<.1&&Math.abs(g+p)<.1&&Math.abs(c+m+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let S=(c+1)/2,y=(m+1)/2,O=(d+1)/2,T=(h+f)/4,A=(u+v)/4,k=(g+p)/4;return S>y&&S>O?S<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(S),s=T/n,r=A/n):y>O?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=T/s,r=k/s):O<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(O),n=A/r,s=k/r),this.set(n,s,r,t),this}let w=Math.sqrt((p-g)*(p-g)+(u-v)*(u-v)+(f-h)*(f-h));return Math.abs(w)<.001&&(w=1),this.x=(p-g)/w,this.y=(u-v)/w,this.z=(f-h)/w,this.w=Math.acos((c+m+d-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ko=class extends ai{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new ht(0,0,e,t),this.scissorTest=!1,this.viewport=new ht(0,0,e,t);let s={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:_n,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new Qt(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,s=e.textures.length;n<s;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new Br(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Fn=class extends Ko{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Hr=class extends Qt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=mn,this.minFilter=mn,this.wrapR=Ci,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Qo=class extends Qt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=mn,this.minFilter=mn,this.wrapR=Ci,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var oi=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],f=r[a+0],m=r[a+1],g=r[a+2],v=r[a+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(o===1){e[t+0]=f,e[t+1]=m,e[t+2]=g,e[t+3]=v;return}if(u!==v||l!==f||c!==m||h!==g){let p=1-o,d=l*f+c*m+h*g+u*v,w=d>=0?1:-1,S=1-d*d;if(S>Number.EPSILON){let O=Math.sqrt(S),T=Math.atan2(O,d*w);p=Math.sin(p*T)/O,o=Math.sin(o*T)/O}let y=o*w;if(l=l*p+f*y,c=c*p+m*y,h=h*p+g*y,u=u*p+v*y,p===1-o){let O=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=O,c*=O,h*=O,u*=O}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[a],f=r[a+1],m=r[a+2],g=r[a+3];return e[t]=o*g+h*u+l*m-c*f,e[t+1]=l*g+h*f+c*u-o*m,e[t+2]=c*g+h*m+o*f-l*u,e[t+3]=h*g-o*u-l*f-c*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(r/2),f=l(n/2),m=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=f*h*u+c*m*g,this._y=c*m*u-f*h*g,this._z=c*h*g+f*m*u,this._w=c*h*u-f*m*g;break;case"YXZ":this._x=f*h*u+c*m*g,this._y=c*m*u-f*h*g,this._z=c*h*g-f*m*u,this._w=c*h*u+f*m*g;break;case"ZXY":this._x=f*h*u-c*m*g,this._y=c*m*u+f*h*g,this._z=c*h*g+f*m*u,this._w=c*h*u-f*m*g;break;case"ZYX":this._x=f*h*u-c*m*g,this._y=c*m*u+f*h*g,this._z=c*h*g-f*m*u,this._w=c*h*u+f*m*g;break;case"YZX":this._x=f*h*u+c*m*g,this._y=c*m*u+f*h*g,this._z=c*h*g-f*m*u,this._w=c*h*u-f*m*g;break;case"XZY":this._x=f*h*u-c*m*g,this._y=c*m*u-f*h*g,this._z=c*h*g+f*m*u,this._w=c*h*u+f*m*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],f=n+o+u;if(f>0){let m=.5/Math.sqrt(f+1);this._w=.25/m,this._x=(h-l)*m,this._y=(r-c)*m,this._z=(a-s)*m}else if(n>o&&n>u){let m=2*Math.sqrt(1+n-o-u);this._w=(h-l)/m,this._x=.25*m,this._y=(s+a)/m,this._z=(r+c)/m}else if(o>u){let m=2*Math.sqrt(1+o-n-u);this._w=(r-c)/m,this._x=(s+a)/m,this._y=.25*m,this._z=(l+h)/m}else{let m=2*Math.sqrt(1+u-n-o);this._w=(a-s)/m,this._x=(r+c)/m,this._y=(l+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs($t(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*e._w+n*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let m=1-t;return this._w=m*a+t*this._w,this._x=m*n+t*this._x,this._y=m*s+t*this._y,this._z=m*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-t)*h)/c,f=Math.sin(t*h)/c;return this._w=a*u+this._w*f,this._x=n*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},C=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Nc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Nc.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),h=2*(o*t-r*s),u=2*(r*n-a*t);return this.x=t+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Oa.copy(this).projectOnVector(e),this.sub(Oa)}reflect(e){return this.sub(Oa.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos($t(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Oa=new C,Nc=new oi,Wt=class{constructor(e=new C(1/0,1/0,1/0),t=new C(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(un.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(un.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=un.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,un):un.fromBufferAttribute(r,a),un.applyMatrix4(e.matrixWorld),this.expandByPoint(un);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),cr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),cr.copy(n.boundingBox)),cr.applyMatrix4(e.matrixWorld),this.union(cr)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,un),un.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ds),hr.subVectors(this.max,Ds),Gi.subVectors(e.a,Ds),$i.subVectors(e.b,Ds),Wi.subVectors(e.c,Ds),Jn.subVectors($i,Gi),jn.subVectors(Wi,$i),xi.subVectors(Gi,Wi);let t=[0,-Jn.z,Jn.y,0,-jn.z,jn.y,0,-xi.z,xi.y,Jn.z,0,-Jn.x,jn.z,0,-jn.x,xi.z,0,-xi.x,-Jn.y,Jn.x,0,-jn.y,jn.x,0,-xi.y,xi.x,0];return!Fa(t,Gi,$i,Wi,hr)||(t=[1,0,0,0,1,0,0,0,1],!Fa(t,Gi,$i,Wi,hr))?!1:(ur.crossVectors(Jn,jn),t=[ur.x,ur.y,ur.z],Fa(t,Gi,$i,Wi,hr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,un).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(un).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(An[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),An[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),An[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),An[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),An[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),An[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),An[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),An[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(An),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},An=[new C,new C,new C,new C,new C,new C,new C,new C],un=new C,cr=new Wt,Gi=new C,$i=new C,Wi=new C,Jn=new C,jn=new C,xi=new C,Ds=new C,hr=new C,ur=new C,yi=new C;function Fa(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){yi.fromArray(i,r);let o=s.x*Math.abs(yi.x)+s.y*Math.abs(yi.y)+s.z*Math.abs(yi.z),l=e.dot(yi),c=t.dot(yi),h=n.dot(yi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Id=new Wt,zs=new C,Ba=new C,ds=class{constructor(e=new C,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Id.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;zs.subVectors(e,this.center);let t=zs.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(zs,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ba.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(zs.copy(e.center).add(Ba)),this.expandByPoint(zs.copy(e.center).sub(Ba))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Cn=new C,Ha=new C,dr=new C,Kn=new C,Va=new C,fr=new C,Ga=new C,Xs=class{constructor(e=new C,t=new C(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Cn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Cn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Cn.copy(this.origin).addScaledVector(this.direction,t),Cn.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Ha.copy(e).add(t).multiplyScalar(.5),dr.copy(t).sub(e).normalize(),Kn.copy(this.origin).sub(Ha);let r=e.distanceTo(t)*.5,a=-this.direction.dot(dr),o=Kn.dot(this.direction),l=-Kn.dot(dr),c=Kn.lengthSq(),h=Math.abs(1-a*a),u,f,m,g;if(h>0)if(u=a*l-o,f=a*o-l,g=r*h,u>=0)if(f>=-g)if(f<=g){let v=1/h;u*=v,f*=v,m=u*(u+a*f+2*o)+f*(a*u+f+2*l)+c}else f=r,u=Math.max(0,-(a*f+o)),m=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(a*f+o)),m=-u*u+f*(f+2*l)+c;else f<=-g?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-l),r),m=-u*u+f*(f+2*l)+c):f<=g?(u=0,f=Math.min(Math.max(-r,-l),r),m=f*(f+2*l)+c):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-l),r),m=-u*u+f*(f+2*l)+c);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),m=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Ha).addScaledVector(dr,f),m}intersectSphere(e,t){Cn.subVectors(e.center,this.origin);let n=Cn.dot(this.direction),s=Cn.dot(Cn)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),h>=0?(r=(e.min.y-f.y)*h,a=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,a=(e.min.y-f.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-f.z)*u,l=(e.max.z-f.z)*u):(o=(e.max.z-f.z)*u,l=(e.min.z-f.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Cn)!==null}intersectTriangle(e,t,n,s,r){Va.subVectors(t,e),fr.subVectors(n,e),Ga.crossVectors(Va,fr);let a=this.direction.dot(Ga),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Kn.subVectors(this.origin,e);let l=o*this.direction.dot(fr.crossVectors(Kn,fr));if(l<0)return null;let c=o*this.direction.dot(Va.cross(Kn));if(c<0||l+c>a)return null;let h=-o*Kn.dot(Ga);return h<0?null:this.at(h/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},bt=class i{constructor(e,t,n,s,r,a,o,l,c,h,u,f,m,g,v,p){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,h,u,f,m,g,v,p)}set(e,t,n,s,r,a,o,l,c,h,u,f,m,g,v,p){let d=this.elements;return d[0]=e,d[4]=t,d[8]=n,d[12]=s,d[1]=r,d[5]=a,d[9]=o,d[13]=l,d[2]=c,d[6]=h,d[10]=u,d[14]=f,d[3]=m,d[7]=g,d[11]=v,d[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/qi.setFromMatrixColumn(e,0).length(),r=1/qi.setFromMatrixColumn(e,1).length(),a=1/qi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let f=a*h,m=a*u,g=o*h,v=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=m+g*c,t[5]=f-v*c,t[9]=-o*l,t[2]=v-f*c,t[6]=g+m*c,t[10]=a*l}else if(e.order==="YXZ"){let f=l*h,m=l*u,g=c*h,v=c*u;t[0]=f+v*o,t[4]=g*o-m,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=m*o-g,t[6]=v+f*o,t[10]=a*l}else if(e.order==="ZXY"){let f=l*h,m=l*u,g=c*h,v=c*u;t[0]=f-v*o,t[4]=-a*u,t[8]=g+m*o,t[1]=m+g*o,t[5]=a*h,t[9]=v-f*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let f=a*h,m=a*u,g=o*h,v=o*u;t[0]=l*h,t[4]=g*c-m,t[8]=f*c+v,t[1]=l*u,t[5]=v*c+f,t[9]=m*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let f=a*l,m=a*c,g=o*l,v=o*c;t[0]=l*h,t[4]=v-f*u,t[8]=g*u+m,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=m*u+g,t[10]=f-v*u}else if(e.order==="XZY"){let f=a*l,m=a*c,g=o*l,v=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=f*u+v,t[5]=a*h,t[9]=m*u-g,t[2]=g*u-m,t[6]=o*h,t[10]=v*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Dd,e,zd)}lookAt(e,t,n){let s=this.elements;return jt.subVectors(e,t),jt.lengthSq()===0&&(jt.z=1),jt.normalize(),Qn.crossVectors(n,jt),Qn.lengthSq()===0&&(Math.abs(n.z)===1?jt.x+=1e-4:jt.z+=1e-4,jt.normalize(),Qn.crossVectors(n,jt)),Qn.normalize(),pr.crossVectors(jt,Qn),s[0]=Qn.x,s[4]=pr.x,s[8]=jt.x,s[1]=Qn.y,s[5]=pr.y,s[9]=jt.y,s[2]=Qn.z,s[6]=pr.z,s[10]=jt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],m=n[13],g=n[2],v=n[6],p=n[10],d=n[14],w=n[3],S=n[7],y=n[11],O=n[15],T=s[0],A=s[4],k=s[8],M=s[12],b=s[1],R=s[5],L=s[9],D=s[13],F=s[2],W=s[6],H=s[10],j=s[14],V=s[3],ne=s[7],oe=s[11],Me=s[15];return r[0]=a*T+o*b+l*F+c*V,r[4]=a*A+o*R+l*W+c*ne,r[8]=a*k+o*L+l*H+c*oe,r[12]=a*M+o*D+l*j+c*Me,r[1]=h*T+u*b+f*F+m*V,r[5]=h*A+u*R+f*W+m*ne,r[9]=h*k+u*L+f*H+m*oe,r[13]=h*M+u*D+f*j+m*Me,r[2]=g*T+v*b+p*F+d*V,r[6]=g*A+v*R+p*W+d*ne,r[10]=g*k+v*L+p*H+d*oe,r[14]=g*M+v*D+p*j+d*Me,r[3]=w*T+S*b+y*F+O*V,r[7]=w*A+S*R+y*W+O*ne,r[11]=w*k+S*L+y*H+O*oe,r[15]=w*M+S*D+y*j+O*Me,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],f=e[10],m=e[14],g=e[3],v=e[7],p=e[11],d=e[15];return g*(+r*l*u-s*c*u-r*o*f+n*c*f+s*o*m-n*l*m)+v*(+t*l*m-t*c*f+r*a*f-s*a*m+s*c*h-r*l*h)+p*(+t*c*u-t*o*m-r*a*u+n*a*m+r*o*h-n*c*h)+d*(-s*o*h-t*l*u+t*o*f+s*a*u-n*a*f+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],f=e[10],m=e[11],g=e[12],v=e[13],p=e[14],d=e[15],w=u*p*c-v*f*c+v*l*m-o*p*m-u*l*d+o*f*d,S=g*f*c-h*p*c-g*l*m+a*p*m+h*l*d-a*f*d,y=h*v*c-g*u*c+g*o*m-a*v*m-h*o*d+a*u*d,O=g*u*l-h*v*l-g*o*f+a*v*f+h*o*p-a*u*p,T=t*w+n*S+s*y+r*O;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/T;return e[0]=w*A,e[1]=(v*f*r-u*p*r-v*s*m+n*p*m+u*s*d-n*f*d)*A,e[2]=(o*p*r-v*l*r+v*s*c-n*p*c-o*s*d+n*l*d)*A,e[3]=(u*l*r-o*f*r-u*s*c+n*f*c+o*s*m-n*l*m)*A,e[4]=S*A,e[5]=(h*p*r-g*f*r+g*s*m-t*p*m-h*s*d+t*f*d)*A,e[6]=(g*l*r-a*p*r-g*s*c+t*p*c+a*s*d-t*l*d)*A,e[7]=(a*f*r-h*l*r+h*s*c-t*f*c-a*s*m+t*l*m)*A,e[8]=y*A,e[9]=(g*u*r-h*v*r-g*n*m+t*v*m+h*n*d-t*u*d)*A,e[10]=(a*v*r-g*o*r+g*n*c-t*v*c-a*n*d+t*o*d)*A,e[11]=(h*o*r-a*u*r-h*n*c+t*u*c+a*n*m-t*o*m)*A,e[12]=O*A,e[13]=(h*v*s-g*u*s+g*n*f-t*v*f-h*n*p+t*u*p)*A,e[14]=(g*o*s-a*v*s-g*n*l+t*v*l+a*n*p-t*o*p)*A,e[15]=(a*u*s-h*o*s+h*n*l-t*u*l-a*n*f+t*o*f)*A,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,u=o+o,f=r*c,m=r*h,g=r*u,v=a*h,p=a*u,d=o*u,w=l*c,S=l*h,y=l*u,O=n.x,T=n.y,A=n.z;return s[0]=(1-(v+d))*O,s[1]=(m+y)*O,s[2]=(g-S)*O,s[3]=0,s[4]=(m-y)*T,s[5]=(1-(f+d))*T,s[6]=(p+w)*T,s[7]=0,s[8]=(g+S)*A,s[9]=(p-w)*A,s[10]=(1-(f+v))*A,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=qi.set(s[0],s[1],s[2]).length(),a=qi.set(s[4],s[5],s[6]).length(),o=qi.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],dn.copy(this);let c=1/r,h=1/a,u=1/o;return dn.elements[0]*=c,dn.elements[1]*=c,dn.elements[2]*=c,dn.elements[4]*=h,dn.elements[5]*=h,dn.elements[6]*=h,dn.elements[8]*=u,dn.elements[9]*=u,dn.elements[10]*=u,t.setFromRotationMatrix(dn),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,s,r,a,o=kn){let l=this.elements,c=2*r/(t-e),h=2*r/(n-s),u=(t+e)/(t-e),f=(n+s)/(n-s),m,g;if(o===kn)m=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===Or)m=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=kn){let l=this.elements,c=1/(t-e),h=1/(n-s),u=1/(a-r),f=(t+e)*c,m=(n+s)*h,g,v;if(o===kn)g=(a+r)*u,v=-2*u;else if(o===Or)g=r*u,v=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-m,l[2]=0,l[6]=0,l[10]=v,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},qi=new C,dn=new bt,Dd=new C(0,0,0),zd=new C(1,1,1),Qn=new C,pr=new C,jt=new C,Oc=new bt,Fc=new oi,bn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],m=s[10];switch(t){case"XYZ":this._y=Math.asin($t(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-$t(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin($t(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,m),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-$t(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,m),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin($t(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-$t(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Oc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Oc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Fc.setFromEuler(this),this.setFromQuaternion(Fc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};bn.DEFAULT_ORDER="XYZ";var Ys=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Ud=0,Bc=new C,Xi=new oi,Rn=new bt,mr=new C,Us=new C,kd=new C,Nd=new oi,Hc=new C(1,0,0),Vc=new C(0,1,0),Gc=new C(0,0,1),$c={type:"added"},Od={type:"removed"},Yi={type:"childadded",child:null},$a={type:"childremoved",child:null},Bt=class i extends ai{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ud++}),this.uuid=ys(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new C,t=new bn,n=new oi,s=new C(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new bt},normalMatrix:{value:new Be}}),this.matrix=new bt,this.matrixWorld=new bt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ys,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Xi.setFromAxisAngle(e,t),this.quaternion.multiply(Xi),this}rotateOnWorldAxis(e,t){return Xi.setFromAxisAngle(e,t),this.quaternion.premultiply(Xi),this}rotateX(e){return this.rotateOnAxis(Hc,e)}rotateY(e){return this.rotateOnAxis(Vc,e)}rotateZ(e){return this.rotateOnAxis(Gc,e)}translateOnAxis(e,t){return Bc.copy(e).applyQuaternion(this.quaternion),this.position.add(Bc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Hc,e)}translateY(e){return this.translateOnAxis(Vc,e)}translateZ(e){return this.translateOnAxis(Gc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Rn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?mr.copy(e):mr.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Us.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Rn.lookAt(Us,mr,this.up):Rn.lookAt(mr,Us,this.up),this.quaternion.setFromRotationMatrix(Rn),s&&(Rn.extractRotation(s.matrixWorld),Xi.setFromRotationMatrix(Rn),this.quaternion.premultiply(Xi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent($c),Yi.child=e,this.dispatchEvent(Yi),Yi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Od),$a.child=e,this.dispatchEvent($a),$a.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Rn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Rn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Rn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent($c),Yi.child=e,this.dispatchEvent(Yi),Yi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Us,e,kd),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Us,Nd,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),f=a(e.skeletons),m=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),m.length>0&&(n.animations=m),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};Bt.DEFAULT_UP=new C(0,1,0);Bt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Bt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var fn=new C,Ln=new C,Wa=new C,Pn=new C,Zi=new C,Ji=new C,Wc=new C,qa=new C,Xa=new C,Ya=new C,Za=new ht,Ja=new ht,ja=new ht,Ti=class i{constructor(e=new C,t=new C,n=new C){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),fn.subVectors(e,t),s.cross(fn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){fn.subVectors(s,t),Ln.subVectors(n,t),Wa.subVectors(e,t);let a=fn.dot(fn),o=fn.dot(Ln),l=fn.dot(Wa),c=Ln.dot(Ln),h=Ln.dot(Wa),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let f=1/u,m=(c*l-o*h)*f,g=(a*h-o*l)*f;return r.set(1-m-g,g,m)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Pn)===null?!1:Pn.x>=0&&Pn.y>=0&&Pn.x+Pn.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,Pn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Pn.x),l.addScaledVector(a,Pn.y),l.addScaledVector(o,Pn.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return Za.setScalar(0),Ja.setScalar(0),ja.setScalar(0),Za.fromBufferAttribute(e,t),Ja.fromBufferAttribute(e,n),ja.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Za,r.x),a.addScaledVector(Ja,r.y),a.addScaledVector(ja,r.z),a}static isFrontFacing(e,t,n,s){return fn.subVectors(n,t),Ln.subVectors(e,t),fn.cross(Ln).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return fn.subVectors(this.c,this.b),Ln.subVectors(this.a,this.b),fn.cross(Ln).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;Zi.subVectors(s,n),Ji.subVectors(r,n),qa.subVectors(e,n);let l=Zi.dot(qa),c=Ji.dot(qa);if(l<=0&&c<=0)return t.copy(n);Xa.subVectors(e,s);let h=Zi.dot(Xa),u=Ji.dot(Xa);if(h>=0&&u<=h)return t.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return a=l/(l-h),t.copy(n).addScaledVector(Zi,a);Ya.subVectors(e,r);let m=Zi.dot(Ya),g=Ji.dot(Ya);if(g>=0&&m<=g)return t.copy(r);let v=m*c-l*g;if(v<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(n).addScaledVector(Ji,o);let p=h*g-m*u;if(p<=0&&u-h>=0&&m-g>=0)return Wc.subVectors(r,s),o=(u-h)/(u-h+(m-g)),t.copy(s).addScaledVector(Wc,o);let d=1/(p+v+f);return a=v*d,o=f*d,t.copy(n).addScaledVector(Zi,a).addScaledVector(Ji,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},qh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ei={h:0,s:0,l:0},gr={h:0,s:0,l:0};function Ka(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var He=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Dt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,tt.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=tt.workingColorSpace){return this.r=e,this.g=t,this.b=n,tt.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=tt.workingColorSpace){if(e=Ul(e,1),t=$t(t,0,1),n=$t(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Ka(a,r,e+1/3),this.g=Ka(a,r,e),this.b=Ka(a,r,e-1/3)}return tt.toWorkingColorSpace(this,s),this}setStyle(e,t=Dt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Dt){let n=qh[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Nn(e.r),this.g=Nn(e.g),this.b=Nn(e.b),this}copyLinearToSRGB(e){return this.r=rs(e.r),this.g=rs(e.g),this.b=rs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Dt){return tt.fromWorkingColorSpace(Ot.copy(this),e),Math.round($t(Ot.r*255,0,255))*65536+Math.round($t(Ot.g*255,0,255))*256+Math.round($t(Ot.b*255,0,255))}getHexString(e=Dt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=tt.workingColorSpace){tt.fromWorkingColorSpace(Ot.copy(this),t);let n=Ot.r,s=Ot.g,r=Ot.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=tt.workingColorSpace){return tt.fromWorkingColorSpace(Ot.copy(this),t),e.r=Ot.r,e.g=Ot.g,e.b=Ot.b,e}getStyle(e=Dt){tt.fromWorkingColorSpace(Ot.copy(this),e);let t=Ot.r,n=Ot.g,s=Ot.b;return e!==Dt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(ei),this.setHSL(ei.h+e,ei.s+t,ei.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ei),e.getHSL(gr);let n=Vs(ei.h,gr.h,t),s=Vs(ei.s,gr.s,t),r=Vs(ei.l,gr.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ot=new He;He.NAMES=qh;var Fd=0,li=class extends ai{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Fd++}),this.uuid=ys(),this.name="",this.blending=is,this.side=ri,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=uo,this.blendDst=fo,this.blendEquation=Ei,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new He(0,0,0),this.blendAlpha=0,this.depthFunc=os,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ac,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Hi,this.stencilZFail=Hi,this.stencilZPass=Hi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==is&&(n.blending=this.blending),this.side!==ri&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==uo&&(n.blendSrc=this.blendSrc),this.blendDst!==fo&&(n.blendDst=this.blendDst),this.blendEquation!==Ei&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==os&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ac&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Hi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Hi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Hi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Ct=class extends li{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new He(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bn,this.combine=Lh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Tt=new C,vr=new Ze,an=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Cc,this.updateRanges=[],this.gpuType=Un,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)vr.fromBufferAttribute(this,t),vr.applyMatrix3(e),this.setXY(t,vr.x,vr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Tt.fromBufferAttribute(this,t),Tt.applyMatrix3(e),this.setXYZ(t,Tt.x,Tt.y,Tt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Tt.fromBufferAttribute(this,t),Tt.applyMatrix4(e),this.setXYZ(t,Tt.x,Tt.y,Tt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Tt.fromBufferAttribute(this,t),Tt.applyNormalMatrix(e),this.setXYZ(t,Tt.x,Tt.y,Tt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Tt.fromBufferAttribute(this,t),Tt.transformDirection(e),this.setXYZ(t,Tt.x,Tt.y,Tt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=ts(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Vt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ts(t,this.array)),t}setX(e,t){return this.normalized&&(t=Vt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ts(t,this.array)),t}setY(e,t){return this.normalized&&(t=Vt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ts(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Vt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ts(t,this.array)),t}setW(e,t){return this.normalized&&(t=Vt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Vt(t,this.array),n=Vt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=Vt(t,this.array),n=Vt(n,this.array),s=Vt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=Vt(t,this.array),n=Vt(n,this.array),s=Vt(s,this.array),r=Vt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Cc&&(e.usage=this.usage),e}};var Vr=class extends an{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Gr=class extends an{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var yt=class extends an{constructor(e,t,n){super(new Float32Array(e),t,n)}},Bd=0,rn=new bt,Qa=new Bt,ji=new C,Kt=new Wt,ks=new Wt,It=new C,qt=class i extends ai{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Bd++}),this.uuid=ys(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Wh(e)?Gr:Vr)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Be().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return rn.makeRotationFromQuaternion(e),this.applyMatrix4(rn),this}rotateX(e){return rn.makeRotationX(e),this.applyMatrix4(rn),this}rotateY(e){return rn.makeRotationY(e),this.applyMatrix4(rn),this}rotateZ(e){return rn.makeRotationZ(e),this.applyMatrix4(rn),this}translate(e,t,n){return rn.makeTranslation(e,t,n),this.applyMatrix4(rn),this}scale(e,t,n){return rn.makeScale(e,t,n),this.applyMatrix4(rn),this}lookAt(e){return Qa.lookAt(e),Qa.updateMatrix(),this.applyMatrix4(Qa.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ji).negate(),this.translate(ji.x,ji.y,ji.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new yt(n,3))}else{for(let n=0,s=t.count;n<s;n++){let r=e[n];t.setXYZ(n,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Wt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new C(-1/0,-1/0,-1/0),new C(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Kt.setFromBufferAttribute(r),this.morphTargetsRelative?(It.addVectors(this.boundingBox.min,Kt.min),this.boundingBox.expandByPoint(It),It.addVectors(this.boundingBox.max,Kt.max),this.boundingBox.expandByPoint(It)):(this.boundingBox.expandByPoint(Kt.min),this.boundingBox.expandByPoint(Kt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ds);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new C,1/0);return}if(e){let n=this.boundingSphere.center;if(Kt.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];ks.setFromBufferAttribute(o),this.morphTargetsRelative?(It.addVectors(Kt.min,ks.min),Kt.expandByPoint(It),It.addVectors(Kt.max,ks.max),Kt.expandByPoint(It)):(Kt.expandByPoint(ks.min),Kt.expandByPoint(ks.max))}Kt.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)It.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(It));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)It.fromBufferAttribute(o,c),l&&(ji.fromBufferAttribute(e,c),It.add(ji)),s=Math.max(s,n.distanceToSquared(It))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new an(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let k=0;k<n.count;k++)o[k]=new C,l[k]=new C;let c=new C,h=new C,u=new C,f=new Ze,m=new Ze,g=new Ze,v=new C,p=new C;function d(k,M,b){c.fromBufferAttribute(n,k),h.fromBufferAttribute(n,M),u.fromBufferAttribute(n,b),f.fromBufferAttribute(r,k),m.fromBufferAttribute(r,M),g.fromBufferAttribute(r,b),h.sub(c),u.sub(c),m.sub(f),g.sub(f);let R=1/(m.x*g.y-g.x*m.y);isFinite(R)&&(v.copy(h).multiplyScalar(g.y).addScaledVector(u,-m.y).multiplyScalar(R),p.copy(u).multiplyScalar(m.x).addScaledVector(h,-g.x).multiplyScalar(R),o[k].add(v),o[M].add(v),o[b].add(v),l[k].add(p),l[M].add(p),l[b].add(p))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let k=0,M=w.length;k<M;++k){let b=w[k],R=b.start,L=b.count;for(let D=R,F=R+L;D<F;D+=3)d(e.getX(D+0),e.getX(D+1),e.getX(D+2))}let S=new C,y=new C,O=new C,T=new C;function A(k){O.fromBufferAttribute(s,k),T.copy(O);let M=o[k];S.copy(M),S.sub(O.multiplyScalar(O.dot(M))).normalize(),y.crossVectors(T,M);let R=y.dot(l[k])<0?-1:1;a.setXYZW(k,S.x,S.y,S.z,R)}for(let k=0,M=w.length;k<M;++k){let b=w[k],R=b.start,L=b.count;for(let D=R,F=R+L;D<F;D+=3)A(e.getX(D+0)),A(e.getX(D+1)),A(e.getX(D+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new an(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,m=n.count;f<m;f++)n.setXYZ(f,0,0,0);let s=new C,r=new C,a=new C,o=new C,l=new C,c=new C,h=new C,u=new C;if(e)for(let f=0,m=e.count;f<m;f+=3){let g=e.getX(f+0),v=e.getX(f+1),p=e.getX(f+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,v),a.fromBufferAttribute(t,p),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,p),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let f=0,m=t.count;f<m;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)It.fromBufferAttribute(e,t),It.normalize(),e.setXYZ(t,It.x,It.y,It.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,u=o.normalized,f=new c.constructor(l.length*h),m=0,g=0;for(let v=0,p=l.length;v<p;v++){o.isInterleavedBufferAttribute?m=l[v]*o.data.stride+o.offset:m=l[v]*h;for(let d=0;d<h;d++)f[g++]=c[m++]}return new an(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let f=c[h],m=e(f,n);l.push(m)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let m=c[u];h.push(m.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,m=u.length;f<m;f++)h.push(u[f].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},qc=new bt,_i=new Xs,xr=new ds,Xc=new C,yr=new C,_r=new C,br=new C,eo=new C,Mr=new C,Yc=new C,Sr=new C,ue=class extends Bt{constructor(e=new qt,t=new Ct){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){Mr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&(eo.fromBufferAttribute(u,e),a?Mr.addScaledVector(eo,h):Mr.addScaledVector(eo.sub(t),h))}t.add(Mr)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),xr.copy(n.boundingSphere),xr.applyMatrix4(r),_i.copy(e.ray).recast(e.near),!(xr.containsPoint(_i.origin)===!1&&(_i.intersectSphere(xr,Xc)===null||_i.origin.distanceToSquared(Xc)>(e.far-e.near)**2))&&(qc.copy(r).invert(),_i.copy(e.ray).applyMatrix4(qc),!(n.boundingBox!==null&&_i.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,_i)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,m=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,v=f.length;g<v;g++){let p=f[g],d=a[p.materialIndex],w=Math.max(p.start,m.start),S=Math.min(o.count,Math.min(p.start+p.count,m.start+m.count));for(let y=w,O=S;y<O;y+=3){let T=o.getX(y),A=o.getX(y+1),k=o.getX(y+2);s=wr(this,d,e,n,c,h,u,T,A,k),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let g=Math.max(0,m.start),v=Math.min(o.count,m.start+m.count);for(let p=g,d=v;p<d;p+=3){let w=o.getX(p),S=o.getX(p+1),y=o.getX(p+2);s=wr(this,a,e,n,c,h,u,w,S,y),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,v=f.length;g<v;g++){let p=f[g],d=a[p.materialIndex],w=Math.max(p.start,m.start),S=Math.min(l.count,Math.min(p.start+p.count,m.start+m.count));for(let y=w,O=S;y<O;y+=3){let T=y,A=y+1,k=y+2;s=wr(this,d,e,n,c,h,u,T,A,k),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let g=Math.max(0,m.start),v=Math.min(l.count,m.start+m.count);for(let p=g,d=v;p<d;p+=3){let w=p,S=p+1,y=p+2;s=wr(this,a,e,n,c,h,u,w,S,y),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}};function Hd(i,e,t,n,s,r,a,o){let l;if(e.side===Ft?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===ri,o),l===null)return null;Sr.copy(o),Sr.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Sr);return c<t.near||c>t.far?null:{distance:c,point:Sr.clone(),object:i}}function wr(i,e,t,n,s,r,a,o,l,c){i.getVertexPosition(o,yr),i.getVertexPosition(l,_r),i.getVertexPosition(c,br);let h=Hd(i,e,t,n,yr,_r,br,Yc);if(h){let u=new C;Ti.getBarycoord(Yc,yr,_r,br,u),s&&(h.uv=Ti.getInterpolatedAttribute(s,o,l,c,u,new Ze)),r&&(h.uv1=Ti.getInterpolatedAttribute(r,o,l,c,u,new Ze)),a&&(h.normal=Ti.getInterpolatedAttribute(a,o,l,c,u,new C),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new C,materialIndex:0};Ti.getNormal(yr,_r,br,f.normal),h.face=f,h.barycoord=u}return h}var it=class i extends qt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],f=0,m=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,s,a,2),g("x","z","y",1,-1,e,n,-t,s,a,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new yt(c,3)),this.setAttribute("normal",new yt(h,3)),this.setAttribute("uv",new yt(u,2));function g(v,p,d,w,S,y,O,T,A,k,M){let b=y/A,R=O/k,L=y/2,D=O/2,F=T/2,W=A+1,H=k+1,j=0,V=0,ne=new C;for(let oe=0;oe<H;oe++){let Me=oe*R-D;for(let ke=0;ke<W;ke++){let rt=ke*b-L;ne[v]=rt*w,ne[p]=Me*S,ne[d]=F,c.push(ne.x,ne.y,ne.z),ne[v]=0,ne[p]=0,ne[d]=T>0?1:-1,h.push(ne.x,ne.y,ne.z),u.push(ke/A),u.push(1-oe/k),j+=1}}for(let oe=0;oe<k;oe++)for(let Me=0;Me<A;Me++){let ke=f+Me+W*oe,rt=f+Me+W*(oe+1),X=f+(Me+1)+W*(oe+1),Q=f+(Me+1)+W*oe;l.push(ke,rt,Q),l.push(rt,X,Q),V+=6}o.addGroup(m,V,M),m+=V,f+=j}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function fs(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function Gt(i){let e={};for(let t=0;t<i.length;t++){let n=fs(i[t]);for(let s in n)e[s]=n[s]}return e}function Vd(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Xh(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:tt.workingColorSpace}var Gd={clone:fs,merge:Gt},$d=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Wd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Mn=class extends li{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=$d,this.fragmentShader=Wd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=fs(e.uniforms),this.uniformsGroups=Vd(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},$r=class extends Bt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new bt,this.projectionMatrix=new bt,this.projectionMatrixInverse=new bt,this.coordinateSystem=kn}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ti=new C,Zc=new Ze,Jc=new Ze,zt=class extends $r{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=qs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Hs*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return qs*2*Math.atan(Math.tan(Hs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ti.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ti.x,ti.y).multiplyScalar(-e/ti.z),ti.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ti.x,ti.y).multiplyScalar(-e/ti.z)}getViewSize(e,t){return this.getViewBounds(e,Zc,Jc),t.subVectors(Jc,Zc)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Hs*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Ki=-90,Qi=1,el=class extends Bt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new zt(Ki,Qi,e,t);s.layers=this.layers,this.add(s);let r=new zt(Ki,Qi,e,t);r.layers=this.layers,this.add(r);let a=new zt(Ki,Qi,e,t);a.layers=this.layers,this.add(a);let o=new zt(Ki,Qi,e,t);o.layers=this.layers,this.add(o);let l=new zt(Ki,Qi,e,t);l.layers=this.layers,this.add(l);let c=new zt(Ki,Qi,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===kn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Or)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,a),e.setRenderTarget(n,2,s),e.render(t,o),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,c),n.texture.generateMipmaps=v,e.setRenderTarget(n,5,s),e.render(t,h),e.setRenderTarget(u,f,m),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Wr=class extends Qt{constructor(e,t,n,s,r,a,o,l,c,h){e=e!==void 0?e:[],t=t!==void 0?t:ls,super(e,t,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},tl=class extends Fn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Wr(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:_n}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new it(5,5,5),r=new Mn({name:"CubemapFromEquirect",uniforms:fs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ft,blending:ii});r.uniforms.tEquirect.value=t;let a=new ue(s,r),o=t.minFilter;return t.minFilter===Ri&&(t.minFilter=_n),new el(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,s){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},to=new C,qd=new C,Xd=new Be,Dn=class{constructor(e=new C(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=to.subVectors(n,t).cross(qd.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(to),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Xd.getNormalMatrix(e),s=this.coplanarPoint(to).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},bi=new ds,Er=new C,Zs=class{constructor(e=new Dn,t=new Dn,n=new Dn,s=new Dn,r=new Dn,a=new Dn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=kn){let n=this.planes,s=e.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],h=s[5],u=s[6],f=s[7],m=s[8],g=s[9],v=s[10],p=s[11],d=s[12],w=s[13],S=s[14],y=s[15];if(n[0].setComponents(l-r,f-c,p-m,y-d).normalize(),n[1].setComponents(l+r,f+c,p+m,y+d).normalize(),n[2].setComponents(l+a,f+h,p+g,y+w).normalize(),n[3].setComponents(l-a,f-h,p-g,y-w).normalize(),n[4].setComponents(l-o,f-u,p-v,y-S).normalize(),t===kn)n[5].setComponents(l+o,f+u,p+v,y+S).normalize();else if(t===Or)n[5].setComponents(o,u,v,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),bi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),bi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(bi)}intersectsSprite(e){return bi.center.set(0,0,0),bi.radius=.7071067811865476,bi.applyMatrix4(e.matrixWorld),this.intersectsSphere(bi)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Er.x=s.normal.x>0?e.max.x:e.min.x,Er.y=s.normal.y>0?e.max.y:e.min.y,Er.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Er)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Yh(){let i=null,e=!1,t=null,n=null;function s(r,a){t(r,a),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Yd(i){let e=new WeakMap;function t(o,l){let c=o.array,h=o.usage,u=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,h),o.onUploadCallback();let m;if(c instanceof Float32Array)m=i.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?m=i.HALF_FLOAT:m=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)m=i.SHORT;else if(c instanceof Uint32Array)m=i.UNSIGNED_INT;else if(c instanceof Int32Array)m=i.INT;else if(c instanceof Int8Array)m=i.BYTE;else if(c instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:m,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,o),u.length===0)i.bufferSubData(c,0,h);else{u.sort((m,g)=>m.start-g.start);let f=0;for(let m=1;m<u.length;m++){let g=u[f],v=u[m];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++f,u[f]=v)}u.length=f+1;for(let m=0,g=u.length;m<g;m++){let v=u[m];i.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var At=class i extends qt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=e/o,f=t/l,m=[],g=[],v=[],p=[];for(let d=0;d<h;d++){let w=d*f-a;for(let S=0;S<c;S++){let y=S*u-r;g.push(y,-w,0),v.push(0,0,1),p.push(S/o),p.push(1-d/l)}}for(let d=0;d<l;d++)for(let w=0;w<o;w++){let S=w+c*d,y=w+c*(d+1),O=w+1+c*(d+1),T=w+1+c*d;m.push(S,y,T),m.push(y,O,T)}this.setIndex(m),this.setAttribute("position",new yt(g,3)),this.setAttribute("normal",new yt(v,3)),this.setAttribute("uv",new yt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Zd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Jd=`#ifdef USE_ALPHAHASH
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
#endif`,jd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Kd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Qd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ef=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,tf=`#ifdef USE_AOMAP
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
#endif`,nf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,sf=`#ifdef USE_BATCHING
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
#endif`,rf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,af=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,of=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,lf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,cf=`#ifdef USE_IRIDESCENCE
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
#endif`,hf=`#ifdef USE_BUMPMAP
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
#endif`,uf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,df=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ff=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,pf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,mf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,gf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,vf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,xf=`#if defined( USE_COLOR_ALPHA )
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
#endif`,yf=`#define PI 3.141592653589793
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
} // validated`,_f=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,bf=`vec3 transformedNormal = objectNormal;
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
#endif`,Mf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Sf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,wf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ef=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Tf="gl_FragColor = linearToOutputTexel( gl_FragColor );",Af=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Cf=`#ifdef USE_ENVMAP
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
#endif`,Rf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Lf=`#ifdef USE_ENVMAP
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
#endif`,Pf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,If=`#ifdef USE_ENVMAP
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
#endif`,Df=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,zf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Uf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,kf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Nf=`#ifdef USE_GRADIENTMAP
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
}`,Of=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ff=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Bf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Hf=`uniform bool receiveShadow;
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
#endif`,Vf=`#ifdef USE_ENVMAP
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
#endif`,Gf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,$f=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Wf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,qf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Xf=`PhysicalMaterial material;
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
#endif`,Yf=`struct PhysicalMaterial {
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
}`,Zf=`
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
#endif`,Jf=`#if defined( RE_IndirectDiffuse )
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
#endif`,jf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Kf=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Qf=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ep=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,tp=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,np=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ip=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,sp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,rp=`#if defined( USE_POINTS_UV )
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
#endif`,ap=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,op=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,lp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,cp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,hp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,up=`#ifdef USE_MORPHTARGETS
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
#endif`,dp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,fp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,pp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,mp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,gp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,vp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,xp=`#ifdef USE_NORMALMAP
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
#endif`,yp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,_p=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,bp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Mp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Sp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,wp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Ep=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Tp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ap=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Cp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Rp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Lp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Pp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ip=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Dp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,zp=`float getShadowMask() {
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
}`,Up=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,kp=`#ifdef USE_SKINNING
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
#endif`,Np=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Op=`#ifdef USE_SKINNING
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
#endif`,Fp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Bp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Hp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Vp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Gp=`#ifdef USE_TRANSMISSION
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
#endif`,$p=`#ifdef USE_TRANSMISSION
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
#endif`,Wp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,qp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Xp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Yp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Zp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Jp=`uniform sampler2D t2D;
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
}`,jp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Kp=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Qp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,em=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,tm=`#include <common>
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
}`,nm=`#if DEPTH_PACKING == 3200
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
}`,im=`#define DISTANCE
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
}`,sm=`#define DISTANCE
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
}`,rm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,am=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,om=`uniform float scale;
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
}`,lm=`uniform vec3 diffuse;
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
}`,cm=`#include <common>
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
}`,hm=`uniform vec3 diffuse;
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
}`,um=`#define LAMBERT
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
}`,dm=`#define LAMBERT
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
}`,fm=`#define MATCAP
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
}`,pm=`#define MATCAP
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
}`,mm=`#define NORMAL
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
}`,gm=`#define NORMAL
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
}`,vm=`#define PHONG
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
}`,xm=`#define PHONG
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
}`,ym=`#define STANDARD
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
}`,_m=`#define STANDARD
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
}`,bm=`#define TOON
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
}`,Mm=`#define TOON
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
}`,Sm=`uniform float size;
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
}`,wm=`uniform vec3 diffuse;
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
}`,Em=`#include <common>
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
}`,Tm=`uniform vec3 color;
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
}`,Am=`uniform float rotation;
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
}`,Cm=`uniform vec3 diffuse;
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
}`,$e={alphahash_fragment:Zd,alphahash_pars_fragment:Jd,alphamap_fragment:jd,alphamap_pars_fragment:Kd,alphatest_fragment:Qd,alphatest_pars_fragment:ef,aomap_fragment:tf,aomap_pars_fragment:nf,batching_pars_vertex:sf,batching_vertex:rf,begin_vertex:af,beginnormal_vertex:of,bsdfs:lf,iridescence_fragment:cf,bumpmap_pars_fragment:hf,clipping_planes_fragment:uf,clipping_planes_pars_fragment:df,clipping_planes_pars_vertex:ff,clipping_planes_vertex:pf,color_fragment:mf,color_pars_fragment:gf,color_pars_vertex:vf,color_vertex:xf,common:yf,cube_uv_reflection_fragment:_f,defaultnormal_vertex:bf,displacementmap_pars_vertex:Mf,displacementmap_vertex:Sf,emissivemap_fragment:wf,emissivemap_pars_fragment:Ef,colorspace_fragment:Tf,colorspace_pars_fragment:Af,envmap_fragment:Cf,envmap_common_pars_fragment:Rf,envmap_pars_fragment:Lf,envmap_pars_vertex:Pf,envmap_physical_pars_fragment:Vf,envmap_vertex:If,fog_vertex:Df,fog_pars_vertex:zf,fog_fragment:Uf,fog_pars_fragment:kf,gradientmap_pars_fragment:Nf,lightmap_pars_fragment:Of,lights_lambert_fragment:Ff,lights_lambert_pars_fragment:Bf,lights_pars_begin:Hf,lights_toon_fragment:Gf,lights_toon_pars_fragment:$f,lights_phong_fragment:Wf,lights_phong_pars_fragment:qf,lights_physical_fragment:Xf,lights_physical_pars_fragment:Yf,lights_fragment_begin:Zf,lights_fragment_maps:Jf,lights_fragment_end:jf,logdepthbuf_fragment:Kf,logdepthbuf_pars_fragment:Qf,logdepthbuf_pars_vertex:ep,logdepthbuf_vertex:tp,map_fragment:np,map_pars_fragment:ip,map_particle_fragment:sp,map_particle_pars_fragment:rp,metalnessmap_fragment:ap,metalnessmap_pars_fragment:op,morphinstance_vertex:lp,morphcolor_vertex:cp,morphnormal_vertex:hp,morphtarget_pars_vertex:up,morphtarget_vertex:dp,normal_fragment_begin:fp,normal_fragment_maps:pp,normal_pars_fragment:mp,normal_pars_vertex:gp,normal_vertex:vp,normalmap_pars_fragment:xp,clearcoat_normal_fragment_begin:yp,clearcoat_normal_fragment_maps:_p,clearcoat_pars_fragment:bp,iridescence_pars_fragment:Mp,opaque_fragment:Sp,packing:wp,premultiplied_alpha_fragment:Ep,project_vertex:Tp,dithering_fragment:Ap,dithering_pars_fragment:Cp,roughnessmap_fragment:Rp,roughnessmap_pars_fragment:Lp,shadowmap_pars_fragment:Pp,shadowmap_pars_vertex:Ip,shadowmap_vertex:Dp,shadowmask_pars_fragment:zp,skinbase_vertex:Up,skinning_pars_vertex:kp,skinning_vertex:Np,skinnormal_vertex:Op,specularmap_fragment:Fp,specularmap_pars_fragment:Bp,tonemapping_fragment:Hp,tonemapping_pars_fragment:Vp,transmission_fragment:Gp,transmission_pars_fragment:$p,uv_pars_fragment:Wp,uv_pars_vertex:qp,uv_vertex:Xp,worldpos_vertex:Yp,background_vert:Zp,background_frag:Jp,backgroundCube_vert:jp,backgroundCube_frag:Kp,cube_vert:Qp,cube_frag:em,depth_vert:tm,depth_frag:nm,distanceRGBA_vert:im,distanceRGBA_frag:sm,equirect_vert:rm,equirect_frag:am,linedashed_vert:om,linedashed_frag:lm,meshbasic_vert:cm,meshbasic_frag:hm,meshlambert_vert:um,meshlambert_frag:dm,meshmatcap_vert:fm,meshmatcap_frag:pm,meshnormal_vert:mm,meshnormal_frag:gm,meshphong_vert:vm,meshphong_frag:xm,meshphysical_vert:ym,meshphysical_frag:_m,meshtoon_vert:bm,meshtoon_frag:Mm,points_vert:Sm,points_frag:wm,shadow_vert:Em,shadow_frag:Tm,sprite_vert:Am,sprite_frag:Cm},se={common:{diffuse:{value:new He(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Be},alphaMap:{value:null},alphaMapTransform:{value:new Be},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Be}},envmap:{envMap:{value:null},envMapRotation:{value:new Be},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Be}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Be}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Be},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Be},normalScale:{value:new Ze(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Be},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Be}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Be}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Be}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new He(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new He(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Be},alphaTest:{value:0},uvTransform:{value:new Be}},sprite:{diffuse:{value:new He(16777215)},opacity:{value:1},center:{value:new Ze(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Be},alphaMap:{value:null},alphaMapTransform:{value:new Be},alphaTest:{value:0}}},yn={basic:{uniforms:Gt([se.common,se.specularmap,se.envmap,se.aomap,se.lightmap,se.fog]),vertexShader:$e.meshbasic_vert,fragmentShader:$e.meshbasic_frag},lambert:{uniforms:Gt([se.common,se.specularmap,se.envmap,se.aomap,se.lightmap,se.emissivemap,se.bumpmap,se.normalmap,se.displacementmap,se.fog,se.lights,{emissive:{value:new He(0)}}]),vertexShader:$e.meshlambert_vert,fragmentShader:$e.meshlambert_frag},phong:{uniforms:Gt([se.common,se.specularmap,se.envmap,se.aomap,se.lightmap,se.emissivemap,se.bumpmap,se.normalmap,se.displacementmap,se.fog,se.lights,{emissive:{value:new He(0)},specular:{value:new He(1118481)},shininess:{value:30}}]),vertexShader:$e.meshphong_vert,fragmentShader:$e.meshphong_frag},standard:{uniforms:Gt([se.common,se.envmap,se.aomap,se.lightmap,se.emissivemap,se.bumpmap,se.normalmap,se.displacementmap,se.roughnessmap,se.metalnessmap,se.fog,se.lights,{emissive:{value:new He(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:$e.meshphysical_vert,fragmentShader:$e.meshphysical_frag},toon:{uniforms:Gt([se.common,se.aomap,se.lightmap,se.emissivemap,se.bumpmap,se.normalmap,se.displacementmap,se.gradientmap,se.fog,se.lights,{emissive:{value:new He(0)}}]),vertexShader:$e.meshtoon_vert,fragmentShader:$e.meshtoon_frag},matcap:{uniforms:Gt([se.common,se.bumpmap,se.normalmap,se.displacementmap,se.fog,{matcap:{value:null}}]),vertexShader:$e.meshmatcap_vert,fragmentShader:$e.meshmatcap_frag},points:{uniforms:Gt([se.points,se.fog]),vertexShader:$e.points_vert,fragmentShader:$e.points_frag},dashed:{uniforms:Gt([se.common,se.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:$e.linedashed_vert,fragmentShader:$e.linedashed_frag},depth:{uniforms:Gt([se.common,se.displacementmap]),vertexShader:$e.depth_vert,fragmentShader:$e.depth_frag},normal:{uniforms:Gt([se.common,se.bumpmap,se.normalmap,se.displacementmap,{opacity:{value:1}}]),vertexShader:$e.meshnormal_vert,fragmentShader:$e.meshnormal_frag},sprite:{uniforms:Gt([se.sprite,se.fog]),vertexShader:$e.sprite_vert,fragmentShader:$e.sprite_frag},background:{uniforms:{uvTransform:{value:new Be},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:$e.background_vert,fragmentShader:$e.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Be}},vertexShader:$e.backgroundCube_vert,fragmentShader:$e.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:$e.cube_vert,fragmentShader:$e.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:$e.equirect_vert,fragmentShader:$e.equirect_frag},distanceRGBA:{uniforms:Gt([se.common,se.displacementmap,{referencePosition:{value:new C},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:$e.distanceRGBA_vert,fragmentShader:$e.distanceRGBA_frag},shadow:{uniforms:Gt([se.lights,se.fog,{color:{value:new He(0)},opacity:{value:1}}]),vertexShader:$e.shadow_vert,fragmentShader:$e.shadow_frag}};yn.physical={uniforms:Gt([yn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Be},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Be},clearcoatNormalScale:{value:new Ze(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Be},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Be},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Be},sheen:{value:0},sheenColor:{value:new He(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Be},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Be},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Be},transmissionSamplerSize:{value:new Ze},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Be},attenuationDistance:{value:0},attenuationColor:{value:new He(0)},specularColor:{value:new He(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Be},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Be},anisotropyVector:{value:new Ze},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Be}}]),vertexShader:$e.meshphysical_vert,fragmentShader:$e.meshphysical_frag};var Tr={r:0,b:0,g:0},Mi=new bn,Rm=new bt;function Lm(i,e,t,n,s,r,a){let o=new He(0),l=r===!0?0:1,c,h,u=null,f=0,m=null;function g(w){let S=w.isScene===!0?w.background:null;return S&&S.isTexture&&(S=(w.backgroundBlurriness>0?t:e).get(S)),S}function v(w){let S=!1,y=g(w);y===null?d(o,l):y&&y.isColor&&(d(y,1),S=!0);let O=i.xr.getEnvironmentBlendMode();O==="additive"?n.buffers.color.setClear(0,0,0,1,a):O==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||S)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function p(w,S){let y=g(S);y&&(y.isCubeTexture||y.mapping===ha)?(h===void 0&&(h=new ue(new it(1,1,1),new Mn({name:"BackgroundCubeMaterial",uniforms:fs(yn.backgroundCube.uniforms),vertexShader:yn.backgroundCube.vertexShader,fragmentShader:yn.backgroundCube.fragmentShader,side:Ft,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(O,T,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Mi.copy(S.backgroundRotation),Mi.x*=-1,Mi.y*=-1,Mi.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Mi.y*=-1,Mi.z*=-1),h.material.uniforms.envMap.value=y,h.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Rm.makeRotationFromEuler(Mi)),h.material.toneMapped=tt.getTransfer(y.colorSpace)!==ct,(u!==y||f!==y.version||m!==i.toneMapping)&&(h.material.needsUpdate=!0,u=y,f=y.version,m=i.toneMapping),h.layers.enableAll(),w.unshift(h,h.geometry,h.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new ue(new At(2,2),new Mn({name:"BackgroundMaterial",uniforms:fs(yn.background.uniforms),vertexShader:yn.background.vertexShader,fragmentShader:yn.background.fragmentShader,side:ri,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.toneMapped=tt.getTransfer(y.colorSpace)!==ct,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(u!==y||f!==y.version||m!==i.toneMapping)&&(c.material.needsUpdate=!0,u=y,f=y.version,m=i.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null))}function d(w,S){w.getRGB(Tr,Xh(i)),n.buffers.color.setClear(Tr.r,Tr.g,Tr.b,S,a)}return{getClearColor:function(){return o},setClearColor:function(w,S=1){o.set(w),l=S,d(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(w){l=w,d(o,l)},render:v,addToRenderList:p}}function Pm(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,a=!1;function o(b,R,L,D,F){let W=!1,H=u(D,L,R);r!==H&&(r=H,c(r.object)),W=m(b,D,L,F),W&&g(b,D,L,F),F!==null&&e.update(F,i.ELEMENT_ARRAY_BUFFER),(W||a)&&(a=!1,y(b,R,L,D),F!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(F).buffer))}function l(){return i.createVertexArray()}function c(b){return i.bindVertexArray(b)}function h(b){return i.deleteVertexArray(b)}function u(b,R,L){let D=L.wireframe===!0,F=n[b.id];F===void 0&&(F={},n[b.id]=F);let W=F[R.id];W===void 0&&(W={},F[R.id]=W);let H=W[D];return H===void 0&&(H=f(l()),W[D]=H),H}function f(b){let R=[],L=[],D=[];for(let F=0;F<t;F++)R[F]=0,L[F]=0,D[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:L,attributeDivisors:D,object:b,attributes:{},index:null}}function m(b,R,L,D){let F=r.attributes,W=R.attributes,H=0,j=L.getAttributes();for(let V in j)if(j[V].location>=0){let oe=F[V],Me=W[V];if(Me===void 0&&(V==="instanceMatrix"&&b.instanceMatrix&&(Me=b.instanceMatrix),V==="instanceColor"&&b.instanceColor&&(Me=b.instanceColor)),oe===void 0||oe.attribute!==Me||Me&&oe.data!==Me.data)return!0;H++}return r.attributesNum!==H||r.index!==D}function g(b,R,L,D){let F={},W=R.attributes,H=0,j=L.getAttributes();for(let V in j)if(j[V].location>=0){let oe=W[V];oe===void 0&&(V==="instanceMatrix"&&b.instanceMatrix&&(oe=b.instanceMatrix),V==="instanceColor"&&b.instanceColor&&(oe=b.instanceColor));let Me={};Me.attribute=oe,oe&&oe.data&&(Me.data=oe.data),F[V]=Me,H++}r.attributes=F,r.attributesNum=H,r.index=D}function v(){let b=r.newAttributes;for(let R=0,L=b.length;R<L;R++)b[R]=0}function p(b){d(b,0)}function d(b,R){let L=r.newAttributes,D=r.enabledAttributes,F=r.attributeDivisors;L[b]=1,D[b]===0&&(i.enableVertexAttribArray(b),D[b]=1),F[b]!==R&&(i.vertexAttribDivisor(b,R),F[b]=R)}function w(){let b=r.newAttributes,R=r.enabledAttributes;for(let L=0,D=R.length;L<D;L++)R[L]!==b[L]&&(i.disableVertexAttribArray(L),R[L]=0)}function S(b,R,L,D,F,W,H){H===!0?i.vertexAttribIPointer(b,R,L,F,W):i.vertexAttribPointer(b,R,L,D,F,W)}function y(b,R,L,D){v();let F=D.attributes,W=L.getAttributes(),H=R.defaultAttributeValues;for(let j in W){let V=W[j];if(V.location>=0){let ne=F[j];if(ne===void 0&&(j==="instanceMatrix"&&b.instanceMatrix&&(ne=b.instanceMatrix),j==="instanceColor"&&b.instanceColor&&(ne=b.instanceColor)),ne!==void 0){let oe=ne.normalized,Me=ne.itemSize,ke=e.get(ne);if(ke===void 0)continue;let rt=ke.buffer,X=ke.type,Q=ke.bytesPerElement,ve=X===i.INT||X===i.UNSIGNED_INT||ne.gpuType===Rl;if(ne.isInterleavedBufferAttribute){let ie=ne.data,Ae=ie.stride,Pe=ne.offset;if(ie.isInstancedInterleavedBuffer){for(let Ne=0;Ne<V.locationSize;Ne++)d(V.location+Ne,ie.meshPerAttribute);b.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=ie.meshPerAttribute*ie.count)}else for(let Ne=0;Ne<V.locationSize;Ne++)p(V.location+Ne);i.bindBuffer(i.ARRAY_BUFFER,rt);for(let Ne=0;Ne<V.locationSize;Ne++)S(V.location+Ne,Me/V.locationSize,X,oe,Ae*Q,(Pe+Me/V.locationSize*Ne)*Q,ve)}else{if(ne.isInstancedBufferAttribute){for(let ie=0;ie<V.locationSize;ie++)d(V.location+ie,ne.meshPerAttribute);b.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=ne.meshPerAttribute*ne.count)}else for(let ie=0;ie<V.locationSize;ie++)p(V.location+ie);i.bindBuffer(i.ARRAY_BUFFER,rt);for(let ie=0;ie<V.locationSize;ie++)S(V.location+ie,Me/V.locationSize,X,oe,Me*Q,Me/V.locationSize*ie*Q,ve)}}else if(H!==void 0){let oe=H[j];if(oe!==void 0)switch(oe.length){case 2:i.vertexAttrib2fv(V.location,oe);break;case 3:i.vertexAttrib3fv(V.location,oe);break;case 4:i.vertexAttrib4fv(V.location,oe);break;default:i.vertexAttrib1fv(V.location,oe)}}}}w()}function O(){k();for(let b in n){let R=n[b];for(let L in R){let D=R[L];for(let F in D)h(D[F].object),delete D[F];delete R[L]}delete n[b]}}function T(b){if(n[b.id]===void 0)return;let R=n[b.id];for(let L in R){let D=R[L];for(let F in D)h(D[F].object),delete D[F];delete R[L]}delete n[b.id]}function A(b){for(let R in n){let L=n[R];if(L[b.id]===void 0)continue;let D=L[b.id];for(let F in D)h(D[F].object),delete D[F];delete L[b.id]}}function k(){M(),a=!0,r!==s&&(r=s,c(r.object))}function M(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:k,resetDefaultState:M,dispose:O,releaseStatesOfGeometry:T,releaseStatesOfProgram:A,initAttributes:v,enableAttribute:p,disableUnusedAttributes:w}}function Im(i,e,t){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),t.update(h,n,1)}function a(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),t.update(h,n,u))}function o(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let m=0;for(let g=0;g<u;g++)m+=h[g];t.update(m,n,1)}function l(c,h,u,f){if(u===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let g=0;g<c.length;g++)a(c[g],h[g],f[g]);else{m.multiDrawArraysInstancedWEBGL(n,c,0,h,0,f,0,u);let g=0;for(let v=0;v<u;v++)g+=h[v]*f[v];t.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function Dm(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let A=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(A){return!(A!==pn&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(A){let k=A===Qs&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==On&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==Un&&!k)}function l(A){if(A==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.logarithmicDepthBuffer===!0,f=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),d=i.getParameter(i.MAX_VERTEX_ATTRIBS),w=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),O=g>0,T=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:f,maxTextures:m,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:p,maxAttributes:d,maxVertexUniforms:w,maxVaryings:S,maxFragmentUniforms:y,vertexTextures:O,maxSamples:T}}function zm(i){let e=this,t=null,n=0,s=!1,r=!1,a=new Dn,o=new Be,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let m=u.length!==0||f||n!==0||s;return s=f,n=u.length,m},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,m){let g=u.clippingPlanes,v=u.clipIntersection,p=u.clipShadows,d=i.get(u);if(!s||g===null||g.length===0||r&&!p)r?h(null):c();else{let w=r?0:n,S=w*4,y=d.clippingState||null;l.value=y,y=h(g,f,S,m);for(let O=0;O!==S;++O)y[O]=t[O];d.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=w}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,f,m,g){let v=u!==null?u.length:0,p=null;if(v!==0){if(p=l.value,g!==!0||p===null){let d=m+v*4,w=f.matrixWorldInverse;o.getNormalMatrix(w),(p===null||p.length<d)&&(p=new Float32Array(d));for(let S=0,y=m;S!==v;++S,y+=4)a.copy(u[S]).applyMatrix4(w,o),a.normal.toArray(p,y),p[y+3]=a.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,p}}function Um(i){let e=new WeakMap;function t(a,o){return o===bo?a.mapping=ls:o===Mo&&(a.mapping=cs),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===bo||o===Mo)if(e.has(a)){let l=e.get(a).texture;return t(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new tl(l.height);return c.fromEquirectangularTexture(i,a),e.set(a,c),a.addEventListener("dispose",s),t(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var qr=class extends $r{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},ns=4,jc=[.125,.215,.35,.446,.526,.582],Ai=20,no=new qr,Kc=new He,io=null,so=0,ro=0,ao=!1,wi=(1+Math.sqrt(5))/2,es=1/wi,Qc=[new C(-wi,es,0),new C(wi,es,0),new C(-es,0,wi),new C(es,0,wi),new C(0,wi,-es),new C(0,wi,es),new C(-1,1,-1),new C(1,1,-1),new C(-1,1,1),new C(1,1,1)],ps=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100){io=this._renderer.getRenderTarget(),so=this._renderer.getActiveCubeFace(),ro=this._renderer.getActiveMipmapLevel(),ao=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=nh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=th(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(io,so,ro),this._renderer.xr.enabled=ao,e.scissorTest=!1,Ar(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ls||e.mapping===cs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),io=this._renderer.getRenderTarget(),so=this._renderer.getActiveCubeFace(),ro=this._renderer.getActiveMipmapLevel(),ao=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:_n,minFilter:_n,generateMipmaps:!1,type:Qs,format:pn,colorSpace:xs,depthBuffer:!1},s=eh(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=eh(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=km(r)),this._blurMaterial=Nm(r,e,t)}return s}_compileMaterial(e){let t=new ue(this._lodPlanes[0],e);this._renderer.compile(t,no)}_sceneToCubeUV(e,t,n,s){let o=new zt(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(Kc),h.toneMapping=si,h.autoClear=!1;let m=new Ct({name:"PMREM.Background",side:Ft,depthWrite:!1,depthTest:!1}),g=new ue(new it,m),v=!1,p=e.background;p?p.isColor&&(m.color.copy(p),e.background=null,v=!0):(m.color.copy(Kc),v=!0);for(let d=0;d<6;d++){let w=d%3;w===0?(o.up.set(0,l[d],0),o.lookAt(c[d],0,0)):w===1?(o.up.set(0,0,l[d]),o.lookAt(0,c[d],0)):(o.up.set(0,l[d],0),o.lookAt(0,0,c[d]));let S=this._cubeSize;Ar(s,w*S,d>2?S:0,S,S),h.setRenderTarget(s),v&&h.render(g,o),h.render(e,o)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=f,h.autoClear=u,e.background=p}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===ls||e.mapping===cs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=nh()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=th());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new ue(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;let l=this._cubeSize;Ar(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(a,no)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Qc[(s-r-1)%Qc.length];this._blur(e,r-1,r,a,o)}t.autoClear=n}_blur(e,t,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,s,"latitudinal",r),this._halfBlur(a,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new ue(this._lodPlanes[s],c),f=c.uniforms,m=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*m):2*Math.PI/(2*Ai-1),v=r/g,p=isFinite(r)?1+Math.floor(h*v):Ai;p>Ai&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${Ai}`);let d=[],w=0;for(let A=0;A<Ai;++A){let k=A/v,M=Math.exp(-k*k/2);d.push(M),A===0?w+=M:A<p&&(w+=2*M)}for(let A=0;A<d.length;A++)d[A]=d[A]/w;f.envMap.value=e.texture,f.samples.value=p,f.weights.value=d,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);let{_lodMax:S}=this;f.dTheta.value=g,f.mipInt.value=S-n;let y=this._sizeLods[s],O=3*y*(s>S-ns?s-S+ns:0),T=4*(this._cubeSize-y);Ar(t,O,T,3*y,2*y),l.setRenderTarget(t),l.render(u,no)}};function km(i){let e=[],t=[],n=[],s=i,r=i-ns+1+jc.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);t.push(o);let l=1/o;a>i-ns?l=jc[a-i+ns-1]:a===0&&(l=0),n.push(l);let c=1/(o-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],m=6,g=6,v=3,p=2,d=1,w=new Float32Array(v*g*m),S=new Float32Array(p*g*m),y=new Float32Array(d*g*m);for(let T=0;T<m;T++){let A=T%3*2/3-1,k=T>2?0:-1,M=[A,k,0,A+2/3,k,0,A+2/3,k+1,0,A,k,0,A+2/3,k+1,0,A,k+1,0];w.set(M,v*g*T),S.set(f,p*g*T);let b=[T,T,T,T,T,T];y.set(b,d*g*T)}let O=new qt;O.setAttribute("position",new an(w,v)),O.setAttribute("uv",new an(S,p)),O.setAttribute("faceIndex",new an(y,d)),e.push(O),s>ns&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function eh(i,e,t){let n=new Fn(i,e,t);return n.texture.mapping=ha,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ar(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function Nm(i,e,t){let n=new Float32Array(Ai),s=new C(0,1,0);return new Mn({name:"SphericalGaussianBlur",defines:{n:Ai,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:kl(),fragmentShader:`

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
		`,blending:ii,depthTest:!1,depthWrite:!1})}function th(){return new Mn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:kl(),fragmentShader:`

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
		`,blending:ii,depthTest:!1,depthWrite:!1})}function nh(){return new Mn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:kl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ii,depthTest:!1,depthWrite:!1})}function kl(){return`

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
	`}function Om(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){let l=o.mapping,c=l===bo||l===Mo,h=l===ls||l===cs;if(c||h){let u=e.get(o),f=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return t===null&&(t=new ps(i)),u=c?t.fromEquirectangular(o,u):t.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),u.texture;if(u!==void 0)return u.texture;{let m=o.image;return c&&m&&m.height>0||h&&m&&s(m)?(t===null&&(t=new ps(i)),u=c?t.fromEquirectangular(o):t.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function s(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function Fm(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Fs("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Bm(i,e,t,n){let s={},r=new WeakMap;function a(u){let f=u.target;f.index!==null&&e.remove(f.index);for(let g in f.attributes)e.remove(f.attributes[g]);for(let g in f.morphAttributes){let v=f.morphAttributes[g];for(let p=0,d=v.length;p<d;p++)e.remove(v[p])}f.removeEventListener("dispose",a),delete s[f.id];let m=r.get(f);m&&(e.remove(m),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function o(u,f){return s[f.id]===!0||(f.addEventListener("dispose",a),s[f.id]=!0,t.memory.geometries++),f}function l(u){let f=u.attributes;for(let g in f)e.update(f[g],i.ARRAY_BUFFER);let m=u.morphAttributes;for(let g in m){let v=m[g];for(let p=0,d=v.length;p<d;p++)e.update(v[p],i.ARRAY_BUFFER)}}function c(u){let f=[],m=u.index,g=u.attributes.position,v=0;if(m!==null){let w=m.array;v=m.version;for(let S=0,y=w.length;S<y;S+=3){let O=w[S+0],T=w[S+1],A=w[S+2];f.push(O,T,T,A,A,O)}}else if(g!==void 0){let w=g.array;v=g.version;for(let S=0,y=w.length/3-1;S<y;S+=3){let O=S+0,T=S+1,A=S+2;f.push(O,T,T,A,A,O)}}else return;let p=new(Wh(f)?Gr:Vr)(f,1);p.version=v;let d=r.get(u);d&&e.remove(d),r.set(u,p)}function h(u){let f=r.get(u);if(f){let m=u.index;m!==null&&f.version<m.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function Hm(i,e,t){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,m){i.drawElements(n,m,r,f*a),t.update(m,n,1)}function c(f,m,g){g!==0&&(i.drawElementsInstanced(n,m,r,f*a,g),t.update(m,n,g))}function h(f,m,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,m,0,r,f,0,g);let p=0;for(let d=0;d<g;d++)p+=m[d];t.update(p,n,1)}function u(f,m,g,v){if(g===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let d=0;d<f.length;d++)c(f[d]/a,m[d],v[d]);else{p.multiDrawElementsInstancedWEBGL(n,m,0,r,f,0,v,0,g);let d=0;for(let w=0;w<g;w++)d+=m[w]*v[w];t.update(d,n,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Vm(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Gm(i,e,t){let n=new WeakMap,s=new ht;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(o);if(f===void 0||f.count!==u){let M=function(){A.dispose(),n.delete(o),o.removeEventListener("dispose",M)};f!==void 0&&f.texture.dispose();let m=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],d=o.morphAttributes.normal||[],w=o.morphAttributes.color||[],S=0;m===!0&&(S=1),g===!0&&(S=2),v===!0&&(S=3);let y=o.attributes.position.count*S,O=1;y>e.maxTextureSize&&(O=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let T=new Float32Array(y*O*4*u),A=new Hr(T,y,O,u);A.type=Un,A.needsUpdate=!0;let k=S*4;for(let b=0;b<u;b++){let R=p[b],L=d[b],D=w[b],F=y*O*4*b;for(let W=0;W<R.count;W++){let H=W*k;m===!0&&(s.fromBufferAttribute(R,W),T[F+H+0]=s.x,T[F+H+1]=s.y,T[F+H+2]=s.z,T[F+H+3]=0),g===!0&&(s.fromBufferAttribute(L,W),T[F+H+4]=s.x,T[F+H+5]=s.y,T[F+H+6]=s.z,T[F+H+7]=0),v===!0&&(s.fromBufferAttribute(D,W),T[F+H+8]=s.x,T[F+H+9]=s.y,T[F+H+10]=s.z,T[F+H+11]=D.itemSize===4?s.w:1)}}f={count:u,texture:A,size:new Ze(y,O)},n.set(o,f),o.addEventListener("dispose",M)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let m=0;for(let v=0;v<c.length;v++)m+=c[v];let g=o.morphTargetsRelative?1:1-m;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function $m(i,e,t,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=e.get(l,h);if(s.get(u)!==c&&(e.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return u}function a(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:a}}var Xr=class extends Qt{constructor(e,t,n,s,r,a,o,l,c,h=ss){if(h!==ss&&h!==us)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===ss&&(n=Li),n===void 0&&h===us&&(n=hs),super(null,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:mn,this.minFilter=l!==void 0?l:mn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Zh=new Qt,ih=new Xr(1,1),Jh=new Hr,jh=new Qo,Kh=new Wr,sh=[],rh=[],ah=new Float32Array(16),oh=new Float32Array(9),lh=new Float32Array(4);function _s(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=sh[s];if(r===void 0&&(r=new Float32Array(s),sh[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Rt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Lt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function da(i,e){let t=rh[e];t===void 0&&(t=new Int32Array(e),rh[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Wm(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function qm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Rt(t,e))return;i.uniform2fv(this.addr,e),Lt(t,e)}}function Xm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Rt(t,e))return;i.uniform3fv(this.addr,e),Lt(t,e)}}function Ym(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Rt(t,e))return;i.uniform4fv(this.addr,e),Lt(t,e)}}function Zm(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Rt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Lt(t,e)}else{if(Rt(t,n))return;lh.set(n),i.uniformMatrix2fv(this.addr,!1,lh),Lt(t,n)}}function Jm(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Rt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Lt(t,e)}else{if(Rt(t,n))return;oh.set(n),i.uniformMatrix3fv(this.addr,!1,oh),Lt(t,n)}}function jm(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Rt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Lt(t,e)}else{if(Rt(t,n))return;ah.set(n),i.uniformMatrix4fv(this.addr,!1,ah),Lt(t,n)}}function Km(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Qm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Rt(t,e))return;i.uniform2iv(this.addr,e),Lt(t,e)}}function eg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Rt(t,e))return;i.uniform3iv(this.addr,e),Lt(t,e)}}function tg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Rt(t,e))return;i.uniform4iv(this.addr,e),Lt(t,e)}}function ng(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function ig(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Rt(t,e))return;i.uniform2uiv(this.addr,e),Lt(t,e)}}function sg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Rt(t,e))return;i.uniform3uiv(this.addr,e),Lt(t,e)}}function rg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Rt(t,e))return;i.uniform4uiv(this.addr,e),Lt(t,e)}}function ag(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(ih.compareFunction=Gh,r=ih):r=Zh,t.setTexture2D(e||r,s)}function og(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||jh,s)}function lg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Kh,s)}function cg(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Jh,s)}function hg(i){switch(i){case 5126:return Wm;case 35664:return qm;case 35665:return Xm;case 35666:return Ym;case 35674:return Zm;case 35675:return Jm;case 35676:return jm;case 5124:case 35670:return Km;case 35667:case 35671:return Qm;case 35668:case 35672:return eg;case 35669:case 35673:return tg;case 5125:return ng;case 36294:return ig;case 36295:return sg;case 36296:return rg;case 35678:case 36198:case 36298:case 36306:case 35682:return ag;case 35679:case 36299:case 36307:return og;case 35680:case 36300:case 36308:case 36293:return lg;case 36289:case 36303:case 36311:case 36292:return cg}}function ug(i,e){i.uniform1fv(this.addr,e)}function dg(i,e){let t=_s(e,this.size,2);i.uniform2fv(this.addr,t)}function fg(i,e){let t=_s(e,this.size,3);i.uniform3fv(this.addr,t)}function pg(i,e){let t=_s(e,this.size,4);i.uniform4fv(this.addr,t)}function mg(i,e){let t=_s(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function gg(i,e){let t=_s(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function vg(i,e){let t=_s(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function xg(i,e){i.uniform1iv(this.addr,e)}function yg(i,e){i.uniform2iv(this.addr,e)}function _g(i,e){i.uniform3iv(this.addr,e)}function bg(i,e){i.uniform4iv(this.addr,e)}function Mg(i,e){i.uniform1uiv(this.addr,e)}function Sg(i,e){i.uniform2uiv(this.addr,e)}function wg(i,e){i.uniform3uiv(this.addr,e)}function Eg(i,e){i.uniform4uiv(this.addr,e)}function Tg(i,e,t){let n=this.cache,s=e.length,r=da(t,s);Rt(n,r)||(i.uniform1iv(this.addr,r),Lt(n,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||Zh,r[a])}function Ag(i,e,t){let n=this.cache,s=e.length,r=da(t,s);Rt(n,r)||(i.uniform1iv(this.addr,r),Lt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||jh,r[a])}function Cg(i,e,t){let n=this.cache,s=e.length,r=da(t,s);Rt(n,r)||(i.uniform1iv(this.addr,r),Lt(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||Kh,r[a])}function Rg(i,e,t){let n=this.cache,s=e.length,r=da(t,s);Rt(n,r)||(i.uniform1iv(this.addr,r),Lt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Jh,r[a])}function Lg(i){switch(i){case 5126:return ug;case 35664:return dg;case 35665:return fg;case 35666:return pg;case 35674:return mg;case 35675:return gg;case 35676:return vg;case 5124:case 35670:return xg;case 35667:case 35671:return yg;case 35668:case 35672:return _g;case 35669:case 35673:return bg;case 5125:return Mg;case 36294:return Sg;case 36295:return wg;case 36296:return Eg;case 35678:case 36198:case 36298:case 36306:case 35682:return Tg;case 35679:case 36299:case 36307:return Ag;case 35680:case 36300:case 36308:case 36293:return Cg;case 36289:case 36303:case 36311:case 36292:return Rg}}var nl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=hg(t.type)}},il=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Lg(t.type)}},sl=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},oo=/(\w+)(\])?(\[|\.)?/g;function ch(i,e){i.seq.push(e),i.map[e.id]=e}function Pg(i,e,t){let n=i.name,s=n.length;for(oo.lastIndex=0;;){let r=oo.exec(n),a=oo.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){ch(t,c===void 0?new nl(o,i,e):new il(o,i,e));break}else{let u=t.map[o];u===void 0&&(u=new sl(o),ch(t,u)),t=u}}}var as=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);Pg(r,a,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function hh(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Ig=37297,Dg=0;function zg(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var uh=new Be;function Ug(i){tt._getMatrix(uh,tt.workingColorSpace,i);let e=`mat3( ${uh.elements.map(t=>t.toFixed(4))} )`;switch(tt.getTransfer(i)){case ua:return[e,"LinearTransferOETF"];case ct:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function dh(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+zg(i.getShaderSource(e),a)}else return s}function kg(i,e){let t=Ug(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Ng(i,e){let t;switch(e){case Xu:t="Linear";break;case Yu:t="Reinhard";break;case Zu:t="Cineon";break;case Cl:t="ACESFilmic";break;case ju:t="AgX";break;case Ku:t="Neutral";break;case Ju:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Cr=new C;function Og(){tt.getLuminanceCoefficients(Cr);let i=Cr.x.toFixed(4),e=Cr.y.toFixed(4),t=Cr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Fg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Bs).join(`
`)}function Bg(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Hg(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Bs(i){return i!==""}function fh(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function ph(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Vg=/^[ \t]*#include +<([\w\d./]+)>/gm;function rl(i){return i.replace(Vg,$g)}var Gg=new Map;function $g(i,e){let t=$e[e];if(t===void 0){let n=Gg.get(e);if(n!==void 0)t=$e[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return rl(t)}var Wg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function mh(i){return i.replace(Wg,qg)}function qg(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function gh(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function Xg(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Rh?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Al?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===In&&(e="SHADOWMAP_TYPE_VSM"),e}function Yg(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case ls:case cs:e="ENVMAP_TYPE_CUBE";break;case ha:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Zg(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case cs:e="ENVMAP_MODE_REFRACTION";break}return e}function Jg(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Lh:e="ENVMAP_BLENDING_MULTIPLY";break;case Wu:e="ENVMAP_BLENDING_MIX";break;case qu:e="ENVMAP_BLENDING_ADD";break}return e}function jg(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:n,maxMip:t}}function Kg(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=Xg(t),c=Yg(t),h=Zg(t),u=Jg(t),f=jg(t),m=Fg(t),g=Bg(r),v=s.createProgram(),p,d,w=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Bs).join(`
`),p.length>0&&(p+=`
`),d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Bs).join(`
`),d.length>0&&(d+=`
`)):(p=[gh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Bs).join(`
`),d=[gh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==si?"#define TONE_MAPPING":"",t.toneMapping!==si?$e.tonemapping_pars_fragment:"",t.toneMapping!==si?Ng("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",$e.colorspace_pars_fragment,kg("linearToOutputTexel",t.outputColorSpace),Og(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Bs).join(`
`)),a=rl(a),a=fh(a,t),a=ph(a,t),o=rl(o),o=fh(o,t),o=ph(o,t),a=mh(a),o=mh(o),t.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,p=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,d=["#define varying in",t.glslVersion===Rc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Rc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let S=w+p+a,y=w+d+o,O=hh(s,s.VERTEX_SHADER,S),T=hh(s,s.FRAGMENT_SHADER,y);s.attachShader(v,O),s.attachShader(v,T),t.index0AttributeName!==void 0?s.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function A(R){if(i.debug.checkShaderErrors){let L=s.getProgramInfoLog(v).trim(),D=s.getShaderInfoLog(O).trim(),F=s.getShaderInfoLog(T).trim(),W=!0,H=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(W=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,O,T);else{let j=dh(s,O,"vertex"),V=dh(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+L+`
`+j+`
`+V)}else L!==""?console.warn("THREE.WebGLProgram: Program Info Log:",L):(D===""||F==="")&&(H=!1);H&&(R.diagnostics={runnable:W,programLog:L,vertexShader:{log:D,prefix:p},fragmentShader:{log:F,prefix:d}})}s.deleteShader(O),s.deleteShader(T),k=new as(s,v),M=Hg(s,v)}let k;this.getUniforms=function(){return k===void 0&&A(this),k};let M;this.getAttributes=function(){return M===void 0&&A(this),M};let b=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=s.getProgramParameter(v,Ig)),b},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Dg++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=O,this.fragmentShader=T,this}var Qg=0,al=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new ol(e),t.set(e,n)),n}},ol=class{constructor(e){this.id=Qg++,this.code=e,this.usedTimes=0}};function e0(i,e,t,n,s,r,a){let o=new Ys,l=new al,c=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures,m=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(M){return c.add(M),M===0?"uv":`uv${M}`}function p(M,b,R,L,D){let F=L.fog,W=D.geometry,H=M.isMeshStandardMaterial?L.environment:null,j=(M.isMeshStandardMaterial?t:e).get(M.envMap||H),V=j&&j.mapping===ha?j.image.height:null,ne=g[M.type];M.precision!==null&&(m=s.getMaxPrecision(M.precision),m!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",m,"instead."));let oe=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,Me=oe!==void 0?oe.length:0,ke=0;W.morphAttributes.position!==void 0&&(ke=1),W.morphAttributes.normal!==void 0&&(ke=2),W.morphAttributes.color!==void 0&&(ke=3);let rt,X,Q,ve;if(ne){let lt=yn[ne];rt=lt.vertexShader,X=lt.fragmentShader}else rt=M.vertexShader,X=M.fragmentShader,l.update(M),Q=l.getVertexShaderID(M),ve=l.getFragmentShaderID(M);let ie=i.getRenderTarget(),Ae=i.state.buffers.depth.getReversed(),Pe=D.isInstancedMesh===!0,Ne=D.isBatchedMesh===!0,dt=!!M.map,Ye=!!M.matcap,xe=!!j,I=!!M.aoMap,Yt=!!M.lightMap,qe=!!M.bumpMap,Ve=!!M.normalMap,Re=!!M.displacementMap,gt=!!M.emissiveMap,Ce=!!M.metalnessMap,E=!!M.roughnessMap,x=M.anisotropy>0,B=M.clearcoat>0,Z=M.dispersion>0,K=M.iridescence>0,Y=M.sheen>0,Se=M.transmission>0,ae=x&&!!M.anisotropyMap,fe=B&&!!M.clearcoatMap,et=B&&!!M.clearcoatNormalMap,ee=B&&!!M.clearcoatRoughnessMap,pe=K&&!!M.iridescenceMap,Le=K&&!!M.iridescenceThicknessMap,De=Y&&!!M.sheenColorMap,me=Y&&!!M.sheenRoughnessMap,je=!!M.specularMap,Ge=!!M.specularColorMap,ft=!!M.specularIntensityMap,P=Se&&!!M.transmissionMap,re=Se&&!!M.thicknessMap,q=!!M.gradientMap,J=!!M.alphaMap,he=M.alphaTest>0,le=!!M.alphaHash,Oe=!!M.extensions,wt=si;M.toneMapped&&(ie===null||ie.isXRRenderTarget===!0)&&(wt=i.toneMapping);let kt={shaderID:ne,shaderType:M.type,shaderName:M.name,vertexShader:rt,fragmentShader:X,defines:M.defines,customVertexShaderID:Q,customFragmentShaderID:ve,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:m,batching:Ne,batchingColor:Ne&&D._colorsTexture!==null,instancing:Pe,instancingColor:Pe&&D.instanceColor!==null,instancingMorph:Pe&&D.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:ie===null?i.outputColorSpace:ie.isXRRenderTarget===!0?ie.texture.colorSpace:xs,alphaToCoverage:!!M.alphaToCoverage,map:dt,matcap:Ye,envMap:xe,envMapMode:xe&&j.mapping,envMapCubeUVHeight:V,aoMap:I,lightMap:Yt,bumpMap:qe,normalMap:Ve,displacementMap:f&&Re,emissiveMap:gt,normalMapObjectSpace:Ve&&M.normalMapType===nd,normalMapTangentSpace:Ve&&M.normalMapType===Vh,metalnessMap:Ce,roughnessMap:E,anisotropy:x,anisotropyMap:ae,clearcoat:B,clearcoatMap:fe,clearcoatNormalMap:et,clearcoatRoughnessMap:ee,dispersion:Z,iridescence:K,iridescenceMap:pe,iridescenceThicknessMap:Le,sheen:Y,sheenColorMap:De,sheenRoughnessMap:me,specularMap:je,specularColorMap:Ge,specularIntensityMap:ft,transmission:Se,transmissionMap:P,thicknessMap:re,gradientMap:q,opaque:M.transparent===!1&&M.blending===is&&M.alphaToCoverage===!1,alphaMap:J,alphaTest:he,alphaHash:le,combine:M.combine,mapUv:dt&&v(M.map.channel),aoMapUv:I&&v(M.aoMap.channel),lightMapUv:Yt&&v(M.lightMap.channel),bumpMapUv:qe&&v(M.bumpMap.channel),normalMapUv:Ve&&v(M.normalMap.channel),displacementMapUv:Re&&v(M.displacementMap.channel),emissiveMapUv:gt&&v(M.emissiveMap.channel),metalnessMapUv:Ce&&v(M.metalnessMap.channel),roughnessMapUv:E&&v(M.roughnessMap.channel),anisotropyMapUv:ae&&v(M.anisotropyMap.channel),clearcoatMapUv:fe&&v(M.clearcoatMap.channel),clearcoatNormalMapUv:et&&v(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ee&&v(M.clearcoatRoughnessMap.channel),iridescenceMapUv:pe&&v(M.iridescenceMap.channel),iridescenceThicknessMapUv:Le&&v(M.iridescenceThicknessMap.channel),sheenColorMapUv:De&&v(M.sheenColorMap.channel),sheenRoughnessMapUv:me&&v(M.sheenRoughnessMap.channel),specularMapUv:je&&v(M.specularMap.channel),specularColorMapUv:Ge&&v(M.specularColorMap.channel),specularIntensityMapUv:ft&&v(M.specularIntensityMap.channel),transmissionMapUv:P&&v(M.transmissionMap.channel),thicknessMapUv:re&&v(M.thicknessMap.channel),alphaMapUv:J&&v(M.alphaMap.channel),vertexTangents:!!W.attributes.tangent&&(Ve||x),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!W.attributes.uv&&(dt||J),fog:!!F,useFog:M.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Ae,skinning:D.isSkinnedMesh===!0,morphTargets:W.morphAttributes.position!==void 0,morphNormals:W.morphAttributes.normal!==void 0,morphColors:W.morphAttributes.color!==void 0,morphTargetsCount:Me,morphTextureStride:ke,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:wt,decodeVideoTexture:dt&&M.map.isVideoTexture===!0&&tt.getTransfer(M.map.colorSpace)===ct,decodeVideoTextureEmissive:gt&&M.emissiveMap.isVideoTexture===!0&&tt.getTransfer(M.emissiveMap.colorSpace)===ct,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===zn,flipSided:M.side===Ft,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Oe&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Oe&&M.extensions.multiDraw===!0||Ne)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return kt.vertexUv1s=c.has(1),kt.vertexUv2s=c.has(2),kt.vertexUv3s=c.has(3),c.clear(),kt}function d(M){let b=[];if(M.shaderID?b.push(M.shaderID):(b.push(M.customVertexShaderID),b.push(M.customFragmentShaderID)),M.defines!==void 0)for(let R in M.defines)b.push(R),b.push(M.defines[R]);return M.isRawShaderMaterial===!1&&(w(b,M),S(b,M),b.push(i.outputColorSpace)),b.push(M.customProgramCacheKey),b.join()}function w(M,b){M.push(b.precision),M.push(b.outputColorSpace),M.push(b.envMapMode),M.push(b.envMapCubeUVHeight),M.push(b.mapUv),M.push(b.alphaMapUv),M.push(b.lightMapUv),M.push(b.aoMapUv),M.push(b.bumpMapUv),M.push(b.normalMapUv),M.push(b.displacementMapUv),M.push(b.emissiveMapUv),M.push(b.metalnessMapUv),M.push(b.roughnessMapUv),M.push(b.anisotropyMapUv),M.push(b.clearcoatMapUv),M.push(b.clearcoatNormalMapUv),M.push(b.clearcoatRoughnessMapUv),M.push(b.iridescenceMapUv),M.push(b.iridescenceThicknessMapUv),M.push(b.sheenColorMapUv),M.push(b.sheenRoughnessMapUv),M.push(b.specularMapUv),M.push(b.specularColorMapUv),M.push(b.specularIntensityMapUv),M.push(b.transmissionMapUv),M.push(b.thicknessMapUv),M.push(b.combine),M.push(b.fogExp2),M.push(b.sizeAttenuation),M.push(b.morphTargetsCount),M.push(b.morphAttributeCount),M.push(b.numDirLights),M.push(b.numPointLights),M.push(b.numSpotLights),M.push(b.numSpotLightMaps),M.push(b.numHemiLights),M.push(b.numRectAreaLights),M.push(b.numDirLightShadows),M.push(b.numPointLightShadows),M.push(b.numSpotLightShadows),M.push(b.numSpotLightShadowsWithMaps),M.push(b.numLightProbes),M.push(b.shadowMapType),M.push(b.toneMapping),M.push(b.numClippingPlanes),M.push(b.numClipIntersection),M.push(b.depthPacking)}function S(M,b){o.disableAll(),b.supportsVertexTextures&&o.enable(0),b.instancing&&o.enable(1),b.instancingColor&&o.enable(2),b.instancingMorph&&o.enable(3),b.matcap&&o.enable(4),b.envMap&&o.enable(5),b.normalMapObjectSpace&&o.enable(6),b.normalMapTangentSpace&&o.enable(7),b.clearcoat&&o.enable(8),b.iridescence&&o.enable(9),b.alphaTest&&o.enable(10),b.vertexColors&&o.enable(11),b.vertexAlphas&&o.enable(12),b.vertexUv1s&&o.enable(13),b.vertexUv2s&&o.enable(14),b.vertexUv3s&&o.enable(15),b.vertexTangents&&o.enable(16),b.anisotropy&&o.enable(17),b.alphaHash&&o.enable(18),b.batching&&o.enable(19),b.dispersion&&o.enable(20),b.batchingColor&&o.enable(21),M.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reverseDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),M.push(o.mask)}function y(M){let b=g[M.type],R;if(b){let L=yn[b];R=Gd.clone(L.uniforms)}else R=M.uniforms;return R}function O(M,b){let R;for(let L=0,D=h.length;L<D;L++){let F=h[L];if(F.cacheKey===b){R=F,++R.usedTimes;break}}return R===void 0&&(R=new Kg(i,b,M,r),h.push(R)),R}function T(M){if(--M.usedTimes===0){let b=h.indexOf(M);h[b]=h[h.length-1],h.pop(),M.destroy()}}function A(M){l.remove(M)}function k(){l.dispose()}return{getParameters:p,getProgramCacheKey:d,getUniforms:y,acquireProgram:O,releaseProgram:T,releaseShaderCache:A,programs:h,dispose:k}}function t0(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function n0(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function vh(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function xh(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(u,f,m,g,v,p){let d=i[e];return d===void 0?(d={id:u.id,object:u,geometry:f,material:m,groupOrder:g,renderOrder:u.renderOrder,z:v,group:p},i[e]=d):(d.id=u.id,d.object=u,d.geometry=f,d.material=m,d.groupOrder=g,d.renderOrder=u.renderOrder,d.z=v,d.group=p),e++,d}function o(u,f,m,g,v,p){let d=a(u,f,m,g,v,p);m.transmission>0?n.push(d):m.transparent===!0?s.push(d):t.push(d)}function l(u,f,m,g,v,p){let d=a(u,f,m,g,v,p);m.transmission>0?n.unshift(d):m.transparent===!0?s.unshift(d):t.unshift(d)}function c(u,f){t.length>1&&t.sort(u||n0),n.length>1&&n.sort(f||vh),s.length>1&&s.sort(f||vh)}function h(){for(let u=e,f=i.length;u<f;u++){let m=i[u];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function i0(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new xh,i.set(n,[a])):s>=r.length?(a=new xh,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function s0(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new C,color:new He};break;case"SpotLight":t={position:new C,direction:new C,color:new He,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new C,color:new He,distance:0,decay:0};break;case"HemisphereLight":t={direction:new C,skyColor:new He,groundColor:new He};break;case"RectAreaLight":t={color:new He,position:new C,halfWidth:new C,halfHeight:new C};break}return i[e.id]=t,t}}}function r0(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ze};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ze};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ze,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var a0=0;function o0(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function l0(i){let e=new s0,t=r0(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new C);let s=new C,r=new bt,a=new bt;function o(c){let h=0,u=0,f=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let m=0,g=0,v=0,p=0,d=0,w=0,S=0,y=0,O=0,T=0,A=0;c.sort(o0);for(let M=0,b=c.length;M<b;M++){let R=c[M],L=R.color,D=R.intensity,F=R.distance,W=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)h+=L.r*D,u+=L.g*D,f+=L.b*D;else if(R.isLightProbe){for(let H=0;H<9;H++)n.probe[H].addScaledVector(R.sh.coefficients[H],D);A++}else if(R.isDirectionalLight){let H=e.get(R);if(H.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let j=R.shadow,V=t.get(R);V.shadowIntensity=j.intensity,V.shadowBias=j.bias,V.shadowNormalBias=j.normalBias,V.shadowRadius=j.radius,V.shadowMapSize=j.mapSize,n.directionalShadow[m]=V,n.directionalShadowMap[m]=W,n.directionalShadowMatrix[m]=R.shadow.matrix,w++}n.directional[m]=H,m++}else if(R.isSpotLight){let H=e.get(R);H.position.setFromMatrixPosition(R.matrixWorld),H.color.copy(L).multiplyScalar(D),H.distance=F,H.coneCos=Math.cos(R.angle),H.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),H.decay=R.decay,n.spot[v]=H;let j=R.shadow;if(R.map&&(n.spotLightMap[O]=R.map,O++,j.updateMatrices(R),R.castShadow&&T++),n.spotLightMatrix[v]=j.matrix,R.castShadow){let V=t.get(R);V.shadowIntensity=j.intensity,V.shadowBias=j.bias,V.shadowNormalBias=j.normalBias,V.shadowRadius=j.radius,V.shadowMapSize=j.mapSize,n.spotShadow[v]=V,n.spotShadowMap[v]=W,y++}v++}else if(R.isRectAreaLight){let H=e.get(R);H.color.copy(L).multiplyScalar(D),H.halfWidth.set(R.width*.5,0,0),H.halfHeight.set(0,R.height*.5,0),n.rectArea[p]=H,p++}else if(R.isPointLight){let H=e.get(R);if(H.color.copy(R.color).multiplyScalar(R.intensity),H.distance=R.distance,H.decay=R.decay,R.castShadow){let j=R.shadow,V=t.get(R);V.shadowIntensity=j.intensity,V.shadowBias=j.bias,V.shadowNormalBias=j.normalBias,V.shadowRadius=j.radius,V.shadowMapSize=j.mapSize,V.shadowCameraNear=j.camera.near,V.shadowCameraFar=j.camera.far,n.pointShadow[g]=V,n.pointShadowMap[g]=W,n.pointShadowMatrix[g]=R.shadow.matrix,S++}n.point[g]=H,g++}else if(R.isHemisphereLight){let H=e.get(R);H.skyColor.copy(R.color).multiplyScalar(D),H.groundColor.copy(R.groundColor).multiplyScalar(D),n.hemi[d]=H,d++}}p>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=se.LTC_FLOAT_1,n.rectAreaLTC2=se.LTC_FLOAT_2):(n.rectAreaLTC1=se.LTC_HALF_1,n.rectAreaLTC2=se.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let k=n.hash;(k.directionalLength!==m||k.pointLength!==g||k.spotLength!==v||k.rectAreaLength!==p||k.hemiLength!==d||k.numDirectionalShadows!==w||k.numPointShadows!==S||k.numSpotShadows!==y||k.numSpotMaps!==O||k.numLightProbes!==A)&&(n.directional.length=m,n.spot.length=v,n.rectArea.length=p,n.point.length=g,n.hemi.length=d,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.pointShadow.length=S,n.pointShadowMap.length=S,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=w,n.pointShadowMatrix.length=S,n.spotLightMatrix.length=y+O-T,n.spotLightMap.length=O,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=A,k.directionalLength=m,k.pointLength=g,k.spotLength=v,k.rectAreaLength=p,k.hemiLength=d,k.numDirectionalShadows=w,k.numPointShadows=S,k.numSpotShadows=y,k.numSpotMaps=O,k.numLightProbes=A,n.version=a0++)}function l(c,h){let u=0,f=0,m=0,g=0,v=0,p=h.matrixWorldInverse;for(let d=0,w=c.length;d<w;d++){let S=c[d];if(S.isDirectionalLight){let y=n.directional[u];y.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(p),u++}else if(S.isSpotLight){let y=n.spot[m];y.position.setFromMatrixPosition(S.matrixWorld),y.position.applyMatrix4(p),y.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(p),m++}else if(S.isRectAreaLight){let y=n.rectArea[g];y.position.setFromMatrixPosition(S.matrixWorld),y.position.applyMatrix4(p),a.identity(),r.copy(S.matrixWorld),r.premultiply(p),a.extractRotation(r),y.halfWidth.set(S.width*.5,0,0),y.halfHeight.set(0,S.height*.5,0),y.halfWidth.applyMatrix4(a),y.halfHeight.applyMatrix4(a),g++}else if(S.isPointLight){let y=n.point[f];y.position.setFromMatrixPosition(S.matrixWorld),y.position.applyMatrix4(p),f++}else if(S.isHemisphereLight){let y=n.hemi[v];y.direction.setFromMatrixPosition(S.matrixWorld),y.direction.transformDirection(p),v++}}}return{setup:o,setupView:l,state:n}}function yh(i){let e=new l0(i),t=[],n=[];function s(h){c.camera=h,t.length=0,n.length=0}function r(h){t.push(h)}function a(h){n.push(h)}function o(){e.setup(t)}function l(h){e.setupView(t,h)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function c0(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new yh(i),e.set(s,[o])):r>=a.length?(o=new yh(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var ll=class extends li{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=ed,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},cl=class extends li{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},h0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,u0=`uniform sampler2D shadow_pass;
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
}`;function d0(i,e,t){let n=new Zs,s=new Ze,r=new Ze,a=new ht,o=new ll({depthPacking:td}),l=new cl,c={},h=t.maxTextureSize,u={[ri]:Ft,[Ft]:ri,[zn]:zn},f=new Mn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ze},radius:{value:4}},vertexShader:h0,fragmentShader:u0}),m=f.clone();m.defines.HORIZONTAL_PASS=1;let g=new qt;g.setAttribute("position",new an(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new ue(g,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Rh;let d=this.type;this.render=function(T,A,k){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||T.length===0)return;let M=i.getRenderTarget(),b=i.getActiveCubeFace(),R=i.getActiveMipmapLevel(),L=i.state;L.setBlending(ii),L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let D=d!==In&&this.type===In,F=d===In&&this.type!==In;for(let W=0,H=T.length;W<H;W++){let j=T[W],V=j.shadow;if(V===void 0){console.warn("THREE.WebGLShadowMap:",j,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);let ne=V.getFrameExtents();if(s.multiply(ne),r.copy(V.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ne.x),s.x=r.x*ne.x,V.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ne.y),s.y=r.y*ne.y,V.mapSize.y=r.y)),V.map===null||D===!0||F===!0){let Me=this.type!==In?{minFilter:mn,magFilter:mn}:{};V.map!==null&&V.map.dispose(),V.map=new Fn(s.x,s.y,Me),V.map.texture.name=j.name+".shadowMap",V.camera.updateProjectionMatrix()}i.setRenderTarget(V.map),i.clear();let oe=V.getViewportCount();for(let Me=0;Me<oe;Me++){let ke=V.getViewport(Me);a.set(r.x*ke.x,r.y*ke.y,r.x*ke.z,r.y*ke.w),L.viewport(a),V.updateMatrices(j,Me),n=V.getFrustum(),y(A,k,V.camera,j,this.type)}V.isPointLightShadow!==!0&&this.type===In&&w(V,k),V.needsUpdate=!1}d=this.type,p.needsUpdate=!1,i.setRenderTarget(M,b,R)};function w(T,A){let k=e.update(v);f.defines.VSM_SAMPLES!==T.blurSamples&&(f.defines.VSM_SAMPLES=T.blurSamples,m.defines.VSM_SAMPLES=T.blurSamples,f.needsUpdate=!0,m.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new Fn(s.x,s.y)),f.uniforms.shadow_pass.value=T.map.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(A,null,k,f,v,null),m.uniforms.shadow_pass.value=T.mapPass.texture,m.uniforms.resolution.value=T.mapSize,m.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(A,null,k,m,v,null)}function S(T,A,k,M){let b=null,R=k.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(R!==void 0)b=R;else if(b=k.isPointLight===!0?l:o,i.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){let L=b.uuid,D=A.uuid,F=c[L];F===void 0&&(F={},c[L]=F);let W=F[D];W===void 0&&(W=b.clone(),F[D]=W,A.addEventListener("dispose",O)),b=W}if(b.visible=A.visible,b.wireframe=A.wireframe,M===In?b.side=A.shadowSide!==null?A.shadowSide:A.side:b.side=A.shadowSide!==null?A.shadowSide:u[A.side],b.alphaMap=A.alphaMap,b.alphaTest=A.alphaTest,b.map=A.map,b.clipShadows=A.clipShadows,b.clippingPlanes=A.clippingPlanes,b.clipIntersection=A.clipIntersection,b.displacementMap=A.displacementMap,b.displacementScale=A.displacementScale,b.displacementBias=A.displacementBias,b.wireframeLinewidth=A.wireframeLinewidth,b.linewidth=A.linewidth,k.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let L=i.properties.get(b);L.light=k}return b}function y(T,A,k,M,b){if(T.visible===!1)return;if(T.layers.test(A.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&b===In)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(k.matrixWorldInverse,T.matrixWorld);let D=e.update(T),F=T.material;if(Array.isArray(F)){let W=D.groups;for(let H=0,j=W.length;H<j;H++){let V=W[H],ne=F[V.materialIndex];if(ne&&ne.visible){let oe=S(T,ne,M,b);T.onBeforeShadow(i,T,A,k,D,oe,V),i.renderBufferDirect(k,null,D,oe,T,V),T.onAfterShadow(i,T,A,k,D,oe,V)}}}else if(F.visible){let W=S(T,F,M,b);T.onBeforeShadow(i,T,A,k,D,W,null),i.renderBufferDirect(k,null,D,W,T,null),T.onAfterShadow(i,T,A,k,D,W,null)}}let L=T.children;for(let D=0,F=L.length;D<F;D++)y(L[D],A,k,M,b)}function O(T){T.target.removeEventListener("dispose",O);for(let k in c){let M=c[k],b=T.target.uuid;b in M&&(M[b].dispose(),delete M[b])}}}var f0={[po]:mo,[go]:yo,[vo]:_o,[os]:xo,[mo]:po,[yo]:go,[_o]:vo,[xo]:os};function p0(i,e){function t(){let P=!1,re=new ht,q=null,J=new ht(0,0,0,0);return{setMask:function(he){q!==he&&!P&&(i.colorMask(he,he,he,he),q=he)},setLocked:function(he){P=he},setClear:function(he,le,Oe,wt,kt){kt===!0&&(he*=wt,le*=wt,Oe*=wt),re.set(he,le,Oe,wt),J.equals(re)===!1&&(i.clearColor(he,le,Oe,wt),J.copy(re))},reset:function(){P=!1,q=null,J.set(-1,0,0,0)}}}function n(){let P=!1,re=!1,q=null,J=null,he=null;return{setReversed:function(le){if(re!==le){let Oe=e.get("EXT_clip_control");re?Oe.clipControlEXT(Oe.LOWER_LEFT_EXT,Oe.ZERO_TO_ONE_EXT):Oe.clipControlEXT(Oe.LOWER_LEFT_EXT,Oe.NEGATIVE_ONE_TO_ONE_EXT);let wt=he;he=null,this.setClear(wt)}re=le},getReversed:function(){return re},setTest:function(le){le?ie(i.DEPTH_TEST):Ae(i.DEPTH_TEST)},setMask:function(le){q!==le&&!P&&(i.depthMask(le),q=le)},setFunc:function(le){if(re&&(le=f0[le]),J!==le){switch(le){case po:i.depthFunc(i.NEVER);break;case mo:i.depthFunc(i.ALWAYS);break;case go:i.depthFunc(i.LESS);break;case os:i.depthFunc(i.LEQUAL);break;case vo:i.depthFunc(i.EQUAL);break;case xo:i.depthFunc(i.GEQUAL);break;case yo:i.depthFunc(i.GREATER);break;case _o:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}J=le}},setLocked:function(le){P=le},setClear:function(le){he!==le&&(re&&(le=1-le),i.clearDepth(le),he=le)},reset:function(){P=!1,q=null,J=null,he=null,re=!1}}}function s(){let P=!1,re=null,q=null,J=null,he=null,le=null,Oe=null,wt=null,kt=null;return{setTest:function(lt){P||(lt?ie(i.STENCIL_TEST):Ae(i.STENCIL_TEST))},setMask:function(lt){re!==lt&&!P&&(i.stencilMask(lt),re=lt)},setFunc:function(lt,cn,En){(q!==lt||J!==cn||he!==En)&&(i.stencilFunc(lt,cn,En),q=lt,J=cn,he=En)},setOp:function(lt,cn,En){(le!==lt||Oe!==cn||wt!==En)&&(i.stencilOp(lt,cn,En),le=lt,Oe=cn,wt=En)},setLocked:function(lt){P=lt},setClear:function(lt){kt!==lt&&(i.clearStencil(lt),kt=lt)},reset:function(){P=!1,re=null,q=null,J=null,he=null,le=null,Oe=null,wt=null,kt=null}}}let r=new t,a=new n,o=new s,l=new WeakMap,c=new WeakMap,h={},u={},f=new WeakMap,m=[],g=null,v=!1,p=null,d=null,w=null,S=null,y=null,O=null,T=null,A=new He(0,0,0),k=0,M=!1,b=null,R=null,L=null,D=null,F=null,W=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,j=0,V=i.getParameter(i.VERSION);V.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(V)[1]),H=j>=1):V.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),H=j>=2);let ne=null,oe={},Me=i.getParameter(i.SCISSOR_BOX),ke=i.getParameter(i.VIEWPORT),rt=new ht().fromArray(Me),X=new ht().fromArray(ke);function Q(P,re,q,J){let he=new Uint8Array(4),le=i.createTexture();i.bindTexture(P,le),i.texParameteri(P,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(P,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Oe=0;Oe<q;Oe++)P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY?i.texImage3D(re,0,i.RGBA,1,1,J,0,i.RGBA,i.UNSIGNED_BYTE,he):i.texImage2D(re+Oe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,he);return le}let ve={};ve[i.TEXTURE_2D]=Q(i.TEXTURE_2D,i.TEXTURE_2D,1),ve[i.TEXTURE_CUBE_MAP]=Q(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ve[i.TEXTURE_2D_ARRAY]=Q(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ve[i.TEXTURE_3D]=Q(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ie(i.DEPTH_TEST),a.setFunc(os),qe(!1),Ve(_c),ie(i.CULL_FACE),I(ii);function ie(P){h[P]!==!0&&(i.enable(P),h[P]=!0)}function Ae(P){h[P]!==!1&&(i.disable(P),h[P]=!1)}function Pe(P,re){return u[P]!==re?(i.bindFramebuffer(P,re),u[P]=re,P===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=re),P===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=re),!0):!1}function Ne(P,re){let q=m,J=!1;if(P){q=f.get(re),q===void 0&&(q=[],f.set(re,q));let he=P.textures;if(q.length!==he.length||q[0]!==i.COLOR_ATTACHMENT0){for(let le=0,Oe=he.length;le<Oe;le++)q[le]=i.COLOR_ATTACHMENT0+le;q.length=he.length,J=!0}}else q[0]!==i.BACK&&(q[0]=i.BACK,J=!0);J&&i.drawBuffers(q)}function dt(P){return g!==P?(i.useProgram(P),g=P,!0):!1}let Ye={[Ei]:i.FUNC_ADD,[Cu]:i.FUNC_SUBTRACT,[Ru]:i.FUNC_REVERSE_SUBTRACT};Ye[Lu]=i.MIN,Ye[Pu]=i.MAX;let xe={[Iu]:i.ZERO,[Du]:i.ONE,[zu]:i.SRC_COLOR,[uo]:i.SRC_ALPHA,[Bu]:i.SRC_ALPHA_SATURATE,[Ou]:i.DST_COLOR,[ku]:i.DST_ALPHA,[Uu]:i.ONE_MINUS_SRC_COLOR,[fo]:i.ONE_MINUS_SRC_ALPHA,[Fu]:i.ONE_MINUS_DST_COLOR,[Nu]:i.ONE_MINUS_DST_ALPHA,[Hu]:i.CONSTANT_COLOR,[Vu]:i.ONE_MINUS_CONSTANT_COLOR,[Gu]:i.CONSTANT_ALPHA,[$u]:i.ONE_MINUS_CONSTANT_ALPHA};function I(P,re,q,J,he,le,Oe,wt,kt,lt){if(P===ii){v===!0&&(Ae(i.BLEND),v=!1);return}if(v===!1&&(ie(i.BLEND),v=!0),P!==Au){if(P!==p||lt!==M){if((d!==Ei||y!==Ei)&&(i.blendEquation(i.FUNC_ADD),d=Ei,y=Ei),lt)switch(P){case is:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case bc:i.blendFunc(i.ONE,i.ONE);break;case Mc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Sc:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",P);break}else switch(P){case is:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case bc:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Mc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Sc:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",P);break}w=null,S=null,O=null,T=null,A.set(0,0,0),k=0,p=P,M=lt}return}he=he||re,le=le||q,Oe=Oe||J,(re!==d||he!==y)&&(i.blendEquationSeparate(Ye[re],Ye[he]),d=re,y=he),(q!==w||J!==S||le!==O||Oe!==T)&&(i.blendFuncSeparate(xe[q],xe[J],xe[le],xe[Oe]),w=q,S=J,O=le,T=Oe),(wt.equals(A)===!1||kt!==k)&&(i.blendColor(wt.r,wt.g,wt.b,kt),A.copy(wt),k=kt),p=P,M=!1}function Yt(P,re){P.side===zn?Ae(i.CULL_FACE):ie(i.CULL_FACE);let q=P.side===Ft;re&&(q=!q),qe(q),P.blending===is&&P.transparent===!1?I(ii):I(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),a.setFunc(P.depthFunc),a.setTest(P.depthTest),a.setMask(P.depthWrite),r.setMask(P.colorWrite);let J=P.stencilWrite;o.setTest(J),J&&(o.setMask(P.stencilWriteMask),o.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),o.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),gt(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?ie(i.SAMPLE_ALPHA_TO_COVERAGE):Ae(i.SAMPLE_ALPHA_TO_COVERAGE)}function qe(P){b!==P&&(P?i.frontFace(i.CW):i.frontFace(i.CCW),b=P)}function Ve(P){P!==Eu?(ie(i.CULL_FACE),P!==R&&(P===_c?i.cullFace(i.BACK):P===Tu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ae(i.CULL_FACE),R=P}function Re(P){P!==L&&(H&&i.lineWidth(P),L=P)}function gt(P,re,q){P?(ie(i.POLYGON_OFFSET_FILL),(D!==re||F!==q)&&(i.polygonOffset(re,q),D=re,F=q)):Ae(i.POLYGON_OFFSET_FILL)}function Ce(P){P?ie(i.SCISSOR_TEST):Ae(i.SCISSOR_TEST)}function E(P){P===void 0&&(P=i.TEXTURE0+W-1),ne!==P&&(i.activeTexture(P),ne=P)}function x(P,re,q){q===void 0&&(ne===null?q=i.TEXTURE0+W-1:q=ne);let J=oe[q];J===void 0&&(J={type:void 0,texture:void 0},oe[q]=J),(J.type!==P||J.texture!==re)&&(ne!==q&&(i.activeTexture(q),ne=q),i.bindTexture(P,re||ve[P]),J.type=P,J.texture=re)}function B(){let P=oe[ne];P!==void 0&&P.type!==void 0&&(i.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function Z(){try{i.compressedTexImage2D.apply(i,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function K(){try{i.compressedTexImage3D.apply(i,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function Y(){try{i.texSubImage2D.apply(i,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function Se(){try{i.texSubImage3D.apply(i,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function ae(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function fe(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function et(){try{i.texStorage2D.apply(i,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function ee(){try{i.texStorage3D.apply(i,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function pe(){try{i.texImage2D.apply(i,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function Le(){try{i.texImage3D.apply(i,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function De(P){rt.equals(P)===!1&&(i.scissor(P.x,P.y,P.z,P.w),rt.copy(P))}function me(P){X.equals(P)===!1&&(i.viewport(P.x,P.y,P.z,P.w),X.copy(P))}function je(P,re){let q=c.get(re);q===void 0&&(q=new WeakMap,c.set(re,q));let J=q.get(P);J===void 0&&(J=i.getUniformBlockIndex(re,P.name),q.set(P,J))}function Ge(P,re){let J=c.get(re).get(P);l.get(re)!==J&&(i.uniformBlockBinding(re,J,P.__bindingPointIndex),l.set(re,J))}function ft(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},ne=null,oe={},u={},f=new WeakMap,m=[],g=null,v=!1,p=null,d=null,w=null,S=null,y=null,O=null,T=null,A=new He(0,0,0),k=0,M=!1,b=null,R=null,L=null,D=null,F=null,rt.set(0,0,i.canvas.width,i.canvas.height),X.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ie,disable:Ae,bindFramebuffer:Pe,drawBuffers:Ne,useProgram:dt,setBlending:I,setMaterial:Yt,setFlipSided:qe,setCullFace:Ve,setLineWidth:Re,setPolygonOffset:gt,setScissorTest:Ce,activeTexture:E,bindTexture:x,unbindTexture:B,compressedTexImage2D:Z,compressedTexImage3D:K,texImage2D:pe,texImage3D:Le,updateUBOMapping:je,uniformBlockBinding:Ge,texStorage2D:et,texStorage3D:ee,texSubImage2D:Y,texSubImage3D:Se,compressedTexSubImage2D:ae,compressedTexSubImage3D:fe,scissor:De,viewport:me,reset:ft}}function _h(i,e,t,n){let s=m0(n);switch(t){case Uh:return i*e;case Nh:return i*e;case Oh:return i*e*2;case Fh:return i*e/s.components*s.byteLength;case Il:return i*e/s.components*s.byteLength;case Bh:return i*e*2/s.components*s.byteLength;case Dl:return i*e*2/s.components*s.byteLength;case kh:return i*e*3/s.components*s.byteLength;case pn:return i*e*4/s.components*s.byteLength;case zl:return i*e*4/s.components*s.byteLength;case Ir:case Dr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case zr:case Ur:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Eo:case Ao:return Math.max(i,16)*Math.max(e,8)/4;case wo:case To:return Math.max(i,8)*Math.max(e,8)/2;case Co:case Ro:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Lo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Po:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Io:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Do:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case zo:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Uo:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case ko:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case No:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Oo:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Fo:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Bo:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Ho:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Vo:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Go:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case $o:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case kr:case Wo:case qo:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Hh:case Xo:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Yo:case Zo:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function m0(i){switch(i){case On:case Ih:return{byteLength:1,components:1};case Ws:case Dh:case Qs:return{byteLength:2,components:1};case Ll:case Pl:return{byteLength:2,components:4};case Li:case Rl:case Un:return{byteLength:4,components:1};case zh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function g0(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ze,h=new WeakMap,u,f=new WeakMap,m=!1;try{m=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(E,x){return m?new OffscreenCanvas(E,x):Fr("canvas")}function v(E,x,B){let Z=1,K=Ce(E);if((K.width>B||K.height>B)&&(Z=B/Math.max(K.width,K.height)),Z<1)if(typeof HTMLImageElement!="undefined"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&E instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&E instanceof ImageBitmap||typeof VideoFrame!="undefined"&&E instanceof VideoFrame){let Y=Math.floor(Z*K.width),Se=Math.floor(Z*K.height);u===void 0&&(u=g(Y,Se));let ae=x?g(Y,Se):u;return ae.width=Y,ae.height=Se,ae.getContext("2d").drawImage(E,0,0,Y,Se),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+K.width+"x"+K.height+") to ("+Y+"x"+Se+")."),ae}else return"data"in E&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+K.width+"x"+K.height+")."),E;return E}function p(E){return E.generateMipmaps}function d(E){i.generateMipmap(E)}function w(E){return E.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?i.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(E,x,B,Z,K=!1){if(E!==null){if(i[E]!==void 0)return i[E];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let Y=x;if(x===i.RED&&(B===i.FLOAT&&(Y=i.R32F),B===i.HALF_FLOAT&&(Y=i.R16F),B===i.UNSIGNED_BYTE&&(Y=i.R8)),x===i.RED_INTEGER&&(B===i.UNSIGNED_BYTE&&(Y=i.R8UI),B===i.UNSIGNED_SHORT&&(Y=i.R16UI),B===i.UNSIGNED_INT&&(Y=i.R32UI),B===i.BYTE&&(Y=i.R8I),B===i.SHORT&&(Y=i.R16I),B===i.INT&&(Y=i.R32I)),x===i.RG&&(B===i.FLOAT&&(Y=i.RG32F),B===i.HALF_FLOAT&&(Y=i.RG16F),B===i.UNSIGNED_BYTE&&(Y=i.RG8)),x===i.RG_INTEGER&&(B===i.UNSIGNED_BYTE&&(Y=i.RG8UI),B===i.UNSIGNED_SHORT&&(Y=i.RG16UI),B===i.UNSIGNED_INT&&(Y=i.RG32UI),B===i.BYTE&&(Y=i.RG8I),B===i.SHORT&&(Y=i.RG16I),B===i.INT&&(Y=i.RG32I)),x===i.RGB_INTEGER&&(B===i.UNSIGNED_BYTE&&(Y=i.RGB8UI),B===i.UNSIGNED_SHORT&&(Y=i.RGB16UI),B===i.UNSIGNED_INT&&(Y=i.RGB32UI),B===i.BYTE&&(Y=i.RGB8I),B===i.SHORT&&(Y=i.RGB16I),B===i.INT&&(Y=i.RGB32I)),x===i.RGBA_INTEGER&&(B===i.UNSIGNED_BYTE&&(Y=i.RGBA8UI),B===i.UNSIGNED_SHORT&&(Y=i.RGBA16UI),B===i.UNSIGNED_INT&&(Y=i.RGBA32UI),B===i.BYTE&&(Y=i.RGBA8I),B===i.SHORT&&(Y=i.RGBA16I),B===i.INT&&(Y=i.RGBA32I)),x===i.RGB&&B===i.UNSIGNED_INT_5_9_9_9_REV&&(Y=i.RGB9_E5),x===i.RGBA){let Se=K?ua:tt.getTransfer(Z);B===i.FLOAT&&(Y=i.RGBA32F),B===i.HALF_FLOAT&&(Y=i.RGBA16F),B===i.UNSIGNED_BYTE&&(Y=Se===ct?i.SRGB8_ALPHA8:i.RGBA8),B===i.UNSIGNED_SHORT_4_4_4_4&&(Y=i.RGBA4),B===i.UNSIGNED_SHORT_5_5_5_1&&(Y=i.RGB5_A1)}return(Y===i.R16F||Y===i.R32F||Y===i.RG16F||Y===i.RG32F||Y===i.RGBA16F||Y===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Y}function y(E,x){let B;return E?x===null||x===Li||x===hs?B=i.DEPTH24_STENCIL8:x===Un?B=i.DEPTH32F_STENCIL8:x===Ws&&(B=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===Li||x===hs?B=i.DEPTH_COMPONENT24:x===Un?B=i.DEPTH_COMPONENT32F:x===Ws&&(B=i.DEPTH_COMPONENT16),B}function O(E,x){return p(E)===!0||E.isFramebufferTexture&&E.minFilter!==mn&&E.minFilter!==_n?Math.log2(Math.max(x.width,x.height))+1:E.mipmaps!==void 0&&E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?x.mipmaps.length:1}function T(E){let x=E.target;x.removeEventListener("dispose",T),k(x),x.isVideoTexture&&h.delete(x)}function A(E){let x=E.target;x.removeEventListener("dispose",A),b(x)}function k(E){let x=n.get(E);if(x.__webglInit===void 0)return;let B=E.source,Z=f.get(B);if(Z){let K=Z[x.__cacheKey];K.usedTimes--,K.usedTimes===0&&M(E),Object.keys(Z).length===0&&f.delete(B)}n.remove(E)}function M(E){let x=n.get(E);i.deleteTexture(x.__webglTexture);let B=E.source,Z=f.get(B);delete Z[x.__cacheKey],a.memory.textures--}function b(E){let x=n.get(E);if(E.depthTexture&&(E.depthTexture.dispose(),n.remove(E.depthTexture)),E.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(x.__webglFramebuffer[Z]))for(let K=0;K<x.__webglFramebuffer[Z].length;K++)i.deleteFramebuffer(x.__webglFramebuffer[Z][K]);else i.deleteFramebuffer(x.__webglFramebuffer[Z]);x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer[Z])}else{if(Array.isArray(x.__webglFramebuffer))for(let Z=0;Z<x.__webglFramebuffer.length;Z++)i.deleteFramebuffer(x.__webglFramebuffer[Z]);else i.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&i.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let Z=0;Z<x.__webglColorRenderbuffer.length;Z++)x.__webglColorRenderbuffer[Z]&&i.deleteRenderbuffer(x.__webglColorRenderbuffer[Z]);x.__webglDepthRenderbuffer&&i.deleteRenderbuffer(x.__webglDepthRenderbuffer)}let B=E.textures;for(let Z=0,K=B.length;Z<K;Z++){let Y=n.get(B[Z]);Y.__webglTexture&&(i.deleteTexture(Y.__webglTexture),a.memory.textures--),n.remove(B[Z])}n.remove(E)}let R=0;function L(){R=0}function D(){let E=R;return E>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+E+" texture units while this GPU supports only "+s.maxTextures),R+=1,E}function F(E){let x=[];return x.push(E.wrapS),x.push(E.wrapT),x.push(E.wrapR||0),x.push(E.magFilter),x.push(E.minFilter),x.push(E.anisotropy),x.push(E.internalFormat),x.push(E.format),x.push(E.type),x.push(E.generateMipmaps),x.push(E.premultiplyAlpha),x.push(E.flipY),x.push(E.unpackAlignment),x.push(E.colorSpace),x.join()}function W(E,x){let B=n.get(E);if(E.isVideoTexture&&Re(E),E.isRenderTargetTexture===!1&&E.version>0&&B.__version!==E.version){let Z=E.image;if(Z===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Z.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{X(B,E,x);return}}t.bindTexture(i.TEXTURE_2D,B.__webglTexture,i.TEXTURE0+x)}function H(E,x){let B=n.get(E);if(E.version>0&&B.__version!==E.version){X(B,E,x);return}t.bindTexture(i.TEXTURE_2D_ARRAY,B.__webglTexture,i.TEXTURE0+x)}function j(E,x){let B=n.get(E);if(E.version>0&&B.__version!==E.version){X(B,E,x);return}t.bindTexture(i.TEXTURE_3D,B.__webglTexture,i.TEXTURE0+x)}function V(E,x){let B=n.get(E);if(E.version>0&&B.__version!==E.version){Q(B,E,x);return}t.bindTexture(i.TEXTURE_CUBE_MAP,B.__webglTexture,i.TEXTURE0+x)}let ne={[$s]:i.REPEAT,[Ci]:i.CLAMP_TO_EDGE,[So]:i.MIRRORED_REPEAT},oe={[mn]:i.NEAREST,[Qu]:i.NEAREST_MIPMAP_NEAREST,[lr]:i.NEAREST_MIPMAP_LINEAR,[_n]:i.LINEAR,[za]:i.LINEAR_MIPMAP_NEAREST,[Ri]:i.LINEAR_MIPMAP_LINEAR},Me={[id]:i.NEVER,[cd]:i.ALWAYS,[sd]:i.LESS,[Gh]:i.LEQUAL,[rd]:i.EQUAL,[ld]:i.GEQUAL,[ad]:i.GREATER,[od]:i.NOTEQUAL};function ke(E,x){if(x.type===Un&&e.has("OES_texture_float_linear")===!1&&(x.magFilter===_n||x.magFilter===za||x.magFilter===lr||x.magFilter===Ri||x.minFilter===_n||x.minFilter===za||x.minFilter===lr||x.minFilter===Ri)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(E,i.TEXTURE_WRAP_S,ne[x.wrapS]),i.texParameteri(E,i.TEXTURE_WRAP_T,ne[x.wrapT]),(E===i.TEXTURE_3D||E===i.TEXTURE_2D_ARRAY)&&i.texParameteri(E,i.TEXTURE_WRAP_R,ne[x.wrapR]),i.texParameteri(E,i.TEXTURE_MAG_FILTER,oe[x.magFilter]),i.texParameteri(E,i.TEXTURE_MIN_FILTER,oe[x.minFilter]),x.compareFunction&&(i.texParameteri(E,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(E,i.TEXTURE_COMPARE_FUNC,Me[x.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===mn||x.minFilter!==lr&&x.minFilter!==Ri||x.type===Un&&e.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||n.get(x).__currentAnisotropy){let B=e.get("EXT_texture_filter_anisotropic");i.texParameterf(E,B.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,s.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy}}}function rt(E,x){let B=!1;E.__webglInit===void 0&&(E.__webglInit=!0,x.addEventListener("dispose",T));let Z=x.source,K=f.get(Z);K===void 0&&(K={},f.set(Z,K));let Y=F(x);if(Y!==E.__cacheKey){K[Y]===void 0&&(K[Y]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,B=!0),K[Y].usedTimes++;let Se=K[E.__cacheKey];Se!==void 0&&(K[E.__cacheKey].usedTimes--,Se.usedTimes===0&&M(x)),E.__cacheKey=Y,E.__webglTexture=K[Y].texture}return B}function X(E,x,B){let Z=i.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(Z=i.TEXTURE_2D_ARRAY),x.isData3DTexture&&(Z=i.TEXTURE_3D);let K=rt(E,x),Y=x.source;t.bindTexture(Z,E.__webglTexture,i.TEXTURE0+B);let Se=n.get(Y);if(Y.version!==Se.__version||K===!0){t.activeTexture(i.TEXTURE0+B);let ae=tt.getPrimaries(tt.workingColorSpace),fe=x.colorSpace===ni?null:tt.getPrimaries(x.colorSpace),et=x.colorSpace===ni||ae===fe?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,et);let ee=v(x.image,!1,s.maxTextureSize);ee=gt(x,ee);let pe=r.convert(x.format,x.colorSpace),Le=r.convert(x.type),De=S(x.internalFormat,pe,Le,x.colorSpace,x.isVideoTexture);ke(Z,x);let me,je=x.mipmaps,Ge=x.isVideoTexture!==!0,ft=Se.__version===void 0||K===!0,P=Y.dataReady,re=O(x,ee);if(x.isDepthTexture)De=y(x.format===us,x.type),ft&&(Ge?t.texStorage2D(i.TEXTURE_2D,1,De,ee.width,ee.height):t.texImage2D(i.TEXTURE_2D,0,De,ee.width,ee.height,0,pe,Le,null));else if(x.isDataTexture)if(je.length>0){Ge&&ft&&t.texStorage2D(i.TEXTURE_2D,re,De,je[0].width,je[0].height);for(let q=0,J=je.length;q<J;q++)me=je[q],Ge?P&&t.texSubImage2D(i.TEXTURE_2D,q,0,0,me.width,me.height,pe,Le,me.data):t.texImage2D(i.TEXTURE_2D,q,De,me.width,me.height,0,pe,Le,me.data);x.generateMipmaps=!1}else Ge?(ft&&t.texStorage2D(i.TEXTURE_2D,re,De,ee.width,ee.height),P&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ee.width,ee.height,pe,Le,ee.data)):t.texImage2D(i.TEXTURE_2D,0,De,ee.width,ee.height,0,pe,Le,ee.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){Ge&&ft&&t.texStorage3D(i.TEXTURE_2D_ARRAY,re,De,je[0].width,je[0].height,ee.depth);for(let q=0,J=je.length;q<J;q++)if(me=je[q],x.format!==pn)if(pe!==null)if(Ge){if(P)if(x.layerUpdates.size>0){let he=_h(me.width,me.height,x.format,x.type);for(let le of x.layerUpdates){let Oe=me.data.subarray(le*he/me.data.BYTES_PER_ELEMENT,(le+1)*he/me.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,q,0,0,le,me.width,me.height,1,pe,Oe)}x.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,q,0,0,0,me.width,me.height,ee.depth,pe,me.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,q,De,me.width,me.height,ee.depth,0,me.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ge?P&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,q,0,0,0,me.width,me.height,ee.depth,pe,Le,me.data):t.texImage3D(i.TEXTURE_2D_ARRAY,q,De,me.width,me.height,ee.depth,0,pe,Le,me.data)}else{Ge&&ft&&t.texStorage2D(i.TEXTURE_2D,re,De,je[0].width,je[0].height);for(let q=0,J=je.length;q<J;q++)me=je[q],x.format!==pn?pe!==null?Ge?P&&t.compressedTexSubImage2D(i.TEXTURE_2D,q,0,0,me.width,me.height,pe,me.data):t.compressedTexImage2D(i.TEXTURE_2D,q,De,me.width,me.height,0,me.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ge?P&&t.texSubImage2D(i.TEXTURE_2D,q,0,0,me.width,me.height,pe,Le,me.data):t.texImage2D(i.TEXTURE_2D,q,De,me.width,me.height,0,pe,Le,me.data)}else if(x.isDataArrayTexture)if(Ge){if(ft&&t.texStorage3D(i.TEXTURE_2D_ARRAY,re,De,ee.width,ee.height,ee.depth),P)if(x.layerUpdates.size>0){let q=_h(ee.width,ee.height,x.format,x.type);for(let J of x.layerUpdates){let he=ee.data.subarray(J*q/ee.data.BYTES_PER_ELEMENT,(J+1)*q/ee.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,J,ee.width,ee.height,1,pe,Le,he)}x.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ee.width,ee.height,ee.depth,pe,Le,ee.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,De,ee.width,ee.height,ee.depth,0,pe,Le,ee.data);else if(x.isData3DTexture)Ge?(ft&&t.texStorage3D(i.TEXTURE_3D,re,De,ee.width,ee.height,ee.depth),P&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ee.width,ee.height,ee.depth,pe,Le,ee.data)):t.texImage3D(i.TEXTURE_3D,0,De,ee.width,ee.height,ee.depth,0,pe,Le,ee.data);else if(x.isFramebufferTexture){if(ft)if(Ge)t.texStorage2D(i.TEXTURE_2D,re,De,ee.width,ee.height);else{let q=ee.width,J=ee.height;for(let he=0;he<re;he++)t.texImage2D(i.TEXTURE_2D,he,De,q,J,0,pe,Le,null),q>>=1,J>>=1}}else if(je.length>0){if(Ge&&ft){let q=Ce(je[0]);t.texStorage2D(i.TEXTURE_2D,re,De,q.width,q.height)}for(let q=0,J=je.length;q<J;q++)me=je[q],Ge?P&&t.texSubImage2D(i.TEXTURE_2D,q,0,0,pe,Le,me):t.texImage2D(i.TEXTURE_2D,q,De,pe,Le,me);x.generateMipmaps=!1}else if(Ge){if(ft){let q=Ce(ee);t.texStorage2D(i.TEXTURE_2D,re,De,q.width,q.height)}P&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,pe,Le,ee)}else t.texImage2D(i.TEXTURE_2D,0,De,pe,Le,ee);p(x)&&d(Z),Se.__version=Y.version,x.onUpdate&&x.onUpdate(x)}E.__version=x.version}function Q(E,x,B){if(x.image.length!==6)return;let Z=rt(E,x),K=x.source;t.bindTexture(i.TEXTURE_CUBE_MAP,E.__webglTexture,i.TEXTURE0+B);let Y=n.get(K);if(K.version!==Y.__version||Z===!0){t.activeTexture(i.TEXTURE0+B);let Se=tt.getPrimaries(tt.workingColorSpace),ae=x.colorSpace===ni?null:tt.getPrimaries(x.colorSpace),fe=x.colorSpace===ni||Se===ae?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,fe);let et=x.isCompressedTexture||x.image[0].isCompressedTexture,ee=x.image[0]&&x.image[0].isDataTexture,pe=[];for(let J=0;J<6;J++)!et&&!ee?pe[J]=v(x.image[J],!0,s.maxCubemapSize):pe[J]=ee?x.image[J].image:x.image[J],pe[J]=gt(x,pe[J]);let Le=pe[0],De=r.convert(x.format,x.colorSpace),me=r.convert(x.type),je=S(x.internalFormat,De,me,x.colorSpace),Ge=x.isVideoTexture!==!0,ft=Y.__version===void 0||Z===!0,P=K.dataReady,re=O(x,Le);ke(i.TEXTURE_CUBE_MAP,x);let q;if(et){Ge&&ft&&t.texStorage2D(i.TEXTURE_CUBE_MAP,re,je,Le.width,Le.height);for(let J=0;J<6;J++){q=pe[J].mipmaps;for(let he=0;he<q.length;he++){let le=q[he];x.format!==pn?De!==null?Ge?P&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,he,0,0,le.width,le.height,De,le.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,he,je,le.width,le.height,0,le.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ge?P&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,he,0,0,le.width,le.height,De,me,le.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,he,je,le.width,le.height,0,De,me,le.data)}}}else{if(q=x.mipmaps,Ge&&ft){q.length>0&&re++;let J=Ce(pe[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,re,je,J.width,J.height)}for(let J=0;J<6;J++)if(ee){Ge?P&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,pe[J].width,pe[J].height,De,me,pe[J].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,je,pe[J].width,pe[J].height,0,De,me,pe[J].data);for(let he=0;he<q.length;he++){let Oe=q[he].image[J].image;Ge?P&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,he+1,0,0,Oe.width,Oe.height,De,me,Oe.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,he+1,je,Oe.width,Oe.height,0,De,me,Oe.data)}}else{Ge?P&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,De,me,pe[J]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,je,De,me,pe[J]);for(let he=0;he<q.length;he++){let le=q[he];Ge?P&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,he+1,0,0,De,me,le.image[J]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+J,he+1,je,De,me,le.image[J])}}}p(x)&&d(i.TEXTURE_CUBE_MAP),Y.__version=K.version,x.onUpdate&&x.onUpdate(x)}E.__version=x.version}function ve(E,x,B,Z,K,Y){let Se=r.convert(B.format,B.colorSpace),ae=r.convert(B.type),fe=S(B.internalFormat,Se,ae,B.colorSpace),et=n.get(x),ee=n.get(B);if(ee.__renderTarget=x,!et.__hasExternalTextures){let pe=Math.max(1,x.width>>Y),Le=Math.max(1,x.height>>Y);K===i.TEXTURE_3D||K===i.TEXTURE_2D_ARRAY?t.texImage3D(K,Y,fe,pe,Le,x.depth,0,Se,ae,null):t.texImage2D(K,Y,fe,pe,Le,0,Se,ae,null)}t.bindFramebuffer(i.FRAMEBUFFER,E),Ve(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Z,K,ee.__webglTexture,0,qe(x)):(K===i.TEXTURE_2D||K>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&K<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Z,K,ee.__webglTexture,Y),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ie(E,x,B){if(i.bindRenderbuffer(i.RENDERBUFFER,E),x.depthBuffer){let Z=x.depthTexture,K=Z&&Z.isDepthTexture?Z.type:null,Y=y(x.stencilBuffer,K),Se=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ae=qe(x);Ve(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ae,Y,x.width,x.height):B?i.renderbufferStorageMultisample(i.RENDERBUFFER,ae,Y,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,Y,x.width,x.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Se,i.RENDERBUFFER,E)}else{let Z=x.textures;for(let K=0;K<Z.length;K++){let Y=Z[K],Se=r.convert(Y.format,Y.colorSpace),ae=r.convert(Y.type),fe=S(Y.internalFormat,Se,ae,Y.colorSpace),et=qe(x);B&&Ve(x)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,et,fe,x.width,x.height):Ve(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,et,fe,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,fe,x.width,x.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ae(E,x){if(x&&x.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,E),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Z=n.get(x.depthTexture);Z.__renderTarget=x,(!Z.__webglTexture||x.depthTexture.image.width!==x.width||x.depthTexture.image.height!==x.height)&&(x.depthTexture.image.width=x.width,x.depthTexture.image.height=x.height,x.depthTexture.needsUpdate=!0),W(x.depthTexture,0);let K=Z.__webglTexture,Y=qe(x);if(x.depthTexture.format===ss)Ve(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,K,0,Y):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,K,0);else if(x.depthTexture.format===us)Ve(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,K,0,Y):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,K,0);else throw new Error("Unknown depthTexture format")}function Pe(E){let x=n.get(E),B=E.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==E.depthTexture){let Z=E.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),Z){let K=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,Z.removeEventListener("dispose",K)};Z.addEventListener("dispose",K),x.__depthDisposeCallback=K}x.__boundDepthTexture=Z}if(E.depthTexture&&!x.__autoAllocateDepthBuffer){if(B)throw new Error("target.depthTexture not supported in Cube render targets");Ae(x.__webglFramebuffer,E)}else if(B){x.__webglDepthbuffer=[];for(let Z=0;Z<6;Z++)if(t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[Z]),x.__webglDepthbuffer[Z]===void 0)x.__webglDepthbuffer[Z]=i.createRenderbuffer(),ie(x.__webglDepthbuffer[Z],E,!1);else{let K=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Y=x.__webglDepthbuffer[Z];i.bindRenderbuffer(i.RENDERBUFFER,Y),i.framebufferRenderbuffer(i.FRAMEBUFFER,K,i.RENDERBUFFER,Y)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=i.createRenderbuffer(),ie(x.__webglDepthbuffer,E,!1);else{let Z=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,K=x.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,K),i.framebufferRenderbuffer(i.FRAMEBUFFER,Z,i.RENDERBUFFER,K)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ne(E,x,B){let Z=n.get(E);x!==void 0&&ve(Z.__webglFramebuffer,E,E.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),B!==void 0&&Pe(E)}function dt(E){let x=E.texture,B=n.get(E),Z=n.get(x);E.addEventListener("dispose",A);let K=E.textures,Y=E.isWebGLCubeRenderTarget===!0,Se=K.length>1;if(Se||(Z.__webglTexture===void 0&&(Z.__webglTexture=i.createTexture()),Z.__version=x.version,a.memory.textures++),Y){B.__webglFramebuffer=[];for(let ae=0;ae<6;ae++)if(x.mipmaps&&x.mipmaps.length>0){B.__webglFramebuffer[ae]=[];for(let fe=0;fe<x.mipmaps.length;fe++)B.__webglFramebuffer[ae][fe]=i.createFramebuffer()}else B.__webglFramebuffer[ae]=i.createFramebuffer()}else{if(x.mipmaps&&x.mipmaps.length>0){B.__webglFramebuffer=[];for(let ae=0;ae<x.mipmaps.length;ae++)B.__webglFramebuffer[ae]=i.createFramebuffer()}else B.__webglFramebuffer=i.createFramebuffer();if(Se)for(let ae=0,fe=K.length;ae<fe;ae++){let et=n.get(K[ae]);et.__webglTexture===void 0&&(et.__webglTexture=i.createTexture(),a.memory.textures++)}if(E.samples>0&&Ve(E)===!1){B.__webglMultisampledFramebuffer=i.createFramebuffer(),B.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let ae=0;ae<K.length;ae++){let fe=K[ae];B.__webglColorRenderbuffer[ae]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,B.__webglColorRenderbuffer[ae]);let et=r.convert(fe.format,fe.colorSpace),ee=r.convert(fe.type),pe=S(fe.internalFormat,et,ee,fe.colorSpace,E.isXRRenderTarget===!0),Le=qe(E);i.renderbufferStorageMultisample(i.RENDERBUFFER,Le,pe,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ae,i.RENDERBUFFER,B.__webglColorRenderbuffer[ae])}i.bindRenderbuffer(i.RENDERBUFFER,null),E.depthBuffer&&(B.__webglDepthRenderbuffer=i.createRenderbuffer(),ie(B.__webglDepthRenderbuffer,E,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Y){t.bindTexture(i.TEXTURE_CUBE_MAP,Z.__webglTexture),ke(i.TEXTURE_CUBE_MAP,x);for(let ae=0;ae<6;ae++)if(x.mipmaps&&x.mipmaps.length>0)for(let fe=0;fe<x.mipmaps.length;fe++)ve(B.__webglFramebuffer[ae][fe],E,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,fe);else ve(B.__webglFramebuffer[ae],E,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0);p(x)&&d(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Se){for(let ae=0,fe=K.length;ae<fe;ae++){let et=K[ae],ee=n.get(et);t.bindTexture(i.TEXTURE_2D,ee.__webglTexture),ke(i.TEXTURE_2D,et),ve(B.__webglFramebuffer,E,et,i.COLOR_ATTACHMENT0+ae,i.TEXTURE_2D,0),p(et)&&d(i.TEXTURE_2D)}t.unbindTexture()}else{let ae=i.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(ae=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ae,Z.__webglTexture),ke(ae,x),x.mipmaps&&x.mipmaps.length>0)for(let fe=0;fe<x.mipmaps.length;fe++)ve(B.__webglFramebuffer[fe],E,x,i.COLOR_ATTACHMENT0,ae,fe);else ve(B.__webglFramebuffer,E,x,i.COLOR_ATTACHMENT0,ae,0);p(x)&&d(ae),t.unbindTexture()}E.depthBuffer&&Pe(E)}function Ye(E){let x=E.textures;for(let B=0,Z=x.length;B<Z;B++){let K=x[B];if(p(K)){let Y=w(E),Se=n.get(K).__webglTexture;t.bindTexture(Y,Se),d(Y),t.unbindTexture()}}}let xe=[],I=[];function Yt(E){if(E.samples>0){if(Ve(E)===!1){let x=E.textures,B=E.width,Z=E.height,K=i.COLOR_BUFFER_BIT,Y=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Se=n.get(E),ae=x.length>1;if(ae)for(let fe=0;fe<x.length;fe++)t.bindFramebuffer(i.FRAMEBUFFER,Se.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+fe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Se.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+fe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Se.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Se.__webglFramebuffer);for(let fe=0;fe<x.length;fe++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(K|=i.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(K|=i.STENCIL_BUFFER_BIT)),ae){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Se.__webglColorRenderbuffer[fe]);let et=n.get(x[fe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,et,0)}i.blitFramebuffer(0,0,B,Z,0,0,B,Z,K,i.NEAREST),l===!0&&(xe.length=0,I.length=0,xe.push(i.COLOR_ATTACHMENT0+fe),E.depthBuffer&&E.resolveDepthBuffer===!1&&(xe.push(Y),I.push(Y),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,I)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,xe))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ae)for(let fe=0;fe<x.length;fe++){t.bindFramebuffer(i.FRAMEBUFFER,Se.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+fe,i.RENDERBUFFER,Se.__webglColorRenderbuffer[fe]);let et=n.get(x[fe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Se.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+fe,i.TEXTURE_2D,et,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Se.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.resolveDepthBuffer===!1&&l){let x=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[x])}}}function qe(E){return Math.min(s.maxSamples,E.samples)}function Ve(E){let x=n.get(E);return E.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function Re(E){let x=a.render.frame;h.get(E)!==x&&(h.set(E,x),E.update())}function gt(E,x){let B=E.colorSpace,Z=E.format,K=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||B!==xs&&B!==ni&&(tt.getTransfer(B)===ct?(Z!==pn||K!==On)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",B)),x}function Ce(E){return typeof HTMLImageElement!="undefined"&&E instanceof HTMLImageElement?(c.width=E.naturalWidth||E.width,c.height=E.naturalHeight||E.height):typeof VideoFrame!="undefined"&&E instanceof VideoFrame?(c.width=E.displayWidth,c.height=E.displayHeight):(c.width=E.width,c.height=E.height),c}this.allocateTextureUnit=D,this.resetTextureUnits=L,this.setTexture2D=W,this.setTexture2DArray=H,this.setTexture3D=j,this.setTextureCube=V,this.rebindTextures=Ne,this.setupRenderTarget=dt,this.updateRenderTargetMipmap=Ye,this.updateMultisampleRenderTarget=Yt,this.setupDepthRenderbuffer=Pe,this.setupFrameBufferTexture=ve,this.useMultisampledRTT=Ve}function v0(i,e){function t(n,s=ni){let r,a=tt.getTransfer(s);if(n===On)return i.UNSIGNED_BYTE;if(n===Ll)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Pl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===zh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Ih)return i.BYTE;if(n===Dh)return i.SHORT;if(n===Ws)return i.UNSIGNED_SHORT;if(n===Rl)return i.INT;if(n===Li)return i.UNSIGNED_INT;if(n===Un)return i.FLOAT;if(n===Qs)return i.HALF_FLOAT;if(n===Uh)return i.ALPHA;if(n===kh)return i.RGB;if(n===pn)return i.RGBA;if(n===Nh)return i.LUMINANCE;if(n===Oh)return i.LUMINANCE_ALPHA;if(n===ss)return i.DEPTH_COMPONENT;if(n===us)return i.DEPTH_STENCIL;if(n===Fh)return i.RED;if(n===Il)return i.RED_INTEGER;if(n===Bh)return i.RG;if(n===Dl)return i.RG_INTEGER;if(n===zl)return i.RGBA_INTEGER;if(n===Ir||n===Dr||n===zr||n===Ur)if(a===ct)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ir)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Dr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===zr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ur)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ir)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Dr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===zr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ur)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===wo||n===Eo||n===To||n===Ao)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===wo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Eo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===To)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ao)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Co||n===Ro||n===Lo)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Co||n===Ro)return a===ct?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Lo)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Po||n===Io||n===Do||n===zo||n===Uo||n===ko||n===No||n===Oo||n===Fo||n===Bo||n===Ho||n===Vo||n===Go||n===$o)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Po)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Io)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Do)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===zo)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Uo)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ko)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===No)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Oo)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Fo)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Bo)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ho)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Vo)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Go)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===$o)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===kr||n===Wo||n===qo)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===kr)return a===ct?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Wo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===qo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Hh||n===Xo||n===Yo||n===Zo)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===kr)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Xo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Yo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Zo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===hs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var hl=class extends zt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},Et=class extends Bt{constructor(){super(),this.isGroup=!0,this.type="Group"}},x0={type:"move"},Gs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Et,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Et,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new C,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new C),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Et,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new C,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new C),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let v of e.hand.values()){let p=t.getJointPose(v,n),d=this._getHandJoint(c,v);p!==null&&(d.matrix.fromArray(p.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=p.radius),d.visible=p!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),m=.02,g=.005;c.inputState.pinching&&f>m+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=m-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(x0)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Et;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},y0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,_0=`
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

}`,ul=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let s=new Qt,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Mn({vertexShader:y0,fragmentShader:_0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ue(new At(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},dl=class extends ai{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,f=null,m=null,g=null,v=new ul,p=t.getContextAttributes(),d=null,w=null,S=[],y=[],O=new Ze,T=null,A=new zt;A.viewport=new ht;let k=new zt;k.viewport=new ht;let M=[A,k],b=new hl,R=null,L=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let Q=S[X];return Q===void 0&&(Q=new Gs,S[X]=Q),Q.getTargetRaySpace()},this.getControllerGrip=function(X){let Q=S[X];return Q===void 0&&(Q=new Gs,S[X]=Q),Q.getGripSpace()},this.getHand=function(X){let Q=S[X];return Q===void 0&&(Q=new Gs,S[X]=Q),Q.getHandSpace()};function D(X){let Q=y.indexOf(X.inputSource);if(Q===-1)return;let ve=S[Q];ve!==void 0&&(ve.update(X.inputSource,X.frame,c||a),ve.dispatchEvent({type:X.type,data:X.inputSource}))}function F(){s.removeEventListener("select",D),s.removeEventListener("selectstart",D),s.removeEventListener("selectend",D),s.removeEventListener("squeeze",D),s.removeEventListener("squeezestart",D),s.removeEventListener("squeezeend",D),s.removeEventListener("end",F),s.removeEventListener("inputsourceschange",W);for(let X=0;X<S.length;X++){let Q=y[X];Q!==null&&(y[X]=null,S[X].disconnect(Q))}R=null,L=null,v.reset(),e.setRenderTarget(d),m=null,f=null,u=null,s=null,w=null,rt.stop(),n.isPresenting=!1,e.setPixelRatio(T),e.setSize(O.width,O.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){r=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){o=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(X){c=X},this.getBaseLayer=function(){return f!==null?f:m},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(X){if(s=X,s!==null){if(d=e.getRenderTarget(),s.addEventListener("select",D),s.addEventListener("selectstart",D),s.addEventListener("selectend",D),s.addEventListener("squeeze",D),s.addEventListener("squeezestart",D),s.addEventListener("squeezeend",D),s.addEventListener("end",F),s.addEventListener("inputsourceschange",W),p.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(O),s.renderState.layers===void 0){let Q={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,t,Q),s.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),w=new Fn(m.framebufferWidth,m.framebufferHeight,{format:pn,type:On,colorSpace:e.outputColorSpace,stencilBuffer:p.stencil})}else{let Q=null,ve=null,ie=null;p.depth&&(ie=p.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Q=p.stencil?us:ss,ve=p.stencil?hs:Li);let Ae={colorFormat:t.RGBA8,depthFormat:ie,scaleFactor:r};u=new XRWebGLBinding(s,t),f=u.createProjectionLayer(Ae),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),w=new Fn(f.textureWidth,f.textureHeight,{format:pn,type:On,depthTexture:new Xr(f.textureWidth,f.textureHeight,ve,void 0,void 0,void 0,void 0,void 0,void 0,Q),stencilBuffer:p.stencil,colorSpace:e.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),rt.setContext(s),rt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function W(X){for(let Q=0;Q<X.removed.length;Q++){let ve=X.removed[Q],ie=y.indexOf(ve);ie>=0&&(y[ie]=null,S[ie].disconnect(ve))}for(let Q=0;Q<X.added.length;Q++){let ve=X.added[Q],ie=y.indexOf(ve);if(ie===-1){for(let Pe=0;Pe<S.length;Pe++)if(Pe>=y.length){y.push(ve),ie=Pe;break}else if(y[Pe]===null){y[Pe]=ve,ie=Pe;break}if(ie===-1)break}let Ae=S[ie];Ae&&Ae.connect(ve)}}let H=new C,j=new C;function V(X,Q,ve){H.setFromMatrixPosition(Q.matrixWorld),j.setFromMatrixPosition(ve.matrixWorld);let ie=H.distanceTo(j),Ae=Q.projectionMatrix.elements,Pe=ve.projectionMatrix.elements,Ne=Ae[14]/(Ae[10]-1),dt=Ae[14]/(Ae[10]+1),Ye=(Ae[9]+1)/Ae[5],xe=(Ae[9]-1)/Ae[5],I=(Ae[8]-1)/Ae[0],Yt=(Pe[8]+1)/Pe[0],qe=Ne*I,Ve=Ne*Yt,Re=ie/(-I+Yt),gt=Re*-I;if(Q.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(gt),X.translateZ(Re),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert(),Ae[10]===-1)X.projectionMatrix.copy(Q.projectionMatrix),X.projectionMatrixInverse.copy(Q.projectionMatrixInverse);else{let Ce=Ne+Re,E=dt+Re,x=qe-gt,B=Ve+(ie-gt),Z=Ye*dt/E*Ce,K=xe*dt/E*Ce;X.projectionMatrix.makePerspective(x,B,Z,K,Ce,E),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}}function ne(X,Q){Q===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(Q.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(s===null)return;let Q=X.near,ve=X.far;v.texture!==null&&(v.depthNear>0&&(Q=v.depthNear),v.depthFar>0&&(ve=v.depthFar)),b.near=k.near=A.near=Q,b.far=k.far=A.far=ve,(R!==b.near||L!==b.far)&&(s.updateRenderState({depthNear:b.near,depthFar:b.far}),R=b.near,L=b.far),A.layers.mask=X.layers.mask|2,k.layers.mask=X.layers.mask|4,b.layers.mask=A.layers.mask|k.layers.mask;let ie=X.parent,Ae=b.cameras;ne(b,ie);for(let Pe=0;Pe<Ae.length;Pe++)ne(Ae[Pe],ie);Ae.length===2?V(b,A,k):b.projectionMatrix.copy(A.projectionMatrix),oe(X,b,ie)};function oe(X,Q,ve){ve===null?X.matrix.copy(Q.matrixWorld):(X.matrix.copy(ve.matrixWorld),X.matrix.invert(),X.matrix.multiply(Q.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(Q.projectionMatrix),X.projectionMatrixInverse.copy(Q.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=qs*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(f===null&&m===null))return l},this.setFoveation=function(X){l=X,f!==null&&(f.fixedFoveation=X),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=X)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(b)};let Me=null;function ke(X,Q){if(h=Q.getViewerPose(c||a),g=Q,h!==null){let ve=h.views;m!==null&&(e.setRenderTargetFramebuffer(w,m.framebuffer),e.setRenderTarget(w));let ie=!1;ve.length!==b.cameras.length&&(b.cameras.length=0,ie=!0);for(let Pe=0;Pe<ve.length;Pe++){let Ne=ve[Pe],dt=null;if(m!==null)dt=m.getViewport(Ne);else{let xe=u.getViewSubImage(f,Ne);dt=xe.viewport,Pe===0&&(e.setRenderTargetTextures(w,xe.colorTexture,f.ignoreDepthValues?void 0:xe.depthStencilTexture),e.setRenderTarget(w))}let Ye=M[Pe];Ye===void 0&&(Ye=new zt,Ye.layers.enable(Pe),Ye.viewport=new ht,M[Pe]=Ye),Ye.matrix.fromArray(Ne.transform.matrix),Ye.matrix.decompose(Ye.position,Ye.quaternion,Ye.scale),Ye.projectionMatrix.fromArray(Ne.projectionMatrix),Ye.projectionMatrixInverse.copy(Ye.projectionMatrix).invert(),Ye.viewport.set(dt.x,dt.y,dt.width,dt.height),Pe===0&&(b.matrix.copy(Ye.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),ie===!0&&b.cameras.push(Ye)}let Ae=s.enabledFeatures;if(Ae&&Ae.includes("depth-sensing")){let Pe=u.getDepthInformation(ve[0]);Pe&&Pe.isValid&&Pe.texture&&v.init(e,Pe,s.renderState)}}for(let ve=0;ve<S.length;ve++){let ie=y[ve],Ae=S[ve];ie!==null&&Ae!==void 0&&Ae.update(ie,Q,c||a)}Me&&Me(X,Q),Q.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Q}),g=null}let rt=new Yh;rt.setAnimationLoop(ke),this.setAnimationLoop=function(X){Me=X},this.dispose=function(){}}},Si=new bn,b0=new bt;function M0(i,e){function t(p,d){p.matrixAutoUpdate===!0&&p.updateMatrix(),d.value.copy(p.matrix)}function n(p,d){d.color.getRGB(p.fogColor.value,Xh(i)),d.isFog?(p.fogNear.value=d.near,p.fogFar.value=d.far):d.isFogExp2&&(p.fogDensity.value=d.density)}function s(p,d,w,S,y){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(p,d):d.isMeshToonMaterial?(r(p,d),u(p,d)):d.isMeshPhongMaterial?(r(p,d),h(p,d)):d.isMeshStandardMaterial?(r(p,d),f(p,d),d.isMeshPhysicalMaterial&&m(p,d,y)):d.isMeshMatcapMaterial?(r(p,d),g(p,d)):d.isMeshDepthMaterial?r(p,d):d.isMeshDistanceMaterial?(r(p,d),v(p,d)):d.isMeshNormalMaterial?r(p,d):d.isLineBasicMaterial?(a(p,d),d.isLineDashedMaterial&&o(p,d)):d.isPointsMaterial?l(p,d,w,S):d.isSpriteMaterial?c(p,d):d.isShadowMaterial?(p.color.value.copy(d.color),p.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(p,d){p.opacity.value=d.opacity,d.color&&p.diffuse.value.copy(d.color),d.emissive&&p.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(p.map.value=d.map,t(d.map,p.mapTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,t(d.alphaMap,p.alphaMapTransform)),d.bumpMap&&(p.bumpMap.value=d.bumpMap,t(d.bumpMap,p.bumpMapTransform),p.bumpScale.value=d.bumpScale,d.side===Ft&&(p.bumpScale.value*=-1)),d.normalMap&&(p.normalMap.value=d.normalMap,t(d.normalMap,p.normalMapTransform),p.normalScale.value.copy(d.normalScale),d.side===Ft&&p.normalScale.value.negate()),d.displacementMap&&(p.displacementMap.value=d.displacementMap,t(d.displacementMap,p.displacementMapTransform),p.displacementScale.value=d.displacementScale,p.displacementBias.value=d.displacementBias),d.emissiveMap&&(p.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,p.emissiveMapTransform)),d.specularMap&&(p.specularMap.value=d.specularMap,t(d.specularMap,p.specularMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest);let w=e.get(d),S=w.envMap,y=w.envMapRotation;S&&(p.envMap.value=S,Si.copy(y),Si.x*=-1,Si.y*=-1,Si.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(Si.y*=-1,Si.z*=-1),p.envMapRotation.value.setFromMatrix4(b0.makeRotationFromEuler(Si)),p.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=d.reflectivity,p.ior.value=d.ior,p.refractionRatio.value=d.refractionRatio),d.lightMap&&(p.lightMap.value=d.lightMap,p.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,p.lightMapTransform)),d.aoMap&&(p.aoMap.value=d.aoMap,p.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,p.aoMapTransform))}function a(p,d){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,d.map&&(p.map.value=d.map,t(d.map,p.mapTransform))}function o(p,d){p.dashSize.value=d.dashSize,p.totalSize.value=d.dashSize+d.gapSize,p.scale.value=d.scale}function l(p,d,w,S){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,p.size.value=d.size*w,p.scale.value=S*.5,d.map&&(p.map.value=d.map,t(d.map,p.uvTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,t(d.alphaMap,p.alphaMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest)}function c(p,d){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,p.rotation.value=d.rotation,d.map&&(p.map.value=d.map,t(d.map,p.mapTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,t(d.alphaMap,p.alphaMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest)}function h(p,d){p.specular.value.copy(d.specular),p.shininess.value=Math.max(d.shininess,1e-4)}function u(p,d){d.gradientMap&&(p.gradientMap.value=d.gradientMap)}function f(p,d){p.metalness.value=d.metalness,d.metalnessMap&&(p.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,p.metalnessMapTransform)),p.roughness.value=d.roughness,d.roughnessMap&&(p.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,p.roughnessMapTransform)),d.envMap&&(p.envMapIntensity.value=d.envMapIntensity)}function m(p,d,w){p.ior.value=d.ior,d.sheen>0&&(p.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),p.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(p.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,p.sheenColorMapTransform)),d.sheenRoughnessMap&&(p.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,p.sheenRoughnessMapTransform))),d.clearcoat>0&&(p.clearcoat.value=d.clearcoat,p.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(p.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,p.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(p.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Ft&&p.clearcoatNormalScale.value.negate())),d.dispersion>0&&(p.dispersion.value=d.dispersion),d.iridescence>0&&(p.iridescence.value=d.iridescence,p.iridescenceIOR.value=d.iridescenceIOR,p.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(p.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,p.iridescenceMapTransform)),d.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),d.transmission>0&&(p.transmission.value=d.transmission,p.transmissionSamplerMap.value=w.texture,p.transmissionSamplerSize.value.set(w.width,w.height),d.transmissionMap&&(p.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,p.transmissionMapTransform)),p.thickness.value=d.thickness,d.thicknessMap&&(p.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=d.attenuationDistance,p.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(p.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(p.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=d.specularIntensity,p.specularColor.value.copy(d.specularColor),d.specularColorMap&&(p.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,p.specularColorMapTransform)),d.specularIntensityMap&&(p.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,d){d.matcap&&(p.matcap.value=d.matcap)}function v(p,d){let w=e.get(d).light;p.referencePosition.value.setFromMatrixPosition(w.matrixWorld),p.nearDistance.value=w.shadow.camera.near,p.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function S0(i,e,t,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(w,S){let y=S.program;n.uniformBlockBinding(w,y)}function c(w,S){let y=s[w.id];y===void 0&&(g(w),y=h(w),s[w.id]=y,w.addEventListener("dispose",p));let O=S.program;n.updateUBOMapping(w,O);let T=e.render.frame;r[w.id]!==T&&(f(w),r[w.id]=T)}function h(w){let S=u();w.__bindingPointIndex=S;let y=i.createBuffer(),O=w.__size,T=w.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,O,T),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,S,y),y}function u(){for(let w=0;w<o;w++)if(a.indexOf(w)===-1)return a.push(w),w;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(w){let S=s[w.id],y=w.uniforms,O=w.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let T=0,A=y.length;T<A;T++){let k=Array.isArray(y[T])?y[T]:[y[T]];for(let M=0,b=k.length;M<b;M++){let R=k[M];if(m(R,T,M,O)===!0){let L=R.__offset,D=Array.isArray(R.value)?R.value:[R.value],F=0;for(let W=0;W<D.length;W++){let H=D[W],j=v(H);typeof H=="number"||typeof H=="boolean"?(R.__data[0]=H,i.bufferSubData(i.UNIFORM_BUFFER,L+F,R.__data)):H.isMatrix3?(R.__data[0]=H.elements[0],R.__data[1]=H.elements[1],R.__data[2]=H.elements[2],R.__data[3]=0,R.__data[4]=H.elements[3],R.__data[5]=H.elements[4],R.__data[6]=H.elements[5],R.__data[7]=0,R.__data[8]=H.elements[6],R.__data[9]=H.elements[7],R.__data[10]=H.elements[8],R.__data[11]=0):(H.toArray(R.__data,F),F+=j.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,L,R.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function m(w,S,y,O){let T=w.value,A=S+"_"+y;if(O[A]===void 0)return typeof T=="number"||typeof T=="boolean"?O[A]=T:O[A]=T.clone(),!0;{let k=O[A];if(typeof T=="number"||typeof T=="boolean"){if(k!==T)return O[A]=T,!0}else if(k.equals(T)===!1)return k.copy(T),!0}return!1}function g(w){let S=w.uniforms,y=0,O=16;for(let A=0,k=S.length;A<k;A++){let M=Array.isArray(S[A])?S[A]:[S[A]];for(let b=0,R=M.length;b<R;b++){let L=M[b],D=Array.isArray(L.value)?L.value:[L.value];for(let F=0,W=D.length;F<W;F++){let H=D[F],j=v(H),V=y%O,ne=V%j.boundary,oe=V+ne;y+=ne,oe!==0&&O-oe<j.storage&&(y+=O-oe),L.__data=new Float32Array(j.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=y,y+=j.storage}}}let T=y%O;return T>0&&(y+=O-T),w.__size=y,w.__cache={},this}function v(w){let S={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(S.boundary=4,S.storage=4):w.isVector2?(S.boundary=8,S.storage=8):w.isVector3||w.isColor?(S.boundary=16,S.storage=12):w.isVector4?(S.boundary=16,S.storage=16):w.isMatrix3?(S.boundary=48,S.storage=48):w.isMatrix4?(S.boundary=64,S.storage=64):w.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",w),S}function p(w){let S=w.target;S.removeEventListener("dispose",p);let y=a.indexOf(S.__bindingPointIndex);a.splice(y,1),i.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function d(){for(let w in s)i.deleteBuffer(s[w]);a=[],s={},r={}}return{bind:l,update:c,dispose:d}}var Yr=class{constructor(e={}){let{canvas:t=Td(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext!="undefined"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=a;let g=new Uint32Array(4),v=new Int32Array(4),p=null,d=null,w=[],S=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Dt,this.toneMapping=si,this.toneMappingExposure=1;let y=this,O=!1,T=0,A=0,k=null,M=-1,b=null,R=new ht,L=new ht,D=null,F=new He(0),W=0,H=t.width,j=t.height,V=1,ne=null,oe=null,Me=new ht(0,0,H,j),ke=new ht(0,0,H,j),rt=!1,X=new Zs,Q=!1,ve=!1,ie=new bt,Ae=new bt,Pe=new C,Ne=new ht,dt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ye=!1;function xe(){return k===null?V:1}let I=n;function Yt(_,z){return t.getContext(_,z)}try{let _={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Tl}`),t.addEventListener("webglcontextlost",J,!1),t.addEventListener("webglcontextrestored",he,!1),t.addEventListener("webglcontextcreationerror",le,!1),I===null){let z="webgl2";if(I=Yt(z,_),I===null)throw Yt(z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(_){throw console.error("THREE.WebGLRenderer: "+_.message),_}let qe,Ve,Re,gt,Ce,E,x,B,Z,K,Y,Se,ae,fe,et,ee,pe,Le,De,me,je,Ge,ft,P;function re(){qe=new Fm(I),qe.init(),Ge=new v0(I,qe),Ve=new Dm(I,qe,e,Ge),Re=new p0(I,qe),Ve.reverseDepthBuffer&&f&&Re.buffers.depth.setReversed(!0),gt=new Vm(I),Ce=new t0,E=new g0(I,qe,Re,Ce,Ve,Ge,gt),x=new Um(y),B=new Om(y),Z=new Yd(I),ft=new Pm(I,Z),K=new Bm(I,Z,gt,ft),Y=new $m(I,K,Z,gt),De=new Gm(I,Ve,E),ee=new zm(Ce),Se=new e0(y,x,B,qe,Ve,ft,ee),ae=new M0(y,Ce),fe=new i0,et=new c0(qe),Le=new Lm(y,x,B,Re,Y,m,l),pe=new d0(y,Y,Ve),P=new S0(I,gt,Ve,Re),me=new Im(I,qe,gt),je=new Hm(I,qe,gt),gt.programs=Se.programs,y.capabilities=Ve,y.extensions=qe,y.properties=Ce,y.renderLists=fe,y.shadowMap=pe,y.state=Re,y.info=gt}re();let q=new dl(y,I);this.xr=q,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let _=qe.get("WEBGL_lose_context");_&&_.loseContext()},this.forceContextRestore=function(){let _=qe.get("WEBGL_lose_context");_&&_.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(_){_!==void 0&&(V=_,this.setSize(H,j,!1))},this.getSize=function(_){return _.set(H,j)},this.setSize=function(_,z,G=!0){if(q.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}H=_,j=z,t.width=Math.floor(_*V),t.height=Math.floor(z*V),G===!0&&(t.style.width=_+"px",t.style.height=z+"px"),this.setViewport(0,0,_,z)},this.getDrawingBufferSize=function(_){return _.set(H*V,j*V).floor()},this.setDrawingBufferSize=function(_,z,G){H=_,j=z,V=G,t.width=Math.floor(_*G),t.height=Math.floor(z*G),this.setViewport(0,0,_,z)},this.getCurrentViewport=function(_){return _.copy(R)},this.getViewport=function(_){return _.copy(Me)},this.setViewport=function(_,z,G,$){_.isVector4?Me.set(_.x,_.y,_.z,_.w):Me.set(_,z,G,$),Re.viewport(R.copy(Me).multiplyScalar(V).round())},this.getScissor=function(_){return _.copy(ke)},this.setScissor=function(_,z,G,$){_.isVector4?ke.set(_.x,_.y,_.z,_.w):ke.set(_,z,G,$),Re.scissor(L.copy(ke).multiplyScalar(V).round())},this.getScissorTest=function(){return rt},this.setScissorTest=function(_){Re.setScissorTest(rt=_)},this.setOpaqueSort=function(_){ne=_},this.setTransparentSort=function(_){oe=_},this.getClearColor=function(_){return _.copy(Le.getClearColor())},this.setClearColor=function(){Le.setClearColor.apply(Le,arguments)},this.getClearAlpha=function(){return Le.getClearAlpha()},this.setClearAlpha=function(){Le.setClearAlpha.apply(Le,arguments)},this.clear=function(_=!0,z=!0,G=!0){let $=0;if(_){let U=!1;if(k!==null){let te=k.texture.format;U=te===zl||te===Dl||te===Il}if(U){let te=k.texture.type,ce=te===On||te===Li||te===Ws||te===hs||te===Ll||te===Pl,ye=Le.getClearColor(),_e=Le.getClearAlpha(),Ue=ye.r,Fe=ye.g,be=ye.b;ce?(g[0]=Ue,g[1]=Fe,g[2]=be,g[3]=_e,I.clearBufferuiv(I.COLOR,0,g)):(v[0]=Ue,v[1]=Fe,v[2]=be,v[3]=_e,I.clearBufferiv(I.COLOR,0,v))}else $|=I.COLOR_BUFFER_BIT}z&&($|=I.DEPTH_BUFFER_BIT),G&&($|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",J,!1),t.removeEventListener("webglcontextrestored",he,!1),t.removeEventListener("webglcontextcreationerror",le,!1),fe.dispose(),et.dispose(),Ce.dispose(),x.dispose(),B.dispose(),Y.dispose(),ft.dispose(),P.dispose(),Se.dispose(),q.dispose(),q.removeEventListener("sessionstart",dc),q.removeEventListener("sessionend",fc),vi.stop()};function J(_){_.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),O=!0}function he(){console.log("THREE.WebGLRenderer: Context Restored."),O=!1;let _=gt.autoReset,z=pe.enabled,G=pe.autoUpdate,$=pe.needsUpdate,U=pe.type;re(),gt.autoReset=_,pe.enabled=z,pe.autoUpdate=G,pe.needsUpdate=$,pe.type=U}function le(_){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",_.statusMessage)}function Oe(_){let z=_.target;z.removeEventListener("dispose",Oe),wt(z)}function wt(_){kt(_),Ce.remove(_)}function kt(_){let z=Ce.get(_).programs;z!==void 0&&(z.forEach(function(G){Se.releaseProgram(G)}),_.isShaderMaterial&&Se.releaseShaderCache(_))}this.renderBufferDirect=function(_,z,G,$,U,te){z===null&&(z=dt);let ce=U.isMesh&&U.matrixWorld.determinant()<0,ye=Mu(_,z,G,$,U);Re.setMaterial($,ce);let _e=G.index,Ue=1;if($.wireframe===!0){if(_e=K.getWireframeAttribute(G),_e===void 0)return;Ue=2}let Fe=G.drawRange,be=G.attributes.position,nt=Fe.start*Ue,pt=(Fe.start+Fe.count)*Ue;te!==null&&(nt=Math.max(nt,te.start*Ue),pt=Math.min(pt,(te.start+te.count)*Ue)),_e!==null?(nt=Math.max(nt,0),pt=Math.min(pt,_e.count)):be!=null&&(nt=Math.max(nt,0),pt=Math.min(pt,be.count));let vt=pt-nt;if(vt<0||vt===1/0)return;ft.setup(U,$,ye,G,_e);let Zt,at=me;if(_e!==null&&(Zt=Z.get(_e),at=je,at.setIndex(Zt)),U.isMesh)$.wireframe===!0?(Re.setLineWidth($.wireframeLinewidth*xe()),at.setMode(I.LINES)):at.setMode(I.TRIANGLES);else if(U.isLine){let we=$.linewidth;we===void 0&&(we=1),Re.setLineWidth(we*xe()),U.isLineSegments?at.setMode(I.LINES):U.isLineLoop?at.setMode(I.LINE_LOOP):at.setMode(I.LINE_STRIP)}else U.isPoints?at.setMode(I.POINTS):U.isSprite&&at.setMode(I.TRIANGLES);if(U.isBatchedMesh)if(U._multiDrawInstances!==null)at.renderMultiDrawInstances(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount,U._multiDrawInstances);else if(qe.get("WEBGL_multi_draw"))at.renderMultiDraw(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount);else{let we=U._multiDrawStarts,Tn=U._multiDrawCounts,ot=U._multiDrawCount,hn=_e?Z.get(_e).bytesPerElement:1,Bi=Ce.get($).currentProgram.getUniforms();for(let Jt=0;Jt<ot;Jt++)Bi.setValue(I,"_gl_DrawID",Jt),at.render(we[Jt]/hn,Tn[Jt])}else if(U.isInstancedMesh)at.renderInstances(nt,vt,U.count);else if(G.isInstancedBufferGeometry){let we=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,Tn=Math.min(G.instanceCount,we);at.renderInstances(nt,vt,Tn)}else at.render(nt,vt)};function lt(_,z,G){_.transparent===!0&&_.side===zn&&_.forceSinglePass===!1?(_.side=Ft,_.needsUpdate=!0,or(_,z,G),_.side=ri,_.needsUpdate=!0,or(_,z,G),_.side=zn):or(_,z,G)}this.compile=function(_,z,G=null){G===null&&(G=_),d=et.get(G),d.init(z),S.push(d),G.traverseVisible(function(U){U.isLight&&U.layers.test(z.layers)&&(d.pushLight(U),U.castShadow&&d.pushShadow(U))}),_!==G&&_.traverseVisible(function(U){U.isLight&&U.layers.test(z.layers)&&(d.pushLight(U),U.castShadow&&d.pushShadow(U))}),d.setupLights();let $=new Set;return _.traverse(function(U){if(!(U.isMesh||U.isPoints||U.isLine||U.isSprite))return;let te=U.material;if(te)if(Array.isArray(te))for(let ce=0;ce<te.length;ce++){let ye=te[ce];lt(ye,G,U),$.add(ye)}else lt(te,G,U),$.add(te)}),S.pop(),d=null,$},this.compileAsync=function(_,z,G=null){let $=this.compile(_,z,G);return new Promise(U=>{function te(){if($.forEach(function(ce){Ce.get(ce).currentProgram.isReady()&&$.delete(ce)}),$.size===0){U(_);return}setTimeout(te,10)}qe.get("KHR_parallel_shader_compile")!==null?te():setTimeout(te,10)})};let cn=null;function En(_){cn&&cn(_)}function dc(){vi.stop()}function fc(){vi.start()}let vi=new Yh;vi.setAnimationLoop(En),typeof self!="undefined"&&vi.setContext(self),this.setAnimationLoop=function(_){cn=_,q.setAnimationLoop(_),_===null?vi.stop():vi.start()},q.addEventListener("sessionstart",dc),q.addEventListener("sessionend",fc),this.render=function(_,z){if(z!==void 0&&z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(O===!0)return;if(_.matrixWorldAutoUpdate===!0&&_.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),q.enabled===!0&&q.isPresenting===!0&&(q.cameraAutoUpdate===!0&&q.updateCamera(z),z=q.getCamera()),_.isScene===!0&&_.onBeforeRender(y,_,z,k),d=et.get(_,S.length),d.init(z),S.push(d),Ae.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),X.setFromProjectionMatrix(Ae),ve=this.localClippingEnabled,Q=ee.init(this.clippingPlanes,ve),p=fe.get(_,w.length),p.init(),w.push(p),q.enabled===!0&&q.isPresenting===!0){let te=y.xr.getDepthSensingMesh();te!==null&&Da(te,z,-1/0,y.sortObjects)}Da(_,z,0,y.sortObjects),p.finish(),y.sortObjects===!0&&p.sort(ne,oe),Ye=q.enabled===!1||q.isPresenting===!1||q.hasDepthSensing()===!1,Ye&&Le.addToRenderList(p,_),this.info.render.frame++,Q===!0&&ee.beginShadows();let G=d.state.shadowsArray;pe.render(G,_,z),Q===!0&&ee.endShadows(),this.info.autoReset===!0&&this.info.reset();let $=p.opaque,U=p.transmissive;if(d.setupLights(),z.isArrayCamera){let te=z.cameras;if(U.length>0)for(let ce=0,ye=te.length;ce<ye;ce++){let _e=te[ce];mc($,U,_,_e)}Ye&&Le.render(_);for(let ce=0,ye=te.length;ce<ye;ce++){let _e=te[ce];pc(p,_,_e,_e.viewport)}}else U.length>0&&mc($,U,_,z),Ye&&Le.render(_),pc(p,_,z);k!==null&&(E.updateMultisampleRenderTarget(k),E.updateRenderTargetMipmap(k)),_.isScene===!0&&_.onAfterRender(y,_,z),ft.resetDefaultState(),M=-1,b=null,S.pop(),S.length>0?(d=S[S.length-1],Q===!0&&ee.setGlobalState(y.clippingPlanes,d.state.camera)):d=null,w.pop(),w.length>0?p=w[w.length-1]:p=null};function Da(_,z,G,$){if(_.visible===!1)return;if(_.layers.test(z.layers)){if(_.isGroup)G=_.renderOrder;else if(_.isLOD)_.autoUpdate===!0&&_.update(z);else if(_.isLight)d.pushLight(_),_.castShadow&&d.pushShadow(_);else if(_.isSprite){if(!_.frustumCulled||X.intersectsSprite(_)){$&&Ne.setFromMatrixPosition(_.matrixWorld).applyMatrix4(Ae);let ce=Y.update(_),ye=_.material;ye.visible&&p.push(_,ce,ye,G,Ne.z,null)}}else if((_.isMesh||_.isLine||_.isPoints)&&(!_.frustumCulled||X.intersectsObject(_))){let ce=Y.update(_),ye=_.material;if($&&(_.boundingSphere!==void 0?(_.boundingSphere===null&&_.computeBoundingSphere(),Ne.copy(_.boundingSphere.center)):(ce.boundingSphere===null&&ce.computeBoundingSphere(),Ne.copy(ce.boundingSphere.center)),Ne.applyMatrix4(_.matrixWorld).applyMatrix4(Ae)),Array.isArray(ye)){let _e=ce.groups;for(let Ue=0,Fe=_e.length;Ue<Fe;Ue++){let be=_e[Ue],nt=ye[be.materialIndex];nt&&nt.visible&&p.push(_,ce,nt,G,Ne.z,be)}}else ye.visible&&p.push(_,ce,ye,G,Ne.z,null)}}let te=_.children;for(let ce=0,ye=te.length;ce<ye;ce++)Da(te[ce],z,G,$)}function pc(_,z,G,$){let U=_.opaque,te=_.transmissive,ce=_.transparent;d.setupLightsView(G),Q===!0&&ee.setGlobalState(y.clippingPlanes,G),$&&Re.viewport(R.copy($)),U.length>0&&ar(U,z,G),te.length>0&&ar(te,z,G),ce.length>0&&ar(ce,z,G),Re.buffers.depth.setTest(!0),Re.buffers.depth.setMask(!0),Re.buffers.color.setMask(!0),Re.setPolygonOffset(!1)}function mc(_,z,G,$){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[$.id]===void 0&&(d.state.transmissionRenderTarget[$.id]=new Fn(1,1,{generateMipmaps:!0,type:qe.has("EXT_color_buffer_half_float")||qe.has("EXT_color_buffer_float")?Qs:On,minFilter:Ri,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:tt.workingColorSpace}));let te=d.state.transmissionRenderTarget[$.id],ce=$.viewport||R;te.setSize(ce.z,ce.w);let ye=y.getRenderTarget();y.setRenderTarget(te),y.getClearColor(F),W=y.getClearAlpha(),W<1&&y.setClearColor(16777215,.5),y.clear(),Ye&&Le.render(G);let _e=y.toneMapping;y.toneMapping=si;let Ue=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),d.setupLightsView($),Q===!0&&ee.setGlobalState(y.clippingPlanes,$),ar(_,G,$),E.updateMultisampleRenderTarget(te),E.updateRenderTargetMipmap(te),qe.has("WEBGL_multisampled_render_to_texture")===!1){let Fe=!1;for(let be=0,nt=z.length;be<nt;be++){let pt=z[be],vt=pt.object,Zt=pt.geometry,at=pt.material,we=pt.group;if(at.side===zn&&vt.layers.test($.layers)){let Tn=at.side;at.side=Ft,at.needsUpdate=!0,gc(vt,G,$,Zt,at,we),at.side=Tn,at.needsUpdate=!0,Fe=!0}}Fe===!0&&(E.updateMultisampleRenderTarget(te),E.updateRenderTargetMipmap(te))}y.setRenderTarget(ye),y.setClearColor(F,W),Ue!==void 0&&($.viewport=Ue),y.toneMapping=_e}function ar(_,z,G){let $=z.isScene===!0?z.overrideMaterial:null;for(let U=0,te=_.length;U<te;U++){let ce=_[U],ye=ce.object,_e=ce.geometry,Ue=$===null?ce.material:$,Fe=ce.group;ye.layers.test(G.layers)&&gc(ye,z,G,_e,Ue,Fe)}}function gc(_,z,G,$,U,te){_.onBeforeRender(y,z,G,$,U,te),_.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,_.matrixWorld),_.normalMatrix.getNormalMatrix(_.modelViewMatrix),U.onBeforeRender(y,z,G,$,_,te),U.transparent===!0&&U.side===zn&&U.forceSinglePass===!1?(U.side=Ft,U.needsUpdate=!0,y.renderBufferDirect(G,z,$,U,_,te),U.side=ri,U.needsUpdate=!0,y.renderBufferDirect(G,z,$,U,_,te),U.side=zn):y.renderBufferDirect(G,z,$,U,_,te),_.onAfterRender(y,z,G,$,U,te)}function or(_,z,G){z.isScene!==!0&&(z=dt);let $=Ce.get(_),U=d.state.lights,te=d.state.shadowsArray,ce=U.state.version,ye=Se.getParameters(_,U.state,te,z,G),_e=Se.getProgramCacheKey(ye),Ue=$.programs;$.environment=_.isMeshStandardMaterial?z.environment:null,$.fog=z.fog,$.envMap=(_.isMeshStandardMaterial?B:x).get(_.envMap||$.environment),$.envMapRotation=$.environment!==null&&_.envMap===null?z.environmentRotation:_.envMapRotation,Ue===void 0&&(_.addEventListener("dispose",Oe),Ue=new Map,$.programs=Ue);let Fe=Ue.get(_e);if(Fe!==void 0){if($.currentProgram===Fe&&$.lightsStateVersion===ce)return xc(_,ye),Fe}else ye.uniforms=Se.getUniforms(_),_.onBeforeCompile(ye,y),Fe=Se.acquireProgram(ye,_e),Ue.set(_e,Fe),$.uniforms=ye.uniforms;let be=$.uniforms;return(!_.isShaderMaterial&&!_.isRawShaderMaterial||_.clipping===!0)&&(be.clippingPlanes=ee.uniform),xc(_,ye),$.needsLights=wu(_),$.lightsStateVersion=ce,$.needsLights&&(be.ambientLightColor.value=U.state.ambient,be.lightProbe.value=U.state.probe,be.directionalLights.value=U.state.directional,be.directionalLightShadows.value=U.state.directionalShadow,be.spotLights.value=U.state.spot,be.spotLightShadows.value=U.state.spotShadow,be.rectAreaLights.value=U.state.rectArea,be.ltc_1.value=U.state.rectAreaLTC1,be.ltc_2.value=U.state.rectAreaLTC2,be.pointLights.value=U.state.point,be.pointLightShadows.value=U.state.pointShadow,be.hemisphereLights.value=U.state.hemi,be.directionalShadowMap.value=U.state.directionalShadowMap,be.directionalShadowMatrix.value=U.state.directionalShadowMatrix,be.spotShadowMap.value=U.state.spotShadowMap,be.spotLightMatrix.value=U.state.spotLightMatrix,be.spotLightMap.value=U.state.spotLightMap,be.pointShadowMap.value=U.state.pointShadowMap,be.pointShadowMatrix.value=U.state.pointShadowMatrix),$.currentProgram=Fe,$.uniformsList=null,Fe}function vc(_){if(_.uniformsList===null){let z=_.currentProgram.getUniforms();_.uniformsList=as.seqWithValue(z.seq,_.uniforms)}return _.uniformsList}function xc(_,z){let G=Ce.get(_);G.outputColorSpace=z.outputColorSpace,G.batching=z.batching,G.batchingColor=z.batchingColor,G.instancing=z.instancing,G.instancingColor=z.instancingColor,G.instancingMorph=z.instancingMorph,G.skinning=z.skinning,G.morphTargets=z.morphTargets,G.morphNormals=z.morphNormals,G.morphColors=z.morphColors,G.morphTargetsCount=z.morphTargetsCount,G.numClippingPlanes=z.numClippingPlanes,G.numIntersection=z.numClipIntersection,G.vertexAlphas=z.vertexAlphas,G.vertexTangents=z.vertexTangents,G.toneMapping=z.toneMapping}function Mu(_,z,G,$,U){z.isScene!==!0&&(z=dt),E.resetTextureUnits();let te=z.fog,ce=$.isMeshStandardMaterial?z.environment:null,ye=k===null?y.outputColorSpace:k.isXRRenderTarget===!0?k.texture.colorSpace:xs,_e=($.isMeshStandardMaterial?B:x).get($.envMap||ce),Ue=$.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,Fe=!!G.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),be=!!G.morphAttributes.position,nt=!!G.morphAttributes.normal,pt=!!G.morphAttributes.color,vt=si;$.toneMapped&&(k===null||k.isXRRenderTarget===!0)&&(vt=y.toneMapping);let Zt=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,at=Zt!==void 0?Zt.length:0,we=Ce.get($),Tn=d.state.lights;if(Q===!0&&(ve===!0||_!==b)){let sn=_===b&&$.id===M;ee.setState($,_,sn)}let ot=!1;$.version===we.__version?(we.needsLights&&we.lightsStateVersion!==Tn.state.version||we.outputColorSpace!==ye||U.isBatchedMesh&&we.batching===!1||!U.isBatchedMesh&&we.batching===!0||U.isBatchedMesh&&we.batchingColor===!0&&U.colorTexture===null||U.isBatchedMesh&&we.batchingColor===!1&&U.colorTexture!==null||U.isInstancedMesh&&we.instancing===!1||!U.isInstancedMesh&&we.instancing===!0||U.isSkinnedMesh&&we.skinning===!1||!U.isSkinnedMesh&&we.skinning===!0||U.isInstancedMesh&&we.instancingColor===!0&&U.instanceColor===null||U.isInstancedMesh&&we.instancingColor===!1&&U.instanceColor!==null||U.isInstancedMesh&&we.instancingMorph===!0&&U.morphTexture===null||U.isInstancedMesh&&we.instancingMorph===!1&&U.morphTexture!==null||we.envMap!==_e||$.fog===!0&&we.fog!==te||we.numClippingPlanes!==void 0&&(we.numClippingPlanes!==ee.numPlanes||we.numIntersection!==ee.numIntersection)||we.vertexAlphas!==Ue||we.vertexTangents!==Fe||we.morphTargets!==be||we.morphNormals!==nt||we.morphColors!==pt||we.toneMapping!==vt||we.morphTargetsCount!==at)&&(ot=!0):(ot=!0,we.__version=$.version);let hn=we.currentProgram;ot===!0&&(hn=or($,z,U));let Bi=!1,Jt=!1,Ps=!1,xt=hn.getUniforms(),xn=we.uniforms;if(Re.useProgram(hn.program)&&(Bi=!0,Jt=!0,Ps=!0),$.id!==M&&(M=$.id,Jt=!0),Bi||b!==_){Re.buffers.depth.getReversed()?(ie.copy(_.projectionMatrix),Cd(ie),Rd(ie),xt.setValue(I,"projectionMatrix",ie)):xt.setValue(I,"projectionMatrix",_.projectionMatrix),xt.setValue(I,"viewMatrix",_.matrixWorldInverse);let Yn=xt.map.cameraPosition;Yn!==void 0&&Yn.setValue(I,Pe.setFromMatrixPosition(_.matrixWorld)),Ve.logarithmicDepthBuffer&&xt.setValue(I,"logDepthBufFC",2/(Math.log(_.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&xt.setValue(I,"isOrthographic",_.isOrthographicCamera===!0),b!==_&&(b=_,Jt=!0,Ps=!0)}if(U.isSkinnedMesh){xt.setOptional(I,U,"bindMatrix"),xt.setOptional(I,U,"bindMatrixInverse");let sn=U.skeleton;sn&&(sn.boneTexture===null&&sn.computeBoneTexture(),xt.setValue(I,"boneTexture",sn.boneTexture,E))}U.isBatchedMesh&&(xt.setOptional(I,U,"batchingTexture"),xt.setValue(I,"batchingTexture",U._matricesTexture,E),xt.setOptional(I,U,"batchingIdTexture"),xt.setValue(I,"batchingIdTexture",U._indirectTexture,E),xt.setOptional(I,U,"batchingColorTexture"),U._colorsTexture!==null&&xt.setValue(I,"batchingColorTexture",U._colorsTexture,E));let Is=G.morphAttributes;if((Is.position!==void 0||Is.normal!==void 0||Is.color!==void 0)&&De.update(U,G,hn),(Jt||we.receiveShadow!==U.receiveShadow)&&(we.receiveShadow=U.receiveShadow,xt.setValue(I,"receiveShadow",U.receiveShadow)),$.isMeshGouraudMaterial&&$.envMap!==null&&(xn.envMap.value=_e,xn.flipEnvMap.value=_e.isCubeTexture&&_e.isRenderTargetTexture===!1?-1:1),$.isMeshStandardMaterial&&$.envMap===null&&z.environment!==null&&(xn.envMapIntensity.value=z.environmentIntensity),Jt&&(xt.setValue(I,"toneMappingExposure",y.toneMappingExposure),we.needsLights&&Su(xn,Ps),te&&$.fog===!0&&ae.refreshFogUniforms(xn,te),ae.refreshMaterialUniforms(xn,$,V,j,d.state.transmissionRenderTarget[_.id]),as.upload(I,vc(we),xn,E)),$.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(as.upload(I,vc(we),xn,E),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&xt.setValue(I,"center",U.center),xt.setValue(I,"modelViewMatrix",U.modelViewMatrix),xt.setValue(I,"normalMatrix",U.normalMatrix),xt.setValue(I,"modelMatrix",U.matrixWorld),$.isShaderMaterial||$.isRawShaderMaterial){let sn=$.uniformsGroups;for(let Yn=0,Zn=sn.length;Yn<Zn;Yn++){let yc=sn[Yn];P.update(yc,hn),P.bind(yc,hn)}}return hn}function Su(_,z){_.ambientLightColor.needsUpdate=z,_.lightProbe.needsUpdate=z,_.directionalLights.needsUpdate=z,_.directionalLightShadows.needsUpdate=z,_.pointLights.needsUpdate=z,_.pointLightShadows.needsUpdate=z,_.spotLights.needsUpdate=z,_.spotLightShadows.needsUpdate=z,_.rectAreaLights.needsUpdate=z,_.hemisphereLights.needsUpdate=z}function wu(_){return _.isMeshLambertMaterial||_.isMeshToonMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isShadowMaterial||_.isShaderMaterial&&_.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return k},this.setRenderTargetTextures=function(_,z,G){Ce.get(_.texture).__webglTexture=z,Ce.get(_.depthTexture).__webglTexture=G;let $=Ce.get(_);$.__hasExternalTextures=!0,$.__autoAllocateDepthBuffer=G===void 0,$.__autoAllocateDepthBuffer||qe.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),$.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(_,z){let G=Ce.get(_);G.__webglFramebuffer=z,G.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(_,z=0,G=0){k=_,T=z,A=G;let $=!0,U=null,te=!1,ce=!1;if(_){let _e=Ce.get(_);if(_e.__useDefaultFramebuffer!==void 0)Re.bindFramebuffer(I.FRAMEBUFFER,null),$=!1;else if(_e.__webglFramebuffer===void 0)E.setupRenderTarget(_);else if(_e.__hasExternalTextures)E.rebindTextures(_,Ce.get(_.texture).__webglTexture,Ce.get(_.depthTexture).__webglTexture);else if(_.depthBuffer){let be=_.depthTexture;if(_e.__boundDepthTexture!==be){if(be!==null&&Ce.has(be)&&(_.width!==be.image.width||_.height!==be.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");E.setupDepthRenderbuffer(_)}}let Ue=_.texture;(Ue.isData3DTexture||Ue.isDataArrayTexture||Ue.isCompressedArrayTexture)&&(ce=!0);let Fe=Ce.get(_).__webglFramebuffer;_.isWebGLCubeRenderTarget?(Array.isArray(Fe[z])?U=Fe[z][G]:U=Fe[z],te=!0):_.samples>0&&E.useMultisampledRTT(_)===!1?U=Ce.get(_).__webglMultisampledFramebuffer:Array.isArray(Fe)?U=Fe[G]:U=Fe,R.copy(_.viewport),L.copy(_.scissor),D=_.scissorTest}else R.copy(Me).multiplyScalar(V).floor(),L.copy(ke).multiplyScalar(V).floor(),D=rt;if(Re.bindFramebuffer(I.FRAMEBUFFER,U)&&$&&Re.drawBuffers(_,U),Re.viewport(R),Re.scissor(L),Re.setScissorTest(D),te){let _e=Ce.get(_.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+z,_e.__webglTexture,G)}else if(ce){let _e=Ce.get(_.texture),Ue=z||0;I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,_e.__webglTexture,G||0,Ue)}M=-1},this.readRenderTargetPixels=function(_,z,G,$,U,te,ce){if(!(_&&_.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ye=Ce.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget&&ce!==void 0&&(ye=ye[ce]),ye){Re.bindFramebuffer(I.FRAMEBUFFER,ye);try{let _e=_.texture,Ue=_e.format,Fe=_e.type;if(!Ve.textureFormatReadable(Ue)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ve.textureTypeReadable(Fe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=_.width-$&&G>=0&&G<=_.height-U&&I.readPixels(z,G,$,U,Ge.convert(Ue),Ge.convert(Fe),te)}finally{let _e=k!==null?Ce.get(k).__webglFramebuffer:null;Re.bindFramebuffer(I.FRAMEBUFFER,_e)}}},this.readRenderTargetPixelsAsync=async function(_,z,G,$,U,te,ce){if(!(_&&_.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ye=Ce.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget&&ce!==void 0&&(ye=ye[ce]),ye){let _e=_.texture,Ue=_e.format,Fe=_e.type;if(!Ve.textureFormatReadable(Ue))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ve.textureTypeReadable(Fe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(z>=0&&z<=_.width-$&&G>=0&&G<=_.height-U){Re.bindFramebuffer(I.FRAMEBUFFER,ye);let be=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,be),I.bufferData(I.PIXEL_PACK_BUFFER,te.byteLength,I.STREAM_READ),I.readPixels(z,G,$,U,Ge.convert(Ue),Ge.convert(Fe),0);let nt=k!==null?Ce.get(k).__webglFramebuffer:null;Re.bindFramebuffer(I.FRAMEBUFFER,nt);let pt=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await Ad(I,pt,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,be),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,te),I.deleteBuffer(be),I.deleteSync(pt),te}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(_,z=null,G=0){_.isTexture!==!0&&(Fs("WebGLRenderer: copyFramebufferToTexture function signature has changed."),z=arguments[0]||null,_=arguments[1]);let $=Math.pow(2,-G),U=Math.floor(_.image.width*$),te=Math.floor(_.image.height*$),ce=z!==null?z.x:0,ye=z!==null?z.y:0;E.setTexture2D(_,0),I.copyTexSubImage2D(I.TEXTURE_2D,G,0,0,ce,ye,U,te),Re.unbindTexture()},this.copyTextureToTexture=function(_,z,G=null,$=null,U=0){_.isTexture!==!0&&(Fs("WebGLRenderer: copyTextureToTexture function signature has changed."),$=arguments[0]||null,_=arguments[1],z=arguments[2],U=arguments[3]||0,G=null);let te,ce,ye,_e,Ue,Fe,be,nt,pt,vt=_.isCompressedTexture?_.mipmaps[U]:_.image;G!==null?(te=G.max.x-G.min.x,ce=G.max.y-G.min.y,ye=G.isBox3?G.max.z-G.min.z:1,_e=G.min.x,Ue=G.min.y,Fe=G.isBox3?G.min.z:0):(te=vt.width,ce=vt.height,ye=vt.depth||1,_e=0,Ue=0,Fe=0),$!==null?(be=$.x,nt=$.y,pt=$.z):(be=0,nt=0,pt=0);let Zt=Ge.convert(z.format),at=Ge.convert(z.type),we;z.isData3DTexture?(E.setTexture3D(z,0),we=I.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(E.setTexture2DArray(z,0),we=I.TEXTURE_2D_ARRAY):(E.setTexture2D(z,0),we=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,z.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,z.unpackAlignment);let Tn=I.getParameter(I.UNPACK_ROW_LENGTH),ot=I.getParameter(I.UNPACK_IMAGE_HEIGHT),hn=I.getParameter(I.UNPACK_SKIP_PIXELS),Bi=I.getParameter(I.UNPACK_SKIP_ROWS),Jt=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,vt.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,vt.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,_e),I.pixelStorei(I.UNPACK_SKIP_ROWS,Ue),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Fe);let Ps=_.isDataArrayTexture||_.isData3DTexture,xt=z.isDataArrayTexture||z.isData3DTexture;if(_.isRenderTargetTexture||_.isDepthTexture){let xn=Ce.get(_),Is=Ce.get(z),sn=Ce.get(xn.__renderTarget),Yn=Ce.get(Is.__renderTarget);Re.bindFramebuffer(I.READ_FRAMEBUFFER,sn.__webglFramebuffer),Re.bindFramebuffer(I.DRAW_FRAMEBUFFER,Yn.__webglFramebuffer);for(let Zn=0;Zn<ye;Zn++)Ps&&I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Ce.get(_).__webglTexture,U,Fe+Zn),_.isDepthTexture?(xt&&I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Ce.get(z).__webglTexture,U,pt+Zn),I.blitFramebuffer(_e,Ue,te,ce,be,nt,te,ce,I.DEPTH_BUFFER_BIT,I.NEAREST)):xt?I.copyTexSubImage3D(we,U,be,nt,pt+Zn,_e,Ue,te,ce):I.copyTexSubImage2D(we,U,be,nt,pt+Zn,_e,Ue,te,ce);Re.bindFramebuffer(I.READ_FRAMEBUFFER,null),Re.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else xt?_.isDataTexture||_.isData3DTexture?I.texSubImage3D(we,U,be,nt,pt,te,ce,ye,Zt,at,vt.data):z.isCompressedArrayTexture?I.compressedTexSubImage3D(we,U,be,nt,pt,te,ce,ye,Zt,vt.data):I.texSubImage3D(we,U,be,nt,pt,te,ce,ye,Zt,at,vt):_.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,U,be,nt,te,ce,Zt,at,vt.data):_.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,U,be,nt,vt.width,vt.height,Zt,vt.data):I.texSubImage2D(I.TEXTURE_2D,U,be,nt,te,ce,Zt,at,vt);I.pixelStorei(I.UNPACK_ROW_LENGTH,Tn),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,ot),I.pixelStorei(I.UNPACK_SKIP_PIXELS,hn),I.pixelStorei(I.UNPACK_SKIP_ROWS,Bi),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Jt),U===0&&z.generateMipmaps&&I.generateMipmap(we),Re.unbindTexture()},this.copyTextureToTexture3D=function(_,z,G=null,$=null,U=0){return _.isTexture!==!0&&(Fs("WebGLRenderer: copyTextureToTexture3D function signature has changed."),G=arguments[0]||null,$=arguments[1]||null,_=arguments[2],z=arguments[3],U=arguments[4]||0),Fs('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(_,z,G,$,U)},this.initRenderTarget=function(_){Ce.get(_).__webglFramebuffer===void 0&&E.setupRenderTarget(_)},this.initTexture=function(_){_.isCubeTexture?E.setTextureCube(_,0):_.isData3DTexture?E.setTexture3D(_,0):_.isDataArrayTexture||_.isCompressedArrayTexture?E.setTexture2DArray(_,0):E.setTexture2D(_,0),Re.unbindTexture()},this.resetState=function(){T=0,A=0,k=null,Re.reset(),ft.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return kn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=tt._getDrawingBufferColorSpace(e),t.unpackColorSpace=tt._getUnpackColorSpace()}};var Zr=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new He(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},ms=class extends Bt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new bn,this.environmentIntensity=1,this.environmentRotation=new bn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var Jr=class extends li{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new He(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},jr=new C,Kr=new C,bh=new bt,Ns=new Xs,Rr=new ds,lo=new C,Mh=new C,Qr=class extends Bt{constructor(e=new qt,t=new Jr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)jr.fromBufferAttribute(t,s-1),Kr.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=jr.distanceTo(Kr);e.setAttribute("lineDistance",new yt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Rr.copy(n.boundingSphere),Rr.applyMatrix4(s),Rr.radius+=r,e.ray.intersectsSphere(Rr)===!1)return;bh.copy(s).invert(),Ns.copy(e.ray).applyMatrix4(bh);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let m=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let v=m,p=g-1;v<p;v+=c){let d=h.getX(v),w=h.getX(v+1),S=Lr(this,e,Ns,l,d,w);S&&t.push(S)}if(this.isLineLoop){let v=h.getX(g-1),p=h.getX(m),d=Lr(this,e,Ns,l,v,p);d&&t.push(d)}}else{let m=Math.max(0,a.start),g=Math.min(f.count,a.start+a.count);for(let v=m,p=g-1;v<p;v+=c){let d=Lr(this,e,Ns,l,v,v+1);d&&t.push(d)}if(this.isLineLoop){let v=Lr(this,e,Ns,l,g-1,m);v&&t.push(v)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Lr(i,e,t,n,s,r){let a=i.geometry.attributes.position;if(jr.fromBufferAttribute(a,s),Kr.fromBufferAttribute(a,r),t.distanceSqToSegment(jr,Kr,lo,Mh)>n)return;lo.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(lo);if(!(l<e.near||l>e.far))return{distance:l,point:Mh.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}var ci=class extends Qt{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ea=class i extends qt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],l=[],c=new C,h=new Ze;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=t;u++,f+=3){let m=n+u/t*s;c.x=e*Math.cos(m),c.y=e*Math.sin(m),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[f]/e+1)/2,h.y=(a[f+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new yt(a,3)),this.setAttribute("normal",new yt(o,3)),this.setAttribute("uv",new yt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Bn=class i extends qt{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],m=[],g=0,v=[],p=n/2,d=0;w(),a===!1&&(e>0&&S(!0),t>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new yt(u,3)),this.setAttribute("normal",new yt(f,3)),this.setAttribute("uv",new yt(m,2));function w(){let y=new C,O=new C,T=0,A=(t-e)/n;for(let k=0;k<=r;k++){let M=[],b=k/r,R=b*(t-e)+e;for(let L=0;L<=s;L++){let D=L/s,F=D*l+o,W=Math.sin(F),H=Math.cos(F);O.x=R*W,O.y=-b*n+p,O.z=R*H,u.push(O.x,O.y,O.z),y.set(W,A,H).normalize(),f.push(y.x,y.y,y.z),m.push(D,1-b),M.push(g++)}v.push(M)}for(let k=0;k<s;k++)for(let M=0;M<r;M++){let b=v[M][k],R=v[M+1][k],L=v[M+1][k+1],D=v[M][k+1];(e>0||M!==0)&&(h.push(b,R,D),T+=3),(t>0||M!==r-1)&&(h.push(R,L,D),T+=3)}c.addGroup(d,T,0),d+=T}function S(y){let O=g,T=new Ze,A=new C,k=0,M=y===!0?e:t,b=y===!0?1:-1;for(let L=1;L<=s;L++)u.push(0,p*b,0),f.push(0,b,0),m.push(.5,.5),g++;let R=g;for(let L=0;L<=s;L++){let F=L/s*l+o,W=Math.cos(F),H=Math.sin(F);A.x=M*H,A.y=p*b,A.z=M*W,u.push(A.x,A.y,A.z),f.push(0,b,0),T.x=W*.5+.5,T.y=H*.5*b+.5,m.push(T.x,T.y),g++}for(let L=0;L<s;L++){let D=O+L,F=R+L;y===!0?h.push(F,F+1,D):h.push(F+1,F,D),k+=3}c.addGroup(d,k,y===!0?1:2),d+=k}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},ta=class i extends Bn{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var na=class i extends qt{constructor(e=.5,t=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],l=[],c=[],h=[],u=e,f=(t-e)/s,m=new C,g=new Ze;for(let v=0;v<=s;v++){for(let p=0;p<=n;p++){let d=r+p/n*a;m.x=u*Math.cos(d),m.y=u*Math.sin(d),l.push(m.x,m.y,m.z),c.push(0,0,1),g.x=(m.x/t+1)/2,g.y=(m.y/t+1)/2,h.push(g.x,g.y)}u+=f}for(let v=0;v<s;v++){let p=v*(n+1);for(let d=0;d<n;d++){let w=d+p,S=w,y=w+n+1,O=w+n+2,T=w+1;o.push(S,y,T),o.push(y,O,T)}}this.setIndex(o),this.setAttribute("position",new yt(l,3)),this.setAttribute("normal",new yt(c,3)),this.setAttribute("uv",new yt(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var Js=class i extends qt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new C,f=new C,m=[],g=[],v=[],p=[];for(let d=0;d<=n;d++){let w=[],S=d/n,y=0;d===0&&a===0?y=.5/t:d===n&&l===Math.PI&&(y=-.5/t);for(let O=0;O<=t;O++){let T=O/t;u.x=-e*Math.cos(s+T*r)*Math.sin(a+S*o),u.y=e*Math.cos(a+S*o),u.z=e*Math.sin(s+T*r)*Math.sin(a+S*o),g.push(u.x,u.y,u.z),f.copy(u).normalize(),v.push(f.x,f.y,f.z),p.push(T+y,1-S),w.push(c++)}h.push(w)}for(let d=0;d<n;d++)for(let w=0;w<t;w++){let S=h[d][w+1],y=h[d][w],O=h[d+1][w],T=h[d+1][w+1];(d!==0||a>0)&&m.push(S,y,T),(d!==n-1||l<Math.PI)&&m.push(y,O,T)}this.setIndex(m),this.setAttribute("position",new yt(g,3)),this.setAttribute("normal",new yt(v,3)),this.setAttribute("uv",new yt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var js=class i extends qt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let a=[],o=[],l=[],c=[],h=new C,u=new C,f=new C;for(let m=0;m<=n;m++)for(let g=0;g<=s;g++){let v=g/s*r,p=m/n*Math.PI*2;u.x=(e+t*Math.cos(p))*Math.cos(v),u.y=(e+t*Math.cos(p))*Math.sin(v),u.z=t*Math.sin(p),o.push(u.x,u.y,u.z),h.x=e*Math.cos(v),h.y=e*Math.sin(v),f.subVectors(u,h).normalize(),l.push(f.x,f.y,f.z),c.push(g/s),c.push(m/n)}for(let m=1;m<=n;m++)for(let g=1;g<=s;g++){let v=(s+1)*m+g-1,p=(s+1)*(m-1)+g-1,d=(s+1)*(m-1)+g,w=(s+1)*m+g;a.push(v,p,w),a.push(p,d,w)}this.setIndex(a),this.setAttribute("position",new yt(o,3)),this.setAttribute("normal",new yt(l,3)),this.setAttribute("uv",new yt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var en=class extends li{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new He(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new He(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Vh,this.normalScale=new Ze(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var ia=class extends Jr{static get type(){return"LineDashedMaterial"}constructor(e){super(),this.isLineDashedMaterial=!0,this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(e)}copy(e){return super.copy(e),this.scale=e.scale,this.dashSize=e.dashSize,this.gapSize=e.gapSize,this}};function Pr(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function w0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var gs=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},fl=class extends gs{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:wc,endingEnd:wc}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Ec:r=e,o=2*t-n;break;case Tc:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Ec:a=e,l=2*n-t;break;case Tc:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,m=this._weightNext,g=(n-t)/(s-t),v=g*g,p=v*g,d=-f*p+2*f*v-f*g,w=(1+f)*p+(-1.5-2*f)*v+(-.5+f)*g+1,S=(-1-m)*p+(1.5+m)*v+.5*g,y=m*p-m*v;for(let O=0;O!==o;++O)r[O]=d*a[h+O]+w*a[c+O]+S*a[l+O]+y*a[u+O];return r}},pl=class extends gs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(s-t),u=1-h;for(let f=0;f!==o;++f)r[f]=a[c+f]*u+a[l+f]*h;return r}},ml=class extends gs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},gn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Pr(t,this.TimeBufferType),this.values=Pr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Pr(e.times,Array),values:Pr(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new ml(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new pl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new fl(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Nr:t=this.InterpolantFactoryMethodDiscrete;break;case Jo:t=this.InterpolantFactoryMethodLinear;break;case Ua:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Nr;case this.InterpolantFactoryMethodLinear:return Jo;case this.InterpolantFactoryMethodSmooth:return Ua}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&w0(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ua,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let u=o*n,f=u-n,m=u+n;for(let g=0;g!==n;++g){let v=t[u+g];if(v!==t[f+g]||v!==t[m+g]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let u=o*n,f=a*n;for(let m=0;m!==n;++m)t[f+m]=t[u+m]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};gn.prototype.TimeBufferType=Float32Array;gn.prototype.ValueBufferType=Float32Array;gn.prototype.DefaultInterpolation=Jo;var Pi=class extends gn{constructor(e,t,n){super(e,t,n)}};Pi.prototype.ValueTypeName="bool";Pi.prototype.ValueBufferType=Array;Pi.prototype.DefaultInterpolation=Nr;Pi.prototype.InterpolantFactoryMethodLinear=void 0;Pi.prototype.InterpolantFactoryMethodSmooth=void 0;var gl=class extends gn{};gl.prototype.ValueTypeName="color";var vl=class extends gn{};vl.prototype.ValueTypeName="number";var xl=class extends gs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)oi.slerpFlat(r,0,a,c-o,a,c,l);return r}},sa=class extends gn{InterpolantFactoryMethodLinear(e){return new xl(this.times,this.values,this.getValueSize(),e)}};sa.prototype.ValueTypeName="quaternion";sa.prototype.InterpolantFactoryMethodSmooth=void 0;var Ii=class extends gn{constructor(e,t,n){super(e,t,n)}};Ii.prototype.ValueTypeName="string";Ii.prototype.ValueBufferType=Array;Ii.prototype.DefaultInterpolation=Nr;Ii.prototype.InterpolantFactoryMethodLinear=void 0;Ii.prototype.InterpolantFactoryMethodSmooth=void 0;var yl=class extends gn{};yl.prototype.ValueTypeName="vector";var _l=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let m=c[u],g=c[u+1];if(m.global&&(m.lastIndex=0),m.test(h))return g}return null}}},E0=new _l,bl=class{constructor(e){this.manager=e!==void 0?e:E0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};bl.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ks=class extends Bt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new He(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},ra=class extends Ks{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Bt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new He(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},co=new bt,Sh=new C,wh=new C,aa=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ze(512,512),this.map=null,this.mapPass=null,this.matrix=new bt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Zs,this._frameExtents=new Ze(1,1),this._viewportCount=1,this._viewports=[new ht(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Sh.setFromMatrixPosition(e.matrixWorld),t.position.copy(Sh),wh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(wh),t.updateMatrixWorld(),co.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(co),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(co)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Eh=new bt,Os=new C,ho=new C,Ml=class extends aa{constructor(){super(new zt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Ze(4,2),this._viewportCount=6,this._viewports=[new ht(2,1,1,1),new ht(0,1,1,1),new ht(3,1,1,1),new ht(1,1,1,1),new ht(3,0,1,1),new ht(1,0,1,1)],this._cubeDirections=[new C(1,0,0),new C(-1,0,0),new C(0,0,1),new C(0,0,-1),new C(0,1,0),new C(0,-1,0)],this._cubeUps=[new C(0,1,0),new C(0,1,0),new C(0,1,0),new C(0,1,0),new C(0,0,1),new C(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Os.setFromMatrixPosition(e.matrixWorld),n.position.copy(Os),ho.copy(n.position),ho.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(ho),n.updateMatrixWorld(),s.makeTranslation(-Os.x,-Os.y,-Os.z),Eh.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Eh)}},vs=class extends Ks{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Ml}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Sl=class extends aa{constructor(){super(new qr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},oa=class extends Ks{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Bt.DEFAULT_UP),this.updateMatrix(),this.target=new Bt,this.shadow=new Sl}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var la=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Th(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=Th();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};function Th(){return performance.now()}var Nl="\\[\\]\\.:\\/",T0=new RegExp("["+Nl+"]","g"),Ol="[^"+Nl+"]",A0="[^"+Nl.replace("\\.","")+"]",C0=/((?:WC+[\/:])*)/.source.replace("WC",Ol),R0=/(WCOD+)?/.source.replace("WCOD",A0),L0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ol),P0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ol),I0=new RegExp("^"+C0+R0+L0+P0+"$"),D0=["material","materials","bones","map"],wl=class{constructor(e,t,n){let s=n||_t.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},_t=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(T0,"")}static parseTrackName(e){let t=I0.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);D0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};_t.Composite=wl;_t.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};_t.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};_t.prototype.GetterByBindingType=[_t.prototype._getValue_direct,_t.prototype._getValue_array,_t.prototype._getValue_arrayElement,_t.prototype._getValue_toArray];_t.prototype.SetterByBindingTypeAndVersioning=[[_t.prototype._setValue_direct,_t.prototype._setValue_direct_setNeedsUpdate,_t.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[_t.prototype._setValue_array,_t.prototype._setValue_array_setNeedsUpdate,_t.prototype._setValue_array_setMatrixWorldNeedsUpdate],[_t.prototype._setValue_arrayElement,_t.prototype._setValue_arrayElement_setNeedsUpdate,_t.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[_t.prototype._setValue_fromArray,_t.prototype._setValue_fromArray_setNeedsUpdate,_t.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Y0=new Float32Array(1);var Ah=new bt,ca=class{constructor(e,t,n=0,s=1/0){this.ray=new Xs(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Ys,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Ah.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Ah),this}intersectObject(e,t=!0,n=[]){return El(e,this,n,t),n.sort(Ch),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)El(e[s],this,n,t);return n.sort(Ch),n}};function Ch(i,e){return i.distance-e.distance}function El(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)El(r[a],e,t,!0)}}typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Tl}}));typeof window!="undefined"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Tl);var Xe=(i,e=document)=>e.querySelector(i),Pt=(i,e=document)=>[...e.querySelectorAll(i)],Xt=(i,e="")=>`<svg class="i${e?" "+e:""}" aria-hidden="true"><use href="#i-${i}"/></svg>`,eu={play:'<path d="M8 5.5v13a.8.8 0 0 0 1.2.7l10.3-6.5a.8.8 0 0 0 0-1.4L9.2 4.8A.8.8 0 0 0 8 5.5z"/>',pause:'<rect x="6.5" y="5" width="3.5" height="14" rx="1"/><rect x="14" y="5" width="3.5" height="14" rx="1"/>',prev:'<path d="M6 5v14"/><path d="M18.5 5.8v12.4a.8.8 0 0 1-1.2.7L9.4 12.7a.8.8 0 0 1 0-1.4l7.9-6.2a.8.8 0 0 1 1.2.7z"/>',next:'<path d="M18 5v14"/><path d="M5.5 5.8v12.4a.8.8 0 0 0 1.2.7l7.9-6.2a.8.8 0 0 0 0-1.4L6.7 5.1a.8.8 0 0 0-1.2.7z"/>',stop:'<rect x="6" y="6" width="12" height="12" rx="2"/>',volume:'<path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z"/><path d="M15.5 9a4 4 0 0 1 0 6M18 6.5a7.5 7.5 0 0 1 0 11"/>',mute:'<path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z"/><path d="m16 9.5 5 5M21 9.5l-5 5"/>',text:'<path d="M14 3H6.5A1.5 1.5 0 0 0 5 4.5v15A1.5 1.5 0 0 0 6.5 21h11a1.5 1.5 0 0 0 1.5-1.5V8z"/><path d="M14 3v5h5M8.5 12.5h7M8.5 16h7M8.5 9h3"/>',gear:'<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>',close:'<path d="M6 6l12 12M18 6 6 18"/>',back:'<path d="m15 5-7 7 7 7"/>',forward:'<path d="m9 5 7 7-7 7"/>',camera:'<rect x="2.5" y="7" width="13" height="10" rx="2"/><path d="m15.5 10.5 6-3.5v10l-6-3.5z"/>',fullscreen:'<path d="M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5"/>',menu:'<path d="M4 7h16M4 12h16M4 17h16"/>',more:'<circle cx="5" cy="12" r="1.2"/><circle cx="12" cy="12" r="1.2"/><circle cx="19" cy="12" r="1.2"/>',check:'<path d="m5 12.5 4.5 4.5L19 7.5"/>',x:'<circle cx="12" cy="12" r="9"/><path d="m9 9 6 6M15 9l-6 6"/>',help:'<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .9-1 1.6v.6"/><path d="M12 17h.01"/>',replay:'<path d="M4 12a8 8 0 1 0 2.4-5.7"/><path d="M4 4.5v4h4"/>',search:'<circle cx="10.5" cy="10.5" r="6"/><path d="m15 15 5 5"/>',gamepad:'<path d="M7 7h10a5 5 0 0 1 4.8 6.3l-.9 3.5a2.2 2.2 0 0 1-3.8.9L15.5 16h-7l-1.6 1.7a2.2 2.2 0 0 1-3.8-.9l-.9-3.5A5 5 0 0 1 7 7z"/><path d="M7.5 10v4M5.5 12h4"/><path d="M15.5 11h.01M17.5 13h.01"/>',warning:'<path d="M10.3 4.2 2.6 17.5A2 2 0 0 0 4.3 20.5h15.4a2 2 0 0 0 1.7-3L13.7 4.2a2 2 0 0 0-3.4 0z"/><path d="M12 9.5v4.5M12 17h.01"/>',phone:'<rect x="7" y="2.5" width="10" height="19" rx="2.5"/><path d="M11 18.5h2"/>',book:'<path d="M12 6.5C10.2 5 7.6 4.3 4 4.3v13.5c3.6 0 6.2.7 8 2.2 1.8-1.5 4.4-2.2 8-2.2V4.3c-3.6 0-6.2.7-8 2.2z"/><path d="M12 6.5V20"/>',grid:'<rect x="3.5" y="3.5" width="7" height="7" rx="2"/><rect x="13.5" y="3.5" width="7" height="7" rx="2"/><rect x="3.5" y="13.5" width="7" height="7" rx="2"/><circle cx="17" cy="17" r="3.5"/>',group:'<circle cx="12" cy="7.5" r="3"/><circle cx="5" cy="10" r="2.3"/><circle cx="19" cy="10" r="2.3"/><path d="M7 20c0-3.3 2.2-5.6 5-5.6s5 2.3 5 5.6M1.5 19c0-2.6 1.5-4.4 3.5-4.4 1 0 1.8.3 2.5.9M22.5 19c0-2.6-1.5-4.4-3.5-4.4-1 0-1.8.3-2.5.9"/>',size:'<path d="M3 19 8 5l5 14M4.8 14.5h6.4M14 19l3.5-9 3.5 9M15.2 16h4.6"/>'},Bl='<svg class="talk-ico i" viewBox="0 0 24 24" aria-hidden="true"><circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c0-3.6 2.9-6 6.5-6s6.5 2.4 6.5 6"/><path class="talk-w1" d="M16.5 6.5a3.5 3.5 0 0 1 0 4"/><path class="talk-w2" d="M19 4.5a7 7 0 0 1 0 8"/></svg>';function z0(){if(Xe("#i-play"))return;let e=document.createElementNS("http://www.w3.org/2000/svg","svg");e.setAttribute("width","0"),e.setAttribute("height","0"),e.setAttribute("aria-hidden","true"),e.style.position="absolute",e.innerHTML=Object.entries(eu).map(([t,n])=>`<symbol id="i-${t}" viewBox="0 0 24 24">${n}</symbol>`).join(""),document.body.prepend(e)}function U0(){let i=(e,t)=>Pt(e).forEach(n=>{let s=n.querySelector("svg");s&&(s.outerHTML=Xt(t))});Pt("svg.talk-ico:not(.i)").forEach(e=>{e.outerHTML=Bl}),i(".nci-prev, #nc-prev","prev"),i(".nci-next, #nc-next","next"),i(".nci-stop, #nc-stop","stop"),i(".narr-text-btn","text"),i(".gear-btn","gear"),Pt(".nci-toggle, #nc-toggle").forEach(e=>{Pt("svg",e).forEach(t=>t.remove()),e.insertAdjacentHTML("afterbegin",Xt("pause","i-pause")+Xt("play","i-play"))}),Pt("svg.nci-vol-ico").forEach(e=>{e.outerHTML='<svg class="nci-vol-ico i" aria-hidden="true"><use href="#i-volume"/></svg>'})}var k0={"\u25C0":"back","\u25B6":"play","\u23F8":"pause","\u21BA":"replay","\u21BB":"replay","\u{1F3A5}":"camera","\u{1F50A}":"volume","\u{1F507}":"mute","\u{1F4E2}":"volume","\u2714":"check","\u2716":"x","\u{1F3AE}":"gamepad","\u{1F50D}":"search"};function Qh(i){for(let e of[...i.childNodes]){if(e.nodeType!==3)continue;let t=e.nodeValue,n="",s="",r=t.match(/^(\s*)(◀|▶|⏸|↺|↻|🎥|🔊|🔇|📢|✔|✖|🎮|🔍)\uFE0F?\s*/u);r&&(n=k0[r[2]],t=t.slice(r[0].length));let a=t.match(/\s*▶\s*$/);if(a&&(s="forward",t=t.slice(0,a.index)),!n&&!s)continue;let o=document.createElement("span");o.innerHTML=(n?Xt(n):"")+(n&&t?" ":"");let l=[...o.childNodes];if(t&&l.push(document.createTextNode(t)),s){let c=document.createElement("span");c.innerHTML=(t?" ":"")+Xt(s),l.push(...c.childNodes)}e.replaceWith(...l)}}function Fl(i){if(i.nodeType!==1&&(i=i.parentElement),!i)return;let e=i.closest("button");e&&Qh(e),i.querySelectorAll&&i.querySelectorAll("button").forEach(Qh)}function tu(i,e){z0(),U0(),Fl(document.body),new MutationObserver(L=>{for(let D of L)D.type==="characterData"?Fl(D.target):D.addedNodes.forEach(F=>{(F.nodeType===1||F.parentElement&&F.parentElement.closest("button"))&&Fl(F)})}).observe(document.body,{subtree:!0,childList:!0,characterData:!0});let t=document.body,n=Xe("#side-nav"),s=Xe("#nav-tabs"),r=Xe("#nav-toggle");r.insertAdjacentHTML("afterend",`<button type="button" class="ab-title" title="Revenir en haut de la page"><small class="ab-kicker">${e.kicker}</small><b class="ab-sec"></b></button>
    <div class="ab-prog" role="progressbar" aria-label="Progression dans la formation" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0"><i></i></div>
    <div class="ab-actions"><button type="button" class="ab-btn ab-voice off" data-act="voice" aria-pressed="false" aria-label="Narration" title="Narration : activer ou couper la voix">${Bl}</button><button type="button" class="ab-btn ab-more" id="ab-more" aria-haspopup="dialog" aria-controls="m-sheet" aria-expanded="false" aria-label="Options : narration, taille du texte, mode" title="Options : narration, taille du texte, mode">${Xt("more")}</button></div>`),s.setAttribute("aria-label","Sections de la formation"),s.insertAdjacentHTML("afterbegin",`<div class="nd-grip" aria-hidden="true"></div><div class="nd-head"><h2 class="nd-h">Parcours de formation</h2><button type="button" class="nd-close" data-nav-close aria-label="Fermer le parcours">${Xt("close")}</button></div><p class="nd-title">${e.title||""}</p>`),s.insertAdjacentHTML("beforeend",'<div class="nd-foot"><small>Formation offerte par</small><img src="assets/logo-sae.webp" width="540" height="106" loading="lazy" decoding="async" alt="Service aux entreprises Kamouraska\u2013Rivi\xE8re-du-Loup (SAE)"></div>');let a=(()=>{let L=Xe(`.tabs button[data-tab="${e.machine}"] .ico`);return L?L.innerHTML:Xt("gear")})(),o=(()=>{let L=Xe(`.tabs button[data-tab="${e.practice}"] .ico`);return L?L.innerHTML:Xt("gamepad")})(),l=(()=>{let L=Xe('.tabs button[data-tab="home"] .ico');return L?L.innerHTML:""})(),c=L=>`<svg class="sec-ico" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${eu[L]}</svg>`;t.insertAdjacentHTML("beforeend",`<div id="narr-dock" class="narr-dock" role="toolbar" aria-label="Narration"></div>
<div id="m-scrim" class="m-scrim" aria-hidden="true"></div>
<div id="m-sheet" class="m-sheet" role="dialog" aria-modal="true" aria-labelledby="ms-title" hidden>
  <div class="ms-grip" aria-hidden="true"></div>
  <header class="ms-head"><h2 id="ms-title">Options</h2><button type="button" class="ms-close" data-sheet-close>OK</button></header>
  <div class="ms-group">
    <button type="button" class="ms-row ms-voice" data-act="voice" role="switch" aria-checked="false"><span class="ms-ico ms-ico-talk">${Bl}</span><span class="ms-lab">Narration<small>Une voix lit les pages et les diapositives.</small></span><i class="ms-switch" aria-hidden="true"></i></button>
    <button type="button" class="ms-row" data-act="narr-text" data-sheet-close><span class="ms-ico">${Xt("text")}</span><span class="ms-lab">Texte de la narration<small>Lisez le texte \xE0 votre rythme.</small></span>${Xt("forward","ms-chev")}</button>
  </div>
  <div class="ms-group">
    <div class="ms-row ms-font"><span class="ms-ico">${Xt("size")}</span><span class="ms-lab">Taille du texte</span><span class="ms-step" role="group" aria-label="Taille du texte"><button type="button" class="ms-a ms-a-down" data-act="font-down" aria-label="Texte plus petit">A\u2212</button><button type="button" class="ms-pct" data-act="font-reset" aria-label="Taille du texte : revenir \xE0 la taille automatique">100&nbsp;%</button><button type="button" class="ms-a ms-a-up" data-act="font-up" aria-label="Texte plus gros">A+</button></span></div>
    <button type="button" class="ms-row ms-mode" data-act="mode-toggle"><span class="ms-ico">${Xt("group")}</span><span class="ms-lab">Mode d'utilisation<small class="ms-mode-sub"></small></span><b class="ms-val"></b></button>
  </div>
  <div class="ms-group">
    <button type="button" class="ms-row" data-goto="help" data-sheet-close><span class="ms-ico">${Xt("gear")}</span><span class="ms-lab">R\xE9glages et aide<small>Narration, son, manette, progression, aide.</small></span>${Xt("forward","ms-chev")}</button>
  </div>
  <p class="ms-ver">Version <span class="app-version">${(Xe(".app-version")||{}).textContent||""}</span></p>
</div>
<nav id="m-tabbar" class="m-tabbar" aria-label="Navigation principale">
  <button type="button" data-tb="home">${l}<span>Accueil</span></button>
  <button type="button" data-tb="cours" aria-haspopup="dialog" aria-controls="nav-tabs">${c("book")}<span>Cours</span></button>
  <button type="button" data-tb="${e.machine}">${a}<span>${e.machineLabel}</span></button>
  <button type="button" data-tb="${e.practice}">${o}<span>Pratique</span></button>
  <button type="button" data-tb="help">${c("grid")}<span>Plus</span></button>
</nav>`);let h=Xe("#m-sheet"),u=Xe("#ab-more"),f=Xe("#narr-dock"),m=Xe("#nc-inline"),g=m?{parent:m.parentNode,next:m.nextSibling}:null,v=()=>matchMedia("(prefers-reduced-motion: reduce)").matches,p=()=>{let L=Xe(".menu-main");L&&i.mode==="menu"&&L.scrollTo({top:0,behavior:v()?"auto":"smooth"})},d=L=>{t.classList.toggle("nav-open",L),r.setAttribute("aria-expanded",String(L)),L&&(s.tabIndex=-1,s.focus({preventScroll:!0}))},w=L=>{let D=t.classList.contains("sheet-open");t.classList.toggle("sheet-open",L),h.hidden=!L,u.setAttribute("aria-expanded",String(L)),L?(S(),h.tabIndex=-1,h.focus({preventScroll:!0})):D&&h.contains(document.activeElement)&&u.focus({preventScroll:!0})};if(i.setNavOpen){let L=i.setNavOpen.bind(i);i.setNavOpen=D=>{L(D),d(D)}}function S(){let L=innerWidth<=800||t.classList.contains("mobile");t.classList.contains("phone-ui")!==L&&t.classList.toggle("phone-ui",L);let D=Xe(".tabs button[data-tab].active"),F=Xe(".ab-sec",n),W=Xe(".ab-kicker",n);if(D){let xe=(Xe(".step-n",D)||{}).textContent||"",I=[...D.childNodes].filter(Ve=>Ve.nodeType===3).map(Ve=>Ve.textContent).join("").trim(),Yt=Pt(".tabs button[data-tab] .step-n").filter(Ve=>/\d/.test(Ve.textContent)).length;F.textContent!==I&&(F.textContent=I);let qe=xe?`\xC9tape ${xe} sur ${Yt}`:e.kicker;W.textContent!==qe&&(W.textContent=qe)}else i.currentTab==="help"&&F.textContent!=="Outils et r\xE9glages"&&(F.textContent="Outils et r\xE9glages",W.textContent=e.kicker);let H=Pt(".tabs button[data-tab]").filter(xe=>xe.dataset.tab!=="home"),j=H.length?Math.round(100*H.filter(xe=>xe.classList.contains("visited")).length/H.length):0,V=Xe(".ab-prog",n);V.getAttribute("aria-valuenow")!==String(j)&&(V.setAttribute("aria-valuenow",String(j)),V.firstElementChild.style.width=`${j}%`);let ne=D?D.dataset.tab:i.currentTab,oe=ne==="home"||ne===e.machine||ne==="help"?ne:e.practiceTabs.includes(ne)?e.practice:"cours";Pt("#m-tabbar [data-tb]").forEach(xe=>{let I=xe.dataset.tb===oe;xe.classList.contains("on")!==I&&(xe.classList.toggle("on",I),I?xe.setAttribute("aria-current","page"):xe.removeAttribute("aria-current"))});let Me=Xe("#voice-btn"),ke=Me?!Me.classList.contains("off"):!1;Pt(".ab-voice").forEach(xe=>{xe.classList.contains("off")===ke&&(xe.classList.toggle("off",!ke),xe.setAttribute("aria-pressed",String(ke)))}),Pt(".ms-voice").forEach(xe=>{xe.getAttribute("aria-checked")!==String(ke)&&xe.setAttribute("aria-checked",String(ke))});let rt=Xe("#mode-badge"),X=rt?/Individuel/.test(rt.textContent):!1,Q=X?"Individuel":"En classe",ve=X?"L'\xE9l\xE8ve ouvre les \xE9tapes dans l'ordre.":"Toutes les \xE9tapes sont ouvertes.";Pt(".ms-mode .ms-val").forEach(xe=>{xe.textContent!==Q&&(xe.textContent=Q)}),Pt(".ms-mode .ms-mode-sub").forEach(xe=>{xe.textContent!==ve&&(xe.textContent=ve)});let ie=Xe("#menu .tt-pct");ie&&Pt(".ms-pct").forEach(xe=>{xe.innerHTML!==ie.innerHTML&&(xe.innerHTML=ie.innerHTML)});let Ae=Xe("#menu .tt-a-down"),Pe=Xe("#menu .tt-a-up");Pt(".ms-a-down").forEach(xe=>{Ae&&xe.disabled!==Ae.disabled&&(xe.disabled=Ae.disabled)}),Pt(".ms-a-up").forEach(xe=>{Pe&&xe.disabled!==Pe.disabled&&(xe.disabled=Pe.disabled)});let Ne=!1,dt=Xe(".menu-main"),Ye=Xe("#menu");if(L&&i.mode==="menu"&&Ye&&!Ye.classList.contains("hidden")&&dt){let xe=Xe(".menu-main > .tab.active .tab-title, .menu-main > .tab.active h2");xe&&xe.offsetParent!==null&&(Ne=xe.getBoundingClientRect().bottom>dt.getBoundingClientRect().top+2)}t.classList.contains("ab-top")!==Ne&&t.classList.toggle("ab-top",Ne),y(L)}function y(L){if(!m)return;let D=i.mode==="menu"&&!Xe("#menu").classList.contains("hidden"),F=L?Xe(".ab-actions",n):D?g.parent:f,W=!m.classList.contains("hidden");f.classList.contains("on")!==(F===f&&W)&&f.classList.toggle("on",F===f&&W),m.parentNode!==F&&(F===g.parent?F.insertBefore(m,g.next):F.insertBefore(m,F.firstChild));let H=m.classList.contains("paused");if(Pt(".voice-btn, .ab-voice").forEach(j=>{let V=W&&!H;j.classList.contains("speaking")!==V&&j.classList.toggle("speaking",V)}),F===f&&W){let j="",V=Xe("#xp-right");if(i.mode==="explore"&&V&&V.offsetParent!==null){let ne=V.getBoundingClientRect(),oe=f.getBoundingClientRect();ne.width>0&&ne.top<oe.bottom+6&&ne.left<oe.right+6&&ne.right>oe.left-6&&(j=`${Math.round(innerWidth-ne.left+12)}px`)}f.style.right!==j&&(f.style.right=j)}}let O=0,T=()=>{O||(O=requestAnimationFrame(()=>{O=0,S()}))},A=new MutationObserver(T);A.observe(t,{subtree:!0,attributes:!0,attributeFilter:["class","hidden","disabled"]});let k=Xe("#menu .top-tools");k&&A.observe(k,{subtree:!0,childList:!0,characterData:!0}),addEventListener("resize",T);let M=Xe(".menu-main");M&&M.addEventListener("scroll",T,{passive:!0}),Pt("[data-nav-close]").forEach(L=>L.addEventListener("click",()=>i.setNavOpen?i.setNavOpen(!1):d(!1))),u.addEventListener("click",L=>{L.stopPropagation(),d(!1),w(!t.classList.contains("sheet-open"))}),Xe("#m-scrim").addEventListener("click",()=>{i.setNavOpen?i.setNavOpen(!1):d(!1),w(!1)}),Pt("[data-sheet-close]",h).forEach(L=>L.addEventListener("click",()=>w(!1))),document.addEventListener("keydown",L=>{L.key==="Escape"&&t.classList.contains("sheet-open")&&(L.stopPropagation(),w(!1))},!0),Xe(".ab-title",n).addEventListener("click",p),Pt("#m-tabbar [data-tb]").forEach(L=>L.addEventListener("click",D=>{D.stopPropagation(),w(!1);let F=L.dataset.tb;if(F==="cours"){let W=!t.classList.contains("nav-open");i.setNavOpen?i.setNavOpen(W):d(W);return}if(i.setNavOpen?i.setNavOpen(!1):d(!1),F===i.currentTab&&i.mode==="menu"){p();return}i.selectTab(F)}));let b=(L,D,F)=>{let W=null,H=0;D.style.touchAction="none",D.addEventListener("pointerdown",V=>{V.target.closest("button")||V.button>0||(W=V.clientY,H=0,L.style.transition="none",D.setPointerCapture(V.pointerId))}),D.addEventListener("pointermove",V=>{W!=null&&(H=Math.max(0,V.clientY-W),L.style.transform=`translateY(${H}px)`)});let j=()=>{W!=null&&(W=null,L.style.transition="",L.style.transform="",H>70&&F())};D.addEventListener("pointerup",j),D.addEventListener("pointercancel",j)},R=()=>i.setNavOpen?i.setNavOpen(!1):d(!1);if(b(h,Xe(".ms-grip",h),()=>w(!1)),b(h,Xe(".ms-head",h),()=>w(!1)),b(s,Xe(".nd-grip",s),R),b(s,Xe(".nd-head",s),R),M&&e.slide){let L=null,D=null;M.addEventListener("touchstart",W=>{D=W.target.closest(".sec-slide");let H=W.touches.length===1?W.touches[0].clientX:-1;L=D&&H>24&&H<innerWidth-24&&!W.target.closest("button, a, input, select")?{x:H,y:W.touches[0].clientY,dir:null}:null},{passive:!0}),M.addEventListener("touchmove",W=>{if(!L||W.touches.length!==1)return;let H=W.touches[0].clientX-L.x,j=W.touches[0].clientY-L.y;!L.dir&&Math.hypot(H,j)>8&&(L.dir=Math.abs(H)>Math.abs(j)?"x":"y"),!(L.dir!=="x"||v())&&(D.style.transition="none",D.style.transform=`translateX(${H}px)`)},{passive:!0});let F=W=>{if(!L)return;let H=W.changedTouches&&W.changedTouches[0],j=H?H.clientX-L.x:0,V=H?H.clientY-L.y:0;L=null,D.style.transition=v()?"":"transform .22s cubic-bezier(.2, .8, .2, 1)",D.style.transform="",Math.abs(j)>=50&&Math.abs(j)>=1.5*Math.abs(V)&&e.slide(j<0?1:-1)};M.addEventListener("touchend",F,{passive:!0}),M.addEventListener("touchcancel",F,{passive:!0})}return S(),{sync:S,setSheet:w}}var fa=class extends ms{constructor(){super();let e=new it;e.deleteAttribute("uv");let t=new en({side:Ft}),n=new en,s=new vs(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new ue(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let a=new ue(e,n);a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),this.add(a);let o=new ue(e,n);o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),this.add(o);let l=new ue(e,n);l.position.set(6.167,.857,7.803),l.rotation.set(0,.561,0),l.scale.set(3.927,6.285,3.687),this.add(l);let c=new ue(e,n);c.position.set(-2.017,.018,6.124),c.rotation.set(0,.333,0),c.scale.set(2.002,4.566,2.064),this.add(c);let h=new ue(e,n);h.position.set(2.291,-.756,-2.621),h.rotation.set(0,-.286,0),h.scale.set(1.546,1.552,1.496),this.add(h);let u=new ue(e,n);u.position.set(-2.193,-.369,-5.547),u.rotation.set(0,.516,0),u.scale.set(3.875,3.487,2.986),this.add(u);let f=new ue(e,bs(50));f.position.set(-16.116,14.37,8.208),f.scale.set(.1,2.428,2.739),this.add(f);let m=new ue(e,bs(50));m.position.set(-16.109,18.021,-8.207),m.scale.set(.1,2.425,2.751),this.add(m);let g=new ue(e,bs(17));g.position.set(14.904,12.198,-1.832),g.scale.set(.15,4.265,6.331),this.add(g);let v=new ue(e,bs(43));v.position.set(-.462,8.89,14.52),v.scale.set(4.38,5.441,.088),this.add(v);let p=new ue(e,bs(20));p.position.set(3.235,11.486,-12.541),p.scale.set(2.5,2,.1),this.add(p);let d=new ue(e,bs(100));d.position.set(0,20,0),d.scale.set(1,.1,1),this.add(d)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function bs(i){let e=new Ct;return e.color.setScalar(i),e}var Hl="0.4.0";var mt=8,ze=9,Je=21,hi=9.65,Sn=.55,ma=7.45,nu=8,Vl=7.6,Gl=19.2,Ke={yellow:15906565,steel:9278619,dark:2830390,black:1447963,red:12986408,blue:2056127,orange:16742938,white:16053488,rail:5988712};function Hn(i,{w:e=512,h:t=256,bg:n="#fbfaf7",fg:s="#16181b",border:r="#16181b",font:a="Barlow Condensed, Arial Narrow, sans-serif",sizes:o=null}={}){let l=document.createElement("canvas");l.width=e,l.height=t;let c=l.getContext("2d");c.fillStyle=n,c.fillRect(0,0,e,t),r&&(c.strokeStyle=r,c.lineWidth=Math.max(6,e/60),c.strokeRect(c.lineWidth/2,c.lineWidth/2,e-c.lineWidth,t-c.lineWidth)),c.fillStyle=s,c.textAlign="center",c.textBaseline="middle";let h=i.length;i.forEach((f,m)=>{let g=o?o[m]:t/(h+.8);c.font=`700 ${g}px ${a}`,c.fillText(f,e/2,t/(h+1)*(m+1)+0)});let u=new ci(l);return u.userData.lines=i,u.colorSpace=Dt,u.anisotropy=4,u}var pa=class{constructor(e){this.scene=e,this.parts={},this.root=new Et,e.add(this.root),this.buildRunway(),this.buildBridge(),this.buildTrolley(),this.buildHook(),this.buildPendant(),this.ropes=[];for(let n=0;n<4;n++){let s=new ue(new Bn(.014,.014,1,6),this.mat(Ke.steel,"cable",{metalness:.8,roughness:.35}));s.castShadow=!0,this.scene.add(s),this.reg("cable",s),this.ropes.push(s)}let t=this.spot=new ue(new ea(.32,32),new Ct({color:2784255,transparent:!0,opacity:.55,depthWrite:!1}));t.rotation.x=-Math.PI/2,t.position.y=.025,e.add(t),this.reg("gyrophare",t),this.state={x:0,z:0,hookY:5,swingX:0,swingZ:0},this.beaconOn=!1,this.update(this.state,0)}mat(e,t,n={}){var s,r,a,o;return new en({color:e,roughness:(s=n.roughness)!=null?s:.55,metalness:(r=n.metalness)!=null?r:.35,map:n.map||null,transparent:!!n.transparent,emissive:(a=n.emissive)!=null?a:0,emissiveIntensity:(o=n.ei)!=null?o:1})}reg(e,...t){(this.parts[e]=this.parts[e]||[]).push(...t)}box(e,t,n,s,r,a,o=0,l=0,c=0,h={}){let u=new ue(new it(e,t,n),this.mat(s,r,h));return u.position.set(o,l,c),u.castShadow=h.shadow!==!1,u.receiveShadow=!0,a.add(u),r&&this.reg(r,u),u}cyl(e,t,n,s,r,a,o,l,c="y",h={}){var f;let u=new ue(new Bn((f=h.r2)!=null?f:e,e,t,h.seg||20),this.mat(n,s,h));return c==="x"&&(u.rotation.z=Math.PI/2),c==="z"&&(u.rotation.x=Math.PI/2),u.position.set(a,o,l),u.castShadow=!0,u.receiveShadow=!0,r.add(u),s&&this.reg(s,u),u}label(e,t,n,s,r,a,o,l=0,c=null){let h=new ue(new At(n,s),new en({map:t,roughness:.7,metalness:0}));return h.position.set(r,a,o),h.rotation.y=l,e.add(h),c&&this.reg(c,h),h}buildRunway(){let e=this.runway=new Et;this.root.add(e);for(let t of[-1,1]){this.box(2*Je+1.2,.55,.36,Ke.dark,"chemin",e,0,mt-.43,t*ze),this.box(2*Je+1.2,.12,.08,Ke.rail,"chemin",e,0,mt-.08,t*ze,{metalness:.8,roughness:.3});for(let n of[-1,1])this.box(.25,.4,.4,Ke.red,"butoirs",e,n*(Je+.3),mt+.1,t*ze)}for(let t=0;t<3;t++)this.box(2*Je,.03,.03,t===0?14263296:Ke.red,"collecteur",e,0,mt-.85-t*.09,-ze-.32,{shadow:!1});for(let t=-Je;t<=Je;t+=3)this.box(.04,.3,.3,Ke.dark,"collecteur",e,t,mt-.9,-ze-.2,{shadow:!1})}buildBridge(){let e=this.bridge=new Et;this.root.add(e);for(let o of[-1,1])this.box(.36,1,2*ze+.4,Ke.yellow,"poutre",e,o*.56,mt+.8,0),this.box(.08,.08,2*ze-.2,Ke.rail,"poutre",e,o*.56,mt+1.34,0,{metalness:.8});for(let o of[-1,1]){this.box(3.2,.5,.42,Ke.yellow,"sommier",e,0,mt+.38,o*ze),this.box(3.2,.08,.5,Ke.dark,"sommier",e,0,mt+.66,o*ze);for(let l of[-1,1])this.cyl(.2,.12,Ke.dark,"galets",e,l*1.2,mt+.2,o*ze,"z",{metalness:.7}),this.cyl(.11,.3,Ke.black,"butoirs",e,l*1.75,mt+.38,o*ze,"x",{roughness:.9,metalness:0});this.cyl(.13,.35,4026293,"galets",e,.9,mt+.4,o*(ze-.42),"z")}let t=Hn(["CHARGE NOMINALE","5 t"],{w:512,h:300,sizes:[44,150]});for(let o of[-1,1])this.label(e,t,1.5,.88,o*.745,mt+.8,0,o>0?Math.PI/2:-Math.PI/2,"plaque");let n=(o,l=384)=>Hn([o],{w:l,h:256,bg:"#16181b",fg:"#f2b705",border:"#f2b705",sizes:[150]}),s={Er:n("E \u2192"),El:n("\u2190 E"),Or:n("O \u2192"),Ol:n("\u2190 O")};this.label(e,s.El,1.2,.8,.745,mt+.8,6.5,Math.PI/2,"marques"),this.label(e,s.Or,1.2,.8,.745,mt+.8,-6.5,Math.PI/2,"marques"),this.label(e,s.Er,1.2,.8,-.745,mt+.8,6.5,-Math.PI/2,"marques"),this.label(e,s.Ol,1.2,.8,-.745,mt+.8,-6.5,-Math.PI/2,"marques");let r=n("N",256),a=n("S",256);for(let o of[-1,1])this.label(e,r,.42,.42,1.56,mt+.92,o*ze,Math.PI/2,"marques"),this.label(e,a,.42,.42,-1.56,mt+.92,o*ze,-Math.PI/2,"marques");this.cyl(.07,.2,Ke.red,"klaxon",e,-.9,mt+.75,ze-.2,"x",{r2:.13}),this.festoon=[];for(let o=0;o<7;o++){let l=new Et;this.box(.12,.08,.14,Ke.dark,"feston",l,0,0,0);let c=new ue(new js(.3,.025,6,20,Math.PI),this.mat(Ke.black,"feston",{roughness:.9,metalness:0}));c.rotation.z=Math.PI,c.rotation.y=Math.PI/2,c.position.set(0,-.02,.3),l.add(c),this.reg("feston",c),l.position.set(-.85,mt+1.25,0),e.add(l),this.festoon.push(l)}this.box(.03,.03,2*ze,Ke.dark,"feston",e,-.85,mt+1.31,0)}buildTrolley(){let e=this.trolley=new Et;this.bridge.add(e);let t=mt+1.38;this.box(1.7,.16,1.5,Ke.yellow,"chariot",e,0,t+.1,0);for(let n of[-1,1])for(let s of[-1,1])this.cyl(.11,.08,Ke.dark,"chariot",e,n*.56,t+.04,s*.55,"x");this.drum=this.cyl(.25,.95,10133928,"tambour",e,0,t+.5,0,"z",{metalness:.75,roughness:.3});for(let n=-4;n<=4;n++)this.cyl(.255,.012,6054505,"tambour",e,0,t+.5,n*.1,"z",{metalness:.7});this.cyl(.21,.55,4026293,"palan",e,0,t+.5,.82,"z"),this.box(.5,.5,.25,Ke.dark,"palan",e,0,t+.45,-.68),this.cyl(.16,.12,7024431,"palan",e,0,t+.5,1.13,"z");for(let n of[-1,1])this.box(.6,.55,.06,Ke.yellow,"palan",e,0,t+.43,n*.5);this.box(.16,.16,.12,Ke.red,"fdc",e,.42,t+.28,-.3),this.fdcArm=this.box(.03,.03,.4,Ke.dark,"fdc",e,.42,t+.17,-.1),this.box(.08,.08,.08,Ke.dark,"fdc",e,.42,t+.08,.1),this.beacon=this.cyl(.08,.14,Ke.orange,"gyrophare",e,-.6,t+.28,.55,"y",{emissive:0,transparent:!0}),this.beaconLight=new vs(16747050,0,6),this.beaconLight.position.set(-.6,t+.45,.55),e.add(this.beaconLight),this.pivotY=hi}buildHook(){let e=this.hookBlock=new Et;this.scene.add(e),this.box(.5,.42,.26,Ke.yellow,"bloc",e,0,Sn,0);for(let n of[-.12,.12])this.cyl(.17,.05,10133928,"bloc",e,n,Sn+.08,0,"x",{metalness:.7});this.box(.3,.05,.14,Ke.dark,"bloc",e,0,Sn-.24,0),this.cyl(.035,.22,Ke.dark,"crochet",e,0,.2,0,"y",{metalness:.6});let t=new ue(new js(.11,.04,10,24,Math.PI*1.45),this.mat(Ke.dark,"crochet",{metalness:.6,roughness:.35}));t.position.set(0,.1,0),t.rotation.z=Math.PI*.78,t.castShadow=!0,e.add(t),this.reg("crochet",t),this.latch=this.box(.018,.16,.05,Ke.yellow,"linguet",e,.075,.13,0),this.latch.rotation.z=-.55}buildPendant(){let e=this.pendant=new Et;this.trolley.add(e);let t=mt+1.3,n=1.35;this.pendantCable=this.cyl(.012,t-n,Ke.black,"boite",e,0,(t+n)/2,0,"y",{roughness:.9,metalness:0}),this.pendantBox=this.box(.16,.42,.1,Ke.yellow,"boite",e,0,n-.2,0),this.cyl(.04,.04,Ke.red,"urgence",e,0,n-.06,.06,"z",{r2:.045});let s=[["\u25B2","\u25BC"],["N","S"],["O","E"],["MARCHE","KLAXON"]],r=[["up","down"],["n","s"],["o","e"],["on","horn"]];this.pendantButtons={},s.forEach((a,o)=>a.forEach((l,c)=>{let h=c?1:-1,u=Hn([l],{w:128,h:128,bg:o===3&&!c?"#1f7a45":"#16181b",fg:"#f2f2f2",border:null,sizes:[o===3?27:96]}),f=Array.from({length:6},(g,v)=>new en(v===4?{map:u,roughness:.6}:{color:Ke.black,roughness:.6})),m=new ue(new it(.045,.045,.02),f);m.position.set(h*.035,n-.15-o*.065,.055),e.add(m),this.reg("boite",m),this.pendantButtons[r[o][c]]=m})),e.position.set(1,0,.75),e.rotation.y=-Math.PI/2}addDisconnect(e,t,n,s=0){let r=new Et;this.box(.5,.7,.22,10133670,"sectionneur",r,0,0,0);let a=this.box(.06,.32,.06,Ke.red,"sectionneur",r,.29,.05,0);a.rotation.z=.3,this.box(.3,.16,.01,16513783,"sectionneur",r,0,.18,.115,{map:Hn(["SECTIONNEUR","PONT ROULANT"],{w:256,h:128,sizes:[36,30]})}),r.position.set(t,1.5,n),r.rotation.y=s,e.add(r)}update(e,t){this.state=e,this.bridge.position.x=e.x,this.trolley.position.z=e.z;let n=Math.max(.3,hi-(e.hookY+Sn+.2)),s=e.x+Math.sin(e.swingX)*n,r=e.z+Math.sin(e.swingZ)*n,a=hi-Math.cos(e.swingX)*Math.cos(e.swingZ)*n,o=a-Sn-.2;this.hookPos=new C(s,o,r),this.hookBlock.position.copy(this.hookPos),this.hookBlock.rotation.set(-e.swingZ,0,e.swingX),this.hookBlock.rotation.z=e.swingX,this.hookBlock.rotation.x=-e.swingZ;let l=[-.15,-.09,.09,.15];this.ropes.forEach((f,m)=>{let g=new C(e.x+l[m],hi,e.z),p=new C(s+l[m]*.8,a+.02,r).clone().sub(g),d=p.length();f.position.copy(g).addScaledVector(p,.5),f.scale.set(1,d,1),f.quaternion.setFromUnitVectors(new C(0,1,0),p.normalize())});let c=-ze+.2,h=e.z-.9;this.festoon.forEach((f,m)=>{f.position.z=c+(h-c)*(m/(this.festoon.length-1))}),this.spot.position.x=s,this.spot.position.z=r;let u=this.beaconOn&&Math.floor(t*3)%2===0;this.beacon.material.emissive.setHex(u?16738816:0),this.beaconLight.intensity=u?3:0,this.drum.rotation.y=-e.hookY*2.2}highlight(e){for(let[t,n]of Object.entries(this.parts))for(let s of n){let r=e&&(t===e||e==="pont"&&["poutre","sommier"].includes(t));for(let a of[].concat(s.material||[]))a.emissive&&(a.userData.base===void 0&&(a.userData.base=a.emissive.getHex()),a.emissive.setHex(r?2780415:a.userData.base),a.emissiveIntensity=r?.55:1)}}partCenter(e){let t=this.parts[e];if(!t||!t.length)return new C(0,6,0);let n=new Wt;return t.forEach(s=>n.expandByObject(s)),n.getCenter(new C)}partSize(e){let t=this.parts[e];if(!t||!t.length)return 6;let n=new Wt;return t.forEach(s=>n.expandByObject(s)),n.getSize(new C).length()}};var Ut=(i,e={})=>{var t,n;return new en({color:i,roughness:(t=e.r)!=null?t:.8,metalness:(n=e.m)!=null?n:.05,map:e.map||null})};function N0(){let i=document.createElement("canvas");i.width=i.height=1024;let e=i.getContext("2d");e.fillStyle="#b9b6ae",e.fillRect(0,0,1024,1024);for(let n=0;n<9e3;n++){let s=150+Math.random()*60|0;e.fillStyle=`rgba(${s},${s-3},${s-8},${Math.random()*.18})`,e.fillRect(Math.random()*1024,Math.random()*1024,2+Math.random()*6,2+Math.random()*6)}e.strokeStyle="rgba(70,70,70,.35)",e.lineWidth=3;for(let n=0;n<=1024;n+=256)e.beginPath(),e.moveTo(n,0),e.lineTo(n,1024),e.stroke(),e.beginPath(),e.moveTo(0,n),e.lineTo(1024,n),e.stroke();let t=new ci(i);return t.wrapS=t.wrapT=$s,t.repeat.set(11,5),t.colorSpace=Dt,t.anisotropy=8,t}var $l=class{constructor(e,t,n,{ry:s=0,helmet:r=15906565,label:a=""}={}){let o=this.g=new Et,l=u=>new en({color:u,roughness:.8}),c=(u,f,m,g,v)=>{let p=new ue(u,f);return p.position.set(m,g,v),p.castShadow=!0,o.add(p),p};this.legs=[-.11,.11].map(u=>c(new it(.16,.85,.2),l(2964047),u,.43,0)),c(new it(.46,.62,.28),l(16742938),0,1.17,0),c(new it(.47,.05,.29),l(15263968),0,1.06,0),c(new it(.47,.05,.29),l(15263968),0,1.24,0),this.arms=[-.3,.3].map(u=>c(new it(.12,.58,.14),l(16742938),u,1.16,0)),c(new Js(.13,16,12),l(14726284),0,1.62,0),c(new Js(.155,16,10,0,Math.PI*2,0,Math.PI/2),l(r),0,1.66,0).scale.set(1,.8,1.1),o.position.set(t,0,n),o.rotation.y=s,e.add(o),this.scene=e,this.fallen=0,this.walkT=0,this.path=null,this.label=a,this.r=.35}get x(){return this.g.position.x}get z(){return this.g.position.z}walkTo(e,t,n=1.1){this.path={x:e,z:t,speed:n}}fall(e=1){this.fallen||(this.fallen=1e-4),this.fallDir=e}update(e){if(this.path&&!this.fallen){let t=this.path.x-this.x,n=this.path.z-this.z,s=Math.hypot(t,n);if(s<.05)this.path=null,this.legs.forEach(r=>{r.rotation.x=0});else{let r=Math.min(s,this.path.speed*e);this.g.position.x+=t/s*r,this.g.position.z+=n/s*r,this.g.rotation.y=Math.atan2(t,n),this.walkT+=e*7,this.legs[0].rotation.x=Math.sin(this.walkT)*.45,this.legs[1].rotation.x=-Math.sin(this.walkT)*.45}}this.fallen&&this.fallen<1&&(this.fallen=Math.min(1,this.fallen+e*1.6),this.g.rotation.x=this.fallDir*this.fallen*Math.PI/2*.97,this.g.position.y=.12*this.fallen)}reset(){this.fallen=0,this.g.rotation.x=0,this.g.position.y=0}dispose(){this.scene.remove(this.g)}},Wl=class{constructor(e,{kind:t="caisse",size:n=[1.2,1,1.2],mass:s=800,x:r=0,z:a=0,y:o=0,label:l="",sling:c=1.6,slingColor:h=2056127,tag:u=!1,accessory:f=0}={}){this.scene=e,this.kind=t,this.size=n,this.mass=s,this.accessory=f,this.sling=c,this.tag=u,this.label=l;let m=this.g=new Et,g;if(t==="rouleau")g=new ue(new Bn(n[1]/2,n[1]/2,n[2],32),Ut(9080984,{m:.8,r:.35})),g.rotation.x=Math.PI/2,g.position.y=n[1]/2;else{let p={caisse:13214058,bloc:7304572,poutre:3959464,moule:5791850,lourde:4869973}[t]||13214058;if(g=new ue(new it(...n),Ut(p,{m:t==="caisse"?.02:.6,r:t==="caisse"?.85:.45})),g.position.y=n[1]/2,t==="caisse"){let d=Ut(10254924);for(let w of[.08,n[1]-.08])for(let S of[-1,1]){let y=new ue(new it(n[0]+.02,.1,.04),d);y.position.set(0,w,S*n[2]/2),m.add(y)}}if(t==="poutre"){g.geometry=new it(n[0],n[1],n[2]*.3);for(let d of[.02,n[1]-.02]){let w=new ue(new it(n[0],.04,n[2]),g.material);w.position.y=d,w.castShadow=!0,m.add(w)}}}if(g.castShadow=!0,g.receiveShadow=!0,m.add(g),this.mesh=g,l){let p=Hn([l],{w:256,h:128,sizes:[70]}),d=new ue(new At(.7,.35),new en({map:p,roughness:.8}));d.position.set(0,n[1]*.55,n[2]/2+.012),m.add(d);let w=d.clone();if(w.rotation.y=Math.PI,w.position.z=-d.position.z,m.add(w),n[2]>=.8)for(let S of[-1,1]){let y=d.clone();y.rotation.y=S*Math.PI/2,y.position.set(S*(n[0]/2+.012),d.position.y,0),m.add(y)}}let v=n[0]>2.5?2:4;this.attach=v===2?[[-n[0]*.3,0],[n[0]*.3,0]]:[[-n[0]*.42,-n[2]*.42],[n[0]*.42,-n[2]*.42],[n[0]*.42,n[2]*.42],[-n[0]*.42,n[2]*.42]],this.slings=this.attach.map(()=>{let p=new ue(new it(.06,1,.012),Ut(h,{r:.9}));return p.castShadow=!0,p.visible=!1,e.add(p),p}),u&&(this.tagLine=new ue(new Bn(.012,.012,1,5),Ut(15258458)),this.tagLine.visible=!1,e.add(this.tagLine)),m.position.set(r,o,a),e.add(m),this.restY=o,this.attached=!1,this.lifted=!1,this.dropped=!1,this.tilt=0,this.vy=0}get x(){return this.g.position.x}get z(){return this.g.position.z}get h(){return this.size[1]}get total(){return this.mass+this.accessory}get radius(){return Math.hypot(this.size[0],this.size[2])/2}hookYWhenTaut(){return this.g.position.y+this.size[1]+this.sling}updateSlings(e,t=-1){let n=this.attached&&!this.dropped;if(this.slings.forEach((s,r)=>{if(!n||r===t){s.visible=!1;return}s.visible=!0;let[a,o]=this.attach[r],l=new C(a,this.size[1],o),c=this.g.localToWorld(l.clone()),u=new C(e.x,e.y+.06,e.z).clone().sub(c),f=u.length();s.position.copy(c).addScaledVector(u,.5),s.scale.set(1,f,1),s.quaternion.setFromUnitVectors(new C(0,1,0),u.normalize())}),this.tagLine){let s=this.tagHolder;if(this.tagLine.visible=!!(this.attached&&s&&!this.dropped),this.tagLine.visible){let r=this.g.localToWorld(new C(this.size[0]/2,this.size[1]*.5,0)),o=new C(s.x,1.15,s.z).clone().sub(r),l=o.length();this.tagLine.position.copy(r).addScaledVector(o,.5),this.tagLine.scale.set(1,l,1),this.tagLine.quaternion.setFromUnitVectors(new C(0,1,0),o.normalize())}}}dispose(){this.scene.remove(this.g),this.slings.forEach(e=>this.scene.remove(e)),this.tagLine&&this.scene.remove(this.tagLine)}},ga=class{constructor(e){this.scene=e,this.dyn=[],this.obstacles=[],this.workers=[],this.loads=[],this.zones=[],this.build()}build(){let e=this.scene,t=new ue(new At(2*Je+8,2*ze+6),Ut(16777215,{map:N0(),r:.92}));t.rotation.x=-Math.PI/2,t.receiveShadow=!0,e.add(t);let n=(l,c,h,u,f=15906565,m=.12)=>{let g=Math.hypot(h-l,u-c),v=new ue(new At(g,m),new Ct({color:f}));return v.rotation.x=-Math.PI/2,v.rotation.z=-Math.atan2(u-c,h-l),v.position.set((l+h)/2,.012,(c+u)/2),e.add(v),v};n(-Je-2,ze-.4,Je+2,ze-.4),n(-Je-2,ze+1.2,Je+2,ze+1.2);let s=(l,c,h,u)=>{let f=Hn([l],{w:256,h:256,bg:"rgba(0,0,0,0)",fg:"#1d1f22",border:null,sizes:[210]}),m=new ue(new At(1.4,1.4),new Ct({map:f,transparent:!0,depthWrite:!1}));m.rotation.x=-Math.PI/2,m.rotation.z=u,m.position.set(c,.015,h),e.add(m)};s("N",Je-.5,0,-Math.PI/2),s("S",-Je+.5,0,-Math.PI/2),s("E",0,ze-1.4,-Math.PI/2),s("O",0,-ze+1.2,-Math.PI/2);let r=Ut(4871520,{m:.5,r:.5});for(let l=-Je;l<=Je;l+=6)for(let c of[-1,1]){let h=new ue(new it(.42,12,.42),r);h.position.set(l,6,c*(ze+.55)),h.castShadow=!0,h.receiveShadow=!0,e.add(h);let u=new ue(new it(.4,.4,.7),r);u.position.set(l,mt-.9,c*(ze+.2)),e.add(u),this.addStatic(l-.21,l+.21,c*(ze+.55)-.21,c*(ze+.55)+.21,12)}for(let l=-Je;l<=Je;l+=6){let c=new ue(new it(.25,.6,2*ze+2),Ut(5858158,{m:.4}));c.position.set(l,12.2,0),e.add(c)}let a=Ut(14212578,{r:.9}),o=Ut(10134443,{r:.95});for(let l of[-1,1]){let c=new ue(new At(2*Je+8,13),a);c.position.set(0,6.5,l*(ze+3)),c.rotation.y=l>0?Math.PI:0,c.receiveShadow=!0,e.add(c);let h=new ue(new it(2*Je+8,2.4,.2),o);h.position.set(0,1.2,l*(ze+2.9)),e.add(h);for(let u=-Je+3;u<Je;u+=6){let f=new ue(new At(3.6,1.6),new Ct({color:15332351}));f.position.set(u,10,l*(ze+2.95)),f.rotation.y=l>0?Math.PI:0,e.add(f)}}for(let l of[-1,1]){let c=new ue(new At(2*ze+6,13),a);if(c.position.set(l*(Je+4),6.5,0),c.rotation.y=l>0?-Math.PI/2:Math.PI/2,e.add(c),l>0){let h=new ue(new At(6,5.5),Ut(9082014,{m:.4}));h.position.set(Je+3.95,2.75,3),h.rotation.y=-Math.PI/2,e.add(h)}}for(let l=-Je+3;l<Je;l+=6)for(let c of[-4,4]){let h=new ue(new it(1.2,.08,.3),new Ct({color:16777215}));h.position.set(l,11.6,c),e.add(h)}this.decor(-Je+1.5,-ze+.6,2.2,.9,.8,4941188),this.decor(-Je+1,ze-1.6,1.2,1.9,.6,6978186)}decor(e,t,n,s,r,a){let o=new ue(new it(n,s,r),Ut(a,{m:.3,r:.6}));return o.position.set(e,s/2,t),o.castShadow=!0,o.receiveShadow=!0,this.scene.add(o),this.addStatic(e-n/2,e+n/2,t-r/2,t+r/2,s),o}addStatic(e,t,n,s,r){(this.statics=this.statics||[]).push({minX:e,maxX:t,minZ:n,maxZ:s,h:r,label:"structure"})}clear(){for(let e of this.dyn)this.scene.remove(e);this.workers.forEach(e=>e.dispose()),this.loads.forEach(e=>e.dispose()),this.dyn=[],this.obstacles=[],this.workers=[],this.loads=[],this.zones=[]}obstacle(e,t,n,s,r,{color:a=6123651,label:o="obstacle",kind:l="machine"}={}){let c=new Et;if(l==="pile")for(let u=0;u<Math.round(s/.6);u++){let f=new ue(new it(n*(.94+Math.random()*.06),.58,r*(.94+Math.random()*.06)),Ut(13214058,{r:.85}));f.position.y=.3+u*.6,f.rotation.y=(Math.random()-.5)*.06,f.castShadow=!0,f.receiveShadow=!0,c.add(f)}else{let u=new ue(new it(n,s,r),Ut(a,{m:.4,r:.55}));u.position.y=s/2,u.castShadow=!0,u.receiveShadow=!0,c.add(u);let f=new ue(new it(n*.4,.3,r*.5),Ut(2830390,{m:.5}));f.position.set(n*.15,s+.15,0),c.add(f)}c.position.set(e,0,t),this.scene.add(c),this.dyn.push(c);let h={minX:e-n/2,maxX:e+n/2,minZ:t-r/2,maxZ:t+r/2,h:l==="machine"?s+.3:s,label:o,mesh:c};return this.obstacles.push(h),h}zone(e,t,n,s,{label:r="Zone de d\xE9pose",cales:a=!0,color:o=2071893}={}){let l=new Et,c=new Ct({color:o});for(let[v,p,d,w]of[[0,-s/2,n,.12],[0,s/2,n,.12],[-n/2,0,.12,s],[n/2,0,.12,s]]){let S=new ue(new At(d,w),c);S.rotation.x=-Math.PI/2,S.position.set(v,.014,p),l.add(S)}let h=0;if(a){h=.12;for(let v of[-1,1]){let p=new ue(new it(.16,.12,s*.8),Ut(9136707));p.position.set(v*n*.25,.06,0),p.castShadow=!0,p.receiveShadow=!0,l.add(p)}}let u=Hn([r],{w:512,h:96,bg:"rgba(0,0,0,0)",fg:"#1f7a45",border:null,sizes:[56]}),f=Math.max(s,2.2),m=new ue(new At(f,f*96/512),new Ct({map:u,transparent:!0,depthWrite:!1}));m.rotation.x=-Math.PI/2,m.rotation.z=-Math.PI/2,m.position.set(-(n/2+.3),.016,0),l.add(m),l.position.set(e,0,t),this.scene.add(l),this.dyn.push(l);let g={x:e,z:t,w:n,d:s,restY:h,label:r,mesh:l};return this.zones.push(g),g}target(e,t,n){let s=new Et,r=new ue(new na(.45,.6,40),new Ct({color:2519744}));r.rotation.x=-Math.PI/2,r.position.y=.016,s.add(r);let a=Hn([String(n)],{w:128,h:128,bg:"rgba(0,0,0,0)",fg:"#2672c0",border:null,sizes:[100]}),o=new ue(new At(.6,.6),new Ct({map:a,transparent:!0,depthWrite:!1}));return o.rotation.x=-Math.PI/2,o.rotation.z=-Math.PI/2,o.position.y=.017,s.add(o),s.position.set(e,0,t),this.scene.add(s),this.dyn.push(s),{x:e,z:t,mesh:s,ring:r}}barrier(e){let t=new Et,n=Ut(16739584,{r:.6});for(let[s,r]of e){let a=new ue(new ta(.17,.6,16),n);a.position.set(s,.3,r),a.castShadow=!0,t.add(a)}for(let s=0;s<e.length-1;s++){let[r,a]=e[s],[o,l]=e[s+1],c=Math.hypot(o-r,l-a),h=new ue(new it(c,.03,.03),Ut(13770527));h.position.set((r+o)/2,.5,(a+l)/2),h.rotation.y=-Math.atan2(l-a,o-r),t.add(h)}this.scene.add(t),this.dyn.push(t)}worker(e,t,n){let s=new $l(this.scene,e,t,n);return this.workers.push(s),s}load(e){let t=new Wl(this.scene,e);return this.loads.push(t),t}update(e){this.workers.forEach(t=>t.update(e))}supportY(e,t,n=.4,s=null,r=null){let a=r?r[0]:n,o=r?r[1]:n,l=0;for(let c of this.zones)Math.abs(e-c.x)<c.w/2&&Math.abs(t-c.z)<c.d/2&&(l=Math.max(l,c.restY));for(let c of this.obstacles)e+a>c.minX&&e-a<c.maxX&&t+o>c.minZ&&t-o<c.maxZ&&(l=Math.max(l,c.h));for(let c of this.loads)c===s||c.lifted||c.dropped&&!c.landed||Math.abs(e-c.x)<a+c.size[0]/2&&Math.abs(t-c.z)<o+c.size[2]/2&&(l=Math.max(l,c.g.position.y+c.h));return l}};var va=5e3,ql=9.81,iu={bridge:[.3,.9],trolley:[.22,.6],hoist:[.07,.22]},Xl={bridge:.5,trolley:.45,hoist:.45},xa=class{constructor(e){this.world=e,this.listeners=[],this.reset()}on(e){this.listeners.push(e)}emit(e,t={}){this.listeners.forEach(n=>n(e,t))}reset(e={}){var t,n,s,r,a;this.x=(t=e.x)!=null?t:0,this.z=(n=e.z)!=null?n:0,this.hookY=(s=e.hookY)!=null?s:5,this.vx=0,this.vz=0,this.vy=0,this.thx=0,this.thz=0,this.wx=0,this.wz=0,this.cmd={bridge:0,trolley:0,hoist:0,fast:!1},this.estop=!1,this.powered=(r=e.powered)!=null?r:!0,this.fdcWorking=(a=e.fdcWorking)!=null?a:!0,this.brakeSlip=!1,this.load=null,this.hookFall=null,this.lastHorn=-99,this.time=0,this.fdcHit=!1,this.brokenSling=-1,this.timeScale=1,this.inContact=!1,this.lastHitT=-9,this.assist=!!e.assist}get moving(){return Math.abs(this.vx)>.01||Math.abs(this.vz)>.01||Math.abs(this.vy)>.005}get swingDeg(){return Math.hypot(this.thx,this.thz)*180/Math.PI}get ropeLen(){return Math.max(.3,hi-(this.hookY+Sn+.2))}get pendLen(){let e=this.ropeLen+.25,t=this.load;return t&&t.lifted?this.ropeLen+.2+Sn+t.sling+t.h/2:e}get hookPos(){let e=this.ropeLen,t=Math.sin(this.thx),n=Math.sin(this.thz),s=hi-Math.cos(this.thx)*Math.cos(this.thz)*e;return{x:this.x+t*e,y:s-Sn-.2,z:this.z+n*e}}get weight(){return this.load&&this.load.lifted?this.load.total:0}horn(){this.lastHorn=this.time,this.emit("horn")}setEstop(e){this.estop=e,e&&this.emit("estop")}canAttach(){if(this.load||this.hookFall)return null;let e=this.hookPos,t=null,n=.35;for(let s of this.world.loads){if(s.dropped)continue;let r=Math.hypot(s.x-e.x,s.z-e.z),a=s.g.position.y+s.h;r<n&&e.y>a-.05&&e.y<s.hookYWhenTaut()+1&&(t=s,n=r)}return t}nearestLoad(e=2){let t=this.hookPos,n=null,s=e;for(let r of this.world.loads){if(r.dropped||r.lifted)continue;let a=Math.hypot(r.x-t.x,r.z-t.z);a<s&&(n=r,s=a)}return n}attach(e=this.canAttach()){return e?(this.load=e,e.attached=!0,e.lifted=!1,this.emit("attach",{load:e}),!0):!1}hookFloor(){let e=0;for(let t of[...this.world.obstacles,...this.world.statics||[]])if(this.x>t.minX-.1&&this.x<t.maxX+.1&&this.z>t.minZ-.1&&this.z<t.maxZ+.1){let n=t.h+.08;this.hookY>=n-.3&&(e=Math.max(e,n))}for(let t of this.world.loads)if(!(t.dropped||t.lifted)&&Math.abs(this.x-t.x)<t.size[0]/2+.1&&Math.abs(this.z-t.z)<t.size[2]/2+.1){let n=t.g.position.y+t.h+.08;this.hookY>=n-.3&&(e=Math.max(e,n),this.hookY<=n&&this.vy<0&&(this.vy=0))}return e}canDetach(){return!!(this.load&&!this.load.lifted&&this.hookY<this.load.hookYWhenTaut()-.1)}detach(){if(!this.canDetach())return!1;let e=this.load;return e.attached=!1,this.load=null,e.updateSlings(this.hookPos),this.emit("detach",{load:e}),!0}step(e){this.time+=e;let t=this.cmd,n=this.powered&&!this.estop&&!this.hookFall,s=(g,v)=>n&&v?v*iu[g][t.fast&&!this.assist?1:0]:0,r=(g,v,p)=>{v&&g*v<0&&Math.abs(g)>iu[p][0]*.8&&this.emit("reversal",{axis:p})};r(this.vx,t.bridge,"bridge"),r(this.vz,t.trolley,"trolley");let a=(g,v,p)=>g<v?Math.min(v,g+p*e):Math.max(v,g-p*e),o=this.vx,l=this.vz,c=this.estop?2.4:1;this.vx=a(this.vx,s("bridge",t.bridge),Xl.bridge*c),this.vz=a(this.vz,s("trolley",t.trolley),Xl.trolley*c);let h=s("hoist",t.hoist),u=this.load;if(u&&!u.lifted&&h>0&&u.total>va&&this.hookY>=u.hookYWhenTaut()-.01?(h=0,this.vy=0,this.overloadSent||(this.overloadSent=!0,this.emit("overload",{load:u}))):u&&u.total>va||(this.overloadSent=!1),this.vy=a(this.vy,h,Xl.hoist*2),this.brakeSlip&&!t.hoist&&(this.hookY-=.02*e),this.x+=this.vx*e,this.z+=this.vz*e,Math.abs(this.x)>Gl&&(Math.abs(this.vx)>.2&&this.emit("bumper",{axis:"bridge"}),this.x=Math.sign(this.x)*Gl,this.vx=0),Math.abs(this.z)>Vl&&(Math.abs(this.vz)>.2&&this.emit("bumper",{axis:"trolley"}),this.z=Math.sign(this.z)*Vl,this.vz=0),!this.hookFall){this.hookY+=this.vy*e,this.fdcWorking&&this.hookY>=ma?(this.hookY=ma,this.vy=Math.min(0,this.vy),this.fdcHit||(this.fdcHit=!0,this.emit("fdc"))):this.hookY<ma-.15&&(this.fdcHit=!1),!this.fdcWorking&&this.hookY>=nu&&this.twoBlock();let g=Math.max(.35,this.hookFloor());this.hookY<=g&&(this.hookY=g,this.vy<0&&(this.vy=0))}let f=(this.vx-o)/e,m=(this.vz-l)/e;if(u&&!u.lifted&&!u.dropped&&this.hookY>u.hookYWhenTaut()+.002&&u.total<=va){let g=this.hookPos,v=u.x-g.x,p=u.z-g.z,d=Math.hypot(v,p);u.lifted=!0,u.liftT=this.time;let w=this.pendLen;this.thx=Math.asin(Math.max(-.9,Math.min(.9,(u.x-this.x)/w))),this.thz=Math.asin(Math.max(-.9,Math.min(.9,(u.z-this.z)/w))),this.wx=0,this.wz=0,this.emit("liftoff",{load:u,offset:d})}if(!this.hookFall){let g=this.pendLen,v=this.assist?u&&u.lifted?.32:.5:u&&u.lifted?.06:.12,p=-this.vy,d=(y,O,T)=>-(ql/g)*Math.sin(y)-T/g*Math.cos(y)-v*O-2*(p/g)*O,w=4,S=e/w;for(let y=0;y<w;y++)this.wx+=d(this.thx,this.wx,f)*S,this.thx+=this.wx*S,this.wz+=d(this.thz,this.wz,m)*S,this.thz+=this.wz*S}if(u&&u.lifted&&!u.dropped){let g={thx:this.thx,thz:this.thz},v=u.g.position.y;this.placeLoad(u);let p=this.world.supportY(u.x,u.z,0,u,[u.size[0]/2*.9,u.size[2]/2*.9]),d=u.g.position.y<=p+.001,w=d&&v>=p-.06?null:this.collide(u);if(d&&!w){let S=Math.hypot(this.vx+this.wx*this.pendLen,this.vz+this.wz*this.pendLen);u.lifted=!1,u.restY=p,u.g.position.y=p,u.g.rotation.set(0,0,0),this.thx*=.2,this.thz*=.2,this.wx=0,this.wz=0,this.emit("setdown",{load:u,vy:-this.vy,vh:S})}else if(w){this.thx=g.thx-this.wx*e*2,this.thz=g.thz-this.wz*e*2;let S=Math.hypot(this.wx,this.wz)*this.pendLen;this.wx*=-.3,this.wz*=-.3,this.vy<0&&(this.vy=0),this.placeLoad(u),this.inContact||this.emit("collide",{load:u,what:w,speed:S}),this.inContact=!0,this.lastHitT=this.time}this.inContact&&this.time-this.lastHitT>1&&(this.inContact=!1)}for(let g of this.world.loads)g.dropped&&!g.landed&&this.fall(g,e);this.hookFall&&this.fallHook(e)}placeLoad(e){let t=this.ropeLen+.2+Sn+e.sling+e.h,n=Math.sin(this.thx),s=Math.sin(this.thz);e.g.position.set(this.x+n*t,hi-Math.cos(this.thx)*Math.cos(this.thz)*t,this.z+s*t),e.g.rotation.set(-this.thz*.85,0,this.thx*.85)}collide(e){let t=e.g.position,n=e.size[0]/2,s=e.size[2]/2,r=t.y,a=t.y+e.h,o=[...this.world.obstacles,...this.world.statics||[]];for(let l of o)if(t.x+n>l.minX&&t.x-n<l.maxX&&t.z+s>l.minZ&&t.z-s<l.maxZ&&r<l.h)return l.label||"obstacle";for(let l of this.world.loads)if(!(l===e||l.lifted||l.dropped)&&Math.abs(t.x-l.x)<n+l.size[0]/2&&Math.abs(t.z-l.z)<s+l.size[2]/2&&r<l.g.position.y+l.h&&a>l.g.position.y)return"charge";for(let l of this.world.workers){if(l.fallen||l.ghost)continue;let c=Math.max(0,Math.abs(t.x-l.x)-n),h=Math.max(0,Math.abs(t.z-l.z)-s);if(Math.hypot(c,h)<l.r&&r<1.8)return this.emit("hit_person",{worker:l,load:e}),"personne"}return null}breakSling(e=0){let t=this.load;t&&(this.brokenSling=e,t.dropped=!0,t.lifted=!1,t.attached=!1,t.vy=0,t.tiltV=(e%2?1:-1)*2.2,this.load=null,this.emit("drop",{load:t}))}dropLoad(){this.breakSling(0)}twoBlock(){if(this.emit("twoblock"),this.hookFall={y:this.hookY,vy:0},this.load){let e=this.load;e.dropped=!0,e.lifted=!1,e.attached=!1,e.vy=0,e.tiltV=.6,this.load=null,this.emit("drop",{load:e})}}fall(e,t){e.vy-=ql*t,e.g.position.y+=e.vy*t,e.g.rotation.z+=(e.tiltV||0)*t,e.g.rotation.z=Math.max(-1.2,Math.min(1.2,e.g.rotation.z));let n=this.world.supportY(e.x,e.z,.3,e);if(e.g.position.y<=n){e.g.position.y=n,e.landed=!0,e.g.rotation.z=Math.sign(e.g.rotation.z)*Math.min(Math.abs(e.g.rotation.z),.25),this.emit("impact",{load:e,speed:-e.vy});for(let s of this.world.workers)!s.fallen&&Math.hypot(s.x-e.x,s.z-e.z)<e.radius+.5&&this.emit("hit_person",{worker:s,load:e})}}fallHook(e){let t=this.hookFall;t.done||(t.vy-=ql*e,t.y+=t.vy*e,t.y<=.2&&(t.y=.2,t.done=!0,this.emit("impact",{speed:-t.vy})),this.hookY=t.y)}};var tn={over_person:{label:"Charge au-dessus d'une personne",critical:!0,th:"Zone de levage et personnes",why:"Une charge suspendue peut tomber \xE0 tout moment. Contournez les personnes ou attendez qu'elles s'\xE9loignent."},hit_person:{label:"Personne heurt\xE9e",critical:!0,th:"Zone de levage et personnes",why:"La charge ou le bloc-crochet a frapp\xE9 une personne. Gardez la zone de levage libre et d\xE9placez la charge lentement."},overload:{label:"Charge au-dessus de la charge nominale",critical:!0,th:"Charge nominale",why:"Le limiteur a bloqu\xE9 la lev\xE9e. Lisez la plaque et l'\xE9tiquette de la charge avant de lever."},drop:{label:"Chute de la charge",critical:!0,th:"\xC9lingage et angle des \xE9lingues",why:"La charge est tomb\xE9e. V\xE9rifiez l'\xE9lingage, l'angle des \xE9lingues et la lev\xE9e d'essai."},collide:{label:"Charge qui heurte un obstacle",pts:10,th:"Balancement de la charge",why:"La charge a frapp\xE9 un obstacle. Montez la charge assez haut et ralentissez pr\xE8s des obstacles."},swing:{advice:!0,label:"Balancement excessif",pts:5,th:"Balancement de la charge",why:"La charge a balanc\xE9 de plus de 6\xB0. D\xE9marrez et arr\xEAtez doucement, en vitesse lente d'abord."},oblique:{label:"Lev\xE9e en biais",pts:10,th:"Centre de gravit\xE9 et crochet",why:"Le crochet n'\xE9tait pas \xE0 la verticale de la charge au d\xE9collage. Centrez le crochet avant de lever."},no_trial:{label:"Pas de lev\xE9e d'essai",pts:10,th:"Centre de gravit\xE9 et crochet",why:"Arr\xEAtez la charge \xE0 environ 10 cm du sol pour v\xE9rifier l'\xE9quilibre, les \xE9lingues et le frein."},low:{advice:!0,label:"Charge tra\xEEn\xE9e ou trop basse",pts:5,th:"Zone de levage et personnes",why:"Pendant le d\xE9placement, gardez la charge \xE0 au moins 30 cm au-dessus du sol ou de l'obstacle qu'elle survole."},high:{advice:!0,label:"Charge transport\xE9e trop haut",pts:5,th:"Zone de levage et personnes",why:"D\xE9placez la charge le plus bas possible : environ 50 cm au-dessus de l'obstacle le plus haut du trajet. Sans obstacle, restez \xE0 moins de 2 m du sol."},no_horn:{advice:!0,label:"Pas de klaxon avant le d\xE9placement",pts:5,th:"Zone de levage et personnes",why:"Klaxonnez avant de d\xE9placer le pont quand des personnes travaillent dans la trav\xE9e."},fast_near:{advice:!0,label:"Vitesse rapide pr\xE8s d'un obstacle ou d'une personne",pts:5,th:"Balancement de la charge",why:"Utilisez la vitesse lente \xE0 moins de 3 m d'un obstacle, d'une personne ou de la zone de d\xE9pose."},reversal:{advice:!0,label:"Inversion du mouvement sans arr\xEAt",pts:5,th:"Balancement de la charge",why:"Arr\xEAtez compl\xE8tement avant d'inverser le sens : l'inversion brusque fait balancer la charge."},fdc:{label:"Fin de course utilis\xE9e comme arr\xEAt",pts:10,th:"Inspection et fin de course",why:"La fin de course haute est un dispositif de s\xE9curit\xE9. Arr\xEAtez la mont\xE9e avant."},hard_set:{advice:!0,label:"D\xE9pose brusque",pts:5,th:"Balancement de la charge",why:"D\xE9posez la charge en vitesse lente, sans balancement."},bumper:{advice:!0,label:"Butoir heurt\xE9",pts:5,th:"Inspection et fin de course",why:"Ralentissez en vitesse lente pr\xE8s des extr\xE9mit\xE9s du pont et du chariot."},inspection:{label:"D\xE9fectuosit\xE9 non d\xE9tect\xE9e",pts:25,th:"Inspection et fin de course",why:"Un point de l'inspection \xE9tait d\xE9fectueux. Un pont d\xE9fectueux ne doit pas \xEAtre utilis\xE9."},inspection_false:{advice:!0,label:"Point conforme signal\xE9 d\xE9fectueux",pts:5,th:"Inspection et fin de course",why:"Regardez chaque point avec attention : un faux signalement arr\xEAte la production sans raison."}},ya=class{constructor(e,t,n){this.sim=e,this.world=t,this.notify=n,this.reset()}reset(){this.score=100,this.faults=[],this.failed=null,this.cool={},this.counts={},this.trialDone=!1,this.wasBridge=!1,this.warn=null,this.on={},this.offT={},this.needHorn=!0,this.idleT=0,this.hornCheckAt=null,this.enabled=!0}penalty(e,t=""){let n=tn[e];if(!n||this.failed||!this.enabled)return;let s=this.sim.time;if(this.cool[e]&&s-this.cool[e]<1)return;this.cool[e]=s;let r=!this.counts[e];if(this.counts[e]=(this.counts[e]||0)+1,n.critical){this.failed=e,this.faults.push({id:e,t:s}),this.notify(n.label,"bad",n.why);return}if(n.advice){this.faults.push({id:e,t:s,pts:0}),r&&this.notify(`Conseil : ${n.label.charAt(0).toLowerCase()+n.label.slice(1)}${t}`,"info",n.why);return}this.score=Math.max(0,this.score-n.pts),this.faults.push({id:e,t:s,pts:n.pts}),this.notify(`${n.label} (\u2212${n.pts})${t}`,"warn",n.why)}episode(e,t,n,s=2){t?(this.on[e]||this.penalty(e),this.on[e]=!0,this.offT[e]=0):this.on[e]&&(this.offT[e]=(this.offT[e]||0)+n,this.offT[e]>s&&(this.on[e]=!1))}onEvent(e,t){e==="liftoff"&&(t.offset>.35&&this.penalty("oblique"),this.trialDone=!1,this.trialT=0),e==="overload"&&this.penalty("overload"),e==="collide"&&this.penalty(t.what==="personne"?"hit_person":"collide"),e==="hit_person"&&this.penalty("hit_person"),e==="drop"&&this.penalty("drop"),e==="reversal"&&this.penalty("reversal"),e==="bumper"&&this.penalty("bumper"),e==="fdc"&&!this.fdcAllowed&&this.penalty("fdc"),e==="setdown"&&(t.vy>.12||t.vh>.35)&&this.penalty("hard_set"),e==="horn"&&(this.needHorn=!1)}check(e){let t=this.sim,n=t.load,s=this.world;if(this.warn=null,!this.enabled||this.failed)return;let r=Math.abs(t.vx)>.03||Math.abs(t.vz)>.03;if(n&&!n.lifted&&!n.dropped){let l=t.hookPos,c=Math.hypot(l.x-n.x,l.z-n.z);c>.35&&(this.warn=`Crochet d\xE9centr\xE9 de ${String(c.toFixed(1)).replace(".",",")} m : centrez-le au-dessus de la charge avant de lever.`)}if(n&&n.lifted){let l=n.g.position.y-s.supportY(n.x,n.z,.3);this.trialDone||(l>.03&&l<.3&&Math.abs(t.vy)<.01&&!r&&t.swingDeg<2?(this.trialT+=e,this.trialT>1&&(this.trialDone=!0,this.notify("\u2714 Lev\xE9e d'essai faite : \xE9quilibre et frein v\xE9rifi\xE9s.","good"))):l>.5||r&&l>.03?(this.trialDone=!0,this.penalty("no_trial")):this.warn=l<.3&&t.swingDeg>=2?"Lev\xE9e d'essai : attendez que la charge ne balance plus.":"Lev\xE9e d'essai : arr\xEAtez la charge \xE0 environ 10 cm du sol.");let c=r&&this.trialDone;this.episode("low",c&&l<.25,e),this.episode("high",c&&l>2.2&&n.g.position.y>this.obstacleTop(n.x,n.z,8)+1.2,e),this.episode("swing",t.swingDeg>6||this.on.swing&&t.swingDeg>3,e,1),t.swingDeg>4&&t.swingDeg<=6&&(this.warn=`Balancement : ${t.swingDeg.toFixed(1).replace(".",",")}\xB0. Ralentissez doucement.`);for(let h of s.workers){if(h.fallen||h.tagHolder)continue;let u=Math.max(0,Math.abs(n.x-h.x)-n.size[0]/2),f=Math.max(0,Math.abs(n.z-h.z)-n.size[2]/2),m=Math.hypot(u,f);m<.2?this.penalty("over_person"):m<2&&(this.warn="Personne pr\xE8s du trajet de la charge : contournez-la.")}this.episode("fast_near",!!t.cmd.fast&&r&&(this.nearObstacle(n.x,n.z,3)||s.workers.some(h=>!h.tagHolder&&Math.hypot(h.x-n.x,h.z-n.z)<3+n.radius)),e)}else this.on.swing=!1,this.on.low=!1,this.on.high=!1;t.moving?this.idleT=0:(this.idleT+=e,this.idleT>15&&(this.needHorn=!0));let a=Math.abs(t.vx)>.03,o=s.workers.some(l=>!l.fallen);a&&!this.wasBridge&&o&&this.needHorn&&this.hornCheckAt===null&&(this.hornCheckAt=t.time+1.5),this.hornCheckAt!==null&&t.time>=this.hornCheckAt&&(this.needHorn&&this.penalty("no_horn"),this.needHorn=!1,this.hornCheckAt=null),this.wasBridge=a}nearObstacle(e,t,n){return[...this.world.obstacles].some(s=>e>s.minX-n&&e<s.maxX+n&&t>s.minZ-n&&t<s.maxZ+n)}obstacleTop(e,t,n){let s=0;for(let r of this.world.obstacles)e>r.minX-n&&e<r.maxX+n&&t>r.minZ-n&&t<r.maxZ+n&&(s=Math.max(s,r.h));for(let r of this.world.loads)!r.lifted&&Math.hypot(r.x-e,r.z-t)<n&&(s=Math.max(s,r.g.position.y+r.h));return s}};var Ms=(i,e,t)=>Math.hypot(i.x-e.x,i.z-e.z)<t,Yl=i=>!i.moving,tr={extra:0},Vn=(i,e,t=.35)=>Math.abs(i.x-e.x)<e.w/2-t+.3+tr.extra&&Math.abs(i.z-e.z)<e.d/2-t+.3+tr.extra;function O0(i,e,t){let n=i.sim;n.x=e.x,n.z=e.z,n.hookY=e.g.position.y+e.h+e.sling+.01,n.attach(e),n.step(.001),n.hookY=e.g.position.y+e.h+e.sling+t,n.step(.001),i.safety.trialDone=!0}var ui=[{id:"prise",level:"D\xE9butant",title:"Prise en main",img:0,text:"Le crochet est vide. D\xE9placez le pont et le chariot jusqu'aux 3 cibles bleues, en vitesse lente. Arr\xEAtez le crochet au-dessus de chaque cible. Klaxonnez avant de d\xE9placer le pont : un travailleur est dans la trav\xE9e.",goals:["Relier chaque bouton au bon sens (N, S, E, O)","D\xE9marrer et arr\xEAter doucement","Klaxonner avant de d\xE9placer le pont","Faire l'essai de la fin de course haute, \xE0 vide et lentement"],pose:{x:-12,z:0,hookY:6},setup(i){let e=i.world;this.t=[e.target(-4,4,1),e.target(6,-5,2),e.target(14,3,3)],e.worker(2,8.3,{ry:Math.PI}),e.obstacle(0,-2,2.4,1.4,1.6,{label:"machine"})},steps:[{text:"Faites l'essai de la fin de course haute : montez le crochet \xE0 vide, en vitesse lente, jusqu'\xE0 l'arr\xEAt automatique.",hint:"Monter, en vitesse 1. La mont\xE9e s'arr\xEAte seule.",fdc:!0,check(i){return i.sim.fdcHit&&!this.fastClimb},target:null},{text:"Descendez le crochet \xE0 environ 5 m.",check:i=>i.sim.hookY<5.5&&i.sim.hookY>2,target:null},{text:"Klaxonnez, puis amenez le crochet au-dessus de la cible 1. Arr\xEAtez.",check(i){return Ms(i.sim.hookPos,i.ex.t[0],.6)&&Yl(i.sim)&&i.sim.swingDeg<3},target:i=>i.ex.t[0]},{text:"Amenez le crochet au-dessus de la cible 2. Contournez la machine. Arr\xEAtez.",check(i){return Ms(i.sim.hookPos,i.ex.t[1],.6)&&Yl(i.sim)&&i.sim.swingDeg<3},target:i=>i.ex.t[1]},{text:"Amenez le crochet au-dessus de la cible 3. Arr\xEAtez sans balancement.",check(i){return Ms(i.sim.hookPos,i.ex.t[2],.6)&&Yl(i.sim)&&i.sim.swingDeg<2},target:i=>i.ex.t[2]}],tick(i){let e=i.sim.cmd;i.stepIdx===0&&e.hoist>0&&e.fast&&!i.sim.assist&&!this.fastClimb&&(this.fastClimb=!0,i.toast("Essai de la fin de course : montez en vitesse 1. Descendez un peu, puis refaites l'essai.","warn")),e.hoist<0&&(this.fastClimb=!1)}},{id:"caisse",level:"D\xE9butant",title:"Levage d'une caisse",img:1,text:"Une caisse de 800 kg est \xE9lingu\xE9e avec 4 sangles. Centrez le crochet au-dessus de la caisse, faites une lev\xE9e d'essai \xE0 10 cm, puis d\xE9posez la caisse sur les cales de la zone verte. Passez par-dessus le muret de caisses.",goals:["Centrer le crochet avant de lever","Faire la lev\xE9e d'essai \xE0 10 cm","Transporter la charge entre 30 cm et 2 m du sol","D\xE9poser doucement sur les cales"],pose:{x:-10,z:-3,hookY:5},setup(i){let e=i.world;this.load=e.load({kind:"caisse",size:[1.2,1,1.2],mass:800,x:-6,z:2,label:"800 kg"}),this.zone=e.zone(8,-2,2.4,2.4),e.obstacle(1,0,1.2,1.2,7,{kind:"pile",label:"pile de caisses"}),e.worker(-2,8.3,{ry:Math.PI})},steps:[{text:"Klaxonnez. Amenez le crochet au-dessus de la caisse. Descendez-le jusqu'\xE0 ce qu'il touche le dessus de la caisse, puis faites \xE9linguer la charge.",hint:"Quand le bouton \xC9linguer devient jaune, appuyez dessus : l'\xE9lingueur accroche les \xE9lingues au crochet.",check:i=>i.sim.load===i.ex.load,target:i=>i.ex.load},{text:"Montez lentement. Arr\xEAtez la caisse \xE0 environ 10 cm du sol : c'est la lev\xE9e d'essai.",check:i=>i.safety.trialDone,target:null},{text:"Montez la caisse au-dessus du muret, puis transportez-la vers la zone verte.",check:i=>i.ex.load.lifted&&Ms(i.ex.load,i.ex.zone,1.6),target:i=>i.ex.zone},{text:"D\xE9posez la caisse sur les cales, en vitesse lente.",check:i=>!i.ex.load.lifted&&Vn(i.ex.load,i.ex.zone),target:i=>i.ex.zone},{text:"Faites retirer les \xE9lingues, puis montez le crochet au-dessus de la hauteur des t\xEAtes.",check:i=>!i.sim.load&&i.sim.hookY>2.5,target:null}]},{id:"balance",level:"Interm\xE9diaire",title:"Contr\xF4le du balancement",img:2,text:"Un bloc d'acier de 2 000 kg doit traverser un couloir \xE9troit entre 2 machines. Le balancement doit rester sous 4\xB0. D\xE9marrez en vitesse lente, acc\xE9l\xE9rez, puis ralentissez t\xF4t. Pour arr\xEAter un balancement, faites un petit mouvement dans le sens de la charge.",goals:["D\xE9marrer et arr\xEAter sans \xE0-coup","Garder le balancement sous 4\xB0","Ne toucher aucune machine","D\xE9poser dans la zone verte"],pose:{x:-14,z:0,hookY:4.5},setup(i){let e=i.world;this.load=e.load({kind:"bloc",size:[1,.8,1],mass:2e3,x:-14,z:0,label:"2 000 kg",sling:1.4,slingColor:7040885}),e.obstacle(-2,-2.6,8,2.2,2,{label:"machine",color:5073542}),e.obstacle(-2,2.6,8,2.2,2,{label:"machine",color:5073542}),this.zone=e.zone(12,0,2.2,2.2),this.maxSwing=0},steps:[{text:"Faites \xE9linguer le bloc, puis faites la lev\xE9e d'essai \xE0 10 cm.",hint:"Descendez le crochet sur le dessus de la charge. Quand le bouton \xC9linguer devient jaune, appuyez dessus.",check:i=>i.sim.load===i.ex.load&&i.safety.trialDone,target:i=>i.ex.load},{text:"Montez le bloc \xE0 environ 1 m du sol. Traversez le couloir entre les machines, sans les toucher.",check:i=>i.ex.load.lifted&&i.ex.load.x>4,target:i=>({x:4,z:0})},{text:"Arr\xEAtez le bloc au-dessus de la zone verte, sans balancement. D\xE9posez-le.",check:i=>!i.ex.load.lifted&&Vn(i.ex.load,i.ex.zone),target:i=>i.ex.zone}],tick(i){this.maxSwing=Math.max(this.maxSwing,i.sim.swingDeg)}},{id:"personnes",level:"Interm\xE9diaire",title:"Zone de travail occup\xE9e",img:3,text:"Un rouleau d'acier de 2 500 kg doit traverser l'atelier. Deux travailleurs sont \xE0 leur poste, sur le trajet direct. Klaxonnez et contournez les postes : ne passez jamais la charge au-dessus d'une personne.",goals:["Klaxonner avant de d\xE9placer le pont","Contourner les postes de travail","Vitesse lente pr\xE8s des personnes","D\xE9poser dans la zone verte"],pose:{x:-15,z:-4,hookY:4.5},setup(i){let e=i.world;this.load=e.load({kind:"rouleau",size:[1.2,1.2,1],mass:2500,x:-15,z:-4,label:"2 500 kg",sling:1.3,slingColor:7040885}),e.worker(-4,-4,{ry:.4}),e.worker(5,-3.5,{ry:-.6}),e.obstacle(-4,-5.4,1.8,.9,.8,{label:"\xE9tabli",color:6978186}),e.obstacle(5,-5,1.8,.9,.8,{label:"\xE9tabli",color:6978186}),e.barrier([[-6,-2.5],[-2,-2.5]]),e.barrier([[3,-2],[7,-2]]),this.zone=e.zone(15,-4,2.4,2.4)},steps:[{text:"Faites \xE9linguer le rouleau, puis faites la lev\xE9e d'essai.",hint:"Descendez le crochet sur le dessus de la charge. Quand le bouton \xC9linguer devient jaune, appuyez dessus.",check:i=>i.sim.load===i.ex.load&&i.safety.trialDone,target:i=>i.ex.load},{text:"Klaxonnez. Transportez le rouleau par le c\xF4t\xE9 est, loin des postes de travail.",check:i=>i.ex.load.lifted&&i.ex.load.x>9,target:()=>({x:9,z:3})},{text:"D\xE9posez le rouleau dans la zone verte, en vitesse lente.",check:i=>!i.ex.load.lifted&&Vn(i.ex.load,i.ex.zone),target:i=>i.ex.zone}]},{id:"poutre",level:"Avanc\xE9",title:"Poutre longue et c\xE2ble guide",img:4,zoneTol:.6,text:"Une poutre de 6 m (1 200 kg) est \xE9lingu\xE9e avec 2 sangles. Un \xE9lingueur la contr\xF4le avec un c\xE2ble guide, \xE0 distance. D\xE9placez la poutre lentement entre les colonnes et les piles, sans la faire tourner contre un obstacle.",goals:["Mouvements lents et progressifs","Garder la poutre loin des colonnes","Ne jamais passer au-dessus de l'\xE9lingueur","D\xE9poser sur les cales"],pose:{x:-12,z:-5,hookY:5},setup(i){let e=i.world;this.load=e.load({kind:"poutre",size:[6,.4,.3],mass:1200,x:-12,z:-5,label:"1 200 kg",sling:2.4,tag:!0});let t=e.worker(-12,-8.2,{ry:0,helmet:16777215});t.tagHolder=!0,this.load.tagHolder=t,this.holder=t,e.obstacle(-2,-6,1.2,1.8,3,{kind:"pile",label:"pile de caisses"}),e.obstacle(-2,4,1.2,1.8,3,{kind:"pile",label:"pile de caisses"}),this.zone=e.zone(10,-1,6.6,1.6)},steps:[{text:"Faites \xE9linguer la poutre. Faites la lev\xE9e d'essai.",hint:"Descendez le crochet sur le dessus de la charge. Quand le bouton \xC9linguer devient jaune, appuyez dessus.",check:i=>i.sim.load===i.ex.load&&i.safety.trialDone,target:i=>i.ex.load},{text:"Montez la poutre \xE0 environ 50 cm au-dessus des piles (2,3 m du sol), puis transportez-la vers la zone verte.",check:i=>i.ex.load.lifted&&Ms(i.ex.load,i.ex.zone,2),target:i=>i.ex.zone},{text:"D\xE9posez la poutre sur les cales.",check:i=>!i.ex.load.lifted&&Vn(i.ex.load,i.ex.zone,.6),target:i=>i.ex.zone}],tick(i){let e=this.load,t=this.holder;if(e.attached&&!t.fallen){let n=e.x+3.4,s=Math.max(-8.4,e.z-3.2);Math.hypot(n-t.x,s-t.z)>.4&&t.walkTo(n,s,1.2)}}},{id:"capacite",level:"Avanc\xE9",title:"Plaque et charge nominale",img:5,text:"Trois charges attendent. La plaque du pont indique 5 t. Lisez l'\xE9tiquette de chaque charge et additionnez le poids du palonnier, s'il y en a un. D\xE9posez dans la zone verte la seule charge admissible. Une charge trop lourde est une faute grave.",goals:["Lire la plaque de charge nominale","Compter le poids des accessoires","Choisir la charge admissible","La d\xE9poser dans la zone verte"],pose:{x:-8,z:0,hookY:5},setup(i){let e=i.world;e.load({kind:"lourde",size:[1.4,1.1,1.4],mass:6e3,x:-12,z:-4,label:"6 000 kg",sling:1.4,slingColor:7040885}),e.load({kind:"moule",size:[1.6,.9,1.2],mass:4800,accessory:400,x:-12,z:.5,label:"4 800 kg + palonnier 400 kg",sling:1.4,slingColor:7040885}),this.load=e.load({kind:"moule",size:[1.3,.9,1.1],mass:3200,accessory:50,x:-12,z:5,label:"3 200 kg + manilles 50 kg",sling:1.4,slingColor:7040885}),this.zone=e.zone(10,2,2.4,2.4)},steps:[{text:"Choisissez la charge admissible. Faites-la \xE9linguer.",hint:"Descendez le crochet sur le dessus de la charge. Quand le bouton \xC9linguer devient jaune, appuyez dessus.",check:i=>i.sim.load===i.ex.load,target:null},{text:"Faites la lev\xE9e d'essai, puis transportez la charge vers la zone verte.",check:i=>i.sim.load===i.ex.load&&i.ex.load.lifted&&Ms(i.ex.load,i.ex.zone,1.6),target:i=>i.ex.zone},{text:"D\xE9posez la charge sur les cales.",check:i=>!i.ex.load.lifted&&Vn(i.ex.load,i.ex.zone),target:i=>i.ex.zone}]},{id:"libre",level:"Libre",title:"Conduite libre",img:6,free:!0,text:"D\xE9placez librement les charges de l'atelier. Le simulateur v\xE9rifie toutes les r\xE8gles. Pour voir le bilan, ouvrez la pause, puis Voir le bilan.",goals:["Appliquer toutes les r\xE8gles","Inspection, lev\xE9e d'essai, trajet, d\xE9pose"],pose:{x:0,z:0,hookY:5},setup(i){let e=i.world;e.load({kind:"caisse",size:[1.2,1,1.2],mass:800,x:-10,z:4,label:"800 kg"}),e.load({kind:"rouleau",size:[1.2,1.2,1],mass:2500,x:-12,z:-4,label:"2 500 kg",sling:1.3,slingColor:7040885}),e.load({kind:"poutre",size:[6,.4,.3],mass:1200,x:8,z:-5,label:"1 200 kg",sling:2.4}),e.load({kind:"lourde",size:[1.4,1.1,1.4],mass:6e3,x:14,z:5,label:"6 000 kg",sling:1.4,slingColor:7040885}),e.obstacle(0,0,2.4,1.4,2,{label:"machine"}),e.obstacle(-4,-6,1.2,1.8,3,{kind:"pile",label:"pile de caisses"}),e.zone(6,4,2.4,2.4),e.zone(-16,0,2.4,2.4),e.worker(4,-3,{ry:1}),e.worker(-6,8.3,{ry:Math.PI})},steps:[{text:"Conduite libre : toutes les r\xE8gles sont surveill\xE9es. Pause, puis Voir le bilan.",check:()=>!1,target:null}]},{id:"arret",level:"D\xE9butant",title:"Arr\xEAter le balancement",img:2,text:"Le bloc de 1 000 kg est suspendu \xE0 1 m du sol et il balance. Arr\xEAtez le balancement : quand la charge arrive au bout de sa course, faites un petit mouvement dans le m\xEAme sens. Ensuite, d\xE9posez le bloc dans la zone verte.",goals:["Lire le balancement sur le cadran","Suivre la charge par de petits mouvements en vitesse lente","Balancement sous 1,5\xB0","D\xE9poser dans la zone verte"],pose:{x:-6,z:0,hookY:5},setup(i){let e=i.world;this.load=e.load({kind:"bloc",size:[1,.8,1],mass:1e3,x:-6,z:0,label:"1 000 kg",sling:1.4,slingColor:7040885}),this.zone=e.zone(-2,0,2.4,2.4),this.calmT=0,this.kicked=!1,O0(i,this.load,1)},steps:[{text:"Arr\xEAtez le balancement de la charge. Faites de petits mouvements vers le nord ou le sud, en vitesse lente.",hint:"Regardez le cadran Balancement. Quand la charge est au bout de sa course, avancez un peu dans le m\xEAme sens.",check(i){return this.calmT>2},target:null},{text:"Amenez le bloc au-dessus de la zone verte, puis d\xE9posez-le en vitesse lente.",check:i=>!i.ex.load.lifted&&Vn(i.ex.load,i.ex.zone),target:i=>i.ex.zone}],tick(i,e){let t=i.sim;!this.kicked&&this.load.lifted&&(this.kicked=!0,t.thx=6*Math.PI/180,t.wx=0,i.safety.trialDone=!0,i.safety.on.swing=!0),this.calmT=t.swingDeg<1.5&&!t.moving?this.calmT+(e||1/60):0}}];var We=(i,e)=>Object.assign(i.sim.cmd,{bridge:0,trolley:0,hoist:0,fast:!1},e);function Di(i,e,t){let n=i.sim;n.x=e.x,n.z=e.z,n.hookY=e.g.position.y+e.h+e.sling+.01,n.attach(e),n.step(.001),n.hookY=e.g.position.y+e.h+e.sling+t,n.step(.001),i.safety.trialDone=!0}var Mt=[{id:"personne",title:"Charge au-dessus d'un travailleur",icon:"\u26A0",summary:"L'op\xE9rateur d\xE9place la charge en ligne droite au-dessus d'un travailleur.",predict:"Un travailleur est \xE0 son poste, sur le trajet de la charge. Que va-t-il se passer ?",focus:"Observez le trajet de la charge et la position du travailleur.",quiz:{q:"Quel geste pr\xE9vient la chute d'une charge sur un travailleur ?",a:["Contourner le poste, ou attendre que la personne parte","Klaxonner, puis passer au-dessus en vitesse lente","Monter la charge plus haut avant de passer au-dessus","Passer vite pour r\xE9duire le temps au-dessus de lui"],e:"Une sangle peut c\xE9der \xE0 tout moment. Le klaxon avertit, mais il ne prot\xE8ge pas : ne passez jamais une charge au-dessus d'une personne."},lesson:["Ne d\xE9placez jamais une charge au-dessus d'une personne.","Klaxonnez avant de d\xE9placer le pont.","Contournez les postes de travail, ou attendez que la personne s'\xE9loigne."],cam:{pos:[-5,4.4,-8.5],look:[-3,1.6,1]},bad:{dur:14,setup(i){let e=i.world;this.ld=e.load({kind:"caisse",size:[1.2,1,1.2],mass:900,x:-10,z:0,label:"900 kg"}),this.wk=e.worker(-1.5,.3,{ry:Math.PI/2}),e.obstacle(-1.5,1.3,1.6,.9,.7,{label:"\xE9tabli",color:6978186}),Di(i,this.ld,1.6)},script:[{t:.6,do:i=>We(i,{bridge:1,fast:!0})},{when(i){return i.sim.load&&Math.abs(i.sim.load.x- -1.5)<.35},do(i){i.sim.breakSling(1),We(i,{})}}],caps:[[0,"Aucun klaxon. Le pont part en vitesse rapide, en ligne droite."],[5,"La charge passe au-dessus du poste de travail."],[9,"Une sangle c\xE8de : la charge tombe sur le travailleur."]]},good:{dur:30,setup(i){Mt[0].bad.setup.call(this,i)},script:[{t:.3,do:i=>i.sim.horn()},{t:1.2,do:i=>We(i,{trolley:1})},{t:3.2,do:i=>We(i,{trolley:1,fast:!0})},{when(i){return i.sim.z>3.6},do:i=>We(i,{trolley:1})},{when(i){return i.sim.z>4.4},do:i=>We(i,{})},{when(i){return i.sim.z>4.4&&!i.sim.moving&&i.sim.swingDeg<1.5},do:i=>{i.sim.horn(),We(i,{bridge:1})}},{when(i){return i.sim.x>-8.5},do:i=>We(i,{bridge:1,fast:!0})},{when(i){return i.sim.x>3.5},do:i=>We(i,{bridge:1})},{when(i){return i.sim.x>5},do:i=>We(i,{})}],caps:[[0,"Klaxon. Le chariot part en vitesse lente, puis rapide."],[7,"La charge contourne le poste de travail par l'est."],[18,"Personne ne se trouve sous la charge."]]}},{id:"balancement",title:"Arr\xEAt brusque et balancement",icon:"\u2194",summary:"L'op\xE9rateur d\xE9marre en vitesse rapide et arr\xEAte la charge d'un coup, pr\xE8s d'une pile de caisses.",predict:"Le bloc d'acier doit s'arr\xEAter devant une pile de caisses. Que va-t-il se passer ?",focus:"Observez la vitesse du pont au d\xE9part et \xE0 l'arr\xEAt.",quiz:{q:"Quel geste pr\xE9vient le balancement de la charge \xE0 l'arr\xEAt ?",a:["Ralentir t\xF4t, avant la zone de d\xE9pose","Arr\xEAter d'un coup, juste devant la pile","Garder la vitesse rapide jusqu'\xE0 la pile","Inverser le mouvement pour freiner la charge"],e:"Apr\xE8s un arr\xEAt brusque, la charge continue sur sa lanc\xE9e. D\xE9marrez en vitesse lente et ralentissez t\xF4t : la charge reste sous le crochet."},lesson:["D\xE9marrez en vitesse lente, puis acc\xE9l\xE9rez.","Ralentissez t\xF4t, avant la zone de d\xE9pose.","Pour arr\xEAter le balancement, faites un petit mouvement dans le sens de la charge."],cam:{pos:[-7.5,3.2,8],look:[-6,1.5,0]},bad:{dur:13,setup(i){let e=i.world;this.ld=e.load({kind:"bloc",size:[1,.8,1],mass:2e3,x:-13,z:0,label:"2 000 kg",sling:1.4,slingColor:7040885}),e.obstacle(-3.6,0,1.2,2.4,2.4,{kind:"pile",label:"pile de caisses"}),this.wk=e.worker(-3,3.2,{ry:-1.8}),Di(i,this.ld,.6)},script:[{t:.5,do:i=>We(i,{bridge:1,fast:!0})},{when(i){return i.sim.x>-6.6},do(i){We(i,{}),i.sim.setEstop(!0)}}],caps:[[0,"D\xE9marrage direct en vitesse rapide."],[5,"Arr\xEAt d'un coup, pr\xE8s de la pile."],[7,"La charge continue sur sa lanc\xE9e et frappe la pile."]]},good:{dur:24,setup(i){Mt[1].bad.setup.call(this,i)},script:[{t:.5,do:i=>We(i,{bridge:1})},{t:3,do:i=>We(i,{bridge:1,fast:!0})},{when(i){return i.sim.x>-9.4},do:i=>We(i,{bridge:1})},{when(i){return i.sim.x>-7.4},do:i=>We(i,{})},{when(i){return!i.sim.moving&&i.sim.thx>.02},do:i=>We(i,{bridge:1})},{when(i){return i.sim.vx>.12},do:i=>We(i,{})}],caps:[[0,"D\xE9marrage en vitesse lente, puis rapide."],[8,"Ralentissement t\xF4t, avant la pile."],[13,"Un petit mouvement dans le sens de la charge arr\xEAte le balancement."]]}},{id:"biais",title:"Lev\xE9e en biais",icon:"\u2197",summary:"L'op\xE9rateur l\xE8ve la charge sans centrer le crochet au-dessus.",predict:"Le crochet n'est pas au-dessus de la caisse. L'\xE9lingueur se tient du m\xEAme c\xF4t\xE9 que le crochet. Que va-t-il se passer ?",focus:"Observez la position du crochet par rapport au centre de la caisse.",quiz:{q:"Quel geste pr\xE9vient le d\xE9part en balancier de la charge au d\xE9collage ?",a:["Centrer le crochet au-dessus de la charge","Lever vite pour d\xE9coller la charge d'un coup","Faire retenir la charge par l'\xE9lingueur","Tirer la charge vers le crochet avec le palan"],e:"Si le crochet n'est pas au-dessus du centre, la charge part en balancier au d\xE9collage. Centrez le crochet, faites une lev\xE9e d'essai \xE0 10 cm et tenez-vous loin de la charge."},lesson:["Placez le crochet \xE0 la verticale du centre de gravit\xE9.","Faites une lev\xE9e d'essai \xE0 10 cm du sol.","Tenez-vous loin de la charge au d\xE9collage."],cam:{pos:[-1,2.4,7],look:[-1,1.2,0]},bad:{dur:12,setup(i){let e=i.world;this.ld=e.load({kind:"caisse",size:[1.2,1,1.2],mass:1e3,x:1.2,z:0,label:"1 000 kg",sling:1.8}),this.wk=e.worker(-2.7,.5,{ry:Math.PI/2});let t=i.sim;t.x=-1.2,t.z=0,t.hookY=this.ld.hookYWhenTaut()-.3,t.attach(this.ld)},script:[{t:.8,do:i=>We(i,{hoist:1,fast:!0})},{t:4.2,do:i=>We(i,{})}],caps:[[0,"Le crochet est \xE0 2,4 m de la caisse. Mont\xE9e en vitesse rapide."],[3,"Au d\xE9collage, la caisse part en balancier."],[5,"Elle frappe l'\xE9lingueur."]]},good:{dur:16,setup(i){Mt[2].bad.setup.call(this,i),this.wk.g.position.set(-2.7,0,3.4)},script:[{t:.5,do:i=>We(i,{bridge:1})},{when(i){return i.sim.x>1.1},do:i=>We(i,{})},{when(i){return i.sim.x>1.1&&!i.sim.moving},do:i=>We(i,{hoist:1})},{when(i){return i.sim.load&&i.sim.load.lifted&&i.sim.load.g.position.y>.1},do:i=>We(i,{})}],caps:[[0,"Le pont avance lentement : le crochet se place au-dessus du centre de la caisse."],[6,"L'\xE9lingueur se tient loin. Lev\xE9e d'essai \xE0 10 cm."],[11,"La caisse d\xE9colle \xE0 la verticale, sans balancement."]]}},{id:"angle",title:"Angle des \xE9lingues trop petit",icon:"\u2220",summary:"L'op\xE9rateur l\xE8ve une poutre longue avec des \xE9lingues trop courtes, \xE0 un angle de 18\xB0.",predict:"Les \xE9lingues sont courtes : elles font un angle de 18\xB0 avec la poutre. Que va-t-il se passer ?",focus:"Observez l'angle entre les \xE9lingues et la poutre.",quiz:{q:"Quel geste pr\xE9vient la rupture d'une \xE9lingue trop \xE0 plat ?",a:["Prendre des \xE9lingues plus longues ou un palonnier","Prendre des \xE9lingues plus courtes pour lever plus haut","Lever plus lentement pour r\xE9duire la force","Prot\xE9ger les coins de la poutre avec des cales"],e:"\xC0 18\xB0, la force dans chaque \xE9lingue est multipli\xE9e par 3,2. Des \xE9lingues plus longues ou un palonnier donnent un angle de 60\xB0 ou plus. La vitesse ne change pas cette force."},lesson:["Gardez un angle d'au moins 60\xB0 entre l'\xE9lingue et l'horizontale.","\xC0 30\xB0, chaque \xE9lingue porte toute la charge.","Pour une charge longue, utilisez des \xE9lingues plus longues ou un palonnier."],cam:{pos:[3,2.8,8],look:[0,2,0]},bad:{dur:12,setup(i){this.ld=i.world.load({kind:"poutre",size:[6,.4,.3],mass:1500,x:0,z:0,label:"1 500 kg",sling:.6}),i.world.worker(4.5,3.5,{ry:-2.2}),Di(i,this.ld,.05)},script:[{t:.5,do:i=>We(i,{hoist:1})},{t:3,do:i=>We(i,{hoist:1,fast:!0})},{when(i){return i.sim.load&&i.sim.load.g.position.y>.9},do(i){We(i,{}),i.sim.breakSling(1)}}],caps:[[0,"Angle de 18\xB0 : la force dans chaque \xE9lingue est multipli\xE9e par 3,2."],[3,"La sangle d\xE9passe sa charge nominale."],[6,"Elle c\xE8de : la poutre tombe."]]},good:{dur:12,setup(i){this.ld=i.world.load({kind:"poutre",size:[6,.4,.3],mass:1500,x:0,z:0,label:"1 500 kg",sling:3.1}),i.world.worker(4.5,3.5,{ry:-2.2}),Di(i,this.ld,.05)},script:[{t:.5,do:i=>We(i,{hoist:1})},{when(i){return i.sim.load&&i.sim.load.g.position.y>1.2},do:i=>We(i,{})}],caps:[[0,"\xC9lingues plus longues : angle de 60\xB0."],[4,"La force dans chaque \xE9lingue est multipli\xE9e par 1,15 seulement."],[8,"La poutre monte sans danger."]]}},{id:"fdc",title:"Fin de course d\xE9fectueuse",icon:"\u2912",summary:"L'op\xE9rateur monte la charge sans regarder, avec une fin de course qui ne fonctionne pas.",predict:"La fin de course haute ne fonctionne pas. L'op\xE9rateur monte la charge et regarde ailleurs. Que va-t-il se passer ?",focus:"Observez la distance entre le bloc-crochet et le tambour.",quiz:{q:"Quel geste pr\xE9vient le choc du bloc-crochet contre le tambour ?",a:["Essayer la fin de course \xE0 vide, au d\xE9but du quart","Monter jusqu'\xE0 la fin de course \xE0 chaque levage","Monter en vitesse rapide pour finir la lev\xE9e plus t\xF4t","Regarder la charge seulement au d\xE9but de la mont\xE9e"],e:"L'essai \xE0 vide trouve une fin de course d\xE9fectueuse avant le levage. Ensuite, regardez le crochet et arr\xEAtez toujours la mont\xE9e vous-m\xEAme."},lesson:["Faites l'essai de la fin de course au d\xE9but du quart, \xE0 vide et lentement.","Si elle ne fonctionne pas, retirez le pont du service.","Arr\xEAtez toujours la mont\xE9e avant la fin de course."],cam:{pos:[5,3,7],look:[0,4.5,0]},bad:{dur:16,setup(i){this.ld=i.world.load({kind:"caisse",size:[1.2,1,1.2],mass:700,x:0,z:0,label:"700 kg",sling:1.4}),i.world.worker(4,3,{ry:-2}),Di(i,this.ld,3.8),i.sim.fdcWorking=!1},script:[{t:.5,do:i=>We(i,{hoist:1,fast:!0})}],caps:[[0,"La mont\xE9e continue en vitesse rapide."],[5.5,"La fin de course ne coupe pas la mont\xE9e."],[8.6,"Le bloc-crochet frappe le tambour : le c\xE2ble se rompt."]]},good:{dur:16,setup(i){i.world.worker(4,3,{ry:-2});let e=i.sim;e.x=0,e.z=0,e.hookY=5.5,i.safety.fdcAllowed=!0},script:[{t:.5,do:i=>We(i,{hoist:1})},{when(i){return i.sim.fdcHit},do:i=>We(i,{})},{t:9,do:i=>We(i,{hoist:-1})},{t:12,do:i=>We(i,{})}],caps:[[0,"Au d\xE9but du quart : essai de la fin de course, \xE0 vide et en vitesse lente."],[6,"La mont\xE9e s'arr\xEAte seule : la fin de course fonctionne."],[10,"Pendant le travail, l'op\xE9rateur arr\xEAte toujours la mont\xE9e avant."]]}},{id:"mains",title:"Charge guid\xE9e avec les mains",icon:"\u270B",summary:"Un travailleur guide une poutre avec les mains, entre la charge et une colonne.",predict:"Un travailleur tient la poutre avec les mains, pr\xE8s d'une colonne. Que va-t-il se passer ?",focus:"Observez l'espace entre la poutre, le travailleur et la colonne.",quiz:{q:"Quel geste pr\xE9vient l'\xE9crasement entre la charge et une colonne ?",a:["Guider la charge avec un c\xE2ble guide, \xE0 distance","Guider la charge avec des gants, \xE0 deux mains","Se placer entre la charge et la colonne pour la freiner","Pousser la charge avec le pied quand elle approche"],e:"La charge balance et peut coincer une personne contre un obstacle. Le c\xE2ble guide garde la personne loin de la charge."},lesson:["Ne guidez jamais une charge avec les mains.","Utilisez un c\xE2ble guide, \xE0 distance de la charge.","Ne vous placez jamais entre la charge et un obstacle."],cam:{pos:[5,3,.5],look:[-3,1.3,8]},bad:{dur:12,setup(i){this.ld=i.world.load({kind:"poutre",size:[6,.4,.3],mass:1200,x:-3,z:6.4,label:"1 200 kg",sling:2.4}),this.wk=i.world.worker(-3,6.9,{ry:Math.PI}),this.wk.ghost=!0,Di(i,this.ld,.8)},script:[{t:.5,do:i=>We(i,{trolley:1,fast:!0})},{t:3.2,do:i=>We(i,{})},{when(i){return i.sim.load&&i.sim.load.z>8.1},do(i){Mt[5].bad.wk.fall(-1)}}],tick(i){let e=this.ld,t=this.wk;!t.fallen&&e&&(t.g.position.z=Math.min(9,e.z+.5))},caps:[[0,"Le travailleur tient la poutre avec les mains."],[3,"Le chariot avance vers la colonne."],[5,"La poutre balance : le travailleur est coinc\xE9 contre la colonne."]]},good:{dur:12,setup(i){this.ld=i.world.load({kind:"poutre",size:[6,.4,.3],mass:1200,x:-3,z:5.4,label:"1 200 kg",sling:2.4,tag:!0}),this.wk=i.world.worker(3.2,7.8,{ry:-2,helmet:16777215}),this.wk.tagHolder=!0,this.ld.tagHolder=this.wk,Di(i,this.ld,.8)},script:[{t:.5,do:i=>We(i,{trolley:1})},{t:5,do:i=>We(i,{})}],caps:[[0,"Le travailleur tient un c\xE2ble guide, \xE0 4 m de la poutre."],[4,"Vitesse lente : la poutre ne balance presque pas."],[8,"Personne ne se trouve entre la charge et la colonne."]]}}];var Gn=[{tab:"home",n:0,title:"Accueil",icon:"accueil",goal:"Situer la formation",lead:""},{tab:"theory",n:1,title:"S\xE9curit\xE9",icon:"securite",goal:"Reconna\xEEtre les risques",lead:"Objectif : reconna\xEEtre les situations \xE0 risque du levage et appliquer les r\xE8gles de pr\xE9vention.",voice:"\xC9tape 1 : la s\xE9curit\xE9. Objectif : reconna\xEEtre les situations \xE0 risque du levage, et appliquer les r\xE8gles de pr\xE9vention. Chaque vignette pr\xE9sente un risque, avec une image. Regardez l'image : elle montre ce qui se passe."},{tab:"discover",n:2,title:"Le pont roulant",icon:"pont",goal:"Conna\xEEtre ses pi\xE8ces",lead:"Objectif : nommer les pi\xE8ces essentielles du pont roulant et savoir \xE0 quoi elles servent.",voice:"\xC9tape 2 : le pont roulant. Objectif : nommer les pi\xE8ces du pont roulant, et savoir \xE0 quoi elles servent. Choisissez une pi\xE8ce dans la liste : elle s'allume sur le pont. Pour chaque pi\xE8ce marqu\xE9e d'une \xE9toile, retenez son r\xF4le et la r\xE8gle de s\xE9curit\xE9 qui va avec."},{tab:"demo",n:3,title:"Pr\xE9vention",icon:"demos",goal:"Retenir les bons gestes",lead:"Objectif : reconna\xEEtre une situation \xE0 risque dans des sc\xE8nes r\xE9elles et retenir le geste s\xE9curitaire.",voice:"\xC9tape 3 : la pr\xE9vention. Chaque film reconstitue une situation de travail r\xE9elle. Le film montre d'abord la pratique \xE0 risque, puis la m\xEAme sc\xE8ne au ralenti, puis la bonne pratique. Avant chaque film, demandez-vous : quel est le risque ?"},{tab:"synth",n:4,title:"R\xE9vision",icon:"synthese",goal:"R\xE9viser et se pr\xE9parer",lead:"Objectif : r\xE9viser toute la mati\xE8re et retenir les r\xE8gles d'or avant la pratique. Seuil de r\xE9ussite : 80 %.",voice:"\xC9tape 4 : la r\xE9vision. Faites le quiz de r\xE9vision. Ensuite, relisez les dix r\xE8gles d'or. V\xE9rifiez si vous \xEAtes pr\xEAt, et voyez la suite : la pratique sur un vrai pont roulant, avec votre instructeur."},{tab:"ex",n:5,title:"Conduite",icon:"conduite",practice:!0,goal:"Appliquer les r\xE8gles",lead:"Objectif : man\u0153uvrer le pont roulant selon les r\xE8gles, de l'inspection \xE0 la d\xE9pose de la charge.",voice:"La conduite. Chaque exercice commence par l'inspection avant utilisation. Pendant l'exercice, le simulateur surveille les r\xE8gles de s\xE9curit\xE9. Un bilan s'affiche \xE0 la fin."}],Zl=[{id:"decouvre",t:"Je d\xE9couvre",d:"Je n'ai jamais utilis\xE9 de pont roulant.",path:"Faites les \xE9tapes dans l'ordre. Chaque \xE9tape s'ouvre quand la pr\xE9c\xE9dente est termin\xE9e.",start:"Commencer l'\xE9tape 1"},{id:"connais",t:"Je connais d\xE9j\xE0",d:"J'ai d\xE9j\xE0 utilis\xE9 un pont roulant.",path:"Chaque \xE9tape commence par son quiz. Si vous r\xE9ussissez le quiz (80 %), l'\xE9tape est termin\xE9e. Sinon, lisez l'\xE9tape, puis refaites le quiz.",start:"Faire le quiz de l'\xE9tape 1"},{id:"experimente",t:"Je suis exp\xE9riment\xE9",d:"J'utilise un pont roulant depuis plusieurs ann\xE9es.",path:"Faites d'abord le test de positionnement sur toute la mati\xE8re (15 questions). Si vous le r\xE9ussissez (80 %), toutes les \xE9tapes et la conduite s'ouvrent.",start:"Faire le test de positionnement"},{id:"enseignant",t:"Je suis enseignant",d:"J'anime la formation en classe.",path:"Toutes les \xE9tapes sont ouvertes. Les outils de l'animateur sont dans le menu \u2699.",start:"Ouvrir l'\xE9tape 1"}],Jl=i=>Zl.find(e=>e.id===i)||null,su=4,Ss=i=>Gn.find(e=>e.tab===i),_a="Bienvenue dans la formation sur l'utilisation s\xE9curitaire du pont roulant. Une charge suspendue est une \xE9nergie en attente : si elle tombe ou si elle balance, elle blesse. La formation pr\xE9sente les r\xE8gles de s\xE9curit\xE9, les pi\xE8ces du pont roulant, des situations r\xE9elles reconstitu\xE9es et une r\xE9vision. Ensuite, le simulateur permet de pratiquer sans danger.",on=[{t:"Cadre l\xE9gal (Qu\xE9bec)",w:"Loi",d:"Si vous n'\xEAtes pas form\xE9, vous ne voyez pas les **dangers**. C'est pourquoi la loi vous oblige \xE0 suivre une **formation** avant d'utiliser un pont roulant.",p:["Un instructeur doit vous donner une formation **th\xE9orique et pratique** (RSST, art. 254.1).","Vous apprenez \xE0 **v\xE9rifier le pont** et les \xE9lingues, et \xE0 suivre les **r\xE8gles de s\xE9curit\xE9**.","La norme **CSA B167** donne les r\xE8gles pour construire, v\xE9rifier, r\xE9parer et utiliser un pont roulant (CSA B167, \xE9dition en vigueur).","Votre employeur a aussi ses **propres r\xE8gles** : o\xF9 lever, qui fait les signaux, quelles \xE9lingues utiliser. Suivez-les."],img:"Trois exigences : \xEAtre form\xE9, v\xE9rifier le pont \xE0 chaque quart, suivre la norme CSA B167."},{t:"Charge nominale",w:"Capacit\xE9",d:"Une charge trop lourde peut **casser le c\xE2ble** ou une \xE9lingue. La charge tombe d'un coup.",p:["La **charge nominale** est le poids maximal que le pont peut lever. Elle est \xE9crite sur la **plaque** du pont. Ne la d\xE9passez jamais.","Additionnez le poids de la charge **et** le poids des \xE9lingues, des manilles et du palonnier.","Chaque \xE9lingue a une **\xE9tiquette** avec son poids maximal. Pas d'\xE9tiquette ou \xE9tiquette illisible : n'utilisez pas l'\xE9lingue.","Vous ne connaissez pas le poids ? **Ne levez pas.** Cherchez le poids sur le bon de livraison ou sur la pi\xE8ce.","Certains ponts ont un **limiteur de charge**. Il prot\xE8ge le pont, mais il ne sert pas \xE0 peser la charge."],img:"Pont de 5 t : 4,2 t + 0,1 t d'accessoires, c'est permis. 6 t, c'est trop lourd."},{t:"\xC9lingage et angle des \xE9lingues",w:"\xC9lingage",d:"Plus les \xE9lingues sont **\xE0 plat**, plus elles forcent. \xC0 30\xB0, chaque \xE9lingue porte **tout le poids** de la charge.",p:["Gardez les \xE9lingues **bien droites** : au moins **60\xB0** avec le dessus de la charge. Sous **30\xB0**, ne levez pas.","\xC0 60\xB0, chaque \xE9lingue force un peu plus (\xD7 **1,15**). \xC0 45\xB0, \xD7 **1,41**. \xC0 30\xB0, \xD7 **2**.","Le **type d'\xE9lingage** change la charge nominale de l'\xE9lingue : **vertical**, **n\u0153ud coulant** ou **panier**. En n\u0153ud coulant, elle est plus basse. Lisez l'\xE9tiquette.","Mettez des **protections** sur les coins coupants de la charge.","Ne faites **jamais de n\u0153ud** dans une \xE9lingue. Ne la r\xE9parez pas vous-m\xEAme."],img:"M\xEAme charge, 2 \xE9lingues. Plus les \xE9lingues sont \xE0 plat, plus elles forcent."},{t:"Centre de gravit\xE9 et crochet",w:"\xC9quilibre",d:"Si le crochet n'est pas **juste au-dessus du centre** de la charge, la charge **penche** quand elle quitte le sol. Elle peut glisser des \xE9lingues.",p:["Placez le **crochet juste au-dessus du centre** de la charge.","Montez la charge de **10 cm** seulement, puis arr\xEAtez. V\xE9rifiez qu'elle reste droite et que les \xE9lingues tiennent.","Ne tirez **jamais** une charge de c\xF4t\xE9. Ne la tra\xEEnez pas sur le plancher.","Accrochez l'\xE9lingue **au fond du crochet**, pas sur la pointe. Le **linguet** (la petite barri\xE8re) doit \xEAtre ferm\xE9."],img:"Crochet au-dessus du centre (point jaune) : la charge reste droite. Crochet \xE0 c\xF4t\xE9 : la charge penche."},{t:"Balancement de la charge",w:"Balancement",d:"Si vous partez ou arr\xEAtez **trop vite**, la charge **se balance**. Elle peut frapper une personne ou un objet.",p:["Partez et arr\xEAtez **doucement**. Allez **lentement** pr\xE8s des obstacles et pour d\xE9poser la charge.","Pour arr\xEAter le balancement, faites un **petit mouvement** dans le **m\xEAme sens** que la charge.","Pour une charge longue, l'\xE9lingueur la guide avec un **c\xE2ble guide**, de loin. Ne guidez jamais une charge avec vos mains.","Attendez que le pont soit **arr\xEAt\xE9** avant de changer de direction.","Avec la bo\xEEte de commande, **marchez \xE0 c\xF4t\xE9** de la charge, **jamais dessous ni \xE0 reculons**. Gardez une voie libre pour vous retirer."],img:"Le chariot part d'un coup : la charge reste en arri\xE8re, puis elle se balance."},{t:"Zone de levage et personnes",w:"Personnes",d:"Une charge suspendue peut **tomber** \xE0 tout moment. Si quelqu'un est dessous, il peut **mourir**.",p:["Ne passez **jamais une charge au-dessus d'une personne**. Faites le tour.","Mettez des **c\xF4nes ou un ruban** autour de la zone. Personne ne passe sous la charge.","**Klaxonnez** avant de d\xE9placer le pont pr\xE8s des travailleurs.","Transportez la charge **le plus bas possible**, juste assez haut pour passer au-dessus des obstacles.","Ne laissez **jamais** une charge suspendue sans surveillance.","**Ne montez jamais** sur la charge ou sur le crochet. Le pont roulant ne l\xE8ve **pas de personnes**."],img:"La charge (pointill\xE9) fait le tour du poste de travail. Personne n'est sous la charge."},{t:"Communication et signaux",w:"Signaux",d:"Si vous comprenez mal un signal, vous faites le **mauvais mouvement**. La charge peut frapper l'\xE9lingueur.",p:["Si vous ne voyez pas bien la charge, un **signaleur** vous guide. Le signaleur est la personne d\xE9sign\xE9e pour donner les signaux.","Utilisez les **signaux \xE0 bras officiels**. Seul le signaleur donne les signaux de mouvement.","**Tout le monde** peut donner le signal d'**arr\xEAt d'urgence**. Arr\xEAtez tout de suite.","Un signal n'est **pas clair** ? Arr\xEAtez et demandez de le refaire."],img:"Les signaux \xE0 bras : monter, descendre, d\xE9placer le pont, d\xE9placer le chariot, arr\xEAt, arr\xEAt d'urgence."},{t:"Inspection et fin de course",w:"Inspection",d:"Un c\xE2ble us\xE9, un crochet ouvert ou un frein faible **cassent sans avertir**.",p:["**V\xE9rifiez** le pont et les \xE9lingues **au d\xE9but de chaque quart**.","Essayez \xE0 vide et lentement : l'**arr\xEAt d'urgence**, le **frein**, le **klaxon** et la **fin de course haute**.","La **fin de course haute** arr\xEAte le crochet avant qu'il frappe le haut du pont. C'est une s\xE9curit\xE9 : ne vous en servez pas pour arr\xEAter.","Un probl\xE8me ? **N'utilisez pas** le pont. Mettez une \xE9tiquette et avertissez votre superviseur.","Une personne qualifi\xE9e fait aussi l'**inspection p\xE9riodique** du pont. Elle note les r\xE9sultats dans le **registre** (CSA B167)."],img:"\xC0 v\xE9rifier : c\xE2ble, crochet et linguet, \xE9lingues, bo\xEEte de commande, arr\xEAt d'urgence, fin de course."},{t:"\xC9nergie et cadenassage",w:"\xC9nergie",d:"Pendant un entretien ou une r\xE9paration, si le pont **d\xE9marre**, il peut \xE9craser le travailleur. Les **barres collectrices** du pont sont sous tension.",p:["Avant un **entretien**, une **r\xE9paration** ou un **d\xE9blocage**, il faut **cadenasser** le pont (RSST, art. 188.1 \xE0 188.13).","Coupez le courant avec le **sectionneur principal** et mettez votre **cadenas personnel**.","Ne montez jamais sur le pont sans permission. Restez **loin des barres collectrices**.","**Panne de courant** avec une charge en l'air ? Rel\xE2chez tous les boutons. Faites d\xE9gager la zone sous la charge. Restez pr\xE8s de la charge.","\xC0 la fin du quart, **d\xE9posez la charge**, montez le crochet plus haut que les t\xEAtes et coupez le courant."],img:"Sectionneur principal coup\xE9 et cadenass\xE9 : le pont ne peut pas d\xE9marrer pendant l'entretien."}],ws=[{id:"monter",t:"Monter",d:"L'avant-bras est vertical, l'index pointe vers le haut. La main fait de petits cercles."},{id:"descendre",t:"Descendre",d:"Le bras est tendu vers le bas, l'index pointe vers le sol. La main fait de petits cercles."},{id:"pont",t:"D\xE9placer le pont",d:"Le bras est tendu vers l'avant, la main ouverte et un peu lev\xE9e. La main pousse dans le sens du d\xE9placement."},{id:"chariot",t:"D\xE9placer le chariot",d:"La paume est vers le haut, les doigts sont ferm\xE9s. Le pouce indique le sens du d\xE9placement."},{id:"arret",t:"Arr\xEAt",d:"Le bras est tendu, la paume vers le bas. Le bras bouge de gauche \xE0 droite."},{id:"urgence",t:"Arr\xEAt d'urgence",d:"Les 2 bras sont tendus, les paumes vers le bas. Les bras bougent vite de gauche \xE0 droite."},{id:"lentement",t:"Lentement",d:"Une main donne le signal du mouvement. L'autre main reste immobile devant la premi\xE8re."}],nr=["Vue d'ensemble","Structure","Chariot et palan","Commandes et s\xE9curit\xE9","Accessoires de levage"],st=[{id:"pont",g:0,s:!0,n:"Pont roulant (vue d'ensemble)",d:"Le pont roulant l\xE8ve et d\xE9place des charges dans un b\xE2timent. Il se d\xE9place sur 2 rails fix\xE9s en hauteur. Il fait 3 mouvements : le pont, le chariot et le levage.",r:"Le pont roulant couvre toute la zone de travail : la charge peut passer au-dessus de n'importe quel poste. Planifiez le trajet avant de lever."},{id:"chemin",g:0,s:!1,n:"Chemin de roulement",d:"Les 2 poutres fix\xE9es aux colonnes du b\xE2timent portent les rails. Le pont roule sur ces rails, sur toute la longueur de la trav\xE9e.",r:"Ne rangez rien sur le chemin de roulement. Un objet peut tomber quand le pont passe."},{id:"poutre",g:1,s:!0,n:"Poutres principales",d:"Les 2 poutres principales traversent la trav\xE9e. Elles portent le chariot et la charge. La plaque, sur une poutre, indique la charge nominale.",r:"Ne d\xE9passez jamais la charge nominale du pont. Une surcharge peut d\xE9former la structure."},{id:"sommier",g:1,s:!0,n:"Sommiers",d:"Les sommiers sont aux 2 extr\xE9mit\xE9s des poutres principales. Ils portent les galets qui roulent sur les rails.",r:"Un bruit anormal ou un pont qui se met en travers indique un probl\xE8me de galet. Arr\xEAtez et avisez."},{id:"galets",g:1,s:!1,n:"Galets de roulement",d:"Les galets roulent sur les rails du chemin de roulement. Un moteur et un frein entra\xEEnent le pont.",r:"Le pont prend une distance pour s'arr\xEAter. Anticipez l'arr\xEAt, surtout avec une charge lourde."},{id:"butoirs",g:1,s:!0,n:"Butoirs et arr\xEAts de fin de voie",d:"Les butoirs amortissent le choc en fin de course. Les arr\xEAts emp\xEAchent le pont et le chariot de sortir des rails.",r:"Ne frappez pas les butoirs volontairement. Ralentissez en vitesse lente pr\xE8s des extr\xE9mit\xE9s."},{id:"marques",g:1,s:!0,n:"Marques de direction",d:"Les lettres N, S, E et O sur le pont et au sol indiquent le sens des mouvements. Elles correspondent aux boutons de la bo\xEEte de commande.",r:"Avant de bouger, v\xE9rifiez la marque de direction. Un bouton mal choisi envoie la charge dans le mauvais sens."},{id:"chariot",g:2,s:!0,n:"Chariot",d:"Le chariot porte le palan. Il roule sur les poutres principales, d'un c\xF4t\xE9 \xE0 l'autre de la trav\xE9e.",r:"Le mouvement du chariot fait balancer la charge comme le mouvement du pont. D\xE9marrez doucement."},{id:"palan",g:2,s:!0,n:"Palan",d:"Le palan monte et descend la charge. Il comprend le moteur de levage, le r\xE9ducteur, le tambour et le frein.",r:"Faites une lev\xE9e d'essai \xE0 10 cm : le frein du palan doit retenir la charge sans glisser."},{id:"tambour",g:2,s:!0,n:"Tambour",d:"Le tambour enroule le c\xE2ble de levage dans des rainures. Il tourne dans un sens pour monter, dans l'autre pour descendre.",r:"Gardez au moins 2 tours de c\xE2ble sur le tambour quand le crochet est au plus bas."},{id:"cable",g:2,s:!0,n:"C\xE2ble de levage",d:"Le c\xE2ble d'acier relie le tambour au bloc-crochet. Il passe dans les poulies plusieurs fois : c'est le mouflage.",r:"Si le c\xE2ble a des fils cass\xE9s, un \xE9crasement, une boucle ou de la rouille, n'utilisez pas le pont."},{id:"bloc",g:2,s:!0,n:"Bloc-crochet",d:"Le bloc-crochet porte les poulies et le crochet. Son poids garde le c\xE2ble tendu \xE0 vide.",r:"Ne laissez pas le bloc-crochet frapper une personne. \xC0 vide, il balance aussi."},{id:"crochet",g:2,s:!0,n:"Crochet",d:"Le crochet re\xE7oit les \xE9lingues. Il pivote pour orienter la charge.",r:"Un crochet ouvert ou tordu est retir\xE9 du service. Placez la charge au fond du crochet, jamais sur la pointe."},{id:"linguet",g:2,s:!0,n:"Linguet de s\xE9curit\xE9",d:"Le linguet ferme l'ouverture du crochet. Il emp\xEAche les \xE9lingues de sortir du crochet.",r:"Si le linguet est absent, bloqu\xE9 ouvert ou cass\xE9, n'utilisez pas le crochet."},{id:"fdc",g:2,s:!0,n:"Fin de course haute",d:"L'interrupteur de fin de course arr\xEAte la mont\xE9e avant que le bloc-crochet touche le tambour.",r:"Faites l'essai au d\xE9but du quart, \xE0 vide et lentement. Ne l'utilisez jamais comme arr\xEAt normal."},{id:"boite",g:3,s:!0,n:"Bo\xEEte de commande",d:"La bo\xEEte de commande suspendue porte les boutons des mouvements, le klaxon et l'arr\xEAt d'urgence. Un premier cran donne la vitesse lente, un deuxi\xE8me la vitesse rapide.",r:"Si vous rel\xE2chez un bouton, le mouvement s'arr\xEAte. Ne bloquez jamais un bouton."},{id:"urgence",g:3,s:!0,n:"Bouton d'arr\xEAt d'urgence",d:"Le bouton rouge en forme de champignon coupe tous les mouvements. Tournez-le pour le r\xE9armer.",r:"Faites l'essai au d\xE9but du quart. En cas de doute, appuyez."},{id:"sectionneur",g:3,s:!0,n:"Sectionneur principal",d:"Le sectionneur, au mur, coupe l'alimentation \xE9lectrique du pont roulant.",r:"Pour l'entretien, ouvrez-le et cadenassez-le. Chaque travailleur pose son propre cadenas."},{id:"plaque",g:3,s:!0,n:"Plaque de charge nominale",d:"La plaque indique la charge maximale que le pont peut lever. Elle est lisible du sol.",r:"Le poids de la charge et des accessoires ne d\xE9passe jamais cette valeur."},{id:"klaxon",g:3,s:!1,n:"Klaxon",d:"Le klaxon avertit les personnes avant et pendant un mouvement.",r:"Klaxonnez avant de d\xE9placer le pont pr\xE8s des travailleurs."},{id:"gyrophare",g:3,s:!1,n:"Gyrophare et point lumineux",d:"Le gyrophare tourne pendant les mouvements. Le point lumineux au sol montre o\xF9 se trouve la charge.",r:"Le point lumineux n'enl\xE8ve pas l'obligation de regarder la charge pendant tout le trajet."},{id:"feston",g:3,s:!1,n:"Feston",d:"Les c\xE2bles \xE9lectriques souples suspendus \xE0 des chariots alimentent le palan et la bo\xEEte de commande.",r:"Ne tirez pas sur le c\xE2ble de la bo\xEEte de commande. Tenez la bo\xEEte, pas son c\xE2ble."},{id:"collecteur",g:3,s:!1,n:"Barres collectrices",d:"Les barres le long du chemin de roulement am\xE8nent le courant au pont.",r:"Les barres sont sous tension. Ne vous en approchez pas sans cadenassage."},{id:"elingue",g:4,s:!0,n:"\xC9lingue en sangle",d:"La sangle en polyester entoure la charge. Elle ne raye pas les surfaces. Une \xE9tiquette indique sa charge nominale.",r:"Si la sangle a une coupure, une br\xFBlure ou une \xE9tiquette illisible, retirez-la du service."},{id:"chaine",g:4,s:!1,n:"\xC9lingue en cha\xEEne",d:"L'\xE9lingue en cha\xEEne d'alliage r\xE9siste aux ar\xEAtes et \xE0 la chaleur. Une plaque indique sa charge nominale.",r:"Si un maillon est allong\xE9, tordu ou us\xE9, retirez l'\xE9lingue du service."},{id:"manille",g:4,s:!1,n:"Manille",d:"La manille relie une \xE9lingue \xE0 un point de levage. Son axe se visse.",r:"Vissez l'axe \xE0 fond. Ne remplacez jamais l'axe par un boulon."},{id:"palonnier",g:4,s:!1,n:"Palonnier",d:"Le palonnier est une poutre de levage. Il r\xE9partit la charge et garde les \xE9lingues presque verticales.",r:"Le palonnier a sa propre plaque de charge nominale. Son poids compte dans le poids \xE0 lever."},{id:"guide",g:4,s:!0,n:"C\xE2ble guide",d:"Le c\xE2ble guide est attach\xE9 \xE0 la charge. L'\xE9lingueur le tient pour contr\xF4ler la rotation et le balancement.",r:"Tenez-vous loin de la charge. Ne guidez jamais une charge avec les mains."}],ba=[{s:"theory",q:"Un nouvel employ\xE9 conna\xEEt les boutons de la bo\xEEte de commande. Peut-il utiliser le pont roulant ?",a:["Non, pas avant une formation th\xE9orique et pratique","Oui, s'il lit d'abord la plaque de charge nominale du pont","Oui, si un coll\xE8gue exp\xE9riment\xE9 le regarde faire","Non, seul le superviseur peut utiliser le pont"],c:0,e:"Conna\xEEtre les boutons ne suffit pas : il faut aussi savoir v\xE9rifier le pont, \xE9linguer et lire les signaux. Un instructeur donne une formation th\xE9orique et pratique (RSST, art. 254.1)."},{s:"theory",q:"Le pont a une charge nominale de 5 t. La charge p\xE8se 4,9 t et le palonnier 0,3 t. Que faites-vous ?",a:["Je ne l\xE8ve pas : le total est de 5,2 t","Je l\xE8ve : la charge seule p\xE8se moins de 5 t","Je l\xE8ve en vitesse lente pour r\xE9duire l'effort","Je l\xE8ve : le limiteur bloquera une surcharge"],c:0,e:"Le poids des accessoires compte : 4,9 t + 0,3 t = 5,2 t. La vitesse lente ne r\xE9duit pas le poids. Le limiteur prot\xE8ge le pont, mais il ne sert pas \xE0 peser."},{s:"theory",q:"Le pont a un limiteur de charge. Vous ne connaissez pas le poids de la caisse. Que faites-vous ?",a:["Je trouve le poids de la caisse avant de lever","Je l\xE8ve : le limiteur bloque si c'est trop lourd","Je l\xE8ve de 10 cm pour voir si le limiteur bloque","Je l\xE8ve en vitesse lente pour m\xE9nager le pont"],c:0,e:"Le limiteur ne sert pas \xE0 peser. Une \xE9lingue peut casser avant que le limiteur bloque la lev\xE9e. Cherchez le poids sur le bon de livraison ou sur la pi\xE8ce."},{s:"theory",q:"Les 2 \xE9lingues font un angle de 30\xB0 avec l'horizontale. Que faites-vous ?",a:["Je prends des \xE9lingues plus longues","Je l\xE8ve : \xE0 30\xB0, chaque \xE9lingue porte la moiti\xE9","Je l\xE8ve lentement pour r\xE9duire la force des \xE9lingues","Je prot\xE8ge les coins de la charge, puis je l\xE8ve"],c:0,e:"\xC0 30\xB0, la force dans chaque \xE9lingue double : chaque \xE9lingue porte tout le poids de la charge. La vitesse ne change pas cette force. Visez 60\xB0 ou plus ; sous 30\xB0, ne levez pas."},{s:"theory",q:"La charge p\xE8se 2 000 kg. Les 2 \xE9lingues font un angle de 30\xB0 avec l'horizontale. Quelle force porte chaque \xE9lingue ?",a:["2 000 kg","1 000 kg","1 150 kg","4 000 kg"],c:0,e:"Chaque \xE9lingue porte la moiti\xE9 du poids (1 000 kg), multipli\xE9e par le facteur d'angle. \xC0 30\xB0, le facteur est 2 : 1 000 kg \xD7 2 = 2 000 kg."},{s:"theory",q:"Une \xE9lingue a une charge nominale de 2 000 kg en levage vertical. Vous l'utilisez en n\u0153ud coulant. Que faites-vous ?",a:["Je lis l'\xE9tiquette : en n\u0153ud coulant, la valeur est plus basse","Je compte 2 000 kg : le type d'\xE9lingage ne change pas la valeur","Je compte 4 000 kg : le n\u0153ud coulant serre mieux la charge","Je compte 2 000 kg si l'angle reste de 60\xB0 ou plus"],c:0,e:"En n\u0153ud coulant, l'\xE9lingue se plie autour de la charge : sa charge nominale baisse. L'\xE9tiquette donne la valeur pour chaque type d'\xE9lingage : vertical, n\u0153ud coulant et panier."},{s:"theory",q:"Pourquoi arr\xEAter la charge \xE0 10 cm du sol apr\xE8s le d\xE9collage ?",a:["Pour v\xE9rifier l'\xE9quilibre, les \xE9lingues et le frein","Pour laisser le limiteur peser la charge","Pour laisser le c\xE2ble se placer dans les rainures du tambour","Pour v\xE9rifier que la vitesse lente fonctionne"],c:0,e:"\xC0 10 cm, un probl\xE8me d'\xE9quilibre, d'\xE9lingage ou de frein est visible sans danger : la charge ne tombe pas de haut. Si la charge penche, d\xE9posez-la et corrigez l'\xE9lingage."},{s:"theory",q:"Le crochet est \xE0 1 m du centre de la caisse. Que faites-vous avant de lever ?",a:["Je centre le crochet avec le pont ou le chariot","Je l\xE8ve lentement : la caisse va se centrer seule sous le crochet","Je demande \xE0 l'\xE9lingueur de retenir la caisse","Je raccourcis une \xE9lingue pour compenser l'\xE9cart"],c:0,e:"Une lev\xE9e en biais fait balancer la charge au d\xE9collage. La charge peut frapper l'\xE9lingueur, et le c\xE2ble peut sortir des rainures du tambour."},{s:"theory",q:"Apr\xE8s un arr\xEAt, la charge se balance vers le nord. Comment arr\xEAter le balancement ?",a:["Un petit mouvement vers le nord","Un mouvement rapide vers le sud, contre la charge","L'\xE9lingueur retient la charge avec les mains","Je descends la charge au sol en vitesse rapide"],c:0,e:"Un petit mouvement dans le sens du balancement replace le crochet au-dessus de la charge. Un mouvement rapide en sens contraire augmente le balancement."},{s:"theory",q:"Un travailleur est \xE0 son poste, sur le trajet de la charge. Que faites-vous ?",a:["Je klaxonne, puis je contourne ou j'attends qu'il parte","Je monte la charge plus haut que sa t\xEAte et je passe au-dessus","Je klaxonne et je passe vite au-dessus de son poste","Je passe en vitesse lente au-dessus de son poste"],c:0,e:"Une charge suspendue peut tomber \xE0 tout moment. Ne passez jamais au-dessus d'une personne : m\xEAme haut, m\xEAme lentement, m\xEAme apr\xE8s le klaxon."},{s:"theory",q:"\xC0 quelle hauteur transportez-vous la charge ?",a:["Le plus bas possible, juste au-dessus des obstacles","Le plus haut possible, au-dessus des t\xEAtes","\xC0 la hauteur des yeux, pour bien la voir","Au ras du sol, pour pouvoir la poser vite en cas de besoin"],c:0,e:"Une charge basse tombe de moins haut et balance moins. Elle doit quand m\xEAme passer au-dessus des obstacles sans les toucher."},{s:"theory",q:"Un coll\xE8gue veut monter sur le crochet pour atteindre une lumi\xE8re au plafond. Que faites-vous ?",a:["Je refuse : le pont roulant ne l\xE8ve pas de personnes","J'accepte s'il porte un harnais attach\xE9 au bloc-crochet","J'accepte si je monte le crochet en vitesse lente","J'accepte s'il se tient \xE0 la charge, pas au crochet"],c:0,e:"Le pont roulant l\xE8ve des charges, jamais des personnes. Un mouvement impr\xE9vu ou une chute peut tuer. Pour le travail en hauteur, utilisez un \xE9quipement fait pour lever des personnes."},{s:"theory",q:"Vous d\xE9placez une charge avec la bo\xEEte de commande. O\xF9 marchez-vous ?",a:["\xC0 c\xF4t\xE9 de la charge, face au trajet","Devant la charge, \xE0 reculons, pour la voir","Sous la charge, pour la garder droite","Derri\xE8re la charge, pr\xE8s de l'\xE9lingue"],c:0,e:"\xC0 c\xF4t\xE9 de la charge, vous voyez la charge et le trajet. \xC0 reculons, vous pouvez tr\xE9bucher. Sous la charge, vous \xEAtes dans la zone de chute."},{s:"theory",q:"Un travailleur qui n'est pas le signaleur fait le signal d'arr\xEAt d'urgence. Que faites-vous ?",a:["J'arr\xEAte tout de suite","Je continue : seul le signaleur donne les signaux","Je demande au signaleur de confirmer","Je termine le mouvement, puis j'arr\xEAte"],c:0,e:"Toute personne peut donner le signal d'arr\xEAt d'urgence. Ob\xE9issez tout de suite : la personne voit peut-\xEAtre un danger que vous ne voyez pas."},{s:"theory",q:"Le signaleur fait un signal que vous ne comprenez pas. Que faites-vous ?",a:["J'arr\xEAte et je demande de refaire le signal","Je fais le mouvement le plus probable, lentement","Je continue le mouvement en cours","Je klaxonne et je continue le mouvement"],c:0,e:"Un mauvais mouvement peut frapper l'\xE9lingueur. Un signal pas clair veut dire : arr\xEAtez."},{s:"theory",q:"\xC0 quoi sert la fin de course haute ?",a:["\xC0 couper la mont\xE9e si le bloc-crochet s'approche du tambour","\xC0 arr\xEAter la mont\xE9e \xE0 la bonne hauteur pendant chaque levage","\xC0 r\xE9duire la vitesse de mont\xE9e pr\xE8s du plafond","\xC0 bloquer la mont\xE9e si la charge est trop lourde"],c:0,e:"La fin de course haute est une s\xE9curit\xE9, pas une commande. Faites-en l'essai au d\xE9but du quart, \xE0 vide et lentement. Ensuite, arr\xEAtez toujours la mont\xE9e vous-m\xEAme."},{s:"theory",q:"Pendant l'inspection, vous trouvez des fils cass\xE9s sur le c\xE2ble de levage. Que faites-vous ?",a:["Je l'\xE9tiquette hors service et j'avise","J'utilise le pont seulement pour des charges l\xE9g\xE8res","Je coupe les fils qui d\xE9passent et je continue","Je note le d\xE9faut et je fais la lev\xE9e pr\xE9vue"],c:0,e:"Un c\xE2ble endommag\xE9 peut casser sans avertir, m\xEAme avec une charge l\xE9g\xE8re. Le pont reste hors service jusqu'\xE0 la r\xE9paration."},{s:"theory",q:"Une pi\xE8ce est coinc\xE9e dans le chariot. Le m\xE9canicien doit monter pour la d\xE9bloquer. Que faut-il faire avant ?",a:["Ouvrir le sectionneur principal et le cadenasser","Appuyer sur l'arr\xEAt d'urgence de la bo\xEEte de commande","Monter le crochet au plus haut, hors du passage","Dire \xE0 l'op\xE9rateur de ne pas toucher aux boutons"],c:0,e:"Un d\xE9blocage demande un cadenassage, comme un entretien ou une r\xE9paration. Un arr\xEAt d'urgence se r\xE9arme, et un avertissement s'oublie : seul le cadenas emp\xEAche un d\xE9marrage impr\xE9vu (RSST, art. 188.1 \xE0 188.13)."},{s:"theory",q:"Le courant coupe pendant que la charge est en l'air. Que faites-vous ?",a:["Je rel\xE2che les boutons et je reste l\xE0","Je pars chercher le m\xE9canicien, puis je reviens pr\xE8s de la charge","J'appuie plusieurs fois sur Monter pour relancer","Je demande \xE0 l'\xE9lingueur de soutenir la charge"],c:0,e:"Rel\xE2chez les boutons : au retour du courant, le pont ne repartira pas seul. Restez pr\xE8s de la charge et faites d\xE9gager la zone en dessous jusqu'\xE0 la d\xE9pose."},{s:"theory",q:"La charge est en l'air et vous devez quitter le poste. Que faites-vous ?",a:["Je d\xE9pose la charge avant de partir","Je monte la charge au-dessus des t\xEAtes et je pars","Je coupe le courant au sectionneur et je pars","J'appuie sur l'arr\xEAt d'urgence et je pars"],c:0,e:"Une charge suspendue peut tomber ou \xEAtre heurt\xE9e. Ne la laissez jamais sans surveillance : d\xE9posez-la avant de quitter le poste."},{s:"theory",q:"Une poutre de 6 m tourne pendant le transport. Comment l'\xE9lingueur la contr\xF4le-t-il ?",a:["Avec un c\xE2ble guide, loin de la charge","Avec les mains, du c\xF4t\xE9 oppos\xE9 \xE0 la colonne","Devant la poutre, pour la freiner","Avec une barre, en poussant le bout"],c:0,e:"Le c\xE2ble guide garde l'\xE9lingueur loin de la charge. Pr\xE8s de la charge, il peut \xEAtre coinc\xE9 entre la charge et un obstacle."},{s:"discover",q:"Quelle pi\xE8ce emp\xEAche les \xE9lingues de sortir du crochet ?",a:["Le linguet de s\xE9curit\xE9","Le bloc-crochet","La goupille de la manille","Le tambour"],c:0,e:"Le linguet ferme l'ouverture du crochet. S'il est cass\xE9, absent ou bloqu\xE9 ouvert, n'utilisez pas le crochet."},{s:"discover",q:"Sur la bo\xEEte de commande, quel bouton coupe tous les mouvements ?",a:["Le bouton d'arr\xEAt d'urgence","Le bouton Marche de la bo\xEEte","Le bouton Vitesse 2","Le bouton Descendre"],c:0,e:"Le bouton rouge en forme de champignon coupe tous les mouvements. Faites-en l'essai au d\xE9but du quart."},{s:"discover",q:"O\xF9 lisez-vous la charge maximale que le pont peut lever ?",a:["Sur la plaque de charge nominale","Sur l'\xE9tiquette de chaque \xE9lingue","Sur la bo\xEEte de commande","Sur le sectionneur principal"],c:0,e:"La plaque est sur une poutre, lisible du sol. L'\xE9tiquette de l'\xE9lingue donne seulement la charge nominale de l'\xE9lingue."},{s:"discover",q:"\xC0 quoi servent les marques N, S, E, O ?",a:["\xC0 relier chaque bouton au sens du mouvement","\xC0 indiquer le chemin vers les sorties de secours","\xC0 d\xE9limiter la zone de levage au sol","\xC0 indiquer o\xF9 ranger la bo\xEEte de commande"],c:0,e:"V\xE9rifiez la marque avant de bouger : un mauvais bouton envoie la charge dans le mauvais sens."},{s:"discover",q:"Crochet au plus bas, combien de tours de c\xE2ble restent sur le tambour ?",a:["Au moins 2 tours","Au moins un demi-tour","Aucun, si le c\xE2ble est neuf","Au moins 10 tours"],c:0,e:"Les tours qui restent sur le tambour soulagent la fixation du c\xE2ble. Sans eux, la fixation porte toute la charge et peut c\xE9der."},{s:"discover",q:"Quel accessoire garde l'\xE9lingueur loin de la charge ?",a:["Le c\xE2ble guide","Le palonnier","La manille","Le linguet de s\xE9curit\xE9"],c:0,e:"L'\xE9lingueur tient le c\xE2ble guide \xE0 distance. Il contr\xF4le la rotation de la charge sans se placer pr\xE8s d'elle."},{s:"discover",q:"Quelle pi\xE8ce coupe l'alimentation du pont pour l'entretien ?",a:["Le sectionneur principal","Le bouton d'arr\xEAt d'urgence","La fin de course haute","Le bouton Marche"],c:0,e:"Le sectionneur se cadenasse. L'arr\xEAt d'urgence ne remplace pas le cadenassage : une autre personne peut le r\xE9armer."},{s:"discover",q:"\xC0 quoi sert un palonnier ?",a:["\xC0 garder les \xE9lingues presque verticales","\xC0 augmenter la charge nominale du pont roulant","\xC0 remplacer les \xE9lingues us\xE9es","\xC0 amortir le balancement de la charge"],c:0,e:"Le palonnier r\xE9partit la charge et r\xE9duit l'angle des \xE9lingues. Il a sa propre plaque de charge nominale, et son poids compte dans le poids \xE0 lever."}],jl="Toutes les vignettes de l'\xE9tape sont vues. Faites le quiz de l'\xE9tape pour v\xE9rifier ce que vous avez retenu.",Ma=[{r:"Inspectez le pont et les accessoires avant chaque quart",art:{th:"Inspection et fin de course"}},{r:"Respectez la charge nominale, accessoires compris",art:{th:"Charge nominale"}},{r:"Gardez un angle des \xE9lingues de 60\xB0 ou plus",art:{th:"\xC9lingage et angle des \xE9lingues"}},{r:"Centrez le crochet sur la charge et faites une lev\xE9e d'essai \xE0 10 cm",art:{th:"Centre de gravit\xE9 et crochet"}},{r:"Ne passez jamais une charge au-dessus d'une personne",art:{th:"Zone de levage et personnes"}},{r:"Ne montez jamais sur la charge ou sur le crochet",art:{th:"Zone de levage et personnes"}},{r:"D\xE9marrez et arr\xEAtez doucement",art:{th:"Balancement de la charge"}},{r:"Klaxonnez avant de d\xE9placer le pont",art:{th:"Zone de levage et personnes"}},{r:"Arr\xEAtez si le signal n'est pas clair",art:{th:"Communication et signaux"}},{r:"Ne laissez jamais une charge suspendue sans surveillance",art:{th:"Zone de levage et personnes"}}].map((i,e)=>({...i,v:`R\xE8gle ${e+1}. ${i.r}.`})),ru=[{s:"Je reconnais les situations \xE0 risque et les r\xE8gles de pr\xE9vention.",tab:"theory"},{s:"Je nomme les pi\xE8ces essentielles du pont roulant et leur fonction.",tab:"discover"},{s:"Je calcule l'effet de l'angle des \xE9lingues sur la force.",tab:"theory"},{s:"Je connais les signaux \xE0 bras normalis\xE9s.",tab:"theory"},{s:"Je sais quel geste pr\xE9vient chaque situation de la section Pr\xE9vention.",tab:"demo"},{s:"Je fais l'inspection avant utilisation sans oublier de point.",tab:"ex"}],au=[{t:"Pratique au simulateur",d:"Les exercices not\xE9s de la section Conduite."},{t:"Pratique supervis\xE9e",d:"Sur un vrai pont roulant, avec votre instructeur, d'abord \xE0 vide."},{t:"\xC9valuation",d:"L'instructeur \xE9value l'inspection, l'\xE9lingage et les man\u0153uvres."},{t:"Autorisation de l'employeur",d:"L'employeur autorise l'op\xE9rateur pour les ponts de son milieu."},{t:"Mise \xE0 jour",d:"Formation de rappel selon la politique de l'employeur et les changements d'\xE9quipement."}],di=[{k:"zone",t:"Zone de travail",ok:"Zone d\xE9gag\xE9e, aucun obstacle sur le trajet du pont.",bad:"Une \xE9chelle est appuy\xE9e contre le chemin de roulement."},{k:"plaque",t:"Plaque de charge nominale",ok:"Plaque lisible du sol : 5 t.",bad:"Plaque absente : charge nominale inconnue."},{k:"boite",t:"Bo\xEEte de commande",ok:"Bo\xEEtier intact, boutons identifi\xE9s et lisibles.",bad:"Un bouton reste enfonc\xE9 quand on le rel\xE2che."},{k:"urgence",t:"Arr\xEAt d'urgence",ok:"L'arr\xEAt d'urgence coupe tous les mouvements.",bad:"Le pont continue de bouger apr\xE8s l'arr\xEAt d'urgence."},{k:"klaxon",t:"Klaxon",ok:"Le klaxon fonctionne.",bad:"Le klaxon ne fonctionne pas."},{k:"cable",t:"C\xE2ble de levage",ok:"C\xE2ble propre, bien enroul\xE9, aucun fil cass\xE9.",bad:"Plusieurs fils cass\xE9s et un \xE9crasement sur le c\xE2ble."},{k:"crochet",t:"Crochet",ok:"Crochet sans fissure, ouverture normale, il pivote librement.",bad:"Le crochet est ouvert : son ouverture est d\xE9form\xE9e."},{k:"linguet",t:"Linguet de s\xE9curit\xE9",ok:"Le linguet se ferme seul sur le crochet.",bad:"Le linguet est cass\xE9 et reste ouvert."},{k:"fdc",t:"Fin de course haute",ok:"\xC0 vide et lentement, la mont\xE9e s'arr\xEAte avant le tambour.",bad:"La mont\xE9e ne s'arr\xEAte pas : le bloc-crochet s'approche du tambour."},{k:"frein",t:"Frein du palan",ok:"Le crochet reste immobile quand on rel\xE2che le bouton.",bad:"Le crochet descend un peu apr\xE8s le rel\xE2chement du bouton."},{k:"marques",t:"Marques de direction",ok:"Les mouvements correspondent aux lettres N, S, E, O.",bad:"Le bouton Nord fait avancer le pont vers le sud."},{k:"elingue",t:"\xC9lingues",ok:"Sangles sans coupure, \xE9tiquettes lisibles.",bad:"Une sangle a une coupure et une \xE9tiquette illisible."}];var Qe=i=>document.querySelector(i),wn=i=>[...document.querySelectorAll(i)],$n=i=>String(i).replace(/[&<>"]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[e]),zi=i=>$n(i).replace(/\*\*(.+?)\*\*/g,"<b>$1</b>"),Es=(i,e,t)=>Math.max(e,Math.min(t,i)),Kl=i=>{let e=[...i];for(let t=e.length-1;t>0;t--){let n=Math.floor(Math.random()*(t+1));[e[t],e[n]]=[e[n],e[t]]}return e},Sa=["Un pont roulant est un appareil de levage. Il l\xE8ve et d\xE9place des charges lourdes dans un b\xE2timent, au-dessus du plancher.","Le pont de la formation est un **pont bipoutre de 5 t**. Il roule sur un chemin de roulement fix\xE9 aux colonnes. Le chariot porte le palan et roule sur les poutres.","Le pont fait **3 mouvements** : le pont (nord et sud), le chariot (est et ouest) et le levage (monter et descendre). L'op\xE9rateur commande les mouvements avec la **bo\xEEte de commande**.","Chaque mouvement a 2 vitesses. Un premier cran donne la vitesse lente. Un deuxi\xE8me cran donne la vitesse rapide."],Ql=-Math.PI/2+.35,ec=i=>`${i.n}. ${i.d} ${i.r}`,wa=class{constructor(e){this.app=e,this.idx=-1,this.seen=new Set(e.store.get("partsSeen",[])),this.filter=e.store.get("partsFilter","key"),this.orbit={yaw:-Math.PI/4,pitch:.35,dist:24,target:new C(0,6,0)},this.cam={yaw:-Math.PI/4,pitch:.35,dist:24,target:new C(0,6,0)},this.buildList(),addEventListener("keydown",t=>{e.mode!=="explore"||this.quiz||t.target.closest&&t.target.closest("input, select, textarea")||(t.key==="ArrowRight"&&(t.preventDefault(),this.step(1)),t.key==="ArrowLeft"&&(t.preventDefault(),this.step(-1)))}),Qe("#xp-side").addEventListener("click",t=>{let n=t.target.closest("[data-act]");n&&(n.dataset.act==="xp-prev"&&this.step(-1),n.dataset.act==="xp-next"&&this.step(1),n.dataset.act==="xq-start"&&this.startQuiz())}),Qe("#xp-foot").addEventListener("click",t=>{let n=t.target.closest("[data-act]");n&&n.dataset.act==="xp-prev"&&this.step(-1),n&&n.dataset.act==="xp-next"&&this.step(1)}),wn("#xp-view [data-view]").forEach(t=>t.addEventListener("click",n=>{n.stopPropagation(),this.setView(t.dataset.view)}))}buildList(){let e=st.filter(s=>s.s).length;this.ref=new Map;let t=0;nr.forEach((s,r)=>st.forEach((a,o)=>{a.g===r&&this.ref.set(o,String(++t).padStart(2,"0"))}));let n=`<div class="xp-guide">
      <p class="xp-goal"><b>Objectif :</b> ${$n(Ss("discover").lead.replace(/^Objectif : /,""))}</p>
      <ol class="xp-steps"><li>Commencez par les pi\xE8ces <span class="star">\u2605</span> <b>essentielles</b>.</li><li>Choisissez une pi\xE8ce : elle <b>s'allume</b> sur le pont.</li><li>Lisez <b>\xE0 quoi elle sert</b> et sa <b>r\xE8gle de s\xE9curit\xE9</b>.</li></ol></div>
      <div class="xp-filter" role="group" aria-label="Pi\xE8ces affich\xE9es"><button data-filter="key"><span class="star">\u2605</span> Essentielles <small>${e}</small></button><button data-filter="all">Toutes <small>${st.length}</small></button></div>`;nr.forEach((s,r)=>{let a=st.map((o,l)=>[o,l]).filter(([o])=>o.g===r);n+=`<section class="xp-sec${a.some(([o])=>o.s)?" has-key":""}" data-cat="${r}"><div class="xp-cat"><span>${$n(s)}</span><span class="xp-cat-n"></span></div>`;for(let[o,l]of a)n+=`<button class="xp-item${o.s?" key":""}${this.seen.has(o.id)?" seen":""}" data-part="${l}"><span class="xp-star">${o.s?'<span class="star" title="Pi\xE8ce essentielle">\u2605</span>':""}</span><span class="xp-nm"><span class="xp-ref">${this.ref.get(l)}</span>${$n(o.n)}</span><span class="xp-ck" aria-label="vue">\u2714</span></button>`;n+="</section>"}),Qe("#xp-list").innerHTML=n,Qe("#xp-list").addEventListener("click",s=>{let r=s.target.closest("[data-filter]");if(r){this.setFilter(r.dataset.filter);return}let a=s.target.closest("[data-part]");a&&(this.select(+a.dataset.part),this.say())}),this.setFilter(this.filter,!0)}setFilter(e,t=!1){this.filter=e,t||this.app.store.set("partsFilter",e),Qe("#xp-list").classList.toggle("only-key",e==="key"),wn(".xp-filter [data-filter]").forEach(n=>{let s=n.dataset.filter===e;n.classList.toggle("on",s),n.setAttribute("aria-pressed",String(s))}),!t&&this.idx>=0&&this.order().indexOf(this.idx)<0&&this.select(this.order()[0]),this.syncProgress()}order(){let e=[];return nr.forEach((t,n)=>st.forEach((s,r)=>{s.g===n&&(this.filter!=="key"||s.s)&&e.push(r)})),e}step(e){let t=this.order(),n=t.indexOf(this.idx);this.select(n<0?e>0?t[0]:t[t.length-1]:t[((n+e)%t.length+t.length)%t.length]),this.say()}syncProgress(){let e=st.filter(r=>r.s),t=e.filter(r=>this.seen.has(r.id)).length;Qe("#xp-prog-txt").innerHTML=`<span class="star">\u2605</span> <b>${t} / ${e.length}</b> essentielles vues \xB7 ${this.seen.size} / ${st.length} en tout`,Qe("#xp-bar").style.width=`${t/e.length*100}%`,wn(".xp-sec").forEach(r=>{let a=st.filter(c=>c.g===+r.dataset.cat&&(this.filter!=="key"||c.s)),o=a.filter(c=>this.seen.has(c.id)).length,l=r.querySelector(".xp-cat-n");l.textContent=`${o} / ${a.length}`,l.classList.toggle("done",o===a.length&&o>0)});let n=this.order(),s=n.indexOf(this.idx);Qe("#xp-count").textContent=s>=0?`${s+1} / ${n.length}`:`\u2013 / ${n.length}`}allKeySeen(){return st.every(e=>!e.s||this.seen.has(e.id))}start(e=null){let t=this.app;if(this.quiz=null,document.body.classList.remove("xp-quiz"),t.mode="explore",t.world.clear(),t.sim.reset({x:0,z:0,hookY:4.2}),t.crane.update(t.simState(),0),t.showScreen(null),Qe("#hud").classList.add("hidden"),Qe("#explore").classList.remove("hidden"),this.snap=!0,this.layoutKey=null,e===null){this.overview();return}this.select(Math.max(0,st.findIndex(n=>n.id===e)))}exit(e){let t=this.app;t.closeQuizInvite(),Qe("#explore").classList.add("hidden"),document.body.classList.remove("xp-catalog","xp-quiz"),Qe("#xp-label").style.display="none",t.crane.highlight(null),this.idx=-1,t.mode="menu",t.showScreen("#menu"),e&&t.selectTab(e)}catalog(){return!document.body.classList.contains("xp-quiz")&&!document.body.classList.contains("mobile")&&window.innerWidth>1e3}overview(){this.idx=-1,this.app.crane.highlight(null),Object.assign(this.orbit,{yaw:-Math.PI/4,pitch:.3,dist:26}),this.orbit.target.set(0,6.4,0),Qe("#xp-label").style.display="none",wn(".xp-detail").forEach(e=>e.remove()),wn(".xp-item").forEach(e=>e.classList.remove("active")),this.syncProgress(),this.catalog()&&(this.viewMode="iso",this.syncViewBtns(),this.fillSheet()),this.resetFrame()}select(e){this.hideLabel=!1;let t=st.length;this.idx=(e+t)%t;let n=st[this.idx],s=this.app.crane;s.highlight(n.id);let r=s.partSize(n.id);this.orbit.target.copy(s.partCenter(n.id)),this.orbit.dist=Es(r*1.5,2.2,30),n.id==="pont"&&(this.orbit.target.set(0,6.4,0),this.orbit.dist=26),(n.id==="boite"||n.id==="urgence")&&(s.pendant.updateMatrixWorld(),this.orbit.target.copy(s.pendantBox.getWorldPosition(new C)),this.orbit.dist=2.4,this.orbit.pitch=.1,this.orbit.yaw=Ql),n.id==="marques"&&(this.orbit.target.set(s.bridge.position.x-.8,8.8,0),this.orbit.dist=17,this.orbit.pitch=.08,this.orbit.yaw=-Math.PI/2),Qe("#xp-label").textContent=n.n,wn(".xp-detail").forEach(o=>o.remove()),wn(".xp-item").forEach(o=>o.classList.toggle("active",+o.dataset.part===this.idx)),document.body.classList.contains("xp-quiz")||this.markSeen(n);let a=Qe(".xp-item.active");if(this.catalog()){this.syncProgress(),this.viewMode=r<2.2||["boite","urgence","marques"].includes(n.id)?"proche":this.viewMode&&this.viewMode!=="proche"?this.viewMode:"iso",this.applyView(),this.fillSheet(),a&&requestAnimationFrame(()=>a.scrollIntoView({block:"nearest"}));return}if(a){let o=document.createElement("div");o.className="xp-detail",o.innerHTML=`<h4>\xC0 quoi \xE7a sert</h4><p>${zi(n.d)}</p><div class="xp-safe"><h4>\u26A0 S\xE9curit\xE9</h4><p>${zi(n.r)}</p></div>`,a.after(o),requestAnimationFrame(()=>{a.scrollIntoView({block:"nearest"}),o.scrollIntoView({block:"nearest"})})}this.resetFrame(),this.syncProgress()}say(){this.idx>=0&&this.app.speakPage(ec(st[this.idx]))}markSeen(e){if(this.seen.has(e.id))return;this.seen.add(e.id),this.app.store.set("partsSeen",[...this.seen]);let t=Qe(`.xp-item[data-part="${st.indexOf(e)}"]`);t&&t.classList.add("seen"),this.syncProgress(),this.app.settings.student&&this.app.syncSteps(),e.s&&this.allKeySeen()&&setTimeout(()=>{this.app.mode==="explore"&&!this.quiz&&this.app.inviteQuiz(Qe("#explore"),"xq-start","discover")},1200)}setView(e){this.viewMode=e,this.applyView()}applyView(){let e={iso:[-Math.PI/4,.3],cote:[0,.12],face:[-Math.PI/2,.12],dessous:[-Math.PI/4,-.25]};if(this.viewMode!=="proche"){let[t,n]=e[this.viewMode]||e.iso;this.orbit.yaw=t,this.orbit.pitch=n,this.idx<0||st[this.idx].id==="pont"?(this.orbit.dist=26,this.orbit.target.set(0,6.4,0)):this.orbit.dist=Math.max(this.orbit.dist,9)}else if(this.idx>=0){let t=st[this.idx].id;t==="marques"?(this.orbit.yaw=-Math.PI/2,this.orbit.pitch=.08,this.orbit.dist=17,this.orbit.target.set(this.app.crane.bridge.position.x-.8,8.8,0)):t==="boite"||t==="urgence"?(this.orbit.yaw=Ql,this.orbit.pitch=.1,this.orbit.dist=2.4):(this.orbit.yaw=Ql,this.orbit.pitch=.2,this.orbit.dist=Es(this.app.crane.partSize(t)*1.6,1.8,6))}this.syncViewBtns(),this.resetFrame()}syncViewBtns(){wn("#xp-view [data-view]").forEach(e=>e.classList.toggle("on",e.dataset.view===this.viewMode))}layoutCatalog(){let e=this.app.mode==="explore"&&this.catalog();if(document.body.classList.toggle("xp-catalog",e),!e)return;let t=window.innerWidth,n=window.innerHeight,s=12,r=this.app.navWidth(),a=`${t}x${n}x${r}`;if(a===this.layoutKey)return;this.layoutKey=a;let o=r+s,l=Es(t*.19,290,380),c=o+l+s,h=t-c-s,u=Math.round(h*.6),f=h-u-s,m=Math.round((n-3*s)*.74),g=(v,p,d,w,S)=>Object.assign(Qe(v).style,{left:`${p}px`,top:`${d}px`,width:`${w}px`,height:`${S}px`});g("#xp-right",o,s,l,n-2*s),g("#xp-sheet",c,s,f,m),g("#xp-view",c+f+s,s,u,m),g("#xp-foot",c,2*s+m,h,n-3*s-m)}fillSheet(){let e=Qe("#xp-sheet"),t=Qe("#xp-foot"),n=st[this.idx],s=`<div class="xs-nav"><button data-act="xp-prev">\u25C0 Pr\xE9c\xE9dente</button><span>${$n(Qe("#xp-count").textContent)}</span><button data-act="xp-next" class="primary">Suivante \u25B6</button></div>`;if(!n){e.innerHTML=`<div class="xs-ref">Catalogue des pi\xE8ces</div><h2>Le pont roulant bipoutre</h2>${Sa.slice(0,2).map(r=>`<p>${zi(r)}</p>`).join("")}`,t.innerHTML=`<div class="xs-row"><div class="xs-text"><h4>Pr\xE9sentation</h4>${Sa.slice(2).map(r=>`<p>${zi(r)}</p>`).join("")}<p>Choisissez une pi\xE8ce dans l'index. La pi\xE8ce s'\xE9claire sur le pont.</p></div>${s}</div>`;return}e.innerHTML=`<div class="xs-ref">R\xE9f. ${this.ref.get(this.idx)} \xB7 ${$n(nr[n.g])}${n.s?' \xB7 <span class="star">\u2605</span> Pi\xE8ce essentielle':""}</div>
      <h2>${$n(n.n)}</h2><h4>Fonction</h4><p>${zi(n.d)}</p>`,t.innerHTML=`<div class="xs-row"><div class="xs-text xs-safe"><h4>\u26A0 S\xE9curit\xE9</h4><p>${zi(n.r)}</p></div>${s}</div>`}startQuiz(){this.app.closeQuizInvite(),document.body.classList.add("xp-quiz"),document.body.classList.remove("xp-catalog"),this.layoutKey=null;let t=Kl(st.filter(n=>n.s&&n.id!=="pont")).slice(0,10);this.quiz={pool:t,k:0,good:0},this.askQuiz()}askQuiz(){let e=this.quiz;if(e.k>=e.pool.length){let s=Math.round(e.good/e.pool.length*100);s>=80&&this.app.progressSet("partsQuiz"),Qe("#xq-body").innerHTML=`<div class="xq-head">Quiz en classe \xB7 Identification des pi\xE8ces</div>
        <h2>R\xE9sultat de la classe</h2><div class="rep-score">${e.good}<small> / ${e.pool.length}</small></div>
        <p class="quiz-verdict ${s>=80?"good":"bad"}">${s>=80?"\u2714 Objectif atteint":"\u21BA Objectif pas encore atteint"} (${s} %).</p>
        <div class="modal-actions"><button id="xq-again">Recommencer</button><button id="xq-end" class="primary">Terminer</button></div>`,Qe("#xq-again").onclick=()=>this.startQuiz(),Qe("#xq-end").onclick=()=>{this.quiz=null,document.body.classList.remove("xp-quiz"),this.layoutKey=null,this.overview()};return}let t=e.pool[e.k];this.select(st.indexOf(t)),Qe("#xp-label").style.display="none",this.hideLabel=!0;let n=Kl([t,...Kl(st.filter(s=>s!==t&&s.id!=="pont")).slice(0,3)]);Qe("#xq-body").innerHTML=`<div class="xq-head">Quiz en classe \xB7 Question ${e.k+1} / ${e.pool.length} \xB7 Score : ${e.good}</div>
      <p class="xq-q">Quelle est la pi\xE8ce allum\xE9e en bleu ?</p>
      <div class="xq-opts quiz-a">${n.map(s=>`<button data-xq="${st.indexOf(s)}">${$n(s.n)}</button>`).join("")}</div><div id="xq-fb"></div>`,wn("#xq-body [data-xq]").forEach(s=>s.addEventListener("click",()=>{if(e.answered===e.k)return;e.answered=e.k;let r=+s.dataset.xq===st.indexOf(t);r&&e.good++,wn("#xq-body [data-xq]").forEach(a=>{+a.dataset.xq===st.indexOf(t)&&a.classList.add("right")}),r||s.classList.add("wrong"),Qe("#xq-body .xq-opts").classList.add("answered"),this.hideLabel=!1,Qe("#xq-fb").innerHTML=`<div class="quiz-e">${r?'<b class="good">Bonne r\xE9ponse.</b>':`<b class="bad">C'est : ${$n(t.n)}.</b>`} ${zi(t.d)}</div>
        <div class="modal-actions"><button class="primary" id="xq-next">Suivante \u25B6</button></div>`,Qe("#xq-next").onclick=()=>{e.k++,this.askQuiz()}}))}frameBox(){let e=this.app.crane,t=new Wt;e.root.updateMatrixWorld(!0),e.hookBlock.updateMatrixWorld(!0);let n=this.idx>=0?st[this.idx].id:"pont";return n==="pont"?(t.expandByObject(e.bridge),t.expandByObject(e.hookBlock)):n==="boite"||n==="urgence"?t.expandByObject(e.pendantBox):(e.parts[n]||[]).forEach(s=>t.expandByObject(s)),t.isEmpty()?null:t}resetFrame(){this.lastBox=this.frameBox(),this.frameAdj&&this.frameAdj.set(0,0,0),this.fitScale=1,this.presetDist=this.orbit.dist}centerInFrame(e,t,n){let s=Qe("#xp-view"),r=s.getBoundingClientRect();if(r.height<40)return;let a=s.querySelector(".xv-views"),o=s.querySelector(".xv-hint"),l=a?a.getBoundingClientRect().bottom-r.top+6:0,c=o?r.bottom-o.getBoundingClientRect().top+4:0,h=1-2*l/r.height,u=-1+2*c/r.height,f=this.lastBox,m=new C,g=9,v=-9,p=9,d=-9;for(let M=0;M<8;M++){if(m.set(M&1?f.max.x:f.min.x,M&2?f.max.y:f.min.y,M&4?f.max.z:f.min.z).project(e),m.z>1)return;g=Math.min(g,m.x),v=Math.max(v,m.x),p=Math.min(p,m.y),d=Math.max(d,m.y)}let w=(g+v)/2,S=(p+d)/2-(u+h)/2,y=Math.tan($h.degToRad(e.fov)/2),O=new C().setFromMatrixColumn(e.matrixWorld,0),T=new C().setFromMatrixColumn(e.matrixWorld,1),A=Math.min(1,n*1.5);this.frameAdj.addScaledVector(O,w*t*y*e.aspect*A).addScaledVector(T,S*t*y*A),this.frameAdj.length()>6&&this.frameAdj.setLength(6);let k=Math.max((v-g)/2,(d-p)/(h-u))/.8;Number.isFinite(k)&&k>.05&&(this.fitScale=Es((this.fitScale||1)*(1+(k-1)*A*.6),.12,3))}bindPointer(){let e=this.app.renderer.domElement,t=null;e.addEventListener("pointerdown",n=>{this.app.mode==="explore"&&(t={x:n.clientX,y:n.clientY,moved:0})}),window.addEventListener("pointermove",n=>{if(!t||this.app.mode!=="explore")return;let s=n.clientX-t.x,r=n.clientY-t.y;t.moved+=Math.abs(s)+Math.abs(r),t.x=n.clientX,t.y=n.clientY,this.orbit.yaw-=s*.006,this.orbit.pitch=Es(this.orbit.pitch+r*.005,-.6,1.35)}),window.addEventListener("pointerup",n=>{t&&t.moved<6&&this.app.mode==="explore"&&!this.quiz&&this.pick(n),t=null}),e.addEventListener("wheel",n=>{var r;if(this.app.mode!=="explore")return;let s=this.cam.dist*(this.fitScale&&Math.abs(this.orbit.dist-((r=this.presetDist)!=null?r:this.orbit.dist))<.001?this.fitScale:1);this.cam.dist=s,this.fitScale=1,this.orbit.dist=Es(s*(n.deltaY>0?1.1:.9),1.5,60)},{passive:!0})}pick(e){let t=this.app,n=document.body.classList.contains("xp-catalog")?Qe("#xp-view").getBoundingClientRect():{left:0,top:0,width:innerWidth,height:innerHeight},s=new Ze((e.clientX-n.left)/n.width*2-1,-((e.clientY-n.top)/n.height)*2+1);if(Math.abs(s.x)>1||Math.abs(s.y)>1)return;let r=new ca;r.setFromCamera(s,t.camera);let a=[],o=new Map;for(let[u,f]of Object.entries(t.crane.parts))for(let m of f)a.push(m),o.set(m,u);let l=r.intersectObjects(a,!1)[0];if(!l)return;let c=o.get(l.object),h=st.findIndex(u=>u.id===c);h>=0&&(this.filter==="key"&&!st[h].s&&this.setFilter("all"),this.select(h),this.say())}update(e){var w;let t=this.cam,n=this.orbit,s=this.snap?1:Math.min(1,e*4);this.snap=!1;let r=n.yaw-t.yaw;for(;r>Math.PI;)r-=2*Math.PI;for(;r<-Math.PI;)r+=2*Math.PI;t.yaw+=r*s,t.pitch+=(n.pitch-t.pitch)*s,t.dist+=(n.dist-t.dist)*s,t.target.lerp(n.target,s);let a=this.app.camera;this.layoutCatalog();let o=document.body.classList.contains("xp-catalog")&&!!this.lastBox,l=this.frameAdj||(this.frameAdj=new C);o||l.set(0,0,0);let c=t.dist;o&&this.fitScale&&Math.abs(n.dist-((w=this.presetDist)!=null?w:n.dist))<.001&&(c*=this.fitScale);let h=t.target.clone().add(l);if(a.position.set(h.x+Math.sin(t.yaw)*Math.cos(t.pitch)*c,Math.max(.3,h.y+Math.sin(t.pitch)*c),h.z+Math.cos(t.yaw)*Math.cos(t.pitch)*c),a.lookAt(h),o){let S=Qe("#xp-view").getBoundingClientRect();S.width>0&&S.height>0&&(a.aspect=S.width/S.height),a.updateProjectionMatrix(),a.updateMatrixWorld(),this.centerInFrame(a,c,s)}let u=Qe("#xp-label");if(this.idx<0||this.hideLabel){u.style.display="none";return}let f=this.app.crane,m=st[this.idx].id,g=new Wt;if((f.parts[m]||[]).forEach(S=>g.expandByObject(S)),g.isEmpty())return;let v=g.getCenter(new C);a.updateMatrixWorld();let p=new C(v.x,g.max.y,v.z).project(a),d=document.body.classList.contains("xp-catalog")?Qe("#xp-view").getBoundingClientRect():{left:0,top:0,width:innerWidth,height:innerHeight};u.style.left=`${d.left+(p.x*.5+.5)*d.width}px`,u.style.top=`${d.top+(-p.y*.5+.5)*d.height}px`,u.style.display=p.z<1&&Math.abs(p.x)<.98&&Math.abs(p.y)<.98?"block":"none"}};function ir(i){return String(i||"").replace(/\*\*/g,"").replace(/[\u{1F000}-\u{1FFFF}\u{2190}-\u{21FF}\u{2300}-\u{27BF}\u{2B00}-\u{2BFF}\u{FE0F}]/gu,"").replace(/≈/g,"environ").replace(/ /g," ").replace(/\s+/g," ").trim()}function Ea(i){return i.replace(/\s*\((?:RSST|CSA|art\.|article)[^)]*\)/gi,"").replace(/\b([Pp])lus (?=(?:votre|vos|le|la|les|l'|on|vous|il|elle|ils|elles|haut|bas|lourd|lourde|vite|loin|longue|long|grande|grand|forte|fort|stable|instable)\b)/g,"$1lu ").replace(/(\d)\s*km\/h/g,"$1 kilom\xE8tres-heure").replace(/(\d)\s*m\/s²/g,"$1 m\xE8tres par seconde carr\xE9e").replace(/(\d)\s*(kg|cm|mm|m)(?![\wÀ-ÿ])/g,(e,t,n)=>`${t} ${{kg:"kilos",cm:"centim\xE8tres",mm:"millim\xE8tres",m:"m\xE8tres"}[n]}`).replace(/(?<![\wÀ-ÿ])[A-ZÀÂÇÉÈÊËÎÏÔÛÙÜ]{2,}(?![\wÀ-ÿ])/g,e=>/^(RSST|CSA|ÉPI|SIMDUT|CNESST)$/.test(e)?e:e.toLowerCase()).replace(/…/g,".")}function Ta(i){let e=Ea(ir(i)),t=2166136261;for(let n=0;n<e.length;n++)t^=e.charCodeAt(n),t=Math.imul(t,16777619)>>>0;return t.toString(16).padStart(8,"0")}var F0=1.1;var ou="assets/voix/";function tc(i){if(!/^fr/i.test(i.lang))return-1;let e=0;return/natural|neural|online/i.test(i.name)?e+=20:/google/i.test(i.name)&&(e+=10),/fr[-_]CA/i.test(i.lang)&&(e+=5),i.localService&&(e+=1),e}var Aa=class{constructor(){var e,t;if(this.synth=typeof window!="undefined"&&window.speechSynthesis?window.speechSynthesis:null,this.enabled=!0,this.voice=null,this.current=null,this.pending=null,this.queue=[],this.rate=1,this.paused=!1,this.onchange=null,this.audio=typeof Audio!="undefined"?new Audio:null,this.audio&&(this.audio.preload="auto"),this.synth){let n=()=>{let s=this.synth.getVoices().filter(r=>tc(r)>=0).sort((r,a)=>tc(a)-tc(r));this.voice=s[0]||null};n(),(t=(e=this.synth).addEventListener)==null||t.call(e,"voiceschanged",n)}}get recordings(){return typeof window!="undefined"&&window.VOIX||{}}get recordedCount(){return Object.keys(this.recordings).length}hasRecording(e){return!!this.recordings[Ta(e)]}get available(){return!!this.audio||!!this.synth}get speaking(){return!!(this.current||this.pending||this.queue.length)}clean(e){return ir(e)}prepare(e=[]){if(!(!this.enabled||typeof Audio=="undefined"))for(let t of e){let n=Ta(t);if(this.recordings[n]){let s=new Audio;s.preload="auto",s.src=ou+n+".mp3"}}}say(e,t=!1){if(!this.enabled)return;let n=ir(e);if(n){if(t&&this.stop(),this.current){this.pending=n;return}this.start(n)}}sayAll(e){if(!this.enabled)return;let t=e.map(n=>ir(n)).filter(Boolean);t.length&&(this.stop(),this.queue=t.slice(1),this.start(t[0]))}setRate(e){this.rate=e,this.audio&&(this.audio.playbackRate=e)}changed(){this.onchange&&this.onchange()}start(e){let t={};this.current=t,this.paused=!1,this.changed();let n=()=>{if(this.current===t)if(this.current=null,this.pending){let r=this.pending;this.pending=null,this.start(r)}else this.queue.length?this.start(this.queue.shift()):this.changed()},s=Ta(e);if(this.audio&&this.recordings[s]){let r=()=>{this.current===t&&this.speakWeb(e,n)};this.audio.onended=n,this.audio.onerror=r,this.audio.src=ou+s+".mp3",this.audio.playbackRate=this.rate,this.audio.defaultPlaybackRate=this.rate,this.audio.play().catch(r);return}this.speakWeb(e,n)}speakWeb(e,t){if(!this.synth){t();return}let n=this.current,s=Ea(e).match(/[^.!?…:;]+[.!?…:;]*\s*/g)||[Ea(e)],r=()=>{if(this.current!==n)return;let a=s.shift();if(!a||!a.trim()){s.length?r():t();return}let o=new SpeechSynthesisUtterance(a.trim());o.lang=this.voice?this.voice.lang:"fr-CA",this.voice&&(o.voice=this.voice),o.rate=F0*this.rate,o.onend=()=>s.length?r():t(),o.onerror=t,this.synth.speak(o)};r()}stop(){let e=!!this.current;this.pending=null,this.queue=[],this.current=null,this.paused=!1,this.synth&&this.synth.cancel(),this.audio&&(this.audio.onended=null,this.audio.onerror=null,this.audio.pause()),e&&this.changed()}pause(){!this.current||this.paused||(this.paused=!0,this.audio&&!this.audio.paused&&this.audio.pause(),this.synth&&this.synth.speaking&&this.synth.pause(),this.changed())}resume(){this.paused&&(this.paused=!1,this.audio&&this.audio.src&&this.audio.paused&&this.current&&this.audio.play().catch(()=>{}),this.synth&&this.synth.resume(),this.changed())}setEnabled(e){this.enabled=e,e||this.stop()}};var Ca=7,B0=40,nc=.38,lu=30,H0=Math.PI/180,V0=i=>i<=0?0:i>=1?1:i*i*(3-2*i),cu=[{key:"dz",d:9,keys:[[0,0],[3.5,3],[5.5,3],[9,0]]},{key:"dy",d:8,keys:[[0,0],[3,1.6],[4.5,1.6],[8,0]]},{key:"dx",d:9,keys:[[0,0],[3.5,-1.5],[5.5,-1.5],[9,0]]},{key:"beacon",d:5}];function hu(i,e){for(let t=1;t<i.length;t++){let[n,s]=i[t-1],[r,a]=i[t];if(e<=r)return s+(a-s)*V0((e-n)/(r-n))}return i[i.length-1][1]}var Ra=class{constructor(e){this.app=e,this.cam=new zt(lu,1,.5,120),this.cam.layers.set(Ca),this.angle=-2.2,this.next=3,this.move=null,this.n=0,this.ready=!1,this.failed=!1}el(){return document.getElementById("home-3d")}active(){let e=this.app,t=this.el(),n=document.getElementById("tab-home");return!this.failed&&e.mode==="menu"&&n&&n.classList.contains("active")&&t&&t.parentElement.offsetParent!==null&&getComputedStyle(t.parentElement).display!=="none"&&!document.hidden}setup(){let e=this.app,t=e.crane;for(let a of[t.bridge,t.hookBlock,...t.ropes])a.traverse(o=>o.layers.enable(Ca));e.scene.traverse(a=>{a.isLight&&a.layers.enable(Ca)});let n=document.createElement("canvas");n.width=n.height=128;let s=n.getContext("2d"),r=s.createRadialGradient(64,64,4,64,64,64);r.addColorStop(0,"rgba(0,0,0,.30)"),r.addColorStop(.55,"rgba(0,0,0,.12)"),r.addColorStop(1,"rgba(0,0,0,0)"),s.fillStyle=r,s.fillRect(0,0,128,128),this.shadow=new ue(new At(1,1),new Ct({map:new ci(n),transparent:!0,depthWrite:!1})),this.shadow.rotation.x=-Math.PI/2,this.shadow.layers.set(Ca),e.scene.add(this.shadow),this.ready=!0}measure(e){let t=this.app.crane;t.update(e,0),t.root.updateMatrixWorld(!0),t.hookBlock.updateMatrixWorld(!0);let n=new Wt().expandByObject(t.bridge).expandByObject(t.hookBlock);this.floorY=n.min.y-1.2,n.min.y=this.floorY,this.center=n.getCenter(new C);let s=n.getSize(new C);this.radius=Math.hypot(s.x,s.z)/2,this.height=s.y,this.key=`${e.x}|${e.z}|${e.hookY}`}update(e,t){if(!this.active()){this.move=null,this.next=3;return}let n=this.app,s=n.crane,r=n.renderer;try{this.ready||this.setup();let a=n.simState();(!this.center||this.key!==`${a.x}|${a.z}|${a.hookY}`)&&this.measure(a);let o=window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches;o||(this.angle+=e*(Math.PI*2/B0));let l={...a},c=!1;if(!o&&(this.move||(this.next-=e,this.next<=0&&(this.move={m:cu[this.n++%cu.length],t:0})),this.move)){let{m:F}=this.move;this.move.t+=e,F.key==="beacon"?c=!0:F.key==="dy"?l.hookY+=hu(F.keys,this.move.t):l[F.key==="dx"?"x":"z"]+=hu(F.keys,this.move.t),this.move.t>=F.d&&(this.move=null,this.next=5+Math.random()*5)}if(s.beaconOn=c,s.update(l,t),this.acc=(this.acc||0)+e,this.acc<1/30&&this.el().parentElement.classList.contains("live"))return;this.acc=0;let h=this.el(),u=h.getBoundingClientRect(),f=r.getPixelRatio(),m=Math.max(40,Math.round(u.width)),g=Math.max(40,Math.round(u.height));if(g>innerHeight||m>innerWidth)return;(h.width!==Math.round(m*f)||h.height!==Math.round(g*f))&&(h.width=Math.round(m*f),h.height=Math.round(g*f));let v=this.cam;v.aspect=m/g;let p=Math.tan(lu*H0/2),d=p*Math.min(1,v.aspect),w=Math.max(this.radius,this.height*.55),S=w/d*.98+w*.25,y=this.center;v.position.set(y.x+Math.sin(this.angle)*Math.cos(nc)*S,y.y+Math.sin(nc)*S,y.z+Math.cos(this.angle)*Math.cos(nc)*S),v.lookAt(y),v.updateProjectionMatrix();let O=s.hookPos;this.shadow.position.set(O.x,this.floorY,O.z),this.shadow.scale.set(4,4,1);let T=n.scene,A=T.background,k=T.fog;T.background=null,T.fog=null;let M=r.getClearColor(new He),b=r.getClearAlpha();r.setClearColor(this.paper(),1),r.setViewport(0,0,m,g),r.setScissor(0,0,m,g),r.setScissorTest(!0),r.clear(),r.render(T,v),r.setScissorTest(!1),r.setViewport(0,0,innerWidth,innerHeight),r.setClearColor(M,b),T.background=A,T.fog=k;let R=h.getContext("2d"),L=Math.round(g*f),D=Math.round(m*f);R.drawImage(r.domElement,0,r.domElement.height-L,D,L,0,0,D,L),h.parentElement.classList.add("live")}catch(a){console.warn("Accueil 3D indisponible",a),this.failed=!0;let o=this.el();o&&o.parentElement.classList.remove("live")}}paper(){let e=performance.now();if(this.paperC&&e-this.paperT<1e3)return this.paperC;this.paperT=e;let t=this.el().parentElement,n="rgb(255,255,255)";for(;t;){let r=getComputedStyle(t).backgroundColor;if(r&&!/rgba\(0, 0, 0, 0\)|transparent/.test(r)){n=r;break}t=t.parentElement}let s=n.match(/[\d.]+/g)||[255,255,255];return this.paperC=new He(`rgb(${Math.round(s[0])},${Math.round(s[1])},${Math.round(s[2])})`),this.paperC}};var Ts="\xA0",uu="(?:km\\/h|m\\/s\xB2|m\\/s|kg|km|cm|mm|m|t|%|\xB0|ans|points?|h|min|s|L|V|Mo|po|pi)",G0=[[/(\S) :(?=\s|$)/g,`$1${Ts}:`],[/« /g,`\xAB${Ts}`],[/ »/g,`${Ts}\xBB`],[new RegExp(`(\\d) (?=${uu}(?![\\w\xC0-\xFF]))`,"g"),`$1${Ts}`],[new RegExp(`(?<![\\d,.])(\\d{1,3})(\\d{3})(?=${Ts}${uu}(?![\\w\xC0-\xFF]))`,"g"),`$1${Ts}$2`]];function $0(i){let e=i;for(let[t,n]of G0)e=e.replace(t,n);return e}var du=new Set(["SCRIPT","STYLE","TEXTAREA","INPUT","CODE","KBD"]);function La(i){if(i.nodeType===3){let t=i.parentNode;if(!t||du.has(t.nodeName))return;let n=i.nodeValue;if(!/[:«»\d]/.test(n))return;let s=$0(n);s!==n&&(i.nodeValue=s);return}if(i.nodeType!==1||du.has(i.nodeName))return;let e=document.createTreeWalker(i,NodeFilter.SHOW_TEXT);for(let t=e.nextNode();t;t=e.nextNode())La(t)}function fu(i=document.body){La(i),new MutationObserver(t=>{for(let n of t)n.type==="characterData"?La(n.target):n.addedNodes.forEach(La)}).observe(i,{childList:!0,subtree:!0,characterData:!0})}var de="#23272b",rr="#4a4f55",Ni="#f5b800",gu="#d6d6d0",Ls="#fbfaf7",As="#e2cfa8",ic="#e4dfd5",Ht="#c62828",ln="#2e7d32",Xn="#1f4e79",oc="#e8c4a0",vu="#ff8a1f",nn=i=>Math.round(i*100)/100,sc='stroke-dasharray="6 2 1 2"';function Ie(i,e,t,{size:n=7.5,fill:s=de,anchor:r="start",weight:a=600,upper:o=!0,cls:l="",ls:c=.04}={}){return`<text${l?` class="${l}"`:""} x="${i}" y="${e}" fill="${s}" font-size="${n}" font-weight="${a}" letter-spacing="${c}em" text-anchor="${r}">${o?t.toUpperCase():t}</text>`}function Pa(i,e,t,n,s=de,r=4.5){let a=Math.hypot(t,n),o=t/a,l=n/a,c=i-o*r,h=e-l*r,u=-l*r*.36,f=o*r*.36;return`<path d="M${nn(i)} ${nn(e)} L${nn(c+u)} ${nn(h+f)} L${nn(c-u)} ${nn(h-f)} Z" fill="${s}"/>`}function pi(i,e,t,n,{c:s=Xn,w:r=1.2,s:a=4.5,both:o=!1}={}){let l=Math.hypot(t-i,n-e),c=(t-i)/l,h=(n-e)/l,u=a*.8,f=o?i+c*u:i,m=o?e+h*u:e;return`<path d="M${nn(f)} ${nn(m)} L${nn(t-c*u)} ${nn(n-h*u)}" stroke="${s}" stroke-width="${r}"/>`+Pa(t,n,t-i,n-e,s,a)+(o?Pa(i,e,i-t,e-n,s,a):"")}var Cs=(i,e,t,n)=>`<path d="M${i} ${e} L${t} ${n}" stroke="${de}" stroke-width=".7"/><circle cx="${i}" cy="${e}" r="1.3" fill="${de}"/>`,rc=(i,e,t)=>`<rect x="${i}" y="${e}" width="9" height="9" fill="${Ls}" stroke="${de}" stroke-width=".8"/>${Ie(i+4.5,e+7,String(t),{size:7,anchor:"middle",weight:700,ls:0})}`;function pu(i,e,t,{d:n=5,step:s=4}={}){let r="";for(let a=i+n;a<=e;a+=s)r+=`M${nn(a)} ${t} l${-n} ${n}`;return`<path d="${r}" stroke="${de}" stroke-width=".55"/><path d="M${i} ${t} H${e}" stroke="${de}" stroke-width="1.5"/>`}var sr=(i,e,t=1)=>`<g transform="translate(${i} ${e}) scale(${t})"><circle r="7" fill="${ln}"/><path d="M-3.4 0.2 -1 2.8 3.6 -2.4" fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></g>`,ac=(i,e,t=1)=>`<g transform="translate(${i} ${e}) scale(${t})"><circle r="7" fill="${Ht}"/><path d="M-3 -3 3 3 M3 -3 -3 3" stroke="#fff" stroke-width="1.8" stroke-linecap="round"/></g>`,Wn=i=>`<svg class="th-svg" viewBox="0 0 240 160" fill="none" stroke-linejoin="round">${i}</svg>`;function Rs(i,e,t){let n=`<rect x="${i}" y="${t}" width="${e-i}" height="9" fill="${Ni}" stroke="${de}" stroke-width="1.1"/>`;for(let s=i+6;s<e-3;s+=12)n+=`<path d="M${s} ${t+1.5} l6 6" stroke="${de}" stroke-width=".45" opacity=".55"/>`;return n}var Ui=(i,e)=>`<rect x="${i-11}" y="${e+9}" width="22" height="9" fill="${gu}" stroke="${de}" stroke-width="1"/><circle cx="${i}" cy="${e+13.5}" r="3.2" fill="${Ls}" stroke="${de}" stroke-width=".8"/>`;function fi(i,e,t,{rope:n=!0}={}){return(n?`<path d="M${i-1.5} ${e} V${t-12} M${i+1.5} ${e} V${t-12}" stroke="${rr}" stroke-width=".9"/>`:"")+`<rect x="${i-5}" y="${t-13}" width="10" height="8" rx="1" fill="${Ni}" stroke="${de}" stroke-width=".9"/><path d="M${i} ${t-5} v3 c0 3 -4.5 4 -4.5 7.5 c0 2.6 4.5 3.6 6.6 0.6" stroke="${de}" stroke-width="1.5" fill="none" stroke-linecap="round"/>`}function ki(i,e,t="",{helmet:n=Ni}={}){let s=e-64;return`<g stroke="${de}" stroke-width="1" stroke-linecap="round"><path d="M${i-5} ${e} L${i-3} ${s+38} M${i+5} ${e} L${i+3} ${s+38}" stroke-width="3.2"/><rect x="${i-7}" y="${s+14}" width="14" height="25" rx="3" fill="${vu}"/><path d="M${i-7} ${s+24} h14 M${i-7} ${s+30} h14" stroke="#e8e8e8" stroke-width="1.4"/><circle cx="${i}" cy="${s+7}" r="5.2" fill="${oc}"/><path d="M${i-6.5} ${s+5.5} a6.5 6.2 0 0 1 13 0 z" fill="${n}"/><path d="M${i-8} ${s+5.5} h16" stroke-width="1.2"/><g stroke-width="2.8" fill="none">${t}</g></g>`}var ge=120,qn=150,Ee=qn-64+18,mu=(i,e)=>`<path d="M${i-6} ${e} a6 4 0 1 0 6 -4" stroke="${Xn}" stroke-width="1.2" fill="none"/>`+Pa(i,e-4,1,0,Xn,4),W0={monter:"Monter",descendre:"Descendre",pont:"D\xE9placer le pont",chariot:"D\xE9placer le chariot",arret:"Arr\xEAt",urgence:"Arr\xEAt d'urgence",lentement:"Lentement"},xu={monter:()=>ki(ge,qn,`<path d="M${ge+7} ${Ee} L${ge+20} ${Ee+12} L${ge+20} ${Ee-12}"/><path d="M${ge-7} ${Ee} L${ge-12} ${Ee+22}"/>`)+`<path d="M${ge+20} ${Ee-12} v-7" stroke="${de}" stroke-width="1.6" stroke-linecap="round"/>`+mu(ge+20,Ee-24)+pi(ge+34,Ee,ge+34,Ee-26,{c:ln}),descendre:()=>ki(ge,qn,`<path d="M${ge+7} ${Ee} L${ge+22} ${Ee+26}"/><path d="M${ge-7} ${Ee} L${ge-12} ${Ee+22}"/>`)+`<path d="M${ge+22} ${Ee+26} l2 7" stroke="${de}" stroke-width="1.6" stroke-linecap="round"/>`+mu(ge+25,Ee+40)+pi(ge+40,Ee+8,ge+40,Ee+34,{c:ln}),pont:()=>ki(ge,qn,`<path d="M${ge+7} ${Ee} L${ge+34} ${Ee-4}"/><path d="M${ge-7} ${Ee} L${ge-12} ${Ee+22}"/>`)+`<path d="M${ge+34} ${Ee-4} l5 -6 M${ge+34} ${Ee-4} l6 -2" stroke="${de}" stroke-width="1.5" stroke-linecap="round"/>`+pi(ge+44,Ee-8,ge+64,Ee-8,{c:ln}),chariot:()=>ki(ge,qn,`<path d="M${ge+7} ${Ee} L${ge+20} ${Ee+12} L${ge+34} ${Ee+6}"/><path d="M${ge-7} ${Ee} L${ge-12} ${Ee+22}"/>`)+`<circle cx="${ge+36}" cy="${Ee+5}" r="3" fill="${oc}" stroke="${de}" stroke-width=".8"/><path d="M${ge+38} ${Ee+3} l6 0" stroke="${de}" stroke-width="1.6" stroke-linecap="round"/>`+pi(ge+48,Ee+3,ge+66,Ee+3,{c:ln}),arret:()=>ki(ge,qn,`<path d="M${ge+7} ${Ee} L${ge+40} ${Ee}"/><path d="M${ge-7} ${Ee} L${ge-12} ${Ee+22}"/>`)+pi(ge+30,Ee-10,ge+52,Ee-10,{c:Ht,both:!0}),urgence:()=>ki(ge,qn,`<path d="M${ge+7} ${Ee} L${ge+40} ${Ee}"/><path d="M${ge-7} ${Ee} L${ge-40} ${Ee}"/>`)+pi(ge+28,Ee-10,ge+52,Ee-10,{c:Ht,both:!0})+pi(ge-52,Ee-10,ge-28,Ee-10,{c:Ht,both:!0}),lentement:()=>ki(ge,qn,`<path d="M${ge+7} ${Ee} L${ge+20} ${Ee+12} L${ge+20} ${Ee-12}"/><path d="M${ge-7} ${Ee} L${ge+4} ${Ee+6} L${ge+18} ${Ee-2}"/>`)+`<path d="M${ge+20} ${Ee-12} v-7" stroke="${de}" stroke-width="1.6" stroke-linecap="round"/>`+Ie(ge+36,Ee-2,"Lent",{size:7,fill:Xn})},lc=i=>`<svg class="th-svg sig-svg" viewBox="52 74 150 82" fill="none" stroke-linejoin="round"><path d="M56 ${qn} H198" stroke="${de}" stroke-width="1.2"/>${xu[i]()}</svg>`,Ia={"Cadre l\xE9gal (Qu\xE9bec)":Wn(Ie(120,16,"Ce que la loi exige",{anchor:"middle",size:9,weight:700})+`<path d="M60 20 H180" stroke="${de}" stroke-width=".7"/><rect x="10" y="30" width="68" height="92" fill="${Ls}" stroke="${de}" stroke-width="1.2"/>`+rc(10,30,1)+`<rect x="18" y="46" width="52" height="32" fill="#fff" stroke="${de}" stroke-width=".9"/><rect x="22" y="50" width="12" height="15" fill="${ic}" stroke="${de}" stroke-width=".7"/><circle cx="28" cy="55" r="3" fill="${oc}" stroke="${de}" stroke-width=".5"/><path d="M38 53 h26 M38 59 h22 M38 65 h26 M22 71 h42" stroke="${de}" stroke-width=".7"/><rect x="35" y="90" width="18" height="18" fill="#fff" stroke="${ln}" stroke-width="1.4"/><path class="th-draw" d="M38.5 99 l4 4 l8 -9" stroke="${ln}" stroke-width="2" fill="none"/>`+Ie(44,135,"Formation",{anchor:"middle",size:8,weight:700})+Ie(44,145,"RSST 254.1",{anchor:"middle",size:6.5,fill:rr})+`<rect x="86" y="30" width="68" height="92" fill="${Ls}" stroke="${de}" stroke-width="1.2"/>`+rc(86,30,2)+Rs(92,148,48)+Ui(120,48)+fi(120,66,98)+`<g class="th-blink">${sr(140,100,.9)}</g>`+Ie(120,135,"Inspection",{anchor:"middle",size:8,weight:700})+Ie(120,145,"chaque quart",{anchor:"middle",size:6.5,fill:rr})+`<rect x="162" y="30" width="68" height="92" fill="${Ls}" stroke="${de}" stroke-width="1.2"/>`+rc(162,30,3)+`<path d="M172 44 h38 l10 10 v58 h-48 z" fill="#fff" stroke="${de}" stroke-width="1"/><path d="M210 44 v10 h10" stroke="${de}" stroke-width=".8"/>`+Ie(176,60,"CSA B167",{size:7.5,weight:700})+`<path d="M177 70 h36 M177 76 h30 M177 82 h36 M177 88 h26 M177 94 h34" stroke="${de}" stroke-width=".6"/>`+Ie(196,135,"Norme",{anchor:"middle",size:8,weight:700})+Ie(196,145,"CSA B167",{anchor:"middle",size:6.5,fill:rr})),"Charge nominale":Wn(Rs(8,232,14)+`<rect x="92" y="25" width="56" height="17" fill="${Ls}" stroke="${de}" stroke-width="1"/>`+Ie(120,32,"Charge nominale",{anchor:"middle",size:4.6,ls:0})+Ie(120,40,"5 t",{anchor:"middle",size:8,weight:800})+Ui(60,14)+fi(60,32,76)+`<path d="M60 76 L40 98 M60 76 L80 98" stroke="${ln}" stroke-width="1.2"/><rect x="30" y="98" width="60" height="34" fill="${As}" stroke="${de}" stroke-width="1.1"/>`+Ie(60,119,"4,2 t",{anchor:"middle",size:10,weight:800})+Ie(60,150,"4,2 t + 0,1 t = 4,3 t",{anchor:"middle",size:6.5,upper:!1})+sr(100,84)+Ui(180,14)+fi(180,32,76)+`<path d="M180 76 L158 98 M180 76 L202 98" stroke="${Ht}" stroke-width="1.2"/><rect x="148" y="98" width="64" height="34" fill="#9aa0a6" stroke="${de}" stroke-width="1.1"/>`+Ie(180,119,"6 t",{anchor:"middle",size:10,weight:800,fill:"#fff"})+`<g class="th-blink">${ac(222,84)}</g>`+Ie(180,150,"Surcharge : ne levez pas",{anchor:"middle",size:6.5,upper:!1,fill:Ht})+pu(6,234,133,{d:3,step:5})),"\xC9lingage et angle des \xE9lingues":Wn([[40,60,"1,15",ln],[120,45,"1,41","#b07800"],[200,30,"2",Ht]].map(([i,e,t,n])=>{let a=118-Math.tan(e*Math.PI/180)*26;return`<path d="M${i} ${a} L${i-26} 118 M${i} ${a} L${i+26} 118" stroke="${n}" stroke-width="1.8"/>`+fi(i,Math.max(8,a-30),a+4)+`<rect x="${i-34}" y="118" width="68" height="16" fill="${As}" stroke="${de}" stroke-width="1"/><path d="M${i+26-12} 118 A12 12 0 0 0 ${nn(i+26-12*Math.cos(e*Math.PI/180))} ${nn(118-12*Math.sin(e*Math.PI/180))}" stroke="${de}" stroke-width=".7"/>`+Ie(i+8,115,`${e}\xB0`,{size:6.5,weight:700})+Ie(i,150,`\xD7 ${t}`,{anchor:"middle",size:10,weight:800,fill:n,ls:0})+Ie(i,129,"2 t",{anchor:"middle",size:7,weight:700})}).join("")+Ie(120,160,"",{})),"Centre de gravit\xE9 et crochet":Wn(Rs(8,112,10)+Ui(60,10)+fi(60,28,70)+`<path d="M60 70 L36 96 M60 70 L84 96" stroke="${de}" stroke-width="1.1"/><rect x="22" y="96" width="76" height="24" fill="${As}" stroke="${de}" stroke-width="1.1"/><path d="M22 96 h34 v24 h-34 z" fill="#b9a57d" stroke="${de}" stroke-width=".6"/><path d="M60 30 V140" stroke="${Xn}" stroke-width=".7" ${sc}/><circle cx="60" cy="108" r="4" fill="${Ni}" stroke="${de}" stroke-width="1"/>`+sr(100,76)+Ie(60,150,"Crochet centr\xE9",{anchor:"middle",size:7,weight:700})+Rs(128,232,10)+Ui(196,10)+fi(196,28,70)+`<g class="th-wobble" style="transform-origin:196px 70px"><g transform="rotate(14 196 70)"><path d="M196 70 L172 96 M196 70 L220 96" stroke="${de}" stroke-width="1.1"/><rect x="158" y="96" width="76" height="24" fill="${As}" stroke="${de}" stroke-width="1.1"/><path d="M158 96 h34 v24 h-34 z" fill="#b9a57d" stroke="${de}" stroke-width=".6"/><circle cx="180" cy="108" r="4" fill="${Ni}" stroke="${de}" stroke-width="1"/></g></g><path d="M196 30 V140" stroke="${Xn}" stroke-width=".7" ${sc}/><g class="th-blink">${ac(228,64)}</g>`+Ie(180,150,"Crochet d\xE9cal\xE9",{anchor:"middle",size:7,weight:700,fill:Ht})),"Balancement de la charge":Wn(Rs(6,234,12)+`<g class="pr-trolley">${Ui(80,12)}<g class="pr-pend" style="transform-origin:80px 30px">${fi(80,30,96)}<path d="M80 96 L64 112 M80 96 L96 112" stroke="${de}" stroke-width="1.1"/><rect x="56" y="112" width="48" height="20" fill="${As}" stroke="${de}" stroke-width="1.1"/></g></g><rect x="196" y="58" width="12" height="82" fill="${ic}" stroke="${de}" stroke-width="1"/>`+Ie(202,54,"Colonne",{anchor:"middle",size:5.5})+pi(30,150,90,150,{c:Xn})+Ie(96,152,"D\xE9marrage brusque",{size:6.5,upper:!1})+`<path d="M80 30 V140" stroke="${Xn}" stroke-width=".6" ${sc}/>`+pu(4,236,140,{d:3,step:5}).replace("M4 140 H236","M4 140 H236")),"Zone de levage et personnes":Wn(`<rect x="10" y="16" width="220" height="124" fill="${ic}" stroke="${de}" stroke-width="1.2"/>`+Ie(14,12,"Vue de dessus",{size:6})+`<rect x="92" y="56" width="56" height="44" fill="#fff" stroke="${Ht}" stroke-width="1.2" stroke-dasharray="4 2"/>`+Ie(120,53,"Poste de travail",{anchor:"middle",size:5.5,fill:Ht})+`<circle cx="120" cy="78" r="7" fill="${vu}" stroke="${de}" stroke-width="1"/><circle cx="120" cy="78" r="3.4" fill="${Ni}" stroke="${de}" stroke-width=".7"/><path d="M30 78 H210" stroke="${Ht}" stroke-width="1.2" stroke-dasharray="3 3" opacity=".8"/><g class="th-blink">${ac(120,110,.8)}</g><path d="M30 78 V30 H210 V78" stroke="${ln}" stroke-width="2" stroke-dasharray="5 3"/>`+Pa(210,80,0,1,ln,6)+sr(120,30,.8)+`<rect x="22" y="70" width="16" height="16" fill="${As}" stroke="${de}" stroke-width="1"/>`+Ie(30,98,"D\xE9part",{anchor:"middle",size:5.5})+`<rect x="202" y="88" width="16" height="16" fill="none" stroke="${de}" stroke-width="1" stroke-dasharray="2 2"/>`+Ie(210,114,"D\xE9pose",{anchor:"middle",size:5.5})+Ie(120,152,"Jamais de charge au-dessus d'une personne",{anchor:"middle",size:7,upper:!1,weight:700})),"Communication et signaux":Wn(["monter","descendre","pont","arret","urgence","chariot"].map((i,e)=>{let t=30+e%3*78,n=e<3?76:152;return`<g transform="translate(${t} ${n-10}) scale(.62) translate(-120 -150)">${xu[i]()}</g>`+Ie(t+12,n,W0[i],{anchor:"middle",size:5.8,weight:700})}).join("")),"Inspection et fin de course":Wn(Rs(6,160,10)+Ui(60,10)+`<rect x="74" y="20" width="10" height="7" fill="${Ht}" stroke="${de}" stroke-width=".8"/>`+Cs(79,27,100,40)+Ie(102,42,"Fin de course",{size:5.5})+fi(60,28,100)+Cs(58,54,30,50)+Ie(4,47,"C\xE2ble",{size:5.5})+`<path d="M55.5 98 l3.5 -4" stroke="${ln}" stroke-width="1.2"/>`+Cs(56,96,26,108)+Ie(4,116,"Linguet",{size:5.5})+Cs(61,102,92,120)+Ie(80,129,"Crochet",{size:5.5})+`<path d="M140 19 V58" stroke="${de}" stroke-width=".8"/><rect x="128" y="58" width="24" height="56" rx="3" fill="${Ni}" stroke="${de}" stroke-width="1.1"/><circle cx="140" cy="67" r="5" fill="${Ht}" stroke="${de}" stroke-width=".8"/>`+[0,1,2].map(i=>`<rect x="132" y="${77+i*11}" width="7" height="7" fill="#222" /><rect x="141" y="${77+i*11}" width="7" height="7" fill="#222"/>`).join("")+Cs(145,66,172,60)+Ie(174,62,"Arr\xEAt d'urgence",{size:5.5})+Cs(152,96,172,98)+Ie(174,100,"Bo\xEEte de commande",{size:5.5})+`<path d="M178 132 c10 -12 30 -12 40 0" stroke="${Xn}" stroke-width="4" fill="none"/>`+Ie(198,146,"\xC9lingues",{anchor:"middle",size:5.5})+`<rect x="194" y="120" width="8" height="5" fill="#fff" stroke="${de}" stroke-width=".5"/>`),"\xC9nergie et cadenassage":Wn(`<rect x="40" y="18" width="80" height="110" fill="${gu}" stroke="${de}" stroke-width="1.3"/>`+Ie(80,32,"Sectionneur",{anchor:"middle",size:7,weight:700})+Ie(80,41,"principal",{anchor:"middle",size:6})+`<rect x="114" y="66" width="18" height="10" fill="${rr}" stroke="${de}" stroke-width="1"/><path d="M128 71 L148 96" stroke="${Ht}" stroke-width="5" stroke-linecap="round"/>`+Ie(108,60,"ON",{size:5.5,anchor:"end"})+Ie(108,98,"OFF",{size:5.5,anchor:"end",weight:800})+`<path d="M150 100 v-8 a6 6 0 0 1 12 0 v8" stroke="${de}" stroke-width="2" fill="none"/><rect x="146" y="100" width="20" height="16" rx="2" fill="${Ht}" stroke="${de}" stroke-width="1"/><path d="M156 116 v8" stroke="${de}" stroke-width=".8"/><rect x="146" y="124" width="22" height="28" fill="#fff" stroke="${de}" stroke-width="1"/>`+Ie(157,133,"Danger",{anchor:"middle",size:5,fill:Ht,weight:800})+Ie(157,141,"Ne pas",{anchor:"middle",size:4.4})+Ie(157,147,"utiliser",{anchor:"middle",size:4.4})+`<g class="th-blink">${sr(196,108)}</g>`+Ie(196,126,"Cadenass\xE9",{anchor:"middle",size:6,weight:700})+`<path d="M40 140 H120" stroke="${de}" stroke-width=".7"/>`+Ie(80,150,"Aucun d\xE9marrage possible",{anchor:"middle",size:6,upper:!1}))};var N=i=>document.querySelector(i),ut=i=>[...document.querySelectorAll(i)],Te=i=>String(i).replace(/[&<>"]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[e]),yu=i=>Te(i).replace(/\*\*(.+?)\*\*/g,"<b>$1</b>"),vn=i=>{let e=[...i];for(let t=e.length-1;t>0;t--){let n=Math.floor(Math.random()*(t+1));[e[t],e[n]]=[e[n],e[t]]}return e},Oi=(i,e=1)=>i.toFixed(e).replace(".",","),Fi=(i,e,t)=>Math.max(e,Math.min(t,i)),St={get(i,e){try{let t=localStorage.getItem("pont-"+i);return t===null?e:JSON.parse(t)}catch{return e}},set(i,e){try{localStorage.setItem("pont-"+i,JSON.stringify(e))}catch{}}},q0=i=>[i.t+".",i.d,...i.p].join(" "),mi=1/120,_u=["pointerdown","mousedown","touchstart","keydown","click","wheel"],X0=new C,bu=new C,gi=[.8,.9,1,1.15,1.3,1.5,1.75],cc=class{constructor(){this.muted=!1,this.ctx=null}init(){if(!this.ctx)try{let e=window.AudioContext||window.webkitAudioContext;this.ctx=new e,this.master=this.ctx.createGain(),this.master.gain.value=.5,this.master.connect(this.ctx.destination);let t=this.ctx.createOscillator(),n=this.ctx.createBiquadFilter(),s=this.ctx.createGain();t.type="sawtooth",t.frequency.value=70,n.type="lowpass",n.frequency.value=300,s.gain.value=0,t.connect(n),n.connect(s),s.connect(this.master),t.start(),this.motor={o:t,g:s}}catch{this.ctx=null}}setMuted(e){this.muted=e,this.master&&(this.master.gain.value=e?0:.5)}tone(e,t,n="square",s=.25,r=0){if(!this.ctx)return;let a=this.ctx.currentTime+r,o=this.ctx.createOscillator(),l=this.ctx.createGain();o.type=n,o.frequency.value=e,l.gain.setValueAtTime(s,a),l.gain.exponentialRampToValueAtTime(.001,a+t),o.connect(l),l.connect(this.master),o.start(a),o.stop(a+t+.05)}horn(){this.tone(440,.6,"square",.18),this.tone(554,.6,"square",.14)}thud(e=1){this.tone(70,.35*e+.1,"sine",.6*e),this.tone(140,.12,"triangle",.25*e)}snap(){this.tone(1800,.08,"square",.2),this.tone(900,.2,"sawtooth",.15,.03)}ding(){this.tone(880,.18,"sine",.2),this.tone(1320,.25,"sine",.15,.12)}buzz(){this.tone(160,.35,"sawtooth",.2)}setMotor(e,t){this.motor&&(this.motor.g.gain.setTargetAtTime(e*.12,this.ctx.currentTime,.08),this.motor.o.frequency.setTargetAtTime(60+e*50+(t?30:0),this.ctx.currentTime,.1))}},hc=class{constructor(){this.keys=new Set,this.pd=new Set,this.zone=new Map,this.onAction=null,this.enabled=!1,this.device=matchMedia&&matchMedia("(pointer: coarse)").matches?"touch":"kbd",this.padWas=!1,this.onPad=null,this.onMenuA=null,addEventListener("keydown",e=>{if(e.target.closest&&e.target.closest("input, select, textarea"))return;e.repeat||(this.device="kbd");let t=e.key.length===1?e.key.toLowerCase():e.key;if(!(!this.enabled&&t!=="Escape")){if(["ArrowUp","ArrowDown","ArrowLeft","ArrowRight"," "].includes(t)&&e.preventDefault(),!e.repeat){let n={h:"horn",Enter:"rig"," ":"estop",e:"on",c:"camera",Escape:"pause"};n[t]&&this.onAction&&this.onAction(n[t])}this.keys.add(t),e.shiftKey&&this.keys.add("Shift")}}),addEventListener("keyup",e=>{let t=e.key.length===1?e.key.toLowerCase():e.key;this.keys.delete(t),e.shiftKey||this.keys.delete("Shift")}),addEventListener("blur",()=>{this.keys.clear(),this.pd.clear()}),this.padPrev={}}bindPendant(e,t){let n=e.querySelector(".pd-cross");if(e.querySelectorAll("[data-pd]").forEach(a=>{let o=a.dataset.pd,l=["up","down","n","s","e","o"].includes(o);if(a.addEventListener("pointerdown",c=>{if(!(c.pointerType!=="mouse"&&n&&n.contains(a)))if(c.preventDefault(),c.pointerType!=="mouse"&&(this.device="touch"),l){this.pd.add(o),a.classList.add("on"),a.dataset.y0=c.clientY;try{a.setPointerCapture(c.pointerId)}catch{}}else o==="fast"?(this.pd.has("fast")?this.pd.delete("fast"):this.pd.add("fast"),a.classList.toggle("on",this.pd.has("fast"))):t({estop:"estop",on:"on",horn:"horn",rig:"rig"}[o])}),l){(o==="up"||o==="down")&&a.addEventListener("pointermove",c=>{if(c.pointerType==="mouse"||!this.pd.has(o))return;let h=(c.clientY-+a.dataset.y0)*(o==="up"?-1:1);h>28?this.pd.add("fasth"):h<14&&this.pd.delete("fasth")});for(let c of["pointerup","pointercancel","lostpointercapture"])a.addEventListener(c,()=>{this.pd.delete(o),this.pd.delete("fasth"),a.classList.remove("on")})}}),!n)return;let s=()=>{let a=new Set;this.zone.forEach(o=>o.forEach(l=>a.add(l))),n.querySelectorAll("[data-pd]").forEach(o=>o.classList.toggle("on",a.has(o.dataset.pd))),n.classList.toggle("fast",a.has("fastz"))},r=a=>{let o=n.getBoundingClientRect(),l=a.clientX-(o.left+o.width/2),c=a.clientY-(o.top+o.height/2),h=Math.abs(l),u=Math.abs(c),f=new Set;Math.hypot(l,c)>Math.min(o.width,o.height)*.1&&(u>h*.45&&f.add(c<0?"n":"s"),h>u*.45&&f.add(l>0?"e":"o"),Math.max(h/(o.width/2),u/(o.height/2))>1.12&&f.add("fastz")),this.zone.set(a.pointerId,f),s()};n.addEventListener("pointerdown",a=>{if(a.pointerType!=="mouse"){a.preventDefault(),this.device="touch";try{n.setPointerCapture(a.pointerId)}catch{}r(a)}}),n.addEventListener("pointermove",a=>{this.zone.has(a.pointerId)&&r(a)});for(let a of["pointerup","pointercancel","lostpointercapture"])n.addEventListener(a,o=>{this.zone.delete(o.pointerId)&&s()})}read(){let e=this.keys,t=new Set(this.pd);this.zone.forEach(c=>c.forEach(h=>t.add(h)));let n=(...c)=>c.some(h=>e.has(h)),s=(n("ArrowUp","w")||t.has("n")?1:0)-(n("ArrowDown","s")||t.has("s")?1:0),r=(n("ArrowRight","d")||t.has("e")?1:0)-(n("ArrowLeft","a")||t.has("o")?1:0),a=(n("r")||t.has("up")?1:0)-(n("f")||t.has("down")?1:0),o=e.has("Shift")||t.has("fast")||t.has("fastz")||t.has("fasth"),l=navigator.getGamepads?[...navigator.getGamepads()].find(c=>c&&c.connected):null;if(!!l!==this.padWas&&(this.padWas=!!l,this.onPad&&this.onPad(!!l)),l){let c=y=>l.axes[y]||0,h=c(0),u=c(1),f=Math.hypot(h,u),m=f>.15?Math.min(1,(f-.15)/.75)/f:0,g=c(3),v=Math.abs(g)>.15?Math.min(1,(Math.abs(g)-.15)/.75):0,p=y=>!!(l.buttons[y]&&l.buttons[y].pressed),d=(p(12)?1:0)-(p(13)?1:0)||-u*m,w=(p(15)?1:0)-(p(14)?1:0)||h*m;(d||w||v||l.buttons.some(y=>y&&y.pressed))&&(this.device="pad"),s=s||d,r=r||w,a=a||-Math.sign(g)*v,o=o||l.buttons[7]&&l.buttons[7].value>.5;let S={0:"horn",1:"estop",2:"rig",3:"camera",8:"on",9:"pause"};for(let[y,O]of Object.entries(S)){let T=p(+y);T&&!this.padPrev[y]&&this.onAction&&(this.enabled||O==="pause"?this.onAction(O):+y==0&&this.onMenuA&&this.onMenuA()),this.padPrev[y]=T}}return this.enabled?{bridge:s,trolley:r,hoist:a,fast:o}:{bridge:0,trolley:0,hoist:0,fast:!1}}},uc=class{constructor(){this.settings=Object.assign({inspection:!0,sound:!0,quality:"high",pass:75,scale:"auto",narration:!0,narrSlides:!1,student:!1},St.get("settings",{})),this.store=St,this.EXERCISES=ui,this.DEMOS=Mt,this.PARTS=st,this.mode="menu",this.camIdx=0,this.progress=St.get("progress",{})||{},this.best=St.get("best",{})||{},this.settings.drive||(this.settings.drive="initiation"),this.sfx=new cc,this.sfx.setMuted(!this.settings.sound),this.narrator=new Aa,this.narrator.setEnabled(!0),this.input=new hc,this.input.onAction=t=>this.action(t),this.input.onPad=t=>this.flash(t?"Manette connect\xE9e. Bouton Menu \u2630 : pause. Aide : Outils, Manette.":"Manette d\xE9branch\xE9e."),this.input.onMenuA=()=>this.padPrimary(),this.input.bindPendant(N("#pendant"),t=>this.action(t)),this.explorer=new wa(this),this.home3d=new Ra(this),this.overview={yaw:.4,pitch:.5,dist:30},this.bindUI(),this.applyLook(),this.applyTouch(),this.buildMenu(),this.phone=tu(this,{kicker:"Pont roulant",title:"Utilisation s\xE9curitaire du pont roulant",machine:"discover",machineLabel:"Le pont",practice:"ex",practiceTabs:["ex"],slide:t=>{this.mode==="menu"&&this.currentTab==="theory"&&(this.theoryUser=!0,this.showTheorySlide(this.theoryIdx+t))}}),this.applyLook(),this.clock=new la,this.acc=0,N("#loading").classList.add("hidden"),this.syncNav(),this.need3D=()=>this.init3D();for(let t of _u)addEventListener(t,this.need3D,{capture:!0,passive:!0});let e=()=>{this.step3D()&&setTimeout(e,0)};requestAnimationFrame(()=>setTimeout(e,0)),setTimeout(()=>{this.steps3D||e()},250)}step3D(){if(this.ready3D||this.busy3D)return!1;let e=this.steps3D||(this.steps3D=[()=>{this.initRenderer(),this.explorer.bindPointer()},()=>{this.world=new ga(this.scene),this.crane=new pa(this.scene),this.crane.addDisconnect(this.scene,Je-.32,-ze-.55,-Math.PI/2)},()=>{this.sim=new xa(this.world),this.safety=new ya(this.sim,this.world,(n,s,r)=>this.toast(n,s,r)),this.sim.on((n,s)=>this.onSimEvent(n,s));let t=new qt().setFromPoints([new C,new C(0,-1,0)]);this.plumb=new Qr(t,new ia({color:2847641,dashSize:.18,gapSize:.12,transparent:!0,opacity:.9})),this.plumb.computeLineDistances(),this.plumb.visible=!1,this.plumb.frustumCulled=!1,this.scene.add(this.plumb),this.clock.getDelta(),this.loop()}]);this.busy3D=!0;try{e.shift()()}catch(t){console.error(t),e.length=0;let n=N("#loading");n.textContent="Erreur : impossible de d\xE9marrer la formation. La formation exige WebGL. "+t.message,n.classList.remove("hidden")}finally{this.busy3D=!1}if(!e.length){this.ready3D=!0;for(let t of _u)removeEventListener(t,this.need3D,{capture:!0})}return!this.ready3D}init3D(){for(;this.step3D(););}ensure3D(){this.ready3D||this.init3D()}initRenderer(){let e=this.renderer=new Yr({antialias:!0,preserveDrawingBuffer:!1});e.setPixelRatio(Math.min(2,window.devicePixelRatio||1)),e.setSize(innerWidth,innerHeight),e.shadowMap.enabled=this.settings.quality!=="low",e.shadowMap.type=Al,e.outputColorSpace=Dt,e.toneMapping=Cl,e.toneMappingExposure=1.05,N("#app").appendChild(e.domElement);let t=this.scene=new ms;t.background=new He(13226973),t.fog=new Zr(13226973,45,110);let n=new ps(e);t.environment=n.fromScene(new fa,.04).texture,t.environmentIntensity=.6,t.add(new ra(16777215,8422538,1));let s=new oa(16777215,1.6);s.position.set(10,26,8),s.castShadow=!0,s.shadow.mapSize.set(2048,2048),Object.assign(s.shadow.camera,{left:-26,right:26,top:14,bottom:-14,near:1,far:70}),s.shadow.bias=-6e-4,t.add(s),this.camera=new zt(55,innerWidth/innerHeight,.05,200),this.camera.position.set(-18,6,12),this.camera.lookAt(0,4,0),addEventListener("resize",()=>{e.setSize(innerWidth,innerHeight),this.camera.aspect=innerWidth/innerHeight,this.camera.updateProjectionMatrix(),this.settings.scale==="auto"&&this.applyLook(),this.fitSlideText()});let r=null;e.domElement.addEventListener("pointerdown",a=>{r={x:a.clientX,y:a.clientY}}),addEventListener("pointerup",()=>{r=null}),addEventListener("pointermove",a=>{if(!r||this.mode==="explore")return;let o=this.overview;o.yaw-=(a.clientX-r.x)*.006,o.pitch=Fi(o.pitch+(a.clientY-r.y)*.004,.1,1.4),r={x:a.clientX,y:a.clientY}}),e.domElement.addEventListener("wheel",a=>{this.mode!=="explore"&&(this.overview.dist=Fi(this.overview.dist*(a.deltaY>0?1.1:.9),8,60))},{passive:!0})}simState(){let e=this.sim;return{x:e.x,z:e.z,hookY:e.hookY,swingX:e.thx,swingZ:e.thz}}loop(){requestAnimationFrame(()=>this.loop());let e=Math.min(.05,this.clock.getDelta()),t=this.clock.elapsedTime;this.mode==="play"?this.updatePlay(e):this.mode==="demo"?this.updateDemo(e):this.input.read(),this.world.update(this.mode==="demo"?0:e),this.crane.beaconOn=this.sim.moving,this.crane.update(this.simState(),t);let n=!!this.sim.hookFall;this.crane.ropes.forEach(s=>{s.visible=!n});for(let s of this.world.loads)s.updateSlings(this.crane.hookPos,(s===this.sim.load,-1));if(this.updatePlumb(),this.mode==="menu"&&this.home3d.update(e,t),this.mode==="explore"?this.explorer.update(e):["play","demo","pause"].includes(this.mode)?this.updateCamera(e):this.mode!=="shot"&&this.idleCamera(t),this.render(),this.mode==="play"||this.mode==="demo"){let s=Math.max(Math.abs(this.sim.vx)/.9,Math.abs(this.sim.vz)/.6,Math.abs(this.sim.vy)/.22);this.sfx.setMotor(Math.min(1,s),Math.abs(this.sim.vy)>.01)}else this.sfx.setMotor(0)}updatePlumb(){let e=this.mode==="play"&&this.sim.assist&&!this.sim.hookFall;if(this.plumb.visible=e,!e)return;let t=this.sim.load&&this.sim.load.lifted?this.sim.load:null,n=this.crane.hookPos,s=t?t.x:n.x,r=t?t.z:n.z,a=t?t.g.position.y:n.y-.25;this.plumb.position.set(s,a,r),this.plumb.scale.set(1,Math.max(.01,a-.02),1)}render(){let e=this.renderer;if(this.mode==="explore"&&document.body.classList.contains("xp-catalog")){let t=N("#xp-view").getBoundingClientRect(),n=innerHeight;e.setScissorTest(!1),e.setViewport(0,0,innerWidth,n),e.setClearColor(14673644,1),e.clear(),this.camera.aspect=t.width/t.height,this.camera.updateProjectionMatrix(),e.setViewport(t.left,n-t.bottom,t.width,t.height),e.setScissor(t.left,n-t.bottom,t.width,t.height),e.setScissorTest(!0),e.render(this.scene,this.camera),e.setScissorTest(!1),e.setViewport(0,0,innerWidth,n);return}this.camera.aspect!==innerWidth/innerHeight&&(this.camera.aspect=innerWidth/innerHeight,this.camera.updateProjectionMatrix()),e.render(this.scene,this.camera)}idleCamera(e){let t=e*.04;this.camera.position.set(Math.sin(t)*22,7.5,Math.cos(t)*16),this.camera.lookAt(0,5.5,0)}updateCamera(e){let t=this.sim,n=this.crane.hookPos,s=this.camera,r=t.load&&t.load.lifted?t.load.g.position:null,a=X0.set(n.x,r?r.y+.4:Fi(n.y*.7,1,4.5),n.z),o;if(this.mode==="demo"&&this.demo){let c=this.demo.cam;o=bu.set(...c.pos);let h=(this.camLook||(this.camLook=new C)).set(...c.look).lerp(a,.35);this.shake>0&&(this.shake=Math.max(0,this.shake-e),o.y+=(Math.random()-.5)*this.shake*.4),s.position.lerp(o,this.camSnap?1:Math.min(1,e*2)),this.camSnap=!1,s.lookAt(h);return}let l=this.camIdx%3;if(l===0)o=bu.set(Fi(n.x-8.5,-Je-2,Je),1.7,Fi(n.z+2.5,-ze+.5,ze+1.5)),this.opPos=this.opPos||o.clone(),this.opPos.lerp(o,Math.min(1,e*1.2)),s.position.copy(this.opPos),s.lookAt(a);else if(l===1){let c=this.overview;s.position.set(n.x-Math.cos(c.yaw)*Math.cos(c.pitch)*c.dist,1+Math.sin(c.pitch)*c.dist,n.z+Math.sin(c.yaw)*Math.cos(c.pitch)*c.dist),s.lookAt(n.x,2.5,n.z)}else{s.position.set(t.x-.01,22,t.z),s.up.set(1,0,0),s.lookAt(t.x,0,t.z),s.up.set(0,1,0);return}s.up.set(0,1,0)}showScreen(e){ut(".screen").forEach(t=>t.classList.add("hidden")),e&&N(e).classList.remove("hidden"),e&&e!=="#pause"&&N("#hud").classList.add("hidden"),this.input.enabled=!e&&this.mode==="play",this.syncNav()}syncNav(){let e=["inspection","brief","play","pause","report","demo","demo-end"].includes(this.mode);document.body.classList.toggle("with-nav",!e),document.body.classList.toggle("in-play",this.mode==="play"||this.mode==="pause"),document.body.classList.toggle("demo",this.mode==="demo"||this.mode==="demo-end")}navWidth(){return!document.body.classList.contains("with-nav")||document.body.classList.contains("phone-ui")?0:N("#side-nav").getBoundingClientRect().right}selectTab(e){if(!this.unlocked(e)){let n=Gn.findIndex(r=>r.tab===e),s=Gn.slice(1,n).find(r=>!this.stepReq(r.tab).done);if(s){this.flash(`\xC9tape verrouill\xE9e. Terminez d'abord l'\xE9tape ${s.n}, ${s.title} : ${this.stepReq(s.tab).text}.`);return}}if(this.setNavOpen(!1),(this.mode==="demo"||this.mode==="demo-end")&&this.quitDemo(!0),e==="discover"){this.ensure3D(),ut(".tabs button[data-tab]").forEach(n=>n.classList.toggle("active",n.dataset.tab===e)),this.syncNavToggle(),this.currentTab=e,this.mode!=="explore"&&this.explorer.start(null),this.enterStep(e);return}this.mode==="explore"&&this.explorer.exit(null),this.mode==="quiz"&&(this.mode="menu"),this.mode="menu",this.showScreen("#menu"),this.currentTab=e,ut(".tabs button[data-tab]").forEach(n=>n.classList.toggle("active",n.dataset.tab===e)),this.syncNavToggle(),ut(".tab").forEach(n=>n.classList.toggle("active",n.id==="tab-"+e));let t=N(".menu-main");t&&(t.scrollTop=0),this.enterStep(e),e==="theory"&&requestAnimationFrame(()=>this.fitSlideText())}enterStep(e){let t=Ss(e);this.stepsSeen=this.stepsSeen||St.get("stepsSeen",{}),t&&t.n&&(this.stepsSeen[e]=!0,St.set("stepsSeen",this.stepsSeen)),this.syncSteps(),t&&this.speakPage(e==="home"?_a:t.voice)}setNavOpen(e){document.body.classList.toggle("nav-open",e);let t=N("#nav-toggle");t&&t.setAttribute("aria-expanded",String(e))}syncNavToggle(){let e=N("#nav-toggle .nt-cur"),t=N(".tabs button.active");e&&t&&(e.innerHTML=t.innerHTML)}stepReq(e){let t=this.progress,n=this.settings.level,s=n==="experimente"&&!!t.placement;if(n==="connais"||s){if(e==="theory")return{done:!!t.theoryQuiz||s,text:`r\xE9ussir le quiz de s\xE9curit\xE9 (80 %)${t.theoryQuiz||s?" \u2714":""}`};if(e==="discover")return{done:!!t.partsQuiz||s,text:`r\xE9ussir le quiz des pi\xE8ces (80 %)${t.partsQuiz||s?" \u2714":""}`};if(e==="demo")return{done:!!t.demosQuiz||s||Mt.every(r=>(this.demosSeen||{})[r.id]),text:`r\xE9ussir le quiz de pr\xE9vention ou voir toutes les d\xE9monstrations${t.demosQuiz||s?" \u2714":""}`};if(e==="synth")return{done:!!t.review||s,text:`r\xE9ussir le quiz de r\xE9vision (80 %)${t.review||s?" \u2714":""}`}}return e==="theory"?{done:on.every(r=>this.theoryRead&&this.theoryRead[r.t])&&!!t.theoryQuiz,text:"voir toutes les vignettes et r\xE9ussir le quiz de s\xE9curit\xE9"}:e==="discover"?{done:this.explorer&&this.explorer.allKeySeen()&&!!t.partsQuiz,text:"voir les pi\xE8ces essentielles et r\xE9ussir le quiz des pi\xE8ces"}:e==="demo"?{done:Mt.every(r=>(this.demosSeen||{})[r.id]),text:"voir toutes les d\xE9monstrations"}:e==="synth"?{done:!!t.review,text:"r\xE9ussir le quiz de r\xE9vision"}:e==="ex"?{done:!1,text:""}:{done:!0,text:""}}unlocked(e){if(!this.settings.student)return!0;if(this.settings.level==="experimente")return e!=="ex"||!!this.progress.placement;let t=Gn.findIndex(n=>n.tab===e);return Gn.slice(1,t).every(n=>this.stepReq(n.tab).done)}progressSet(e){this.progress[e]=!0,St.set("progress",this.progress),this.syncSteps()}syncSteps(){for(let e of Gn){let t=N(`.tabs button[data-tab="${e.tab}"]`);if(!t)continue;let n=e.n&&e.tab!=="home"&&(this.settings.student?this.stepReq(e.tab).done:(this.stepsSeen||{})[e.tab]);t.classList.toggle("done",!!n),t.classList.toggle("visited",!!n),t.classList.toggle("locked",!this.unlocked(e.tab));let s=N(`#course-path li[data-step="${e.tab}"]`);s&&(s.classList.toggle("done",!!n),s.classList.toggle("visited",!!n),s.classList.toggle("locked",!this.unlocked(e.tab)));let r=N(`[data-req="${e.tab}"]`);if(r){let a=this.stepReq(e.tab);r.hidden=!this.settings.student||!a.text,r.innerHTML=a.done?"<b>\u2714 \xC9tape termin\xE9e.</b> L'\xE9tape suivante est ouverte dans le menu des sections.":`<b>Pour terminer cette \xE9tape :</b> ${Te(a.text)}.`}}document.body.classList.toggle("student",!!this.settings.student)}flash(e){let t=N("#flash");t||(t=document.createElement("div"),t.id="flash",t.setAttribute("role","status"),document.body.appendChild(t)),t.textContent=e,t.classList.add("on"),clearTimeout(this.flashT),this.flashT=setTimeout(()=>t.classList.remove("on"),4200)}speakPage(e){!this.settings.narrSlides||!e||this.narrator.sayAll([e])}syncVoiceBtn(){let e=N("#voice-btn");e&&(e.classList.toggle("off",!this.settings.narrSlides),e.setAttribute("aria-pressed",String(!!this.settings.narrSlides)))}buildMenu(){ut(".app-version").forEach(n=>{n.textContent=`v${Hl}`});let e=n=>`<svg class="sec-ico" aria-hidden="true"><use href="#ic-${n}"/></svg>`;N("#home-fig").innerHTML=`<img src="assets/pont-roulant.webp?v=${Hl}" width="900" height="700" decoding="async" alt="Le pont roulant bipoutre de 5 t utilis\xE9 dans la formation"><canvas id="home-3d" aria-hidden="true"></canvas>`,N("#course-path").innerHTML=Gn.filter(n=>n.tab!=="home").map(n=>`<li data-step="${n.tab}"${n.practice?' class="practice"':""}><button data-goto="${n.tab}">${e(n.icon)}${n.practice?'<span class="p-tag">Pratique</span>':""}<span class="p-step">${n.practice?"":n.n+". "}${n.title}</span><span class="p-goal">${n.goal}</span></button></li>`).join("");for(let n of Gn){let s=N(`#tab-${n.tab} .sec-head`);if(!s)continue;let r=n.practice?"":`<span class="step-num" aria-hidden="true">${String(n.n).padStart(2,"0")}</span>`,a=n.practice?"":`\xC9tape ${n.n} sur ${su}`,o=n.tab==="theory"?'<div class="sec-tools"><button class="sec-reset" id="sec-reset" title="Pour un nouveau groupe, remettre toutes les vignettes \xE0 \xAB non consult\xE9e \xBB"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 12a9 9 0 1 0 3-6.7" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/><path d="M3 4v5h5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>Tout d\xE9cocher</button></div>':"";s.classList.toggle("teal",!!n.n&&n.n%2===0),s.classList.toggle("slim",!!n.practice),s.innerHTML=`${e(n.icon)}${r}<div>${a?`<span class="kicker">${a}</span>`:""}<h2 class="tab-title">${n.title}</h2><p class="lead">${n.lead}</p><p class="req" data-req="${n.tab}" hidden></p></div>${o}`}let t=N("#sec-reset");t&&t.addEventListener("click",()=>this.resetTheory()),N("#level-row").innerHTML=Zl.map(n=>`<button type="button" class="level-btn" role="radio" aria-checked="false" data-level="${n.id}"><b>${Te(n.t)}</b><span>${Te(n.d)}</span></button>`).join(""),ut("#level-row [data-level]").forEach(n=>n.addEventListener("click",()=>this.setLevel(n.dataset.level))),this.syncLevel(),this.buildTheoryDeck(),this.buildCalc(),this.buildDemoCards(),this.buildExerciseCards(),this.buildSynth(),this.syncSteps(),this.syncVoiceBtn(),this.selectTab("home")}buildTheoryDeck(){this.theoryRead=St.get("theoryRead",{})||{},N("#theory").innerHTML=`<div class="sec-deck">
      <div class="sec-strip" role="tablist">${on.map((e,t)=>`<button class="sec-thumb${this.theoryRead[e.t]?" read":""}" role="tab" data-slide="${t}" title="${Te(e.t)}">
        <span class="th-mini">${Ia[e.t]||""}</span><span class="th-word">${Te(e.w)}</span><i class="seen">\u2714</i></button>`).join("")}
        <button class="sec-thumb sec-quiz" data-act="quiz-rules" data-from="theory" title="Quiz de l'\xE9tape : r\xE9viser les r\xE8gles de s\xE9curit\xE9"><span class="th-mini"><svg class="sec-ico" aria-hidden="true"><use href="#ic-quiz"/></svg></span><span class="th-word">Quiz</span><i class="seen">\u2714</i></button></div>
      <div class="sec-slide" id="sec-slide"></div>
    </div>`,ut("#theory .sec-thumb[data-slide]").forEach(e=>e.addEventListener("click",()=>{this.theoryUser=!0,this.showTheorySlide(+e.dataset.slide)})),this.resetTheory=()=>{this.theoryRead={},St.set("theoryRead",{}),ut("#theory .sec-thumb[data-slide]").forEach(e=>e.classList.remove("read")),this.markTheoryRead(on[this.theoryIdx])},this.showTheorySlide(0)}showTheorySlide(e){let t=on.length;e=(e+t)%t,this.theoryIdx=e;let n=on[e],s=N("#sec-slide"),r=n.w==="\xC9lingage"?`<p class="th-more"><button class="sec-link" data-act="calc">Calculateur d'\xE9lingage \u25B8</button></p>`:"",a=n.w==="Signaux";s.classList.toggle("sig-slide",a),s.innerHTML=`${a?this.signalsHTML():`<figure class="th-fig">${Ia[n.t]||""}${n.img?`<figcaption>${Te(n.img)}</figcaption>`:""}</figure>`}
      <div class="sec-text"><h3>${Te(n.t)}</h3><p class="th-danger"><span class="th-warn" aria-label="Important">\u26A0</span> <span>${yu(n.d)}</span></p><ul>${n.p.map(o=>`<li>${yu(o)}</li>`).join("")}</ul>${r}</div>`,ut("#theory .sec-thumb[data-slide]").forEach(o=>{let l=+o.dataset.slide===e;o.classList.toggle("on",l),o.setAttribute("aria-selected",String(l))}),a&&this.bindSignals(),this.markTheoryRead(n),requestAnimationFrame(()=>this.fitSlideText()),this.theoryUser&&this.speakPage(q0(n))}fitSlideText(){let e=N("#sec-slide .sec-text");if(!e||e.offsetParent===null)return;if(innerWidth<=1e3){e.style.fontSize="";return}let t=1.25;for(e.style.fontSize=t+"em";e.scrollHeight>e.clientHeight+1&&t>.68;)t-=.03,e.style.fontSize=t.toFixed(2)+"em"}markTheoryRead(e){let t=on.every(s=>this.theoryRead[s.t]);this.theoryRead[e.t]=!0,St.set("theoryRead",this.theoryRead);let n=N(`#theory .sec-thumb[data-slide="${on.indexOf(e)}"]`);n&&n.classList.add("read"),this.settings.student&&this.syncSteps(),!t&&on.every(s=>this.theoryRead[s.t])&&this.inviteQuiz(N("#sec-slide .th-fig")||N("#sec-slide"),"quiz-rules","theory")}inviteQuiz(e,t,n){if(!e)return;this.closeQuizInvite();let s=document.createElement("div");s.className="quiz-invite",s.setAttribute("role","dialog"),s.innerHTML=`<div class="qi-card"><p class="qi-t">\u2714 Vous avez tout consult\xE9.</p><p class="qi-q">${Te(jl)}</p>
      <div class="qi-acts"><button class="primary" data-act="${t}" data-from="${n}">Commencer le quiz</button><button class="qi-later">Plus tard</button></div></div>`,s.addEventListener("click",r=>{let a=r.target.closest("[data-act]");if(a&&a.dataset.act==="xq-start"){this.closeQuizInvite(),this.explorer.startQuiz();return}(a||r.target.closest(".qi-later"))&&this.closeQuizInvite()}),e.appendChild(s),this.speakPage(jl)}closeQuizInvite(){ut(".quiz-invite").forEach(e=>e.parentNode.removeChild(e))}signalsHTML(){return`<div class="th-fig sig-fig"><div class="sig-grid">${ws.map(e=>`<button class="gold sig" data-sig="${e.id}" title="${Te(e.d)}"><span class="gold-pic">${lc(e.id)}</span><span class="gold-r">${Te(e.t)}</span></button>`).join("")}</div><p class="sig-desc" id="sig-desc">Touchez un signal pour lire sa description.</p></div>`}bindSignals(){ut("#sec-slide [data-sig]").forEach(e=>e.addEventListener("click",()=>{ut("#sec-slide [data-sig]").forEach(n=>n.classList.toggle("on",n===e));let t=ws.find(n=>n.id===e.dataset.sig);N("#sig-desc").innerHTML=`<b>${Te(t.t)} :</b> ${Te(t.d)}`,this.speakPage(`${t.t}. ${t.d}`)}))}buildCalc(){let e=this.calcBox=document.createElement("div");e.className="calc sling-calc",e.innerHTML=`<div class="sc-in">
        <label>Poids de la charge et des accessoires <span><input type="range" id="c-m" min="200" max="5000" step="100" value="2000"> <b id="c-m-t"></b></span></label>
        <label>Angle des \xE9lingues avec l'horizontale <span><input type="range" id="c-a" min="20" max="90" step="5" value="60"> <b id="c-a-t"></b></span></label>
        <label>Charge nominale de chaque \xE9lingue (levage vertical) <span><select id="c-wll"><option value="1000">1 000 kg</option><option value="1600">1 600 kg</option><option value="2000" selected>2 000 kg</option><option value="3200">3 200 kg</option></select></span></label>
        <p class="note">Calcul pour 2 brins porteurs. Pour 3 ou 4 brins, comptez seulement 2 brins : la charge n'est jamais r\xE9partie de fa\xE7on \xE9gale.</p>
        <p class="note">Valeur pour un <b>levage vertical</b>. En n\u0153ud coulant, la charge nominale de l'\xE9lingue est plus basse : lisez l'\xE9tiquette.</p>
      </div><div class="sc-out"><svg id="c-svg" viewBox="0 0 240 150"></svg><div id="c-res"></div></div>`;let t=()=>{let n=+N("#c-m").value,s=+N("#c-a").value,r=+N("#c-wll").value,a=1/Math.sin(s*Math.PI/180),o=n/2*a;N("#c-m-t").textContent=`${n.toLocaleString("fr-CA")} kg`,N("#c-a-t").textContent=`${s}\xB0`;let l=o<=r&&s>=30,c=s<60,h=Math.tan(s*Math.PI/180)*70,u=128,f=Math.max(10,u-Math.min(h,110)),m=l?c?"#b07800":"#2e7d32":"#c62828";N("#c-svg").innerHTML=`<path d="M120 0 V${f}" stroke="#4a4f55" stroke-width="2"/><path d="M120 ${f} L50 ${u} M120 ${f} L190 ${u}" stroke="${m}" stroke-width="3"/><rect x="36" y="${u}" width="168" height="18" fill="#e2cfa8" stroke="#23272b"/><path d="M76 ${u} A26 26 0 0 0 ${50+26*Math.cos(s*Math.PI/180)} ${u-26*Math.sin(s*Math.PI/180)}" fill="none" stroke="#23272b"/><text x="82" y="${u-6}" font-size="11" font-weight="700" fill="#23272b">${s}\xB0</text><text x="120" y="${u+13}" font-size="11" font-weight="700" text-anchor="middle" fill="#23272b">${n.toLocaleString("fr-CA")} kg</text>`,N("#c-res").innerHTML=`<div class="calc-key"><span>Facteur d'angle</span><b>\xD7 ${Oi(a,2)}</b></div><div class="calc-key"><span>Force dans chaque \xE9lingue</span><b class="${l?"":"bad"}">${Math.round(o).toLocaleString("fr-CA")} kg</b></div>
        <p class="${l?c?"warn-t":"good":"bad"}"><b>${l?c?"\u26A0 Acceptable, mais visez 60\xB0 ou plus.":"\u2714 \xC9lingage conforme.":s<30?"\u2716 Angle sous 30\xB0 : ne levez pas.":"\u2716 \xC9lingues trop faibles : la force d\xE9passe leur charge nominale."}</b></p>`};N("#calc-slot-tools").appendChild(e),e.addEventListener("input",t),t()}buildDemoCards(){this.demosSeen=St.get("demosSeen",{})||{},N("#demo-list").innerHTML=Mt.map((e,t)=>`<button class="card vcard${this.demosSeen[e.id]?" seen":""}" data-demo="${t}" title="${Te(e.summary)}">
      <span class="vcard-pic"><img class="vcard-img" src="assets/cartes/demo-${t}.jpg" alt="" loading="lazy"><i class="vcard-play">\u25B6</i><i class="seen" aria-hidden="true">\u2714</i></span>
      <h3>${t+1}. ${Te(e.title)}</h3></button>`).join("")+'<button class="card vcard demo-quiz-card" data-act="quiz-demos" data-from="demo"><span class="vcard-pic vcard-ico"><svg class="sec-ico big" aria-hidden="true"><use href="#ic-quiz"/></svg></span><h3>Quiz de pr\xE9vention</h3></button>',ut("[data-demo]").forEach(e=>e.addEventListener("click",()=>{this.sfx.init(),this.startDemo(Mt[+e.dataset.demo])}))}buildExerciseCards(){let e=(n,s)=>{var r;return`<button class="card vcard" data-ex="${s}">
      <span class="vcard-pic"><img class="vcard-img" src="assets/cartes/ex-${(r=n.img)!=null?r:s}.jpg" alt="" loading="lazy"></span>
      <h3>${Te(n.title)}</h3><span class="meta"><span class="tag">${n.steps.length} \xE9tape${n.steps.length>1?"s":""}</span>${this.best[n.id]!==void 0?` <span class="tag best">Meilleur : ${this.best[n.id]}</span>`:""}</span></button>`},t=ui.findIndex(n=>n.free);N("#ex-free").innerHTML=`<button class="card vcard free-card" data-ex="0">
      <span class="vcard-pic"><img class="vcard-img" src="assets/cartes/ex-0.jpg" alt="" loading="lazy"></span>
      <span class="free-txt"><span class="free-kick">Recommand\xE9 pour commencer</span><h3>${Te(ui[0].title)}</h3>
      <span class="free-d">${Te(ui[0].text)}</span><span class="free-go">Prendre les commandes \u25B6</span></span></button>`,N("#ex-welcome").innerHTML=`<h3>Man\u0153uvres dans l'atelier</h3>
      <p>Les exercices reproduisent des levages courants. Le simulateur observe vos man\u0153uvres et pr\xE9sente un bilan \xE0 la fin. Chaque exercice est not\xE9 sur 100. Le seuil de r\xE9ussite est de ${this.settings.pass}.</p>
      <p>Commencez au niveau <b>Initiation</b> : la vitesse 2 est bloqu\xE9e et la charge balance moins. Apr\xE8s 2 exercices sans faute grave, passez au niveau <b>Normal</b>. Vous choisissez le niveau avant chaque exercice.</p>
      <details class="fold"><summary>Les fautes qui retirent des points (${Object.values(tn).filter(n=>!n.critical&&!n.advice).length})</summary>
      <table class="rules-table rules-2col">${Object.values(tn).filter(n=>!n.critical&&!n.advice).map(n=>`<tr><td><b>${Te(n.label)}</b><div class="rep-why">${Te(n.why)}</div></td><td>\u2212${n.pts}</td></tr>`).join("")}</table></details>
      <details class="fold"><summary>Les conseils, sans points (${Object.values(tn).filter(n=>n.advice).length})</summary>
      <table class="rules-table rules-2col">${Object.values(tn).filter(n=>n.advice).map(n=>`<tr><td><b>${Te(n.label)}</b><div class="rep-why">${Te(n.why)}</div></td><td>Conseil</td></tr>`).join("")}</table></details>
      <p class="crit"><b>\u26A0 Fautes graves :</b> ${Object.values(tn).filter(n=>n.critical).map(n=>Te(n.label.toLowerCase())).join(" \xB7 ")}. Une faute grave met fin \xE0 l'exercice, comme lors d'une vraie \xE9valuation.</p>
      ${document.body.classList.contains("touch")?"<p><b>Commandes :</b> touchez la bo\xEEte de commande \xE0 l'\xE9cran. Pouce gauche : la croix (pont et chariot). Pouce droit : Monter et Descendre.</p>":"<p><b>Commandes :</b> fl\xE8ches (pont et chariot), R et F (levage), Maj (vitesse 2), H (klaxon), Entr\xE9e (\xE9linguer), Espace (arr\xEAt d'urgence). La bo\xEEte de commande \xE0 l'\xE9cran se touche aussi. Une manette fonctionne aussi (Outils, Manette).</p>"}`,N("#ex-list").innerHTML=["D\xE9butant","Interm\xE9diaire","Avanc\xE9","Libre"].map(n=>{let s=ui.map((r,a)=>[r,a]).filter(([r],a)=>r.level===n&&a!==0);return s.length?`<div class="lvl-group"><h4 class="lvl-t lvl-${{D\u00E9butant:1,Interm\u00E9diaire:2,Avanc\u00E9:3,Libre:1}[n]}">${n}<span>${s.length} exercice${s.length>1?"s":""}</span></h4>
        <div class="cards">${s.map(([r,a])=>e(r,a)).join("")}</div></div>`:""}).join(""),ut("[data-ex]").forEach(n=>{n.onclick=()=>{this.sfx.init(),this.prepareExercise(ui[+n.dataset.ex])}})}buildSynth(){let e=n=>n.th&&Ia[n.th]||"";N("#gold-grid").innerHTML=Ma.map((n,s)=>`<button class="gold" data-gold="${s}"><span class="gold-pic">${e(n.art)}</span><span class="gold-n">${s+1}</span><span class="gold-r">${Te(n.r)}</span></button>`).join(""),ut("#gold-grid .gold").forEach(n=>n.addEventListener("click",()=>{ut("#gold-grid .gold").forEach(s=>s.classList.toggle("on",s===n)),this.speakPage(Ma[+n.dataset.gold].v)}));let t=St.get("ready",{})||{};N("#ready-list").innerHTML=ru.map((n,s)=>`<li><button class="ready${t[s]?" yes":""}" data-ready="${s}" aria-pressed="${!!t[s]}"><span class="box"></span>${Te(n.s)}</button><button class="ready-back" data-goto-step="${n.tab}">Revoir</button></li>`).join(""),ut("#ready-list .ready").forEach(n=>n.addEventListener("click",()=>{let s=+n.dataset.ready;t[s]=!t[s],n.classList.toggle("yes",t[s]),n.setAttribute("aria-pressed",String(t[s])),St.set("ready",t)})),ut("#ready-list [data-goto-step]").forEach(n=>n.addEventListener("click",()=>this.selectTab(n.dataset.gotoStep))),N("#next-path").innerHTML=au.map(n=>`<li><b>${Te(n.t)}</b><span>${Te(n.d)}</span></li>`).join("")}bindUI(){document.addEventListener("click",s=>{let r=s.target.closest("[data-goto]");if(r){this.selectTab(r.dataset.goto);return}let a=s.target.closest(".tabs button[data-tab]");if(a){this.selectTab(a.dataset.tab);return}let o=s.target.closest("[data-act]");o&&!o.closest("#xp-side")&&!o.closest("#xp-foot")&&!o.closest(".quiz-invite #xq")&&this.uiAct(o.dataset.act,o)}),N("#nav-toggle").addEventListener("click",()=>this.setNavOpen(!document.body.classList.contains("nav-open"))),this.narrator.onchange=()=>this.syncNarrCtl(),N("#nc-toggle").addEventListener("click",()=>{this.narrator.paused?this.narrator.resume():this.narrator.pause()}),N("#nc-stop").addEventListener("click",()=>this.narrator.stop());let e=N("#nc-inline");if(e){e.querySelector(".nci-toggle").addEventListener("click",()=>{this.narrator.paused?this.narrator.resume():this.narrator.pause()}),e.querySelector(".nci-stop").addEventListener("click",()=>this.narrator.stop());let s=e.querySelector(".nci-rate");s&&(s.style.display="none")}let t=this.settings,n=()=>St.set("settings",t);N("#opt-inspection").checked=t.inspection,N("#opt-inspection").onchange=s=>{t.inspection=s.target.checked,n()},N("#opt-sound").checked=t.sound,N("#opt-sound").onchange=s=>{t.sound=s.target.checked,this.sfx.setMuted(!t.sound),n()},N("#opt-scale").value=t.scale,N("#opt-scale").onchange=s=>{t.scale=s.target.value,this.applyLook(),n()},N("#opt-quality").value=t.quality,N("#opt-quality").onchange=s=>{t.quality=s.target.value,this.renderer&&(this.renderer.shadowMap.enabled=t.quality!=="low"),n()},N("#opt-pass").value=t.pass,N("#opt-pass").onchange=s=>{t.pass=Fi(+s.target.value||75,0,100),n()},N("#opt-narration").checked=t.narration,N("#opt-narration").onchange=s=>{t.narration=s.target.checked,n()},N("#opt-narr-slides").checked=t.narrSlides,N("#opt-narr-slides").onchange=s=>{t.narrSlides=s.target.checked,this.syncVoiceBtn(),n()},ut('input[name="opt-mode"]').forEach(s=>{s.checked=s.value==="student"==!!t.student,s.onchange=()=>this.setStudent(s.value==="student")}),N("#narr-sheet").addEventListener("click",s=>{s.target.id==="narr-sheet"&&this.closeNarrSheet()}),document.addEventListener("keydown",s=>{s.key==="Escape"&&!N("#narr-sheet").classList.contains("hidden")&&(s.stopPropagation(),this.closeNarrSheet())},!0),N("#voice-info").textContent=this.narrator.recordedCount?`${this.narrator.recordedCount} phrases pr\xE9enregistr\xE9es (voix fr-CA). Les autres phrases sont lues par la voix de l'ordinateur.`:"Les phrases sont lues par la voix de l'ordinateur. Les enregistrements fr-CA sont g\xE9n\xE9r\xE9s \xE0 la publication.",this.syncMode(),N("#insp-cancel").onclick=()=>this.backToMenu("ex"),N("#insp-submit").onclick=()=>this.submitInspection(),N("#brief-back").onclick=()=>this.backToMenu("ex"),N("#brief-go").onclick=()=>this.startPlay(),this.syncFullscreenBtn(),document.addEventListener("fullscreenchange",()=>this.syncFullscreenBtn())}syncMode(){let e=N("#mode-badge");e&&(e.innerHTML=`<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><circle cx="9" cy="8" r="3"/><path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6"/>${this.settings.student?"":'<circle cx="17" cy="9" r="2.4"/><path d="M15.5 14.2c3 .2 5.5 2.6 5.5 5.8"/>'}</svg><span>${this.settings.student?"Individuel":"En classe"}</span>`),this.syncSteps()}syncNarrCtl(){let e=this.narrator,t=this.mode==="demo"||this.mode==="demo-end",n=e.speaking&&!t,s=this.mode==="menu";document.body.classList.toggle("narr-explore",this.mode==="explore"),N("#narr-ctl").classList.toggle("hidden",!n||s),N("#narr-ctl").classList.toggle("paused",!!e.paused);let r=N("#nc-inline");r&&(r.classList.toggle("hidden",!n),r.classList.toggle("paused",!!e.paused))}syncFullscreenBtn(){let e=!!document.fullscreenElement,t=n=>`<svg class="fs-ico" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="square">${n.map((s,r)=>`<path class="c${r}" d="${s}"/>`).join("")}</svg>`;ut(".fs-btn").forEach(n=>{n.innerHTML=t(e?["M9 4v5H4","M20 9h-5V4","M15 20v-5h5","M4 15h5v5"]:["M4 9V4h5","M15 4h5v5","M20 15v5h-5","M9 20H4v-5"]),n.title=e?"Quitter le plein \xE9cran":"Plein \xE9cran (F11)"})}applyLook(){document.body.classList.add("theme-cahier");let e=parseFloat(this.settings.scale),t=matchMedia&&matchMedia("(pointer: coarse)").matches;!(e>0)&&document.body.classList.contains("phone-ui")&&(e=1),e>0||(e=innerWidth>=2400?1.3:innerWidth>=1800?1:innerWidth<1300||t?.85:.9),document.body.classList.toggle("compact",innerWidth<1300||t),document.documentElement.style.setProperty("--ui-scale",e),document.body.classList.toggle("big-ui",e>1.01),this.uiScale=e;let n=N("#menu .tt-pct");n&&(n.innerHTML=`${Math.round(e*100)}&nbsp;%`,n.classList.toggle("manual",parseFloat(this.settings.scale)>0),N("#menu .tt-a-down").disabled=e<=gi[0]+.001,N("#menu .tt-a-up").disabled=e>=gi[gi.length-1]-.001)}stepScale(e){var r,a;let t=this.uiScale||1,n="auto";e>0?n=String((r=gi.find(o=>o>t+.001))!=null?r:gi[gi.length-1]):e<0&&(n=String((a=[...gi].reverse().find(o=>o<t-.001))!=null?a:gi[0])),this.settings.scale=n,St.set("settings",this.settings);let s=N("#opt-scale");s&&([...s.options].some(o=>o.value===n)||s.add(new Option(`${Math.round(parseFloat(n)*100)} %`,n)),s.value=n),this.applyLook(),this.fitSlideText()}setLevel(e){Jl(e)&&(this.settings.level=e,this.settings.student=e!=="enseignant",St.set("settings",this.settings),ut('input[name="opt-mode"]').forEach(t=>{t.checked=t.value==="student"===this.settings.student}),this.syncMode(),this.syncLevel())}setStudent(e){let t=this.settings.level;e?this.setLevel(t&&t!=="enseignant"?t:"decouvre"):this.setLevel("enseignant")}syncLevel(){let e=this.settings.level||(this.settings.student?"":"enseignant"),t=Jl(e);ut("#level-row [data-level]").forEach(r=>{let a=r.dataset.level===e;r.classList.toggle("on",a),r.setAttribute("aria-checked",String(a))});let n=N("#level-path"),s=N("#level-go");n&&(n.textContent=t?t.path:"Choisissez votre niveau. Le parcours s'adapte \xE0 votre choix. Le contenu reste complet pour tous."),s&&(s.textContent=t?t.start:"Commencer l'\xE9tape 1"),document.body.dataset.level=e||""}levelGo(){let e=this.settings.level;e==="connais"?this.startQuiz("rules","theory"):e==="experimente"?this.startQuiz("placement","synth"):this.selectTab("theory")}narrSheet(){let e=this.mode==="explore"?"discover":this.currentTab||"home",t=Ss(e),n=[];return e==="home"?n.push({h:"Bienvenue",p:[_a]}):t&&t.voice&&n.push({h:t.title,p:[t.voice]}),e==="theory"&&(on.forEach(s=>n.push({h:s.t,p:[s.d,...s.p,s.img].filter(Boolean)})),n.push({h:"Signaux \xE0 bras",p:ws.map(s=>`**${s.t}** : ${s.d}`)})),e==="discover"&&(n.push({h:"Pr\xE9sentation",p:Sa}),st.filter(s=>s.s).forEach(s=>n.push({h:s.n,p:[ec(s).slice(s.n.length+2)]}))),e==="demo"&&Mt.forEach((s,r)=>n.push({h:`${r+1}. ${s.title}`,p:[s.predict,...s.bad.caps.map(a=>a[1]),...s.good.caps.map(a=>a[1]),...s.lesson]})),e==="synth"&&n.push({h:"Les 10 r\xE8gles d'or",p:Ma.map(s=>s.v)}),e==="ex"&&ui.forEach(s=>n.push({h:s.title,p:[s.text]})),{title:!t||e==="home"?"Accueil":t.practice?t.title:`${t.n}. ${t.title}`,sections:n}}openNarrSheet(){let{title:e,sections:t}=this.narrSheet(),n=h=>Te(String(h)).replace(/\*\*(.+?)\*\*/g,"<b>$1</b>");N("#ns-sub").textContent=e;let s=t.length?t.map(h=>`<section class="ns-sec"><h3>${Te(h.h)}</h3>${h.p.map(u=>`<p>${n(u)}</p>`).join("")}</section>`).join(""):"<p>Cette page n'a pas de narration.</p>",r=N("#ns-body"),a=s.replace(/<[^>]+>/g,"").length,o=innerWidth>800,l=o&&t.length>2;r.className="ns-body"+(l?" ns-grid":""),r.innerHTML=l?s:`<div class="ns-flow">${s}</div>`;let c=r.querySelector(".ns-flow");c&&(c.style.columnCount=o?a>2600?"3":a>900?"2":"1":"1"),N("#narr-sheet").classList.remove("hidden"),r.scrollTop=0,N("#narr-sheet .ns-close").focus()}closeNarrSheet(){N("#narr-sheet").classList.add("hidden")}applyTouch(){let e=matchMedia&&matchMedia("(pointer: coarse)").matches;document.body.classList.toggle("touch",e);let t=navigator.userAgent||"";document.body.classList.toggle("mobile",/Android.+Mobile|iPhone|iPod|Windows Phone|Mobile Safari|Opera Mini/i.test(t)||e&&Math.min(screen.width,screen.height)<=600)}uiAct(e,t){switch(this.sfx.init(),e){case"quiz-rules":this.startQuiz("rules",t.dataset.from);break;case"quiz-demos":this.startQuiz("demos",t.dataset.from);break;case"quiz-review":this.startQuiz("review",t.dataset.from);break;case"quiz-signals":this.startQuiz("signals",t.dataset.from);break;case"calc":this.selectTab("help"),requestAnimationFrame(()=>{let n=N("#calc-slot-tools").closest("details");n.open=!0,n.scrollIntoView({block:"start"})});break;case"voice":if(this.settings.narrSlides=!this.settings.narrSlides,St.set("settings",this.settings),N("#opt-narr-slides").checked=this.settings.narrSlides,this.syncVoiceBtn(),!this.settings.narrSlides)this.narrator.stop();else{let n=Ss(this.currentTab||"home");this.speakPage(this.currentTab==="home"?_a:n&&n.voice)}break;case"fullscreen":document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen().catch(()=>{});break;case"tools":this.selectTab("help");break;case"level-go":this.levelGo();break;case"font-up":this.stepScale(1);break;case"font-down":this.stepScale(-1);break;case"font-reset":this.stepScale(0);break;case"narr-text":this.openNarrSheet();break;case"narr-text-close":this.closeNarrSheet();break;case"mode-toggle":this.setStudent(!this.settings.student);break;case"reset-progress":this.progress={},St.set("progress",{}),this.stepsSeen={},St.set("stepsSeen",{}),this.syncSteps(),this.flash("Progression effac\xE9e.");break;case"camera":this.action("camera");break;case"mute":this.settings.sound=!this.settings.sound,this.sfx.setMuted(!this.settings.sound),N("#mute-btn").textContent=this.settings.sound?"\u{1F50A}":"\u{1F507}",St.set("settings",this.settings);break;case"pause":this.action("pause");break;case"resume":this.resume();break;case"restart":this.startPlay();break;case"drive-normal":this.setDrive("normal"),this.flash("Niveau Normal choisi. Il s'applique au prochain exercice."),t.disabled=!0;break;case"drive-toggle":this.setDrive(this.settings.drive==="initiation"?"normal":"initiation"),(this.mode==="pause"||this.mode==="play")&&this.flash(`Niveau ${this.settings.drive==="initiation"?"Initiation":"Normal"}.`);break;case"finish":this.finish(!1,!0);break;case"menu":this.backToMenu("ex");break;case"predict-go":this.endPrediction();break;case"demo-quit":this.quitDemo();break;case"demo-replay":this.startDemo(this.demo);break;case"demo-menu":this.quitDemo();break;case"demo-next":{let n=Mt.indexOf(this.demo);n+1<Mt.length?this.startDemo(Mt[n+1]):this.quitDemo();break}case"review-th":{let n=on.findIndex(s=>s.t===t.dataset.th);this.backToMenu("theory"),this.theoryUser=!0,this.showTheorySlide(n);break}default:break}}startQuiz(e,t){this.narrator.stop(),this.quizFrom=t,this.quizKind=e;let n,s=()=>Mt.map(o=>({...o.quiz,c:0})),r=()=>ws.map(o=>({q:"Quel est ce signal ?",svg:lc(o.id),a:[o.t,...vn(ws.filter(l=>l!==o)).slice(0,3).map(l=>l.t)],c:0,e:o.d}));e==="rules"?n=[...vn(ba.filter(o=>o.s==="theory")).slice(0,8),...vn(r()).slice(0,2)]:e==="demos"?n=s():e==="signals"?n=r():e==="placement"?n=[...vn(ba).slice(0,10),...vn(s()).slice(0,3),...vn(r()).slice(0,2)]:n=[...vn(ba).slice(0,6),...vn(s()).slice(0,2),...vn(r()).slice(0,2)];let a=vn(n).slice(0,e==="placement"?15:10).map(o=>({...o,order:vn(o.a.map((l,c)=>c))}));this.quiz={qs:a,i:0,good:0,missed:[]},this.mode==="explore"&&this.explorer.exit(null),this.mode="quiz",this.showScreen("#quiz"),this.renderQuiz()}renderQuiz(){let e=this.quiz,t=N("#quiz-body");if(e.i>=e.qs.length){let s=Math.round(e.good/e.qs.length*100),r=s>=80;r&&this.progressSet({rules:"theoryQuiz",review:"review",demos:"demosQuiz",signals:"signalsQuiz",placement:"placement"}[this.quizKind]);let a=this.quizKind==="placement";t.innerHTML=`<h2>${a?"R\xE9sultat du test de positionnement":this.settings.student?"Votre r\xE9sultat":"R\xE9sultat de la classe"}</h2><div class="rep-score">${e.good}<small> / ${e.qs.length}</small></div>
        <p class="quiz-verdict ${r?"good":"bad"}">${r?"\u2714 Objectif atteint":"\u21BA Objectif pas encore atteint"} (${s} %).</p>
        <p>${a?r?"Test r\xE9ussi. Toutes les \xE9tapes et la conduite sont ouvertes. Revoyez les sections o\xF9 vous avez manqu\xE9 des questions.":"Lisez les sections de la formation. Ensuite, refaites le test.":r?this.quizKind==="signals"?"Objectif atteint.":"Objectif atteint. Passez \xE0 l'\xE9tape suivante dans le menu des sections.":"Revoyez ensemble les points ci-dessous. Ensuite, refaites le quiz."}</p>
        ${e.missed.length?`<h4>\xC0 revoir</h4><ul class="quiz-missed">${e.missed.map(o=>`<li><b>${Te(o.q==="Quel est ce signal ?"?"Signal : "+o.a[o.c]:o.q)}</b><br>${Te(o.e||"")}</li>`).join("")}</ul>`:""}
        <div class="modal-actions"><button id="qz-again">Recommencer</button><button id="qz-close" class="primary">Terminer</button></div>`,N("#qz-again").onclick=()=>this.startQuiz(this.quizKind,this.quizFrom),N("#qz-close").onclick=()=>this.backToMenu(this.quizFrom||"synth");return}let n=e.qs[e.i];t.innerHTML=`<div class="note">Question ${e.i+1} sur ${e.qs.length}</div>${n.svg?`<div class="quiz-sig">${n.svg}</div>`:""}<div class="quiz-q">${Te(n.q)}</div>
      <div class="quiz-a">${n.order.map(s=>`<button data-k="${s}">${Te(n.a[s])}</button>`).join("")}</div>
      <div id="qz-e"></div>
      <div class="modal-actions"><button id="qz-quit">Quitter</button><button id="qz-next" class="primary hidden">Suivante \u25B6</button></div>`,N("#qz-quit").onclick=()=>this.backToMenu(this.quizFrom||"synth"),t.querySelectorAll(".quiz-a button").forEach(s=>s.addEventListener("click",()=>{if(e.answered===e.i)return;e.answered=e.i;let r=+s.dataset.k,a=r===n.c;a?e.good++:e.missed.push(n),t.querySelectorAll(".quiz-a button").forEach(o=>{+o.dataset.k===n.c&&o.classList.add("right")}),a||s.classList.add("wrong"),t.querySelector(".quiz-a").classList.add("answered"),N("#qz-e").innerHTML=`<div class="quiz-e">${a?'<b class="good">Bonne r\xE9ponse.</b> ':'<b class="bad">R\xE9ponse inexacte.</b> '}${Te(n.e)}</div>`,N("#qz-next").classList.remove("hidden")})),N("#qz-next").onclick=()=>{e.i++,this.renderQuiz()}}backToMenu(e){this.ensure3D(),(this.mode==="demo"||this.mode==="demo-end")&&this.quitDemo(!0),this.mode="menu",this.world.clear(),this.sim.reset(),N("#hud").classList.add("hidden"),this.showScreen("#menu"),this.selectTab(e)}prepareExercise(e){this.ensure3D(),this.narrator.stop(),this.ex=e,this.pendingFaults=[],this.settings.inspection?this.startInspection():this.showBrief()}startInspection(){this.mode="inspection",this.showScreen("#inspection");let e=Math.random()<.5?Math.floor(Math.random()*di.length):-1;this.insp={defect:e,ans:{}},N("#insp-list").classList.remove("locked"),N("#insp-result").classList.add("hidden"),N("#insp-submit").textContent="Valider l'inspection \u25B6",N("#insp-submit").onclick=()=>this.submitInspection(),N("#insp-list").innerHTML=`<div class="insp-grid">${di.map((t,n)=>`<div class="insp-card" data-i="${n}"><b>${n+1}. ${Te(t.t)}</b><p>${Te(n===e?t.bad:t.ok)}</p>
      <div class="insp-btns"><button data-v="ok">\u2714 Conforme</button><button data-v="bad">\u2716 D\xE9fectueux</button></div></div>`).join("")}</div>`,ut("#insp-list .insp-card").forEach(t=>t.addEventListener("click",n=>{let s=n.target.closest("[data-v]");!s||N("#insp-list").classList.contains("locked")||(this.insp.ans[t.dataset.i]=s.dataset.v,t.querySelectorAll("[data-v]").forEach(r=>r.classList.toggle("on",r===s)),t.classList.toggle("marked-bad",s.dataset.v==="bad"))}))}submitInspection(){let e=this.insp,t=di.filter((o,l)=>!e.ans[l]).length,n=N("#insp-result");if(n.classList.remove("hidden"),t&&!e.warned){e.warned=!0,n.innerHTML=`<b class="warn-t">Inspection incompl\xE8te :</b> ${t} point${t>1?"s":""} non v\xE9rifi\xE9${t>1?"s":""}. V\xE9rifiez-${t>1?"les":"le"}, ou validez de nouveau pour continuer.`;return}N("#insp-list").classList.add("locked");let s=di.filter((o,l)=>l!==e.defect&&e.ans[l]==="bad").length,r=e.defect>=0&&e.ans[e.defect]==="bad";ut("#insp-list .insp-card").forEach(o=>{let l=+o.dataset.i;o.classList.toggle("truth-bad",l===e.defect),o.classList.toggle("truth-ok",l!==e.defect)});let a;e.defect<0?a=s?`<b class="warn-t">Le pont \xE9tait conforme.</b> ${s} point(s) signal\xE9(s) \xE0 tort.`:'<b class="good">\u2714 Inspection juste : le pont est conforme.</b>':r?a=`<b class="good">\u2714 D\xE9fectuosit\xE9 d\xE9tect\xE9e : ${Te(di[e.defect].t)}.</b> Le pont est \xE9tiquet\xE9 et retir\xE9 du service. Votre superviseur vous assigne un pont conforme pour l'exercice.`:a=`<b class="bad">\u2716 D\xE9fectuosit\xE9 non d\xE9tect\xE9e : ${Te(di[e.defect].t)}.</b> ${Te(di[e.defect].bad)} Ce pont ne devait pas \xEAtre utilis\xE9 (\u2212${tn.inspection.pts}).`,n.innerHTML=a,this.pendingFaults=[],e.defect>=0&&!r&&this.pendingFaults.push("inspection");for(let o=0;o<Math.min(2,s);o++)this.pendingFaults.push("inspection_false");N("#insp-submit").textContent="Continuer \u25B6",N("#insp-submit").onclick=()=>this.showBrief()}showBrief(){let e=this.ex;this.mode="brief",this.showScreen("#brief"),N("#brief-title").textContent=e.title,N("#brief-meta").textContent=`${e.level} \xB7 ${e.steps.length} \xE9tape${e.steps.length>1?"s":""} \xB7 not\xE9 sur 100${this.best[e.id]!==void 0?` \xB7 meilleur r\xE9sultat : ${this.best[e.id]}`:""}`,N("#brief-text").textContent=e.text,N("#brief-goals").innerHTML=e.goals.map(n=>`<li>${Te(n)}</li>`).join("");let t=N("#brief-keys");t||(N("#brief-goals").insertAdjacentHTML("afterend",'<div class="brief-extra"><div id="brief-drive"></div><div id="brief-keys" class="brief-keys"></div></div>'),t=N("#brief-keys")),N("#brief-drive").innerHTML=`<h4>Niveau de conduite</h4><div class="drive-seg" role="group" aria-label="Niveau de conduite">
      <button type="button" data-drive="initiation"><b>Initiation</b><small>Vitesse 2 bloqu\xE9e, balancement amorti, ligne d'aplomb sous la charge</small></button>
      <button type="button" data-drive="normal"><b>Normal</b><small>Comportement r\xE9el du pont, 2 vitesses</small></button></div>`,ut("#brief-drive [data-drive]").forEach(n=>{n.onclick=()=>this.setDrive(n.dataset.drive)}),this.syncDrive(),t.innerHTML=this.controlsHelp()}controlsHelp(){let e=this.input.padWas?"pad":this.input.device,t="<li>La <b>tache bleue</b> au sol montre l'aplomb du crochet : visez avec elle.</li>";return e==="pad"?`<h4>Manette</h4><ul><li><b>Manche gauche</b> : pont (nord, sud) et chariot (est, ouest). Poussez peu = lent.</li><li><b>Manche droit</b> : monter, descendre. <b>G\xE2chette droite (RT)</b> : vitesse 2.</li><li><b>Bouton du bas (A)</b> : klaxon \xB7 <b>bouton de gauche (X)</b> : \xE9linguer \xB7 <b>bouton de droite (B)</b> : arr\xEAt d'urgence.</li><li><b>Bouton Menu \u2630</b> : pause.</li>${t}</ul>`:e==="touch"?`<h4>Bo\xEEte de commande</h4><ul><li><b>Pouce gauche</b> : la croix d\xE9place le pont (N, S) et le chariot (E, O). Glissez le pouce d'une fl\xE8che \xE0 l'autre.</li><li><b>Pouce droit</b> : Monter et Descendre. Arr\xEAt d'urgence en haut, \xE0 droite.</li><li>Niveau Normal : glissez le pouce vers l'ext\xE9rieur pour la vitesse 2.</li>${t}</ul>`:`<h4>Clavier</h4><ul><li><kbd>\u2191</kbd> <kbd>\u2193</kbd> : pont (nord, sud) \xB7 <kbd>\u2190</kbd> <kbd>\u2192</kbd> : chariot (ouest, est)</li><li><kbd>R</kbd> <kbd>F</kbd> : monter, descendre \xB7 <kbd>Maj</kbd> (maintenir) : vitesse 2</li><li><kbd>H</kbd> : klaxon \xB7 <kbd>Entr\xE9e</kbd> : \xE9linguer \xB7 <kbd>Espace</kbd> : arr\xEAt d'urgence \xB7 <kbd>\xC9chap</kbd> : pause</li>${t}</ul>`}startPlay(){this.ensure3D(),this.narrator.stop();let e=this.ex,t=this.settings.drive==="initiation";this.world.clear(),this.sim.reset({...e.pose,assist:t}),tr.extra=t?.3:0,this.safety.reset(),this.safety.fdcAllowed=!1,this.justDetached=null,N("#toasts").innerHTML="",e.setup.call(e,this);for(let n of this.pendingFaults||[])this.safety.cool={},this.safety.penalty(n);this.stepIdx=0,this.elapsed=0,this.camIdx=0,this.opPos=null,this.mode="play",this.showScreen(null),this.input.enabled=!0,N("#hud").classList.remove("hidden"),N("#ex-title").textContent=e.title,this.syncDrive(),this.showStep()}showStep(){let e=this.ex,t=e.steps[this.stepIdx];N("#step-count").textContent=e.free?"Libre":`${Math.min(this.stepIdx+1,e.steps.length)} / ${e.steps.length}`,N("#step-text").textContent=t?t.text:"",N("#step-hint").textContent=t&&t.hint?t.hint:"",N("#step-bar").style.width=`${this.stepIdx/e.steps.length*100}%`,this.safety.fdcAllowed=!!(t&&t.fdc)}action(e){if(e==="pause"){this.mode==="play"?(this.mode="pause",this.showScreen("#pause")):this.mode==="pause"?this.resume():this.mode==="demo"&&(N("#demo-predict").classList.contains("hidden")?this.setDemoPaused(!this.demoPaused):this.endPrediction());return}if(e==="camera"){this.camIdx++,this.opPos=null,N("#cam-label").textContent=["Op\xE9rateur","Vue d'ensemble","Dessus"][this.camIdx%3];return}if(this.mode!=="play")return;let t=this.sim;if(e==="horn"&&(t.horn(),this.sfx.horn()),e==="estop"&&(t.setEstop(!0),this.toast(`Arr\xEAt d'urgence : tous les mouvements sont coup\xE9s. Appuyez sur Marche${this.key("on")} pour r\xE9armer.`,"warn")),e==="on"&&t.estop&&(t.setEstop(!1),this.toast("Pont r\xE9arm\xE9.","info")),e==="rig")if(t.load){let n=t.load;t.detach()?(this.justDetached={load:n,y:t.hookY},this.toast("\xC9lingues retir\xE9es par l'\xE9lingueur.","info")):this.toast("D\xE9posez la charge et donnez du mou au c\xE2ble avant de retirer les \xE9lingues.","warn")}else t.attach()?(this.justDetached=null,this.toast("Charge \xE9lingu\xE9e. Montez lentement pour tendre les \xE9lingues.","info")):this.toast(this.rigAdvice(),"warn")}key(e){let t=this.input.device,n={kbd:{rig:"Entr\xE9e",on:"E",horn:"H",estop:"Espace",fast:"Maj",pause:"\xC9chap",camera:"C"},pad:{rig:"bouton de gauche (X)",on:"bouton Affichage \u29C9",horn:"bouton du bas (A)",estop:"bouton de droite (B)",fast:"g\xE2chette droite (RT)",pause:"bouton Menu \u2630",camera:"bouton du haut (Y)"}}[t];return n&&n[e]?` (${n[e]})`:""}rigAdvice(){let e=this.sim,t=e.nearestLoad(2.5),n=e.hookPos;if(!t)return"Le crochet n'est pas en place. Arr\xEAtez le crochet au-dessus de la charge, puis descendez-le jusqu'au dessus de la charge.";let s=t.x-n.x,r=t.z-n.z,a=[];return Math.abs(s)>.15&&a.push(`${Oi(Math.abs(s))} m vers le ${s>0?"nord":"sud"}`),Math.abs(r)>.15&&a.push(`${Oi(Math.abs(r))} m vers l'${r>0?"est":"ouest"}`),a.length?`Centrez le crochet au-dessus de la charge : ${a.join(" et ")}.`:"Descendez le crochet jusqu'au dessus de la charge, puis faites \xE9linguer."}padPrimary(){let e=["#brief","#pause","#report","#inspection","#demo-end","#quiz"].map(n=>N(n)).find(n=>n&&!n.classList.contains("hidden")),t=e&&[...e.querySelectorAll("button.primary")].find(n=>n.offsetParent!==null);t&&t.click()}setDrive(e){this.settings.drive=e,St.set("settings",this.settings),this.sim&&(this.sim.assist=e==="initiation"),tr.extra=e==="initiation"?.3:0,this.syncDrive()}syncDrive(){let e=this.settings.drive==="initiation";document.body.classList.toggle("drive-ini",e),ut(".drive-chip").forEach(t=>{t.textContent=e?"Initiation":"Normal",t.title=e?"Niveau Initiation : vitesse 2 bloqu\xE9e, balancement amorti":"Niveau Normal"}),ut("[data-drive]").forEach(t=>{t.classList.toggle("on",t.dataset.drive===this.settings.drive),t.setAttribute("aria-pressed",String(t.dataset.drive===this.settings.drive))})}resume(){this.mode="play",this.showScreen(null),this.input.enabled=!0,N("#hud").classList.remove("hidden")}updatePlay(e){this.elapsed+=e;let t=this.input.read();for(Object.assign(this.sim.cmd,t),this.acc+=e;this.acc>=mi;)this.sim.step(mi),this.acc-=mi;this.safety.check(e);let n=this.ex;n.tick&&n.tick.call(n,this,e);let s=n.steps[this.stepIdx];if(s&&s.check.call(n,this)){if(this.stepIdx++,this.sfx.ding(),this.stepIdx>=n.steps.length){this.finish(!0);return}this.toast("\u2714 \xC9tape r\xE9ussie.","good"),this.showStep()}if(this.safety.failed){this.finish(!1);return}this.updateHud()}updateHud(){let e=this.sim,t=performance.now();if(t-(this.lastHud||0)<80)return;this.lastHud=t,N("#score").textContent=this.safety.score;let n=Math.floor(this.elapsed);N("#timer").textContent=`${Math.floor(n/60)}:${String(n%60).padStart(2,"0")}`,N("#st-power").classList.toggle("on",e.powered&&!e.estop),N("#st-estop").classList.toggle("bad",e.estop);let s=!!e.cmd.fast&&!e.assist;N("#st-speed").classList.toggle("on",s),N("#g-weight").textContent=`${e.weight.toLocaleString("fr-CA")} kg`,N("#cd-hook").textContent=`${Oi(e.hookPos.y,2)} m`;let r=e.load;N("#cd-clear").textContent=r&&r.lifted?`${Oi(Math.max(0,r.g.position.y-this.world.supportY(r.x,r.z,.3)),2)} m`:"\u2014";let a=e.swingDeg;N("#cd-swing").textContent=`${Oi(a)}\xB0`,N("#cd-swing").classList.toggle("bad",a>6);let o=Fi(Math.atan2(Math.sin(e.thx),1)*180/Math.PI*5,-60,60);N("#cd-needle").setAttribute("transform",`rotate(${-o} 60 2)`);let l=[];Math.abs(e.vx)>.02&&l.push(e.vx>0?"N":"S"),Math.abs(e.vz)>.02&&l.push(e.vz>0?"E":"O"),Math.abs(e.vy)>.005&&l.push(e.vy>0?"\u25B2":"\u25BC"),N("#cd-move").textContent=l.length?l.join(" ")+(s?" \xB7 V2":" \xB7 V1"):"\u2014";let c=N("#pendant .pd-rig");c.textContent=e.load?"Retirer les \xE9lingues":"\xC9linguer";let h=e.load?null:e.canAttach(),u=!!(e.load?e.canDetach():h);c.classList.toggle("ready",u);let f=this.justDetached;f&&(e.load||e.hookY>f.y+.5||h!==f.load)&&(this.justDetached=null),!e.load&&u&&!this.justDetached&&!this.rigTold&&t-(this.rigToldT||0)>8e3&&(this.rigTold=!0,this.rigToldT=t,this.toast(`\u2714 Crochet en place. Appuyez sur \xC9linguer${this.key("rig")}.`,"good"),this.sfx.ding()),(e.load||!u)&&(this.rigTold=!1);let m=N("#warn"),g=N("#toasts").children.length>0;this.safety.warn&&!g?(m.dataset.t!==this.safety.warn&&(m.dataset.t=this.safety.warn,m.textContent="\u26A0 "+this.safety.warn),m.classList.remove("hidden")):m.classList.add("hidden"),this.drawMap()}drawMap(){let e=N("#minimap"),t=e.getContext("2d"),n=e.width,s=e.height,r=Math.min(n/(2*ze+3),s/(2*Je+4)),a=(p,d)=>[n/2+d*r,s/2-p*r],o=(p,d,w,S)=>{let[y,O]=a(p,d),[T,A]=a(w,S);return[Math.min(y,T),Math.min(O,A),Math.abs(T-y),Math.abs(A-O)]};t.clearRect(0,0,n,s),t.fillStyle="rgba(20,28,36,.6)",t.fillRect(0,0,n,s),t.strokeStyle="rgba(255,255,255,.35)",t.lineWidth=2;for(let p of[-1,1]){let[d,w]=a(-Je,p*ze),[S,y]=a(Je,p*ze);t.beginPath(),t.moveTo(d,w),t.lineTo(S,y),t.stroke()}t.fillStyle="#6b7884";for(let p of this.world.obstacles)t.fillRect(...o(p.minX,p.minZ,p.maxX,p.maxZ));t.strokeStyle="#2ecc71",t.lineWidth=2;for(let p of this.world.zones)t.strokeRect(...o(p.x-p.w/2,p.z-p.d/2,p.x+p.w/2,p.z+p.d/2));for(let p of this.world.loads)t.fillStyle=p===this.sim.load?"#f5b800":"#c9a16a",t.fillRect(...o(p.x-p.size[0]/2,p.z-p.size[2]/2,p.x+p.size[0]/2,p.z+p.size[2]/2));for(let p of this.world.workers){let[d,w]=a(p.x,p.z);t.fillStyle="#ff7a00",t.beginPath(),t.arc(d,w,5,0,7),t.fill()}let[l,c]=a(this.sim.x,-ze),[h]=a(this.sim.x,ze);t.strokeStyle="#f5b800",t.lineWidth=4,t.beginPath(),t.moveTo(l,c),t.lineTo(h,c),t.stroke();let u=this.crane.hookPos,[f,m]=a(u.x,u.z);t.fillStyle="#2a7bff",t.beginPath(),t.arc(f,m,6,0,7),t.fill();let g=this.ex&&this.ex.steps[this.stepIdx],v=g&&g.target?g.target.call(this.ex,this):null;if(v){let[p,d]=a(v.x,v.z);t.strokeStyle="#00e5ff",t.setLineDash([6,5]),t.lineWidth=2,t.beginPath(),t.moveTo(f,m),t.lineTo(p,d),t.stroke(),t.setLineDash([]),t.beginPath(),t.arc(p,d,9,0,7),t.stroke()}t.fillStyle="rgba(255,255,255,.75)",t.font="700 30px Barlow Condensed, sans-serif",t.textAlign="center",t.fillText("N",n/2,28),t.fillText("S",n/2,s-6),t.fillText("E",n-14,s/2+10),t.fillText("O",16,s/2+10),t.textAlign="start"}finish(e,t=!1){let n=this.ex,s=this.safety;this.mode="report",this.input.enabled=!1;let r=s.failed,a=r?0:s.score,o=!r&&(e||n.free||t&&n.free)&&a>=this.settings.pass,l=Math.floor(this.elapsed),c={};for(let v of s.faults)c[v.id]=(c[v.id]||0)+1;let h=v=>tn[v].critical?0:tn[v].advice?2:1,u=Object.entries(c).sort((v,p)=>h(v[0])-h(p[0])).map(([v,p])=>{let d=tn[v];return`<tr${d.advice?' class="advice"':""}><td><b>${Te(d.label)}</b>${p>1?` <span class="tag">\xD7 ${p}</span>`:""}<div class="rep-why">${Te(d.why)}</div>${d.th?`<button class="sec-link" data-act="review-th" data-th="${Te(d.th)}">Revoir la fiche \xAB ${Te(on.find(w=>w.t===d.th).w)} \xBB \u25B8</button>`:""}</td><td>${d.critical?'<b class="bad">\xC9chec</b>':d.advice?"Conseil":`\u2212${d.pts*p}`}</td></tr>`}).join(""),f=this.best[n.id];!n.free&&e&&!r&&(f===void 0||a>f)&&(this.best[n.id]=a,St.set("best",this.best),this.buildExerciseCards());let m=this.settings.drive==="initiation";m&&!r&&(e||n.free)?this.settings.cleanRuns=(this.settings.cleanRuns||0)+1:r&&(this.settings.cleanRuns=0),St.set("settings",this.settings);let g=m&&this.settings.cleanRuns>=2&&!r;N("#report-body").innerHTML=`<h2>Bilan \xB7 ${Te(n.title)}</h2>
      <div class="rep-score ${o?"good":"bad"}">${a}<small> / 100</small></div>
      <p class="quiz-verdict ${o?"good":"bad"}">${r?`\u2716 Faute grave : ${Te(tn[r].label.toLowerCase())}.`:!e&&!n.free?"\u21BA Exercice interrompu.":o?"\u2714 Exercice r\xE9ussi.":`\u21BA Seuil de r\xE9ussite non atteint (${this.settings.pass}).`}</p>
      <p class="meta">Dur\xE9e : ${Math.floor(l/60)} min ${l%60} s${n.free?"":` \xB7 \xC9tapes : ${Math.min(this.stepIdx,n.steps.length)} / ${n.steps.length}`}${n.maxSwing!==void 0?` \xB7 Balancement maximal : ${Oi(n.maxSwing)}\xB0`:""} \xB7 Niveau ${m?"Initiation":"Normal"}${!n.free&&this.best[n.id]!==void 0?` \xB7 Meilleur r\xE9sultat : ${this.best[n.id]}`:""}</p>
      ${g?'<div class="drive-offer"><b>Bravo : 2 exercices sans faute grave.</b> Passez au niveau Normal : le pont a ses 2 vitesses et la charge balance comme sur un vrai pont. <button class="primary" data-act="drive-normal">Passer au niveau Normal</button></div>':""}
      ${u?`<table class="rules-table rules-2col">${u}</table>${Object.keys(c).some(v=>tn[v].advice)?`<p class="meta">Les conseils ne retirent aucun point. Chaque conseil s'affiche une seule fois pendant l'exercice.</p>`:""}`:'<p class="good"><b>Aucune faute : man\u0153uvres s\xE9curitaires.</b></p>'}`,this.showScreen("#report"),this.sfx.setMotor(0)}onSimEvent(e,t){if(this.mode==="play"&&this.safety.onEvent(e,t),e==="setdown"&&this.mode==="play"&&this.ex&&this.ex.zone&&t.load===this.ex.load&&!Vn(t.load,this.ex.zone,this.ex.zoneTol)&&this.toast("Charge hors de la zone verte. Remontez-la un peu, centrez-la au-dessus de la zone, puis d\xE9posez-la.","warn"),e==="setdown"&&this.mode==="play"&&this.ex&&this.ex.zone&&t.load===this.ex.load&&Vn(t.load,this.ex.zone,this.ex.zoneTol)){let n=Math.hypot(t.load.x-this.ex.zone.x,t.load.z-this.ex.zone.z);this.toast(`\u2714 Charge d\xE9pos\xE9e \xE0 ${Math.round(n*100)} cm du centre de la zone.`,"good")}e==="horn"&&this.mode==="demo"&&this.sfx.horn(),e==="impact"&&(this.sfx.thud(Math.min(1,(t.speed||3)/6)),this.shake=.6),e==="collide"&&this.sfx.thud(.4),(e==="drop"||e==="twoblock")&&this.sfx.snap(),e==="hit_person"&&t.worker&&t.worker.fall(t.load&&t.load.x>t.worker.x?-1:1),e==="overload"&&this.mode==="play"&&this.sfx.buzz(),e==="fdc"&&this.sfx.tone(600,.15,"square",.12)}toast(e,t="info",n=""){var h;let s=N("#toasts"),r=performance.now(),a=(h={info:0,good:1,warn:2,bad:3}[t])!=null?h:0,o=this.msg;if(o&&o.el.isConnected&&(o.text===e&&r-o.t<3e3||a<o.rank&&r-o.t<2500))return;s.innerHTML="";let l=document.createElement("div");l.className=`toast ${t}`;let c=document.body.classList.contains("mobile")||innerHeight<500;l.innerHTML=Te(e)+(n&&t==="bad"&&!c?`<small>${Te(n)}</small>`:""),s.appendChild(l),this.msg={el:l,text:e,rank:a,t:r},setTimeout(()=>{l.classList.add("out"),setTimeout(()=>l.remove(),400)},t==="bad"?6e3:3500)}startDemo(e){this.ensure3D(),this.mode==="explore"&&this.explorer.exit(null),this.demo=e,this.mode="demo",this.showScreen(null),N("#menu").classList.add("hidden"),N("#hud").classList.remove("hidden"),document.body.classList.add("demo"),this.demoRuns=[{kind:"bad",speed:1},{kind:"replay",speed:.4},{kind:"good",speed:1}],this.buildTimeline(),this.startRun(0);let t=Mt.indexOf(e);N("#sc-num").textContent=String(t+1).padStart(2,"0"),N("#sc-of").textContent=`D\xE9monstration ${t+1} sur ${Mt.length}`,N("#sc-title").textContent=e.title,N("#demo-predict .dp-sub").textContent=e.predict,N("#dp-focus").textContent=e.focus||"",N("#demo-predict").classList.remove("hidden"),this.demoPaused=!0,this.syncDemoPlay(),this.settings.narration&&this.narrator.say(e.predict,!0)}endPrediction(){N("#demo-predict").classList.contains("hidden")||(N("#demo-predict").classList.add("hidden"),this.setDemoPaused(!1))}phaseOf(e){return e.kind==="good"?this.demo.good:this.demo.bad}startRun(e){this.runIdx=e;let t=this.demoRuns[e],n=this.phaseOf(t);this.world.clear(),this.sim.reset({x:0,z:0,hookY:5}),this.safety.reset(),this.safety.enabled=!1,this.demoT=0,this.acc=0,this.fired=n.script.map(()=>!1),n.setup.call(n,this),this.camSnap=!0,this.capIdx=-1;let s=N("#demo-phase");s.className=t.kind==="good"?"good":t.kind==="replay"?"bad replay":"bad",s.innerHTML=`<span class="dp-title">D\xE9monstration ${Mt.indexOf(this.demo)+1} \xB7 ${Te(this.demo.title)}</span>`+(t.kind==="replay"?"\u{1F501} Reprise au ralenti <small>pratique \xE0 risque</small>":t.kind==="bad"?"\u26A0 Pratique \xE0 risque":"\u2714 Bonne pratique"),N("#demo-slowmo").classList.toggle("hidden",t.kind!=="replay"),N("#demo-cap").classList.remove("hidden"),N("#dtl-kind").textContent={bad:"Pratique \xE0 risque",replay:"Ralenti",good:"Bonne pratique"}[t.kind],N("#dtl-kind").className=`dtl-kind ${t.kind}`,ut("#demo-tl .dtl-seg").forEach((r,a)=>r.classList.toggle("on",a===e))}demoTick(){let e=this.demoRuns[this.runIdx],t=this.phaseOf(e);this.demoT+=mi,t.script.forEach((n,s)=>{this.fired[s]||(n.t!==void 0&&this.demoT>=n.t||n.when&&n.when.call(t,this))&&(this.fired[s]=!0,n.do.call(t,this))}),this.sim.step(mi),t.tick&&t.tick.call(t,this),this.world.update(mi)}updateDemo(e){this.input.read();let t=this.demoRuns[this.runIdx],n=this.phaseOf(t);if(!this.demoPaused)for(this.acc+=e*t.speed;this.acc>=mi;)this.demoTick(),this.acc-=mi;let s=n.caps||[],r=-1;s.forEach((a,o)=>{this.demoT>=a[0]&&(r=o)}),r!==this.capIdx&&(this.capIdx=r,N("#demo-text").textContent=r>=0?s[r][1]:"",r>=0&&this.settings.narration&&!this.demoPaused&&this.narrator.say(s[r][1],t.kind!=="replay")),this.syncTimeline(),this.demoT>=n.dur&&(this.runIdx+1<this.demoRuns.length?this.startRun(this.runIdx+1):this.endDemo())}setDemoPaused(e){this.demoPaused=e,this.syncDemoPlay(),e?this.narrator.pause():this.narrator.paused&&this.narrator.resume()}syncDemoPlay(){let e=N("#demo-tl .dtl-play");e&&e.classList.toggle("paused",!!this.demoPaused)}demoDur(e){let t=this.demoRuns[e];return this.phaseOf(t).dur/t.speed}demoPos(){let e=0;for(let t=0;t<this.runIdx;t++)e+=this.demoDur(t);return e+this.demoT/this.demoRuns[this.runIdx].speed}seekGlobal(e){let t=0;for(e=Math.max(0,e);t<this.demoRuns.length-1&&e>this.demoDur(t);)e-=this.demoDur(t),t++;this.startRun(t);let n=Math.min(this.phaseOf(this.demoRuns[t]).dur-.05,e*this.demoRuns[t].speed);for(;this.demoT<n;)this.demoTick();this.camSnap=!0,this.narrator.stop()}buildTimeline(){let e=N("#demo-tl"),t=Mt.indexOf(this.demo),n=Mt.length,s=l=>`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${l}" fill="currentColor"/></svg>`,r={bad:"Pratique \xE0 risque",replay:"Ralenti",good:"Bonne pratique"};e.innerHTML=`<div class="dtl-trans" role="group" aria-label="Lecture">
        <button class="dtl-btn" data-tl="prev" title="D\xE9but de la d\xE9monstration">${s("M6 5h2v14H6zM20 5v14L9 12z")}</button>
        <button class="dtl-btn" data-tl="back" title="Reculer de 5 s">${s("M11 6v12L3 12zM21 6v12l-8-6z")}</button>
        <button class="dtl-btn dtl-play" data-tl="play" title="Lecture ou pause (\xC9chap)"><svg class="i-pause" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 5h4v14H7zM13 5h4v14h-4z" fill="currentColor"/></svg><svg class="i-play" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 5v14l12-7z" fill="currentColor"/></svg></button>
        <button class="dtl-btn" data-tl="fwd" title="Avancer de 5 s">${s("M13 6v12l8-6zM3 6v12l8-6z")}</button>
        <button class="dtl-btn" data-tl="next" title="${t+1<n?"D\xE9monstration suivante":"Terminer"}">${s("M16 5h2v14h-2zM4 5v14l11-7z")}</button>
      </div>
      <div class="dtl-track"><div class="dtl-segs">${this.demoRuns.map((l,c)=>`<button class="dtl-seg ${l.kind}" data-run="${c}" style="flex:${this.demoDur(c).toFixed(2)}" title="${r[l.kind]}"><i></i><span>${r[l.kind]}</span></button>`).join("")}</div>
        <input type="range" id="dtl-range" min="0" max="100" step="0.05" value="0" aria-label="Position dans la d\xE9monstration"></div>
      <span id="dtl-time" class="dtl-time">0:00</span><span class="dtl-dn">D\xE9mo ${t+1} / ${n}</span>`;let a=(l,c)=>e.querySelector(l).addEventListener("click",()=>{this.endPrediction(),c()});a('[data-tl="prev"]',()=>{this.seekGlobal(0),this.setDemoPaused(!1)}),a('[data-tl="back"]',()=>this.seekGlobal(this.demoPos()-5)),a('[data-tl="fwd"]',()=>this.seekGlobal(this.demoPos()+5)),a('[data-tl="play"]',()=>this.setDemoPaused(!this.demoPaused)),a('[data-tl="next"]',()=>{t+1<n?this.startDemo(Mt[t+1]):this.endDemo()}),e.querySelectorAll("[data-run]").forEach(l=>l.addEventListener("click",()=>{this.endPrediction(),this.startRun(+l.dataset.run),this.setDemoPaused(!1)}));let o=N("#dtl-range");o.addEventListener("input",()=>{let l=this.demoRuns.reduce((c,h,u)=>c+this.demoDur(u),0);this.endPrediction(),this.seekGlobal(o.value/100*l)})}syncTimeline(){let e=this.demoRuns.reduce((r,a,o)=>r+this.demoDur(o),0),t=this.demoPos(),n=N("#dtl-range");n&&document.activeElement!==n&&(n.value=t/e*100);let s=Math.floor(t);N("#dtl-time").textContent=`${Math.floor(s/60)}:${String(s%60).padStart(2,"0")}`}endDemo(){let e=this.demo,t=Mt.indexOf(e),n=Mt[t+1];this.demosSeen[e.id]=!0,St.set("demosSeen",this.demosSeen);let s=N(`[data-demo="${t}"]`);s&&s.classList.add("seen"),this.mode="demo-end",N("#demo-cap").classList.add("hidden"),N("#demo-phase").classList.add("hidden"),N("#demo-slowmo").classList.add("hidden"),N("#demo-end-body").innerHTML=`<p class="de-num">D\xE9monstration ${t+1} sur ${Mt.length}</p><h2>${e.icon} ${Te(e.title)}</h2>${n?`<p class="de-next">Prochaine : ${t+2}. ${Te(n.title)}</p>`:'<p class="de-next">Cette d\xE9monstration est la derni\xE8re.</p>'}<h4>\xC0 retenir</h4><ul>${e.lesson.map(r=>`<li>${Te(r)}</li>`).join("")}</ul>`,N("#demo-next-btn").textContent=n?"D\xE9monstration suivante \u25B6":"Quiz de pr\xE9vention \u25B6",N("#demo-next-btn").dataset.act=n?"demo-next":"quiz-demos",N("#demo-next-btn").dataset.from="demo",this.showScreen("#demo-end"),this.settings.narration&&this.narrator.say("\xC0 retenir. "+e.lesson.join(" "),!0),this.syncSteps()}quitDemo(e=!1){this.narrator.stop(),["#demo-cap","#demo-phase","#demo-slowmo","#demo-predict"].forEach(t=>N(t).classList.add("hidden")),document.body.classList.remove("demo"),this.world.clear(),this.sim.reset(),this.mode="menu",N("#hud").classList.add("hidden"),e||(this.showScreen("#menu"),this.selectTab("demo"))}};addEventListener("DOMContentLoaded",()=>{try{window.app=new uc,fu()}catch(i){console.error(i),document.getElementById("loading").textContent="Erreur : impossible de d\xE9marrer la formation. La formation exige WebGL. "+i.message}});})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
