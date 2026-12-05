(()=>{var fl="170";var iu=0,sc=1,su=2;var uh=1,pl=2,Rn=3,ei=0,kt=1,Ln=2,jn=0,ji=1,rc=2,ac=3,oc=4,ru=5,yi=100,au=101,ou=102,lu=103,cu=104,hu=200,uu=201,du=202,fu=203,ja=204,Qa=205,pu=206,mu=207,gu=208,xu=209,vu=210,_u=211,yu=212,bu=213,Mu=214,eo=0,to=1,no=2,ns=3,io=4,so=5,ro=6,ao=7,dh=0,Su=1,wu=2,Qn=0,Eu=1,Tu=2,Au=3,ml=4,Ru=5,Cu=6,Lu=7;var fh=300,is=301,ss=302,oo=303,lo=304,jr=306,ks=1e3,Si=1001,co=1002,un=1003,Pu=1004;var nr=1005;var gn=1006,Ma=1007;var wi=1008;var zn=1009,ph=1010,mh=1011,Fs=1012,gl=1013,Ei=1014,Pn=1015,$s=1016,xl=1017,vl=1018,rs=1020,gh=35902,xh=1021,vh=1022,hn=1023,_h=1024,yh=1025,Qi=1026,as=1027,bh=1028,_l=1029,Mh=1030,yl=1031;var bl=1033,wr=33776,Er=33777,Tr=33778,Ar=33779,ho=35840,uo=35841,fo=35842,po=35843,mo=36196,go=37492,xo=37496,vo=37808,_o=37809,yo=37810,bo=37811,Mo=37812,So=37813,wo=37814,Eo=37815,To=37816,Ao=37817,Ro=37818,Co=37819,Lo=37820,Po=37821,Rr=36492,Io=36494,Do=36495,Sh=36283,zo=36284,Uo=36285,No=36286;var Cr=2300,ko=2301,Sa=2302,lc=2400,cc=2401,hc=2402;var Iu=3200,Du=3201;var wh=0,zu=1,Kn="",Pt="srgb",ds="srgb-linear",Qr="linear",at="srgb";var Ni=7680;var uc=519,Uu=512,Nu=513,ku=514,Eh=515,Fu=516,Ou=517,Bu=518,Hu=519,dc=35044;var fc="300 es",In=2e3,Lr=2001,ti=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Ut=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],pc=1234567,zs=Math.PI/180,Os=180/Math.PI;function fs(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ut[i&255]+Ut[i>>8&255]+Ut[i>>16&255]+Ut[i>>24&255]+"-"+Ut[e&255]+Ut[e>>8&255]+"-"+Ut[e>>16&15|64]+Ut[e>>24&255]+"-"+Ut[t&63|128]+Ut[t>>8&255]+"-"+Ut[t>>16&255]+Ut[t>>24&255]+Ut[n&255]+Ut[n>>8&255]+Ut[n>>16&255]+Ut[n>>24&255]).toLowerCase()}function Ht(i,e,t){return Math.max(e,Math.min(t,i))}function Ml(i,e){return(i%e+e)%e}function Vu(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Gu(i,e,t){return i!==e?(t-i)/(e-i):0}function Us(i,e,t){return(1-t)*i+t*e}function Wu(i,e,t,n){return Us(i,e,1-Math.exp(-t*n))}function qu(i,e=1){return e-Math.abs(Ml(i,e*2)-e)}function $u(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Xu(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function Yu(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Zu(i,e){return i+Math.random()*(e-i)}function Ju(i){return i*(.5-Math.random())}function Ku(i){i!==void 0&&(pc=i);let e=pc+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function ju(i){return i*zs}function Qu(i){return i*Os}function ed(i){return(i&i-1)===0&&i!==0}function td(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function nd(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function id(i,e,t,n,s){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),u=a((e+n)/2),h=r((e-n)/2),f=a((e-n)/2),m=r((n-e)/2),g=a((n-e)/2);switch(s){case"XYX":i.set(o*u,l*h,l*f,o*c);break;case"YZY":i.set(l*f,o*u,l*h,o*c);break;case"ZXZ":i.set(l*h,l*f,o*u,o*c);break;case"XZX":i.set(o*u,l*g,l*m,o*c);break;case"YXY":i.set(l*m,o*u,l*g,o*c);break;case"ZYZ":i.set(l*g,l*m,o*u,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Ji(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Ot(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Th={DEG2RAD:zs,RAD2DEG:Os,generateUUID:fs,clamp:Ht,euclideanModulo:Ml,mapLinear:Vu,inverseLerp:Gu,lerp:Us,damp:Wu,pingpong:qu,smoothstep:$u,smootherstep:Xu,randInt:Yu,randFloat:Zu,randFloatSpread:Ju,seededRandom:Ku,degToRad:ju,radToDeg:Qu,isPowerOfTwo:ed,ceilPowerOfTwo:td,floorPowerOfTwo:nd,setQuaternionFromProperEuler:id,normalize:Ot,denormalize:Ji},We=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ht(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ke=class i{constructor(e,t,n,s,r,a,o,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=t,u[4]=r,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],h=n[7],f=n[2],m=n[5],g=n[8],x=s[0],p=s[3],d=s[6],w=s[1],S=s[4],b=s[7],U=s[2],T=s[5],A=s[8];return r[0]=a*x+o*w+l*U,r[3]=a*p+o*S+l*T,r[6]=a*d+o*b+l*A,r[1]=c*x+u*w+h*U,r[4]=c*p+u*S+h*T,r[7]=c*d+u*b+h*A,r[2]=f*x+m*w+g*U,r[5]=f*p+m*S+g*T,r[8]=f*d+m*b+g*A,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-n*r*u+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=u*a-o*c,f=o*l-u*r,m=c*r-a*l,g=t*h+n*f+s*m;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=h*x,e[1]=(s*c-u*n)*x,e[2]=(o*n-s*a)*x,e[3]=f*x,e[4]=(u*t-s*l)*x,e[5]=(s*r-o*t)*x,e[6]=m*x,e[7]=(n*l-c*t)*x,e[8]=(a*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(wa.makeScale(e,t)),this}rotate(e){return this.premultiply(wa.makeRotation(-e)),this}translate(e,t){return this.premultiply(wa.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},wa=new ke;function Ah(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Pr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function sd(){let i=Pr("canvas");return i.style.display="block",i}var mc={};function Is(i){i in mc||(mc[i]=!0,console.warn(i))}function rd(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function ad(i){let e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function od(i){let e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var Qe={enabled:!0,workingColorSpace:ds,spaces:{},convert:function(i,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===at&&(i.r=Dn(i.r),i.g=Dn(i.g),i.b=Dn(i.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(i.applyMatrix3(this.spaces[e].toXYZ),i.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===at&&(i.r=es(i.r),i.g=es(i.g),i.b=es(i.b))),i},fromWorkingColorSpace:function(i,e){return this.convert(i,this.workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Kn?Qr:this.spaces[i].transfer},getLuminanceCoefficients:function(i,e=this.workingColorSpace){return i.fromArray(this.spaces[e].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,e,t){return i.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function Dn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function es(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var gc=[.64,.33,.3,.6,.15,.06],xc=[.2126,.7152,.0722],vc=[.3127,.329],_c=new ke().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),yc=new ke().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Qe.define({[ds]:{primaries:gc,whitePoint:vc,transfer:Qr,toXYZ:_c,fromXYZ:yc,luminanceCoefficients:xc,workingColorSpaceConfig:{unpackColorSpace:Pt},outputColorSpaceConfig:{drawingBufferColorSpace:Pt}},[Pt]:{primaries:gc,whitePoint:vc,transfer:at,toXYZ:_c,fromXYZ:yc,luminanceCoefficients:xc,outputColorSpaceConfig:{drawingBufferColorSpace:Pt}}});var ki,Fo=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement=="undefined")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{ki===void 0&&(ki=Pr("canvas")),ki.width=e.width,ki.height=e.height;let n=ki.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=ki}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement!="undefined"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&e instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&e instanceof ImageBitmap){let t=Pr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Dn(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Dn(t[n]/255)*255):t[n]=Dn(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},ld=0,Ir=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:ld++}),this.uuid=fs(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Ea(s[a].image)):r.push(Ea(s[a]))}else r=Ea(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Ea(i){return typeof HTMLImageElement!="undefined"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&i instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&i instanceof ImageBitmap?Fo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var cd=0,Yt=class i extends ti{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Si,s=Si,r=gn,a=wi,o=hn,l=zn,c=i.DEFAULT_ANISOTROPY,u=Kn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:cd++}),this.uuid=fs(),this.name="",this.source=new Ir(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new We(0,0),this.repeat=new We(1,1),this.center=new We(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ke,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==fh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ks:e.x=e.x-Math.floor(e.x);break;case Si:e.x=e.x<0?0:1;break;case co:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ks:e.y=e.y-Math.floor(e.y);break;case Si:e.y=e.y<0?0:1;break;case co:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Yt.DEFAULT_IMAGE=null;Yt.DEFAULT_MAPPING=fh;Yt.DEFAULT_ANISOTROPY=1;var ot=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],u=l[4],h=l[8],f=l[1],m=l[5],g=l[9],x=l[2],p=l[6],d=l[10];if(Math.abs(u-f)<.01&&Math.abs(h-x)<.01&&Math.abs(g-p)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+x)<.1&&Math.abs(g+p)<.1&&Math.abs(c+m+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let S=(c+1)/2,b=(m+1)/2,U=(d+1)/2,T=(u+f)/4,A=(h+x)/4,z=(g+p)/4;return S>b&&S>U?S<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(S),s=T/n,r=A/n):b>U?b<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),n=T/s,r=z/s):U<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(U),n=A/r,s=z/r),this.set(n,s,r,t),this}let w=Math.sqrt((p-g)*(p-g)+(h-x)*(h-x)+(f-u)*(f-u));return Math.abs(w)<.001&&(w=1),this.x=(p-g)/w,this.y=(h-x)/w,this.z=(f-u)/w,this.w=Math.acos((c+m+d-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Oo=class extends ti{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new ot(0,0,e,t),this.scissorTest=!1,this.viewport=new ot(0,0,e,t);let s={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:gn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new Yt(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,s=e.textures.length;n<s;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new Ir(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Un=class extends Oo{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Dr=class extends Yt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=un,this.minFilter=un,this.wrapR=Si,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Bo=class extends Yt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=un,this.minFilter=un,this.wrapR=Si,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ni=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],u=n[s+2],h=n[s+3],f=r[a+0],m=r[a+1],g=r[a+2],x=r[a+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h;return}if(o===1){e[t+0]=f,e[t+1]=m,e[t+2]=g,e[t+3]=x;return}if(h!==x||l!==f||c!==m||u!==g){let p=1-o,d=l*f+c*m+u*g+h*x,w=d>=0?1:-1,S=1-d*d;if(S>Number.EPSILON){let U=Math.sqrt(S),T=Math.atan2(U,d*w);p=Math.sin(p*T)/U,o=Math.sin(o*T)/U}let b=o*w;if(l=l*p+f*b,c=c*p+m*b,u=u*p+g*b,h=h*p+x*b,p===1-o){let U=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=U,c*=U,u*=U,h*=U}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],u=n[s+3],h=r[a],f=r[a+1],m=r[a+2],g=r[a+3];return e[t]=o*g+u*h+l*m-c*f,e[t+1]=l*g+u*f+c*h-o*m,e[t+2]=c*g+u*m+o*f-l*h,e[t+3]=u*g-o*h-l*f-c*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(s/2),h=o(r/2),f=l(n/2),m=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=f*u*h+c*m*g,this._y=c*m*h-f*u*g,this._z=c*u*g+f*m*h,this._w=c*u*h-f*m*g;break;case"YXZ":this._x=f*u*h+c*m*g,this._y=c*m*h-f*u*g,this._z=c*u*g-f*m*h,this._w=c*u*h+f*m*g;break;case"ZXY":this._x=f*u*h-c*m*g,this._y=c*m*h+f*u*g,this._z=c*u*g+f*m*h,this._w=c*u*h-f*m*g;break;case"ZYX":this._x=f*u*h-c*m*g,this._y=c*m*h+f*u*g,this._z=c*u*g-f*m*h,this._w=c*u*h+f*m*g;break;case"YZX":this._x=f*u*h+c*m*g,this._y=c*m*h+f*u*g,this._z=c*u*g-f*m*h,this._w=c*u*h-f*m*g;break;case"XZY":this._x=f*u*h-c*m*g,this._y=c*m*h-f*u*g,this._z=c*u*g+f*m*h,this._w=c*u*h+f*m*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],h=t[10],f=n+o+h;if(f>0){let m=.5/Math.sqrt(f+1);this._w=.25/m,this._x=(u-l)*m,this._y=(r-c)*m,this._z=(a-s)*m}else if(n>o&&n>h){let m=2*Math.sqrt(1+n-o-h);this._w=(u-l)/m,this._x=.25*m,this._y=(s+a)/m,this._z=(r+c)/m}else if(o>h){let m=2*Math.sqrt(1+o-n-h);this._w=(r-c)/m,this._x=(s+a)/m,this._y=.25*m,this._z=(l+u)/m}else{let m=2*Math.sqrt(1+h-n-o);this._w=(a-s)/m,this._x=(r+c)/m,this._y=(l+u)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ht(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-n*c,this._z=r*u+a*c+n*l-s*o,this._w=a*u-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*e._w+n*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let m=1-t;return this._w=m*a+t*this._w,this._x=m*n+t*this._x,this._y=m*s+t*this._y,this._z=m*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),u=Math.atan2(c,o),h=Math.sin((1-t)*u)/c,f=Math.sin(t*u)/c;return this._w=a*h+this._w*f,this._x=n*h+this._x*f,this._y=s*h+this._y*f,this._z=r*h+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},R=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(bc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(bc.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),u=2*(o*t-r*s),h=2*(r*n-a*t);return this.x=t+l*c+a*h-o*u,this.y=n+l*u+o*c-r*h,this.z=s+l*h+r*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Ta.copy(this).projectOnVector(e),this.sub(Ta)}reflect(e){return this.sub(Ta.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ht(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ta=new R,bc=new ni,Vt=class{constructor(e=new R(1/0,1/0,1/0),t=new R(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(on.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(on.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=on.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,on):on.fromBufferAttribute(r,a),on.applyMatrix4(e.matrixWorld),this.expandByPoint(on);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ir.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ir.copy(n.boundingBox)),ir.applyMatrix4(e.matrixWorld),this.union(ir)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,on),on.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(As),sr.subVectors(this.max,As),Fi.subVectors(e.a,As),Oi.subVectors(e.b,As),Bi.subVectors(e.c,As),qn.subVectors(Oi,Fi),$n.subVectors(Bi,Oi),fi.subVectors(Fi,Bi);let t=[0,-qn.z,qn.y,0,-$n.z,$n.y,0,-fi.z,fi.y,qn.z,0,-qn.x,$n.z,0,-$n.x,fi.z,0,-fi.x,-qn.y,qn.x,0,-$n.y,$n.x,0,-fi.y,fi.x,0];return!Aa(t,Fi,Oi,Bi,sr)||(t=[1,0,0,0,1,0,0,0,1],!Aa(t,Fi,Oi,Bi,sr))?!1:(rr.crossVectors(qn,$n),t=[rr.x,rr.y,rr.z],Aa(t,Fi,Oi,Bi,sr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,on).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(on).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Sn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Sn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Sn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Sn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Sn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Sn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Sn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Sn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Sn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Sn=[new R,new R,new R,new R,new R,new R,new R,new R],on=new R,ir=new Vt,Fi=new R,Oi=new R,Bi=new R,qn=new R,$n=new R,fi=new R,As=new R,sr=new R,rr=new R,pi=new R;function Aa(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){pi.fromArray(i,r);let o=s.x*Math.abs(pi.x)+s.y*Math.abs(pi.y)+s.z*Math.abs(pi.z),l=e.dot(pi),c=t.dot(pi),u=n.dot(pi);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var hd=new Vt,Rs=new R,Ra=new R,Bs=class{constructor(e=new R,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):hd.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Rs.subVectors(e,this.center);let t=Rs.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Rs,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ra.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Rs.copy(e.center).add(Ra)),this.expandByPoint(Rs.copy(e.center).sub(Ra))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},wn=new R,Ca=new R,ar=new R,Xn=new R,La=new R,or=new R,Pa=new R,zr=class{constructor(e=new R,t=new R(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,wn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=wn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(wn.copy(this.origin).addScaledVector(this.direction,t),wn.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Ca.copy(e).add(t).multiplyScalar(.5),ar.copy(t).sub(e).normalize(),Xn.copy(this.origin).sub(Ca);let r=e.distanceTo(t)*.5,a=-this.direction.dot(ar),o=Xn.dot(this.direction),l=-Xn.dot(ar),c=Xn.lengthSq(),u=Math.abs(1-a*a),h,f,m,g;if(u>0)if(h=a*l-o,f=a*o-l,g=r*u,h>=0)if(f>=-g)if(f<=g){let x=1/u;h*=x,f*=x,m=h*(h+a*f+2*o)+f*(a*h+f+2*l)+c}else f=r,h=Math.max(0,-(a*f+o)),m=-h*h+f*(f+2*l)+c;else f=-r,h=Math.max(0,-(a*f+o)),m=-h*h+f*(f+2*l)+c;else f<=-g?(h=Math.max(0,-(-a*r+o)),f=h>0?-r:Math.min(Math.max(-r,-l),r),m=-h*h+f*(f+2*l)+c):f<=g?(h=0,f=Math.min(Math.max(-r,-l),r),m=f*(f+2*l)+c):(h=Math.max(0,-(a*r+o)),f=h>0?r:Math.min(Math.max(-r,-l),r),m=-h*h+f*(f+2*l)+c);else f=a>0?-r:r,h=Math.max(0,-(a*f+o)),m=-h*h+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Ca).addScaledVector(ar,f),m}intersectSphere(e,t){wn.subVectors(e.center,this.origin);let n=wn.dot(this.direction),s=wn.dot(wn)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),u>=0?(r=(e.min.y-f.y)*u,a=(e.max.y-f.y)*u):(r=(e.max.y-f.y)*u,a=(e.min.y-f.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),h>=0?(o=(e.min.z-f.z)*h,l=(e.max.z-f.z)*h):(o=(e.max.z-f.z)*h,l=(e.min.z-f.z)*h),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,wn)!==null}intersectTriangle(e,t,n,s,r){La.subVectors(t,e),or.subVectors(n,e),Pa.crossVectors(La,or);let a=this.direction.dot(Pa),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Xn.subVectors(this.origin,e);let l=o*this.direction.dot(or.crossVectors(Xn,or));if(l<0)return null;let c=o*this.direction.dot(La.cross(Xn));if(c<0||l+c>a)return null;let u=-o*Xn.dot(Pa);return u<0?null:this.at(u/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},yt=class i{constructor(e,t,n,s,r,a,o,l,c,u,h,f,m,g,x,p){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,u,h,f,m,g,x,p)}set(e,t,n,s,r,a,o,l,c,u,h,f,m,g,x,p){let d=this.elements;return d[0]=e,d[4]=t,d[8]=n,d[12]=s,d[1]=r,d[5]=a,d[9]=o,d[13]=l,d[2]=c,d[6]=u,d[10]=h,d[14]=f,d[3]=m,d[7]=g,d[11]=x,d[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/Hi.setFromMatrixColumn(e,0).length(),r=1/Hi.setFromMatrixColumn(e,1).length(),a=1/Hi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let f=a*u,m=a*h,g=o*u,x=o*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=m+g*c,t[5]=f-x*c,t[9]=-o*l,t[2]=x-f*c,t[6]=g+m*c,t[10]=a*l}else if(e.order==="YXZ"){let f=l*u,m=l*h,g=c*u,x=c*h;t[0]=f+x*o,t[4]=g*o-m,t[8]=a*c,t[1]=a*h,t[5]=a*u,t[9]=-o,t[2]=m*o-g,t[6]=x+f*o,t[10]=a*l}else if(e.order==="ZXY"){let f=l*u,m=l*h,g=c*u,x=c*h;t[0]=f-x*o,t[4]=-a*h,t[8]=g+m*o,t[1]=m+g*o,t[5]=a*u,t[9]=x-f*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let f=a*u,m=a*h,g=o*u,x=o*h;t[0]=l*u,t[4]=g*c-m,t[8]=f*c+x,t[1]=l*h,t[5]=x*c+f,t[9]=m*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let f=a*l,m=a*c,g=o*l,x=o*c;t[0]=l*u,t[4]=x-f*h,t[8]=g*h+m,t[1]=h,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=m*h+g,t[10]=f-x*h}else if(e.order==="XZY"){let f=a*l,m=a*c,g=o*l,x=o*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=f*h+x,t[5]=a*u,t[9]=m*h-g,t[2]=g*h-m,t[6]=o*u,t[10]=x*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(ud,e,dd)}lookAt(e,t,n){let s=this.elements;return $t.subVectors(e,t),$t.lengthSq()===0&&($t.z=1),$t.normalize(),Yn.crossVectors(n,$t),Yn.lengthSq()===0&&(Math.abs(n.z)===1?$t.x+=1e-4:$t.z+=1e-4,$t.normalize(),Yn.crossVectors(n,$t)),Yn.normalize(),lr.crossVectors($t,Yn),s[0]=Yn.x,s[4]=lr.x,s[8]=$t.x,s[1]=Yn.y,s[5]=lr.y,s[9]=$t.y,s[2]=Yn.z,s[6]=lr.z,s[10]=$t.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],h=n[5],f=n[9],m=n[13],g=n[2],x=n[6],p=n[10],d=n[14],w=n[3],S=n[7],b=n[11],U=n[15],T=s[0],A=s[4],z=s[8],M=s[12],y=s[1],C=s[5],H=s[9],F=s[13],V=s[2],J=s[6],q=s[10],ee=s[14],W=s[3],se=s[7],de=s[11],we=s[15];return r[0]=a*T+o*y+l*V+c*W,r[4]=a*A+o*C+l*J+c*se,r[8]=a*z+o*H+l*q+c*de,r[12]=a*M+o*F+l*ee+c*we,r[1]=u*T+h*y+f*V+m*W,r[5]=u*A+h*C+f*J+m*se,r[9]=u*z+h*H+f*q+m*de,r[13]=u*M+h*F+f*ee+m*we,r[2]=g*T+x*y+p*V+d*W,r[6]=g*A+x*C+p*J+d*se,r[10]=g*z+x*H+p*q+d*de,r[14]=g*M+x*F+p*ee+d*we,r[3]=w*T+S*y+b*V+U*W,r[7]=w*A+S*C+b*J+U*se,r[11]=w*z+S*H+b*q+U*de,r[15]=w*M+S*F+b*ee+U*we,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],h=e[6],f=e[10],m=e[14],g=e[3],x=e[7],p=e[11],d=e[15];return g*(+r*l*h-s*c*h-r*o*f+n*c*f+s*o*m-n*l*m)+x*(+t*l*m-t*c*f+r*a*f-s*a*m+s*c*u-r*l*u)+p*(+t*c*h-t*o*m-r*a*h+n*a*m+r*o*u-n*c*u)+d*(-s*o*u-t*l*h+t*o*f+s*a*h-n*a*f+n*l*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=e[9],f=e[10],m=e[11],g=e[12],x=e[13],p=e[14],d=e[15],w=h*p*c-x*f*c+x*l*m-o*p*m-h*l*d+o*f*d,S=g*f*c-u*p*c-g*l*m+a*p*m+u*l*d-a*f*d,b=u*x*c-g*h*c+g*o*m-a*x*m-u*o*d+a*h*d,U=g*h*l-u*x*l-g*o*f+a*x*f+u*o*p-a*h*p,T=t*w+n*S+s*b+r*U;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/T;return e[0]=w*A,e[1]=(x*f*r-h*p*r-x*s*m+n*p*m+h*s*d-n*f*d)*A,e[2]=(o*p*r-x*l*r+x*s*c-n*p*c-o*s*d+n*l*d)*A,e[3]=(h*l*r-o*f*r-h*s*c+n*f*c+o*s*m-n*l*m)*A,e[4]=S*A,e[5]=(u*p*r-g*f*r+g*s*m-t*p*m-u*s*d+t*f*d)*A,e[6]=(g*l*r-a*p*r-g*s*c+t*p*c+a*s*d-t*l*d)*A,e[7]=(a*f*r-u*l*r+u*s*c-t*f*c-a*s*m+t*l*m)*A,e[8]=b*A,e[9]=(g*h*r-u*x*r-g*n*m+t*x*m+u*n*d-t*h*d)*A,e[10]=(a*x*r-g*o*r+g*n*c-t*x*c-a*n*d+t*o*d)*A,e[11]=(u*o*r-a*h*r-u*n*c+t*h*c+a*n*m-t*o*m)*A,e[12]=U*A,e[13]=(u*x*s-g*h*s+g*n*f-t*x*f-u*n*p+t*h*p)*A,e[14]=(g*o*s-a*x*s-g*n*l+t*x*l+a*n*p-t*o*p)*A,e[15]=(a*h*s-u*o*s+u*n*l-t*h*l-a*n*f+t*o*f)*A,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,u=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+n,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,u=a+a,h=o+o,f=r*c,m=r*u,g=r*h,x=a*u,p=a*h,d=o*h,w=l*c,S=l*u,b=l*h,U=n.x,T=n.y,A=n.z;return s[0]=(1-(x+d))*U,s[1]=(m+b)*U,s[2]=(g-S)*U,s[3]=0,s[4]=(m-b)*T,s[5]=(1-(f+d))*T,s[6]=(p+w)*T,s[7]=0,s[8]=(g+S)*A,s[9]=(p-w)*A,s[10]=(1-(f+x))*A,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=Hi.set(s[0],s[1],s[2]).length(),a=Hi.set(s[4],s[5],s[6]).length(),o=Hi.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],ln.copy(this);let c=1/r,u=1/a,h=1/o;return ln.elements[0]*=c,ln.elements[1]*=c,ln.elements[2]*=c,ln.elements[4]*=u,ln.elements[5]*=u,ln.elements[6]*=u,ln.elements[8]*=h,ln.elements[9]*=h,ln.elements[10]*=h,t.setFromRotationMatrix(ln),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,s,r,a,o=In){let l=this.elements,c=2*r/(t-e),u=2*r/(n-s),h=(t+e)/(t-e),f=(n+s)/(n-s),m,g;if(o===In)m=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===Lr)m=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=In){let l=this.elements,c=1/(t-e),u=1/(n-s),h=1/(a-r),f=(t+e)*c,m=(n+s)*u,g,x;if(o===In)g=(a+r)*h,x=-2*h;else if(o===Lr)g=r*h,x=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-m,l[2]=0,l[6]=0,l[10]=x,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Hi=new R,ln=new yt,ud=new R(0,0,0),dd=new R(1,1,1),Yn=new R,lr=new R,$t=new R,Mc=new yt,Sc=new ni,xn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],h=s[2],f=s[6],m=s[10];switch(t){case"XYZ":this._y=Math.asin(Ht(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,m),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ht(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ht(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,m),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ht(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,m),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Ht(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-Ht(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Mc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Mc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Sc.setFromEuler(this),this.setFromQuaternion(Sc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};xn.DEFAULT_ORDER="XYZ";var Hs=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},fd=0,wc=new R,Vi=new ni,En=new yt,cr=new R,Cs=new R,pd=new R,md=new ni,Ec=new R(1,0,0),Tc=new R(0,1,0),Ac=new R(0,0,1),Rc={type:"added"},gd={type:"removed"},Gi={type:"childadded",child:null},Ia={type:"childremoved",child:null},Gt=class i extends ti{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:fd++}),this.uuid=fs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new R,t=new xn,n=new ni,s=new R(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new yt},normalMatrix:{value:new ke}}),this.matrix=new yt,this.matrixWorld=new yt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Hs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Vi.setFromAxisAngle(e,t),this.quaternion.multiply(Vi),this}rotateOnWorldAxis(e,t){return Vi.setFromAxisAngle(e,t),this.quaternion.premultiply(Vi),this}rotateX(e){return this.rotateOnAxis(Ec,e)}rotateY(e){return this.rotateOnAxis(Tc,e)}rotateZ(e){return this.rotateOnAxis(Ac,e)}translateOnAxis(e,t){return wc.copy(e).applyQuaternion(this.quaternion),this.position.add(wc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Ec,e)}translateY(e){return this.translateOnAxis(Tc,e)}translateZ(e){return this.translateOnAxis(Ac,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(En.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?cr.copy(e):cr.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Cs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?En.lookAt(Cs,cr,this.up):En.lookAt(cr,Cs,this.up),this.quaternion.setFromRotationMatrix(En),s&&(En.extractRotation(s.matrixWorld),Vi.setFromRotationMatrix(En),this.quaternion.premultiply(Vi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Rc),Gi.child=e,this.dispatchEvent(Gi),Gi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(gd),Ia.child=e,this.dispatchEvent(Ia),Ia.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),En.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),En.multiply(e.parent.matrixWorld)),e.applyMatrix4(En),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Rc),Gi.child=e,this.dispatchEvent(Gi),Gi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Cs,e,pd),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Cs,md,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];r(e.shapes,h)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),h=a(e.shapes),f=a(e.skeletons),m=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),m.length>0&&(n.animations=m),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};Gt.DEFAULT_UP=new R(0,1,0);Gt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Gt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var cn=new R,Tn=new R,Da=new R,An=new R,Wi=new R,qi=new R,Cc=new R,za=new R,Ua=new R,Na=new R,ka=new ot,Fa=new ot,Oa=new ot,bi=class i{constructor(e=new R,t=new R,n=new R){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),cn.subVectors(e,t),s.cross(cn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){cn.subVectors(s,t),Tn.subVectors(n,t),Da.subVectors(e,t);let a=cn.dot(cn),o=cn.dot(Tn),l=cn.dot(Da),c=Tn.dot(Tn),u=Tn.dot(Da),h=a*c-o*o;if(h===0)return r.set(0,0,0),null;let f=1/h,m=(c*l-o*u)*f,g=(a*u-o*l)*f;return r.set(1-m-g,g,m)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,An)===null?!1:An.x>=0&&An.y>=0&&An.x+An.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,An)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,An.x),l.addScaledVector(a,An.y),l.addScaledVector(o,An.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return ka.setScalar(0),Fa.setScalar(0),Oa.setScalar(0),ka.fromBufferAttribute(e,t),Fa.fromBufferAttribute(e,n),Oa.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(ka,r.x),a.addScaledVector(Fa,r.y),a.addScaledVector(Oa,r.z),a}static isFrontFacing(e,t,n,s){return cn.subVectors(n,t),Tn.subVectors(e,t),cn.cross(Tn).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return cn.subVectors(this.c,this.b),Tn.subVectors(this.a,this.b),cn.cross(Tn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;Wi.subVectors(s,n),qi.subVectors(r,n),za.subVectors(e,n);let l=Wi.dot(za),c=qi.dot(za);if(l<=0&&c<=0)return t.copy(n);Ua.subVectors(e,s);let u=Wi.dot(Ua),h=qi.dot(Ua);if(u>=0&&h<=u)return t.copy(s);let f=l*h-u*c;if(f<=0&&l>=0&&u<=0)return a=l/(l-u),t.copy(n).addScaledVector(Wi,a);Na.subVectors(e,r);let m=Wi.dot(Na),g=qi.dot(Na);if(g>=0&&m<=g)return t.copy(r);let x=m*c-l*g;if(x<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(n).addScaledVector(qi,o);let p=u*g-m*h;if(p<=0&&h-u>=0&&m-g>=0)return Cc.subVectors(r,s),o=(h-u)/(h-u+(m-g)),t.copy(s).addScaledVector(Cc,o);let d=1/(p+x+f);return a=x*d,o=f*d,t.copy(n).addScaledVector(Wi,a).addScaledVector(qi,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Rh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Zn={h:0,s:0,l:0},hr={h:0,s:0,l:0};function Ba(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Be=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Pt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Qe.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=Qe.workingColorSpace){return this.r=e,this.g=t,this.b=n,Qe.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=Qe.workingColorSpace){if(e=Ml(e,1),t=Ht(t,0,1),n=Ht(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Ba(a,r,e+1/3),this.g=Ba(a,r,e),this.b=Ba(a,r,e-1/3)}return Qe.toWorkingColorSpace(this,s),this}setStyle(e,t=Pt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Pt){let n=Rh[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Dn(e.r),this.g=Dn(e.g),this.b=Dn(e.b),this}copyLinearToSRGB(e){return this.r=es(e.r),this.g=es(e.g),this.b=es(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Pt){return Qe.fromWorkingColorSpace(Nt.copy(this),e),Math.round(Ht(Nt.r*255,0,255))*65536+Math.round(Ht(Nt.g*255,0,255))*256+Math.round(Ht(Nt.b*255,0,255))}getHexString(e=Pt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Qe.workingColorSpace){Qe.fromWorkingColorSpace(Nt.copy(this),t);let n=Nt.r,s=Nt.g,r=Nt.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let h=a-o;switch(c=u<=.5?h/(a+o):h/(2-a-o),a){case n:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-n)/h+2;break;case r:l=(n-s)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=Qe.workingColorSpace){return Qe.fromWorkingColorSpace(Nt.copy(this),t),e.r=Nt.r,e.g=Nt.g,e.b=Nt.b,e}getStyle(e=Pt){Qe.fromWorkingColorSpace(Nt.copy(this),e);let t=Nt.r,n=Nt.g,s=Nt.b;return e!==Pt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Zn),this.setHSL(Zn.h+e,Zn.s+t,Zn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Zn),e.getHSL(hr);let n=Us(Zn.h,hr.h,t),s=Us(Zn.s,hr.s,t),r=Us(Zn.l,hr.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Nt=new Be;Be.NAMES=Rh;var xd=0,Ti=class extends ti{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:xd++}),this.uuid=fs(),this.name="",this.blending=ji,this.side=ei,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ja,this.blendDst=Qa,this.blendEquation=yi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Be(0,0,0),this.blendAlpha=0,this.depthFunc=ns,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=uc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ni,this.stencilZFail=Ni,this.stencilZPass=Ni,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ji&&(n.blending=this.blending),this.side!==ei&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ja&&(n.blendSrc=this.blendSrc),this.blendDst!==Qa&&(n.blendDst=this.blendDst),this.blendEquation!==yi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ns&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==uc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ni&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ni&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ni&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},At=class extends Ti{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new Be(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xn,this.combine=dh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var wt=new R,ur=new We,en=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=dc,this.updateRanges=[],this.gpuType=Pn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ur.fromBufferAttribute(this,t),ur.applyMatrix3(e),this.setXY(t,ur.x,ur.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)wt.fromBufferAttribute(this,t),wt.applyMatrix3(e),this.setXYZ(t,wt.x,wt.y,wt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)wt.fromBufferAttribute(this,t),wt.applyMatrix4(e),this.setXYZ(t,wt.x,wt.y,wt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)wt.fromBufferAttribute(this,t),wt.applyNormalMatrix(e),this.setXYZ(t,wt.x,wt.y,wt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)wt.fromBufferAttribute(this,t),wt.transformDirection(e),this.setXYZ(t,wt.x,wt.y,wt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Ji(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Ot(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Ji(t,this.array)),t}setX(e,t){return this.normalized&&(t=Ot(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Ji(t,this.array)),t}setY(e,t){return this.normalized&&(t=Ot(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Ji(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Ot(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Ji(t,this.array)),t}setW(e,t){return this.normalized&&(t=Ot(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Ot(t,this.array),n=Ot(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=Ot(t,this.array),n=Ot(n,this.array),s=Ot(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=Ot(t,this.array),n=Ot(n,this.array),s=Ot(s,this.array),r=Ot(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==dc&&(e.usage=this.usage),e}};var Ur=class extends en{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Nr=class extends en{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var xt=class extends en{constructor(e,t,n){super(new Float32Array(e),t,n)}},vd=0,Qt=new yt,Ha=new Gt,$i=new R,Xt=new Vt,Ls=new Vt,Lt=new R,tn=class i extends ti{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:vd++}),this.uuid=fs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Ah(e)?Nr:Ur)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ke().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Qt.makeRotationFromQuaternion(e),this.applyMatrix4(Qt),this}rotateX(e){return Qt.makeRotationX(e),this.applyMatrix4(Qt),this}rotateY(e){return Qt.makeRotationY(e),this.applyMatrix4(Qt),this}rotateZ(e){return Qt.makeRotationZ(e),this.applyMatrix4(Qt),this}translate(e,t,n){return Qt.makeTranslation(e,t,n),this.applyMatrix4(Qt),this}scale(e,t,n){return Qt.makeScale(e,t,n),this.applyMatrix4(Qt),this}lookAt(e){return Ha.lookAt(e),Ha.updateMatrix(),this.applyMatrix4(Ha.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter($i).negate(),this.translate($i.x,$i.y,$i.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new xt(n,3))}else{for(let n=0,s=t.count;n<s;n++){let r=e[n];t.setXYZ(n,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Vt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new R(-1/0,-1/0,-1/0),new R(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Xt.setFromBufferAttribute(r),this.morphTargetsRelative?(Lt.addVectors(this.boundingBox.min,Xt.min),this.boundingBox.expandByPoint(Lt),Lt.addVectors(this.boundingBox.max,Xt.max),this.boundingBox.expandByPoint(Lt)):(this.boundingBox.expandByPoint(Xt.min),this.boundingBox.expandByPoint(Xt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Bs);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new R,1/0);return}if(e){let n=this.boundingSphere.center;if(Xt.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Ls.setFromBufferAttribute(o),this.morphTargetsRelative?(Lt.addVectors(Xt.min,Ls.min),Xt.expandByPoint(Lt),Lt.addVectors(Xt.max,Ls.max),Xt.expandByPoint(Lt)):(Xt.expandByPoint(Ls.min),Xt.expandByPoint(Ls.max))}Xt.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Lt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Lt));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)Lt.fromBufferAttribute(o,c),l&&($i.fromBufferAttribute(e,c),Lt.add($i)),s=Math.max(s,n.distanceToSquared(Lt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new en(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let z=0;z<n.count;z++)o[z]=new R,l[z]=new R;let c=new R,u=new R,h=new R,f=new We,m=new We,g=new We,x=new R,p=new R;function d(z,M,y){c.fromBufferAttribute(n,z),u.fromBufferAttribute(n,M),h.fromBufferAttribute(n,y),f.fromBufferAttribute(r,z),m.fromBufferAttribute(r,M),g.fromBufferAttribute(r,y),u.sub(c),h.sub(c),m.sub(f),g.sub(f);let C=1/(m.x*g.y-g.x*m.y);isFinite(C)&&(x.copy(u).multiplyScalar(g.y).addScaledVector(h,-m.y).multiplyScalar(C),p.copy(h).multiplyScalar(m.x).addScaledVector(u,-g.x).multiplyScalar(C),o[z].add(x),o[M].add(x),o[y].add(x),l[z].add(p),l[M].add(p),l[y].add(p))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let z=0,M=w.length;z<M;++z){let y=w[z],C=y.start,H=y.count;for(let F=C,V=C+H;F<V;F+=3)d(e.getX(F+0),e.getX(F+1),e.getX(F+2))}let S=new R,b=new R,U=new R,T=new R;function A(z){U.fromBufferAttribute(s,z),T.copy(U);let M=o[z];S.copy(M),S.sub(U.multiplyScalar(U.dot(M))).normalize(),b.crossVectors(T,M);let C=b.dot(l[z])<0?-1:1;a.setXYZW(z,S.x,S.y,S.z,C)}for(let z=0,M=w.length;z<M;++z){let y=w[z],C=y.start,H=y.count;for(let F=C,V=C+H;F<V;F+=3)A(e.getX(F+0)),A(e.getX(F+1)),A(e.getX(F+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new en(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,m=n.count;f<m;f++)n.setXYZ(f,0,0,0);let s=new R,r=new R,a=new R,o=new R,l=new R,c=new R,u=new R,h=new R;if(e)for(let f=0,m=e.count;f<m;f+=3){let g=e.getX(f+0),x=e.getX(f+1),p=e.getX(f+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,x),a.fromBufferAttribute(t,p),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,p),o.add(u),l.add(u),c.add(u),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let f=0,m=t.count;f<m;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),u.subVectors(a,r),h.subVectors(s,r),u.cross(h),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Lt.fromBufferAttribute(e,t),Lt.normalize(),e.setXYZ(t,Lt.x,Lt.y,Lt.z)}toNonIndexed(){function e(o,l){let c=o.array,u=o.itemSize,h=o.normalized,f=new c.constructor(l.length*u),m=0,g=0;for(let x=0,p=l.length;x<p;x++){o.isInterleavedBufferAttribute?m=l[x]*o.data.stride+o.offset:m=l[x]*u;for(let d=0;d<u;d++)f[g++]=c[m++]}return new en(f,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let u=0,h=c.length;u<h;u++){let f=c[u],m=e(f,n);l.push(m)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,f=c.length;h<f;h++){let m=c[h];u.push(m.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],h=r[c];for(let f=0,m=h.length;f<m;f++)u.push(h[f].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,u=a.length;c<u;c++){let h=a[c];this.addGroup(h.start,h.count,h.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Lc=new yt,mi=new zr,dr=new Bs,Pc=new R,fr=new R,pr=new R,mr=new R,Va=new R,gr=new R,Ic=new R,xr=new R,he=class extends Gt{constructor(e=new tn,t=new At){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){gr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=o[l],h=r[l];u!==0&&(Va.fromBufferAttribute(h,e),a?gr.addScaledVector(Va,u):gr.addScaledVector(Va.sub(t),u))}t.add(gr)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),dr.copy(n.boundingSphere),dr.applyMatrix4(r),mi.copy(e.ray).recast(e.near),!(dr.containsPoint(mi.origin)===!1&&(mi.intersectSphere(dr,Pc)===null||mi.origin.distanceToSquared(Pc)>(e.far-e.near)**2))&&(Lc.copy(r).invert(),mi.copy(e.ray).applyMatrix4(Lc),!(n.boundingBox!==null&&mi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,mi)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,f=r.groups,m=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,x=f.length;g<x;g++){let p=f[g],d=a[p.materialIndex],w=Math.max(p.start,m.start),S=Math.min(o.count,Math.min(p.start+p.count,m.start+m.count));for(let b=w,U=S;b<U;b+=3){let T=o.getX(b),A=o.getX(b+1),z=o.getX(b+2);s=vr(this,d,e,n,c,u,h,T,A,z),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let g=Math.max(0,m.start),x=Math.min(o.count,m.start+m.count);for(let p=g,d=x;p<d;p+=3){let w=o.getX(p),S=o.getX(p+1),b=o.getX(p+2);s=vr(this,a,e,n,c,u,h,w,S,b),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,x=f.length;g<x;g++){let p=f[g],d=a[p.materialIndex],w=Math.max(p.start,m.start),S=Math.min(l.count,Math.min(p.start+p.count,m.start+m.count));for(let b=w,U=S;b<U;b+=3){let T=b,A=b+1,z=b+2;s=vr(this,d,e,n,c,u,h,T,A,z),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let g=Math.max(0,m.start),x=Math.min(l.count,m.start+m.count);for(let p=g,d=x;p<d;p+=3){let w=p,S=p+1,b=p+2;s=vr(this,a,e,n,c,u,h,w,S,b),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}};function _d(i,e,t,n,s,r,a,o){let l;if(e.side===kt?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===ei,o),l===null)return null;xr.copy(o),xr.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(xr);return c<t.near||c>t.far?null:{distance:c,point:xr.clone(),object:i}}function vr(i,e,t,n,s,r,a,o,l,c){i.getVertexPosition(o,fr),i.getVertexPosition(l,pr),i.getVertexPosition(c,mr);let u=_d(i,e,t,n,fr,pr,mr,Ic);if(u){let h=new R;bi.getBarycoord(Ic,fr,pr,mr,h),s&&(u.uv=bi.getInterpolatedAttribute(s,o,l,c,h,new We)),r&&(u.uv1=bi.getInterpolatedAttribute(r,o,l,c,h,new We)),a&&(u.normal=bi.getInterpolatedAttribute(a,o,l,c,h,new R),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new R,materialIndex:0};bi.getNormal(fr,pr,mr,f.normal),u.face=f,u.barycoord=h}return u}var tt=class i extends tn{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],u=[],h=[],f=0,m=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,s,a,2),g("x","z","y",1,-1,e,n,-t,s,a,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new xt(c,3)),this.setAttribute("normal",new xt(u,3)),this.setAttribute("uv",new xt(h,2));function g(x,p,d,w,S,b,U,T,A,z,M){let y=b/A,C=U/z,H=b/2,F=U/2,V=T/2,J=A+1,q=z+1,ee=0,W=0,se=new R;for(let de=0;de<q;de++){let we=de*C-F;for(let Ve=0;Ve<J;Ve++){let lt=Ve*y-H;se[x]=lt*w,se[p]=we*S,se[d]=V,c.push(se.x,se.y,se.z),se[x]=0,se[p]=0,se[d]=T>0?1:-1,u.push(se.x,se.y,se.z),h.push(Ve/A),h.push(1-de/z),ee+=1}}for(let de=0;de<z;de++)for(let we=0;we<A;we++){let Ve=f+we+J*de,lt=f+we+J*(de+1),X=f+(we+1)+J*(de+1),te=f+(we+1)+J*de;l.push(Ve,lt,te),l.push(lt,X,te),W+=6}o.addGroup(m,W,M),m+=W,f+=ee}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function os(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function Bt(i){let e={};for(let t=0;t<i.length;t++){let n=os(i[t]);for(let s in n)e[s]=n[s]}return e}function yd(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Ch(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Qe.workingColorSpace}var bd={clone:os,merge:Bt},Md=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Sd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,vn=class extends Ti{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Md,this.fragmentShader=Sd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=os(e.uniforms),this.uniformsGroups=yd(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},kr=class extends Gt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new yt,this.projectionMatrix=new yt,this.projectionMatrixInverse=new yt,this.coordinateSystem=In}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Jn=new R,Dc=new We,zc=new We,It=class extends kr{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Os*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(zs*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Os*2*Math.atan(Math.tan(zs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Jn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Jn.x,Jn.y).multiplyScalar(-e/Jn.z),Jn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Jn.x,Jn.y).multiplyScalar(-e/Jn.z)}getViewSize(e,t){return this.getViewBounds(e,Dc,zc),t.subVectors(zc,Dc)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(zs*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Xi=-90,Yi=1,Ho=class extends Gt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new It(Xi,Yi,e,t);s.layers=this.layers,this.add(s);let r=new It(Xi,Yi,e,t);r.layers=this.layers,this.add(r);let a=new It(Xi,Yi,e,t);a.layers=this.layers,this.add(a);let o=new It(Xi,Yi,e,t);o.layers=this.layers,this.add(o);let l=new It(Xi,Yi,e,t);l.layers=this.layers,this.add(l);let c=new It(Xi,Yi,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===In)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Lr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,u]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,a),e.setRenderTarget(n,2,s),e.render(t,o),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,c),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,s),e.render(t,u),e.setRenderTarget(h,f,m),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Fr=class extends Yt{constructor(e,t,n,s,r,a,o,l,c,u){e=e!==void 0?e:[],t=t!==void 0?t:is,super(e,t,n,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Vo=class extends Un{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Fr(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:gn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new tt(5,5,5),r=new vn({name:"CubemapFromEquirect",uniforms:os(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:kt,blending:jn});r.uniforms.tEquirect.value=t;let a=new he(s,r),o=t.minFilter;return t.minFilter===wi&&(t.minFilter=gn),new Ho(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,s){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},Ga=new R,wd=new R,Ed=new ke,Cn=class{constructor(e=new R(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Ga.subVectors(n,t).cross(wd.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Ga),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Ed.getNormalMatrix(e),s=this.coplanarPoint(Ga).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},gi=new Bs,_r=new R,Vs=class{constructor(e=new Cn,t=new Cn,n=new Cn,s=new Cn,r=new Cn,a=new Cn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=In){let n=this.planes,s=e.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],u=s[5],h=s[6],f=s[7],m=s[8],g=s[9],x=s[10],p=s[11],d=s[12],w=s[13],S=s[14],b=s[15];if(n[0].setComponents(l-r,f-c,p-m,b-d).normalize(),n[1].setComponents(l+r,f+c,p+m,b+d).normalize(),n[2].setComponents(l+a,f+u,p+g,b+w).normalize(),n[3].setComponents(l-a,f-u,p-g,b-w).normalize(),n[4].setComponents(l-o,f-h,p-x,b-S).normalize(),t===In)n[5].setComponents(l+o,f+h,p+x,b+S).normalize();else if(t===Lr)n[5].setComponents(o,h,x,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),gi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),gi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(gi)}intersectsSprite(e){return gi.center.set(0,0,0),gi.radius=.7071067811865476,gi.applyMatrix4(e.matrixWorld),this.intersectsSphere(gi)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(_r.x=s.normal.x>0?e.max.x:e.min.x,_r.y=s.normal.y>0?e.max.y:e.min.y,_r.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(_r)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Lh(){let i=null,e=!1,t=null,n=null;function s(r,a){t(r,a),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Td(i){let e=new WeakMap;function t(o,l){let c=o.array,u=o.usage,h=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,u),o.onUploadCallback();let m;if(c instanceof Float32Array)m=i.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?m=i.HALF_FLOAT:m=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)m=i.SHORT;else if(c instanceof Uint32Array)m=i.UNSIGNED_INT;else if(c instanceof Int32Array)m=i.INT;else if(c instanceof Int8Array)m=i.BYTE;else if(c instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:m,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:h}}function n(o,l,c){let u=l.array,h=l.updateRanges;if(i.bindBuffer(c,o),h.length===0)i.bufferSubData(c,0,u);else{h.sort((m,g)=>m.start-g.start);let f=0;for(let m=1;m<h.length;m++){let g=h[f],x=h[m];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++f,h[f]=x)}h.length=f+1;for(let m=0,g=h.length;m<g;m++){let x=h[m];i.bufferSubData(c,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var Et=class i extends tn{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,u=l+1,h=e/o,f=t/l,m=[],g=[],x=[],p=[];for(let d=0;d<u;d++){let w=d*f-a;for(let S=0;S<c;S++){let b=S*h-r;g.push(b,-w,0),x.push(0,0,1),p.push(S/o),p.push(1-d/l)}}for(let d=0;d<l;d++)for(let w=0;w<o;w++){let S=w+c*d,b=w+c*(d+1),U=w+1+c*(d+1),T=w+1+c*d;m.push(S,b,T),m.push(b,U,T)}this.setIndex(m),this.setAttribute("position",new xt(g,3)),this.setAttribute("normal",new xt(x,3)),this.setAttribute("uv",new xt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Ad=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Rd=`#ifdef USE_ALPHAHASH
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
#endif`,Cd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ld=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Pd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Id=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Dd=`#ifdef USE_AOMAP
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
#endif`,zd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ud=`#ifdef USE_BATCHING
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
#endif`,Nd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,kd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Fd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Od=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Bd=`#ifdef USE_IRIDESCENCE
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
#endif`,Hd=`#ifdef USE_BUMPMAP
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
#endif`,Vd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Gd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Wd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,qd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,$d=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Xd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Yd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Zd=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Jd=`#define PI 3.141592653589793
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
} // validated`,Kd=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,jd=`vec3 transformedNormal = objectNormal;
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
#endif`,Qd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ef=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,tf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,nf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,sf="gl_FragColor = linearToOutputTexel( gl_FragColor );",rf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,af=`#ifdef USE_ENVMAP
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
#endif`,of=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,lf=`#ifdef USE_ENVMAP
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
#endif`,cf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,hf=`#ifdef USE_ENVMAP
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
#endif`,uf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,df=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ff=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,pf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,mf=`#ifdef USE_GRADIENTMAP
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
}`,gf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,xf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,vf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,_f=`uniform bool receiveShadow;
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
#endif`,yf=`#ifdef USE_ENVMAP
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
#endif`,bf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Mf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Sf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,wf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ef=`PhysicalMaterial material;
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
#endif`,Tf=`struct PhysicalMaterial {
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
}`,Af=`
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
#endif`,Rf=`#if defined( RE_IndirectDiffuse )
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
#endif`,Cf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Lf=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Pf=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,If=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Df=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,zf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Uf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Nf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,kf=`#if defined( USE_POINTS_UV )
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
#endif`,Ff=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Of=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Bf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Hf=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Vf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Gf=`#ifdef USE_MORPHTARGETS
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
#endif`,Wf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,qf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,$f=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Xf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Yf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Zf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Jf=`#ifdef USE_NORMALMAP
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
#endif`,Kf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,jf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Qf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ep=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,tp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,np=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,ip=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,sp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,rp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ap=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,op=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,lp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,cp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,hp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,up=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,dp=`float getShadowMask() {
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
}`,fp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,pp=`#ifdef USE_SKINNING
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
#endif`,mp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,gp=`#ifdef USE_SKINNING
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
#endif`,xp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,vp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,_p=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,yp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,bp=`#ifdef USE_TRANSMISSION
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
#endif`,Mp=`#ifdef USE_TRANSMISSION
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
#endif`,Sp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,wp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ep=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Tp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Ap=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Rp=`uniform sampler2D t2D;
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
}`,Cp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Lp=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Pp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ip=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Dp=`#include <common>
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
}`,zp=`#if DEPTH_PACKING == 3200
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
}`,Up=`#define DISTANCE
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
}`,Np=`#define DISTANCE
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
}`,kp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Fp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Op=`uniform float scale;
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
}`,Bp=`uniform vec3 diffuse;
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
}`,Hp=`#include <common>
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
}`,Vp=`uniform vec3 diffuse;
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
}`,Gp=`#define LAMBERT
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
}`,Wp=`#define LAMBERT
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
}`,qp=`#define MATCAP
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
}`,$p=`#define MATCAP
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
}`,Xp=`#define NORMAL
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
}`,Yp=`#define NORMAL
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
}`,Zp=`#define PHONG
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
}`,Jp=`#define PHONG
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
}`,Kp=`#define STANDARD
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
}`,jp=`#define STANDARD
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
}`,Qp=`#define TOON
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
}`,em=`#define TOON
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
}`,tm=`uniform float size;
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
}`,nm=`uniform vec3 diffuse;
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
}`,im=`#include <common>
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
}`,sm=`uniform vec3 color;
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
}`,rm=`uniform float rotation;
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
}`,am=`uniform vec3 diffuse;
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
}`,Oe={alphahash_fragment:Ad,alphahash_pars_fragment:Rd,alphamap_fragment:Cd,alphamap_pars_fragment:Ld,alphatest_fragment:Pd,alphatest_pars_fragment:Id,aomap_fragment:Dd,aomap_pars_fragment:zd,batching_pars_vertex:Ud,batching_vertex:Nd,begin_vertex:kd,beginnormal_vertex:Fd,bsdfs:Od,iridescence_fragment:Bd,bumpmap_pars_fragment:Hd,clipping_planes_fragment:Vd,clipping_planes_pars_fragment:Gd,clipping_planes_pars_vertex:Wd,clipping_planes_vertex:qd,color_fragment:$d,color_pars_fragment:Xd,color_pars_vertex:Yd,color_vertex:Zd,common:Jd,cube_uv_reflection_fragment:Kd,defaultnormal_vertex:jd,displacementmap_pars_vertex:Qd,displacementmap_vertex:ef,emissivemap_fragment:tf,emissivemap_pars_fragment:nf,colorspace_fragment:sf,colorspace_pars_fragment:rf,envmap_fragment:af,envmap_common_pars_fragment:of,envmap_pars_fragment:lf,envmap_pars_vertex:cf,envmap_physical_pars_fragment:yf,envmap_vertex:hf,fog_vertex:uf,fog_pars_vertex:df,fog_fragment:ff,fog_pars_fragment:pf,gradientmap_pars_fragment:mf,lightmap_pars_fragment:gf,lights_lambert_fragment:xf,lights_lambert_pars_fragment:vf,lights_pars_begin:_f,lights_toon_fragment:bf,lights_toon_pars_fragment:Mf,lights_phong_fragment:Sf,lights_phong_pars_fragment:wf,lights_physical_fragment:Ef,lights_physical_pars_fragment:Tf,lights_fragment_begin:Af,lights_fragment_maps:Rf,lights_fragment_end:Cf,logdepthbuf_fragment:Lf,logdepthbuf_pars_fragment:Pf,logdepthbuf_pars_vertex:If,logdepthbuf_vertex:Df,map_fragment:zf,map_pars_fragment:Uf,map_particle_fragment:Nf,map_particle_pars_fragment:kf,metalnessmap_fragment:Ff,metalnessmap_pars_fragment:Of,morphinstance_vertex:Bf,morphcolor_vertex:Hf,morphnormal_vertex:Vf,morphtarget_pars_vertex:Gf,morphtarget_vertex:Wf,normal_fragment_begin:qf,normal_fragment_maps:$f,normal_pars_fragment:Xf,normal_pars_vertex:Yf,normal_vertex:Zf,normalmap_pars_fragment:Jf,clearcoat_normal_fragment_begin:Kf,clearcoat_normal_fragment_maps:jf,clearcoat_pars_fragment:Qf,iridescence_pars_fragment:ep,opaque_fragment:tp,packing:np,premultiplied_alpha_fragment:ip,project_vertex:sp,dithering_fragment:rp,dithering_pars_fragment:ap,roughnessmap_fragment:op,roughnessmap_pars_fragment:lp,shadowmap_pars_fragment:cp,shadowmap_pars_vertex:hp,shadowmap_vertex:up,shadowmask_pars_fragment:dp,skinbase_vertex:fp,skinning_pars_vertex:pp,skinning_vertex:mp,skinnormal_vertex:gp,specularmap_fragment:xp,specularmap_pars_fragment:vp,tonemapping_fragment:_p,tonemapping_pars_fragment:yp,transmission_fragment:bp,transmission_pars_fragment:Mp,uv_pars_fragment:Sp,uv_pars_vertex:wp,uv_vertex:Ep,worldpos_vertex:Tp,background_vert:Ap,background_frag:Rp,backgroundCube_vert:Cp,backgroundCube_frag:Lp,cube_vert:Pp,cube_frag:Ip,depth_vert:Dp,depth_frag:zp,distanceRGBA_vert:Up,distanceRGBA_frag:Np,equirect_vert:kp,equirect_frag:Fp,linedashed_vert:Op,linedashed_frag:Bp,meshbasic_vert:Hp,meshbasic_frag:Vp,meshlambert_vert:Gp,meshlambert_frag:Wp,meshmatcap_vert:qp,meshmatcap_frag:$p,meshnormal_vert:Xp,meshnormal_frag:Yp,meshphong_vert:Zp,meshphong_frag:Jp,meshphysical_vert:Kp,meshphysical_frag:jp,meshtoon_vert:Qp,meshtoon_frag:em,points_vert:tm,points_frag:nm,shadow_vert:im,shadow_frag:sm,sprite_vert:rm,sprite_frag:am},ne={common:{diffuse:{value:new Be(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ke},alphaMap:{value:null},alphaMapTransform:{value:new ke},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ke}},envmap:{envMap:{value:null},envMapRotation:{value:new ke},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ke}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ke}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ke},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ke},normalScale:{value:new We(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ke},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ke}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ke}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ke}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Be(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Be(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ke},alphaTest:{value:0},uvTransform:{value:new ke}},sprite:{diffuse:{value:new Be(16777215)},opacity:{value:1},center:{value:new We(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ke},alphaMap:{value:null},alphaMapTransform:{value:new ke},alphaTest:{value:0}}},mn={basic:{uniforms:Bt([ne.common,ne.specularmap,ne.envmap,ne.aomap,ne.lightmap,ne.fog]),vertexShader:Oe.meshbasic_vert,fragmentShader:Oe.meshbasic_frag},lambert:{uniforms:Bt([ne.common,ne.specularmap,ne.envmap,ne.aomap,ne.lightmap,ne.emissivemap,ne.bumpmap,ne.normalmap,ne.displacementmap,ne.fog,ne.lights,{emissive:{value:new Be(0)}}]),vertexShader:Oe.meshlambert_vert,fragmentShader:Oe.meshlambert_frag},phong:{uniforms:Bt([ne.common,ne.specularmap,ne.envmap,ne.aomap,ne.lightmap,ne.emissivemap,ne.bumpmap,ne.normalmap,ne.displacementmap,ne.fog,ne.lights,{emissive:{value:new Be(0)},specular:{value:new Be(1118481)},shininess:{value:30}}]),vertexShader:Oe.meshphong_vert,fragmentShader:Oe.meshphong_frag},standard:{uniforms:Bt([ne.common,ne.envmap,ne.aomap,ne.lightmap,ne.emissivemap,ne.bumpmap,ne.normalmap,ne.displacementmap,ne.roughnessmap,ne.metalnessmap,ne.fog,ne.lights,{emissive:{value:new Be(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Oe.meshphysical_vert,fragmentShader:Oe.meshphysical_frag},toon:{uniforms:Bt([ne.common,ne.aomap,ne.lightmap,ne.emissivemap,ne.bumpmap,ne.normalmap,ne.displacementmap,ne.gradientmap,ne.fog,ne.lights,{emissive:{value:new Be(0)}}]),vertexShader:Oe.meshtoon_vert,fragmentShader:Oe.meshtoon_frag},matcap:{uniforms:Bt([ne.common,ne.bumpmap,ne.normalmap,ne.displacementmap,ne.fog,{matcap:{value:null}}]),vertexShader:Oe.meshmatcap_vert,fragmentShader:Oe.meshmatcap_frag},points:{uniforms:Bt([ne.points,ne.fog]),vertexShader:Oe.points_vert,fragmentShader:Oe.points_frag},dashed:{uniforms:Bt([ne.common,ne.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Oe.linedashed_vert,fragmentShader:Oe.linedashed_frag},depth:{uniforms:Bt([ne.common,ne.displacementmap]),vertexShader:Oe.depth_vert,fragmentShader:Oe.depth_frag},normal:{uniforms:Bt([ne.common,ne.bumpmap,ne.normalmap,ne.displacementmap,{opacity:{value:1}}]),vertexShader:Oe.meshnormal_vert,fragmentShader:Oe.meshnormal_frag},sprite:{uniforms:Bt([ne.sprite,ne.fog]),vertexShader:Oe.sprite_vert,fragmentShader:Oe.sprite_frag},background:{uniforms:{uvTransform:{value:new ke},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Oe.background_vert,fragmentShader:Oe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ke}},vertexShader:Oe.backgroundCube_vert,fragmentShader:Oe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Oe.cube_vert,fragmentShader:Oe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Oe.equirect_vert,fragmentShader:Oe.equirect_frag},distanceRGBA:{uniforms:Bt([ne.common,ne.displacementmap,{referencePosition:{value:new R},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Oe.distanceRGBA_vert,fragmentShader:Oe.distanceRGBA_frag},shadow:{uniforms:Bt([ne.lights,ne.fog,{color:{value:new Be(0)},opacity:{value:1}}]),vertexShader:Oe.shadow_vert,fragmentShader:Oe.shadow_frag}};mn.physical={uniforms:Bt([mn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ke},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ke},clearcoatNormalScale:{value:new We(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ke},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ke},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ke},sheen:{value:0},sheenColor:{value:new Be(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ke},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ke},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ke},transmissionSamplerSize:{value:new We},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ke},attenuationDistance:{value:0},attenuationColor:{value:new Be(0)},specularColor:{value:new Be(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ke},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ke},anisotropyVector:{value:new We},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ke}}]),vertexShader:Oe.meshphysical_vert,fragmentShader:Oe.meshphysical_frag};var yr={r:0,b:0,g:0},xi=new xn,om=new yt;function lm(i,e,t,n,s,r,a){let o=new Be(0),l=r===!0?0:1,c,u,h=null,f=0,m=null;function g(w){let S=w.isScene===!0?w.background:null;return S&&S.isTexture&&(S=(w.backgroundBlurriness>0?t:e).get(S)),S}function x(w){let S=!1,b=g(w);b===null?d(o,l):b&&b.isColor&&(d(b,1),S=!0);let U=i.xr.getEnvironmentBlendMode();U==="additive"?n.buffers.color.setClear(0,0,0,1,a):U==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||S)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function p(w,S){let b=g(S);b&&(b.isCubeTexture||b.mapping===jr)?(u===void 0&&(u=new he(new tt(1,1,1),new vn({name:"BackgroundCubeMaterial",uniforms:os(mn.backgroundCube.uniforms),vertexShader:mn.backgroundCube.vertexShader,fragmentShader:mn.backgroundCube.fragmentShader,side:kt,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(U,T,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),xi.copy(S.backgroundRotation),xi.x*=-1,xi.y*=-1,xi.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(xi.y*=-1,xi.z*=-1),u.material.uniforms.envMap.value=b,u.material.uniforms.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(om.makeRotationFromEuler(xi)),u.material.toneMapped=Qe.getTransfer(b.colorSpace)!==at,(h!==b||f!==b.version||m!==i.toneMapping)&&(u.material.needsUpdate=!0,h=b,f=b.version,m=i.toneMapping),u.layers.enableAll(),w.unshift(u,u.geometry,u.material,0,0,null)):b&&b.isTexture&&(c===void 0&&(c=new he(new Et(2,2),new vn({name:"BackgroundMaterial",uniforms:os(mn.background.uniforms),vertexShader:mn.background.vertexShader,fragmentShader:mn.background.fragmentShader,side:ei,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=b,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.toneMapped=Qe.getTransfer(b.colorSpace)!==at,b.matrixAutoUpdate===!0&&b.updateMatrix(),c.material.uniforms.uvTransform.value.copy(b.matrix),(h!==b||f!==b.version||m!==i.toneMapping)&&(c.material.needsUpdate=!0,h=b,f=b.version,m=i.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null))}function d(w,S){w.getRGB(yr,Ch(i)),n.buffers.color.setClear(yr.r,yr.g,yr.b,S,a)}return{getClearColor:function(){return o},setClearColor:function(w,S=1){o.set(w),l=S,d(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(w){l=w,d(o,l)},render:x,addToRenderList:p}}function cm(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,a=!1;function o(y,C,H,F,V){let J=!1,q=h(F,H,C);r!==q&&(r=q,c(r.object)),J=m(y,F,H,V),J&&g(y,F,H,V),V!==null&&e.update(V,i.ELEMENT_ARRAY_BUFFER),(J||a)&&(a=!1,b(y,C,H,F),V!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(V).buffer))}function l(){return i.createVertexArray()}function c(y){return i.bindVertexArray(y)}function u(y){return i.deleteVertexArray(y)}function h(y,C,H){let F=H.wireframe===!0,V=n[y.id];V===void 0&&(V={},n[y.id]=V);let J=V[C.id];J===void 0&&(J={},V[C.id]=J);let q=J[F];return q===void 0&&(q=f(l()),J[F]=q),q}function f(y){let C=[],H=[],F=[];for(let V=0;V<t;V++)C[V]=0,H[V]=0,F[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:H,attributeDivisors:F,object:y,attributes:{},index:null}}function m(y,C,H,F){let V=r.attributes,J=C.attributes,q=0,ee=H.getAttributes();for(let W in ee)if(ee[W].location>=0){let de=V[W],we=J[W];if(we===void 0&&(W==="instanceMatrix"&&y.instanceMatrix&&(we=y.instanceMatrix),W==="instanceColor"&&y.instanceColor&&(we=y.instanceColor)),de===void 0||de.attribute!==we||we&&de.data!==we.data)return!0;q++}return r.attributesNum!==q||r.index!==F}function g(y,C,H,F){let V={},J=C.attributes,q=0,ee=H.getAttributes();for(let W in ee)if(ee[W].location>=0){let de=J[W];de===void 0&&(W==="instanceMatrix"&&y.instanceMatrix&&(de=y.instanceMatrix),W==="instanceColor"&&y.instanceColor&&(de=y.instanceColor));let we={};we.attribute=de,de&&de.data&&(we.data=de.data),V[W]=we,q++}r.attributes=V,r.attributesNum=q,r.index=F}function x(){let y=r.newAttributes;for(let C=0,H=y.length;C<H;C++)y[C]=0}function p(y){d(y,0)}function d(y,C){let H=r.newAttributes,F=r.enabledAttributes,V=r.attributeDivisors;H[y]=1,F[y]===0&&(i.enableVertexAttribArray(y),F[y]=1),V[y]!==C&&(i.vertexAttribDivisor(y,C),V[y]=C)}function w(){let y=r.newAttributes,C=r.enabledAttributes;for(let H=0,F=C.length;H<F;H++)C[H]!==y[H]&&(i.disableVertexAttribArray(H),C[H]=0)}function S(y,C,H,F,V,J,q){q===!0?i.vertexAttribIPointer(y,C,H,V,J):i.vertexAttribPointer(y,C,H,F,V,J)}function b(y,C,H,F){x();let V=F.attributes,J=H.getAttributes(),q=C.defaultAttributeValues;for(let ee in J){let W=J[ee];if(W.location>=0){let se=V[ee];if(se===void 0&&(ee==="instanceMatrix"&&y.instanceMatrix&&(se=y.instanceMatrix),ee==="instanceColor"&&y.instanceColor&&(se=y.instanceColor)),se!==void 0){let de=se.normalized,we=se.itemSize,Ve=e.get(se);if(Ve===void 0)continue;let lt=Ve.buffer,X=Ve.type,te=Ve.bytesPerElement,ye=X===i.INT||X===i.UNSIGNED_INT||se.gpuType===gl;if(se.isInterleavedBufferAttribute){let re=se.data,Ce=re.stride,ze=se.offset;if(re.isInstancedInterleavedBuffer){for(let Ge=0;Ge<W.locationSize;Ge++)d(W.location+Ge,re.meshPerAttribute);y.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=re.meshPerAttribute*re.count)}else for(let Ge=0;Ge<W.locationSize;Ge++)p(W.location+Ge);i.bindBuffer(i.ARRAY_BUFFER,lt);for(let Ge=0;Ge<W.locationSize;Ge++)S(W.location+Ge,we/W.locationSize,X,de,Ce*te,(ze+we/W.locationSize*Ge)*te,ye)}else{if(se.isInstancedBufferAttribute){for(let re=0;re<W.locationSize;re++)d(W.location+re,se.meshPerAttribute);y.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=se.meshPerAttribute*se.count)}else for(let re=0;re<W.locationSize;re++)p(W.location+re);i.bindBuffer(i.ARRAY_BUFFER,lt);for(let re=0;re<W.locationSize;re++)S(W.location+re,we/W.locationSize,X,de,we*te,we/W.locationSize*re*te,ye)}}else if(q!==void 0){let de=q[ee];if(de!==void 0)switch(de.length){case 2:i.vertexAttrib2fv(W.location,de);break;case 3:i.vertexAttrib3fv(W.location,de);break;case 4:i.vertexAttrib4fv(W.location,de);break;default:i.vertexAttrib1fv(W.location,de)}}}}w()}function U(){z();for(let y in n){let C=n[y];for(let H in C){let F=C[H];for(let V in F)u(F[V].object),delete F[V];delete C[H]}delete n[y]}}function T(y){if(n[y.id]===void 0)return;let C=n[y.id];for(let H in C){let F=C[H];for(let V in F)u(F[V].object),delete F[V];delete C[H]}delete n[y.id]}function A(y){for(let C in n){let H=n[C];if(H[y.id]===void 0)continue;let F=H[y.id];for(let V in F)u(F[V].object),delete F[V];delete H[y.id]}}function z(){M(),a=!0,r!==s&&(r=s,c(r.object))}function M(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:z,resetDefaultState:M,dispose:U,releaseStatesOfGeometry:T,releaseStatesOfProgram:A,initAttributes:x,enableAttribute:p,disableUnusedAttributes:w}}function hm(i,e,t){let n;function s(c){n=c}function r(c,u){i.drawArrays(n,c,u),t.update(u,n,1)}function a(c,u,h){h!==0&&(i.drawArraysInstanced(n,c,u,h),t.update(u,n,h))}function o(c,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,h);let m=0;for(let g=0;g<h;g++)m+=u[g];t.update(m,n,1)}function l(c,u,h,f){if(h===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let g=0;g<c.length;g++)a(c[g],u[g],f[g]);else{m.multiDrawArraysInstancedWEBGL(n,c,0,u,0,f,0,h);let g=0;for(let x=0;x<h;x++)g+=u[x]*f[x];t.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function um(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let A=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(A){return!(A!==hn&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(A){let z=A===$s&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==zn&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==Pn&&!z)}function l(A){if(A==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=t.logarithmicDepthBuffer===!0,f=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),d=i.getParameter(i.MAX_VERTEX_ATTRIBS),w=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),b=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),U=g>0,T=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reverseDepthBuffer:f,maxTextures:m,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:p,maxAttributes:d,maxVertexUniforms:w,maxVaryings:S,maxFragmentUniforms:b,vertexTextures:U,maxSamples:T}}function dm(i){let e=this,t=null,n=0,s=!1,r=!1,a=new Cn,o=new ke,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let m=h.length!==0||f||n!==0||s;return s=f,n=h.length,m},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){t=u(h,f,0)},this.setState=function(h,f,m){let g=h.clippingPlanes,x=h.clipIntersection,p=h.clipShadows,d=i.get(h);if(!s||g===null||g.length===0||r&&!p)r?u(null):c();else{let w=r?0:n,S=w*4,b=d.clippingState||null;l.value=b,b=u(g,f,S,m);for(let U=0;U!==S;++U)b[U]=t[U];d.clippingState=b,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=w}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,f,m,g){let x=h!==null?h.length:0,p=null;if(x!==0){if(p=l.value,g!==!0||p===null){let d=m+x*4,w=f.matrixWorldInverse;o.getNormalMatrix(w),(p===null||p.length<d)&&(p=new Float32Array(d));for(let S=0,b=m;S!==x;++S,b+=4)a.copy(h[S]).applyMatrix4(w,o),a.normal.toArray(p,b),p[b+3]=a.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,p}}function fm(i){let e=new WeakMap;function t(a,o){return o===oo?a.mapping=is:o===lo&&(a.mapping=ss),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===oo||o===lo)if(e.has(a)){let l=e.get(a).texture;return t(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new Vo(l.height);return c.fromEquirectangularTexture(i,a),e.set(a,c),a.addEventListener("dispose",s),t(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var Or=class extends kr{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Ki=4,Uc=[.125,.215,.35,.446,.526,.582],Mi=20,Wa=new Or,Nc=new Be,qa=null,$a=0,Xa=0,Ya=!1,_i=(1+Math.sqrt(5))/2,Zi=1/_i,kc=[new R(-_i,Zi,0),new R(_i,Zi,0),new R(-Zi,0,_i),new R(Zi,0,_i),new R(0,_i,-Zi),new R(0,_i,Zi),new R(-1,1,-1),new R(1,1,-1),new R(-1,1,1),new R(1,1,1)],ls=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100){qa=this._renderer.getRenderTarget(),$a=this._renderer.getActiveCubeFace(),Xa=this._renderer.getActiveMipmapLevel(),Ya=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Bc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Oc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(qa,$a,Xa),this._renderer.xr.enabled=Ya,e.scissorTest=!1,br(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===is||e.mapping===ss?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),qa=this._renderer.getRenderTarget(),$a=this._renderer.getActiveCubeFace(),Xa=this._renderer.getActiveMipmapLevel(),Ya=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:gn,minFilter:gn,generateMipmaps:!1,type:$s,format:hn,colorSpace:ds,depthBuffer:!1},s=Fc(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Fc(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=pm(r)),this._blurMaterial=mm(r,e,t)}return s}_compileMaterial(e){let t=new he(this._lodPlanes[0],e);this._renderer.compile(t,Wa)}_sceneToCubeUV(e,t,n,s){let o=new It(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],u=this._renderer,h=u.autoClear,f=u.toneMapping;u.getClearColor(Nc),u.toneMapping=Qn,u.autoClear=!1;let m=new At({name:"PMREM.Background",side:kt,depthWrite:!1,depthTest:!1}),g=new he(new tt,m),x=!1,p=e.background;p?p.isColor&&(m.color.copy(p),e.background=null,x=!0):(m.color.copy(Nc),x=!0);for(let d=0;d<6;d++){let w=d%3;w===0?(o.up.set(0,l[d],0),o.lookAt(c[d],0,0)):w===1?(o.up.set(0,0,l[d]),o.lookAt(0,c[d],0)):(o.up.set(0,l[d],0),o.lookAt(0,0,c[d]));let S=this._cubeSize;br(s,w*S,d>2?S:0,S,S),u.setRenderTarget(s),x&&u.render(g,o),u.render(e,o)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=f,u.autoClear=h,e.background=p}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===is||e.mapping===ss;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Bc()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Oc());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new he(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;let l=this._cubeSize;br(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(a,Wa)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=kc[(s-r-1)%kc.length];this._blur(e,r-1,r,a,o)}t.autoClear=n}_blur(e,t,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,s,"latitudinal",r),this._halfBlur(a,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new he(this._lodPlanes[s],c),f=c.uniforms,m=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*m):2*Math.PI/(2*Mi-1),x=r/g,p=isFinite(r)?1+Math.floor(u*x):Mi;p>Mi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${Mi}`);let d=[],w=0;for(let A=0;A<Mi;++A){let z=A/x,M=Math.exp(-z*z/2);d.push(M),A===0?w+=M:A<p&&(w+=2*M)}for(let A=0;A<d.length;A++)d[A]=d[A]/w;f.envMap.value=e.texture,f.samples.value=p,f.weights.value=d,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);let{_lodMax:S}=this;f.dTheta.value=g,f.mipInt.value=S-n;let b=this._sizeLods[s],U=3*b*(s>S-Ki?s-S+Ki:0),T=4*(this._cubeSize-b);br(t,U,T,3*b,2*b),l.setRenderTarget(t),l.render(h,Wa)}};function pm(i){let e=[],t=[],n=[],s=i,r=i-Ki+1+Uc.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);t.push(o);let l=1/o;a>i-Ki?l=Uc[a-i+Ki-1]:a===0&&(l=0),n.push(l);let c=1/(o-2),u=-c,h=1+c,f=[u,u,h,u,h,h,u,u,h,h,u,h],m=6,g=6,x=3,p=2,d=1,w=new Float32Array(x*g*m),S=new Float32Array(p*g*m),b=new Float32Array(d*g*m);for(let T=0;T<m;T++){let A=T%3*2/3-1,z=T>2?0:-1,M=[A,z,0,A+2/3,z,0,A+2/3,z+1,0,A,z,0,A+2/3,z+1,0,A,z+1,0];w.set(M,x*g*T),S.set(f,p*g*T);let y=[T,T,T,T,T,T];b.set(y,d*g*T)}let U=new tn;U.setAttribute("position",new en(w,x)),U.setAttribute("uv",new en(S,p)),U.setAttribute("faceIndex",new en(b,d)),e.push(U),s>Ki&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Fc(i,e,t){let n=new Un(i,e,t);return n.texture.mapping=jr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function br(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function mm(i,e,t){let n=new Float32Array(Mi),s=new R(0,1,0);return new vn({name:"SphericalGaussianBlur",defines:{n:Mi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Sl(),fragmentShader:`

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
		`,blending:jn,depthTest:!1,depthWrite:!1})}function Oc(){return new vn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Sl(),fragmentShader:`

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
		`,blending:jn,depthTest:!1,depthWrite:!1})}function Bc(){return new vn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Sl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:jn,depthTest:!1,depthWrite:!1})}function Sl(){return`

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
	`}function gm(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){let l=o.mapping,c=l===oo||l===lo,u=l===is||l===ss;if(c||u){let h=e.get(o),f=h!==void 0?h.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return t===null&&(t=new ls(i)),h=c?t.fromEquirectangular(o,h):t.fromCubemap(o,h),h.texture.pmremVersion=o.pmremVersion,e.set(o,h),h.texture;if(h!==void 0)return h.texture;{let m=o.image;return c&&m&&m.height>0||u&&m&&s(m)?(t===null&&(t=new ls(i)),h=c?t.fromEquirectangular(o):t.fromCubemap(o),h.texture.pmremVersion=o.pmremVersion,e.set(o,h),o.addEventListener("dispose",r),h.texture):null}}}return o}function s(o){let l=0,c=6;for(let u=0;u<c;u++)o[u]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function xm(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Is("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function vm(i,e,t,n){let s={},r=new WeakMap;function a(h){let f=h.target;f.index!==null&&e.remove(f.index);for(let g in f.attributes)e.remove(f.attributes[g]);for(let g in f.morphAttributes){let x=f.morphAttributes[g];for(let p=0,d=x.length;p<d;p++)e.remove(x[p])}f.removeEventListener("dispose",a),delete s[f.id];let m=r.get(f);m&&(e.remove(m),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function o(h,f){return s[f.id]===!0||(f.addEventListener("dispose",a),s[f.id]=!0,t.memory.geometries++),f}function l(h){let f=h.attributes;for(let g in f)e.update(f[g],i.ARRAY_BUFFER);let m=h.morphAttributes;for(let g in m){let x=m[g];for(let p=0,d=x.length;p<d;p++)e.update(x[p],i.ARRAY_BUFFER)}}function c(h){let f=[],m=h.index,g=h.attributes.position,x=0;if(m!==null){let w=m.array;x=m.version;for(let S=0,b=w.length;S<b;S+=3){let U=w[S+0],T=w[S+1],A=w[S+2];f.push(U,T,T,A,A,U)}}else if(g!==void 0){let w=g.array;x=g.version;for(let S=0,b=w.length/3-1;S<b;S+=3){let U=S+0,T=S+1,A=S+2;f.push(U,T,T,A,A,U)}}else return;let p=new(Ah(f)?Nr:Ur)(f,1);p.version=x;let d=r.get(h);d&&e.remove(d),r.set(h,p)}function u(h){let f=r.get(h);if(f){let m=h.index;m!==null&&f.version<m.version&&c(h)}else c(h);return r.get(h)}return{get:o,update:l,getWireframeAttribute:u}}function _m(i,e,t){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,m){i.drawElements(n,m,r,f*a),t.update(m,n,1)}function c(f,m,g){g!==0&&(i.drawElementsInstanced(n,m,r,f*a,g),t.update(m,n,g))}function u(f,m,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,m,0,r,f,0,g);let p=0;for(let d=0;d<g;d++)p+=m[d];t.update(p,n,1)}function h(f,m,g,x){if(g===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let d=0;d<f.length;d++)c(f[d]/a,m[d],x[d]);else{p.multiDrawElementsInstancedWEBGL(n,m,0,r,f,0,x,0,g);let d=0;for(let w=0;w<g;w++)d+=m[w]*x[w];t.update(d,n,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function ym(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function bm(i,e,t){let n=new WeakMap,s=new ot;function r(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=u!==void 0?u.length:0,f=n.get(o);if(f===void 0||f.count!==h){let M=function(){A.dispose(),n.delete(o),o.removeEventListener("dispose",M)};f!==void 0&&f.texture.dispose();let m=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],d=o.morphAttributes.normal||[],w=o.morphAttributes.color||[],S=0;m===!0&&(S=1),g===!0&&(S=2),x===!0&&(S=3);let b=o.attributes.position.count*S,U=1;b>e.maxTextureSize&&(U=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);let T=new Float32Array(b*U*4*h),A=new Dr(T,b,U,h);A.type=Pn,A.needsUpdate=!0;let z=S*4;for(let y=0;y<h;y++){let C=p[y],H=d[y],F=w[y],V=b*U*4*y;for(let J=0;J<C.count;J++){let q=J*z;m===!0&&(s.fromBufferAttribute(C,J),T[V+q+0]=s.x,T[V+q+1]=s.y,T[V+q+2]=s.z,T[V+q+3]=0),g===!0&&(s.fromBufferAttribute(H,J),T[V+q+4]=s.x,T[V+q+5]=s.y,T[V+q+6]=s.z,T[V+q+7]=0),x===!0&&(s.fromBufferAttribute(F,J),T[V+q+8]=s.x,T[V+q+9]=s.y,T[V+q+10]=s.z,T[V+q+11]=F.itemSize===4?s.w:1)}}f={count:h,texture:A,size:new We(b,U)},n.set(o,f),o.addEventListener("dispose",M)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let m=0;for(let x=0;x<c.length;x++)m+=c[x];let g=o.morphTargetsRelative?1:1-m;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function Mm(i,e,t,n){let s=new WeakMap;function r(l){let c=n.render.frame,u=l.geometry,h=e.get(l,u);if(s.get(h)!==c&&(e.update(h),s.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return h}function a(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:a}}var Br=class extends Yt{constructor(e,t,n,s,r,a,o,l,c,u=Qi){if(u!==Qi&&u!==as)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===Qi&&(n=Ei),n===void 0&&u===as&&(n=rs),super(null,s,r,a,o,l,u,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:un,this.minFilter=l!==void 0?l:un,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Ph=new Yt,Hc=new Br(1,1),Ih=new Dr,Dh=new Bo,zh=new Fr,Vc=[],Gc=[],Wc=new Float32Array(16),qc=new Float32Array(9),$c=new Float32Array(4);function ps(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Vc[s];if(r===void 0&&(r=new Float32Array(s),Vc[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Rt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Ct(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function ea(i,e){let t=Gc[e];t===void 0&&(t=new Int32Array(e),Gc[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Sm(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function wm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Rt(t,e))return;i.uniform2fv(this.addr,e),Ct(t,e)}}function Em(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Rt(t,e))return;i.uniform3fv(this.addr,e),Ct(t,e)}}function Tm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Rt(t,e))return;i.uniform4fv(this.addr,e),Ct(t,e)}}function Am(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Rt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Ct(t,e)}else{if(Rt(t,n))return;$c.set(n),i.uniformMatrix2fv(this.addr,!1,$c),Ct(t,n)}}function Rm(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Rt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Ct(t,e)}else{if(Rt(t,n))return;qc.set(n),i.uniformMatrix3fv(this.addr,!1,qc),Ct(t,n)}}function Cm(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Rt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Ct(t,e)}else{if(Rt(t,n))return;Wc.set(n),i.uniformMatrix4fv(this.addr,!1,Wc),Ct(t,n)}}function Lm(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Pm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Rt(t,e))return;i.uniform2iv(this.addr,e),Ct(t,e)}}function Im(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Rt(t,e))return;i.uniform3iv(this.addr,e),Ct(t,e)}}function Dm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Rt(t,e))return;i.uniform4iv(this.addr,e),Ct(t,e)}}function zm(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Um(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Rt(t,e))return;i.uniform2uiv(this.addr,e),Ct(t,e)}}function Nm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Rt(t,e))return;i.uniform3uiv(this.addr,e),Ct(t,e)}}function km(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Rt(t,e))return;i.uniform4uiv(this.addr,e),Ct(t,e)}}function Fm(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Hc.compareFunction=Eh,r=Hc):r=Ph,t.setTexture2D(e||r,s)}function Om(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Dh,s)}function Bm(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||zh,s)}function Hm(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Ih,s)}function Vm(i){switch(i){case 5126:return Sm;case 35664:return wm;case 35665:return Em;case 35666:return Tm;case 35674:return Am;case 35675:return Rm;case 35676:return Cm;case 5124:case 35670:return Lm;case 35667:case 35671:return Pm;case 35668:case 35672:return Im;case 35669:case 35673:return Dm;case 5125:return zm;case 36294:return Um;case 36295:return Nm;case 36296:return km;case 35678:case 36198:case 36298:case 36306:case 35682:return Fm;case 35679:case 36299:case 36307:return Om;case 35680:case 36300:case 36308:case 36293:return Bm;case 36289:case 36303:case 36311:case 36292:return Hm}}function Gm(i,e){i.uniform1fv(this.addr,e)}function Wm(i,e){let t=ps(e,this.size,2);i.uniform2fv(this.addr,t)}function qm(i,e){let t=ps(e,this.size,3);i.uniform3fv(this.addr,t)}function $m(i,e){let t=ps(e,this.size,4);i.uniform4fv(this.addr,t)}function Xm(i,e){let t=ps(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Ym(i,e){let t=ps(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Zm(i,e){let t=ps(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Jm(i,e){i.uniform1iv(this.addr,e)}function Km(i,e){i.uniform2iv(this.addr,e)}function jm(i,e){i.uniform3iv(this.addr,e)}function Qm(i,e){i.uniform4iv(this.addr,e)}function eg(i,e){i.uniform1uiv(this.addr,e)}function tg(i,e){i.uniform2uiv(this.addr,e)}function ng(i,e){i.uniform3uiv(this.addr,e)}function ig(i,e){i.uniform4uiv(this.addr,e)}function sg(i,e,t){let n=this.cache,s=e.length,r=ea(t,s);Rt(n,r)||(i.uniform1iv(this.addr,r),Ct(n,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||Ph,r[a])}function rg(i,e,t){let n=this.cache,s=e.length,r=ea(t,s);Rt(n,r)||(i.uniform1iv(this.addr,r),Ct(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Dh,r[a])}function ag(i,e,t){let n=this.cache,s=e.length,r=ea(t,s);Rt(n,r)||(i.uniform1iv(this.addr,r),Ct(n,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||zh,r[a])}function og(i,e,t){let n=this.cache,s=e.length,r=ea(t,s);Rt(n,r)||(i.uniform1iv(this.addr,r),Ct(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Ih,r[a])}function lg(i){switch(i){case 5126:return Gm;case 35664:return Wm;case 35665:return qm;case 35666:return $m;case 35674:return Xm;case 35675:return Ym;case 35676:return Zm;case 5124:case 35670:return Jm;case 35667:case 35671:return Km;case 35668:case 35672:return jm;case 35669:case 35673:return Qm;case 5125:return eg;case 36294:return tg;case 36295:return ng;case 36296:return ig;case 35678:case 36198:case 36298:case 36306:case 35682:return sg;case 35679:case 36299:case 36307:return rg;case 35680:case 36300:case 36308:case 36293:return ag;case 36289:case 36303:case 36311:case 36292:return og}}var Go=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Vm(t.type)}},Wo=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=lg(t.type)}},qo=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},Za=/(\w+)(\])?(\[|\.)?/g;function Xc(i,e){i.seq.push(e),i.map[e.id]=e}function cg(i,e,t){let n=i.name,s=n.length;for(Za.lastIndex=0;;){let r=Za.exec(n),a=Za.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Xc(t,c===void 0?new Go(o,i,e):new Wo(o,i,e));break}else{let h=t.map[o];h===void 0&&(h=new qo(o),Xc(t,h)),t=h}}}var ts=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);cg(r,a,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function Yc(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var hg=37297,ug=0;function dg(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Zc=new ke;function fg(i){Qe._getMatrix(Zc,Qe.workingColorSpace,i);let e=`mat3( ${Zc.elements.map(t=>t.toFixed(4))} )`;switch(Qe.getTransfer(i)){case Qr:return[e,"LinearTransferOETF"];case at:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Jc(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+dg(i.getShaderSource(e),a)}else return s}function pg(i,e){let t=fg(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function mg(i,e){let t;switch(e){case Eu:t="Linear";break;case Tu:t="Reinhard";break;case Au:t="Cineon";break;case ml:t="ACESFilmic";break;case Cu:t="AgX";break;case Lu:t="Neutral";break;case Ru:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Mr=new R;function gg(){Qe.getLuminanceCoefficients(Mr);let i=Mr.x.toFixed(4),e=Mr.y.toFixed(4),t=Mr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function xg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ds).join(`
`)}function vg(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function _g(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Ds(i){return i!==""}function Kc(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function jc(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var yg=/^[ \t]*#include +<([\w\d./]+)>/gm;function $o(i){return i.replace(yg,Mg)}var bg=new Map;function Mg(i,e){let t=Oe[e];if(t===void 0){let n=bg.get(e);if(n!==void 0)t=Oe[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return $o(t)}var Sg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Qc(i){return i.replace(Sg,wg)}function wg(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function eh(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function Eg(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===uh?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===pl?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Rn&&(e="SHADOWMAP_TYPE_VSM"),e}function Tg(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case is:case ss:e="ENVMAP_TYPE_CUBE";break;case jr:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Ag(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case ss:e="ENVMAP_MODE_REFRACTION";break}return e}function Rg(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case dh:e="ENVMAP_BLENDING_MULTIPLY";break;case Su:e="ENVMAP_BLENDING_MIX";break;case wu:e="ENVMAP_BLENDING_ADD";break}return e}function Cg(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:n,maxMip:t}}function Lg(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=Eg(t),c=Tg(t),u=Ag(t),h=Rg(t),f=Cg(t),m=xg(t),g=vg(r),x=s.createProgram(),p,d,w=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Ds).join(`
`),p.length>0&&(p+=`
`),d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Ds).join(`
`),d.length>0&&(d+=`
`)):(p=[eh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ds).join(`
`),d=[eh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Qn?"#define TONE_MAPPING":"",t.toneMapping!==Qn?Oe.tonemapping_pars_fragment:"",t.toneMapping!==Qn?mg("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Oe.colorspace_pars_fragment,pg("linearToOutputTexel",t.outputColorSpace),gg(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ds).join(`
`)),a=$o(a),a=Kc(a,t),a=jc(a,t),o=$o(o),o=Kc(o,t),o=jc(o,t),a=Qc(a),o=Qc(o),t.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,p=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,d=["#define varying in",t.glslVersion===fc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===fc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let S=w+p+a,b=w+d+o,U=Yc(s,s.VERTEX_SHADER,S),T=Yc(s,s.FRAGMENT_SHADER,b);s.attachShader(x,U),s.attachShader(x,T),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function A(C){if(i.debug.checkShaderErrors){let H=s.getProgramInfoLog(x).trim(),F=s.getShaderInfoLog(U).trim(),V=s.getShaderInfoLog(T).trim(),J=!0,q=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(J=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,U,T);else{let ee=Jc(s,U,"vertex"),W=Jc(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+H+`
`+ee+`
`+W)}else H!==""?console.warn("THREE.WebGLProgram: Program Info Log:",H):(F===""||V==="")&&(q=!1);q&&(C.diagnostics={runnable:J,programLog:H,vertexShader:{log:F,prefix:p},fragmentShader:{log:V,prefix:d}})}s.deleteShader(U),s.deleteShader(T),z=new ts(s,x),M=_g(s,x)}let z;this.getUniforms=function(){return z===void 0&&A(this),z};let M;this.getAttributes=function(){return M===void 0&&A(this),M};let y=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=s.getProgramParameter(x,hg)),y},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=ug++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=U,this.fragmentShader=T,this}var Pg=0,Xo=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Yo(e),t.set(e,n)),n}},Yo=class{constructor(e){this.id=Pg++,this.code=e,this.usedTimes=0}};function Ig(i,e,t,n,s,r,a){let o=new Hs,l=new Xo,c=new Set,u=[],h=s.logarithmicDepthBuffer,f=s.vertexTextures,m=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(M){return c.add(M),M===0?"uv":`uv${M}`}function p(M,y,C,H,F){let V=H.fog,J=F.geometry,q=M.isMeshStandardMaterial?H.environment:null,ee=(M.isMeshStandardMaterial?t:e).get(M.envMap||q),W=ee&&ee.mapping===jr?ee.image.height:null,se=g[M.type];M.precision!==null&&(m=s.getMaxPrecision(M.precision),m!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",m,"instead."));let de=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,we=de!==void 0?de.length:0,Ve=0;J.morphAttributes.position!==void 0&&(Ve=1),J.morphAttributes.normal!==void 0&&(Ve=2),J.morphAttributes.color!==void 0&&(Ve=3);let lt,X,te,ye;if(se){let rt=mn[se];lt=rt.vertexShader,X=rt.fragmentShader}else lt=M.vertexShader,X=M.fragmentShader,l.update(M),te=l.getVertexShaderID(M),ye=l.getFragmentShaderID(M);let re=i.getRenderTarget(),Ce=i.state.buffers.depth.getReversed(),ze=F.isInstancedMesh===!0,Ge=F.isBatchedMesh===!0,_t=!!M.map,Ke=!!M.matcap,St=!!ee,D=!!M.aoMap,Kt=!!M.lightMap,$e=!!M.bumpMap,Xe=!!M.normalMap,Te=!!M.displacementMap,dt=!!M.emissiveMap,Ee=!!M.metalnessMap,E=!!M.roughnessMap,v=M.anisotropy>0,k=M.clearcoat>0,Y=M.dispersion>0,K=M.iridescence>0,$=M.sheen>0,be=M.transmission>0,ae=v&&!!M.anisotropyMap,fe=k&&!!M.clearcoatMap,je=k&&!!M.clearcoatNormalMap,j=k&&!!M.clearcoatRoughnessMap,pe=K&&!!M.iridescenceMap,Ae=K&&!!M.iridescenceThicknessMap,Pe=$&&!!M.sheenColorMap,me=$&&!!M.sheenRoughnessMap,Ye=!!M.specularMap,Fe=!!M.specularColorMap,ct=!!M.specularIntensityMap,L=be&&!!M.transmissionMap,ie=be&&!!M.thicknessMap,G=!!M.gradientMap,Z=!!M.alphaMap,ce=M.alphaTest>0,oe=!!M.alphaHash,Ue=!!M.extensions,bt=Qn;M.toneMapped&&(re===null||re.isXRRenderTarget===!0)&&(bt=i.toneMapping);let zt={shaderID:se,shaderType:M.type,shaderName:M.name,vertexShader:lt,fragmentShader:X,defines:M.defines,customVertexShaderID:te,customFragmentShaderID:ye,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:m,batching:Ge,batchingColor:Ge&&F._colorsTexture!==null,instancing:ze,instancingColor:ze&&F.instanceColor!==null,instancingMorph:ze&&F.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:re===null?i.outputColorSpace:re.isXRRenderTarget===!0?re.texture.colorSpace:ds,alphaToCoverage:!!M.alphaToCoverage,map:_t,matcap:Ke,envMap:St,envMapMode:St&&ee.mapping,envMapCubeUVHeight:W,aoMap:D,lightMap:Kt,bumpMap:$e,normalMap:Xe,displacementMap:f&&Te,emissiveMap:dt,normalMapObjectSpace:Xe&&M.normalMapType===zu,normalMapTangentSpace:Xe&&M.normalMapType===wh,metalnessMap:Ee,roughnessMap:E,anisotropy:v,anisotropyMap:ae,clearcoat:k,clearcoatMap:fe,clearcoatNormalMap:je,clearcoatRoughnessMap:j,dispersion:Y,iridescence:K,iridescenceMap:pe,iridescenceThicknessMap:Ae,sheen:$,sheenColorMap:Pe,sheenRoughnessMap:me,specularMap:Ye,specularColorMap:Fe,specularIntensityMap:ct,transmission:be,transmissionMap:L,thicknessMap:ie,gradientMap:G,opaque:M.transparent===!1&&M.blending===ji&&M.alphaToCoverage===!1,alphaMap:Z,alphaTest:ce,alphaHash:oe,combine:M.combine,mapUv:_t&&x(M.map.channel),aoMapUv:D&&x(M.aoMap.channel),lightMapUv:Kt&&x(M.lightMap.channel),bumpMapUv:$e&&x(M.bumpMap.channel),normalMapUv:Xe&&x(M.normalMap.channel),displacementMapUv:Te&&x(M.displacementMap.channel),emissiveMapUv:dt&&x(M.emissiveMap.channel),metalnessMapUv:Ee&&x(M.metalnessMap.channel),roughnessMapUv:E&&x(M.roughnessMap.channel),anisotropyMapUv:ae&&x(M.anisotropyMap.channel),clearcoatMapUv:fe&&x(M.clearcoatMap.channel),clearcoatNormalMapUv:je&&x(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:j&&x(M.clearcoatRoughnessMap.channel),iridescenceMapUv:pe&&x(M.iridescenceMap.channel),iridescenceThicknessMapUv:Ae&&x(M.iridescenceThicknessMap.channel),sheenColorMapUv:Pe&&x(M.sheenColorMap.channel),sheenRoughnessMapUv:me&&x(M.sheenRoughnessMap.channel),specularMapUv:Ye&&x(M.specularMap.channel),specularColorMapUv:Fe&&x(M.specularColorMap.channel),specularIntensityMapUv:ct&&x(M.specularIntensityMap.channel),transmissionMapUv:L&&x(M.transmissionMap.channel),thicknessMapUv:ie&&x(M.thicknessMap.channel),alphaMapUv:Z&&x(M.alphaMap.channel),vertexTangents:!!J.attributes.tangent&&(Xe||v),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!J.attributes.uv&&(_t||Z),fog:!!V,useFog:M.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:Ce,skinning:F.isSkinnedMesh===!0,morphTargets:J.morphAttributes.position!==void 0,morphNormals:J.morphAttributes.normal!==void 0,morphColors:J.morphAttributes.color!==void 0,morphTargetsCount:we,morphTextureStride:Ve,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:bt,decodeVideoTexture:_t&&M.map.isVideoTexture===!0&&Qe.getTransfer(M.map.colorSpace)===at,decodeVideoTextureEmissive:dt&&M.emissiveMap.isVideoTexture===!0&&Qe.getTransfer(M.emissiveMap.colorSpace)===at,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Ln,flipSided:M.side===kt,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Ue&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ue&&M.extensions.multiDraw===!0||Ge)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return zt.vertexUv1s=c.has(1),zt.vertexUv2s=c.has(2),zt.vertexUv3s=c.has(3),c.clear(),zt}function d(M){let y=[];if(M.shaderID?y.push(M.shaderID):(y.push(M.customVertexShaderID),y.push(M.customFragmentShaderID)),M.defines!==void 0)for(let C in M.defines)y.push(C),y.push(M.defines[C]);return M.isRawShaderMaterial===!1&&(w(y,M),S(y,M),y.push(i.outputColorSpace)),y.push(M.customProgramCacheKey),y.join()}function w(M,y){M.push(y.precision),M.push(y.outputColorSpace),M.push(y.envMapMode),M.push(y.envMapCubeUVHeight),M.push(y.mapUv),M.push(y.alphaMapUv),M.push(y.lightMapUv),M.push(y.aoMapUv),M.push(y.bumpMapUv),M.push(y.normalMapUv),M.push(y.displacementMapUv),M.push(y.emissiveMapUv),M.push(y.metalnessMapUv),M.push(y.roughnessMapUv),M.push(y.anisotropyMapUv),M.push(y.clearcoatMapUv),M.push(y.clearcoatNormalMapUv),M.push(y.clearcoatRoughnessMapUv),M.push(y.iridescenceMapUv),M.push(y.iridescenceThicknessMapUv),M.push(y.sheenColorMapUv),M.push(y.sheenRoughnessMapUv),M.push(y.specularMapUv),M.push(y.specularColorMapUv),M.push(y.specularIntensityMapUv),M.push(y.transmissionMapUv),M.push(y.thicknessMapUv),M.push(y.combine),M.push(y.fogExp2),M.push(y.sizeAttenuation),M.push(y.morphTargetsCount),M.push(y.morphAttributeCount),M.push(y.numDirLights),M.push(y.numPointLights),M.push(y.numSpotLights),M.push(y.numSpotLightMaps),M.push(y.numHemiLights),M.push(y.numRectAreaLights),M.push(y.numDirLightShadows),M.push(y.numPointLightShadows),M.push(y.numSpotLightShadows),M.push(y.numSpotLightShadowsWithMaps),M.push(y.numLightProbes),M.push(y.shadowMapType),M.push(y.toneMapping),M.push(y.numClippingPlanes),M.push(y.numClipIntersection),M.push(y.depthPacking)}function S(M,y){o.disableAll(),y.supportsVertexTextures&&o.enable(0),y.instancing&&o.enable(1),y.instancingColor&&o.enable(2),y.instancingMorph&&o.enable(3),y.matcap&&o.enable(4),y.envMap&&o.enable(5),y.normalMapObjectSpace&&o.enable(6),y.normalMapTangentSpace&&o.enable(7),y.clearcoat&&o.enable(8),y.iridescence&&o.enable(9),y.alphaTest&&o.enable(10),y.vertexColors&&o.enable(11),y.vertexAlphas&&o.enable(12),y.vertexUv1s&&o.enable(13),y.vertexUv2s&&o.enable(14),y.vertexUv3s&&o.enable(15),y.vertexTangents&&o.enable(16),y.anisotropy&&o.enable(17),y.alphaHash&&o.enable(18),y.batching&&o.enable(19),y.dispersion&&o.enable(20),y.batchingColor&&o.enable(21),M.push(o.mask),o.disableAll(),y.fog&&o.enable(0),y.useFog&&o.enable(1),y.flatShading&&o.enable(2),y.logarithmicDepthBuffer&&o.enable(3),y.reverseDepthBuffer&&o.enable(4),y.skinning&&o.enable(5),y.morphTargets&&o.enable(6),y.morphNormals&&o.enable(7),y.morphColors&&o.enable(8),y.premultipliedAlpha&&o.enable(9),y.shadowMapEnabled&&o.enable(10),y.doubleSided&&o.enable(11),y.flipSided&&o.enable(12),y.useDepthPacking&&o.enable(13),y.dithering&&o.enable(14),y.transmission&&o.enable(15),y.sheen&&o.enable(16),y.opaque&&o.enable(17),y.pointsUvs&&o.enable(18),y.decodeVideoTexture&&o.enable(19),y.decodeVideoTextureEmissive&&o.enable(20),y.alphaToCoverage&&o.enable(21),M.push(o.mask)}function b(M){let y=g[M.type],C;if(y){let H=mn[y];C=bd.clone(H.uniforms)}else C=M.uniforms;return C}function U(M,y){let C;for(let H=0,F=u.length;H<F;H++){let V=u[H];if(V.cacheKey===y){C=V,++C.usedTimes;break}}return C===void 0&&(C=new Lg(i,y,M,r),u.push(C)),C}function T(M){if(--M.usedTimes===0){let y=u.indexOf(M);u[y]=u[u.length-1],u.pop(),M.destroy()}}function A(M){l.remove(M)}function z(){l.dispose()}return{getParameters:p,getProgramCacheKey:d,getUniforms:b,acquireProgram:U,releaseProgram:T,releaseShaderCache:A,programs:u,dispose:z}}function Dg(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function zg(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function th(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function nh(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(h,f,m,g,x,p){let d=i[e];return d===void 0?(d={id:h.id,object:h,geometry:f,material:m,groupOrder:g,renderOrder:h.renderOrder,z:x,group:p},i[e]=d):(d.id=h.id,d.object=h,d.geometry=f,d.material=m,d.groupOrder=g,d.renderOrder=h.renderOrder,d.z=x,d.group=p),e++,d}function o(h,f,m,g,x,p){let d=a(h,f,m,g,x,p);m.transmission>0?n.push(d):m.transparent===!0?s.push(d):t.push(d)}function l(h,f,m,g,x,p){let d=a(h,f,m,g,x,p);m.transmission>0?n.unshift(d):m.transparent===!0?s.unshift(d):t.unshift(d)}function c(h,f){t.length>1&&t.sort(h||zg),n.length>1&&n.sort(f||th),s.length>1&&s.sort(f||th)}function u(){for(let h=e,f=i.length;h<f;h++){let m=i[h];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:u,sort:c}}function Ug(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new nh,i.set(n,[a])):s>=r.length?(a=new nh,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function Ng(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new R,color:new Be};break;case"SpotLight":t={position:new R,direction:new R,color:new Be,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new R,color:new Be,distance:0,decay:0};break;case"HemisphereLight":t={direction:new R,skyColor:new Be,groundColor:new Be};break;case"RectAreaLight":t={color:new Be,position:new R,halfWidth:new R,halfHeight:new R};break}return i[e.id]=t,t}}}function kg(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new We};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new We};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new We,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Fg=0;function Og(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Bg(i){let e=new Ng,t=kg(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new R);let s=new R,r=new yt,a=new yt;function o(c){let u=0,h=0,f=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let m=0,g=0,x=0,p=0,d=0,w=0,S=0,b=0,U=0,T=0,A=0;c.sort(Og);for(let M=0,y=c.length;M<y;M++){let C=c[M],H=C.color,F=C.intensity,V=C.distance,J=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)u+=H.r*F,h+=H.g*F,f+=H.b*F;else if(C.isLightProbe){for(let q=0;q<9;q++)n.probe[q].addScaledVector(C.sh.coefficients[q],F);A++}else if(C.isDirectionalLight){let q=e.get(C);if(q.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let ee=C.shadow,W=t.get(C);W.shadowIntensity=ee.intensity,W.shadowBias=ee.bias,W.shadowNormalBias=ee.normalBias,W.shadowRadius=ee.radius,W.shadowMapSize=ee.mapSize,n.directionalShadow[m]=W,n.directionalShadowMap[m]=J,n.directionalShadowMatrix[m]=C.shadow.matrix,w++}n.directional[m]=q,m++}else if(C.isSpotLight){let q=e.get(C);q.position.setFromMatrixPosition(C.matrixWorld),q.color.copy(H).multiplyScalar(F),q.distance=V,q.coneCos=Math.cos(C.angle),q.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),q.decay=C.decay,n.spot[x]=q;let ee=C.shadow;if(C.map&&(n.spotLightMap[U]=C.map,U++,ee.updateMatrices(C),C.castShadow&&T++),n.spotLightMatrix[x]=ee.matrix,C.castShadow){let W=t.get(C);W.shadowIntensity=ee.intensity,W.shadowBias=ee.bias,W.shadowNormalBias=ee.normalBias,W.shadowRadius=ee.radius,W.shadowMapSize=ee.mapSize,n.spotShadow[x]=W,n.spotShadowMap[x]=J,b++}x++}else if(C.isRectAreaLight){let q=e.get(C);q.color.copy(H).multiplyScalar(F),q.halfWidth.set(C.width*.5,0,0),q.halfHeight.set(0,C.height*.5,0),n.rectArea[p]=q,p++}else if(C.isPointLight){let q=e.get(C);if(q.color.copy(C.color).multiplyScalar(C.intensity),q.distance=C.distance,q.decay=C.decay,C.castShadow){let ee=C.shadow,W=t.get(C);W.shadowIntensity=ee.intensity,W.shadowBias=ee.bias,W.shadowNormalBias=ee.normalBias,W.shadowRadius=ee.radius,W.shadowMapSize=ee.mapSize,W.shadowCameraNear=ee.camera.near,W.shadowCameraFar=ee.camera.far,n.pointShadow[g]=W,n.pointShadowMap[g]=J,n.pointShadowMatrix[g]=C.shadow.matrix,S++}n.point[g]=q,g++}else if(C.isHemisphereLight){let q=e.get(C);q.skyColor.copy(C.color).multiplyScalar(F),q.groundColor.copy(C.groundColor).multiplyScalar(F),n.hemi[d]=q,d++}}p>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ne.LTC_FLOAT_1,n.rectAreaLTC2=ne.LTC_FLOAT_2):(n.rectAreaLTC1=ne.LTC_HALF_1,n.rectAreaLTC2=ne.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=f;let z=n.hash;(z.directionalLength!==m||z.pointLength!==g||z.spotLength!==x||z.rectAreaLength!==p||z.hemiLength!==d||z.numDirectionalShadows!==w||z.numPointShadows!==S||z.numSpotShadows!==b||z.numSpotMaps!==U||z.numLightProbes!==A)&&(n.directional.length=m,n.spot.length=x,n.rectArea.length=p,n.point.length=g,n.hemi.length=d,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.pointShadow.length=S,n.pointShadowMap.length=S,n.spotShadow.length=b,n.spotShadowMap.length=b,n.directionalShadowMatrix.length=w,n.pointShadowMatrix.length=S,n.spotLightMatrix.length=b+U-T,n.spotLightMap.length=U,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=A,z.directionalLength=m,z.pointLength=g,z.spotLength=x,z.rectAreaLength=p,z.hemiLength=d,z.numDirectionalShadows=w,z.numPointShadows=S,z.numSpotShadows=b,z.numSpotMaps=U,z.numLightProbes=A,n.version=Fg++)}function l(c,u){let h=0,f=0,m=0,g=0,x=0,p=u.matrixWorldInverse;for(let d=0,w=c.length;d<w;d++){let S=c[d];if(S.isDirectionalLight){let b=n.directional[h];b.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(p),h++}else if(S.isSpotLight){let b=n.spot[m];b.position.setFromMatrixPosition(S.matrixWorld),b.position.applyMatrix4(p),b.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(p),m++}else if(S.isRectAreaLight){let b=n.rectArea[g];b.position.setFromMatrixPosition(S.matrixWorld),b.position.applyMatrix4(p),a.identity(),r.copy(S.matrixWorld),r.premultiply(p),a.extractRotation(r),b.halfWidth.set(S.width*.5,0,0),b.halfHeight.set(0,S.height*.5,0),b.halfWidth.applyMatrix4(a),b.halfHeight.applyMatrix4(a),g++}else if(S.isPointLight){let b=n.point[f];b.position.setFromMatrixPosition(S.matrixWorld),b.position.applyMatrix4(p),f++}else if(S.isHemisphereLight){let b=n.hemi[x];b.direction.setFromMatrixPosition(S.matrixWorld),b.direction.transformDirection(p),x++}}}return{setup:o,setupView:l,state:n}}function ih(i){let e=new Bg(i),t=[],n=[];function s(u){c.camera=u,t.length=0,n.length=0}function r(u){t.push(u)}function a(u){n.push(u)}function o(){e.setup(t)}function l(u){e.setupView(t,u)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function Hg(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new ih(i),e.set(s,[o])):r>=a.length?(o=new ih(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var Zo=class extends Ti{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Iu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Jo=class extends Ti{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},Vg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Gg=`uniform sampler2D shadow_pass;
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
}`;function Wg(i,e,t){let n=new Vs,s=new We,r=new We,a=new ot,o=new Zo({depthPacking:Du}),l=new Jo,c={},u=t.maxTextureSize,h={[ei]:kt,[kt]:ei,[Ln]:Ln},f=new vn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new We},radius:{value:4}},vertexShader:Vg,fragmentShader:Gg}),m=f.clone();m.defines.HORIZONTAL_PASS=1;let g=new tn;g.setAttribute("position",new en(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new he(g,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=uh;let d=this.type;this.render=function(T,A,z){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||T.length===0)return;let M=i.getRenderTarget(),y=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),H=i.state;H.setBlending(jn),H.buffers.color.setClear(1,1,1,1),H.buffers.depth.setTest(!0),H.setScissorTest(!1);let F=d!==Rn&&this.type===Rn,V=d===Rn&&this.type!==Rn;for(let J=0,q=T.length;J<q;J++){let ee=T[J],W=ee.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",ee,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;s.copy(W.mapSize);let se=W.getFrameExtents();if(s.multiply(se),r.copy(W.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/se.x),s.x=r.x*se.x,W.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/se.y),s.y=r.y*se.y,W.mapSize.y=r.y)),W.map===null||F===!0||V===!0){let we=this.type!==Rn?{minFilter:un,magFilter:un}:{};W.map!==null&&W.map.dispose(),W.map=new Un(s.x,s.y,we),W.map.texture.name=ee.name+".shadowMap",W.camera.updateProjectionMatrix()}i.setRenderTarget(W.map),i.clear();let de=W.getViewportCount();for(let we=0;we<de;we++){let Ve=W.getViewport(we);a.set(r.x*Ve.x,r.y*Ve.y,r.x*Ve.z,r.y*Ve.w),H.viewport(a),W.updateMatrices(ee,we),n=W.getFrustum(),b(A,z,W.camera,ee,this.type)}W.isPointLightShadow!==!0&&this.type===Rn&&w(W,z),W.needsUpdate=!1}d=this.type,p.needsUpdate=!1,i.setRenderTarget(M,y,C)};function w(T,A){let z=e.update(x);f.defines.VSM_SAMPLES!==T.blurSamples&&(f.defines.VSM_SAMPLES=T.blurSamples,m.defines.VSM_SAMPLES=T.blurSamples,f.needsUpdate=!0,m.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new Un(s.x,s.y)),f.uniforms.shadow_pass.value=T.map.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(A,null,z,f,x,null),m.uniforms.shadow_pass.value=T.mapPass.texture,m.uniforms.resolution.value=T.mapSize,m.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(A,null,z,m,x,null)}function S(T,A,z,M){let y=null,C=z.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(C!==void 0)y=C;else if(y=z.isPointLight===!0?l:o,i.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){let H=y.uuid,F=A.uuid,V=c[H];V===void 0&&(V={},c[H]=V);let J=V[F];J===void 0&&(J=y.clone(),V[F]=J,A.addEventListener("dispose",U)),y=J}if(y.visible=A.visible,y.wireframe=A.wireframe,M===Rn?y.side=A.shadowSide!==null?A.shadowSide:A.side:y.side=A.shadowSide!==null?A.shadowSide:h[A.side],y.alphaMap=A.alphaMap,y.alphaTest=A.alphaTest,y.map=A.map,y.clipShadows=A.clipShadows,y.clippingPlanes=A.clippingPlanes,y.clipIntersection=A.clipIntersection,y.displacementMap=A.displacementMap,y.displacementScale=A.displacementScale,y.displacementBias=A.displacementBias,y.wireframeLinewidth=A.wireframeLinewidth,y.linewidth=A.linewidth,z.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let H=i.properties.get(y);H.light=z}return y}function b(T,A,z,M,y){if(T.visible===!1)return;if(T.layers.test(A.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&y===Rn)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(z.matrixWorldInverse,T.matrixWorld);let F=e.update(T),V=T.material;if(Array.isArray(V)){let J=F.groups;for(let q=0,ee=J.length;q<ee;q++){let W=J[q],se=V[W.materialIndex];if(se&&se.visible){let de=S(T,se,M,y);T.onBeforeShadow(i,T,A,z,F,de,W),i.renderBufferDirect(z,null,F,de,T,W),T.onAfterShadow(i,T,A,z,F,de,W)}}}else if(V.visible){let J=S(T,V,M,y);T.onBeforeShadow(i,T,A,z,F,J,null),i.renderBufferDirect(z,null,F,J,T,null),T.onAfterShadow(i,T,A,z,F,J,null)}}let H=T.children;for(let F=0,V=H.length;F<V;F++)b(H[F],A,z,M,y)}function U(T){T.target.removeEventListener("dispose",U);for(let z in c){let M=c[z],y=T.target.uuid;y in M&&(M[y].dispose(),delete M[y])}}}var qg={[eo]:to,[no]:ro,[io]:ao,[ns]:so,[to]:eo,[ro]:no,[ao]:io,[so]:ns};function $g(i,e){function t(){let L=!1,ie=new ot,G=null,Z=new ot(0,0,0,0);return{setMask:function(ce){G!==ce&&!L&&(i.colorMask(ce,ce,ce,ce),G=ce)},setLocked:function(ce){L=ce},setClear:function(ce,oe,Ue,bt,zt){zt===!0&&(ce*=bt,oe*=bt,Ue*=bt),ie.set(ce,oe,Ue,bt),Z.equals(ie)===!1&&(i.clearColor(ce,oe,Ue,bt),Z.copy(ie))},reset:function(){L=!1,G=null,Z.set(-1,0,0,0)}}}function n(){let L=!1,ie=!1,G=null,Z=null,ce=null;return{setReversed:function(oe){if(ie!==oe){let Ue=e.get("EXT_clip_control");ie?Ue.clipControlEXT(Ue.LOWER_LEFT_EXT,Ue.ZERO_TO_ONE_EXT):Ue.clipControlEXT(Ue.LOWER_LEFT_EXT,Ue.NEGATIVE_ONE_TO_ONE_EXT);let bt=ce;ce=null,this.setClear(bt)}ie=oe},getReversed:function(){return ie},setTest:function(oe){oe?re(i.DEPTH_TEST):Ce(i.DEPTH_TEST)},setMask:function(oe){G!==oe&&!L&&(i.depthMask(oe),G=oe)},setFunc:function(oe){if(ie&&(oe=qg[oe]),Z!==oe){switch(oe){case eo:i.depthFunc(i.NEVER);break;case to:i.depthFunc(i.ALWAYS);break;case no:i.depthFunc(i.LESS);break;case ns:i.depthFunc(i.LEQUAL);break;case io:i.depthFunc(i.EQUAL);break;case so:i.depthFunc(i.GEQUAL);break;case ro:i.depthFunc(i.GREATER);break;case ao:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Z=oe}},setLocked:function(oe){L=oe},setClear:function(oe){ce!==oe&&(ie&&(oe=1-oe),i.clearDepth(oe),ce=oe)},reset:function(){L=!1,G=null,Z=null,ce=null,ie=!1}}}function s(){let L=!1,ie=null,G=null,Z=null,ce=null,oe=null,Ue=null,bt=null,zt=null;return{setTest:function(rt){L||(rt?re(i.STENCIL_TEST):Ce(i.STENCIL_TEST))},setMask:function(rt){ie!==rt&&!L&&(i.stencilMask(rt),ie=rt)},setFunc:function(rt,rn,bn){(G!==rt||Z!==rn||ce!==bn)&&(i.stencilFunc(rt,rn,bn),G=rt,Z=rn,ce=bn)},setOp:function(rt,rn,bn){(oe!==rt||Ue!==rn||bt!==bn)&&(i.stencilOp(rt,rn,bn),oe=rt,Ue=rn,bt=bn)},setLocked:function(rt){L=rt},setClear:function(rt){zt!==rt&&(i.clearStencil(rt),zt=rt)},reset:function(){L=!1,ie=null,G=null,Z=null,ce=null,oe=null,Ue=null,bt=null,zt=null}}}let r=new t,a=new n,o=new s,l=new WeakMap,c=new WeakMap,u={},h={},f=new WeakMap,m=[],g=null,x=!1,p=null,d=null,w=null,S=null,b=null,U=null,T=null,A=new Be(0,0,0),z=0,M=!1,y=null,C=null,H=null,F=null,V=null,J=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),q=!1,ee=0,W=i.getParameter(i.VERSION);W.indexOf("WebGL")!==-1?(ee=parseFloat(/^WebGL (\d)/.exec(W)[1]),q=ee>=1):W.indexOf("OpenGL ES")!==-1&&(ee=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),q=ee>=2);let se=null,de={},we=i.getParameter(i.SCISSOR_BOX),Ve=i.getParameter(i.VIEWPORT),lt=new ot().fromArray(we),X=new ot().fromArray(Ve);function te(L,ie,G,Z){let ce=new Uint8Array(4),oe=i.createTexture();i.bindTexture(L,oe),i.texParameteri(L,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(L,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ue=0;Ue<G;Ue++)L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY?i.texImage3D(ie,0,i.RGBA,1,1,Z,0,i.RGBA,i.UNSIGNED_BYTE,ce):i.texImage2D(ie+Ue,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ce);return oe}let ye={};ye[i.TEXTURE_2D]=te(i.TEXTURE_2D,i.TEXTURE_2D,1),ye[i.TEXTURE_CUBE_MAP]=te(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ye[i.TEXTURE_2D_ARRAY]=te(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ye[i.TEXTURE_3D]=te(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),re(i.DEPTH_TEST),a.setFunc(ns),$e(!1),Xe(sc),re(i.CULL_FACE),D(jn);function re(L){u[L]!==!0&&(i.enable(L),u[L]=!0)}function Ce(L){u[L]!==!1&&(i.disable(L),u[L]=!1)}function ze(L,ie){return h[L]!==ie?(i.bindFramebuffer(L,ie),h[L]=ie,L===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=ie),L===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=ie),!0):!1}function Ge(L,ie){let G=m,Z=!1;if(L){G=f.get(ie),G===void 0&&(G=[],f.set(ie,G));let ce=L.textures;if(G.length!==ce.length||G[0]!==i.COLOR_ATTACHMENT0){for(let oe=0,Ue=ce.length;oe<Ue;oe++)G[oe]=i.COLOR_ATTACHMENT0+oe;G.length=ce.length,Z=!0}}else G[0]!==i.BACK&&(G[0]=i.BACK,Z=!0);Z&&i.drawBuffers(G)}function _t(L){return g!==L?(i.useProgram(L),g=L,!0):!1}let Ke={[yi]:i.FUNC_ADD,[au]:i.FUNC_SUBTRACT,[ou]:i.FUNC_REVERSE_SUBTRACT};Ke[lu]=i.MIN,Ke[cu]=i.MAX;let St={[hu]:i.ZERO,[uu]:i.ONE,[du]:i.SRC_COLOR,[ja]:i.SRC_ALPHA,[vu]:i.SRC_ALPHA_SATURATE,[gu]:i.DST_COLOR,[pu]:i.DST_ALPHA,[fu]:i.ONE_MINUS_SRC_COLOR,[Qa]:i.ONE_MINUS_SRC_ALPHA,[xu]:i.ONE_MINUS_DST_COLOR,[mu]:i.ONE_MINUS_DST_ALPHA,[_u]:i.CONSTANT_COLOR,[yu]:i.ONE_MINUS_CONSTANT_COLOR,[bu]:i.CONSTANT_ALPHA,[Mu]:i.ONE_MINUS_CONSTANT_ALPHA};function D(L,ie,G,Z,ce,oe,Ue,bt,zt,rt){if(L===jn){x===!0&&(Ce(i.BLEND),x=!1);return}if(x===!1&&(re(i.BLEND),x=!0),L!==ru){if(L!==p||rt!==M){if((d!==yi||b!==yi)&&(i.blendEquation(i.FUNC_ADD),d=yi,b=yi),rt)switch(L){case ji:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case rc:i.blendFunc(i.ONE,i.ONE);break;case ac:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case oc:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}else switch(L){case ji:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case rc:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case ac:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case oc:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}w=null,S=null,U=null,T=null,A.set(0,0,0),z=0,p=L,M=rt}return}ce=ce||ie,oe=oe||G,Ue=Ue||Z,(ie!==d||ce!==b)&&(i.blendEquationSeparate(Ke[ie],Ke[ce]),d=ie,b=ce),(G!==w||Z!==S||oe!==U||Ue!==T)&&(i.blendFuncSeparate(St[G],St[Z],St[oe],St[Ue]),w=G,S=Z,U=oe,T=Ue),(bt.equals(A)===!1||zt!==z)&&(i.blendColor(bt.r,bt.g,bt.b,zt),A.copy(bt),z=zt),p=L,M=!1}function Kt(L,ie){L.side===Ln?Ce(i.CULL_FACE):re(i.CULL_FACE);let G=L.side===kt;ie&&(G=!G),$e(G),L.blending===ji&&L.transparent===!1?D(jn):D(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),a.setFunc(L.depthFunc),a.setTest(L.depthTest),a.setMask(L.depthWrite),r.setMask(L.colorWrite);let Z=L.stencilWrite;o.setTest(Z),Z&&(o.setMask(L.stencilWriteMask),o.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),o.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),dt(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?re(i.SAMPLE_ALPHA_TO_COVERAGE):Ce(i.SAMPLE_ALPHA_TO_COVERAGE)}function $e(L){y!==L&&(L?i.frontFace(i.CW):i.frontFace(i.CCW),y=L)}function Xe(L){L!==iu?(re(i.CULL_FACE),L!==C&&(L===sc?i.cullFace(i.BACK):L===su?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ce(i.CULL_FACE),C=L}function Te(L){L!==H&&(q&&i.lineWidth(L),H=L)}function dt(L,ie,G){L?(re(i.POLYGON_OFFSET_FILL),(F!==ie||V!==G)&&(i.polygonOffset(ie,G),F=ie,V=G)):Ce(i.POLYGON_OFFSET_FILL)}function Ee(L){L?re(i.SCISSOR_TEST):Ce(i.SCISSOR_TEST)}function E(L){L===void 0&&(L=i.TEXTURE0+J-1),se!==L&&(i.activeTexture(L),se=L)}function v(L,ie,G){G===void 0&&(se===null?G=i.TEXTURE0+J-1:G=se);let Z=de[G];Z===void 0&&(Z={type:void 0,texture:void 0},de[G]=Z),(Z.type!==L||Z.texture!==ie)&&(se!==G&&(i.activeTexture(G),se=G),i.bindTexture(L,ie||ye[L]),Z.type=L,Z.texture=ie)}function k(){let L=de[se];L!==void 0&&L.type!==void 0&&(i.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function Y(){try{i.compressedTexImage2D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function K(){try{i.compressedTexImage3D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function $(){try{i.texSubImage2D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function be(){try{i.texSubImage3D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function ae(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function fe(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function je(){try{i.texStorage2D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function j(){try{i.texStorage3D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function pe(){try{i.texImage2D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Ae(){try{i.texImage3D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Pe(L){lt.equals(L)===!1&&(i.scissor(L.x,L.y,L.z,L.w),lt.copy(L))}function me(L){X.equals(L)===!1&&(i.viewport(L.x,L.y,L.z,L.w),X.copy(L))}function Ye(L,ie){let G=c.get(ie);G===void 0&&(G=new WeakMap,c.set(ie,G));let Z=G.get(L);Z===void 0&&(Z=i.getUniformBlockIndex(ie,L.name),G.set(L,Z))}function Fe(L,ie){let Z=c.get(ie).get(L);l.get(ie)!==Z&&(i.uniformBlockBinding(ie,Z,L.__bindingPointIndex),l.set(ie,Z))}function ct(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},se=null,de={},h={},f=new WeakMap,m=[],g=null,x=!1,p=null,d=null,w=null,S=null,b=null,U=null,T=null,A=new Be(0,0,0),z=0,M=!1,y=null,C=null,H=null,F=null,V=null,lt.set(0,0,i.canvas.width,i.canvas.height),X.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:re,disable:Ce,bindFramebuffer:ze,drawBuffers:Ge,useProgram:_t,setBlending:D,setMaterial:Kt,setFlipSided:$e,setCullFace:Xe,setLineWidth:Te,setPolygonOffset:dt,setScissorTest:Ee,activeTexture:E,bindTexture:v,unbindTexture:k,compressedTexImage2D:Y,compressedTexImage3D:K,texImage2D:pe,texImage3D:Ae,updateUBOMapping:Ye,uniformBlockBinding:Fe,texStorage2D:je,texStorage3D:j,texSubImage2D:$,texSubImage3D:be,compressedTexSubImage2D:ae,compressedTexSubImage3D:fe,scissor:Pe,viewport:me,reset:ct}}function sh(i,e,t,n){let s=Xg(n);switch(t){case xh:return i*e;case _h:return i*e;case yh:return i*e*2;case bh:return i*e/s.components*s.byteLength;case _l:return i*e/s.components*s.byteLength;case Mh:return i*e*2/s.components*s.byteLength;case yl:return i*e*2/s.components*s.byteLength;case vh:return i*e*3/s.components*s.byteLength;case hn:return i*e*4/s.components*s.byteLength;case bl:return i*e*4/s.components*s.byteLength;case wr:case Er:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Tr:case Ar:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case uo:case po:return Math.max(i,16)*Math.max(e,8)/4;case ho:case fo:return Math.max(i,8)*Math.max(e,8)/2;case mo:case go:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case xo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case vo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case _o:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case yo:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case bo:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Mo:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case So:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case wo:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Eo:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case To:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Ao:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Ro:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Co:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Lo:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Po:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Rr:case Io:case Do:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Sh:case zo:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Uo:case No:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Xg(i){switch(i){case zn:case ph:return{byteLength:1,components:1};case Fs:case mh:case $s:return{byteLength:2,components:1};case xl:case vl:return{byteLength:2,components:4};case Ei:case gl:case Pn:return{byteLength:4,components:1};case gh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function Yg(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new We,u=new WeakMap,h,f=new WeakMap,m=!1;try{m=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(E,v){return m?new OffscreenCanvas(E,v):Pr("canvas")}function x(E,v,k){let Y=1,K=Ee(E);if((K.width>k||K.height>k)&&(Y=k/Math.max(K.width,K.height)),Y<1)if(typeof HTMLImageElement!="undefined"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&E instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&E instanceof ImageBitmap||typeof VideoFrame!="undefined"&&E instanceof VideoFrame){let $=Math.floor(Y*K.width),be=Math.floor(Y*K.height);h===void 0&&(h=g($,be));let ae=v?g($,be):h;return ae.width=$,ae.height=be,ae.getContext("2d").drawImage(E,0,0,$,be),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+K.width+"x"+K.height+") to ("+$+"x"+be+")."),ae}else return"data"in E&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+K.width+"x"+K.height+")."),E;return E}function p(E){return E.generateMipmaps}function d(E){i.generateMipmap(E)}function w(E){return E.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?i.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(E,v,k,Y,K=!1){if(E!==null){if(i[E]!==void 0)return i[E];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let $=v;if(v===i.RED&&(k===i.FLOAT&&($=i.R32F),k===i.HALF_FLOAT&&($=i.R16F),k===i.UNSIGNED_BYTE&&($=i.R8)),v===i.RED_INTEGER&&(k===i.UNSIGNED_BYTE&&($=i.R8UI),k===i.UNSIGNED_SHORT&&($=i.R16UI),k===i.UNSIGNED_INT&&($=i.R32UI),k===i.BYTE&&($=i.R8I),k===i.SHORT&&($=i.R16I),k===i.INT&&($=i.R32I)),v===i.RG&&(k===i.FLOAT&&($=i.RG32F),k===i.HALF_FLOAT&&($=i.RG16F),k===i.UNSIGNED_BYTE&&($=i.RG8)),v===i.RG_INTEGER&&(k===i.UNSIGNED_BYTE&&($=i.RG8UI),k===i.UNSIGNED_SHORT&&($=i.RG16UI),k===i.UNSIGNED_INT&&($=i.RG32UI),k===i.BYTE&&($=i.RG8I),k===i.SHORT&&($=i.RG16I),k===i.INT&&($=i.RG32I)),v===i.RGB_INTEGER&&(k===i.UNSIGNED_BYTE&&($=i.RGB8UI),k===i.UNSIGNED_SHORT&&($=i.RGB16UI),k===i.UNSIGNED_INT&&($=i.RGB32UI),k===i.BYTE&&($=i.RGB8I),k===i.SHORT&&($=i.RGB16I),k===i.INT&&($=i.RGB32I)),v===i.RGBA_INTEGER&&(k===i.UNSIGNED_BYTE&&($=i.RGBA8UI),k===i.UNSIGNED_SHORT&&($=i.RGBA16UI),k===i.UNSIGNED_INT&&($=i.RGBA32UI),k===i.BYTE&&($=i.RGBA8I),k===i.SHORT&&($=i.RGBA16I),k===i.INT&&($=i.RGBA32I)),v===i.RGB&&k===i.UNSIGNED_INT_5_9_9_9_REV&&($=i.RGB9_E5),v===i.RGBA){let be=K?Qr:Qe.getTransfer(Y);k===i.FLOAT&&($=i.RGBA32F),k===i.HALF_FLOAT&&($=i.RGBA16F),k===i.UNSIGNED_BYTE&&($=be===at?i.SRGB8_ALPHA8:i.RGBA8),k===i.UNSIGNED_SHORT_4_4_4_4&&($=i.RGBA4),k===i.UNSIGNED_SHORT_5_5_5_1&&($=i.RGB5_A1)}return($===i.R16F||$===i.R32F||$===i.RG16F||$===i.RG32F||$===i.RGBA16F||$===i.RGBA32F)&&e.get("EXT_color_buffer_float"),$}function b(E,v){let k;return E?v===null||v===Ei||v===rs?k=i.DEPTH24_STENCIL8:v===Pn?k=i.DEPTH32F_STENCIL8:v===Fs&&(k=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===Ei||v===rs?k=i.DEPTH_COMPONENT24:v===Pn?k=i.DEPTH_COMPONENT32F:v===Fs&&(k=i.DEPTH_COMPONENT16),k}function U(E,v){return p(E)===!0||E.isFramebufferTexture&&E.minFilter!==un&&E.minFilter!==gn?Math.log2(Math.max(v.width,v.height))+1:E.mipmaps!==void 0&&E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?v.mipmaps.length:1}function T(E){let v=E.target;v.removeEventListener("dispose",T),z(v),v.isVideoTexture&&u.delete(v)}function A(E){let v=E.target;v.removeEventListener("dispose",A),y(v)}function z(E){let v=n.get(E);if(v.__webglInit===void 0)return;let k=E.source,Y=f.get(k);if(Y){let K=Y[v.__cacheKey];K.usedTimes--,K.usedTimes===0&&M(E),Object.keys(Y).length===0&&f.delete(k)}n.remove(E)}function M(E){let v=n.get(E);i.deleteTexture(v.__webglTexture);let k=E.source,Y=f.get(k);delete Y[v.__cacheKey],a.memory.textures--}function y(E){let v=n.get(E);if(E.depthTexture&&(E.depthTexture.dispose(),n.remove(E.depthTexture)),E.isWebGLCubeRenderTarget)for(let Y=0;Y<6;Y++){if(Array.isArray(v.__webglFramebuffer[Y]))for(let K=0;K<v.__webglFramebuffer[Y].length;K++)i.deleteFramebuffer(v.__webglFramebuffer[Y][K]);else i.deleteFramebuffer(v.__webglFramebuffer[Y]);v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer[Y])}else{if(Array.isArray(v.__webglFramebuffer))for(let Y=0;Y<v.__webglFramebuffer.length;Y++)i.deleteFramebuffer(v.__webglFramebuffer[Y]);else i.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&i.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let Y=0;Y<v.__webglColorRenderbuffer.length;Y++)v.__webglColorRenderbuffer[Y]&&i.deleteRenderbuffer(v.__webglColorRenderbuffer[Y]);v.__webglDepthRenderbuffer&&i.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let k=E.textures;for(let Y=0,K=k.length;Y<K;Y++){let $=n.get(k[Y]);$.__webglTexture&&(i.deleteTexture($.__webglTexture),a.memory.textures--),n.remove(k[Y])}n.remove(E)}let C=0;function H(){C=0}function F(){let E=C;return E>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+E+" texture units while this GPU supports only "+s.maxTextures),C+=1,E}function V(E){let v=[];return v.push(E.wrapS),v.push(E.wrapT),v.push(E.wrapR||0),v.push(E.magFilter),v.push(E.minFilter),v.push(E.anisotropy),v.push(E.internalFormat),v.push(E.format),v.push(E.type),v.push(E.generateMipmaps),v.push(E.premultiplyAlpha),v.push(E.flipY),v.push(E.unpackAlignment),v.push(E.colorSpace),v.join()}function J(E,v){let k=n.get(E);if(E.isVideoTexture&&Te(E),E.isRenderTargetTexture===!1&&E.version>0&&k.__version!==E.version){let Y=E.image;if(Y===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Y.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{X(k,E,v);return}}t.bindTexture(i.TEXTURE_2D,k.__webglTexture,i.TEXTURE0+v)}function q(E,v){let k=n.get(E);if(E.version>0&&k.__version!==E.version){X(k,E,v);return}t.bindTexture(i.TEXTURE_2D_ARRAY,k.__webglTexture,i.TEXTURE0+v)}function ee(E,v){let k=n.get(E);if(E.version>0&&k.__version!==E.version){X(k,E,v);return}t.bindTexture(i.TEXTURE_3D,k.__webglTexture,i.TEXTURE0+v)}function W(E,v){let k=n.get(E);if(E.version>0&&k.__version!==E.version){te(k,E,v);return}t.bindTexture(i.TEXTURE_CUBE_MAP,k.__webglTexture,i.TEXTURE0+v)}let se={[ks]:i.REPEAT,[Si]:i.CLAMP_TO_EDGE,[co]:i.MIRRORED_REPEAT},de={[un]:i.NEAREST,[Pu]:i.NEAREST_MIPMAP_NEAREST,[nr]:i.NEAREST_MIPMAP_LINEAR,[gn]:i.LINEAR,[Ma]:i.LINEAR_MIPMAP_NEAREST,[wi]:i.LINEAR_MIPMAP_LINEAR},we={[Uu]:i.NEVER,[Hu]:i.ALWAYS,[Nu]:i.LESS,[Eh]:i.LEQUAL,[ku]:i.EQUAL,[Bu]:i.GEQUAL,[Fu]:i.GREATER,[Ou]:i.NOTEQUAL};function Ve(E,v){if(v.type===Pn&&e.has("OES_texture_float_linear")===!1&&(v.magFilter===gn||v.magFilter===Ma||v.magFilter===nr||v.magFilter===wi||v.minFilter===gn||v.minFilter===Ma||v.minFilter===nr||v.minFilter===wi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(E,i.TEXTURE_WRAP_S,se[v.wrapS]),i.texParameteri(E,i.TEXTURE_WRAP_T,se[v.wrapT]),(E===i.TEXTURE_3D||E===i.TEXTURE_2D_ARRAY)&&i.texParameteri(E,i.TEXTURE_WRAP_R,se[v.wrapR]),i.texParameteri(E,i.TEXTURE_MAG_FILTER,de[v.magFilter]),i.texParameteri(E,i.TEXTURE_MIN_FILTER,de[v.minFilter]),v.compareFunction&&(i.texParameteri(E,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(E,i.TEXTURE_COMPARE_FUNC,we[v.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===un||v.minFilter!==nr&&v.minFilter!==wi||v.type===Pn&&e.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||n.get(v).__currentAnisotropy){let k=e.get("EXT_texture_filter_anisotropic");i.texParameterf(E,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),n.get(v).__currentAnisotropy=v.anisotropy}}}function lt(E,v){let k=!1;E.__webglInit===void 0&&(E.__webglInit=!0,v.addEventListener("dispose",T));let Y=v.source,K=f.get(Y);K===void 0&&(K={},f.set(Y,K));let $=V(v);if($!==E.__cacheKey){K[$]===void 0&&(K[$]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,k=!0),K[$].usedTimes++;let be=K[E.__cacheKey];be!==void 0&&(K[E.__cacheKey].usedTimes--,be.usedTimes===0&&M(v)),E.__cacheKey=$,E.__webglTexture=K[$].texture}return k}function X(E,v,k){let Y=i.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(Y=i.TEXTURE_2D_ARRAY),v.isData3DTexture&&(Y=i.TEXTURE_3D);let K=lt(E,v),$=v.source;t.bindTexture(Y,E.__webglTexture,i.TEXTURE0+k);let be=n.get($);if($.version!==be.__version||K===!0){t.activeTexture(i.TEXTURE0+k);let ae=Qe.getPrimaries(Qe.workingColorSpace),fe=v.colorSpace===Kn?null:Qe.getPrimaries(v.colorSpace),je=v.colorSpace===Kn||ae===fe?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,je);let j=x(v.image,!1,s.maxTextureSize);j=dt(v,j);let pe=r.convert(v.format,v.colorSpace),Ae=r.convert(v.type),Pe=S(v.internalFormat,pe,Ae,v.colorSpace,v.isVideoTexture);Ve(Y,v);let me,Ye=v.mipmaps,Fe=v.isVideoTexture!==!0,ct=be.__version===void 0||K===!0,L=$.dataReady,ie=U(v,j);if(v.isDepthTexture)Pe=b(v.format===as,v.type),ct&&(Fe?t.texStorage2D(i.TEXTURE_2D,1,Pe,j.width,j.height):t.texImage2D(i.TEXTURE_2D,0,Pe,j.width,j.height,0,pe,Ae,null));else if(v.isDataTexture)if(Ye.length>0){Fe&&ct&&t.texStorage2D(i.TEXTURE_2D,ie,Pe,Ye[0].width,Ye[0].height);for(let G=0,Z=Ye.length;G<Z;G++)me=Ye[G],Fe?L&&t.texSubImage2D(i.TEXTURE_2D,G,0,0,me.width,me.height,pe,Ae,me.data):t.texImage2D(i.TEXTURE_2D,G,Pe,me.width,me.height,0,pe,Ae,me.data);v.generateMipmaps=!1}else Fe?(ct&&t.texStorage2D(i.TEXTURE_2D,ie,Pe,j.width,j.height),L&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,j.width,j.height,pe,Ae,j.data)):t.texImage2D(i.TEXTURE_2D,0,Pe,j.width,j.height,0,pe,Ae,j.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){Fe&&ct&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ie,Pe,Ye[0].width,Ye[0].height,j.depth);for(let G=0,Z=Ye.length;G<Z;G++)if(me=Ye[G],v.format!==hn)if(pe!==null)if(Fe){if(L)if(v.layerUpdates.size>0){let ce=sh(me.width,me.height,v.format,v.type);for(let oe of v.layerUpdates){let Ue=me.data.subarray(oe*ce/me.data.BYTES_PER_ELEMENT,(oe+1)*ce/me.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,G,0,0,oe,me.width,me.height,1,pe,Ue)}v.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,G,0,0,0,me.width,me.height,j.depth,pe,me.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,G,Pe,me.width,me.height,j.depth,0,me.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Fe?L&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,G,0,0,0,me.width,me.height,j.depth,pe,Ae,me.data):t.texImage3D(i.TEXTURE_2D_ARRAY,G,Pe,me.width,me.height,j.depth,0,pe,Ae,me.data)}else{Fe&&ct&&t.texStorage2D(i.TEXTURE_2D,ie,Pe,Ye[0].width,Ye[0].height);for(let G=0,Z=Ye.length;G<Z;G++)me=Ye[G],v.format!==hn?pe!==null?Fe?L&&t.compressedTexSubImage2D(i.TEXTURE_2D,G,0,0,me.width,me.height,pe,me.data):t.compressedTexImage2D(i.TEXTURE_2D,G,Pe,me.width,me.height,0,me.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Fe?L&&t.texSubImage2D(i.TEXTURE_2D,G,0,0,me.width,me.height,pe,Ae,me.data):t.texImage2D(i.TEXTURE_2D,G,Pe,me.width,me.height,0,pe,Ae,me.data)}else if(v.isDataArrayTexture)if(Fe){if(ct&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ie,Pe,j.width,j.height,j.depth),L)if(v.layerUpdates.size>0){let G=sh(j.width,j.height,v.format,v.type);for(let Z of v.layerUpdates){let ce=j.data.subarray(Z*G/j.data.BYTES_PER_ELEMENT,(Z+1)*G/j.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Z,j.width,j.height,1,pe,Ae,ce)}v.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,j.width,j.height,j.depth,pe,Ae,j.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Pe,j.width,j.height,j.depth,0,pe,Ae,j.data);else if(v.isData3DTexture)Fe?(ct&&t.texStorage3D(i.TEXTURE_3D,ie,Pe,j.width,j.height,j.depth),L&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,j.width,j.height,j.depth,pe,Ae,j.data)):t.texImage3D(i.TEXTURE_3D,0,Pe,j.width,j.height,j.depth,0,pe,Ae,j.data);else if(v.isFramebufferTexture){if(ct)if(Fe)t.texStorage2D(i.TEXTURE_2D,ie,Pe,j.width,j.height);else{let G=j.width,Z=j.height;for(let ce=0;ce<ie;ce++)t.texImage2D(i.TEXTURE_2D,ce,Pe,G,Z,0,pe,Ae,null),G>>=1,Z>>=1}}else if(Ye.length>0){if(Fe&&ct){let G=Ee(Ye[0]);t.texStorage2D(i.TEXTURE_2D,ie,Pe,G.width,G.height)}for(let G=0,Z=Ye.length;G<Z;G++)me=Ye[G],Fe?L&&t.texSubImage2D(i.TEXTURE_2D,G,0,0,pe,Ae,me):t.texImage2D(i.TEXTURE_2D,G,Pe,pe,Ae,me);v.generateMipmaps=!1}else if(Fe){if(ct){let G=Ee(j);t.texStorage2D(i.TEXTURE_2D,ie,Pe,G.width,G.height)}L&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,pe,Ae,j)}else t.texImage2D(i.TEXTURE_2D,0,Pe,pe,Ae,j);p(v)&&d(Y),be.__version=$.version,v.onUpdate&&v.onUpdate(v)}E.__version=v.version}function te(E,v,k){if(v.image.length!==6)return;let Y=lt(E,v),K=v.source;t.bindTexture(i.TEXTURE_CUBE_MAP,E.__webglTexture,i.TEXTURE0+k);let $=n.get(K);if(K.version!==$.__version||Y===!0){t.activeTexture(i.TEXTURE0+k);let be=Qe.getPrimaries(Qe.workingColorSpace),ae=v.colorSpace===Kn?null:Qe.getPrimaries(v.colorSpace),fe=v.colorSpace===Kn||be===ae?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,fe);let je=v.isCompressedTexture||v.image[0].isCompressedTexture,j=v.image[0]&&v.image[0].isDataTexture,pe=[];for(let Z=0;Z<6;Z++)!je&&!j?pe[Z]=x(v.image[Z],!0,s.maxCubemapSize):pe[Z]=j?v.image[Z].image:v.image[Z],pe[Z]=dt(v,pe[Z]);let Ae=pe[0],Pe=r.convert(v.format,v.colorSpace),me=r.convert(v.type),Ye=S(v.internalFormat,Pe,me,v.colorSpace),Fe=v.isVideoTexture!==!0,ct=$.__version===void 0||Y===!0,L=K.dataReady,ie=U(v,Ae);Ve(i.TEXTURE_CUBE_MAP,v);let G;if(je){Fe&&ct&&t.texStorage2D(i.TEXTURE_CUBE_MAP,ie,Ye,Ae.width,Ae.height);for(let Z=0;Z<6;Z++){G=pe[Z].mipmaps;for(let ce=0;ce<G.length;ce++){let oe=G[ce];v.format!==hn?Pe!==null?Fe?L&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ce,0,0,oe.width,oe.height,Pe,oe.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ce,Ye,oe.width,oe.height,0,oe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Fe?L&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ce,0,0,oe.width,oe.height,Pe,me,oe.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ce,Ye,oe.width,oe.height,0,Pe,me,oe.data)}}}else{if(G=v.mipmaps,Fe&&ct){G.length>0&&ie++;let Z=Ee(pe[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,ie,Ye,Z.width,Z.height)}for(let Z=0;Z<6;Z++)if(j){Fe?L&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,pe[Z].width,pe[Z].height,Pe,me,pe[Z].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,Ye,pe[Z].width,pe[Z].height,0,Pe,me,pe[Z].data);for(let ce=0;ce<G.length;ce++){let Ue=G[ce].image[Z].image;Fe?L&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ce+1,0,0,Ue.width,Ue.height,Pe,me,Ue.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ce+1,Ye,Ue.width,Ue.height,0,Pe,me,Ue.data)}}else{Fe?L&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,Pe,me,pe[Z]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,Ye,Pe,me,pe[Z]);for(let ce=0;ce<G.length;ce++){let oe=G[ce];Fe?L&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ce+1,0,0,Pe,me,oe.image[Z]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ce+1,Ye,Pe,me,oe.image[Z])}}}p(v)&&d(i.TEXTURE_CUBE_MAP),$.__version=K.version,v.onUpdate&&v.onUpdate(v)}E.__version=v.version}function ye(E,v,k,Y,K,$){let be=r.convert(k.format,k.colorSpace),ae=r.convert(k.type),fe=S(k.internalFormat,be,ae,k.colorSpace),je=n.get(v),j=n.get(k);if(j.__renderTarget=v,!je.__hasExternalTextures){let pe=Math.max(1,v.width>>$),Ae=Math.max(1,v.height>>$);K===i.TEXTURE_3D||K===i.TEXTURE_2D_ARRAY?t.texImage3D(K,$,fe,pe,Ae,v.depth,0,be,ae,null):t.texImage2D(K,$,fe,pe,Ae,0,be,ae,null)}t.bindFramebuffer(i.FRAMEBUFFER,E),Xe(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Y,K,j.__webglTexture,0,$e(v)):(K===i.TEXTURE_2D||K>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&K<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Y,K,j.__webglTexture,$),t.bindFramebuffer(i.FRAMEBUFFER,null)}function re(E,v,k){if(i.bindRenderbuffer(i.RENDERBUFFER,E),v.depthBuffer){let Y=v.depthTexture,K=Y&&Y.isDepthTexture?Y.type:null,$=b(v.stencilBuffer,K),be=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ae=$e(v);Xe(v)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ae,$,v.width,v.height):k?i.renderbufferStorageMultisample(i.RENDERBUFFER,ae,$,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,$,v.width,v.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,be,i.RENDERBUFFER,E)}else{let Y=v.textures;for(let K=0;K<Y.length;K++){let $=Y[K],be=r.convert($.format,$.colorSpace),ae=r.convert($.type),fe=S($.internalFormat,be,ae,$.colorSpace),je=$e(v);k&&Xe(v)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,je,fe,v.width,v.height):Xe(v)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,je,fe,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,fe,v.width,v.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ce(E,v){if(v&&v.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,E),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Y=n.get(v.depthTexture);Y.__renderTarget=v,(!Y.__webglTexture||v.depthTexture.image.width!==v.width||v.depthTexture.image.height!==v.height)&&(v.depthTexture.image.width=v.width,v.depthTexture.image.height=v.height,v.depthTexture.needsUpdate=!0),J(v.depthTexture,0);let K=Y.__webglTexture,$=$e(v);if(v.depthTexture.format===Qi)Xe(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,K,0,$):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,K,0);else if(v.depthTexture.format===as)Xe(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,K,0,$):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,K,0);else throw new Error("Unknown depthTexture format")}function ze(E){let v=n.get(E),k=E.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==E.depthTexture){let Y=E.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),Y){let K=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,Y.removeEventListener("dispose",K)};Y.addEventListener("dispose",K),v.__depthDisposeCallback=K}v.__boundDepthTexture=Y}if(E.depthTexture&&!v.__autoAllocateDepthBuffer){if(k)throw new Error("target.depthTexture not supported in Cube render targets");Ce(v.__webglFramebuffer,E)}else if(k){v.__webglDepthbuffer=[];for(let Y=0;Y<6;Y++)if(t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[Y]),v.__webglDepthbuffer[Y]===void 0)v.__webglDepthbuffer[Y]=i.createRenderbuffer(),re(v.__webglDepthbuffer[Y],E,!1);else{let K=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,$=v.__webglDepthbuffer[Y];i.bindRenderbuffer(i.RENDERBUFFER,$),i.framebufferRenderbuffer(i.FRAMEBUFFER,K,i.RENDERBUFFER,$)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=i.createRenderbuffer(),re(v.__webglDepthbuffer,E,!1);else{let Y=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,K=v.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,K),i.framebufferRenderbuffer(i.FRAMEBUFFER,Y,i.RENDERBUFFER,K)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ge(E,v,k){let Y=n.get(E);v!==void 0&&ye(Y.__webglFramebuffer,E,E.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),k!==void 0&&ze(E)}function _t(E){let v=E.texture,k=n.get(E),Y=n.get(v);E.addEventListener("dispose",A);let K=E.textures,$=E.isWebGLCubeRenderTarget===!0,be=K.length>1;if(be||(Y.__webglTexture===void 0&&(Y.__webglTexture=i.createTexture()),Y.__version=v.version,a.memory.textures++),$){k.__webglFramebuffer=[];for(let ae=0;ae<6;ae++)if(v.mipmaps&&v.mipmaps.length>0){k.__webglFramebuffer[ae]=[];for(let fe=0;fe<v.mipmaps.length;fe++)k.__webglFramebuffer[ae][fe]=i.createFramebuffer()}else k.__webglFramebuffer[ae]=i.createFramebuffer()}else{if(v.mipmaps&&v.mipmaps.length>0){k.__webglFramebuffer=[];for(let ae=0;ae<v.mipmaps.length;ae++)k.__webglFramebuffer[ae]=i.createFramebuffer()}else k.__webglFramebuffer=i.createFramebuffer();if(be)for(let ae=0,fe=K.length;ae<fe;ae++){let je=n.get(K[ae]);je.__webglTexture===void 0&&(je.__webglTexture=i.createTexture(),a.memory.textures++)}if(E.samples>0&&Xe(E)===!1){k.__webglMultisampledFramebuffer=i.createFramebuffer(),k.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let ae=0;ae<K.length;ae++){let fe=K[ae];k.__webglColorRenderbuffer[ae]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,k.__webglColorRenderbuffer[ae]);let je=r.convert(fe.format,fe.colorSpace),j=r.convert(fe.type),pe=S(fe.internalFormat,je,j,fe.colorSpace,E.isXRRenderTarget===!0),Ae=$e(E);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ae,pe,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ae,i.RENDERBUFFER,k.__webglColorRenderbuffer[ae])}i.bindRenderbuffer(i.RENDERBUFFER,null),E.depthBuffer&&(k.__webglDepthRenderbuffer=i.createRenderbuffer(),re(k.__webglDepthRenderbuffer,E,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if($){t.bindTexture(i.TEXTURE_CUBE_MAP,Y.__webglTexture),Ve(i.TEXTURE_CUBE_MAP,v);for(let ae=0;ae<6;ae++)if(v.mipmaps&&v.mipmaps.length>0)for(let fe=0;fe<v.mipmaps.length;fe++)ye(k.__webglFramebuffer[ae][fe],E,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,fe);else ye(k.__webglFramebuffer[ae],E,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0);p(v)&&d(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(be){for(let ae=0,fe=K.length;ae<fe;ae++){let je=K[ae],j=n.get(je);t.bindTexture(i.TEXTURE_2D,j.__webglTexture),Ve(i.TEXTURE_2D,je),ye(k.__webglFramebuffer,E,je,i.COLOR_ATTACHMENT0+ae,i.TEXTURE_2D,0),p(je)&&d(i.TEXTURE_2D)}t.unbindTexture()}else{let ae=i.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(ae=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ae,Y.__webglTexture),Ve(ae,v),v.mipmaps&&v.mipmaps.length>0)for(let fe=0;fe<v.mipmaps.length;fe++)ye(k.__webglFramebuffer[fe],E,v,i.COLOR_ATTACHMENT0,ae,fe);else ye(k.__webglFramebuffer,E,v,i.COLOR_ATTACHMENT0,ae,0);p(v)&&d(ae),t.unbindTexture()}E.depthBuffer&&ze(E)}function Ke(E){let v=E.textures;for(let k=0,Y=v.length;k<Y;k++){let K=v[k];if(p(K)){let $=w(E),be=n.get(K).__webglTexture;t.bindTexture($,be),d($),t.unbindTexture()}}}let St=[],D=[];function Kt(E){if(E.samples>0){if(Xe(E)===!1){let v=E.textures,k=E.width,Y=E.height,K=i.COLOR_BUFFER_BIT,$=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,be=n.get(E),ae=v.length>1;if(ae)for(let fe=0;fe<v.length;fe++)t.bindFramebuffer(i.FRAMEBUFFER,be.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+fe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,be.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+fe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,be.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,be.__webglFramebuffer);for(let fe=0;fe<v.length;fe++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(K|=i.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(K|=i.STENCIL_BUFFER_BIT)),ae){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,be.__webglColorRenderbuffer[fe]);let je=n.get(v[fe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,je,0)}i.blitFramebuffer(0,0,k,Y,0,0,k,Y,K,i.NEAREST),l===!0&&(St.length=0,D.length=0,St.push(i.COLOR_ATTACHMENT0+fe),E.depthBuffer&&E.resolveDepthBuffer===!1&&(St.push($),D.push($),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,D)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,St))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ae)for(let fe=0;fe<v.length;fe++){t.bindFramebuffer(i.FRAMEBUFFER,be.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+fe,i.RENDERBUFFER,be.__webglColorRenderbuffer[fe]);let je=n.get(v[fe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,be.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+fe,i.TEXTURE_2D,je,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,be.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.resolveDepthBuffer===!1&&l){let v=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[v])}}}function $e(E){return Math.min(s.maxSamples,E.samples)}function Xe(E){let v=n.get(E);return E.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function Te(E){let v=a.render.frame;u.get(E)!==v&&(u.set(E,v),E.update())}function dt(E,v){let k=E.colorSpace,Y=E.format,K=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||k!==ds&&k!==Kn&&(Qe.getTransfer(k)===at?(Y!==hn||K!==zn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",k)),v}function Ee(E){return typeof HTMLImageElement!="undefined"&&E instanceof HTMLImageElement?(c.width=E.naturalWidth||E.width,c.height=E.naturalHeight||E.height):typeof VideoFrame!="undefined"&&E instanceof VideoFrame?(c.width=E.displayWidth,c.height=E.displayHeight):(c.width=E.width,c.height=E.height),c}this.allocateTextureUnit=F,this.resetTextureUnits=H,this.setTexture2D=J,this.setTexture2DArray=q,this.setTexture3D=ee,this.setTextureCube=W,this.rebindTextures=Ge,this.setupRenderTarget=_t,this.updateRenderTargetMipmap=Ke,this.updateMultisampleRenderTarget=Kt,this.setupDepthRenderbuffer=ze,this.setupFrameBufferTexture=ye,this.useMultisampledRTT=Xe}function Zg(i,e){function t(n,s=Kn){let r,a=Qe.getTransfer(s);if(n===zn)return i.UNSIGNED_BYTE;if(n===xl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===vl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===gh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===ph)return i.BYTE;if(n===mh)return i.SHORT;if(n===Fs)return i.UNSIGNED_SHORT;if(n===gl)return i.INT;if(n===Ei)return i.UNSIGNED_INT;if(n===Pn)return i.FLOAT;if(n===$s)return i.HALF_FLOAT;if(n===xh)return i.ALPHA;if(n===vh)return i.RGB;if(n===hn)return i.RGBA;if(n===_h)return i.LUMINANCE;if(n===yh)return i.LUMINANCE_ALPHA;if(n===Qi)return i.DEPTH_COMPONENT;if(n===as)return i.DEPTH_STENCIL;if(n===bh)return i.RED;if(n===_l)return i.RED_INTEGER;if(n===Mh)return i.RG;if(n===yl)return i.RG_INTEGER;if(n===bl)return i.RGBA_INTEGER;if(n===wr||n===Er||n===Tr||n===Ar)if(a===at)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===wr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Er)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Tr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ar)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===wr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Er)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Tr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ar)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ho||n===uo||n===fo||n===po)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ho)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===uo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===fo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===po)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===mo||n===go||n===xo)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===mo||n===go)return a===at?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===xo)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===vo||n===_o||n===yo||n===bo||n===Mo||n===So||n===wo||n===Eo||n===To||n===Ao||n===Ro||n===Co||n===Lo||n===Po)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===vo)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===_o)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===yo)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===bo)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Mo)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===So)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===wo)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Eo)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===To)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ao)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ro)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Co)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Lo)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Po)return a===at?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Rr||n===Io||n===Do)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Rr)return a===at?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Io)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Do)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Sh||n===zo||n===Uo||n===No)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Rr)return r.COMPRESSED_RED_RGTC1_EXT;if(n===zo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Uo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===No)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===rs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Ko=class extends It{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},Mt=class extends Gt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Jg={type:"move"},Ns=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Mt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Mt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new R,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new R),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Mt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new R,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new R),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let x of e.hand.values()){let p=t.getJointPose(x,n),d=this._getHandJoint(c,x);p!==null&&(d.matrix.fromArray(p.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=p.radius),d.visible=p!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],f=u.position.distanceTo(h.position),m=.02,g=.005;c.inputState.pinching&&f>m+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=m-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Jg)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Mt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Kg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,jg=`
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

}`,jo=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let s=new Yt,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new vn({vertexShader:Kg,fragmentShader:jg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new he(new Et(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Qo=class extends ti{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,h=null,f=null,m=null,g=null,x=new jo,p=t.getContextAttributes(),d=null,w=null,S=[],b=[],U=new We,T=null,A=new It;A.viewport=new ot;let z=new It;z.viewport=new ot;let M=[A,z],y=new Ko,C=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let te=S[X];return te===void 0&&(te=new Ns,S[X]=te),te.getTargetRaySpace()},this.getControllerGrip=function(X){let te=S[X];return te===void 0&&(te=new Ns,S[X]=te),te.getGripSpace()},this.getHand=function(X){let te=S[X];return te===void 0&&(te=new Ns,S[X]=te),te.getHandSpace()};function F(X){let te=b.indexOf(X.inputSource);if(te===-1)return;let ye=S[te];ye!==void 0&&(ye.update(X.inputSource,X.frame,c||a),ye.dispatchEvent({type:X.type,data:X.inputSource}))}function V(){s.removeEventListener("select",F),s.removeEventListener("selectstart",F),s.removeEventListener("selectend",F),s.removeEventListener("squeeze",F),s.removeEventListener("squeezestart",F),s.removeEventListener("squeezeend",F),s.removeEventListener("end",V),s.removeEventListener("inputsourceschange",J);for(let X=0;X<S.length;X++){let te=b[X];te!==null&&(b[X]=null,S[X].disconnect(te))}C=null,H=null,x.reset(),e.setRenderTarget(d),m=null,f=null,h=null,s=null,w=null,lt.stop(),n.isPresenting=!1,e.setPixelRatio(T),e.setSize(U.width,U.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){r=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){o=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(X){c=X},this.getBaseLayer=function(){return f!==null?f:m},this.getBinding=function(){return h},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(X){if(s=X,s!==null){if(d=e.getRenderTarget(),s.addEventListener("select",F),s.addEventListener("selectstart",F),s.addEventListener("selectend",F),s.addEventListener("squeeze",F),s.addEventListener("squeezestart",F),s.addEventListener("squeezeend",F),s.addEventListener("end",V),s.addEventListener("inputsourceschange",J),p.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(U),s.renderState.layers===void 0){let te={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,t,te),s.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),w=new Un(m.framebufferWidth,m.framebufferHeight,{format:hn,type:zn,colorSpace:e.outputColorSpace,stencilBuffer:p.stencil})}else{let te=null,ye=null,re=null;p.depth&&(re=p.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,te=p.stencil?as:Qi,ye=p.stencil?rs:Ei);let Ce={colorFormat:t.RGBA8,depthFormat:re,scaleFactor:r};h=new XRWebGLBinding(s,t),f=h.createProjectionLayer(Ce),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),w=new Un(f.textureWidth,f.textureHeight,{format:hn,type:zn,depthTexture:new Br(f.textureWidth,f.textureHeight,ye,void 0,void 0,void 0,void 0,void 0,void 0,te),stencilBuffer:p.stencil,colorSpace:e.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),lt.setContext(s),lt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function J(X){for(let te=0;te<X.removed.length;te++){let ye=X.removed[te],re=b.indexOf(ye);re>=0&&(b[re]=null,S[re].disconnect(ye))}for(let te=0;te<X.added.length;te++){let ye=X.added[te],re=b.indexOf(ye);if(re===-1){for(let ze=0;ze<S.length;ze++)if(ze>=b.length){b.push(ye),re=ze;break}else if(b[ze]===null){b[ze]=ye,re=ze;break}if(re===-1)break}let Ce=S[re];Ce&&Ce.connect(ye)}}let q=new R,ee=new R;function W(X,te,ye){q.setFromMatrixPosition(te.matrixWorld),ee.setFromMatrixPosition(ye.matrixWorld);let re=q.distanceTo(ee),Ce=te.projectionMatrix.elements,ze=ye.projectionMatrix.elements,Ge=Ce[14]/(Ce[10]-1),_t=Ce[14]/(Ce[10]+1),Ke=(Ce[9]+1)/Ce[5],St=(Ce[9]-1)/Ce[5],D=(Ce[8]-1)/Ce[0],Kt=(ze[8]+1)/ze[0],$e=Ge*D,Xe=Ge*Kt,Te=re/(-D+Kt),dt=Te*-D;if(te.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(dt),X.translateZ(Te),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert(),Ce[10]===-1)X.projectionMatrix.copy(te.projectionMatrix),X.projectionMatrixInverse.copy(te.projectionMatrixInverse);else{let Ee=Ge+Te,E=_t+Te,v=$e-dt,k=Xe+(re-dt),Y=Ke*_t/E*Ee,K=St*_t/E*Ee;X.projectionMatrix.makePerspective(v,k,Y,K,Ee,E),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}}function se(X,te){te===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(te.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(s===null)return;let te=X.near,ye=X.far;x.texture!==null&&(x.depthNear>0&&(te=x.depthNear),x.depthFar>0&&(ye=x.depthFar)),y.near=z.near=A.near=te,y.far=z.far=A.far=ye,(C!==y.near||H!==y.far)&&(s.updateRenderState({depthNear:y.near,depthFar:y.far}),C=y.near,H=y.far),A.layers.mask=X.layers.mask|2,z.layers.mask=X.layers.mask|4,y.layers.mask=A.layers.mask|z.layers.mask;let re=X.parent,Ce=y.cameras;se(y,re);for(let ze=0;ze<Ce.length;ze++)se(Ce[ze],re);Ce.length===2?W(y,A,z):y.projectionMatrix.copy(A.projectionMatrix),de(X,y,re)};function de(X,te,ye){ye===null?X.matrix.copy(te.matrixWorld):(X.matrix.copy(ye.matrixWorld),X.matrix.invert(),X.matrix.multiply(te.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(te.projectionMatrix),X.projectionMatrixInverse.copy(te.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=Os*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(f===null&&m===null))return l},this.setFoveation=function(X){l=X,f!==null&&(f.fixedFoveation=X),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=X)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(y)};let we=null;function Ve(X,te){if(u=te.getViewerPose(c||a),g=te,u!==null){let ye=u.views;m!==null&&(e.setRenderTargetFramebuffer(w,m.framebuffer),e.setRenderTarget(w));let re=!1;ye.length!==y.cameras.length&&(y.cameras.length=0,re=!0);for(let ze=0;ze<ye.length;ze++){let Ge=ye[ze],_t=null;if(m!==null)_t=m.getViewport(Ge);else{let St=h.getViewSubImage(f,Ge);_t=St.viewport,ze===0&&(e.setRenderTargetTextures(w,St.colorTexture,f.ignoreDepthValues?void 0:St.depthStencilTexture),e.setRenderTarget(w))}let Ke=M[ze];Ke===void 0&&(Ke=new It,Ke.layers.enable(ze),Ke.viewport=new ot,M[ze]=Ke),Ke.matrix.fromArray(Ge.transform.matrix),Ke.matrix.decompose(Ke.position,Ke.quaternion,Ke.scale),Ke.projectionMatrix.fromArray(Ge.projectionMatrix),Ke.projectionMatrixInverse.copy(Ke.projectionMatrix).invert(),Ke.viewport.set(_t.x,_t.y,_t.width,_t.height),ze===0&&(y.matrix.copy(Ke.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),re===!0&&y.cameras.push(Ke)}let Ce=s.enabledFeatures;if(Ce&&Ce.includes("depth-sensing")){let ze=h.getDepthInformation(ye[0]);ze&&ze.isValid&&ze.texture&&x.init(e,ze,s.renderState)}}for(let ye=0;ye<S.length;ye++){let re=b[ye],Ce=S[ye];re!==null&&Ce!==void 0&&Ce.update(re,te,c||a)}we&&we(X,te),te.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:te}),g=null}let lt=new Lh;lt.setAnimationLoop(Ve),this.setAnimationLoop=function(X){we=X},this.dispose=function(){}}},vi=new xn,Qg=new yt;function e0(i,e){function t(p,d){p.matrixAutoUpdate===!0&&p.updateMatrix(),d.value.copy(p.matrix)}function n(p,d){d.color.getRGB(p.fogColor.value,Ch(i)),d.isFog?(p.fogNear.value=d.near,p.fogFar.value=d.far):d.isFogExp2&&(p.fogDensity.value=d.density)}function s(p,d,w,S,b){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(p,d):d.isMeshToonMaterial?(r(p,d),h(p,d)):d.isMeshPhongMaterial?(r(p,d),u(p,d)):d.isMeshStandardMaterial?(r(p,d),f(p,d),d.isMeshPhysicalMaterial&&m(p,d,b)):d.isMeshMatcapMaterial?(r(p,d),g(p,d)):d.isMeshDepthMaterial?r(p,d):d.isMeshDistanceMaterial?(r(p,d),x(p,d)):d.isMeshNormalMaterial?r(p,d):d.isLineBasicMaterial?(a(p,d),d.isLineDashedMaterial&&o(p,d)):d.isPointsMaterial?l(p,d,w,S):d.isSpriteMaterial?c(p,d):d.isShadowMaterial?(p.color.value.copy(d.color),p.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(p,d){p.opacity.value=d.opacity,d.color&&p.diffuse.value.copy(d.color),d.emissive&&p.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(p.map.value=d.map,t(d.map,p.mapTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,t(d.alphaMap,p.alphaMapTransform)),d.bumpMap&&(p.bumpMap.value=d.bumpMap,t(d.bumpMap,p.bumpMapTransform),p.bumpScale.value=d.bumpScale,d.side===kt&&(p.bumpScale.value*=-1)),d.normalMap&&(p.normalMap.value=d.normalMap,t(d.normalMap,p.normalMapTransform),p.normalScale.value.copy(d.normalScale),d.side===kt&&p.normalScale.value.negate()),d.displacementMap&&(p.displacementMap.value=d.displacementMap,t(d.displacementMap,p.displacementMapTransform),p.displacementScale.value=d.displacementScale,p.displacementBias.value=d.displacementBias),d.emissiveMap&&(p.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,p.emissiveMapTransform)),d.specularMap&&(p.specularMap.value=d.specularMap,t(d.specularMap,p.specularMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest);let w=e.get(d),S=w.envMap,b=w.envMapRotation;S&&(p.envMap.value=S,vi.copy(b),vi.x*=-1,vi.y*=-1,vi.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(vi.y*=-1,vi.z*=-1),p.envMapRotation.value.setFromMatrix4(Qg.makeRotationFromEuler(vi)),p.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=d.reflectivity,p.ior.value=d.ior,p.refractionRatio.value=d.refractionRatio),d.lightMap&&(p.lightMap.value=d.lightMap,p.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,p.lightMapTransform)),d.aoMap&&(p.aoMap.value=d.aoMap,p.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,p.aoMapTransform))}function a(p,d){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,d.map&&(p.map.value=d.map,t(d.map,p.mapTransform))}function o(p,d){p.dashSize.value=d.dashSize,p.totalSize.value=d.dashSize+d.gapSize,p.scale.value=d.scale}function l(p,d,w,S){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,p.size.value=d.size*w,p.scale.value=S*.5,d.map&&(p.map.value=d.map,t(d.map,p.uvTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,t(d.alphaMap,p.alphaMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest)}function c(p,d){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,p.rotation.value=d.rotation,d.map&&(p.map.value=d.map,t(d.map,p.mapTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,t(d.alphaMap,p.alphaMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest)}function u(p,d){p.specular.value.copy(d.specular),p.shininess.value=Math.max(d.shininess,1e-4)}function h(p,d){d.gradientMap&&(p.gradientMap.value=d.gradientMap)}function f(p,d){p.metalness.value=d.metalness,d.metalnessMap&&(p.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,p.metalnessMapTransform)),p.roughness.value=d.roughness,d.roughnessMap&&(p.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,p.roughnessMapTransform)),d.envMap&&(p.envMapIntensity.value=d.envMapIntensity)}function m(p,d,w){p.ior.value=d.ior,d.sheen>0&&(p.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),p.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(p.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,p.sheenColorMapTransform)),d.sheenRoughnessMap&&(p.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,p.sheenRoughnessMapTransform))),d.clearcoat>0&&(p.clearcoat.value=d.clearcoat,p.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(p.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,p.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(p.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===kt&&p.clearcoatNormalScale.value.negate())),d.dispersion>0&&(p.dispersion.value=d.dispersion),d.iridescence>0&&(p.iridescence.value=d.iridescence,p.iridescenceIOR.value=d.iridescenceIOR,p.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(p.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,p.iridescenceMapTransform)),d.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),d.transmission>0&&(p.transmission.value=d.transmission,p.transmissionSamplerMap.value=w.texture,p.transmissionSamplerSize.value.set(w.width,w.height),d.transmissionMap&&(p.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,p.transmissionMapTransform)),p.thickness.value=d.thickness,d.thicknessMap&&(p.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=d.attenuationDistance,p.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(p.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(p.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=d.specularIntensity,p.specularColor.value.copy(d.specularColor),d.specularColorMap&&(p.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,p.specularColorMapTransform)),d.specularIntensityMap&&(p.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,d){d.matcap&&(p.matcap.value=d.matcap)}function x(p,d){let w=e.get(d).light;p.referencePosition.value.setFromMatrixPosition(w.matrixWorld),p.nearDistance.value=w.shadow.camera.near,p.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function t0(i,e,t,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(w,S){let b=S.program;n.uniformBlockBinding(w,b)}function c(w,S){let b=s[w.id];b===void 0&&(g(w),b=u(w),s[w.id]=b,w.addEventListener("dispose",p));let U=S.program;n.updateUBOMapping(w,U);let T=e.render.frame;r[w.id]!==T&&(f(w),r[w.id]=T)}function u(w){let S=h();w.__bindingPointIndex=S;let b=i.createBuffer(),U=w.__size,T=w.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,U,T),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,S,b),b}function h(){for(let w=0;w<o;w++)if(a.indexOf(w)===-1)return a.push(w),w;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(w){let S=s[w.id],b=w.uniforms,U=w.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let T=0,A=b.length;T<A;T++){let z=Array.isArray(b[T])?b[T]:[b[T]];for(let M=0,y=z.length;M<y;M++){let C=z[M];if(m(C,T,M,U)===!0){let H=C.__offset,F=Array.isArray(C.value)?C.value:[C.value],V=0;for(let J=0;J<F.length;J++){let q=F[J],ee=x(q);typeof q=="number"||typeof q=="boolean"?(C.__data[0]=q,i.bufferSubData(i.UNIFORM_BUFFER,H+V,C.__data)):q.isMatrix3?(C.__data[0]=q.elements[0],C.__data[1]=q.elements[1],C.__data[2]=q.elements[2],C.__data[3]=0,C.__data[4]=q.elements[3],C.__data[5]=q.elements[4],C.__data[6]=q.elements[5],C.__data[7]=0,C.__data[8]=q.elements[6],C.__data[9]=q.elements[7],C.__data[10]=q.elements[8],C.__data[11]=0):(q.toArray(C.__data,V),V+=ee.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,H,C.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function m(w,S,b,U){let T=w.value,A=S+"_"+b;if(U[A]===void 0)return typeof T=="number"||typeof T=="boolean"?U[A]=T:U[A]=T.clone(),!0;{let z=U[A];if(typeof T=="number"||typeof T=="boolean"){if(z!==T)return U[A]=T,!0}else if(z.equals(T)===!1)return z.copy(T),!0}return!1}function g(w){let S=w.uniforms,b=0,U=16;for(let A=0,z=S.length;A<z;A++){let M=Array.isArray(S[A])?S[A]:[S[A]];for(let y=0,C=M.length;y<C;y++){let H=M[y],F=Array.isArray(H.value)?H.value:[H.value];for(let V=0,J=F.length;V<J;V++){let q=F[V],ee=x(q),W=b%U,se=W%ee.boundary,de=W+se;b+=se,de!==0&&U-de<ee.storage&&(b+=U-de),H.__data=new Float32Array(ee.storage/Float32Array.BYTES_PER_ELEMENT),H.__offset=b,b+=ee.storage}}}let T=b%U;return T>0&&(b+=U-T),w.__size=b,w.__cache={},this}function x(w){let S={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(S.boundary=4,S.storage=4):w.isVector2?(S.boundary=8,S.storage=8):w.isVector3||w.isColor?(S.boundary=16,S.storage=12):w.isVector4?(S.boundary=16,S.storage=16):w.isMatrix3?(S.boundary=48,S.storage=48):w.isMatrix4?(S.boundary=64,S.storage=64):w.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",w),S}function p(w){let S=w.target;S.removeEventListener("dispose",p);let b=a.indexOf(S.__bindingPointIndex);a.splice(b,1),i.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function d(){for(let w in s)i.deleteBuffer(s[w]);a=[],s={},r={}}return{bind:l,update:c,dispose:d}}var Hr=class{constructor(e={}){let{canvas:t=sd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reverseDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext!="undefined"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=a;let g=new Uint32Array(4),x=new Int32Array(4),p=null,d=null,w=[],S=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Pt,this.toneMapping=Qn,this.toneMappingExposure=1;let b=this,U=!1,T=0,A=0,z=null,M=-1,y=null,C=new ot,H=new ot,F=null,V=new Be(0),J=0,q=t.width,ee=t.height,W=1,se=null,de=null,we=new ot(0,0,q,ee),Ve=new ot(0,0,q,ee),lt=!1,X=new Vs,te=!1,ye=!1,re=new yt,Ce=new yt,ze=new R,Ge=new ot,_t={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ke=!1;function St(){return z===null?W:1}let D=n;function Kt(_,P){return t.getContext(_,P)}try{let _={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${fl}`),t.addEventListener("webglcontextlost",Z,!1),t.addEventListener("webglcontextrestored",ce,!1),t.addEventListener("webglcontextcreationerror",oe,!1),D===null){let P="webgl2";if(D=Kt(P,_),D===null)throw Kt(P)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(_){throw console.error("THREE.WebGLRenderer: "+_.message),_}let $e,Xe,Te,dt,Ee,E,v,k,Y,K,$,be,ae,fe,je,j,pe,Ae,Pe,me,Ye,Fe,ct,L;function ie(){$e=new xm(D),$e.init(),Fe=new Zg(D,$e),Xe=new um(D,$e,e,Fe),Te=new $g(D,$e),Xe.reverseDepthBuffer&&f&&Te.buffers.depth.setReversed(!0),dt=new ym(D),Ee=new Dg,E=new Yg(D,$e,Te,Ee,Xe,Fe,dt),v=new fm(b),k=new gm(b),Y=new Td(D),ct=new cm(D,Y),K=new vm(D,Y,dt,ct),$=new Mm(D,K,Y,dt),Pe=new bm(D,Xe,E),j=new dm(Ee),be=new Ig(b,v,k,$e,Xe,ct,j),ae=new e0(b,Ee),fe=new Ug,je=new Hg($e),Ae=new lm(b,v,k,Te,$,m,l),pe=new Wg(b,$,Xe),L=new t0(D,dt,Xe,Te),me=new hm(D,$e,dt),Ye=new _m(D,$e,dt),dt.programs=be.programs,b.capabilities=Xe,b.extensions=$e,b.properties=Ee,b.renderLists=fe,b.shadowMap=pe,b.state=Te,b.info=dt}ie();let G=new Qo(b,D);this.xr=G,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let _=$e.get("WEBGL_lose_context");_&&_.loseContext()},this.forceContextRestore=function(){let _=$e.get("WEBGL_lose_context");_&&_.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(_){_!==void 0&&(W=_,this.setSize(q,ee,!1))},this.getSize=function(_){return _.set(q,ee)},this.setSize=function(_,P,O=!0){if(G.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}q=_,ee=P,t.width=Math.floor(_*W),t.height=Math.floor(P*W),O===!0&&(t.style.width=_+"px",t.style.height=P+"px"),this.setViewport(0,0,_,P)},this.getDrawingBufferSize=function(_){return _.set(q*W,ee*W).floor()},this.setDrawingBufferSize=function(_,P,O){q=_,ee=P,W=O,t.width=Math.floor(_*O),t.height=Math.floor(P*O),this.setViewport(0,0,_,P)},this.getCurrentViewport=function(_){return _.copy(C)},this.getViewport=function(_){return _.copy(we)},this.setViewport=function(_,P,O,B){_.isVector4?we.set(_.x,_.y,_.z,_.w):we.set(_,P,O,B),Te.viewport(C.copy(we).multiplyScalar(W).round())},this.getScissor=function(_){return _.copy(Ve)},this.setScissor=function(_,P,O,B){_.isVector4?Ve.set(_.x,_.y,_.z,_.w):Ve.set(_,P,O,B),Te.scissor(H.copy(Ve).multiplyScalar(W).round())},this.getScissorTest=function(){return lt},this.setScissorTest=function(_){Te.setScissorTest(lt=_)},this.setOpaqueSort=function(_){se=_},this.setTransparentSort=function(_){de=_},this.getClearColor=function(_){return _.copy(Ae.getClearColor())},this.setClearColor=function(){Ae.setClearColor.apply(Ae,arguments)},this.getClearAlpha=function(){return Ae.getClearAlpha()},this.setClearAlpha=function(){Ae.setClearAlpha.apply(Ae,arguments)},this.clear=function(_=!0,P=!0,O=!0){let B=0;if(_){let I=!1;if(z!==null){let Q=z.texture.format;I=Q===bl||Q===yl||Q===_l}if(I){let Q=z.texture.type,le=Q===zn||Q===Ei||Q===Fs||Q===rs||Q===xl||Q===vl,xe=Ae.getClearColor(),ve=Ae.getClearAlpha(),De=xe.r,Ne=xe.g,_e=xe.b;le?(g[0]=De,g[1]=Ne,g[2]=_e,g[3]=ve,D.clearBufferuiv(D.COLOR,0,g)):(x[0]=De,x[1]=Ne,x[2]=_e,x[3]=ve,D.clearBufferiv(D.COLOR,0,x))}else B|=D.COLOR_BUFFER_BIT}P&&(B|=D.DEPTH_BUFFER_BIT),O&&(B|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(B)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Z,!1),t.removeEventListener("webglcontextrestored",ce,!1),t.removeEventListener("webglcontextcreationerror",oe,!1),fe.dispose(),je.dispose(),Ee.dispose(),v.dispose(),k.dispose(),$.dispose(),ct.dispose(),L.dispose(),be.dispose(),G.dispose(),G.removeEventListener("sessionstart",Jl),G.removeEventListener("sessionend",Kl),di.stop()};function Z(_){_.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),U=!0}function ce(){console.log("THREE.WebGLRenderer: Context Restored."),U=!1;let _=dt.autoReset,P=pe.enabled,O=pe.autoUpdate,B=pe.needsUpdate,I=pe.type;ie(),dt.autoReset=_,pe.enabled=P,pe.autoUpdate=O,pe.needsUpdate=B,pe.type=I}function oe(_){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",_.statusMessage)}function Ue(_){let P=_.target;P.removeEventListener("dispose",Ue),bt(P)}function bt(_){zt(_),Ee.remove(_)}function zt(_){let P=Ee.get(_).programs;P!==void 0&&(P.forEach(function(O){be.releaseProgram(O)}),_.isShaderMaterial&&be.releaseShaderCache(_))}this.renderBufferDirect=function(_,P,O,B,I,Q){P===null&&(P=_t);let le=I.isMesh&&I.matrixWorld.determinant()<0,xe=eu(_,P,O,B,I);Te.setMaterial(B,le);let ve=O.index,De=1;if(B.wireframe===!0){if(ve=K.getWireframeAttribute(O),ve===void 0)return;De=2}let Ne=O.drawRange,_e=O.attributes.position,et=Ne.start*De,ht=(Ne.start+Ne.count)*De;Q!==null&&(et=Math.max(et,Q.start*De),ht=Math.min(ht,(Q.start+Q.count)*De)),ve!==null?(et=Math.max(et,0),ht=Math.min(ht,ve.count)):_e!=null&&(et=Math.max(et,0),ht=Math.min(ht,_e.count));let ft=ht-et;if(ft<0||ft===1/0)return;ct.setup(I,B,xe,O,ve);let Wt,it=me;if(ve!==null&&(Wt=Y.get(ve),it=Ye,it.setIndex(Wt)),I.isMesh)B.wireframe===!0?(Te.setLineWidth(B.wireframeLinewidth*St()),it.setMode(D.LINES)):it.setMode(D.TRIANGLES);else if(I.isLine){let Me=B.linewidth;Me===void 0&&(Me=1),Te.setLineWidth(Me*St()),I.isLineSegments?it.setMode(D.LINES):I.isLineLoop?it.setMode(D.LINE_LOOP):it.setMode(D.LINE_STRIP)}else I.isPoints?it.setMode(D.POINTS):I.isSprite&&it.setMode(D.TRIANGLES);if(I.isBatchedMesh)if(I._multiDrawInstances!==null)it.renderMultiDrawInstances(I._multiDrawStarts,I._multiDrawCounts,I._multiDrawCount,I._multiDrawInstances);else if($e.get("WEBGL_multi_draw"))it.renderMultiDraw(I._multiDrawStarts,I._multiDrawCounts,I._multiDrawCount);else{let Me=I._multiDrawStarts,Mn=I._multiDrawCounts,st=I._multiDrawCount,an=ve?Y.get(ve).bytesPerElement:1,Ui=Ee.get(B).currentProgram.getUniforms();for(let qt=0;qt<st;qt++)Ui.setValue(D,"_gl_DrawID",qt),it.render(Me[qt]/an,Mn[qt])}else if(I.isInstancedMesh)it.renderInstances(et,ft,I.count);else if(O.isInstancedBufferGeometry){let Me=O._maxInstanceCount!==void 0?O._maxInstanceCount:1/0,Mn=Math.min(O.instanceCount,Me);it.renderInstances(et,ft,Mn)}else it.render(et,ft)};function rt(_,P,O){_.transparent===!0&&_.side===Ln&&_.forceSinglePass===!1?(_.side=kt,_.needsUpdate=!0,tr(_,P,O),_.side=ei,_.needsUpdate=!0,tr(_,P,O),_.side=Ln):tr(_,P,O)}this.compile=function(_,P,O=null){O===null&&(O=_),d=je.get(O),d.init(P),S.push(d),O.traverseVisible(function(I){I.isLight&&I.layers.test(P.layers)&&(d.pushLight(I),I.castShadow&&d.pushShadow(I))}),_!==O&&_.traverseVisible(function(I){I.isLight&&I.layers.test(P.layers)&&(d.pushLight(I),I.castShadow&&d.pushShadow(I))}),d.setupLights();let B=new Set;return _.traverse(function(I){if(!(I.isMesh||I.isPoints||I.isLine||I.isSprite))return;let Q=I.material;if(Q)if(Array.isArray(Q))for(let le=0;le<Q.length;le++){let xe=Q[le];rt(xe,O,I),B.add(xe)}else rt(Q,O,I),B.add(Q)}),S.pop(),d=null,B},this.compileAsync=function(_,P,O=null){let B=this.compile(_,P,O);return new Promise(I=>{function Q(){if(B.forEach(function(le){Ee.get(le).currentProgram.isReady()&&B.delete(le)}),B.size===0){I(_);return}setTimeout(Q,10)}$e.get("KHR_parallel_shader_compile")!==null?Q():setTimeout(Q,10)})};let rn=null;function bn(_){rn&&rn(_)}function Jl(){di.stop()}function Kl(){di.start()}let di=new Lh;di.setAnimationLoop(bn),typeof self!="undefined"&&di.setContext(self),this.setAnimationLoop=function(_){rn=_,G.setAnimationLoop(_),_===null?di.stop():di.start()},G.addEventListener("sessionstart",Jl),G.addEventListener("sessionend",Kl),this.render=function(_,P){if(P!==void 0&&P.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;if(_.matrixWorldAutoUpdate===!0&&_.updateMatrixWorld(),P.parent===null&&P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),G.enabled===!0&&G.isPresenting===!0&&(G.cameraAutoUpdate===!0&&G.updateCamera(P),P=G.getCamera()),_.isScene===!0&&_.onBeforeRender(b,_,P,z),d=je.get(_,S.length),d.init(P),S.push(d),Ce.multiplyMatrices(P.projectionMatrix,P.matrixWorldInverse),X.setFromProjectionMatrix(Ce),ye=this.localClippingEnabled,te=j.init(this.clippingPlanes,ye),p=fe.get(_,w.length),p.init(),w.push(p),G.enabled===!0&&G.isPresenting===!0){let Q=b.xr.getDepthSensingMesh();Q!==null&&ba(Q,P,-1/0,b.sortObjects)}ba(_,P,0,b.sortObjects),p.finish(),b.sortObjects===!0&&p.sort(se,de),Ke=G.enabled===!1||G.isPresenting===!1||G.hasDepthSensing()===!1,Ke&&Ae.addToRenderList(p,_),this.info.render.frame++,te===!0&&j.beginShadows();let O=d.state.shadowsArray;pe.render(O,_,P),te===!0&&j.endShadows(),this.info.autoReset===!0&&this.info.reset();let B=p.opaque,I=p.transmissive;if(d.setupLights(),P.isArrayCamera){let Q=P.cameras;if(I.length>0)for(let le=0,xe=Q.length;le<xe;le++){let ve=Q[le];Ql(B,I,_,ve)}Ke&&Ae.render(_);for(let le=0,xe=Q.length;le<xe;le++){let ve=Q[le];jl(p,_,ve,ve.viewport)}}else I.length>0&&Ql(B,I,_,P),Ke&&Ae.render(_),jl(p,_,P);z!==null&&(E.updateMultisampleRenderTarget(z),E.updateRenderTargetMipmap(z)),_.isScene===!0&&_.onAfterRender(b,_,P),ct.resetDefaultState(),M=-1,y=null,S.pop(),S.length>0?(d=S[S.length-1],te===!0&&j.setGlobalState(b.clippingPlanes,d.state.camera)):d=null,w.pop(),w.length>0?p=w[w.length-1]:p=null};function ba(_,P,O,B){if(_.visible===!1)return;if(_.layers.test(P.layers)){if(_.isGroup)O=_.renderOrder;else if(_.isLOD)_.autoUpdate===!0&&_.update(P);else if(_.isLight)d.pushLight(_),_.castShadow&&d.pushShadow(_);else if(_.isSprite){if(!_.frustumCulled||X.intersectsSprite(_)){B&&Ge.setFromMatrixPosition(_.matrixWorld).applyMatrix4(Ce);let le=$.update(_),xe=_.material;xe.visible&&p.push(_,le,xe,O,Ge.z,null)}}else if((_.isMesh||_.isLine||_.isPoints)&&(!_.frustumCulled||X.intersectsObject(_))){let le=$.update(_),xe=_.material;if(B&&(_.boundingSphere!==void 0?(_.boundingSphere===null&&_.computeBoundingSphere(),Ge.copy(_.boundingSphere.center)):(le.boundingSphere===null&&le.computeBoundingSphere(),Ge.copy(le.boundingSphere.center)),Ge.applyMatrix4(_.matrixWorld).applyMatrix4(Ce)),Array.isArray(xe)){let ve=le.groups;for(let De=0,Ne=ve.length;De<Ne;De++){let _e=ve[De],et=xe[_e.materialIndex];et&&et.visible&&p.push(_,le,et,O,Ge.z,_e)}}else xe.visible&&p.push(_,le,xe,O,Ge.z,null)}}let Q=_.children;for(let le=0,xe=Q.length;le<xe;le++)ba(Q[le],P,O,B)}function jl(_,P,O,B){let I=_.opaque,Q=_.transmissive,le=_.transparent;d.setupLightsView(O),te===!0&&j.setGlobalState(b.clippingPlanes,O),B&&Te.viewport(C.copy(B)),I.length>0&&er(I,P,O),Q.length>0&&er(Q,P,O),le.length>0&&er(le,P,O),Te.buffers.depth.setTest(!0),Te.buffers.depth.setMask(!0),Te.buffers.color.setMask(!0),Te.setPolygonOffset(!1)}function Ql(_,P,O,B){if((O.isScene===!0?O.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[B.id]===void 0&&(d.state.transmissionRenderTarget[B.id]=new Un(1,1,{generateMipmaps:!0,type:$e.has("EXT_color_buffer_half_float")||$e.has("EXT_color_buffer_float")?$s:zn,minFilter:wi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Qe.workingColorSpace}));let Q=d.state.transmissionRenderTarget[B.id],le=B.viewport||C;Q.setSize(le.z,le.w);let xe=b.getRenderTarget();b.setRenderTarget(Q),b.getClearColor(V),J=b.getClearAlpha(),J<1&&b.setClearColor(16777215,.5),b.clear(),Ke&&Ae.render(O);let ve=b.toneMapping;b.toneMapping=Qn;let De=B.viewport;if(B.viewport!==void 0&&(B.viewport=void 0),d.setupLightsView(B),te===!0&&j.setGlobalState(b.clippingPlanes,B),er(_,O,B),E.updateMultisampleRenderTarget(Q),E.updateRenderTargetMipmap(Q),$e.has("WEBGL_multisampled_render_to_texture")===!1){let Ne=!1;for(let _e=0,et=P.length;_e<et;_e++){let ht=P[_e],ft=ht.object,Wt=ht.geometry,it=ht.material,Me=ht.group;if(it.side===Ln&&ft.layers.test(B.layers)){let Mn=it.side;it.side=kt,it.needsUpdate=!0,ec(ft,O,B,Wt,it,Me),it.side=Mn,it.needsUpdate=!0,Ne=!0}}Ne===!0&&(E.updateMultisampleRenderTarget(Q),E.updateRenderTargetMipmap(Q))}b.setRenderTarget(xe),b.setClearColor(V,J),De!==void 0&&(B.viewport=De),b.toneMapping=ve}function er(_,P,O){let B=P.isScene===!0?P.overrideMaterial:null;for(let I=0,Q=_.length;I<Q;I++){let le=_[I],xe=le.object,ve=le.geometry,De=B===null?le.material:B,Ne=le.group;xe.layers.test(O.layers)&&ec(xe,P,O,ve,De,Ne)}}function ec(_,P,O,B,I,Q){_.onBeforeRender(b,P,O,B,I,Q),_.modelViewMatrix.multiplyMatrices(O.matrixWorldInverse,_.matrixWorld),_.normalMatrix.getNormalMatrix(_.modelViewMatrix),I.onBeforeRender(b,P,O,B,_,Q),I.transparent===!0&&I.side===Ln&&I.forceSinglePass===!1?(I.side=kt,I.needsUpdate=!0,b.renderBufferDirect(O,P,B,I,_,Q),I.side=ei,I.needsUpdate=!0,b.renderBufferDirect(O,P,B,I,_,Q),I.side=Ln):b.renderBufferDirect(O,P,B,I,_,Q),_.onAfterRender(b,P,O,B,I,Q)}function tr(_,P,O){P.isScene!==!0&&(P=_t);let B=Ee.get(_),I=d.state.lights,Q=d.state.shadowsArray,le=I.state.version,xe=be.getParameters(_,I.state,Q,P,O),ve=be.getProgramCacheKey(xe),De=B.programs;B.environment=_.isMeshStandardMaterial?P.environment:null,B.fog=P.fog,B.envMap=(_.isMeshStandardMaterial?k:v).get(_.envMap||B.environment),B.envMapRotation=B.environment!==null&&_.envMap===null?P.environmentRotation:_.envMapRotation,De===void 0&&(_.addEventListener("dispose",Ue),De=new Map,B.programs=De);let Ne=De.get(ve);if(Ne!==void 0){if(B.currentProgram===Ne&&B.lightsStateVersion===le)return nc(_,xe),Ne}else xe.uniforms=be.getUniforms(_),_.onBeforeCompile(xe,b),Ne=be.acquireProgram(xe,ve),De.set(ve,Ne),B.uniforms=xe.uniforms;let _e=B.uniforms;return(!_.isShaderMaterial&&!_.isRawShaderMaterial||_.clipping===!0)&&(_e.clippingPlanes=j.uniform),nc(_,xe),B.needsLights=nu(_),B.lightsStateVersion=le,B.needsLights&&(_e.ambientLightColor.value=I.state.ambient,_e.lightProbe.value=I.state.probe,_e.directionalLights.value=I.state.directional,_e.directionalLightShadows.value=I.state.directionalShadow,_e.spotLights.value=I.state.spot,_e.spotLightShadows.value=I.state.spotShadow,_e.rectAreaLights.value=I.state.rectArea,_e.ltc_1.value=I.state.rectAreaLTC1,_e.ltc_2.value=I.state.rectAreaLTC2,_e.pointLights.value=I.state.point,_e.pointLightShadows.value=I.state.pointShadow,_e.hemisphereLights.value=I.state.hemi,_e.directionalShadowMap.value=I.state.directionalShadowMap,_e.directionalShadowMatrix.value=I.state.directionalShadowMatrix,_e.spotShadowMap.value=I.state.spotShadowMap,_e.spotLightMatrix.value=I.state.spotLightMatrix,_e.spotLightMap.value=I.state.spotLightMap,_e.pointShadowMap.value=I.state.pointShadowMap,_e.pointShadowMatrix.value=I.state.pointShadowMatrix),B.currentProgram=Ne,B.uniformsList=null,Ne}function tc(_){if(_.uniformsList===null){let P=_.currentProgram.getUniforms();_.uniformsList=ts.seqWithValue(P.seq,_.uniforms)}return _.uniformsList}function nc(_,P){let O=Ee.get(_);O.outputColorSpace=P.outputColorSpace,O.batching=P.batching,O.batchingColor=P.batchingColor,O.instancing=P.instancing,O.instancingColor=P.instancingColor,O.instancingMorph=P.instancingMorph,O.skinning=P.skinning,O.morphTargets=P.morphTargets,O.morphNormals=P.morphNormals,O.morphColors=P.morphColors,O.morphTargetsCount=P.morphTargetsCount,O.numClippingPlanes=P.numClippingPlanes,O.numIntersection=P.numClipIntersection,O.vertexAlphas=P.vertexAlphas,O.vertexTangents=P.vertexTangents,O.toneMapping=P.toneMapping}function eu(_,P,O,B,I){P.isScene!==!0&&(P=_t),E.resetTextureUnits();let Q=P.fog,le=B.isMeshStandardMaterial?P.environment:null,xe=z===null?b.outputColorSpace:z.isXRRenderTarget===!0?z.texture.colorSpace:ds,ve=(B.isMeshStandardMaterial?k:v).get(B.envMap||le),De=B.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,Ne=!!O.attributes.tangent&&(!!B.normalMap||B.anisotropy>0),_e=!!O.morphAttributes.position,et=!!O.morphAttributes.normal,ht=!!O.morphAttributes.color,ft=Qn;B.toneMapped&&(z===null||z.isXRRenderTarget===!0)&&(ft=b.toneMapping);let Wt=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,it=Wt!==void 0?Wt.length:0,Me=Ee.get(B),Mn=d.state.lights;if(te===!0&&(ye===!0||_!==y)){let jt=_===y&&B.id===M;j.setState(B,_,jt)}let st=!1;B.version===Me.__version?(Me.needsLights&&Me.lightsStateVersion!==Mn.state.version||Me.outputColorSpace!==xe||I.isBatchedMesh&&Me.batching===!1||!I.isBatchedMesh&&Me.batching===!0||I.isBatchedMesh&&Me.batchingColor===!0&&I.colorTexture===null||I.isBatchedMesh&&Me.batchingColor===!1&&I.colorTexture!==null||I.isInstancedMesh&&Me.instancing===!1||!I.isInstancedMesh&&Me.instancing===!0||I.isSkinnedMesh&&Me.skinning===!1||!I.isSkinnedMesh&&Me.skinning===!0||I.isInstancedMesh&&Me.instancingColor===!0&&I.instanceColor===null||I.isInstancedMesh&&Me.instancingColor===!1&&I.instanceColor!==null||I.isInstancedMesh&&Me.instancingMorph===!0&&I.morphTexture===null||I.isInstancedMesh&&Me.instancingMorph===!1&&I.morphTexture!==null||Me.envMap!==ve||B.fog===!0&&Me.fog!==Q||Me.numClippingPlanes!==void 0&&(Me.numClippingPlanes!==j.numPlanes||Me.numIntersection!==j.numIntersection)||Me.vertexAlphas!==De||Me.vertexTangents!==Ne||Me.morphTargets!==_e||Me.morphNormals!==et||Me.morphColors!==ht||Me.toneMapping!==ft||Me.morphTargetsCount!==it)&&(st=!0):(st=!0,Me.__version=B.version);let an=Me.currentProgram;st===!0&&(an=tr(B,P,I));let Ui=!1,qt=!1,Es=!1,pt=an.getUniforms(),pn=Me.uniforms;if(Te.useProgram(an.program)&&(Ui=!0,qt=!0,Es=!0),B.id!==M&&(M=B.id,qt=!0),Ui||y!==_){Te.buffers.depth.getReversed()?(re.copy(_.projectionMatrix),ad(re),od(re),pt.setValue(D,"projectionMatrix",re)):pt.setValue(D,"projectionMatrix",_.projectionMatrix),pt.setValue(D,"viewMatrix",_.matrixWorldInverse);let Gn=pt.map.cameraPosition;Gn!==void 0&&Gn.setValue(D,ze.setFromMatrixPosition(_.matrixWorld)),Xe.logarithmicDepthBuffer&&pt.setValue(D,"logDepthBufFC",2/(Math.log(_.far+1)/Math.LN2)),(B.isMeshPhongMaterial||B.isMeshToonMaterial||B.isMeshLambertMaterial||B.isMeshBasicMaterial||B.isMeshStandardMaterial||B.isShaderMaterial)&&pt.setValue(D,"isOrthographic",_.isOrthographicCamera===!0),y!==_&&(y=_,qt=!0,Es=!0)}if(I.isSkinnedMesh){pt.setOptional(D,I,"bindMatrix"),pt.setOptional(D,I,"bindMatrixInverse");let jt=I.skeleton;jt&&(jt.boneTexture===null&&jt.computeBoneTexture(),pt.setValue(D,"boneTexture",jt.boneTexture,E))}I.isBatchedMesh&&(pt.setOptional(D,I,"batchingTexture"),pt.setValue(D,"batchingTexture",I._matricesTexture,E),pt.setOptional(D,I,"batchingIdTexture"),pt.setValue(D,"batchingIdTexture",I._indirectTexture,E),pt.setOptional(D,I,"batchingColorTexture"),I._colorsTexture!==null&&pt.setValue(D,"batchingColorTexture",I._colorsTexture,E));let Ts=O.morphAttributes;if((Ts.position!==void 0||Ts.normal!==void 0||Ts.color!==void 0)&&Pe.update(I,O,an),(qt||Me.receiveShadow!==I.receiveShadow)&&(Me.receiveShadow=I.receiveShadow,pt.setValue(D,"receiveShadow",I.receiveShadow)),B.isMeshGouraudMaterial&&B.envMap!==null&&(pn.envMap.value=ve,pn.flipEnvMap.value=ve.isCubeTexture&&ve.isRenderTargetTexture===!1?-1:1),B.isMeshStandardMaterial&&B.envMap===null&&P.environment!==null&&(pn.envMapIntensity.value=P.environmentIntensity),qt&&(pt.setValue(D,"toneMappingExposure",b.toneMappingExposure),Me.needsLights&&tu(pn,Es),Q&&B.fog===!0&&ae.refreshFogUniforms(pn,Q),ae.refreshMaterialUniforms(pn,B,W,ee,d.state.transmissionRenderTarget[_.id]),ts.upload(D,tc(Me),pn,E)),B.isShaderMaterial&&B.uniformsNeedUpdate===!0&&(ts.upload(D,tc(Me),pn,E),B.uniformsNeedUpdate=!1),B.isSpriteMaterial&&pt.setValue(D,"center",I.center),pt.setValue(D,"modelViewMatrix",I.modelViewMatrix),pt.setValue(D,"normalMatrix",I.normalMatrix),pt.setValue(D,"modelMatrix",I.matrixWorld),B.isShaderMaterial||B.isRawShaderMaterial){let jt=B.uniformsGroups;for(let Gn=0,Wn=jt.length;Gn<Wn;Gn++){let ic=jt[Gn];L.update(ic,an),L.bind(ic,an)}}return an}function tu(_,P){_.ambientLightColor.needsUpdate=P,_.lightProbe.needsUpdate=P,_.directionalLights.needsUpdate=P,_.directionalLightShadows.needsUpdate=P,_.pointLights.needsUpdate=P,_.pointLightShadows.needsUpdate=P,_.spotLights.needsUpdate=P,_.spotLightShadows.needsUpdate=P,_.rectAreaLights.needsUpdate=P,_.hemisphereLights.needsUpdate=P}function nu(_){return _.isMeshLambertMaterial||_.isMeshToonMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isShadowMaterial||_.isShaderMaterial&&_.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return z},this.setRenderTargetTextures=function(_,P,O){Ee.get(_.texture).__webglTexture=P,Ee.get(_.depthTexture).__webglTexture=O;let B=Ee.get(_);B.__hasExternalTextures=!0,B.__autoAllocateDepthBuffer=O===void 0,B.__autoAllocateDepthBuffer||$e.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),B.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(_,P){let O=Ee.get(_);O.__webglFramebuffer=P,O.__useDefaultFramebuffer=P===void 0},this.setRenderTarget=function(_,P=0,O=0){z=_,T=P,A=O;let B=!0,I=null,Q=!1,le=!1;if(_){let ve=Ee.get(_);if(ve.__useDefaultFramebuffer!==void 0)Te.bindFramebuffer(D.FRAMEBUFFER,null),B=!1;else if(ve.__webglFramebuffer===void 0)E.setupRenderTarget(_);else if(ve.__hasExternalTextures)E.rebindTextures(_,Ee.get(_.texture).__webglTexture,Ee.get(_.depthTexture).__webglTexture);else if(_.depthBuffer){let _e=_.depthTexture;if(ve.__boundDepthTexture!==_e){if(_e!==null&&Ee.has(_e)&&(_.width!==_e.image.width||_.height!==_e.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");E.setupDepthRenderbuffer(_)}}let De=_.texture;(De.isData3DTexture||De.isDataArrayTexture||De.isCompressedArrayTexture)&&(le=!0);let Ne=Ee.get(_).__webglFramebuffer;_.isWebGLCubeRenderTarget?(Array.isArray(Ne[P])?I=Ne[P][O]:I=Ne[P],Q=!0):_.samples>0&&E.useMultisampledRTT(_)===!1?I=Ee.get(_).__webglMultisampledFramebuffer:Array.isArray(Ne)?I=Ne[O]:I=Ne,C.copy(_.viewport),H.copy(_.scissor),F=_.scissorTest}else C.copy(we).multiplyScalar(W).floor(),H.copy(Ve).multiplyScalar(W).floor(),F=lt;if(Te.bindFramebuffer(D.FRAMEBUFFER,I)&&B&&Te.drawBuffers(_,I),Te.viewport(C),Te.scissor(H),Te.setScissorTest(F),Q){let ve=Ee.get(_.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+P,ve.__webglTexture,O)}else if(le){let ve=Ee.get(_.texture),De=P||0;D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,ve.__webglTexture,O||0,De)}M=-1},this.readRenderTargetPixels=function(_,P,O,B,I,Q,le){if(!(_&&_.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let xe=Ee.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget&&le!==void 0&&(xe=xe[le]),xe){Te.bindFramebuffer(D.FRAMEBUFFER,xe);try{let ve=_.texture,De=ve.format,Ne=ve.type;if(!Xe.textureFormatReadable(De)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Xe.textureTypeReadable(Ne)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}P>=0&&P<=_.width-B&&O>=0&&O<=_.height-I&&D.readPixels(P,O,B,I,Fe.convert(De),Fe.convert(Ne),Q)}finally{let ve=z!==null?Ee.get(z).__webglFramebuffer:null;Te.bindFramebuffer(D.FRAMEBUFFER,ve)}}},this.readRenderTargetPixelsAsync=async function(_,P,O,B,I,Q,le){if(!(_&&_.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let xe=Ee.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget&&le!==void 0&&(xe=xe[le]),xe){let ve=_.texture,De=ve.format,Ne=ve.type;if(!Xe.textureFormatReadable(De))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Xe.textureTypeReadable(Ne))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(P>=0&&P<=_.width-B&&O>=0&&O<=_.height-I){Te.bindFramebuffer(D.FRAMEBUFFER,xe);let _e=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,_e),D.bufferData(D.PIXEL_PACK_BUFFER,Q.byteLength,D.STREAM_READ),D.readPixels(P,O,B,I,Fe.convert(De),Fe.convert(Ne),0);let et=z!==null?Ee.get(z).__webglFramebuffer:null;Te.bindFramebuffer(D.FRAMEBUFFER,et);let ht=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await rd(D,ht,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,_e),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,Q),D.deleteBuffer(_e),D.deleteSync(ht),Q}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(_,P=null,O=0){_.isTexture!==!0&&(Is("WebGLRenderer: copyFramebufferToTexture function signature has changed."),P=arguments[0]||null,_=arguments[1]);let B=Math.pow(2,-O),I=Math.floor(_.image.width*B),Q=Math.floor(_.image.height*B),le=P!==null?P.x:0,xe=P!==null?P.y:0;E.setTexture2D(_,0),D.copyTexSubImage2D(D.TEXTURE_2D,O,0,0,le,xe,I,Q),Te.unbindTexture()},this.copyTextureToTexture=function(_,P,O=null,B=null,I=0){_.isTexture!==!0&&(Is("WebGLRenderer: copyTextureToTexture function signature has changed."),B=arguments[0]||null,_=arguments[1],P=arguments[2],I=arguments[3]||0,O=null);let Q,le,xe,ve,De,Ne,_e,et,ht,ft=_.isCompressedTexture?_.mipmaps[I]:_.image;O!==null?(Q=O.max.x-O.min.x,le=O.max.y-O.min.y,xe=O.isBox3?O.max.z-O.min.z:1,ve=O.min.x,De=O.min.y,Ne=O.isBox3?O.min.z:0):(Q=ft.width,le=ft.height,xe=ft.depth||1,ve=0,De=0,Ne=0),B!==null?(_e=B.x,et=B.y,ht=B.z):(_e=0,et=0,ht=0);let Wt=Fe.convert(P.format),it=Fe.convert(P.type),Me;P.isData3DTexture?(E.setTexture3D(P,0),Me=D.TEXTURE_3D):P.isDataArrayTexture||P.isCompressedArrayTexture?(E.setTexture2DArray(P,0),Me=D.TEXTURE_2D_ARRAY):(E.setTexture2D(P,0),Me=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,P.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,P.unpackAlignment);let Mn=D.getParameter(D.UNPACK_ROW_LENGTH),st=D.getParameter(D.UNPACK_IMAGE_HEIGHT),an=D.getParameter(D.UNPACK_SKIP_PIXELS),Ui=D.getParameter(D.UNPACK_SKIP_ROWS),qt=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,ft.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,ft.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,ve),D.pixelStorei(D.UNPACK_SKIP_ROWS,De),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Ne);let Es=_.isDataArrayTexture||_.isData3DTexture,pt=P.isDataArrayTexture||P.isData3DTexture;if(_.isRenderTargetTexture||_.isDepthTexture){let pn=Ee.get(_),Ts=Ee.get(P),jt=Ee.get(pn.__renderTarget),Gn=Ee.get(Ts.__renderTarget);Te.bindFramebuffer(D.READ_FRAMEBUFFER,jt.__webglFramebuffer),Te.bindFramebuffer(D.DRAW_FRAMEBUFFER,Gn.__webglFramebuffer);for(let Wn=0;Wn<xe;Wn++)Es&&D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Ee.get(_).__webglTexture,I,Ne+Wn),_.isDepthTexture?(pt&&D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Ee.get(P).__webglTexture,I,ht+Wn),D.blitFramebuffer(ve,De,Q,le,_e,et,Q,le,D.DEPTH_BUFFER_BIT,D.NEAREST)):pt?D.copyTexSubImage3D(Me,I,_e,et,ht+Wn,ve,De,Q,le):D.copyTexSubImage2D(Me,I,_e,et,ht+Wn,ve,De,Q,le);Te.bindFramebuffer(D.READ_FRAMEBUFFER,null),Te.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else pt?_.isDataTexture||_.isData3DTexture?D.texSubImage3D(Me,I,_e,et,ht,Q,le,xe,Wt,it,ft.data):P.isCompressedArrayTexture?D.compressedTexSubImage3D(Me,I,_e,et,ht,Q,le,xe,Wt,ft.data):D.texSubImage3D(Me,I,_e,et,ht,Q,le,xe,Wt,it,ft):_.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,I,_e,et,Q,le,Wt,it,ft.data):_.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,I,_e,et,ft.width,ft.height,Wt,ft.data):D.texSubImage2D(D.TEXTURE_2D,I,_e,et,Q,le,Wt,it,ft);D.pixelStorei(D.UNPACK_ROW_LENGTH,Mn),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,st),D.pixelStorei(D.UNPACK_SKIP_PIXELS,an),D.pixelStorei(D.UNPACK_SKIP_ROWS,Ui),D.pixelStorei(D.UNPACK_SKIP_IMAGES,qt),I===0&&P.generateMipmaps&&D.generateMipmap(Me),Te.unbindTexture()},this.copyTextureToTexture3D=function(_,P,O=null,B=null,I=0){return _.isTexture!==!0&&(Is("WebGLRenderer: copyTextureToTexture3D function signature has changed."),O=arguments[0]||null,B=arguments[1]||null,_=arguments[2],P=arguments[3],I=arguments[4]||0),Is('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(_,P,O,B,I)},this.initRenderTarget=function(_){Ee.get(_).__webglFramebuffer===void 0&&E.setupRenderTarget(_)},this.initTexture=function(_){_.isCubeTexture?E.setTextureCube(_,0):_.isData3DTexture?E.setTexture3D(_,0):_.isDataArrayTexture||_.isCompressedArrayTexture?E.setTexture2DArray(_,0):E.setTexture2D(_,0),Te.unbindTexture()},this.resetState=function(){T=0,A=0,z=null,Te.reset(),ct.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return In}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=Qe._getDrawingBufferColorSpace(e),t.unpackColorSpace=Qe._getUnpackColorSpace()}};var Vr=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Be(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},cs=class extends Gt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new xn,this.environmentIntensity=1,this.environmentRotation=new xn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var ii=class extends Yt{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Gr=class i extends tn{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],l=[],c=new R,u=new We;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let h=0,f=3;h<=t;h++,f+=3){let m=n+h/t*s;c.x=e*Math.cos(m),c.y=e*Math.sin(m),a.push(c.x,c.y,c.z),o.push(0,0,1),u.x=(a[f]/e+1)/2,u.y=(a[f+1]/e+1)/2,l.push(u.x,u.y)}for(let h=1;h<=t;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new xt(a,3)),this.setAttribute("normal",new xt(o,3)),this.setAttribute("uv",new xt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Nn=class i extends tn{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],h=[],f=[],m=[],g=0,x=[],p=n/2,d=0;w(),a===!1&&(e>0&&S(!0),t>0&&S(!1)),this.setIndex(u),this.setAttribute("position",new xt(h,3)),this.setAttribute("normal",new xt(f,3)),this.setAttribute("uv",new xt(m,2));function w(){let b=new R,U=new R,T=0,A=(t-e)/n;for(let z=0;z<=r;z++){let M=[],y=z/r,C=y*(t-e)+e;for(let H=0;H<=s;H++){let F=H/s,V=F*l+o,J=Math.sin(V),q=Math.cos(V);U.x=C*J,U.y=-y*n+p,U.z=C*q,h.push(U.x,U.y,U.z),b.set(J,A,q).normalize(),f.push(b.x,b.y,b.z),m.push(F,1-y),M.push(g++)}x.push(M)}for(let z=0;z<s;z++)for(let M=0;M<r;M++){let y=x[M][z],C=x[M+1][z],H=x[M+1][z+1],F=x[M][z+1];(e>0||M!==0)&&(u.push(y,C,F),T+=3),(t>0||M!==r-1)&&(u.push(C,H,F),T+=3)}c.addGroup(d,T,0),d+=T}function S(b){let U=g,T=new We,A=new R,z=0,M=b===!0?e:t,y=b===!0?1:-1;for(let H=1;H<=s;H++)h.push(0,p*y,0),f.push(0,y,0),m.push(.5,.5),g++;let C=g;for(let H=0;H<=s;H++){let V=H/s*l+o,J=Math.cos(V),q=Math.sin(V);A.x=M*q,A.y=p*y,A.z=M*J,h.push(A.x,A.y,A.z),f.push(0,y,0),T.x=J*.5+.5,T.y=q*.5*y+.5,m.push(T.x,T.y),g++}for(let H=0;H<s;H++){let F=U+H,V=C+H;b===!0?u.push(V,V+1,F):u.push(V+1,V,F),z+=3}c.addGroup(d,z,b===!0?1:2),d+=z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Wr=class i extends Nn{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var qr=class i extends tn{constructor(e=.5,t=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],l=[],c=[],u=[],h=e,f=(t-e)/s,m=new R,g=new We;for(let x=0;x<=s;x++){for(let p=0;p<=n;p++){let d=r+p/n*a;m.x=h*Math.cos(d),m.y=h*Math.sin(d),l.push(m.x,m.y,m.z),c.push(0,0,1),g.x=(m.x/t+1)/2,g.y=(m.y/t+1)/2,u.push(g.x,g.y)}h+=f}for(let x=0;x<s;x++){let p=x*(n+1);for(let d=0;d<n;d++){let w=d+p,S=w,b=w+n+1,U=w+n+2,T=w+1;o.push(S,b,T),o.push(b,U,T)}}this.setIndex(o),this.setAttribute("position",new xt(l,3)),this.setAttribute("normal",new xt(c,3)),this.setAttribute("uv",new xt(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var Gs=class i extends tn{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,u=[],h=new R,f=new R,m=[],g=[],x=[],p=[];for(let d=0;d<=n;d++){let w=[],S=d/n,b=0;d===0&&a===0?b=.5/t:d===n&&l===Math.PI&&(b=-.5/t);for(let U=0;U<=t;U++){let T=U/t;h.x=-e*Math.cos(s+T*r)*Math.sin(a+S*o),h.y=e*Math.cos(a+S*o),h.z=e*Math.sin(s+T*r)*Math.sin(a+S*o),g.push(h.x,h.y,h.z),f.copy(h).normalize(),x.push(f.x,f.y,f.z),p.push(T+b,1-S),w.push(c++)}u.push(w)}for(let d=0;d<n;d++)for(let w=0;w<t;w++){let S=u[d][w+1],b=u[d][w],U=u[d+1][w],T=u[d+1][w+1];(d!==0||a>0)&&m.push(S,b,T),(d!==n-1||l<Math.PI)&&m.push(b,U,T)}this.setIndex(m),this.setAttribute("position",new xt(g,3)),this.setAttribute("normal",new xt(x,3)),this.setAttribute("uv",new xt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Ws=class i extends tn{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let a=[],o=[],l=[],c=[],u=new R,h=new R,f=new R;for(let m=0;m<=n;m++)for(let g=0;g<=s;g++){let x=g/s*r,p=m/n*Math.PI*2;h.x=(e+t*Math.cos(p))*Math.cos(x),h.y=(e+t*Math.cos(p))*Math.sin(x),h.z=t*Math.sin(p),o.push(h.x,h.y,h.z),u.x=e*Math.cos(x),u.y=e*Math.sin(x),f.subVectors(h,u).normalize(),l.push(f.x,f.y,f.z),c.push(g/s),c.push(m/n)}for(let m=1;m<=n;m++)for(let g=1;g<=s;g++){let x=(s+1)*m+g-1,p=(s+1)*(m-1)+g-1,d=(s+1)*(m-1)+g,w=(s+1)*m+g;a.push(x,p,w),a.push(p,d,w)}this.setIndex(a),this.setAttribute("position",new xt(o,3)),this.setAttribute("normal",new xt(l,3)),this.setAttribute("uv",new xt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Zt=class extends Ti{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Be(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Be(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=wh,this.normalScale=new We(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};function Sr(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function n0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var hs=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},el=class extends hs{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:lc,endingEnd:lc}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case cc:r=e,o=2*t-n;break;case hc:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case cc:a=e,l=2*n-t;break;case hc:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,m=this._weightNext,g=(n-t)/(s-t),x=g*g,p=x*g,d=-f*p+2*f*x-f*g,w=(1+f)*p+(-1.5-2*f)*x+(-.5+f)*g+1,S=(-1-m)*p+(1.5+m)*x+.5*g,b=m*p-m*x;for(let U=0;U!==o;++U)r[U]=d*a[u+U]+w*a[c+U]+S*a[l+U]+b*a[h+U];return r}},tl=class extends hs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=(n-t)/(s-t),h=1-u;for(let f=0;f!==o;++f)r[f]=a[c+f]*h+a[l+f]*u;return r}},nl=class extends hs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},dn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Sr(t,this.TimeBufferType),this.values=Sr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Sr(e.times,Array),values:Sr(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new nl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new tl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new el(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Cr:t=this.InterpolantFactoryMethodDiscrete;break;case ko:t=this.InterpolantFactoryMethodLinear;break;case Sa:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Cr;case this.InterpolantFactoryMethodLinear:return ko;case this.InterpolantFactoryMethodSmooth:return Sa}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&n0(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Sa,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],u=e[o+1];if(c!==u&&(o!==1||c!==e[0]))if(s)l=!0;else{let h=o*n,f=h-n,m=h+n;for(let g=0;g!==n;++g){let x=t[h+g];if(x!==t[f+g]||x!==t[m+g]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let h=o*n,f=a*n;for(let m=0;m!==n;++m)t[f+m]=t[h+m]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};dn.prototype.TimeBufferType=Float32Array;dn.prototype.ValueBufferType=Float32Array;dn.prototype.DefaultInterpolation=ko;var Ai=class extends dn{constructor(e,t,n){super(e,t,n)}};Ai.prototype.ValueTypeName="bool";Ai.prototype.ValueBufferType=Array;Ai.prototype.DefaultInterpolation=Cr;Ai.prototype.InterpolantFactoryMethodLinear=void 0;Ai.prototype.InterpolantFactoryMethodSmooth=void 0;var il=class extends dn{};il.prototype.ValueTypeName="color";var sl=class extends dn{};sl.prototype.ValueTypeName="number";var rl=class extends hs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let u=c+o;c!==u;c+=4)ni.slerpFlat(r,0,a,c-o,a,c,l);return r}},$r=class extends dn{InterpolantFactoryMethodLinear(e){return new rl(this.times,this.values,this.getValueSize(),e)}};$r.prototype.ValueTypeName="quaternion";$r.prototype.InterpolantFactoryMethodSmooth=void 0;var Ri=class extends dn{constructor(e,t,n){super(e,t,n)}};Ri.prototype.ValueTypeName="string";Ri.prototype.ValueBufferType=Array;Ri.prototype.DefaultInterpolation=Cr;Ri.prototype.InterpolantFactoryMethodLinear=void 0;Ri.prototype.InterpolantFactoryMethodSmooth=void 0;var al=class extends dn{};al.prototype.ValueTypeName="vector";var ol=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=c.length;h<f;h+=2){let m=c[h],g=c[h+1];if(m.global&&(m.lastIndex=0),m.test(u))return g}return null}}},i0=new ol,ll=class{constructor(e){this.manager=e!==void 0?e:i0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};ll.DEFAULT_MATERIAL_NAME="__DEFAULT";var qs=class extends Gt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Be(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Xr=class extends qs{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Gt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Be(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Ja=new yt,rh=new R,ah=new R,Yr=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new We(512,512),this.map=null,this.mapPass=null,this.matrix=new yt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Vs,this._frameExtents=new We(1,1),this._viewportCount=1,this._viewports=[new ot(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;rh.setFromMatrixPosition(e.matrixWorld),t.position.copy(rh),ah.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(ah),t.updateMatrixWorld(),Ja.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ja),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ja)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var oh=new yt,Ps=new R,Ka=new R,cl=class extends Yr{constructor(){super(new It(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new We(4,2),this._viewportCount=6,this._viewports=[new ot(2,1,1,1),new ot(0,1,1,1),new ot(3,1,1,1),new ot(1,1,1,1),new ot(3,0,1,1),new ot(1,0,1,1)],this._cubeDirections=[new R(1,0,0),new R(-1,0,0),new R(0,0,1),new R(0,0,-1),new R(0,1,0),new R(0,-1,0)],this._cubeUps=[new R(0,1,0),new R(0,1,0),new R(0,1,0),new R(0,1,0),new R(0,0,1),new R(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Ps.setFromMatrixPosition(e.matrixWorld),n.position.copy(Ps),Ka.copy(n.position),Ka.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Ka),n.updateMatrixWorld(),s.makeTranslation(-Ps.x,-Ps.y,-Ps.z),oh.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(oh)}},us=class extends qs{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new cl}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},hl=class extends Yr{constructor(){super(new Or(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Zr=class extends qs{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Gt.DEFAULT_UP),this.updateMatrix(),this.target=new Gt,this.shadow=new hl}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Jr=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=lh(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=lh();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};function lh(){return performance.now()}var wl="\\[\\]\\.:\\/",s0=new RegExp("["+wl+"]","g"),El="[^"+wl+"]",r0="[^"+wl.replace("\\.","")+"]",a0=/((?:WC+[\/:])*)/.source.replace("WC",El),o0=/(WCOD+)?/.source.replace("WCOD",r0),l0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",El),c0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",El),h0=new RegExp("^"+a0+o0+l0+c0+"$"),u0=["material","materials","bones","map"],ul=class{constructor(e,t,n){let s=n||gt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},gt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(s0,"")}static parseTrackName(e){let t=h0.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);u0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};gt.Composite=ul;gt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};gt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};gt.prototype.GetterByBindingType=[gt.prototype._getValue_direct,gt.prototype._getValue_array,gt.prototype._getValue_arrayElement,gt.prototype._getValue_toArray];gt.prototype.SetterByBindingTypeAndVersioning=[[gt.prototype._setValue_direct,gt.prototype._setValue_direct_setNeedsUpdate,gt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[gt.prototype._setValue_array,gt.prototype._setValue_array_setNeedsUpdate,gt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[gt.prototype._setValue_arrayElement,gt.prototype._setValue_arrayElement_setNeedsUpdate,gt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[gt.prototype._setValue_fromArray,gt.prototype._setValue_fromArray_setNeedsUpdate,gt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var b0=new Float32Array(1);var ch=new yt,Kr=class{constructor(e,t,n=0,s=1/0){this.ray=new zr(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Hs,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return ch.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(ch),this}intersectObject(e,t=!0,n=[]){return dl(e,this,n,t),n.sort(hh),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)dl(e[s],this,n,t);return n.sort(hh),n}};function hh(i,e){return i.distance-e.distance}function dl(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)dl(r[a],e,t,!0)}}typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:fl}}));typeof window!="undefined"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=fl);var ta=class extends cs{constructor(){super();let e=new tt;e.deleteAttribute("uv");let t=new Zt({side:kt}),n=new Zt,s=new us(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new he(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let a=new he(e,n);a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),this.add(a);let o=new he(e,n);o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),this.add(o);let l=new he(e,n);l.position.set(6.167,.857,7.803),l.rotation.set(0,.561,0),l.scale.set(3.927,6.285,3.687),this.add(l);let c=new he(e,n);c.position.set(-2.017,.018,6.124),c.rotation.set(0,.333,0),c.scale.set(2.002,4.566,2.064),this.add(c);let u=new he(e,n);u.position.set(2.291,-.756,-2.621),u.rotation.set(0,-.286,0),u.scale.set(1.546,1.552,1.496),this.add(u);let h=new he(e,n);h.position.set(-2.193,-.369,-5.547),h.rotation.set(0,.516,0),h.scale.set(3.875,3.487,2.986),this.add(h);let f=new he(e,ms(50));f.position.set(-16.116,14.37,8.208),f.scale.set(.1,2.428,2.739),this.add(f);let m=new he(e,ms(50));m.position.set(-16.109,18.021,-8.207),m.scale.set(.1,2.425,2.751),this.add(m);let g=new he(e,ms(17));g.position.set(14.904,12.198,-1.832),g.scale.set(.15,4.265,6.331),this.add(g);let x=new he(e,ms(43));x.position.set(-.462,8.89,14.52),x.scale.set(4.38,5.441,.088),this.add(x);let p=new he(e,ms(20));p.position.set(3.235,11.486,-12.541),p.scale.set(2.5,2,.1),this.add(p);let d=new he(e,ms(100));d.position.set(0,20,0),d.scale.set(1,.1,1),this.add(d)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function ms(i){let e=new At;return e.color.setScalar(i),e}var Uh="0.2.1";var ut=8,Ie=9,qe=21,si=9.65,_n=.55,ia=7.45,Nh=8,Tl=7.6,Al=19.2,Ze={yellow:15906565,steel:9278619,dark:2830390,black:1447963,red:12986408,blue:2056127,orange:16742938,white:16053488,rail:5988712};function kn(i,{w:e=512,h:t=256,bg:n="#fbfaf7",fg:s="#16181b",border:r="#16181b",font:a="Barlow Condensed, Arial Narrow, sans-serif",sizes:o=null}={}){let l=document.createElement("canvas");l.width=e,l.height=t;let c=l.getContext("2d");c.fillStyle=n,c.fillRect(0,0,e,t),r&&(c.strokeStyle=r,c.lineWidth=Math.max(6,e/60),c.strokeRect(c.lineWidth/2,c.lineWidth/2,e-c.lineWidth,t-c.lineWidth)),c.fillStyle=s,c.textAlign="center",c.textBaseline="middle";let u=i.length;i.forEach((f,m)=>{let g=o?o[m]:t/(u+.8);c.font=`700 ${g}px ${a}`,c.fillText(f,e/2,t/(u+1)*(m+1)+0)});let h=new ii(l);return h.userData.lines=i,h.colorSpace=Pt,h.anisotropy=4,h}var na=class{constructor(e){this.scene=e,this.parts={},this.root=new Mt,e.add(this.root),this.buildRunway(),this.buildBridge(),this.buildTrolley(),this.buildHook(),this.buildPendant(),this.ropes=[];for(let n=0;n<4;n++){let s=new he(new Nn(.014,.014,1,6),this.mat(Ze.steel,"cable",{metalness:.8,roughness:.35}));s.castShadow=!0,this.scene.add(s),this.reg("cable",s),this.ropes.push(s)}let t=this.spot=new he(new Gr(.32,32),new At({color:2784255,transparent:!0,opacity:.55,depthWrite:!1}));t.rotation.x=-Math.PI/2,t.position.y=.025,e.add(t),this.reg("gyrophare",t),this.state={x:0,z:0,hookY:5,swingX:0,swingZ:0},this.beaconOn=!1,this.update(this.state,0)}mat(e,t,n={}){var s,r,a,o;return new Zt({color:e,roughness:(s=n.roughness)!=null?s:.55,metalness:(r=n.metalness)!=null?r:.35,map:n.map||null,transparent:!!n.transparent,emissive:(a=n.emissive)!=null?a:0,emissiveIntensity:(o=n.ei)!=null?o:1})}reg(e,...t){(this.parts[e]=this.parts[e]||[]).push(...t)}box(e,t,n,s,r,a,o=0,l=0,c=0,u={}){let h=new he(new tt(e,t,n),this.mat(s,r,u));return h.position.set(o,l,c),h.castShadow=u.shadow!==!1,h.receiveShadow=!0,a.add(h),r&&this.reg(r,h),h}cyl(e,t,n,s,r,a,o,l,c="y",u={}){var f;let h=new he(new Nn((f=u.r2)!=null?f:e,e,t,u.seg||20),this.mat(n,s,u));return c==="x"&&(h.rotation.z=Math.PI/2),c==="z"&&(h.rotation.x=Math.PI/2),h.position.set(a,o,l),h.castShadow=!0,h.receiveShadow=!0,r.add(h),s&&this.reg(s,h),h}label(e,t,n,s,r,a,o,l=0,c=null){let u=new he(new Et(n,s),new Zt({map:t,roughness:.7,metalness:0}));return u.position.set(r,a,o),u.rotation.y=l,e.add(u),c&&this.reg(c,u),u}buildRunway(){let e=this.runway=new Mt;this.root.add(e);for(let t of[-1,1]){this.box(2*qe+1.2,.55,.36,Ze.dark,"chemin",e,0,ut-.43,t*Ie),this.box(2*qe+1.2,.12,.08,Ze.rail,"chemin",e,0,ut-.08,t*Ie,{metalness:.8,roughness:.3});for(let n of[-1,1])this.box(.25,.4,.4,Ze.red,"butoirs",e,n*(qe+.3),ut+.1,t*Ie)}for(let t=0;t<3;t++)this.box(2*qe,.03,.03,t===0?14263296:Ze.red,"collecteur",e,0,ut-.85-t*.09,-Ie-.32,{shadow:!1});for(let t=-qe;t<=qe;t+=3)this.box(.04,.3,.3,Ze.dark,"collecteur",e,t,ut-.9,-Ie-.2,{shadow:!1})}buildBridge(){let e=this.bridge=new Mt;this.root.add(e);for(let o of[-1,1])this.box(.36,1,2*Ie+.4,Ze.yellow,"poutre",e,o*.56,ut+.8,0),this.box(.08,.08,2*Ie-.2,Ze.rail,"poutre",e,o*.56,ut+1.34,0,{metalness:.8});for(let o of[-1,1]){this.box(3.2,.5,.42,Ze.yellow,"sommier",e,0,ut+.38,o*Ie),this.box(3.2,.08,.5,Ze.dark,"sommier",e,0,ut+.66,o*Ie);for(let l of[-1,1])this.cyl(.2,.12,Ze.dark,"galets",e,l*1.2,ut+.2,o*Ie,"z",{metalness:.7}),this.cyl(.11,.3,Ze.black,"butoirs",e,l*1.75,ut+.38,o*Ie,"x",{roughness:.9,metalness:0});this.cyl(.13,.35,4026293,"galets",e,.9,ut+.4,o*(Ie-.42),"z")}let t=kn(["CHARGE NOMINALE","5 t"],{w:512,h:300,sizes:[44,150]});for(let o of[-1,1])this.label(e,t,1.5,.88,o*.745,ut+.8,0,o>0?Math.PI/2:-Math.PI/2,"plaque");let n=(o,l=384)=>kn([o],{w:l,h:256,bg:"#16181b",fg:"#f2b705",border:"#f2b705",sizes:[150]}),s={Er:n("E \u2192"),El:n("\u2190 E"),Or:n("O \u2192"),Ol:n("\u2190 O")};this.label(e,s.El,1.2,.8,.745,ut+.8,6.5,Math.PI/2,"marques"),this.label(e,s.Or,1.2,.8,.745,ut+.8,-6.5,Math.PI/2,"marques"),this.label(e,s.Er,1.2,.8,-.745,ut+.8,6.5,-Math.PI/2,"marques"),this.label(e,s.Ol,1.2,.8,-.745,ut+.8,-6.5,-Math.PI/2,"marques");let r=n("N",256),a=n("S",256);for(let o of[-1,1])this.label(e,r,.42,.42,1.56,ut+.92,o*Ie,Math.PI/2,"marques"),this.label(e,a,.42,.42,-1.56,ut+.92,o*Ie,-Math.PI/2,"marques");this.cyl(.07,.2,Ze.red,"klaxon",e,-.9,ut+.75,Ie-.2,"x",{r2:.13}),this.festoon=[];for(let o=0;o<7;o++){let l=new Mt;this.box(.12,.08,.14,Ze.dark,"feston",l,0,0,0);let c=new he(new Ws(.3,.025,6,20,Math.PI),this.mat(Ze.black,"feston",{roughness:.9,metalness:0}));c.rotation.z=Math.PI,c.rotation.y=Math.PI/2,c.position.set(0,-.02,.3),l.add(c),this.reg("feston",c),l.position.set(-.85,ut+1.25,0),e.add(l),this.festoon.push(l)}this.box(.03,.03,2*Ie,Ze.dark,"feston",e,-.85,ut+1.31,0)}buildTrolley(){let e=this.trolley=new Mt;this.bridge.add(e);let t=ut+1.38;this.box(1.7,.16,1.5,Ze.yellow,"chariot",e,0,t+.1,0);for(let n of[-1,1])for(let s of[-1,1])this.cyl(.11,.08,Ze.dark,"chariot",e,n*.56,t+.04,s*.55,"x");this.drum=this.cyl(.25,.95,10133928,"tambour",e,0,t+.5,0,"z",{metalness:.75,roughness:.3});for(let n=-4;n<=4;n++)this.cyl(.255,.012,6054505,"tambour",e,0,t+.5,n*.1,"z",{metalness:.7});this.cyl(.21,.55,4026293,"palan",e,0,t+.5,.82,"z"),this.box(.5,.5,.25,Ze.dark,"palan",e,0,t+.45,-.68),this.cyl(.16,.12,7024431,"palan",e,0,t+.5,1.13,"z");for(let n of[-1,1])this.box(.6,.55,.06,Ze.yellow,"palan",e,0,t+.43,n*.5);this.box(.16,.16,.12,Ze.red,"fdc",e,.42,t+.28,-.3),this.fdcArm=this.box(.03,.03,.4,Ze.dark,"fdc",e,.42,t+.17,-.1),this.box(.08,.08,.08,Ze.dark,"fdc",e,.42,t+.08,.1),this.beacon=this.cyl(.08,.14,Ze.orange,"gyrophare",e,-.6,t+.28,.55,"y",{emissive:0,transparent:!0}),this.beaconLight=new us(16747050,0,6),this.beaconLight.position.set(-.6,t+.45,.55),e.add(this.beaconLight),this.pivotY=si}buildHook(){let e=this.hookBlock=new Mt;this.scene.add(e),this.box(.5,.42,.26,Ze.yellow,"bloc",e,0,_n,0);for(let n of[-.12,.12])this.cyl(.17,.05,10133928,"bloc",e,n,_n+.08,0,"x",{metalness:.7});this.box(.3,.05,.14,Ze.dark,"bloc",e,0,_n-.24,0),this.cyl(.035,.22,Ze.dark,"crochet",e,0,.2,0,"y",{metalness:.6});let t=new he(new Ws(.11,.04,10,24,Math.PI*1.45),this.mat(Ze.dark,"crochet",{metalness:.6,roughness:.35}));t.position.set(0,.1,0),t.rotation.z=Math.PI*.78,t.castShadow=!0,e.add(t),this.reg("crochet",t),this.latch=this.box(.018,.16,.05,Ze.yellow,"linguet",e,.075,.13,0),this.latch.rotation.z=-.55}buildPendant(){let e=this.pendant=new Mt;this.trolley.add(e);let t=ut+1.3,n=1.35;this.pendantCable=this.cyl(.012,t-n,Ze.black,"boite",e,0,(t+n)/2,0,"y",{roughness:.9,metalness:0}),this.pendantBox=this.box(.16,.42,.1,Ze.yellow,"boite",e,0,n-.2,0),this.cyl(.04,.04,Ze.red,"urgence",e,0,n-.06,.06,"z",{r2:.045});let s=[["\u25B2","\u25BC"],["N","S"],["O","E"],["MARCHE","KLAXON"]],r=[["up","down"],["n","s"],["o","e"],["on","horn"]];this.pendantButtons={},s.forEach((a,o)=>a.forEach((l,c)=>{let u=c?1:-1,h=kn([l],{w:128,h:128,bg:o===3&&!c?"#1f7a45":"#16181b",fg:"#f2f2f2",border:null,sizes:[o===3?27:96]}),f=Array.from({length:6},(g,x)=>new Zt(x===4?{map:h,roughness:.6}:{color:Ze.black,roughness:.6})),m=new he(new tt(.045,.045,.02),f);m.position.set(u*.035,n-.15-o*.065,.055),e.add(m),this.reg("boite",m),this.pendantButtons[r[o][c]]=m})),e.position.set(1,0,.75),e.rotation.y=-Math.PI/2}addDisconnect(e,t,n,s=0){let r=new Mt;this.box(.5,.7,.22,10133670,"sectionneur",r,0,0,0);let a=this.box(.06,.32,.06,Ze.red,"sectionneur",r,.29,.05,0);a.rotation.z=.3,this.box(.3,.16,.01,16513783,"sectionneur",r,0,.18,.115,{map:kn(["SECTIONNEUR","PONT ROULANT"],{w:256,h:128,sizes:[36,30]})}),r.position.set(t,1.5,n),r.rotation.y=s,e.add(r)}update(e,t){this.state=e,this.bridge.position.x=e.x,this.trolley.position.z=e.z;let n=Math.max(.3,si-(e.hookY+_n+.2)),s=e.x+Math.sin(e.swingX)*n,r=e.z+Math.sin(e.swingZ)*n,a=si-Math.cos(e.swingX)*Math.cos(e.swingZ)*n,o=a-_n-.2;this.hookPos=new R(s,o,r),this.hookBlock.position.copy(this.hookPos),this.hookBlock.rotation.set(-e.swingZ,0,e.swingX),this.hookBlock.rotation.z=e.swingX,this.hookBlock.rotation.x=-e.swingZ;let l=[-.15,-.09,.09,.15];this.ropes.forEach((f,m)=>{let g=new R(e.x+l[m],si,e.z),p=new R(s+l[m]*.8,a+.02,r).clone().sub(g),d=p.length();f.position.copy(g).addScaledVector(p,.5),f.scale.set(1,d,1),f.quaternion.setFromUnitVectors(new R(0,1,0),p.normalize())});let c=-Ie+.2,u=e.z-.9;this.festoon.forEach((f,m)=>{f.position.z=c+(u-c)*(m/(this.festoon.length-1))}),this.spot.position.x=s,this.spot.position.z=r;let h=this.beaconOn&&Math.floor(t*3)%2===0;this.beacon.material.emissive.setHex(h?16738816:0),this.beaconLight.intensity=h?3:0,this.drum.rotation.y=-e.hookY*2.2}highlight(e){for(let[t,n]of Object.entries(this.parts))for(let s of n){let r=e&&(t===e||e==="pont"&&["poutre","sommier"].includes(t));for(let a of[].concat(s.material||[]))a.emissive&&(a.userData.base===void 0&&(a.userData.base=a.emissive.getHex()),a.emissive.setHex(r?2780415:a.userData.base),a.emissiveIntensity=r?.55:1)}}partCenter(e){let t=this.parts[e];if(!t||!t.length)return new R(0,6,0);let n=new Vt;return t.forEach(s=>n.expandByObject(s)),n.getCenter(new R)}partSize(e){let t=this.parts[e];if(!t||!t.length)return 6;let n=new Vt;return t.forEach(s=>n.expandByObject(s)),n.getSize(new R).length()}};var Dt=(i,e={})=>{var t,n;return new Zt({color:i,roughness:(t=e.r)!=null?t:.8,metalness:(n=e.m)!=null?n:.05,map:e.map||null})};function d0(){let i=document.createElement("canvas");i.width=i.height=1024;let e=i.getContext("2d");e.fillStyle="#b9b6ae",e.fillRect(0,0,1024,1024);for(let n=0;n<9e3;n++){let s=150+Math.random()*60|0;e.fillStyle=`rgba(${s},${s-3},${s-8},${Math.random()*.18})`,e.fillRect(Math.random()*1024,Math.random()*1024,2+Math.random()*6,2+Math.random()*6)}e.strokeStyle="rgba(70,70,70,.35)",e.lineWidth=3;for(let n=0;n<=1024;n+=256)e.beginPath(),e.moveTo(n,0),e.lineTo(n,1024),e.stroke(),e.beginPath(),e.moveTo(0,n),e.lineTo(1024,n),e.stroke();let t=new ii(i);return t.wrapS=t.wrapT=ks,t.repeat.set(11,5),t.colorSpace=Pt,t.anisotropy=8,t}var Rl=class{constructor(e,t,n,{ry:s=0,helmet:r=15906565,label:a=""}={}){let o=this.g=new Mt,l=h=>new Zt({color:h,roughness:.8}),c=(h,f,m,g,x)=>{let p=new he(h,f);return p.position.set(m,g,x),p.castShadow=!0,o.add(p),p};this.legs=[-.11,.11].map(h=>c(new tt(.16,.85,.2),l(2964047),h,.43,0)),c(new tt(.46,.62,.28),l(16742938),0,1.17,0),c(new tt(.47,.05,.29),l(15263968),0,1.06,0),c(new tt(.47,.05,.29),l(15263968),0,1.24,0),this.arms=[-.3,.3].map(h=>c(new tt(.12,.58,.14),l(16742938),h,1.16,0)),c(new Gs(.13,16,12),l(14726284),0,1.62,0),c(new Gs(.155,16,10,0,Math.PI*2,0,Math.PI/2),l(r),0,1.66,0).scale.set(1,.8,1.1),o.position.set(t,0,n),o.rotation.y=s,e.add(o),this.scene=e,this.fallen=0,this.walkT=0,this.path=null,this.label=a,this.r=.35}get x(){return this.g.position.x}get z(){return this.g.position.z}walkTo(e,t,n=1.1){this.path={x:e,z:t,speed:n}}fall(e=1){this.fallen||(this.fallen=1e-4),this.fallDir=e}update(e){if(this.path&&!this.fallen){let t=this.path.x-this.x,n=this.path.z-this.z,s=Math.hypot(t,n);if(s<.05)this.path=null,this.legs.forEach(r=>{r.rotation.x=0});else{let r=Math.min(s,this.path.speed*e);this.g.position.x+=t/s*r,this.g.position.z+=n/s*r,this.g.rotation.y=Math.atan2(t,n),this.walkT+=e*7,this.legs[0].rotation.x=Math.sin(this.walkT)*.45,this.legs[1].rotation.x=-Math.sin(this.walkT)*.45}}this.fallen&&this.fallen<1&&(this.fallen=Math.min(1,this.fallen+e*1.6),this.g.rotation.x=this.fallDir*this.fallen*Math.PI/2*.97,this.g.position.y=.12*this.fallen)}reset(){this.fallen=0,this.g.rotation.x=0,this.g.position.y=0}dispose(){this.scene.remove(this.g)}},Cl=class{constructor(e,{kind:t="caisse",size:n=[1.2,1,1.2],mass:s=800,x:r=0,z:a=0,y:o=0,label:l="",sling:c=1.6,slingColor:u=2056127,tag:h=!1,accessory:f=0}={}){this.scene=e,this.kind=t,this.size=n,this.mass=s,this.accessory=f,this.sling=c,this.tag=h,this.label=l;let m=this.g=new Mt,g;if(t==="rouleau")g=new he(new Nn(n[1]/2,n[1]/2,n[2],32),Dt(9080984,{m:.8,r:.35})),g.rotation.x=Math.PI/2,g.position.y=n[1]/2;else{let p={caisse:13214058,bloc:7304572,poutre:3959464,moule:5791850,lourde:4869973}[t]||13214058;if(g=new he(new tt(...n),Dt(p,{m:t==="caisse"?.02:.6,r:t==="caisse"?.85:.45})),g.position.y=n[1]/2,t==="caisse"){let d=Dt(10254924);for(let w of[.08,n[1]-.08])for(let S of[-1,1]){let b=new he(new tt(n[0]+.02,.1,.04),d);b.position.set(0,w,S*n[2]/2),m.add(b)}}if(t==="poutre"){g.geometry=new tt(n[0],n[1],n[2]*.3);for(let d of[.02,n[1]-.02]){let w=new he(new tt(n[0],.04,n[2]),g.material);w.position.y=d,w.castShadow=!0,m.add(w)}}}if(g.castShadow=!0,g.receiveShadow=!0,m.add(g),this.mesh=g,l){let p=kn([l],{w:256,h:128,sizes:[70]}),d=new he(new Et(.7,.35),new Zt({map:p,roughness:.8}));d.position.set(0,n[1]*.55,n[2]/2+.012),m.add(d);let w=d.clone();if(w.rotation.y=Math.PI,w.position.z=-d.position.z,m.add(w),n[2]>=.8)for(let S of[-1,1]){let b=d.clone();b.rotation.y=S*Math.PI/2,b.position.set(S*(n[0]/2+.012),d.position.y,0),m.add(b)}}let x=n[0]>2.5?2:4;this.attach=x===2?[[-n[0]*.3,0],[n[0]*.3,0]]:[[-n[0]*.42,-n[2]*.42],[n[0]*.42,-n[2]*.42],[n[0]*.42,n[2]*.42],[-n[0]*.42,n[2]*.42]],this.slings=this.attach.map(()=>{let p=new he(new tt(.06,1,.012),Dt(u,{r:.9}));return p.castShadow=!0,p.visible=!1,e.add(p),p}),h&&(this.tagLine=new he(new Nn(.012,.012,1,5),Dt(15258458)),this.tagLine.visible=!1,e.add(this.tagLine)),m.position.set(r,o,a),e.add(m),this.restY=o,this.attached=!1,this.lifted=!1,this.dropped=!1,this.tilt=0,this.vy=0}get x(){return this.g.position.x}get z(){return this.g.position.z}get h(){return this.size[1]}get total(){return this.mass+this.accessory}get radius(){return Math.hypot(this.size[0],this.size[2])/2}hookYWhenTaut(){return this.g.position.y+this.size[1]+this.sling}updateSlings(e,t=-1){let n=this.attached&&!this.dropped;if(this.slings.forEach((s,r)=>{if(!n||r===t){s.visible=!1;return}s.visible=!0;let[a,o]=this.attach[r],l=new R(a,this.size[1],o),c=this.g.localToWorld(l.clone()),h=new R(e.x,e.y+.06,e.z).clone().sub(c),f=h.length();s.position.copy(c).addScaledVector(h,.5),s.scale.set(1,f,1),s.quaternion.setFromUnitVectors(new R(0,1,0),h.normalize())}),this.tagLine){let s=this.tagHolder;if(this.tagLine.visible=!!(this.attached&&s&&!this.dropped),this.tagLine.visible){let r=this.g.localToWorld(new R(this.size[0]/2,this.size[1]*.5,0)),o=new R(s.x,1.15,s.z).clone().sub(r),l=o.length();this.tagLine.position.copy(r).addScaledVector(o,.5),this.tagLine.scale.set(1,l,1),this.tagLine.quaternion.setFromUnitVectors(new R(0,1,0),o.normalize())}}}dispose(){this.scene.remove(this.g),this.slings.forEach(e=>this.scene.remove(e)),this.tagLine&&this.scene.remove(this.tagLine)}},sa=class{constructor(e){this.scene=e,this.dyn=[],this.obstacles=[],this.workers=[],this.loads=[],this.zones=[],this.build()}build(){let e=this.scene,t=new he(new Et(2*qe+8,2*Ie+6),Dt(16777215,{map:d0(),r:.92}));t.rotation.x=-Math.PI/2,t.receiveShadow=!0,e.add(t);let n=(l,c,u,h,f=15906565,m=.12)=>{let g=Math.hypot(u-l,h-c),x=new he(new Et(g,m),new At({color:f}));return x.rotation.x=-Math.PI/2,x.rotation.z=-Math.atan2(h-c,u-l),x.position.set((l+u)/2,.012,(c+h)/2),e.add(x),x};n(-qe-2,Ie-.4,qe+2,Ie-.4),n(-qe-2,Ie+1.2,qe+2,Ie+1.2);let s=(l,c,u,h)=>{let f=kn([l],{w:256,h:256,bg:"rgba(0,0,0,0)",fg:"#1d1f22",border:null,sizes:[210]}),m=new he(new Et(1.4,1.4),new At({map:f,transparent:!0,depthWrite:!1}));m.rotation.x=-Math.PI/2,m.rotation.z=h,m.position.set(c,.015,u),e.add(m)};s("N",qe-.5,0,-Math.PI/2),s("S",-qe+.5,0,-Math.PI/2),s("E",0,Ie-1.4,-Math.PI/2),s("O",0,-Ie+1.2,-Math.PI/2);let r=Dt(4871520,{m:.5,r:.5});for(let l=-qe;l<=qe;l+=6)for(let c of[-1,1]){let u=new he(new tt(.42,12,.42),r);u.position.set(l,6,c*(Ie+.55)),u.castShadow=!0,u.receiveShadow=!0,e.add(u);let h=new he(new tt(.4,.4,.7),r);h.position.set(l,ut-.9,c*(Ie+.2)),e.add(h),this.addStatic(l-.21,l+.21,c*(Ie+.55)-.21,c*(Ie+.55)+.21,12)}for(let l=-qe;l<=qe;l+=6){let c=new he(new tt(.25,.6,2*Ie+2),Dt(5858158,{m:.4}));c.position.set(l,12.2,0),e.add(c)}let a=Dt(14212578,{r:.9}),o=Dt(10134443,{r:.95});for(let l of[-1,1]){let c=new he(new Et(2*qe+8,13),a);c.position.set(0,6.5,l*(Ie+3)),c.rotation.y=l>0?Math.PI:0,c.receiveShadow=!0,e.add(c);let u=new he(new tt(2*qe+8,2.4,.2),o);u.position.set(0,1.2,l*(Ie+2.9)),e.add(u);for(let h=-qe+3;h<qe;h+=6){let f=new he(new Et(3.6,1.6),new At({color:15332351}));f.position.set(h,10,l*(Ie+2.95)),f.rotation.y=l>0?Math.PI:0,e.add(f)}}for(let l of[-1,1]){let c=new he(new Et(2*Ie+6,13),a);if(c.position.set(l*(qe+4),6.5,0),c.rotation.y=l>0?-Math.PI/2:Math.PI/2,e.add(c),l>0){let u=new he(new Et(6,5.5),Dt(9082014,{m:.4}));u.position.set(qe+3.95,2.75,3),u.rotation.y=-Math.PI/2,e.add(u)}}for(let l=-qe+3;l<qe;l+=6)for(let c of[-4,4]){let u=new he(new tt(1.2,.08,.3),new At({color:16777215}));u.position.set(l,11.6,c),e.add(u)}this.decor(-qe+1.5,-Ie+.6,2.2,.9,.8,4941188),this.decor(-qe+1,Ie-1.6,1.2,1.9,.6,6978186)}decor(e,t,n,s,r,a){let o=new he(new tt(n,s,r),Dt(a,{m:.3,r:.6}));return o.position.set(e,s/2,t),o.castShadow=!0,o.receiveShadow=!0,this.scene.add(o),this.addStatic(e-n/2,e+n/2,t-r/2,t+r/2,s),o}addStatic(e,t,n,s,r){(this.statics=this.statics||[]).push({minX:e,maxX:t,minZ:n,maxZ:s,h:r,label:"structure"})}clear(){for(let e of this.dyn)this.scene.remove(e);this.workers.forEach(e=>e.dispose()),this.loads.forEach(e=>e.dispose()),this.dyn=[],this.obstacles=[],this.workers=[],this.loads=[],this.zones=[]}obstacle(e,t,n,s,r,{color:a=6123651,label:o="obstacle",kind:l="machine"}={}){let c=new Mt;if(l==="pile")for(let h=0;h<Math.round(s/.6);h++){let f=new he(new tt(n*(.94+Math.random()*.06),.58,r*(.94+Math.random()*.06)),Dt(13214058,{r:.85}));f.position.y=.3+h*.6,f.rotation.y=(Math.random()-.5)*.06,f.castShadow=!0,f.receiveShadow=!0,c.add(f)}else{let h=new he(new tt(n,s,r),Dt(a,{m:.4,r:.55}));h.position.y=s/2,h.castShadow=!0,h.receiveShadow=!0,c.add(h);let f=new he(new tt(n*.4,.3,r*.5),Dt(2830390,{m:.5}));f.position.set(n*.15,s+.15,0),c.add(f)}c.position.set(e,0,t),this.scene.add(c),this.dyn.push(c);let u={minX:e-n/2,maxX:e+n/2,minZ:t-r/2,maxZ:t+r/2,h:l==="machine"?s+.3:s,label:o,mesh:c};return this.obstacles.push(u),u}zone(e,t,n,s,{label:r="Zone de d\xE9pose",cales:a=!0,color:o=2071893}={}){let l=new Mt,c=new At({color:o});for(let[x,p,d,w]of[[0,-s/2,n,.12],[0,s/2,n,.12],[-n/2,0,.12,s],[n/2,0,.12,s]]){let S=new he(new Et(d,w),c);S.rotation.x=-Math.PI/2,S.position.set(x,.014,p),l.add(S)}let u=0;if(a){u=.12;for(let x of[-1,1]){let p=new he(new tt(.16,.12,s*.8),Dt(9136707));p.position.set(x*n*.25,.06,0),p.castShadow=!0,p.receiveShadow=!0,l.add(p)}}let h=kn([r],{w:512,h:96,bg:"rgba(0,0,0,0)",fg:"#1f7a45",border:null,sizes:[56]}),f=Math.max(s,2.2),m=new he(new Et(f,f*96/512),new At({map:h,transparent:!0,depthWrite:!1}));m.rotation.x=-Math.PI/2,m.rotation.z=-Math.PI/2,m.position.set(-(n/2+.3),.016,0),l.add(m),l.position.set(e,0,t),this.scene.add(l),this.dyn.push(l);let g={x:e,z:t,w:n,d:s,restY:u,label:r,mesh:l};return this.zones.push(g),g}target(e,t,n){let s=new Mt,r=new he(new qr(.45,.6,40),new At({color:2519744}));r.rotation.x=-Math.PI/2,r.position.y=.016,s.add(r);let a=kn([String(n)],{w:128,h:128,bg:"rgba(0,0,0,0)",fg:"#2672c0",border:null,sizes:[100]}),o=new he(new Et(.6,.6),new At({map:a,transparent:!0,depthWrite:!1}));return o.rotation.x=-Math.PI/2,o.rotation.z=-Math.PI/2,o.position.y=.017,s.add(o),s.position.set(e,0,t),this.scene.add(s),this.dyn.push(s),{x:e,z:t,mesh:s,ring:r}}barrier(e){let t=new Mt,n=Dt(16739584,{r:.6});for(let[s,r]of e){let a=new he(new Wr(.17,.6,16),n);a.position.set(s,.3,r),a.castShadow=!0,t.add(a)}for(let s=0;s<e.length-1;s++){let[r,a]=e[s],[o,l]=e[s+1],c=Math.hypot(o-r,l-a),u=new he(new tt(c,.03,.03),Dt(13770527));u.position.set((r+o)/2,.5,(a+l)/2),u.rotation.y=-Math.atan2(l-a,o-r),t.add(u)}this.scene.add(t),this.dyn.push(t)}worker(e,t,n){let s=new Rl(this.scene,e,t,n);return this.workers.push(s),s}load(e){let t=new Cl(this.scene,e);return this.loads.push(t),t}update(e){this.workers.forEach(t=>t.update(e))}supportY(e,t,n=.4){let s=0;for(let r of this.zones)Math.abs(e-r.x)<r.w/2&&Math.abs(t-r.z)<r.d/2&&(s=Math.max(s,r.restY));for(let r of this.obstacles)e+n>r.minX&&e-n<r.maxX&&t+n>r.minZ&&t-n<r.maxZ&&(s=Math.max(s,r.h));return s}};var ra=5e3,Ll=9.81,kh={bridge:[.3,.9],trolley:[.22,.6],hoist:[.07,.22]},Pl={bridge:.5,trolley:.45,hoist:.45},aa=class{constructor(e){this.world=e,this.listeners=[],this.reset()}on(e){this.listeners.push(e)}emit(e,t={}){this.listeners.forEach(n=>n(e,t))}reset(e={}){var t,n,s,r,a;this.x=(t=e.x)!=null?t:0,this.z=(n=e.z)!=null?n:0,this.hookY=(s=e.hookY)!=null?s:5,this.vx=0,this.vz=0,this.vy=0,this.thx=0,this.thz=0,this.wx=0,this.wz=0,this.cmd={bridge:0,trolley:0,hoist:0,fast:!1},this.estop=!1,this.powered=(r=e.powered)!=null?r:!0,this.fdcWorking=(a=e.fdcWorking)!=null?a:!0,this.brakeSlip=!1,this.load=null,this.hookFall=null,this.lastHorn=-99,this.time=0,this.fdcHit=!1,this.brokenSling=-1,this.timeScale=1}get moving(){return Math.abs(this.vx)>.01||Math.abs(this.vz)>.01||Math.abs(this.vy)>.005}get swingDeg(){return Math.hypot(this.thx,this.thz)*180/Math.PI}get ropeLen(){return Math.max(.3,si-(this.hookY+_n+.2))}get pendLen(){let e=this.ropeLen+.25,t=this.load;return t&&t.lifted?this.ropeLen+.2+_n+t.sling+t.h/2:e}get hookPos(){let e=this.ropeLen,t=Math.sin(this.thx),n=Math.sin(this.thz),s=si-Math.cos(this.thx)*Math.cos(this.thz)*e;return{x:this.x+t*e,y:s-_n-.2,z:this.z+n*e}}get weight(){return this.load&&this.load.lifted?this.load.total:0}horn(){this.lastHorn=this.time,this.emit("horn")}setEstop(e){this.estop=e,e&&this.emit("estop")}canAttach(){if(this.load||this.hookFall)return null;let e=this.hookPos,t=null,n=1;for(let s of this.world.loads){if(s.dropped)continue;let r=Math.hypot(s.x-e.x,s.z-e.z),a=s.g.position.y+s.h;r<n&&e.y>a-.05&&e.y<s.hookYWhenTaut()+1&&(t=s,n=r)}return t}attach(e=this.canAttach()){return e?(this.load=e,e.attached=!0,e.lifted=!1,this.emit("attach",{load:e}),!0):!1}hookFloor(){let e=0;for(let t of this.world.loads)if(!(t.dropped||t.lifted)&&Math.abs(this.x-t.x)<t.size[0]/2+.1&&Math.abs(this.z-t.z)<t.size[2]/2+.1){let n=t.g.position.y+t.h+.08;this.hookY>=n-.3&&(e=Math.max(e,n),this.hookY<=n&&this.vy<0&&(this.vy=0))}return e}canDetach(){return!!(this.load&&!this.load.lifted&&this.hookY<this.load.hookYWhenTaut()-.1)}detach(){if(!this.canDetach())return!1;let e=this.load;return e.attached=!1,this.load=null,e.updateSlings(this.hookPos),this.emit("detach",{load:e}),!0}step(e){this.time+=e;let t=this.cmd,n=this.powered&&!this.estop&&!this.hookFall,s=(g,x)=>n&&x?x*kh[g][t.fast?1:0]:0,r=(g,x,p)=>{x&&g*x<0&&Math.abs(g)>kh[p][0]*.8&&this.emit("reversal",{axis:p})};r(this.vx,t.bridge,"bridge"),r(this.vz,t.trolley,"trolley");let a=(g,x,p)=>g<x?Math.min(x,g+p*e):Math.max(x,g-p*e),o=this.vx,l=this.vz,c=this.estop?2.4:1;this.vx=a(this.vx,s("bridge",t.bridge),Pl.bridge*c),this.vz=a(this.vz,s("trolley",t.trolley),Pl.trolley*c);let u=s("hoist",t.hoist),h=this.load;h&&!h.lifted&&u>0&&h.total>ra&&this.hookY>=h.hookYWhenTaut()-.01?(u=0,this.vy=0,this.overloadSent||(this.overloadSent=!0,this.emit("overload",{load:h}))):h&&h.total>ra||(this.overloadSent=!1),this.vy=a(this.vy,u,Pl.hoist*2),this.brakeSlip&&!t.hoist&&(this.hookY-=.02*e),this.x+=this.vx*e,this.z+=this.vz*e,Math.abs(this.x)>Al&&(Math.abs(this.vx)>.2&&this.emit("bumper",{axis:"bridge"}),this.x=Math.sign(this.x)*Al,this.vx=0),Math.abs(this.z)>Tl&&(Math.abs(this.vz)>.2&&this.emit("bumper",{axis:"trolley"}),this.z=Math.sign(this.z)*Tl,this.vz=0),this.hookFall||(this.hookY+=this.vy*e,this.fdcWorking&&this.hookY>=ia?(this.hookY=ia,this.vy=Math.min(0,this.vy),this.fdcHit||(this.fdcHit=!0,this.emit("fdc"))):this.hookY<ia-.15&&(this.fdcHit=!1),!this.fdcWorking&&this.hookY>=Nh&&this.twoBlock(),this.hookY=Math.max(.35,this.hookY,this.hookFloor()));let f=(this.vx-o)/e,m=(this.vz-l)/e;if(h&&!h.lifted&&!h.dropped&&this.hookY>h.hookYWhenTaut()+.002&&h.total<=ra){let g=this.hookPos,x=h.x-g.x,p=h.z-g.z,d=Math.hypot(x,p);h.lifted=!0,h.liftT=this.time;let w=this.pendLen;this.thx=Math.asin(Math.max(-.9,Math.min(.9,(h.x-this.x)/w))),this.thz=Math.asin(Math.max(-.9,Math.min(.9,(h.z-this.z)/w))),this.wx=0,this.wz=0,this.emit("liftoff",{load:h,offset:d})}if(!this.hookFall){let g=this.pendLen,x=h&&h.lifted?.06:.12,p=-this.vy,d=(b,U,T)=>-(Ll/g)*Math.sin(b)-T/g*Math.cos(b)-x*U-2*(p/g)*U,w=4,S=e/w;for(let b=0;b<w;b++)this.wx+=d(this.thx,this.wx,f)*S,this.thx+=this.wx*S,this.wz+=d(this.thz,this.wz,m)*S,this.thz+=this.wz*S}if(h&&h.lifted&&!h.dropped){let g={thx:this.thx,thz:this.thz};this.placeLoad(h);let x=this.world.supportY(h.x,h.z,Math.min(h.size[0],h.size[2])/2*.8);if(h.g.position.y<=x+.001){let p=Math.hypot(this.vx+this.wx*this.pendLen,this.vz+this.wz*this.pendLen);h.lifted=!1,h.restY=x,h.g.position.y=x,h.g.rotation.set(0,0,0),this.thx*=.2,this.thz*=.2,this.wx=0,this.wz=0,this.emit("setdown",{load:h,vy:-this.vy,vh:p})}else{let p=this.collide(h);if(p){this.thx=g.thx-this.wx*e*2,this.thz=g.thz-this.wz*e*2;let d=Math.hypot(this.wx,this.wz)*this.pendLen;this.wx*=-.3,this.wz*=-.3,this.placeLoad(h),this.time-(this.lastHitT||-9)>.6&&(this.lastHitT=this.time,this.emit("collide",{load:h,what:p,speed:d}))}}}for(let g of this.world.loads)g.dropped&&!g.landed&&this.fall(g,e);this.hookFall&&this.fallHook(e)}placeLoad(e){let t=this.ropeLen+.2+_n+e.sling+e.h,n=Math.sin(this.thx),s=Math.sin(this.thz);e.g.position.set(this.x+n*t,si-Math.cos(this.thx)*Math.cos(this.thz)*t,this.z+s*t),e.g.rotation.set(-this.thz*.85,0,this.thx*.85)}collide(e){let t=e.g.position,n=e.size[0]/2,s=e.size[2]/2,r=t.y,a=t.y+e.h,o=[...this.world.obstacles,...this.world.statics||[]];for(let l of o)if(t.x+n>l.minX&&t.x-n<l.maxX&&t.z+s>l.minZ&&t.z-s<l.maxZ&&r<l.h)return l.label||"obstacle";for(let l of this.world.loads)if(!(l===e||l.lifted||l.dropped)&&Math.abs(t.x-l.x)<n+l.size[0]/2&&Math.abs(t.z-l.z)<s+l.size[2]/2&&r<l.g.position.y+l.h&&a>l.g.position.y)return"charge";for(let l of this.world.workers){if(l.fallen||l.ghost)continue;let c=Math.max(0,Math.abs(t.x-l.x)-n),u=Math.max(0,Math.abs(t.z-l.z)-s);if(Math.hypot(c,u)<l.r&&r<1.8)return this.emit("hit_person",{worker:l,load:e}),"personne"}return null}breakSling(e=0){let t=this.load;t&&(this.brokenSling=e,t.dropped=!0,t.lifted=!1,t.attached=!1,t.vy=0,t.tiltV=(e%2?1:-1)*2.2,this.load=null,this.emit("drop",{load:t}))}dropLoad(){this.breakSling(0)}twoBlock(){if(this.emit("twoblock"),this.hookFall={y:this.hookY,vy:0},this.load){let e=this.load;e.dropped=!0,e.lifted=!1,e.attached=!1,e.vy=0,e.tiltV=.6,this.load=null,this.emit("drop",{load:e})}}fall(e,t){e.vy-=Ll*t,e.g.position.y+=e.vy*t,e.g.rotation.z+=(e.tiltV||0)*t,e.g.rotation.z=Math.max(-1.2,Math.min(1.2,e.g.rotation.z));let n=this.world.supportY(e.x,e.z,.3);if(e.g.position.y<=n){e.g.position.y=n,e.landed=!0,e.g.rotation.z=Math.sign(e.g.rotation.z)*Math.min(Math.abs(e.g.rotation.z),.25),this.emit("impact",{load:e,speed:-e.vy});for(let s of this.world.workers)!s.fallen&&Math.hypot(s.x-e.x,s.z-e.z)<e.radius+.5&&this.emit("hit_person",{worker:s,load:e})}}fallHook(e){let t=this.hookFall;t.done||(t.vy-=Ll*e,t.y+=t.vy*e,t.y<=.2&&(t.y=.2,t.done=!0,this.emit("impact",{speed:-t.vy})),this.hookY=t.y)}};var ri={over_person:{label:"Charge au-dessus d'une personne",critical:!0,th:"Zone de levage et personnes",why:"Une charge suspendue peut tomber \xE0 tout moment. Contournez les personnes ou attendez qu'elles s'\xE9loignent."},hit_person:{label:"Personne heurt\xE9e",critical:!0,th:"Zone de levage et personnes",why:"La charge ou le bloc-crochet a frapp\xE9 une personne. Gardez la zone de levage libre et d\xE9placez la charge lentement."},overload:{label:"Charge au-dessus de la charge nominale",critical:!0,th:"Charge nominale",why:"Le limiteur a bloqu\xE9 la lev\xE9e. Lisez la plaque et l'\xE9tiquette de la charge avant de lever."},drop:{label:"Chute de la charge",critical:!0,th:"\xC9lingage et angle des \xE9lingues",why:"La charge est tomb\xE9e. V\xE9rifiez l'\xE9lingage, l'angle des \xE9lingues et la lev\xE9e d'essai."},collide:{label:"Charge qui heurte un obstacle",pts:10,th:"Balancement de la charge",why:"La charge a frapp\xE9 un obstacle. Montez la charge assez haut et ralentissez pr\xE8s des obstacles."},swing:{label:"Balancement excessif",pts:5,th:"Balancement de la charge",why:"La charge a balanc\xE9 de plus de 6\xB0. D\xE9marrez et arr\xEAtez doucement, en vitesse lente d'abord."},oblique:{label:"Lev\xE9e en biais",pts:10,th:"Centre de gravit\xE9 et crochet",why:"Le crochet n'\xE9tait pas \xE0 la verticale de la charge au d\xE9collage. Centrez le crochet avant de lever."},no_trial:{label:"Pas de lev\xE9e d'essai",pts:10,th:"Centre de gravit\xE9 et crochet",why:"Arr\xEAtez la charge \xE0 environ 10 cm du sol pour v\xE9rifier l'\xE9quilibre, les \xE9lingues et le frein."},low:{label:"Charge tra\xEEn\xE9e ou trop basse",pts:5,th:"Zone de levage et personnes",why:"La charge doit \xEAtre au moins \xE0 30 cm au-dessus du sol pendant le d\xE9placement."},high:{label:"Charge transport\xE9e trop haut",pts:5,th:"Zone de levage et personnes",why:"D\xE9placez la charge le plus bas possible : \xE0 moins de 2 m au-dessus du sol si aucun obstacle ne l'exige."},no_horn:{label:"Pas de klaxon avant le d\xE9placement",pts:5,th:"Zone de levage et personnes",why:"Klaxonnez avant de d\xE9placer le pont quand des personnes travaillent dans la trav\xE9e."},fast_near:{label:"Vitesse rapide pr\xE8s d'un obstacle ou d'une personne",pts:5,th:"Balancement de la charge",why:"Utilisez la vitesse lente \xE0 moins de 3 m d'un obstacle, d'une personne ou de la zone de d\xE9pose."},reversal:{label:"Inversion du mouvement sans arr\xEAt",pts:5,th:"Balancement de la charge",why:"Arr\xEAtez compl\xE8tement avant d'inverser le sens : l'inversion brusque fait balancer la charge."},fdc:{label:"Fin de course utilis\xE9e comme arr\xEAt",pts:10,th:"Inspection et fin de course",why:"La fin de course haute est un dispositif de s\xE9curit\xE9. Arr\xEAtez la mont\xE9e avant."},hard_set:{label:"D\xE9pose brusque",pts:5,th:"Balancement de la charge",why:"D\xE9posez la charge en vitesse lente, sans balancement."},bumper:{label:"Butoir heurt\xE9",pts:5,th:"Inspection et fin de course",why:"Ralentissez en vitesse lente pr\xE8s des extr\xE9mit\xE9s du pont et du chariot."},inspection:{label:"D\xE9fectuosit\xE9 non d\xE9tect\xE9e",pts:25,th:"Inspection et fin de course",why:"Un point de l'inspection \xE9tait d\xE9fectueux. Un pont d\xE9fectueux ne doit pas \xEAtre utilis\xE9."},inspection_false:{label:"Point conforme signal\xE9 d\xE9fectueux",pts:5,th:"Inspection et fin de course",why:"Regardez chaque point avec attention : un faux signalement arr\xEAte la production sans raison."}},oa=class{constructor(e,t,n){this.sim=e,this.world=t,this.notify=n,this.reset()}reset(){this.score=100,this.faults=[],this.failed=null,this.cool={},this.counts={},this.trialDone=!1,this.lastMoveStart=-99,this.wasMoving=!1,this.warn=null,this.enabled=!0}penalty(e,t=""){let n=ri[e];if(!n||this.failed||!this.enabled)return;let s=this.sim.time;if(!(this.cool[e]&&s-this.cool[e]<4)){if(this.cool[e]=s,this.counts[e]=(this.counts[e]||0)+1,n.critical){this.failed=e,this.faults.push({id:e,t:s}),this.notify(n.label,"bad",n.why);return}this.score=Math.max(0,this.score-n.pts),this.faults.push({id:e,t:s,pts:n.pts}),this.notify(`${n.label} (\u2212${n.pts})${t}`,"warn",n.why)}}onEvent(e,t){let n=this.sim;e==="liftoff"&&(t.offset>.35&&this.penalty("oblique"),this.trialDone=!1,this.trialT=0),e==="overload"&&this.penalty("overload"),e==="collide"&&this.penalty(t.what==="personne"?"hit_person":"collide"),e==="hit_person"&&this.penalty("hit_person"),e==="drop"&&this.penalty("drop"),e==="reversal"&&this.penalty("reversal"),e==="bumper"&&this.penalty("bumper"),e==="fdc"&&!this.fdcAllowed&&this.penalty("fdc"),e==="setdown"&&(t.vy>.12||t.vh>.35)&&this.penalty("hard_set")}check(e){let t=this.sim,n=t.load,s=this.world;if(this.warn=null,!this.enabled||this.failed)return;let r=Math.abs(t.vx)>.03||Math.abs(t.vz)>.03;if(n&&n.lifted){let o=n.g.position.y-s.supportY(n.x,n.z,.3);this.trialDone||(o>.03&&o<.3&&Math.abs(t.vy)<.01&&!r?(this.trialT+=e,this.trialT>1&&(this.trialDone=!0,this.notify("Lev\xE9e d'essai faite : \xE9quilibre et frein v\xE9rifi\xE9s.","good"))):o>.5||r&&o>.03?(this.trialDone=!0,this.penalty("no_trial")):this.warn="Lev\xE9e d'essai : arr\xEAtez la charge \xE0 environ 10 cm du sol."),r&&this.trialDone&&(o<.25&&this.penalty("low"),o>2.2&&!this.nearObstacle(n.x,n.z,3)&&this.penalty("high")),t.swingDeg>6?this.penalty("swing"):t.swingDeg>4&&(this.warn=`Balancement : ${t.swingDeg.toFixed(1)}\xB0. Ralentissez doucement.`);for(let l of s.workers){if(l.fallen||l.tagHolder)continue;let c=Math.max(0,Math.abs(n.x-l.x)-n.size[0]/2),u=Math.max(0,Math.abs(n.z-l.z)-n.size[2]/2),h=Math.hypot(c,u);h<.2?this.penalty("over_person"):h<2&&(this.warn="Personne pr\xE8s du trajet de la charge : contournez-la.")}t.cmd.fast&&r&&(this.nearObstacle(n.x,n.z,3)||s.workers.some(l=>!l.tagHolder&&Math.hypot(l.x-n.x,l.z-n.z)<3+n.radius))&&this.penalty("fast_near")}let a=r;a&&!this.wasMoving&&(s.workers.some(l=>!l.fallen)&&t.time-t.lastHorn>6&&t.time-this.lastMoveStart>8&&this.penalty("no_horn"),this.lastMoveStart=t.time),this.wasMoving=a}nearObstacle(e,t,n){return[...this.world.obstacles].some(s=>e>s.minX-n&&e<s.maxX+n&&t>s.minZ-n&&t<s.maxZ+n)}};var gs=(i,e,t)=>Math.hypot(i.x-e.x,i.z-e.z)<t,Il=i=>!i.moving,Ys=(i,e,t=.35)=>Math.abs(i.x-e.x)<e.w/2-t+.3&&Math.abs(i.z-e.z)<e.d/2-t+.3,ai=[{id:"prise",level:"D\xE9butant",title:"Prise en main",img:0,text:"Le crochet est vide. D\xE9placez le pont et le chariot jusqu'aux 3 cibles bleues, en vitesse lente. Arr\xEAtez le crochet au-dessus de chaque cible. Klaxonnez avant de d\xE9placer le pont : un travailleur est dans la trav\xE9e.",goals:["Relier chaque bouton au bon sens (N, S, E, O)","D\xE9marrer et arr\xEAter doucement","Klaxonner avant de d\xE9placer le pont","Faire l'essai de la fin de course haute, \xE0 vide et lentement"],pose:{x:-12,z:0,hookY:4},setup(i){let e=i.world;this.t=[e.target(-4,4,1),e.target(6,-5,2),e.target(14,3,3)],e.worker(2,8.3,{ry:Math.PI}),e.obstacle(0,-2,2.4,1.4,1.6,{label:"machine"})},steps:[{text:"Faites l'essai de la fin de course haute : montez le crochet \xE0 vide, en vitesse lente, jusqu'\xE0 l'arr\xEAt automatique.",hint:"Monter (R) sans Maj. La mont\xE9e s'arr\xEAte seule.",fdc:!0,check:i=>i.sim.fdcHit&&!i.sim.cmd.fast,target:null},{text:"Descendez le crochet \xE0 environ 3 m.",check:i=>i.sim.hookY<3.5&&i.sim.hookY>2,target:null},{text:"Klaxonnez, puis amenez le crochet au-dessus de la cible 1. Arr\xEAtez.",check(i){return gs(i.sim.hookPos,i.ex.t[0],.6)&&Il(i.sim)&&i.sim.swingDeg<3},target:i=>i.ex.t[0]},{text:"Amenez le crochet au-dessus de la cible 2. Contournez la machine. Arr\xEAtez.",check(i){return gs(i.sim.hookPos,i.ex.t[1],.6)&&Il(i.sim)&&i.sim.swingDeg<3},target:i=>i.ex.t[1]},{text:"Amenez le crochet au-dessus de la cible 3. Arr\xEAtez sans balancement.",check(i){return gs(i.sim.hookPos,i.ex.t[2],.6)&&Il(i.sim)&&i.sim.swingDeg<2},target:i=>i.ex.t[2]}]},{id:"caisse",level:"D\xE9butant",title:"Levage d'une caisse",img:1,text:"Une caisse de 800 kg est \xE9lingu\xE9e avec 4 sangles. Centrez le crochet au-dessus de la caisse, faites une lev\xE9e d'essai \xE0 10 cm, puis d\xE9posez la caisse sur les cales de la zone verte. Passez par-dessus le muret de caisses.",goals:["Centrer le crochet avant de lever","Faire la lev\xE9e d'essai \xE0 10 cm","Transporter la charge entre 30 cm et 2 m du sol","D\xE9poser doucement sur les cales"],pose:{x:-10,z:-3,hookY:5},setup(i){let e=i.world;this.load=e.load({kind:"caisse",size:[1.2,1,1.2],mass:800,x:-6,z:2,label:"800 kg"}),this.zone=e.zone(8,-2,2.4,2.4),e.obstacle(1,0,1.2,1.2,7,{kind:"pile",label:"pile de caisses"}),e.worker(-2,8.3,{ry:Math.PI})},steps:[{text:"Amenez le crochet au-dessus de la caisse. Descendez-le jusqu'\xE0 ce qu'il touche le dessus de la caisse, puis faites \xE9linguer la charge.",hint:"Quand le bouton \xC9linguer devient jaune, appuyez dessus (ou sur Entr\xE9e) : l'\xE9lingueur accroche les \xE9lingues au crochet.",check:i=>i.sim.load===i.ex.load,target:i=>i.ex.load},{text:"Montez lentement. Arr\xEAtez la caisse \xE0 environ 10 cm du sol : c'est la lev\xE9e d'essai.",check:i=>i.safety.trialDone,target:null},{text:"Montez la caisse au-dessus du muret, puis transportez-la vers la zone verte.",check:i=>i.ex.load.lifted&&gs(i.ex.load,i.ex.zone,1.6),target:i=>i.ex.zone},{text:"D\xE9posez la caisse sur les cales, en vitesse lente.",check:i=>!i.ex.load.lifted&&Ys(i.ex.load,i.ex.zone),target:i=>i.ex.zone},{text:"Faites retirer les \xE9lingues (Entr\xE9e), puis montez le crochet au-dessus de la hauteur des t\xEAtes.",check:i=>!i.sim.load&&i.sim.hookY>2.5,target:null}]},{id:"balance",level:"Interm\xE9diaire",title:"Contr\xF4le du balancement",img:2,text:"Un bloc d'acier de 2 000 kg doit traverser un couloir \xE9troit entre 2 machines. Le balancement doit rester sous 4\xB0. D\xE9marrez en vitesse lente, acc\xE9l\xE9rez, puis ralentissez t\xF4t. Pour arr\xEAter un balancement, faites un petit mouvement dans le sens de la charge.",goals:["D\xE9marrer et arr\xEAter sans \xE0-coup","Garder le balancement sous 4\xB0","Ne toucher aucune machine","D\xE9poser dans la zone verte"],pose:{x:-14,z:0,hookY:4.5},setup(i){let e=i.world;this.load=e.load({kind:"bloc",size:[1,.8,1],mass:2e3,x:-14,z:0,label:"2 000 kg",sling:1.4,slingColor:7040885}),e.obstacle(-2,-2.6,8,2.2,2,{label:"machine",color:5073542}),e.obstacle(-2,2.6,8,2.2,2,{label:"machine",color:5073542}),this.zone=e.zone(12,0,2.2,2.2),this.maxSwing=0},steps:[{text:"Faites \xE9linguer le bloc (Entr\xE9e), puis faites la lev\xE9e d'essai \xE0 10 cm.",hint:"Descendez le crochet sur le dessus de la charge. Quand le bouton \xC9linguer devient jaune, appuyez dessus (ou sur Entr\xE9e).",check:i=>i.sim.load===i.ex.load&&i.safety.trialDone,target:i=>i.ex.load},{text:"Montez le bloc \xE0 environ 1 m du sol. Traversez le couloir entre les machines, sans les toucher.",check:i=>i.ex.load.lifted&&i.ex.load.x>4,target:i=>({x:4,z:0})},{text:"Arr\xEAtez le bloc au-dessus de la zone verte, sans balancement. D\xE9posez-le.",check:i=>!i.ex.load.lifted&&Ys(i.ex.load,i.ex.zone),target:i=>i.ex.zone}],tick(i){this.maxSwing=Math.max(this.maxSwing,i.sim.swingDeg)}},{id:"personnes",level:"Interm\xE9diaire",title:"Zone de travail occup\xE9e",img:3,text:"Un rouleau d'acier de 2 500 kg doit traverser l'atelier. Deux travailleurs sont \xE0 leur poste, sur le trajet direct. Klaxonnez et contournez les postes : ne passez jamais la charge au-dessus d'une personne.",goals:["Klaxonner avant de d\xE9placer le pont","Contourner les postes de travail","Vitesse lente pr\xE8s des personnes","D\xE9poser dans la zone verte"],pose:{x:-15,z:-4,hookY:4.5},setup(i){let e=i.world;this.load=e.load({kind:"rouleau",size:[1.2,1.2,1],mass:2500,x:-15,z:-4,label:"2 500 kg",sling:1.3,slingColor:7040885}),e.worker(-4,-4,{ry:.4}),e.worker(5,-3.5,{ry:-.6}),e.obstacle(-4,-5.4,1.8,.9,.8,{label:"\xE9tabli",color:6978186}),e.obstacle(5,-5,1.8,.9,.8,{label:"\xE9tabli",color:6978186}),e.barrier([[-6,-2.5],[-2,-2.5]]),e.barrier([[3,-2],[7,-2]]),this.zone=e.zone(15,-4,2.4,2.4)},steps:[{text:"Faites \xE9linguer le rouleau (Entr\xE9e), puis faites la lev\xE9e d'essai.",hint:"Descendez le crochet sur le dessus de la charge. Quand le bouton \xC9linguer devient jaune, appuyez dessus (ou sur Entr\xE9e).",check:i=>i.sim.load===i.ex.load&&i.safety.trialDone,target:i=>i.ex.load},{text:"Klaxonnez. Transportez le rouleau par le c\xF4t\xE9 est, loin des postes de travail.",check:i=>i.ex.load.lifted&&i.ex.load.x>9,target:()=>({x:9,z:3})},{text:"D\xE9posez le rouleau dans la zone verte, en vitesse lente.",check:i=>!i.ex.load.lifted&&Ys(i.ex.load,i.ex.zone),target:i=>i.ex.zone}]},{id:"poutre",level:"Avanc\xE9",title:"Poutre longue et c\xE2ble guide",img:4,text:"Une poutre de 6 m (1 200 kg) est \xE9lingu\xE9e avec 2 sangles. Un \xE9lingueur la contr\xF4le avec un c\xE2ble guide, \xE0 distance. D\xE9placez la poutre lentement entre les colonnes et les piles, sans la faire tourner contre un obstacle.",goals:["Mouvements lents et progressifs","Garder la poutre loin des colonnes","Ne jamais passer au-dessus de l'\xE9lingueur","D\xE9poser sur les cales"],pose:{x:-12,z:-5,hookY:5},setup(i){let e=i.world;this.load=e.load({kind:"poutre",size:[6,.4,.3],mass:1200,x:-12,z:-5,label:"1 200 kg",sling:2.4,tag:!0});let t=e.worker(-12,-8.2,{ry:0,helmet:16777215});t.tagHolder=!0,this.load.tagHolder=t,this.holder=t,e.obstacle(-2,-6,1.2,1.8,3,{kind:"pile",label:"pile de caisses"}),e.obstacle(-2,4,1.2,1.8,3,{kind:"pile",label:"pile de caisses"}),this.zone=e.zone(10,-1,6.6,1.6)},steps:[{text:"Faites \xE9linguer la poutre (Entr\xE9e). Faites la lev\xE9e d'essai.",hint:"Descendez le crochet sur le dessus de la charge. Quand le bouton \xC9linguer devient jaune, appuyez dessus (ou sur Entr\xE9e).",check:i=>i.sim.load===i.ex.load&&i.safety.trialDone,target:i=>i.ex.load},{text:"Montez la poutre au-dessus des piles, puis transportez-la vers la zone verte.",check:i=>i.ex.load.lifted&&gs(i.ex.load,i.ex.zone,2),target:i=>i.ex.zone},{text:"D\xE9posez la poutre sur les cales.",check:i=>!i.ex.load.lifted&&Ys(i.ex.load,i.ex.zone,.6),target:i=>i.ex.zone}],tick(i){let e=this.load,t=this.holder;if(e.attached&&!t.fallen){let n=e.x+3.4,s=Math.max(-8.4,e.z-3.2);Math.hypot(n-t.x,s-t.z)>.4&&t.walkTo(n,s,1.2)}}},{id:"capacite",level:"Avanc\xE9",title:"Plaque et charge nominale",img:5,text:"Trois charges attendent. La plaque du pont indique 5 t. Lisez l'\xE9tiquette de chaque charge et additionnez le poids du palonnier, s'il y en a un. D\xE9posez dans la zone verte la seule charge admissible. Une charge trop lourde est une faute grave.",goals:["Lire la plaque de charge nominale","Compter le poids des accessoires","Choisir la charge admissible","La d\xE9poser dans la zone verte"],pose:{x:-8,z:0,hookY:5},setup(i){let e=i.world;e.load({kind:"lourde",size:[1.4,1.1,1.4],mass:6e3,x:-12,z:-4,label:"6 000 kg",sling:1.4,slingColor:7040885}),e.load({kind:"moule",size:[1.6,.9,1.2],mass:4800,accessory:400,x:-12,z:.5,label:"4 800 kg + palonnier 400 kg",sling:1.4,slingColor:7040885}),this.load=e.load({kind:"moule",size:[1.3,.9,1.1],mass:3200,accessory:50,x:-12,z:5,label:"3 200 kg + manilles 50 kg",sling:1.4,slingColor:7040885}),this.zone=e.zone(10,2,2.4,2.4)},steps:[{text:"Choisissez la charge admissible. Faites-la \xE9linguer (Entr\xE9e).",hint:"Descendez le crochet sur le dessus de la charge. Quand le bouton \xC9linguer devient jaune, appuyez dessus (ou sur Entr\xE9e).",check:i=>!!i.sim.load,target:null},{text:"Faites la lev\xE9e d'essai, puis transportez la charge vers la zone verte.",check:i=>i.sim.load===i.ex.load&&i.ex.load.lifted&&gs(i.ex.load,i.ex.zone,1.6),target:i=>i.ex.zone},{text:"D\xE9posez la charge sur les cales.",check:i=>!i.ex.load.lifted&&Ys(i.ex.load,i.ex.zone),target:i=>i.ex.zone}]},{id:"libre",level:"Libre",title:"Conduite libre",img:6,free:!0,text:"D\xE9placez librement les charges de l'atelier. Le simulateur v\xE9rifie toutes les r\xE8gles. Pour voir le bilan, appuyez sur \xC9chap.",goals:["Appliquer toutes les r\xE8gles","Inspection, lev\xE9e d'essai, trajet, d\xE9pose"],pose:{x:0,z:0,hookY:5},setup(i){let e=i.world;e.load({kind:"caisse",size:[1.2,1,1.2],mass:800,x:-10,z:4,label:"800 kg"}),e.load({kind:"rouleau",size:[1.2,1.2,1],mass:2500,x:-12,z:-4,label:"2 500 kg",sling:1.3,slingColor:7040885}),e.load({kind:"poutre",size:[6,.4,.3],mass:1200,x:8,z:-5,label:"1 200 kg",sling:2.4}),e.load({kind:"lourde",size:[1.4,1.1,1.4],mass:6e3,x:14,z:5,label:"6 000 kg",sling:1.4,slingColor:7040885}),e.obstacle(0,0,2.4,1.4,2,{label:"machine"}),e.obstacle(-4,-6,1.2,1.8,3,{kind:"pile",label:"pile de caisses"}),e.zone(6,4,2.4,2.4),e.zone(-16,0,2.4,2.4),e.worker(4,-3,{ry:1}),e.worker(-6,8.3,{ry:Math.PI})},steps:[{text:"Conduite libre : toutes les r\xE8gles sont surveill\xE9es. \xC9chap = bilan.",check:()=>!1,target:null}]}];var He=(i,e)=>Object.assign(i.sim.cmd,{bridge:0,trolley:0,hoist:0,fast:!1},e);function Ci(i,e,t){let n=i.sim;n.x=e.x,n.z=e.z,n.hookY=e.g.position.y+e.h+e.sling+.01,n.attach(e),n.step(.001),n.hookY=e.g.position.y+e.h+e.sling+t,n.step(.001),i.safety.trialDone=!0}var vt=[{id:"personne",title:"Charge au-dessus d'un travailleur",icon:"\u26A0",summary:"L'op\xE9rateur d\xE9place la charge en ligne droite au-dessus d'un travailleur.",predict:"Un travailleur est \xE0 son poste, sur le trajet de la charge. Que va-t-il se passer ?",focus:"Observez le trajet de la charge et la position du travailleur.",quiz:{q:"Quel geste pr\xE9vient la chute d'une charge sur un travailleur ?",a:["Contourner le poste, ou attendre que la personne parte","Klaxonner, puis passer au-dessus en vitesse lente","Monter la charge plus haut avant de passer au-dessus","Passer vite pour r\xE9duire le temps au-dessus de lui"],e:"Une sangle peut c\xE9der \xE0 tout moment. Le klaxon avertit, mais il ne prot\xE8ge pas : ne passez jamais une charge au-dessus d'une personne."},lesson:["Ne d\xE9placez jamais une charge au-dessus d'une personne.","Klaxonnez avant de d\xE9placer le pont.","Contournez les postes de travail, ou attendez que la personne s'\xE9loigne."],cam:{pos:[-5,4.4,-8.5],look:[-3,1.6,1]},bad:{dur:14,setup(i){let e=i.world;this.ld=e.load({kind:"caisse",size:[1.2,1,1.2],mass:900,x:-10,z:0,label:"900 kg"}),this.wk=e.worker(-1.5,.3,{ry:Math.PI/2}),e.obstacle(-1.5,1.3,1.6,.9,.7,{label:"\xE9tabli",color:6978186}),Ci(i,this.ld,1.6)},script:[{t:.6,do:i=>He(i,{bridge:1,fast:!0})},{when(i){return i.sim.load&&Math.abs(i.sim.load.x- -1.5)<.35},do(i){i.sim.breakSling(1),He(i,{})}}],caps:[[0,"Aucun klaxon. Le pont part en vitesse rapide, en ligne droite."],[5,"La charge passe au-dessus du poste de travail."],[9,"Une sangle c\xE8de : la charge tombe sur le travailleur."]]},good:{dur:30,setup(i){vt[0].bad.setup.call(this,i)},script:[{t:.3,do:i=>i.sim.horn()},{t:1.2,do:i=>He(i,{trolley:1})},{t:3.2,do:i=>He(i,{trolley:1,fast:!0})},{when(i){return i.sim.z>3.6},do:i=>He(i,{trolley:1})},{when(i){return i.sim.z>4.4},do:i=>He(i,{})},{when(i){return i.sim.z>4.4&&!i.sim.moving&&i.sim.swingDeg<1.5},do:i=>{i.sim.horn(),He(i,{bridge:1})}},{when(i){return i.sim.x>-8.5},do:i=>He(i,{bridge:1,fast:!0})},{when(i){return i.sim.x>3.5},do:i=>He(i,{bridge:1})},{when(i){return i.sim.x>5},do:i=>He(i,{})}],caps:[[0,"Klaxon. Le chariot part en vitesse lente, puis rapide."],[7,"La charge contourne le poste de travail par l'est."],[18,"Personne ne se trouve sous la charge."]]}},{id:"balancement",title:"Arr\xEAt brusque et balancement",icon:"\u2194",summary:"L'op\xE9rateur d\xE9marre en vitesse rapide et arr\xEAte la charge d'un coup, pr\xE8s d'une pile de caisses.",predict:"Le bloc d'acier doit s'arr\xEAter devant une pile de caisses. Que va-t-il se passer ?",focus:"Observez la vitesse du pont au d\xE9part et \xE0 l'arr\xEAt.",quiz:{q:"Quel geste pr\xE9vient le balancement de la charge \xE0 l'arr\xEAt ?",a:["Ralentir t\xF4t, avant la zone de d\xE9pose","Arr\xEAter d'un coup, juste devant la pile","Garder la vitesse rapide jusqu'\xE0 la pile","Inverser le mouvement pour freiner la charge"],e:"Apr\xE8s un arr\xEAt brusque, la charge continue sur sa lanc\xE9e. D\xE9marrez en vitesse lente et ralentissez t\xF4t : la charge reste sous le crochet."},lesson:["D\xE9marrez en vitesse lente, puis acc\xE9l\xE9rez.","Ralentissez t\xF4t, avant la zone de d\xE9pose.","Pour arr\xEAter le balancement, faites un petit mouvement dans le sens de la charge."],cam:{pos:[-7.5,3.2,8],look:[-6,1.5,0]},bad:{dur:13,setup(i){let e=i.world;this.ld=e.load({kind:"bloc",size:[1,.8,1],mass:2e3,x:-13,z:0,label:"2 000 kg",sling:1.4,slingColor:7040885}),e.obstacle(-3.6,0,1.2,2.4,2.4,{kind:"pile",label:"pile de caisses"}),this.wk=e.worker(-3,3.2,{ry:-1.8}),Ci(i,this.ld,.6)},script:[{t:.5,do:i=>He(i,{bridge:1,fast:!0})},{when(i){return i.sim.x>-6.6},do(i){He(i,{}),i.sim.setEstop(!0)}}],caps:[[0,"D\xE9marrage direct en vitesse rapide."],[5,"Arr\xEAt d'un coup, pr\xE8s de la pile."],[7,"La charge continue sur sa lanc\xE9e et frappe la pile."]]},good:{dur:24,setup(i){vt[1].bad.setup.call(this,i)},script:[{t:.5,do:i=>He(i,{bridge:1})},{t:3,do:i=>He(i,{bridge:1,fast:!0})},{when(i){return i.sim.x>-9.4},do:i=>He(i,{bridge:1})},{when(i){return i.sim.x>-7.4},do:i=>He(i,{})},{when(i){return!i.sim.moving&&i.sim.thx>.02},do:i=>He(i,{bridge:1})},{when(i){return i.sim.vx>.12},do:i=>He(i,{})}],caps:[[0,"D\xE9marrage en vitesse lente, puis rapide."],[8,"Ralentissement t\xF4t, avant la pile."],[13,"Un petit mouvement dans le sens de la charge arr\xEAte le balancement."]]}},{id:"biais",title:"Lev\xE9e en biais",icon:"\u2197",summary:"L'op\xE9rateur l\xE8ve la charge sans centrer le crochet au-dessus.",predict:"Le crochet n'est pas au-dessus de la caisse. L'\xE9lingueur se tient du m\xEAme c\xF4t\xE9 que le crochet. Que va-t-il se passer ?",focus:"Observez la position du crochet par rapport au centre de la caisse.",quiz:{q:"Quel geste pr\xE9vient le d\xE9part en balancier de la charge au d\xE9collage ?",a:["Centrer le crochet au-dessus de la charge","Lever vite pour d\xE9coller la charge d'un coup","Faire retenir la charge par l'\xE9lingueur","Tirer la charge vers le crochet avec le palan"],e:"Si le crochet n'est pas au-dessus du centre, la charge part en balancier au d\xE9collage. Centrez le crochet, faites une lev\xE9e d'essai \xE0 10 cm et tenez-vous loin de la charge."},lesson:["Placez le crochet \xE0 la verticale du centre de gravit\xE9.","Faites une lev\xE9e d'essai \xE0 10 cm du sol.","Tenez-vous loin de la charge au d\xE9collage."],cam:{pos:[-1,2.4,7],look:[-1,1.2,0]},bad:{dur:12,setup(i){let e=i.world;this.ld=e.load({kind:"caisse",size:[1.2,1,1.2],mass:1e3,x:1.2,z:0,label:"1 000 kg",sling:1.8}),this.wk=e.worker(-2.7,.5,{ry:Math.PI/2});let t=i.sim;t.x=-1.2,t.z=0,t.hookY=this.ld.hookYWhenTaut()-.3,t.attach(this.ld)},script:[{t:.8,do:i=>He(i,{hoist:1,fast:!0})},{t:4.2,do:i=>He(i,{})}],caps:[[0,"Le crochet est \xE0 2,4 m de la caisse. Mont\xE9e en vitesse rapide."],[3,"Au d\xE9collage, la caisse part en balancier."],[5,"Elle frappe l'\xE9lingueur."]]},good:{dur:16,setup(i){vt[2].bad.setup.call(this,i),this.wk.g.position.set(-2.7,0,3.4)},script:[{t:.5,do:i=>He(i,{bridge:1})},{when(i){return i.sim.x>1.1},do:i=>He(i,{})},{when(i){return i.sim.x>1.1&&!i.sim.moving},do:i=>He(i,{hoist:1})},{when(i){return i.sim.load&&i.sim.load.lifted&&i.sim.load.g.position.y>.1},do:i=>He(i,{})}],caps:[[0,"Le pont avance lentement : le crochet se place au-dessus du centre de la caisse."],[6,"L'\xE9lingueur se tient loin. Lev\xE9e d'essai \xE0 10 cm."],[11,"La caisse d\xE9colle \xE0 la verticale, sans balancement."]]}},{id:"angle",title:"Angle des \xE9lingues trop petit",icon:"\u2220",summary:"L'op\xE9rateur l\xE8ve une poutre longue avec des \xE9lingues trop courtes, \xE0 un angle de 18\xB0.",predict:"Les \xE9lingues sont courtes : elles font un angle de 18\xB0 avec la poutre. Que va-t-il se passer ?",focus:"Observez l'angle entre les \xE9lingues et la poutre.",quiz:{q:"Quel geste pr\xE9vient la rupture d'une \xE9lingue trop \xE0 plat ?",a:["Prendre des \xE9lingues plus longues ou un palonnier","Prendre des \xE9lingues plus courtes pour lever plus haut","Lever plus lentement pour r\xE9duire la force","Prot\xE9ger les coins de la poutre avec des cales"],e:"\xC0 18\xB0, la force dans chaque \xE9lingue est multipli\xE9e par 3,2. Des \xE9lingues plus longues ou un palonnier donnent un angle de 60\xB0 ou plus. La vitesse ne change pas cette force."},lesson:["Gardez un angle d'au moins 60\xB0 entre l'\xE9lingue et l'horizontale.","\xC0 30\xB0, chaque \xE9lingue porte toute la charge.","Pour une charge longue, utilisez des \xE9lingues plus longues ou un palonnier."],cam:{pos:[3,2.8,8],look:[0,2,0]},bad:{dur:12,setup(i){this.ld=i.world.load({kind:"poutre",size:[6,.4,.3],mass:1500,x:0,z:0,label:"1 500 kg",sling:.6}),i.world.worker(4.5,3.5,{ry:-2.2}),Ci(i,this.ld,.05)},script:[{t:.5,do:i=>He(i,{hoist:1})},{t:3,do:i=>He(i,{hoist:1,fast:!0})},{when(i){return i.sim.load&&i.sim.load.g.position.y>.9},do(i){He(i,{}),i.sim.breakSling(1)}}],caps:[[0,"Angle de 18\xB0 : la force dans chaque \xE9lingue est multipli\xE9e par 3,2."],[3,"La sangle d\xE9passe sa charge nominale."],[6,"Elle c\xE8de : la poutre tombe."]]},good:{dur:12,setup(i){this.ld=i.world.load({kind:"poutre",size:[6,.4,.3],mass:1500,x:0,z:0,label:"1 500 kg",sling:3.1}),i.world.worker(4.5,3.5,{ry:-2.2}),Ci(i,this.ld,.05)},script:[{t:.5,do:i=>He(i,{hoist:1})},{when(i){return i.sim.load&&i.sim.load.g.position.y>1.2},do:i=>He(i,{})}],caps:[[0,"\xC9lingues plus longues : angle de 60\xB0."],[4,"La force dans chaque \xE9lingue est multipli\xE9e par 1,15 seulement."],[8,"La poutre monte sans danger."]]}},{id:"fdc",title:"Fin de course d\xE9fectueuse",icon:"\u2912",summary:"L'op\xE9rateur monte la charge sans regarder, avec une fin de course qui ne fonctionne pas.",predict:"La fin de course haute ne fonctionne pas. L'op\xE9rateur monte la charge et regarde ailleurs. Que va-t-il se passer ?",focus:"Observez la distance entre le bloc-crochet et le tambour.",quiz:{q:"Quel geste pr\xE9vient le choc du bloc-crochet contre le tambour ?",a:["Essayer la fin de course \xE0 vide, au d\xE9but du quart","Monter jusqu'\xE0 la fin de course \xE0 chaque levage","Monter en vitesse rapide pour finir la lev\xE9e plus t\xF4t","Regarder la charge seulement au d\xE9but de la mont\xE9e"],e:"L'essai \xE0 vide trouve une fin de course d\xE9fectueuse avant le levage. Ensuite, regardez le crochet et arr\xEAtez toujours la mont\xE9e vous-m\xEAme."},lesson:["Faites l'essai de la fin de course au d\xE9but du quart, \xE0 vide et lentement.","Si elle ne fonctionne pas, retirez le pont du service.","Arr\xEAtez toujours la mont\xE9e avant la fin de course."],cam:{pos:[5,3,7],look:[0,4.5,0]},bad:{dur:16,setup(i){this.ld=i.world.load({kind:"caisse",size:[1.2,1,1.2],mass:700,x:0,z:0,label:"700 kg",sling:1.4}),i.world.worker(4,3,{ry:-2}),Ci(i,this.ld,3.8),i.sim.fdcWorking=!1},script:[{t:.5,do:i=>He(i,{hoist:1,fast:!0})}],caps:[[0,"La mont\xE9e continue en vitesse rapide."],[5.5,"La fin de course ne coupe pas la mont\xE9e."],[8.6,"Le bloc-crochet frappe le tambour : le c\xE2ble se rompt."]]},good:{dur:16,setup(i){i.world.worker(4,3,{ry:-2});let e=i.sim;e.x=0,e.z=0,e.hookY=5.5,i.safety.fdcAllowed=!0},script:[{t:.5,do:i=>He(i,{hoist:1})},{when(i){return i.sim.fdcHit},do:i=>He(i,{})},{t:9,do:i=>He(i,{hoist:-1})},{t:12,do:i=>He(i,{})}],caps:[[0,"Au d\xE9but du quart : essai de la fin de course, \xE0 vide et en vitesse lente."],[6,"La mont\xE9e s'arr\xEAte seule : la fin de course fonctionne."],[10,"Pendant le travail, l'op\xE9rateur arr\xEAte toujours la mont\xE9e avant."]]}},{id:"mains",title:"Charge guid\xE9e avec les mains",icon:"\u270B",summary:"Un travailleur guide une poutre avec les mains, entre la charge et une colonne.",predict:"Un travailleur tient la poutre avec les mains, pr\xE8s d'une colonne. Que va-t-il se passer ?",focus:"Observez l'espace entre la poutre, le travailleur et la colonne.",quiz:{q:"Quel geste pr\xE9vient l'\xE9crasement entre la charge et une colonne ?",a:["Guider la charge avec un c\xE2ble guide, \xE0 distance","Guider la charge avec des gants, \xE0 deux mains","Se placer entre la charge et la colonne pour la freiner","Pousser la charge avec le pied quand elle approche"],e:"La charge balance et peut coincer une personne contre un obstacle. Le c\xE2ble guide garde la personne loin de la charge."},lesson:["Ne guidez jamais une charge avec les mains.","Utilisez un c\xE2ble guide, \xE0 distance de la charge.","Ne vous placez jamais entre la charge et un obstacle."],cam:{pos:[5,3,.5],look:[-3,1.3,8]},bad:{dur:12,setup(i){this.ld=i.world.load({kind:"poutre",size:[6,.4,.3],mass:1200,x:-3,z:6.4,label:"1 200 kg",sling:2.4}),this.wk=i.world.worker(-3,6.9,{ry:Math.PI}),this.wk.ghost=!0,Ci(i,this.ld,.8)},script:[{t:.5,do:i=>He(i,{trolley:1,fast:!0})},{t:3.2,do:i=>He(i,{})},{when(i){return i.sim.load&&i.sim.load.z>8.1},do(i){vt[5].bad.wk.fall(-1)}}],tick(i){let e=this.ld,t=this.wk;!t.fallen&&e&&(t.g.position.z=Math.min(9,e.z+.5))},caps:[[0,"Le travailleur tient la poutre avec les mains."],[3,"Le chariot avance vers la colonne."],[5,"La poutre balance : le travailleur est coinc\xE9 contre la colonne."]]},good:{dur:12,setup(i){this.ld=i.world.load({kind:"poutre",size:[6,.4,.3],mass:1200,x:-3,z:5.4,label:"1 200 kg",sling:2.4,tag:!0}),this.wk=i.world.worker(3.2,7.8,{ry:-2,helmet:16777215}),this.wk.tagHolder=!0,this.ld.tagHolder=this.wk,Ci(i,this.ld,.8)},script:[{t:.5,do:i=>He(i,{trolley:1})},{t:5,do:i=>He(i,{})}],caps:[[0,"Le travailleur tient un c\xE2ble guide, \xE0 4 m de la poutre."],[4,"Vitesse lente : la poutre ne balance presque pas."],[8,"Personne ne se trouve entre la charge et la colonne."]]}}];var Fn=[{tab:"home",n:0,title:"Accueil",icon:"accueil",goal:"Situer la formation",lead:""},{tab:"theory",n:1,title:"S\xE9curit\xE9",icon:"securite",goal:"Reconna\xEEtre les risques",lead:"Objectif : reconna\xEEtre les situations \xE0 risque du levage et appliquer les r\xE8gles de pr\xE9vention.",voice:"\xC9tape 1 : la s\xE9curit\xE9. Objectif : reconna\xEEtre les situations \xE0 risque du levage, et appliquer les r\xE8gles de pr\xE9vention. Chaque vignette pr\xE9sente un risque, avec une image. Regardez l'image : elle montre ce qui se passe."},{tab:"discover",n:2,title:"Le pont roulant",icon:"pont",goal:"Conna\xEEtre ses pi\xE8ces",lead:"Objectif : nommer les pi\xE8ces essentielles du pont roulant et savoir \xE0 quoi elles servent.",voice:"\xC9tape 2 : le pont roulant. Objectif : nommer les pi\xE8ces du pont roulant, et savoir \xE0 quoi elles servent. Choisissez une pi\xE8ce dans la liste : elle s'allume sur le pont. Pour chaque pi\xE8ce marqu\xE9e d'une \xE9toile, retenez son r\xF4le et la r\xE8gle de s\xE9curit\xE9 qui va avec."},{tab:"demo",n:3,title:"Pr\xE9vention",icon:"demos",goal:"Retenir les bons gestes",lead:"Objectif : reconna\xEEtre une situation \xE0 risque dans des sc\xE8nes r\xE9elles et retenir le geste s\xE9curitaire.",voice:"\xC9tape 3 : la pr\xE9vention. Chaque film reconstitue une situation de travail r\xE9elle. Le film montre d'abord la pratique \xE0 risque, puis la m\xEAme sc\xE8ne au ralenti, puis la bonne pratique. Avant chaque film, demandez-vous : quel est le risque ?"},{tab:"synth",n:4,title:"R\xE9vision",icon:"synthese",goal:"R\xE9viser et se pr\xE9parer",lead:"Objectif : r\xE9viser toute la mati\xE8re et retenir les r\xE8gles d'or avant la pratique. Seuil de r\xE9ussite : 80 %.",voice:"\xC9tape 4 : la r\xE9vision. Faites le quiz de r\xE9vision. Ensuite, relisez les dix r\xE8gles d'or. V\xE9rifiez si vous \xEAtes pr\xEAt, et voyez la suite : la pratique sur un vrai pont roulant, avec votre instructeur."},{tab:"ex",n:5,title:"Conduite",icon:"conduite",practice:!0,goal:"Appliquer les r\xE8gles",lead:"Objectif : man\u0153uvrer le pont roulant selon les r\xE8gles, de l'inspection \xE0 la d\xE9pose de la charge.",voice:"La conduite. Chaque exercice commence par l'inspection avant utilisation. Pendant l'exercice, le simulateur surveille les r\xE8gles de s\xE9curit\xE9. Un bilan s'affiche \xE0 la fin."}],Dl=[{id:"decouvre",t:"Je d\xE9couvre",d:"Je n'ai jamais utilis\xE9 de pont roulant.",path:"Faites les \xE9tapes dans l'ordre. Chaque \xE9tape s'ouvre quand la pr\xE9c\xE9dente est termin\xE9e.",start:"Commencer l'\xE9tape 1"},{id:"connais",t:"Je connais d\xE9j\xE0",d:"J'ai d\xE9j\xE0 utilis\xE9 un pont roulant.",path:"Chaque \xE9tape commence par son quiz. Si vous r\xE9ussissez le quiz (80 %), l'\xE9tape est termin\xE9e. Sinon, lisez l'\xE9tape, puis refaites le quiz.",start:"Faire le quiz de l'\xE9tape 1"},{id:"experimente",t:"Je suis exp\xE9riment\xE9",d:"J'utilise un pont roulant depuis plusieurs ann\xE9es.",path:"Faites d'abord le test de positionnement sur toute la mati\xE8re (15 questions). Si vous le r\xE9ussissez (80 %), toutes les \xE9tapes et la conduite s'ouvrent.",start:"Faire le test de positionnement"},{id:"enseignant",t:"Je suis enseignant",d:"J'anime la formation en classe.",path:"Toutes les \xE9tapes sont ouvertes. Les outils de l'animateur sont dans le menu \u2699.",start:"Ouvrir l'\xE9tape 1"}],zl=i=>Dl.find(e=>e.id===i)||null,Fh=4,xs=i=>Fn.find(e=>e.tab===i),la="Bienvenue dans la formation sur l'utilisation s\xE9curitaire du pont roulant. Une charge suspendue est une \xE9nergie en attente : si elle tombe ou si elle balance, elle blesse. La formation pr\xE9sente les r\xE8gles de s\xE9curit\xE9, les pi\xE8ces du pont roulant, des situations r\xE9elles reconstitu\xE9es et une r\xE9vision. Ensuite, le simulateur permet de pratiquer sans danger.",nn=[{t:"Cadre l\xE9gal (Qu\xE9bec)",w:"Loi",d:"Si vous n'\xEAtes pas form\xE9, vous ne voyez pas les **dangers**. C'est pourquoi la loi vous oblige \xE0 suivre une **formation** avant d'utiliser un pont roulant.",p:["Un instructeur doit vous donner une formation **th\xE9orique et pratique** (RSST, art. 254.1).","Vous apprenez \xE0 **v\xE9rifier le pont** et les \xE9lingues, et \xE0 suivre les **r\xE8gles de s\xE9curit\xE9**.","La norme **CSA B167** donne les r\xE8gles pour construire, v\xE9rifier, r\xE9parer et utiliser un pont roulant (CSA B167, \xE9dition en vigueur).","Votre employeur a aussi ses **propres r\xE8gles** : o\xF9 lever, qui fait les signaux, quelles \xE9lingues utiliser. Suivez-les."],img:"Trois exigences : \xEAtre form\xE9, v\xE9rifier le pont \xE0 chaque quart, suivre la norme CSA B167."},{t:"Charge nominale",w:"Capacit\xE9",d:"Une charge trop lourde peut **casser le c\xE2ble** ou une \xE9lingue. La charge tombe d'un coup.",p:["La **charge nominale** est le poids maximal que le pont peut lever. Elle est \xE9crite sur la **plaque** du pont. Ne la d\xE9passez jamais.","Additionnez le poids de la charge **et** le poids des \xE9lingues, des manilles et du palonnier.","Chaque \xE9lingue a une **\xE9tiquette** avec son poids maximal. Pas d'\xE9tiquette ou \xE9tiquette illisible : n'utilisez pas l'\xE9lingue.","Vous ne connaissez pas le poids ? **Ne levez pas.** Cherchez le poids sur le bon de livraison ou sur la pi\xE8ce.","Certains ponts ont un **limiteur de charge**. Il prot\xE8ge le pont, mais il ne sert pas \xE0 peser la charge."],img:"Pont de 5 t : 4,2 t + 0,1 t d'accessoires, c'est permis. 6 t, c'est trop lourd."},{t:"\xC9lingage et angle des \xE9lingues",w:"\xC9lingage",d:"Plus les \xE9lingues sont **\xE0 plat**, plus elles forcent. \xC0 30\xB0, chaque \xE9lingue porte **tout le poids** de la charge.",p:["Gardez les \xE9lingues **bien droites** : au moins **60\xB0** avec le dessus de la charge. Sous **30\xB0**, ne levez pas.","\xC0 60\xB0, chaque \xE9lingue force un peu plus (\xD7 **1,15**). \xC0 45\xB0, \xD7 **1,41**. \xC0 30\xB0, \xD7 **2**.","Le **type d'\xE9lingage** change la charge nominale de l'\xE9lingue : **vertical**, **n\u0153ud coulant** ou **panier**. En n\u0153ud coulant, elle est plus basse. Lisez l'\xE9tiquette.","Mettez des **protections** sur les coins coupants de la charge.","Ne faites **jamais de n\u0153ud** dans une \xE9lingue. Ne la r\xE9parez pas vous-m\xEAme."],img:"M\xEAme charge, 2 \xE9lingues. Plus les \xE9lingues sont \xE0 plat, plus elles forcent."},{t:"Centre de gravit\xE9 et crochet",w:"\xC9quilibre",d:"Si le crochet n'est pas **juste au-dessus du centre** de la charge, la charge **penche** quand elle quitte le sol. Elle peut glisser des \xE9lingues.",p:["Placez le **crochet juste au-dessus du centre** de la charge.","Montez la charge de **10 cm** seulement, puis arr\xEAtez. V\xE9rifiez qu'elle reste droite et que les \xE9lingues tiennent.","Ne tirez **jamais** une charge de c\xF4t\xE9. Ne la tra\xEEnez pas sur le plancher.","Accrochez l'\xE9lingue **au fond du crochet**, pas sur la pointe. Le **linguet** (la petite barri\xE8re) doit \xEAtre ferm\xE9."],img:"Crochet au-dessus du centre (point jaune) : la charge reste droite. Crochet \xE0 c\xF4t\xE9 : la charge penche."},{t:"Balancement de la charge",w:"Balancement",d:"Si vous partez ou arr\xEAtez **trop vite**, la charge **se balance**. Elle peut frapper une personne ou un objet.",p:["Partez et arr\xEAtez **doucement**. Allez **lentement** pr\xE8s des obstacles et pour d\xE9poser la charge.","Pour arr\xEAter le balancement, faites un **petit mouvement** dans le **m\xEAme sens** que la charge.","Pour une charge longue, l'\xE9lingueur la guide avec un **c\xE2ble guide**, de loin. Ne guidez jamais une charge avec vos mains.","Attendez que le pont soit **arr\xEAt\xE9** avant de changer de direction.","Avec la bo\xEEte de commande, **marchez \xE0 c\xF4t\xE9** de la charge, **jamais dessous ni \xE0 reculons**. Gardez une voie libre pour vous retirer."],img:"Le chariot part d'un coup : la charge reste en arri\xE8re, puis elle se balance."},{t:"Zone de levage et personnes",w:"Personnes",d:"Une charge suspendue peut **tomber** \xE0 tout moment. Si quelqu'un est dessous, il peut **mourir**.",p:["Ne passez **jamais une charge au-dessus d'une personne**. Faites le tour.","Mettez des **c\xF4nes ou un ruban** autour de la zone. Personne ne passe sous la charge.","**Klaxonnez** avant de d\xE9placer le pont pr\xE8s des travailleurs.","Transportez la charge **le plus bas possible**, juste assez haut pour passer au-dessus des obstacles.","Ne laissez **jamais** une charge suspendue sans surveillance.","**Ne montez jamais** sur la charge ou sur le crochet. Le pont roulant ne l\xE8ve **pas de personnes**."],img:"La charge (pointill\xE9) fait le tour du poste de travail. Personne n'est sous la charge."},{t:"Communication et signaux",w:"Signaux",d:"Si vous comprenez mal un signal, vous faites le **mauvais mouvement**. La charge peut frapper l'\xE9lingueur.",p:["Si vous ne voyez pas bien la charge, un **signaleur** vous guide. Le signaleur est la personne d\xE9sign\xE9e pour donner les signaux.","Utilisez les **signaux \xE0 bras officiels**. Seul le signaleur donne les signaux de mouvement.","**Tout le monde** peut donner le signal d'**arr\xEAt d'urgence**. Arr\xEAtez tout de suite.","Un signal n'est **pas clair** ? Arr\xEAtez et demandez de le refaire."],img:"Les signaux \xE0 bras : monter, descendre, d\xE9placer le pont, d\xE9placer le chariot, arr\xEAt, arr\xEAt d'urgence."},{t:"Inspection et fin de course",w:"Inspection",d:"Un c\xE2ble us\xE9, un crochet ouvert ou un frein faible **cassent sans avertir**.",p:["**V\xE9rifiez** le pont et les \xE9lingues **au d\xE9but de chaque quart**.","Essayez \xE0 vide et lentement : l'**arr\xEAt d'urgence**, le **frein**, le **klaxon** et la **fin de course haute**.","La **fin de course haute** arr\xEAte le crochet avant qu'il frappe le haut du pont. C'est une s\xE9curit\xE9 : ne vous en servez pas pour arr\xEAter.","Un probl\xE8me ? **N'utilisez pas** le pont. Mettez une \xE9tiquette et avertissez votre superviseur.","Une personne qualifi\xE9e fait aussi l'**inspection p\xE9riodique** du pont. Elle note les r\xE9sultats dans le **registre** (CSA B167)."],img:"\xC0 v\xE9rifier : c\xE2ble, crochet et linguet, \xE9lingues, bo\xEEte de commande, arr\xEAt d'urgence, fin de course."},{t:"\xC9nergie et cadenassage",w:"\xC9nergie",d:"Pendant un entretien ou une r\xE9paration, si le pont **d\xE9marre**, il peut \xE9craser le travailleur. Les **barres collectrices** du pont sont sous tension.",p:["Avant un **entretien**, une **r\xE9paration** ou un **d\xE9blocage**, il faut **cadenasser** le pont (RSST, art. 188.1 \xE0 188.13).","Coupez le courant avec le **sectionneur principal** et mettez votre **cadenas personnel**.","Ne montez jamais sur le pont sans permission. Restez **loin des barres collectrices**.","**Panne de courant** avec une charge en l'air ? Rel\xE2chez tous les boutons. Faites d\xE9gager la zone sous la charge. Restez pr\xE8s de la charge.","\xC0 la fin du quart, **d\xE9posez la charge**, montez le crochet plus haut que les t\xEAtes et coupez le courant."],img:"Sectionneur principal coup\xE9 et cadenass\xE9 : le pont ne peut pas d\xE9marrer pendant l'entretien."}],vs=[{id:"monter",t:"Monter",d:"L'avant-bras est vertical, l'index pointe vers le haut. La main fait de petits cercles."},{id:"descendre",t:"Descendre",d:"Le bras est tendu vers le bas, l'index pointe vers le sol. La main fait de petits cercles."},{id:"pont",t:"D\xE9placer le pont",d:"Le bras est tendu vers l'avant, la main ouverte et un peu lev\xE9e. La main pousse dans le sens du d\xE9placement."},{id:"chariot",t:"D\xE9placer le chariot",d:"La paume est vers le haut, les doigts sont ferm\xE9s. Le pouce indique le sens du d\xE9placement."},{id:"arret",t:"Arr\xEAt",d:"Le bras est tendu, la paume vers le bas. Le bras bouge de gauche \xE0 droite."},{id:"urgence",t:"Arr\xEAt d'urgence",d:"Les 2 bras sont tendus, les paumes vers le bas. Les bras bougent vite de gauche \xE0 droite."},{id:"lentement",t:"Lentement",d:"Une main donne le signal du mouvement. L'autre main reste immobile devant la premi\xE8re."}],Zs=["Vue d'ensemble","Structure","Chariot et palan","Commandes et s\xE9curit\xE9","Accessoires de levage"],nt=[{id:"pont",g:0,s:!0,n:"Pont roulant (vue d'ensemble)",d:"Le pont roulant l\xE8ve et d\xE9place des charges dans un b\xE2timent. Il se d\xE9place sur 2 rails fix\xE9s en hauteur. Il fait 3 mouvements : le pont, le chariot et le levage.",r:"Le pont roulant couvre toute la zone de travail : la charge peut passer au-dessus de n'importe quel poste. Planifiez le trajet avant de lever."},{id:"chemin",g:0,s:!1,n:"Chemin de roulement",d:"Les 2 poutres fix\xE9es aux colonnes du b\xE2timent portent les rails. Le pont roule sur ces rails, sur toute la longueur de la trav\xE9e.",r:"Ne rangez rien sur le chemin de roulement. Un objet peut tomber quand le pont passe."},{id:"poutre",g:1,s:!0,n:"Poutres principales",d:"Les 2 poutres principales traversent la trav\xE9e. Elles portent le chariot et la charge. La plaque, sur une poutre, indique la charge nominale.",r:"Ne d\xE9passez jamais la charge nominale du pont. Une surcharge peut d\xE9former la structure."},{id:"sommier",g:1,s:!0,n:"Sommiers",d:"Les sommiers sont aux 2 extr\xE9mit\xE9s des poutres principales. Ils portent les galets qui roulent sur les rails.",r:"Un bruit anormal ou un pont qui se met en travers indique un probl\xE8me de galet. Arr\xEAtez et avisez."},{id:"galets",g:1,s:!1,n:"Galets de roulement",d:"Les galets roulent sur les rails du chemin de roulement. Un moteur et un frein entra\xEEnent le pont.",r:"Le pont prend une distance pour s'arr\xEAter. Anticipez l'arr\xEAt, surtout avec une charge lourde."},{id:"butoirs",g:1,s:!0,n:"Butoirs et arr\xEAts de fin de voie",d:"Les butoirs amortissent le choc en fin de course. Les arr\xEAts emp\xEAchent le pont et le chariot de sortir des rails.",r:"Ne frappez pas les butoirs volontairement. Ralentissez en vitesse lente pr\xE8s des extr\xE9mit\xE9s."},{id:"marques",g:1,s:!0,n:"Marques de direction",d:"Les lettres N, S, E et O sur le pont et au sol indiquent le sens des mouvements. Elles correspondent aux boutons de la bo\xEEte de commande.",r:"Avant de bouger, v\xE9rifiez la marque de direction. Un bouton mal choisi envoie la charge dans le mauvais sens."},{id:"chariot",g:2,s:!0,n:"Chariot",d:"Le chariot porte le palan. Il roule sur les poutres principales, d'un c\xF4t\xE9 \xE0 l'autre de la trav\xE9e.",r:"Le mouvement du chariot fait balancer la charge comme le mouvement du pont. D\xE9marrez doucement."},{id:"palan",g:2,s:!0,n:"Palan",d:"Le palan monte et descend la charge. Il comprend le moteur de levage, le r\xE9ducteur, le tambour et le frein.",r:"Faites une lev\xE9e d'essai \xE0 10 cm : le frein du palan doit retenir la charge sans glisser."},{id:"tambour",g:2,s:!0,n:"Tambour",d:"Le tambour enroule le c\xE2ble de levage dans des rainures. Il tourne dans un sens pour monter, dans l'autre pour descendre.",r:"Gardez au moins 2 tours de c\xE2ble sur le tambour quand le crochet est au plus bas."},{id:"cable",g:2,s:!0,n:"C\xE2ble de levage",d:"Le c\xE2ble d'acier relie le tambour au bloc-crochet. Il passe dans les poulies plusieurs fois : c'est le mouflage.",r:"Si le c\xE2ble a des fils cass\xE9s, un \xE9crasement, une boucle ou de la rouille, n'utilisez pas le pont."},{id:"bloc",g:2,s:!0,n:"Bloc-crochet",d:"Le bloc-crochet porte les poulies et le crochet. Son poids garde le c\xE2ble tendu \xE0 vide.",r:"Ne laissez pas le bloc-crochet frapper une personne. \xC0 vide, il balance aussi."},{id:"crochet",g:2,s:!0,n:"Crochet",d:"Le crochet re\xE7oit les \xE9lingues. Il pivote pour orienter la charge.",r:"Un crochet ouvert ou tordu est retir\xE9 du service. Placez la charge au fond du crochet, jamais sur la pointe."},{id:"linguet",g:2,s:!0,n:"Linguet de s\xE9curit\xE9",d:"Le linguet ferme l'ouverture du crochet. Il emp\xEAche les \xE9lingues de sortir du crochet.",r:"Si le linguet est absent, bloqu\xE9 ouvert ou cass\xE9, n'utilisez pas le crochet."},{id:"fdc",g:2,s:!0,n:"Fin de course haute",d:"L'interrupteur de fin de course arr\xEAte la mont\xE9e avant que le bloc-crochet touche le tambour.",r:"Faites l'essai au d\xE9but du quart, \xE0 vide et lentement. Ne l'utilisez jamais comme arr\xEAt normal."},{id:"boite",g:3,s:!0,n:"Bo\xEEte de commande",d:"La bo\xEEte de commande suspendue porte les boutons des mouvements, le klaxon et l'arr\xEAt d'urgence. Un premier cran donne la vitesse lente, un deuxi\xE8me la vitesse rapide.",r:"Si vous rel\xE2chez un bouton, le mouvement s'arr\xEAte. Ne bloquez jamais un bouton."},{id:"urgence",g:3,s:!0,n:"Bouton d'arr\xEAt d'urgence",d:"Le bouton rouge en forme de champignon coupe tous les mouvements. Tournez-le pour le r\xE9armer.",r:"Faites l'essai au d\xE9but du quart. En cas de doute, appuyez."},{id:"sectionneur",g:3,s:!0,n:"Sectionneur principal",d:"Le sectionneur, au mur, coupe l'alimentation \xE9lectrique du pont roulant.",r:"Pour l'entretien, ouvrez-le et cadenassez-le. Chaque travailleur pose son propre cadenas."},{id:"plaque",g:3,s:!0,n:"Plaque de charge nominale",d:"La plaque indique la charge maximale que le pont peut lever. Elle est lisible du sol.",r:"Le poids de la charge et des accessoires ne d\xE9passe jamais cette valeur."},{id:"klaxon",g:3,s:!1,n:"Klaxon",d:"Le klaxon avertit les personnes avant et pendant un mouvement.",r:"Klaxonnez avant de d\xE9placer le pont pr\xE8s des travailleurs."},{id:"gyrophare",g:3,s:!1,n:"Gyrophare et point lumineux",d:"Le gyrophare tourne pendant les mouvements. Le point lumineux au sol montre o\xF9 se trouve la charge.",r:"Le point lumineux n'enl\xE8ve pas l'obligation de regarder la charge pendant tout le trajet."},{id:"feston",g:3,s:!1,n:"Feston",d:"Les c\xE2bles \xE9lectriques souples suspendus \xE0 des chariots alimentent le palan et la bo\xEEte de commande.",r:"Ne tirez pas sur le c\xE2ble de la bo\xEEte de commande. Tenez la bo\xEEte, pas son c\xE2ble."},{id:"collecteur",g:3,s:!1,n:"Barres collectrices",d:"Les barres le long du chemin de roulement am\xE8nent le courant au pont.",r:"Les barres sont sous tension. Ne vous en approchez pas sans cadenassage."},{id:"elingue",g:4,s:!0,n:"\xC9lingue en sangle",d:"La sangle en polyester entoure la charge. Elle ne raye pas les surfaces. Une \xE9tiquette indique sa charge nominale.",r:"Si la sangle a une coupure, une br\xFBlure ou une \xE9tiquette illisible, retirez-la du service."},{id:"chaine",g:4,s:!1,n:"\xC9lingue en cha\xEEne",d:"L'\xE9lingue en cha\xEEne d'alliage r\xE9siste aux ar\xEAtes et \xE0 la chaleur. Une plaque indique sa charge nominale.",r:"Si un maillon est allong\xE9, tordu ou us\xE9, retirez l'\xE9lingue du service."},{id:"manille",g:4,s:!1,n:"Manille",d:"La manille relie une \xE9lingue \xE0 un point de levage. Son axe se visse.",r:"Vissez l'axe \xE0 fond. Ne remplacez jamais l'axe par un boulon."},{id:"palonnier",g:4,s:!1,n:"Palonnier",d:"Le palonnier est une poutre de levage. Il r\xE9partit la charge et garde les \xE9lingues presque verticales.",r:"Le palonnier a sa propre plaque de charge nominale. Son poids compte dans le poids \xE0 lever."},{id:"guide",g:4,s:!0,n:"C\xE2ble guide",d:"Le c\xE2ble guide est attach\xE9 \xE0 la charge. L'\xE9lingueur le tient pour contr\xF4ler la rotation et le balancement.",r:"Tenez-vous loin de la charge. Ne guidez jamais une charge avec les mains."}],ca=[{s:"theory",q:"Un nouvel employ\xE9 conna\xEEt les boutons de la bo\xEEte de commande. Peut-il utiliser le pont roulant ?",a:["Non, pas avant une formation th\xE9orique et pratique","Oui, s'il lit d'abord la plaque de charge nominale du pont","Oui, si un coll\xE8gue exp\xE9riment\xE9 le regarde faire","Non, seul le superviseur peut utiliser le pont"],c:0,e:"Conna\xEEtre les boutons ne suffit pas : il faut aussi savoir v\xE9rifier le pont, \xE9linguer et lire les signaux. Un instructeur donne une formation th\xE9orique et pratique (RSST, art. 254.1)."},{s:"theory",q:"Le pont a une charge nominale de 5 t. La charge p\xE8se 4,9 t et le palonnier 0,3 t. Que faites-vous ?",a:["Je ne l\xE8ve pas : le total est de 5,2 t","Je l\xE8ve : la charge seule p\xE8se moins de 5 t","Je l\xE8ve en vitesse lente pour r\xE9duire l'effort","Je l\xE8ve : le limiteur bloquera une surcharge"],c:0,e:"Le poids des accessoires compte : 4,9 t + 0,3 t = 5,2 t. La vitesse lente ne r\xE9duit pas le poids. Le limiteur prot\xE8ge le pont, mais il ne sert pas \xE0 peser."},{s:"theory",q:"Le pont a un limiteur de charge. Vous ne connaissez pas le poids de la caisse. Que faites-vous ?",a:["Je trouve le poids de la caisse avant de lever","Je l\xE8ve : le limiteur bloque si c'est trop lourd","Je l\xE8ve de 10 cm pour voir si le limiteur bloque","Je l\xE8ve en vitesse lente pour m\xE9nager le pont"],c:0,e:"Le limiteur ne sert pas \xE0 peser. Une \xE9lingue peut casser avant que le limiteur bloque la lev\xE9e. Cherchez le poids sur le bon de livraison ou sur la pi\xE8ce."},{s:"theory",q:"Les 2 \xE9lingues font un angle de 30\xB0 avec l'horizontale. Que faites-vous ?",a:["Je prends des \xE9lingues plus longues","Je l\xE8ve : \xE0 30\xB0, chaque \xE9lingue porte la moiti\xE9","Je l\xE8ve lentement pour r\xE9duire la force des \xE9lingues","Je prot\xE8ge les coins de la charge, puis je l\xE8ve"],c:0,e:"\xC0 30\xB0, la force dans chaque \xE9lingue double : chaque \xE9lingue porte tout le poids de la charge. La vitesse ne change pas cette force. Visez 60\xB0 ou plus ; sous 30\xB0, ne levez pas."},{s:"theory",q:"La charge p\xE8se 2 000 kg. Les 2 \xE9lingues font un angle de 30\xB0 avec l'horizontale. Quelle force porte chaque \xE9lingue ?",a:["2 000 kg","1 000 kg","1 150 kg","4 000 kg"],c:0,e:"Chaque \xE9lingue porte la moiti\xE9 du poids (1 000 kg), multipli\xE9e par le facteur d'angle. \xC0 30\xB0, le facteur est 2 : 1 000 kg \xD7 2 = 2 000 kg."},{s:"theory",q:"Une \xE9lingue a une charge nominale de 2 000 kg en levage vertical. Vous l'utilisez en n\u0153ud coulant. Que faites-vous ?",a:["Je lis l'\xE9tiquette : en n\u0153ud coulant, la valeur est plus basse","Je compte 2 000 kg : le type d'\xE9lingage ne change pas la valeur","Je compte 4 000 kg : le n\u0153ud coulant serre mieux la charge","Je compte 2 000 kg si l'angle reste de 60\xB0 ou plus"],c:0,e:"En n\u0153ud coulant, l'\xE9lingue se plie autour de la charge : sa charge nominale baisse. L'\xE9tiquette donne la valeur pour chaque type d'\xE9lingage : vertical, n\u0153ud coulant et panier."},{s:"theory",q:"Pourquoi arr\xEAter la charge \xE0 10 cm du sol apr\xE8s le d\xE9collage ?",a:["Pour v\xE9rifier l'\xE9quilibre, les \xE9lingues et le frein","Pour laisser le limiteur peser la charge","Pour laisser le c\xE2ble se placer dans les rainures du tambour","Pour v\xE9rifier que la vitesse lente fonctionne"],c:0,e:"\xC0 10 cm, un probl\xE8me d'\xE9quilibre, d'\xE9lingage ou de frein est visible sans danger : la charge ne tombe pas de haut. Si la charge penche, d\xE9posez-la et corrigez l'\xE9lingage."},{s:"theory",q:"Le crochet est \xE0 1 m du centre de la caisse. Que faites-vous avant de lever ?",a:["Je centre le crochet avec le pont ou le chariot","Je l\xE8ve lentement : la caisse va se centrer seule sous le crochet","Je demande \xE0 l'\xE9lingueur de retenir la caisse","Je raccourcis une \xE9lingue pour compenser l'\xE9cart"],c:0,e:"Une lev\xE9e en biais fait balancer la charge au d\xE9collage. La charge peut frapper l'\xE9lingueur, et le c\xE2ble peut sortir des rainures du tambour."},{s:"theory",q:"Apr\xE8s un arr\xEAt, la charge se balance vers le nord. Comment arr\xEAter le balancement ?",a:["Un petit mouvement vers le nord","Un mouvement rapide vers le sud, contre la charge","L'\xE9lingueur retient la charge avec les mains","Je descends la charge au sol en vitesse rapide"],c:0,e:"Un petit mouvement dans le sens du balancement replace le crochet au-dessus de la charge. Un mouvement rapide en sens contraire augmente le balancement."},{s:"theory",q:"Un travailleur est \xE0 son poste, sur le trajet de la charge. Que faites-vous ?",a:["Je klaxonne, puis je contourne ou j'attends qu'il parte","Je monte la charge plus haut que sa t\xEAte et je passe au-dessus","Je klaxonne et je passe vite au-dessus de son poste","Je passe en vitesse lente au-dessus de son poste"],c:0,e:"Une charge suspendue peut tomber \xE0 tout moment. Ne passez jamais au-dessus d'une personne : m\xEAme haut, m\xEAme lentement, m\xEAme apr\xE8s le klaxon."},{s:"theory",q:"\xC0 quelle hauteur transportez-vous la charge ?",a:["Le plus bas possible, juste au-dessus des obstacles","Le plus haut possible, au-dessus des t\xEAtes","\xC0 la hauteur des yeux, pour bien la voir","Au ras du sol, pour pouvoir la poser vite en cas de besoin"],c:0,e:"Une charge basse tombe de moins haut et balance moins. Elle doit quand m\xEAme passer au-dessus des obstacles sans les toucher."},{s:"theory",q:"Un coll\xE8gue veut monter sur le crochet pour atteindre une lumi\xE8re au plafond. Que faites-vous ?",a:["Je refuse : le pont roulant ne l\xE8ve pas de personnes","J'accepte s'il porte un harnais attach\xE9 au bloc-crochet","J'accepte si je monte le crochet en vitesse lente","J'accepte s'il se tient \xE0 la charge, pas au crochet"],c:0,e:"Le pont roulant l\xE8ve des charges, jamais des personnes. Un mouvement impr\xE9vu ou une chute peut tuer. Pour le travail en hauteur, utilisez un \xE9quipement fait pour lever des personnes."},{s:"theory",q:"Vous d\xE9placez une charge avec la bo\xEEte de commande. O\xF9 marchez-vous ?",a:["\xC0 c\xF4t\xE9 de la charge, face au trajet","Devant la charge, \xE0 reculons, pour la voir","Sous la charge, pour la garder droite","Derri\xE8re la charge, pr\xE8s de l'\xE9lingue"],c:0,e:"\xC0 c\xF4t\xE9 de la charge, vous voyez la charge et le trajet. \xC0 reculons, vous pouvez tr\xE9bucher. Sous la charge, vous \xEAtes dans la zone de chute."},{s:"theory",q:"Un travailleur qui n'est pas le signaleur fait le signal d'arr\xEAt d'urgence. Que faites-vous ?",a:["J'arr\xEAte tout de suite","Je continue : seul le signaleur donne les signaux","Je demande au signaleur de confirmer","Je termine le mouvement, puis j'arr\xEAte"],c:0,e:"Toute personne peut donner le signal d'arr\xEAt d'urgence. Ob\xE9issez tout de suite : la personne voit peut-\xEAtre un danger que vous ne voyez pas."},{s:"theory",q:"Le signaleur fait un signal que vous ne comprenez pas. Que faites-vous ?",a:["J'arr\xEAte et je demande de refaire le signal","Je fais le mouvement le plus probable, lentement","Je continue le mouvement en cours","Je klaxonne et je continue le mouvement"],c:0,e:"Un mauvais mouvement peut frapper l'\xE9lingueur. Un signal pas clair veut dire : arr\xEAtez."},{s:"theory",q:"\xC0 quoi sert la fin de course haute ?",a:["\xC0 couper la mont\xE9e si le bloc-crochet s'approche du tambour","\xC0 arr\xEAter la mont\xE9e \xE0 la bonne hauteur pendant chaque levage","\xC0 r\xE9duire la vitesse de mont\xE9e pr\xE8s du plafond","\xC0 bloquer la mont\xE9e si la charge est trop lourde"],c:0,e:"La fin de course haute est une s\xE9curit\xE9, pas une commande. Faites-en l'essai au d\xE9but du quart, \xE0 vide et lentement. Ensuite, arr\xEAtez toujours la mont\xE9e vous-m\xEAme."},{s:"theory",q:"Pendant l'inspection, vous trouvez des fils cass\xE9s sur le c\xE2ble de levage. Que faites-vous ?",a:["Je l'\xE9tiquette hors service et j'avise","J'utilise le pont seulement pour des charges l\xE9g\xE8res","Je coupe les fils qui d\xE9passent et je continue","Je note le d\xE9faut et je fais la lev\xE9e pr\xE9vue"],c:0,e:"Un c\xE2ble endommag\xE9 peut casser sans avertir, m\xEAme avec une charge l\xE9g\xE8re. Le pont reste hors service jusqu'\xE0 la r\xE9paration."},{s:"theory",q:"Une pi\xE8ce est coinc\xE9e dans le chariot. Le m\xE9canicien doit monter pour la d\xE9bloquer. Que faut-il faire avant ?",a:["Ouvrir le sectionneur principal et le cadenasser","Appuyer sur l'arr\xEAt d'urgence de la bo\xEEte de commande","Monter le crochet au plus haut, hors du passage","Dire \xE0 l'op\xE9rateur de ne pas toucher aux boutons"],c:0,e:"Un d\xE9blocage demande un cadenassage, comme un entretien ou une r\xE9paration. Un arr\xEAt d'urgence se r\xE9arme, et un avertissement s'oublie : seul le cadenas emp\xEAche un d\xE9marrage impr\xE9vu (RSST, art. 188.1 \xE0 188.13)."},{s:"theory",q:"Le courant coupe pendant que la charge est en l'air. Que faites-vous ?",a:["Je rel\xE2che les boutons et je reste l\xE0","Je pars chercher le m\xE9canicien, puis je reviens pr\xE8s de la charge","J'appuie plusieurs fois sur Monter pour relancer","Je demande \xE0 l'\xE9lingueur de soutenir la charge"],c:0,e:"Rel\xE2chez les boutons : au retour du courant, le pont ne repartira pas seul. Restez pr\xE8s de la charge et faites d\xE9gager la zone en dessous jusqu'\xE0 la d\xE9pose."},{s:"theory",q:"La charge est en l'air et vous devez quitter le poste. Que faites-vous ?",a:["Je d\xE9pose la charge avant de partir","Je monte la charge au-dessus des t\xEAtes et je pars","Je coupe le courant au sectionneur et je pars","J'appuie sur l'arr\xEAt d'urgence et je pars"],c:0,e:"Une charge suspendue peut tomber ou \xEAtre heurt\xE9e. Ne la laissez jamais sans surveillance : d\xE9posez-la avant de quitter le poste."},{s:"theory",q:"Une poutre de 6 m tourne pendant le transport. Comment l'\xE9lingueur la contr\xF4le-t-il ?",a:["Avec un c\xE2ble guide, loin de la charge","Avec les mains, du c\xF4t\xE9 oppos\xE9 \xE0 la colonne","Devant la poutre, pour la freiner","Avec une barre, en poussant le bout"],c:0,e:"Le c\xE2ble guide garde l'\xE9lingueur loin de la charge. Pr\xE8s de la charge, il peut \xEAtre coinc\xE9 entre la charge et un obstacle."},{s:"discover",q:"Quelle pi\xE8ce emp\xEAche les \xE9lingues de sortir du crochet ?",a:["Le linguet de s\xE9curit\xE9","Le bloc-crochet","La goupille de la manille","Le tambour"],c:0,e:"Le linguet ferme l'ouverture du crochet. S'il est cass\xE9, absent ou bloqu\xE9 ouvert, n'utilisez pas le crochet."},{s:"discover",q:"Sur la bo\xEEte de commande, quel bouton coupe tous les mouvements ?",a:["Le bouton d'arr\xEAt d'urgence","Le bouton Marche de la bo\xEEte","Le bouton Vitesse 2","Le bouton Descendre"],c:0,e:"Le bouton rouge en forme de champignon coupe tous les mouvements. Faites-en l'essai au d\xE9but du quart."},{s:"discover",q:"O\xF9 lisez-vous la charge maximale que le pont peut lever ?",a:["Sur la plaque de charge nominale","Sur l'\xE9tiquette de chaque \xE9lingue","Sur la bo\xEEte de commande","Sur le sectionneur principal"],c:0,e:"La plaque est sur une poutre, lisible du sol. L'\xE9tiquette de l'\xE9lingue donne seulement la charge nominale de l'\xE9lingue."},{s:"discover",q:"\xC0 quoi servent les marques N, S, E, O ?",a:["\xC0 relier chaque bouton au sens du mouvement","\xC0 indiquer le chemin vers les sorties de secours","\xC0 d\xE9limiter la zone de levage au sol","\xC0 indiquer o\xF9 ranger la bo\xEEte de commande"],c:0,e:"V\xE9rifiez la marque avant de bouger : un mauvais bouton envoie la charge dans le mauvais sens."},{s:"discover",q:"Crochet au plus bas, combien de tours de c\xE2ble restent sur le tambour ?",a:["Au moins 2 tours","Au moins un demi-tour","Aucun, si le c\xE2ble est neuf","Au moins 10 tours"],c:0,e:"Les tours qui restent sur le tambour soulagent la fixation du c\xE2ble. Sans eux, la fixation porte toute la charge et peut c\xE9der."},{s:"discover",q:"Quel accessoire garde l'\xE9lingueur loin de la charge ?",a:["Le c\xE2ble guide","Le palonnier","La manille","Le linguet de s\xE9curit\xE9"],c:0,e:"L'\xE9lingueur tient le c\xE2ble guide \xE0 distance. Il contr\xF4le la rotation de la charge sans se placer pr\xE8s d'elle."},{s:"discover",q:"Quelle pi\xE8ce coupe l'alimentation du pont pour l'entretien ?",a:["Le sectionneur principal","Le bouton d'arr\xEAt d'urgence","La fin de course haute","Le bouton Marche"],c:0,e:"Le sectionneur se cadenasse. L'arr\xEAt d'urgence ne remplace pas le cadenassage : une autre personne peut le r\xE9armer."},{s:"discover",q:"\xC0 quoi sert un palonnier ?",a:["\xC0 garder les \xE9lingues presque verticales","\xC0 augmenter la charge nominale du pont roulant","\xC0 remplacer les \xE9lingues us\xE9es","\xC0 amortir le balancement de la charge"],c:0,e:"Le palonnier r\xE9partit la charge et r\xE9duit l'angle des \xE9lingues. Il a sa propre plaque de charge nominale, et son poids compte dans le poids \xE0 lever."}],Ul="Toutes les vignettes de l'\xE9tape sont vues. Faites le quiz de l'\xE9tape pour v\xE9rifier ce que vous avez retenu.",ha=[{r:"Inspectez le pont et les accessoires avant chaque quart",art:{th:"Inspection et fin de course"}},{r:"Respectez la charge nominale, accessoires compris",art:{th:"Charge nominale"}},{r:"Gardez un angle des \xE9lingues de 60\xB0 ou plus",art:{th:"\xC9lingage et angle des \xE9lingues"}},{r:"Centrez le crochet sur la charge et faites une lev\xE9e d'essai \xE0 10 cm",art:{th:"Centre de gravit\xE9 et crochet"}},{r:"Ne passez jamais une charge au-dessus d'une personne",art:{th:"Zone de levage et personnes"}},{r:"Ne montez jamais sur la charge ou sur le crochet",art:{th:"Zone de levage et personnes"}},{r:"D\xE9marrez et arr\xEAtez doucement",art:{th:"Balancement de la charge"}},{r:"Klaxonnez avant de d\xE9placer le pont",art:{th:"Zone de levage et personnes"}},{r:"Arr\xEAtez si le signal n'est pas clair",art:{th:"Communication et signaux"}},{r:"Ne laissez jamais une charge suspendue sans surveillance",art:{th:"Zone de levage et personnes"}}].map((i,e)=>({...i,v:`R\xE8gle ${e+1}. ${i.r}.`})),Oh=[{s:"Je reconnais les situations \xE0 risque et les r\xE8gles de pr\xE9vention.",tab:"theory"},{s:"Je nomme les pi\xE8ces essentielles du pont roulant et leur fonction.",tab:"discover"},{s:"Je calcule l'effet de l'angle des \xE9lingues sur la force.",tab:"theory"},{s:"Je connais les signaux \xE0 bras normalis\xE9s.",tab:"theory"},{s:"Je sais quel geste pr\xE9vient chaque situation de la section Pr\xE9vention.",tab:"demo"},{s:"Je fais l'inspection avant utilisation sans oublier de point.",tab:"ex"}],Bh=[{t:"Pratique au simulateur",d:"Les exercices not\xE9s de la section Conduite."},{t:"Pratique supervis\xE9e",d:"Sur un vrai pont roulant, avec votre instructeur, d'abord \xE0 vide."},{t:"\xC9valuation",d:"L'instructeur \xE9value l'inspection, l'\xE9lingage et les man\u0153uvres."},{t:"Autorisation de l'employeur",d:"L'employeur autorise l'op\xE9rateur pour les ponts de son milieu."},{t:"Mise \xE0 jour",d:"Formation de rappel selon la politique de l'employeur et les changements d'\xE9quipement."}],oi=[{k:"zone",t:"Zone de travail",ok:"Zone d\xE9gag\xE9e, aucun obstacle sur le trajet du pont.",bad:"Une \xE9chelle est appuy\xE9e contre le chemin de roulement."},{k:"plaque",t:"Plaque de charge nominale",ok:"Plaque lisible du sol : 5 t.",bad:"Plaque absente : charge nominale inconnue."},{k:"boite",t:"Bo\xEEte de commande",ok:"Bo\xEEtier intact, boutons identifi\xE9s et lisibles.",bad:"Un bouton reste enfonc\xE9 quand on le rel\xE2che."},{k:"urgence",t:"Arr\xEAt d'urgence",ok:"L'arr\xEAt d'urgence coupe tous les mouvements.",bad:"Le pont continue de bouger apr\xE8s l'arr\xEAt d'urgence."},{k:"klaxon",t:"Klaxon",ok:"Le klaxon fonctionne.",bad:"Le klaxon ne fonctionne pas."},{k:"cable",t:"C\xE2ble de levage",ok:"C\xE2ble propre, bien enroul\xE9, aucun fil cass\xE9.",bad:"Plusieurs fils cass\xE9s et un \xE9crasement sur le c\xE2ble."},{k:"crochet",t:"Crochet",ok:"Crochet sans fissure, ouverture normale, il pivote librement.",bad:"Le crochet est ouvert : son ouverture est d\xE9form\xE9e."},{k:"linguet",t:"Linguet de s\xE9curit\xE9",ok:"Le linguet se ferme seul sur le crochet.",bad:"Le linguet est cass\xE9 et reste ouvert."},{k:"fdc",t:"Fin de course haute",ok:"\xC0 vide et lentement, la mont\xE9e s'arr\xEAte avant le tambour.",bad:"La mont\xE9e ne s'arr\xEAte pas : le bloc-crochet s'approche du tambour."},{k:"frein",t:"Frein du palan",ok:"Le crochet reste immobile quand on rel\xE2che le bouton.",bad:"Le crochet descend un peu apr\xE8s le rel\xE2chement du bouton."},{k:"marques",t:"Marques de direction",ok:"Les mouvements correspondent aux lettres N, S, E, O.",bad:"Le bouton Nord fait avancer le pont vers le sud."},{k:"elingue",t:"\xC9lingues",ok:"Sangles sans coupure, \xE9tiquettes lisibles.",bad:"Une sangle a une coupure et une \xE9tiquette illisible."}];var Je=i=>document.querySelector(i),yn=i=>[...document.querySelectorAll(i)],On=i=>String(i).replace(/[&<>"]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[e]),Li=i=>On(i).replace(/\*\*(.+?)\*\*/g,"<b>$1</b>"),_s=(i,e,t)=>Math.max(e,Math.min(t,i)),Nl=i=>{let e=[...i];for(let t=e.length-1;t>0;t--){let n=Math.floor(Math.random()*(t+1));[e[t],e[n]]=[e[n],e[t]]}return e},ua=["Un pont roulant est un appareil de levage. Il l\xE8ve et d\xE9place des charges lourdes dans un b\xE2timent, au-dessus du plancher.","Le pont de la formation est un **pont bipoutre de 5 t**. Il roule sur un chemin de roulement fix\xE9 aux colonnes. Le chariot porte le palan et roule sur les poutres.","Le pont fait **3 mouvements** : le pont (nord et sud), le chariot (est et ouest) et le levage (monter et descendre). L'op\xE9rateur commande les mouvements avec la **bo\xEEte de commande**.","Chaque mouvement a 2 vitesses. Un premier cran donne la vitesse lente. Un deuxi\xE8me cran donne la vitesse rapide."],kl=-Math.PI/2+.35,Fl=i=>`${i.n}. ${i.d} ${i.r}`,da=class{constructor(e){this.app=e,this.idx=-1,this.seen=new Set(e.store.get("partsSeen",[])),this.filter=e.store.get("partsFilter","key"),this.orbit={yaw:-Math.PI/4,pitch:.35,dist:24,target:new R(0,6,0)},this.cam={yaw:-Math.PI/4,pitch:.35,dist:24,target:new R(0,6,0)},this.buildList(),this.bindPointer(),Je("#xp-side").addEventListener("click",t=>{let n=t.target.closest("[data-act]");n&&(n.dataset.act==="xp-prev"&&this.step(-1),n.dataset.act==="xp-next"&&this.step(1),n.dataset.act==="xq-start"&&this.startQuiz())}),Je("#xp-foot").addEventListener("click",t=>{let n=t.target.closest("[data-act]");n&&n.dataset.act==="xp-prev"&&this.step(-1),n&&n.dataset.act==="xp-next"&&this.step(1)}),yn("#xp-view [data-view]").forEach(t=>t.addEventListener("click",n=>{n.stopPropagation(),this.setView(t.dataset.view)}))}buildList(){let e=nt.filter(s=>s.s).length;this.ref=new Map;let t=0;Zs.forEach((s,r)=>nt.forEach((a,o)=>{a.g===r&&this.ref.set(o,String(++t).padStart(2,"0"))}));let n=`<div class="xp-guide">
      <p class="xp-goal"><b>Objectif :</b> ${On(xs("discover").lead.replace(/^Objectif : /,""))}</p>
      <ol class="xp-steps"><li>Commencez par les pi\xE8ces <span class="star">\u2605</span> <b>essentielles</b>.</li><li>Choisissez une pi\xE8ce : elle <b>s'allume</b> sur le pont.</li><li>Lisez <b>\xE0 quoi elle sert</b> et sa <b>r\xE8gle de s\xE9curit\xE9</b>.</li></ol></div>
      <div class="xp-filter" role="group" aria-label="Pi\xE8ces affich\xE9es"><button data-filter="key"><span class="star">\u2605</span> Essentielles <small>${e}</small></button><button data-filter="all">Toutes <small>${nt.length}</small></button></div>`;Zs.forEach((s,r)=>{let a=nt.map((o,l)=>[o,l]).filter(([o])=>o.g===r);n+=`<section class="xp-sec${a.some(([o])=>o.s)?" has-key":""}" data-cat="${r}"><div class="xp-cat"><span>${On(s)}</span><span class="xp-cat-n"></span></div>`;for(let[o,l]of a)n+=`<button class="xp-item${o.s?" key":""}${this.seen.has(o.id)?" seen":""}" data-part="${l}"><span class="xp-star">${o.s?'<span class="star" title="Pi\xE8ce essentielle">\u2605</span>':""}</span><span class="xp-nm"><span class="xp-ref">${this.ref.get(l)}</span>${On(o.n)}</span><span class="xp-ck" aria-label="vue">\u2714</span></button>`;n+="</section>"}),Je("#xp-list").innerHTML=n,Je("#xp-list").addEventListener("click",s=>{let r=s.target.closest("[data-filter]");if(r){this.setFilter(r.dataset.filter);return}let a=s.target.closest("[data-part]");a&&(this.select(+a.dataset.part),this.say())}),this.setFilter(this.filter,!0)}setFilter(e,t=!1){this.filter=e,t||this.app.store.set("partsFilter",e),Je("#xp-list").classList.toggle("only-key",e==="key"),yn(".xp-filter [data-filter]").forEach(n=>{let s=n.dataset.filter===e;n.classList.toggle("on",s),n.setAttribute("aria-pressed",String(s))}),!t&&this.idx>=0&&this.order().indexOf(this.idx)<0&&this.select(this.order()[0]),this.syncProgress()}order(){let e=[];return Zs.forEach((t,n)=>nt.forEach((s,r)=>{s.g===n&&(this.filter!=="key"||s.s)&&e.push(r)})),e}step(e){let t=this.order(),n=t.indexOf(this.idx);this.select(n<0?e>0?t[0]:t[t.length-1]:t[((n+e)%t.length+t.length)%t.length]),this.say()}syncProgress(){let e=nt.filter(r=>r.s),t=e.filter(r=>this.seen.has(r.id)).length;Je("#xp-prog-txt").innerHTML=`<span class="star">\u2605</span> <b>${t} / ${e.length}</b> essentielles vues \xB7 ${this.seen.size} / ${nt.length} en tout`,Je("#xp-bar").style.width=`${t/e.length*100}%`,yn(".xp-sec").forEach(r=>{let a=nt.filter(c=>c.g===+r.dataset.cat&&(this.filter!=="key"||c.s)),o=a.filter(c=>this.seen.has(c.id)).length,l=r.querySelector(".xp-cat-n");l.textContent=`${o} / ${a.length}`,l.classList.toggle("done",o===a.length&&o>0)});let n=this.order(),s=n.indexOf(this.idx);Je("#xp-count").textContent=s>=0?`${s+1} / ${n.length}`:`\u2013 / ${n.length}`}allKeySeen(){return nt.every(e=>!e.s||this.seen.has(e.id))}start(e=null){let t=this.app;if(this.quiz=null,document.body.classList.remove("xp-quiz"),t.mode="explore",t.world.clear(),t.sim.reset({x:0,z:0,hookY:4.2}),t.crane.update(t.simState(),0),t.showScreen(null),Je("#hud").classList.add("hidden"),Je("#explore").classList.remove("hidden"),this.snap=!0,this.layoutKey=null,e===null){this.overview();return}this.select(Math.max(0,nt.findIndex(n=>n.id===e)))}exit(e){let t=this.app;t.closeQuizInvite(),Je("#explore").classList.add("hidden"),document.body.classList.remove("xp-catalog","xp-quiz"),Je("#xp-label").style.display="none",t.crane.highlight(null),this.idx=-1,t.mode="menu",t.showScreen("#menu"),e&&t.selectTab(e)}catalog(){return!document.body.classList.contains("xp-quiz")&&!document.body.classList.contains("mobile")&&window.innerWidth>1e3}overview(){this.idx=-1,this.app.crane.highlight(null),Object.assign(this.orbit,{yaw:-Math.PI/4,pitch:.3,dist:26}),this.orbit.target.set(0,6.4,0),Je("#xp-label").style.display="none",yn(".xp-detail").forEach(e=>e.remove()),yn(".xp-item").forEach(e=>e.classList.remove("active")),this.syncProgress(),this.catalog()&&(this.viewMode="iso",this.syncViewBtns(),this.fillSheet()),this.resetFrame()}select(e){this.hideLabel=!1;let t=nt.length;this.idx=(e+t)%t;let n=nt[this.idx],s=this.app.crane;s.highlight(n.id);let r=s.partSize(n.id);this.orbit.target.copy(s.partCenter(n.id)),this.orbit.dist=_s(r*1.5,2.2,30),n.id==="pont"&&(this.orbit.target.set(0,6.4,0),this.orbit.dist=26),(n.id==="boite"||n.id==="urgence")&&(s.pendant.updateMatrixWorld(),this.orbit.target.copy(s.pendantBox.getWorldPosition(new R)),this.orbit.dist=2.4,this.orbit.pitch=.1,this.orbit.yaw=kl),n.id==="marques"&&(this.orbit.target.set(s.bridge.position.x-.8,8.8,0),this.orbit.dist=17,this.orbit.pitch=.08,this.orbit.yaw=-Math.PI/2),Je("#xp-label").textContent=n.n,yn(".xp-detail").forEach(o=>o.remove()),yn(".xp-item").forEach(o=>o.classList.toggle("active",+o.dataset.part===this.idx)),document.body.classList.contains("xp-quiz")||this.markSeen(n);let a=Je(".xp-item.active");if(this.catalog()){this.syncProgress(),this.viewMode=r<2.2||["boite","urgence","marques"].includes(n.id)?"proche":this.viewMode&&this.viewMode!=="proche"?this.viewMode:"iso",this.applyView(),this.fillSheet(),a&&requestAnimationFrame(()=>a.scrollIntoView({block:"nearest"}));return}if(a){let o=document.createElement("div");o.className="xp-detail",o.innerHTML=`<h4>\xC0 quoi \xE7a sert</h4><p>${Li(n.d)}</p><div class="xp-safe"><h4>\u26A0 S\xE9curit\xE9</h4><p>${Li(n.r)}</p></div>`,a.after(o),requestAnimationFrame(()=>{a.scrollIntoView({block:"nearest"}),o.scrollIntoView({block:"nearest"})})}this.resetFrame(),this.syncProgress()}say(){this.idx>=0&&this.app.speakPage(Fl(nt[this.idx]))}markSeen(e){if(this.seen.has(e.id))return;this.seen.add(e.id),this.app.store.set("partsSeen",[...this.seen]);let t=Je(`.xp-item[data-part="${nt.indexOf(e)}"]`);t&&t.classList.add("seen"),this.syncProgress(),this.app.settings.student&&this.app.syncSteps(),e.s&&this.allKeySeen()&&setTimeout(()=>{this.app.mode==="explore"&&!this.quiz&&this.app.inviteQuiz(Je("#explore"),"xq-start","discover")},1200)}setView(e){this.viewMode=e,this.applyView()}applyView(){let e={iso:[-Math.PI/4,.3],cote:[0,.12],face:[-Math.PI/2,.12],dessous:[-Math.PI/4,-.25]};if(this.viewMode!=="proche"){let[t,n]=e[this.viewMode]||e.iso;this.orbit.yaw=t,this.orbit.pitch=n,this.idx<0||nt[this.idx].id==="pont"?(this.orbit.dist=26,this.orbit.target.set(0,6.4,0)):this.orbit.dist=Math.max(this.orbit.dist,9)}else if(this.idx>=0){let t=nt[this.idx].id;t==="marques"?(this.orbit.yaw=-Math.PI/2,this.orbit.pitch=.08,this.orbit.dist=17,this.orbit.target.set(this.app.crane.bridge.position.x-.8,8.8,0)):t==="boite"||t==="urgence"?(this.orbit.yaw=kl,this.orbit.pitch=.1,this.orbit.dist=2.4):(this.orbit.yaw=kl,this.orbit.pitch=.2,this.orbit.dist=_s(this.app.crane.partSize(t)*1.6,1.8,6))}this.syncViewBtns(),this.resetFrame()}syncViewBtns(){yn("#xp-view [data-view]").forEach(e=>e.classList.toggle("on",e.dataset.view===this.viewMode))}layoutCatalog(){let e=this.app.mode==="explore"&&this.catalog();if(document.body.classList.toggle("xp-catalog",e),!e)return;let t=window.innerWidth,n=window.innerHeight,s=12,r=this.app.navWidth(),a=`${t}x${n}x${r}`;if(a===this.layoutKey)return;this.layoutKey=a;let o=r+s,l=_s(t*.19,290,380),c=o+l+s,u=t-c-s,h=Math.round(u*.6),f=u-h-s,m=Math.round((n-3*s)*.74),g=(x,p,d,w,S)=>Object.assign(Je(x).style,{left:`${p}px`,top:`${d}px`,width:`${w}px`,height:`${S}px`});g("#xp-right",o,s,l,n-2*s),g("#xp-sheet",c,s,f,m),g("#xp-view",c+f+s,s,h,m),g("#xp-foot",c,2*s+m,u,n-3*s-m)}fillSheet(){let e=Je("#xp-sheet"),t=Je("#xp-foot"),n=nt[this.idx],s=`<div class="xs-nav"><button data-act="xp-prev">\u25C0 Pr\xE9c\xE9dente</button><span>${On(Je("#xp-count").textContent)}</span><button data-act="xp-next" class="primary">Suivante \u25B6</button></div>`;if(!n){e.innerHTML=`<div class="xs-ref">Catalogue des pi\xE8ces</div><h2>Le pont roulant bipoutre</h2>${ua.slice(0,2).map(r=>`<p>${Li(r)}</p>`).join("")}`,t.innerHTML=`<div class="xs-row"><div class="xs-text"><h4>Pr\xE9sentation</h4>${ua.slice(2).map(r=>`<p>${Li(r)}</p>`).join("")}<p>Choisissez une pi\xE8ce dans l'index. La pi\xE8ce s'\xE9claire sur le pont.</p></div>${s}</div>`;return}e.innerHTML=`<div class="xs-ref">R\xE9f. ${this.ref.get(this.idx)} \xB7 ${On(Zs[n.g])}${n.s?' \xB7 <span class="star">\u2605</span> Pi\xE8ce essentielle':""}</div>
      <h2>${On(n.n)}</h2><h4>Fonction</h4><p>${Li(n.d)}</p>`,t.innerHTML=`<div class="xs-row"><div class="xs-text xs-safe"><h4>\u26A0 S\xE9curit\xE9</h4><p>${Li(n.r)}</p></div>${s}</div>`}startQuiz(){this.app.closeQuizInvite(),document.body.classList.add("xp-quiz"),document.body.classList.remove("xp-catalog"),this.layoutKey=null;let t=Nl(nt.filter(n=>n.s&&n.id!=="pont")).slice(0,10);this.quiz={pool:t,k:0,good:0},this.askQuiz()}askQuiz(){let e=this.quiz;if(e.k>=e.pool.length){let s=Math.round(e.good/e.pool.length*100);s>=80&&this.app.progressSet("partsQuiz"),Je("#xq-body").innerHTML=`<div class="xq-head">Quiz en classe \xB7 Identification des pi\xE8ces</div>
        <h2>R\xE9sultat de la classe</h2><div class="rep-score">${e.good}<small> / ${e.pool.length}</small></div>
        <p class="quiz-verdict ${s>=80?"good":"bad"}">${s>=80?"\u2714 Objectif atteint":"\u21BA Objectif pas encore atteint"} (${s} %).</p>
        <div class="modal-actions"><button id="xq-again">Recommencer</button><button id="xq-end" class="primary">Terminer</button></div>`,Je("#xq-again").onclick=()=>this.startQuiz(),Je("#xq-end").onclick=()=>{this.quiz=null,document.body.classList.remove("xp-quiz"),this.layoutKey=null,this.overview()};return}let t=e.pool[e.k];this.select(nt.indexOf(t)),Je("#xp-label").style.display="none",this.hideLabel=!0;let n=Nl([t,...Nl(nt.filter(s=>s!==t&&s.id!=="pont")).slice(0,3)]);Je("#xq-body").innerHTML=`<div class="xq-head">Quiz en classe \xB7 Question ${e.k+1} / ${e.pool.length} \xB7 Score : ${e.good}</div>
      <p class="xq-q">Quelle est la pi\xE8ce allum\xE9e en bleu ?</p>
      <div class="xq-opts quiz-a">${n.map(s=>`<button data-xq="${nt.indexOf(s)}">${On(s.n)}</button>`).join("")}</div><div id="xq-fb"></div>`,yn("#xq-body [data-xq]").forEach(s=>s.addEventListener("click",()=>{if(e.answered===e.k)return;e.answered=e.k;let r=+s.dataset.xq===nt.indexOf(t);r&&e.good++,yn("#xq-body [data-xq]").forEach(a=>{+a.dataset.xq===nt.indexOf(t)&&a.classList.add("right")}),r||s.classList.add("wrong"),Je("#xq-body .xq-opts").classList.add("answered"),this.hideLabel=!1,Je("#xq-fb").innerHTML=`<div class="quiz-e">${r?'<b class="good">Bonne r\xE9ponse.</b>':`<b class="bad">C'est : ${On(t.n)}.</b>`} ${Li(t.d)}</div>
        <div class="modal-actions"><button class="primary" id="xq-next">Suivante \u25B6</button></div>`,Je("#xq-next").onclick=()=>{e.k++,this.askQuiz()}}))}frameBox(){let e=this.app.crane,t=new Vt;e.root.updateMatrixWorld(!0),e.hookBlock.updateMatrixWorld(!0);let n=this.idx>=0?nt[this.idx].id:"pont";return n==="pont"?(t.expandByObject(e.bridge),t.expandByObject(e.hookBlock)):n==="boite"||n==="urgence"?t.expandByObject(e.pendantBox):(e.parts[n]||[]).forEach(s=>t.expandByObject(s)),t.isEmpty()?null:t}resetFrame(){this.lastBox=this.frameBox(),this.frameAdj&&this.frameAdj.set(0,0,0),this.fitScale=1,this.presetDist=this.orbit.dist}centerInFrame(e,t,n){let s=Je("#xp-view"),r=s.getBoundingClientRect();if(r.height<40)return;let a=s.querySelector(".xv-views"),o=s.querySelector(".xv-hint"),l=a?a.getBoundingClientRect().bottom-r.top+6:0,c=o?r.bottom-o.getBoundingClientRect().top+4:0,u=1-2*l/r.height,h=-1+2*c/r.height,f=this.lastBox,m=new R,g=9,x=-9,p=9,d=-9;for(let M=0;M<8;M++){if(m.set(M&1?f.max.x:f.min.x,M&2?f.max.y:f.min.y,M&4?f.max.z:f.min.z).project(e),m.z>1)return;g=Math.min(g,m.x),x=Math.max(x,m.x),p=Math.min(p,m.y),d=Math.max(d,m.y)}let w=(g+x)/2,S=(p+d)/2-(h+u)/2,b=Math.tan(Th.degToRad(e.fov)/2),U=new R().setFromMatrixColumn(e.matrixWorld,0),T=new R().setFromMatrixColumn(e.matrixWorld,1),A=Math.min(1,n*1.5);this.frameAdj.addScaledVector(U,w*t*b*e.aspect*A).addScaledVector(T,S*t*b*A),this.frameAdj.length()>6&&this.frameAdj.setLength(6);let z=Math.max((x-g)/2,(d-p)/(u-h))/.8;Number.isFinite(z)&&z>.05&&(this.fitScale=_s((this.fitScale||1)*(1+(z-1)*A*.6),.12,3))}bindPointer(){let e=this.app.renderer.domElement,t=null;e.addEventListener("pointerdown",n=>{this.app.mode==="explore"&&(t={x:n.clientX,y:n.clientY,moved:0})}),window.addEventListener("pointermove",n=>{if(!t||this.app.mode!=="explore")return;let s=n.clientX-t.x,r=n.clientY-t.y;t.moved+=Math.abs(s)+Math.abs(r),t.x=n.clientX,t.y=n.clientY,this.orbit.yaw-=s*.006,this.orbit.pitch=_s(this.orbit.pitch+r*.005,-.6,1.35)}),window.addEventListener("pointerup",n=>{t&&t.moved<6&&this.app.mode==="explore"&&!this.quiz&&this.pick(n),t=null}),e.addEventListener("wheel",n=>{var r;if(this.app.mode!=="explore")return;let s=this.cam.dist*(this.fitScale&&Math.abs(this.orbit.dist-((r=this.presetDist)!=null?r:this.orbit.dist))<.001?this.fitScale:1);this.cam.dist=s,this.fitScale=1,this.orbit.dist=_s(s*(n.deltaY>0?1.1:.9),1.5,60)},{passive:!0})}pick(e){let t=this.app,n=document.body.classList.contains("xp-catalog")?Je("#xp-view").getBoundingClientRect():{left:0,top:0,width:innerWidth,height:innerHeight},s=new We((e.clientX-n.left)/n.width*2-1,-((e.clientY-n.top)/n.height)*2+1);if(Math.abs(s.x)>1||Math.abs(s.y)>1)return;let r=new Kr;r.setFromCamera(s,t.camera);let a=[],o=new Map;for(let[h,f]of Object.entries(t.crane.parts))for(let m of f)a.push(m),o.set(m,h);let l=r.intersectObjects(a,!1)[0];if(!l)return;let c=o.get(l.object),u=nt.findIndex(h=>h.id===c);u>=0&&(this.filter==="key"&&!nt[u].s&&this.setFilter("all"),this.select(u),this.say())}update(e){var w;let t=this.cam,n=this.orbit,s=this.snap?1:Math.min(1,e*4);this.snap=!1;let r=n.yaw-t.yaw;for(;r>Math.PI;)r-=2*Math.PI;for(;r<-Math.PI;)r+=2*Math.PI;t.yaw+=r*s,t.pitch+=(n.pitch-t.pitch)*s,t.dist+=(n.dist-t.dist)*s,t.target.lerp(n.target,s);let a=this.app.camera;this.layoutCatalog();let o=document.body.classList.contains("xp-catalog")&&!!this.lastBox,l=this.frameAdj||(this.frameAdj=new R);o||l.set(0,0,0);let c=t.dist;o&&this.fitScale&&Math.abs(n.dist-((w=this.presetDist)!=null?w:n.dist))<.001&&(c*=this.fitScale);let u=t.target.clone().add(l);if(a.position.set(u.x+Math.sin(t.yaw)*Math.cos(t.pitch)*c,Math.max(.3,u.y+Math.sin(t.pitch)*c),u.z+Math.cos(t.yaw)*Math.cos(t.pitch)*c),a.lookAt(u),o){let S=Je("#xp-view").getBoundingClientRect();S.width>0&&S.height>0&&(a.aspect=S.width/S.height),a.updateProjectionMatrix(),a.updateMatrixWorld(),this.centerInFrame(a,c,s)}let h=Je("#xp-label");if(this.idx<0||this.hideLabel){h.style.display="none";return}let f=this.app.crane,m=nt[this.idx].id,g=new Vt;if((f.parts[m]||[]).forEach(S=>g.expandByObject(S)),g.isEmpty())return;let x=g.getCenter(new R);a.updateMatrixWorld();let p=new R(x.x,g.max.y,x.z).project(a),d=document.body.classList.contains("xp-catalog")?Je("#xp-view").getBoundingClientRect():{left:0,top:0,width:innerWidth,height:innerHeight};h.style.left=`${d.left+(p.x*.5+.5)*d.width}px`,h.style.top=`${d.top+(-p.y*.5+.5)*d.height}px`,h.style.display=p.z<1&&Math.abs(p.x)<.98&&Math.abs(p.y)<.98?"block":"none"}};function Js(i){return String(i||"").replace(/\*\*/g,"").replace(/[\u{1F000}-\u{1FFFF}\u{2190}-\u{21FF}\u{2300}-\u{27BF}\u{2B00}-\u{2BFF}\u{FE0F}]/gu,"").replace(/≈/g,"environ").replace(/ /g," ").replace(/\s+/g," ").trim()}function fa(i){return i.replace(/\s*\((?:RSST|CSA|art\.|article)[^)]*\)/gi,"").replace(/\b([Pp])lus (?=(?:votre|vos|le|la|les|l'|on|vous|il|elle|ils|elles|haut|bas|lourd|lourde|vite|loin|longue|long|grande|grand|forte|fort|stable|instable)\b)/g,"$1lu ").replace(/(\d)\s*km\/h/g,"$1 kilom\xE8tres-heure").replace(/(\d)\s*m\/s²/g,"$1 m\xE8tres par seconde carr\xE9e").replace(/(\d)\s*(kg|cm|mm|m)(?![\wÀ-ÿ])/g,(e,t,n)=>`${t} ${{kg:"kilos",cm:"centim\xE8tres",mm:"millim\xE8tres",m:"m\xE8tres"}[n]}`).replace(/(?<![\wÀ-ÿ])[A-ZÀÂÇÉÈÊËÎÏÔÛÙÜ]{2,}(?![\wÀ-ÿ])/g,e=>/^(RSST|CSA|ÉPI|SIMDUT|CNESST)$/.test(e)?e:e.toLowerCase()).replace(/…/g,".")}function pa(i){let e=fa(Js(i)),t=2166136261;for(let n=0;n<e.length;n++)t^=e.charCodeAt(n),t=Math.imul(t,16777619)>>>0;return t.toString(16).padStart(8,"0")}var f0=1.1;var Hh="assets/voix/";function Ol(i){if(!/^fr/i.test(i.lang))return-1;let e=0;return/natural|neural|online/i.test(i.name)?e+=20:/google/i.test(i.name)&&(e+=10),/fr[-_]CA/i.test(i.lang)&&(e+=5),i.localService&&(e+=1),e}var ma=class{constructor(){var e,t;if(this.synth=typeof window!="undefined"&&window.speechSynthesis?window.speechSynthesis:null,this.enabled=!0,this.voice=null,this.current=null,this.pending=null,this.queue=[],this.rate=1,this.paused=!1,this.onchange=null,this.audio=typeof Audio!="undefined"?new Audio:null,this.audio&&(this.audio.preload="auto"),this.synth){let n=()=>{let s=this.synth.getVoices().filter(r=>Ol(r)>=0).sort((r,a)=>Ol(a)-Ol(r));this.voice=s[0]||null};n(),(t=(e=this.synth).addEventListener)==null||t.call(e,"voiceschanged",n)}}get recordings(){return typeof window!="undefined"&&window.VOIX||{}}get recordedCount(){return Object.keys(this.recordings).length}hasRecording(e){return!!this.recordings[pa(e)]}get available(){return!!this.audio||!!this.synth}get speaking(){return!!(this.current||this.pending||this.queue.length)}clean(e){return Js(e)}prepare(e=[]){if(!(!this.enabled||typeof Audio=="undefined"))for(let t of e){let n=pa(t);if(this.recordings[n]){let s=new Audio;s.preload="auto",s.src=Hh+n+".mp3"}}}say(e,t=!1){if(!this.enabled)return;let n=Js(e);if(n){if(t&&this.stop(),this.current){this.pending=n;return}this.start(n)}}sayAll(e){if(!this.enabled)return;let t=e.map(n=>Js(n)).filter(Boolean);t.length&&(this.stop(),this.queue=t.slice(1),this.start(t[0]))}setRate(e){this.rate=e,this.audio&&(this.audio.playbackRate=e)}changed(){this.onchange&&this.onchange()}start(e){let t={};this.current=t,this.paused=!1,this.changed();let n=()=>{if(this.current===t)if(this.current=null,this.pending){let r=this.pending;this.pending=null,this.start(r)}else this.queue.length?this.start(this.queue.shift()):this.changed()},s=pa(e);if(this.audio&&this.recordings[s]){let r=()=>{this.current===t&&this.speakWeb(e,n)};this.audio.onended=n,this.audio.onerror=r,this.audio.src=Hh+s+".mp3",this.audio.playbackRate=this.rate,this.audio.defaultPlaybackRate=this.rate,this.audio.play().catch(r);return}this.speakWeb(e,n)}speakWeb(e,t){if(!this.synth){t();return}let n=this.current,s=fa(e).match(/[^.!?…:;]+[.!?…:;]*\s*/g)||[fa(e)],r=()=>{if(this.current!==n)return;let a=s.shift();if(!a||!a.trim()){s.length?r():t();return}let o=new SpeechSynthesisUtterance(a.trim());o.lang=this.voice?this.voice.lang:"fr-CA",this.voice&&(o.voice=this.voice),o.rate=f0*this.rate,o.onend=()=>s.length?r():t(),o.onerror=t,this.synth.speak(o)};r()}stop(){let e=!!this.current;this.pending=null,this.queue=[],this.current=null,this.paused=!1,this.synth&&this.synth.cancel(),this.audio&&(this.audio.onended=null,this.audio.onerror=null,this.audio.pause()),e&&this.changed()}pause(){!this.current||this.paused||(this.paused=!0,this.audio&&!this.audio.paused&&this.audio.pause(),this.synth&&this.synth.speaking&&this.synth.pause(),this.changed())}resume(){this.paused&&(this.paused=!1,this.audio&&this.audio.src&&this.audio.paused&&this.current&&this.audio.play().catch(()=>{}),this.synth&&this.synth.resume(),this.changed())}setEnabled(e){this.enabled=e,e||this.stop()}};var ga=7,p0=40,Bl=.38,Vh=30,m0=Math.PI/180,g0=i=>i<=0?0:i>=1?1:i*i*(3-2*i),Gh=[{key:"dz",d:9,keys:[[0,0],[3.5,3],[5.5,3],[9,0]]},{key:"dy",d:8,keys:[[0,0],[3,1.6],[4.5,1.6],[8,0]]},{key:"dx",d:9,keys:[[0,0],[3.5,-1.5],[5.5,-1.5],[9,0]]},{key:"beacon",d:5}];function Wh(i,e){for(let t=1;t<i.length;t++){let[n,s]=i[t-1],[r,a]=i[t];if(e<=r)return s+(a-s)*g0((e-n)/(r-n))}return i[i.length-1][1]}var xa=class{constructor(e){this.app=e,this.cam=new It(Vh,1,.5,120),this.cam.layers.set(ga),this.angle=-2.2,this.next=3,this.move=null,this.n=0,this.ready=!1,this.failed=!1}el(){return document.getElementById("home-3d")}active(){let e=this.app,t=this.el(),n=document.getElementById("tab-home");return!this.failed&&e.mode==="menu"&&n&&n.classList.contains("active")&&t&&t.parentElement.offsetParent!==null&&getComputedStyle(t.parentElement).display!=="none"&&!document.hidden}setup(){let e=this.app,t=e.crane;for(let a of[t.bridge,t.hookBlock,...t.ropes])a.traverse(o=>o.layers.enable(ga));e.scene.traverse(a=>{a.isLight&&a.layers.enable(ga)});let n=document.createElement("canvas");n.width=n.height=128;let s=n.getContext("2d"),r=s.createRadialGradient(64,64,4,64,64,64);r.addColorStop(0,"rgba(0,0,0,.30)"),r.addColorStop(.55,"rgba(0,0,0,.12)"),r.addColorStop(1,"rgba(0,0,0,0)"),s.fillStyle=r,s.fillRect(0,0,128,128),this.shadow=new he(new Et(1,1),new At({map:new ii(n),transparent:!0,depthWrite:!1})),this.shadow.rotation.x=-Math.PI/2,this.shadow.layers.set(ga),e.scene.add(this.shadow),this.ready=!0}measure(e){let t=this.app.crane;t.update(e,0),t.root.updateMatrixWorld(!0),t.hookBlock.updateMatrixWorld(!0);let n=new Vt().expandByObject(t.bridge).expandByObject(t.hookBlock);this.floorY=n.min.y-1.2,n.min.y=this.floorY,this.center=n.getCenter(new R);let s=n.getSize(new R);this.radius=Math.hypot(s.x,s.z)/2,this.height=s.y,this.key=`${e.x}|${e.z}|${e.hookY}`}update(e,t){if(!this.active()){this.move=null,this.next=3;return}let n=this.app,s=n.crane,r=n.renderer;try{this.ready||this.setup();let a=n.simState();(!this.center||this.key!==`${a.x}|${a.z}|${a.hookY}`)&&this.measure(a);let o=window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches;o||(this.angle+=e*(Math.PI*2/p0));let l={...a},c=!1;if(!o&&(this.move||(this.next-=e,this.next<=0&&(this.move={m:Gh[this.n++%Gh.length],t:0})),this.move)){let{m:V}=this.move;this.move.t+=e,V.key==="beacon"?c=!0:V.key==="dy"?l.hookY+=Wh(V.keys,this.move.t):l[V.key==="dx"?"x":"z"]+=Wh(V.keys,this.move.t),this.move.t>=V.d&&(this.move=null,this.next=5+Math.random()*5)}if(s.beaconOn=c,s.update(l,t),this.acc=(this.acc||0)+e,this.acc<1/30&&this.el().parentElement.classList.contains("live"))return;this.acc=0;let u=this.el(),h=u.getBoundingClientRect(),f=r.getPixelRatio(),m=Math.max(40,Math.round(h.width)),g=Math.max(40,Math.round(h.height));if(g>innerHeight||m>innerWidth)return;(u.width!==Math.round(m*f)||u.height!==Math.round(g*f))&&(u.width=Math.round(m*f),u.height=Math.round(g*f));let x=this.cam;x.aspect=m/g;let p=Math.tan(Vh*m0/2),d=p*Math.min(1,x.aspect),w=Math.max(this.radius,this.height*.55),S=w/d*.98+w*.25,b=this.center;x.position.set(b.x+Math.sin(this.angle)*Math.cos(Bl)*S,b.y+Math.sin(Bl)*S,b.z+Math.cos(this.angle)*Math.cos(Bl)*S),x.lookAt(b),x.updateProjectionMatrix();let U=s.hookPos;this.shadow.position.set(U.x,this.floorY,U.z),this.shadow.scale.set(4,4,1);let T=n.scene,A=T.background,z=T.fog;T.background=null,T.fog=null;let M=r.getClearColor(new Be),y=r.getClearAlpha();r.setClearColor(this.paper(),1),r.setViewport(0,0,m,g),r.setScissor(0,0,m,g),r.setScissorTest(!0),r.clear(),r.render(T,x),r.setScissorTest(!1),r.setViewport(0,0,innerWidth,innerHeight),r.setClearColor(M,y),T.background=A,T.fog=z;let C=u.getContext("2d"),H=Math.round(g*f),F=Math.round(m*f);C.drawImage(r.domElement,0,r.domElement.height-H,F,H,0,0,F,H),u.parentElement.classList.add("live")}catch(a){console.warn("Accueil 3D indisponible",a),this.failed=!0;let o=this.el();o&&o.parentElement.classList.remove("live")}}paper(){let e=performance.now();if(this.paperC&&e-this.paperT<1e3)return this.paperC;this.paperT=e;let t=this.el().parentElement,n="rgb(255,255,255)";for(;t;){let r=getComputedStyle(t).backgroundColor;if(r&&!/rgba\(0, 0, 0, 0\)|transparent/.test(r)){n=r;break}t=t.parentElement}let s=n.match(/[\d.]+/g)||[255,255,255];return this.paperC=new Be(`rgb(${Math.round(s[0])},${Math.round(s[1])},${Math.round(s[2])})`),this.paperC}};var ys="\xA0",qh="(?:km\\/h|m\\/s\xB2|m\\/s|kg|km|cm|mm|m|t|%|\xB0|ans|points?|h|min|s|L|V|Mo|po|pi)",x0=[[/(\S) :(?=\s|$)/g,`$1${ys}:`],[/« /g,`\xAB${ys}`],[/ »/g,`${ys}\xBB`],[new RegExp(`(\\d) (?=${qh}(?![\\w\xC0-\xFF]))`,"g"),`$1${ys}`],[new RegExp(`(?<![\\d,.])(\\d{1,3})(\\d{3})(?=${ys}${qh}(?![\\w\xC0-\xFF]))`,"g"),`$1${ys}$2`]];function v0(i){let e=i;for(let[t,n]of x0)e=e.replace(t,n);return e}var $h=new Set(["SCRIPT","STYLE","TEXTAREA","INPUT","CODE","KBD"]);function va(i){if(i.nodeType===3){let t=i.parentNode;if(!t||$h.has(t.nodeName))return;let n=i.nodeValue;if(!/[:«»\d]/.test(n))return;let s=v0(n);s!==n&&(i.nodeValue=s);return}if(i.nodeType!==1||$h.has(i.nodeName))return;let e=document.createTreeWalker(i,NodeFilter.SHOW_TEXT);for(let t=e.nextNode();t;t=e.nextNode())va(t)}function Xh(i=document.body){va(i),new MutationObserver(t=>{for(let n of t)n.type==="characterData"?va(n.target):n.addedNodes.forEach(va)}).observe(i,{childList:!0,subtree:!0,characterData:!0})}var ue="#23272b",js="#4a4f55",Di="#f5b800",Jh="#d6d6d0",ws="#fbfaf7",bs="#e2cfa8",Hl="#e4dfd5",Ft="#c62828",sn="#2e7d32",Vn="#1f4e79",ql="#e8c4a0",Kh="#ff8a1f",Jt=i=>Math.round(i*100)/100,Vl='stroke-dasharray="6 2 1 2"';function Le(i,e,t,{size:n=7.5,fill:s=ue,anchor:r="start",weight:a=600,upper:o=!0,cls:l="",ls:c=.04}={}){return`<text${l?` class="${l}"`:""} x="${i}" y="${e}" fill="${s}" font-size="${n}" font-weight="${a}" letter-spacing="${c}em" text-anchor="${r}">${o?t.toUpperCase():t}</text>`}function _a(i,e,t,n,s=ue,r=4.5){let a=Math.hypot(t,n),o=t/a,l=n/a,c=i-o*r,u=e-l*r,h=-l*r*.36,f=o*r*.36;return`<path d="M${Jt(i)} ${Jt(e)} L${Jt(c+h)} ${Jt(u+f)} L${Jt(c-h)} ${Jt(u-f)} Z" fill="${s}"/>`}function ci(i,e,t,n,{c:s=Vn,w:r=1.2,s:a=4.5,both:o=!1}={}){let l=Math.hypot(t-i,n-e),c=(t-i)/l,u=(n-e)/l,h=a*.8,f=o?i+c*h:i,m=o?e+u*h:e;return`<path d="M${Jt(f)} ${Jt(m)} L${Jt(t-c*h)} ${Jt(n-u*h)}" stroke="${s}" stroke-width="${r}"/>`+_a(t,n,t-i,n-e,s,a)+(o?_a(i,e,i-t,e-n,s,a):"")}var Ms=(i,e,t,n)=>`<path d="M${i} ${e} L${t} ${n}" stroke="${ue}" stroke-width=".7"/><circle cx="${i}" cy="${e}" r="1.3" fill="${ue}"/>`,Gl=(i,e,t)=>`<rect x="${i}" y="${e}" width="9" height="9" fill="${ws}" stroke="${ue}" stroke-width=".8"/>${Le(i+4.5,e+7,String(t),{size:7,anchor:"middle",weight:700,ls:0})}`;function Yh(i,e,t,{d:n=5,step:s=4}={}){let r="";for(let a=i+n;a<=e;a+=s)r+=`M${Jt(a)} ${t} l${-n} ${n}`;return`<path d="${r}" stroke="${ue}" stroke-width=".55"/><path d="M${i} ${t} H${e}" stroke="${ue}" stroke-width="1.5"/>`}var Ks=(i,e,t=1)=>`<g transform="translate(${i} ${e}) scale(${t})"><circle r="7" fill="${sn}"/><path d="M-3.4 0.2 -1 2.8 3.6 -2.4" fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></g>`,Wl=(i,e,t=1)=>`<g transform="translate(${i} ${e}) scale(${t})"><circle r="7" fill="${Ft}"/><path d="M-3 -3 3 3 M3 -3 -3 3" stroke="#fff" stroke-width="1.8" stroke-linecap="round"/></g>`,Bn=i=>`<svg class="th-svg" viewBox="0 0 240 160" fill="none" stroke-linejoin="round">${i}</svg>`;function Ss(i,e,t){let n=`<rect x="${i}" y="${t}" width="${e-i}" height="9" fill="${Di}" stroke="${ue}" stroke-width="1.1"/>`;for(let s=i+6;s<e-3;s+=12)n+=`<path d="M${s} ${t+1.5} l6 6" stroke="${ue}" stroke-width=".45" opacity=".55"/>`;return n}var Pi=(i,e)=>`<rect x="${i-11}" y="${e+9}" width="22" height="9" fill="${Jh}" stroke="${ue}" stroke-width="1"/><circle cx="${i}" cy="${e+13.5}" r="3.2" fill="${ws}" stroke="${ue}" stroke-width=".8"/>`;function li(i,e,t,{rope:n=!0}={}){return(n?`<path d="M${i-1.5} ${e} V${t-12} M${i+1.5} ${e} V${t-12}" stroke="${js}" stroke-width=".9"/>`:"")+`<rect x="${i-5}" y="${t-13}" width="10" height="8" rx="1" fill="${Di}" stroke="${ue}" stroke-width=".9"/><path d="M${i} ${t-5} v3 c0 3 -4.5 4 -4.5 7.5 c0 2.6 4.5 3.6 6.6 0.6" stroke="${ue}" stroke-width="1.5" fill="none" stroke-linecap="round"/>`}function Ii(i,e,t="",{helmet:n=Di}={}){let s=e-64;return`<g stroke="${ue}" stroke-width="1" stroke-linecap="round"><path d="M${i-5} ${e} L${i-3} ${s+38} M${i+5} ${e} L${i+3} ${s+38}" stroke-width="3.2"/><rect x="${i-7}" y="${s+14}" width="14" height="25" rx="3" fill="${Kh}"/><path d="M${i-7} ${s+24} h14 M${i-7} ${s+30} h14" stroke="#e8e8e8" stroke-width="1.4"/><circle cx="${i}" cy="${s+7}" r="5.2" fill="${ql}"/><path d="M${i-6.5} ${s+5.5} a6.5 6.2 0 0 1 13 0 z" fill="${n}"/><path d="M${i-8} ${s+5.5} h16" stroke-width="1.2"/><g stroke-width="2.8" fill="none">${t}</g></g>`}var ge=120,Hn=150,Se=Hn-64+18,Zh=(i,e)=>`<path d="M${i-6} ${e} a6 4 0 1 0 6 -4" stroke="${Vn}" stroke-width="1.2" fill="none"/>`+_a(i,e-4,1,0,Vn,4),_0={monter:"Monter",descendre:"Descendre",pont:"D\xE9placer le pont",chariot:"D\xE9placer le chariot",arret:"Arr\xEAt",urgence:"Arr\xEAt d'urgence",lentement:"Lentement"},jh={monter:()=>Ii(ge,Hn,`<path d="M${ge+7} ${Se} L${ge+20} ${Se+12} L${ge+20} ${Se-12}"/><path d="M${ge-7} ${Se} L${ge-12} ${Se+22}"/>`)+`<path d="M${ge+20} ${Se-12} v-7" stroke="${ue}" stroke-width="1.6" stroke-linecap="round"/>`+Zh(ge+20,Se-24)+ci(ge+34,Se,ge+34,Se-26,{c:sn}),descendre:()=>Ii(ge,Hn,`<path d="M${ge+7} ${Se} L${ge+22} ${Se+26}"/><path d="M${ge-7} ${Se} L${ge-12} ${Se+22}"/>`)+`<path d="M${ge+22} ${Se+26} l2 7" stroke="${ue}" stroke-width="1.6" stroke-linecap="round"/>`+Zh(ge+25,Se+40)+ci(ge+40,Se+8,ge+40,Se+34,{c:sn}),pont:()=>Ii(ge,Hn,`<path d="M${ge+7} ${Se} L${ge+34} ${Se-4}"/><path d="M${ge-7} ${Se} L${ge-12} ${Se+22}"/>`)+`<path d="M${ge+34} ${Se-4} l5 -6 M${ge+34} ${Se-4} l6 -2" stroke="${ue}" stroke-width="1.5" stroke-linecap="round"/>`+ci(ge+44,Se-8,ge+64,Se-8,{c:sn}),chariot:()=>Ii(ge,Hn,`<path d="M${ge+7} ${Se} L${ge+20} ${Se+12} L${ge+34} ${Se+6}"/><path d="M${ge-7} ${Se} L${ge-12} ${Se+22}"/>`)+`<circle cx="${ge+36}" cy="${Se+5}" r="3" fill="${ql}" stroke="${ue}" stroke-width=".8"/><path d="M${ge+38} ${Se+3} l6 0" stroke="${ue}" stroke-width="1.6" stroke-linecap="round"/>`+ci(ge+48,Se+3,ge+66,Se+3,{c:sn}),arret:()=>Ii(ge,Hn,`<path d="M${ge+7} ${Se} L${ge+40} ${Se}"/><path d="M${ge-7} ${Se} L${ge-12} ${Se+22}"/>`)+ci(ge+30,Se-10,ge+52,Se-10,{c:Ft,both:!0}),urgence:()=>Ii(ge,Hn,`<path d="M${ge+7} ${Se} L${ge+40} ${Se}"/><path d="M${ge-7} ${Se} L${ge-40} ${Se}"/>`)+ci(ge+28,Se-10,ge+52,Se-10,{c:Ft,both:!0})+ci(ge-52,Se-10,ge-28,Se-10,{c:Ft,both:!0}),lentement:()=>Ii(ge,Hn,`<path d="M${ge+7} ${Se} L${ge+20} ${Se+12} L${ge+20} ${Se-12}"/><path d="M${ge-7} ${Se} L${ge+4} ${Se+6} L${ge+18} ${Se-2}"/>`)+`<path d="M${ge+20} ${Se-12} v-7" stroke="${ue}" stroke-width="1.6" stroke-linecap="round"/>`+Le(ge+36,Se-2,"Lent",{size:7,fill:Vn})},$l=i=>`<svg class="th-svg sig-svg" viewBox="52 74 150 82" fill="none" stroke-linejoin="round"><path d="M56 ${Hn} H198" stroke="${ue}" stroke-width="1.2"/>${jh[i]()}</svg>`,ya={"Cadre l\xE9gal (Qu\xE9bec)":Bn(Le(120,16,"Ce que la loi exige",{anchor:"middle",size:9,weight:700})+`<path d="M60 20 H180" stroke="${ue}" stroke-width=".7"/><rect x="10" y="30" width="68" height="92" fill="${ws}" stroke="${ue}" stroke-width="1.2"/>`+Gl(10,30,1)+`<rect x="18" y="46" width="52" height="32" fill="#fff" stroke="${ue}" stroke-width=".9"/><rect x="22" y="50" width="12" height="15" fill="${Hl}" stroke="${ue}" stroke-width=".7"/><circle cx="28" cy="55" r="3" fill="${ql}" stroke="${ue}" stroke-width=".5"/><path d="M38 53 h26 M38 59 h22 M38 65 h26 M22 71 h42" stroke="${ue}" stroke-width=".7"/><rect x="35" y="90" width="18" height="18" fill="#fff" stroke="${sn}" stroke-width="1.4"/><path class="th-draw" d="M38.5 99 l4 4 l8 -9" stroke="${sn}" stroke-width="2" fill="none"/>`+Le(44,135,"Formation",{anchor:"middle",size:8,weight:700})+Le(44,145,"RSST 254.1",{anchor:"middle",size:6.5,fill:js})+`<rect x="86" y="30" width="68" height="92" fill="${ws}" stroke="${ue}" stroke-width="1.2"/>`+Gl(86,30,2)+Ss(92,148,48)+Pi(120,48)+li(120,66,98)+`<g class="th-blink">${Ks(140,100,.9)}</g>`+Le(120,135,"Inspection",{anchor:"middle",size:8,weight:700})+Le(120,145,"chaque quart",{anchor:"middle",size:6.5,fill:js})+`<rect x="162" y="30" width="68" height="92" fill="${ws}" stroke="${ue}" stroke-width="1.2"/>`+Gl(162,30,3)+`<path d="M172 44 h38 l10 10 v58 h-48 z" fill="#fff" stroke="${ue}" stroke-width="1"/><path d="M210 44 v10 h10" stroke="${ue}" stroke-width=".8"/>`+Le(176,60,"CSA B167",{size:7.5,weight:700})+`<path d="M177 70 h36 M177 76 h30 M177 82 h36 M177 88 h26 M177 94 h34" stroke="${ue}" stroke-width=".6"/>`+Le(196,135,"Norme",{anchor:"middle",size:8,weight:700})+Le(196,145,"CSA B167",{anchor:"middle",size:6.5,fill:js})),"Charge nominale":Bn(Ss(8,232,14)+`<rect x="92" y="25" width="56" height="17" fill="${ws}" stroke="${ue}" stroke-width="1"/>`+Le(120,32,"Charge nominale",{anchor:"middle",size:4.6,ls:0})+Le(120,40,"5 t",{anchor:"middle",size:8,weight:800})+Pi(60,14)+li(60,32,76)+`<path d="M60 76 L40 98 M60 76 L80 98" stroke="${sn}" stroke-width="1.2"/><rect x="30" y="98" width="60" height="34" fill="${bs}" stroke="${ue}" stroke-width="1.1"/>`+Le(60,119,"4,2 t",{anchor:"middle",size:10,weight:800})+Le(60,150,"4,2 t + 0,1 t = 4,3 t",{anchor:"middle",size:6.5,upper:!1})+Ks(100,84)+Pi(180,14)+li(180,32,76)+`<path d="M180 76 L158 98 M180 76 L202 98" stroke="${Ft}" stroke-width="1.2"/><rect x="148" y="98" width="64" height="34" fill="#9aa0a6" stroke="${ue}" stroke-width="1.1"/>`+Le(180,119,"6 t",{anchor:"middle",size:10,weight:800,fill:"#fff"})+`<g class="th-blink">${Wl(222,84)}</g>`+Le(180,150,"Surcharge : ne levez pas",{anchor:"middle",size:6.5,upper:!1,fill:Ft})+Yh(6,234,133,{d:3,step:5})),"\xC9lingage et angle des \xE9lingues":Bn([[40,60,"1,15",sn],[120,45,"1,41","#b07800"],[200,30,"2",Ft]].map(([i,e,t,n])=>{let a=118-Math.tan(e*Math.PI/180)*26;return`<path d="M${i} ${a} L${i-26} 118 M${i} ${a} L${i+26} 118" stroke="${n}" stroke-width="1.8"/>`+li(i,Math.max(8,a-30),a+4)+`<rect x="${i-34}" y="118" width="68" height="16" fill="${bs}" stroke="${ue}" stroke-width="1"/><path d="M${i+26-12} 118 A12 12 0 0 0 ${Jt(i+26-12*Math.cos(e*Math.PI/180))} ${Jt(118-12*Math.sin(e*Math.PI/180))}" stroke="${ue}" stroke-width=".7"/>`+Le(i+8,115,`${e}\xB0`,{size:6.5,weight:700})+Le(i,150,`\xD7 ${t}`,{anchor:"middle",size:10,weight:800,fill:n,ls:0})+Le(i,129,"2 t",{anchor:"middle",size:7,weight:700})}).join("")+Le(120,160,"",{})),"Centre de gravit\xE9 et crochet":Bn(Ss(8,112,10)+Pi(60,10)+li(60,28,70)+`<path d="M60 70 L36 96 M60 70 L84 96" stroke="${ue}" stroke-width="1.1"/><rect x="22" y="96" width="76" height="24" fill="${bs}" stroke="${ue}" stroke-width="1.1"/><path d="M22 96 h34 v24 h-34 z" fill="#b9a57d" stroke="${ue}" stroke-width=".6"/><path d="M60 30 V140" stroke="${Vn}" stroke-width=".7" ${Vl}/><circle cx="60" cy="108" r="4" fill="${Di}" stroke="${ue}" stroke-width="1"/>`+Ks(100,76)+Le(60,150,"Crochet centr\xE9",{anchor:"middle",size:7,weight:700})+Ss(128,232,10)+Pi(196,10)+li(196,28,70)+`<g class="th-wobble" style="transform-origin:196px 70px"><g transform="rotate(14 196 70)"><path d="M196 70 L172 96 M196 70 L220 96" stroke="${ue}" stroke-width="1.1"/><rect x="158" y="96" width="76" height="24" fill="${bs}" stroke="${ue}" stroke-width="1.1"/><path d="M158 96 h34 v24 h-34 z" fill="#b9a57d" stroke="${ue}" stroke-width=".6"/><circle cx="180" cy="108" r="4" fill="${Di}" stroke="${ue}" stroke-width="1"/></g></g><path d="M196 30 V140" stroke="${Vn}" stroke-width=".7" ${Vl}/><g class="th-blink">${Wl(228,64)}</g>`+Le(180,150,"Crochet d\xE9cal\xE9",{anchor:"middle",size:7,weight:700,fill:Ft})),"Balancement de la charge":Bn(Ss(6,234,12)+`<g class="pr-trolley">${Pi(80,12)}<g class="pr-pend" style="transform-origin:80px 30px">${li(80,30,96)}<path d="M80 96 L64 112 M80 96 L96 112" stroke="${ue}" stroke-width="1.1"/><rect x="56" y="112" width="48" height="20" fill="${bs}" stroke="${ue}" stroke-width="1.1"/></g></g><rect x="196" y="58" width="12" height="82" fill="${Hl}" stroke="${ue}" stroke-width="1"/>`+Le(202,54,"Colonne",{anchor:"middle",size:5.5})+ci(30,150,90,150,{c:Vn})+Le(96,152,"D\xE9marrage brusque",{size:6.5,upper:!1})+`<path d="M80 30 V140" stroke="${Vn}" stroke-width=".6" ${Vl}/>`+Yh(4,236,140,{d:3,step:5}).replace("M4 140 H236","M4 140 H236")),"Zone de levage et personnes":Bn(`<rect x="10" y="16" width="220" height="124" fill="${Hl}" stroke="${ue}" stroke-width="1.2"/>`+Le(14,12,"Vue de dessus",{size:6})+`<rect x="92" y="56" width="56" height="44" fill="#fff" stroke="${Ft}" stroke-width="1.2" stroke-dasharray="4 2"/>`+Le(120,53,"Poste de travail",{anchor:"middle",size:5.5,fill:Ft})+`<circle cx="120" cy="78" r="7" fill="${Kh}" stroke="${ue}" stroke-width="1"/><circle cx="120" cy="78" r="3.4" fill="${Di}" stroke="${ue}" stroke-width=".7"/><path d="M30 78 H210" stroke="${Ft}" stroke-width="1.2" stroke-dasharray="3 3" opacity=".8"/><g class="th-blink">${Wl(120,110,.8)}</g><path d="M30 78 V30 H210 V78" stroke="${sn}" stroke-width="2" stroke-dasharray="5 3"/>`+_a(210,80,0,1,sn,6)+Ks(120,30,.8)+`<rect x="22" y="70" width="16" height="16" fill="${bs}" stroke="${ue}" stroke-width="1"/>`+Le(30,98,"D\xE9part",{anchor:"middle",size:5.5})+`<rect x="202" y="88" width="16" height="16" fill="none" stroke="${ue}" stroke-width="1" stroke-dasharray="2 2"/>`+Le(210,114,"D\xE9pose",{anchor:"middle",size:5.5})+Le(120,152,"Jamais de charge au-dessus d'une personne",{anchor:"middle",size:7,upper:!1,weight:700})),"Communication et signaux":Bn(["monter","descendre","pont","arret","urgence","chariot"].map((i,e)=>{let t=30+e%3*78,n=e<3?76:152;return`<g transform="translate(${t} ${n-10}) scale(.62) translate(-120 -150)">${jh[i]()}</g>`+Le(t+12,n,_0[i],{anchor:"middle",size:5.8,weight:700})}).join("")),"Inspection et fin de course":Bn(Ss(6,160,10)+Pi(60,10)+`<rect x="74" y="20" width="10" height="7" fill="${Ft}" stroke="${ue}" stroke-width=".8"/>`+Ms(79,27,100,40)+Le(102,42,"Fin de course",{size:5.5})+li(60,28,100)+Ms(58,54,30,50)+Le(4,47,"C\xE2ble",{size:5.5})+`<path d="M55.5 98 l3.5 -4" stroke="${sn}" stroke-width="1.2"/>`+Ms(56,96,26,108)+Le(4,116,"Linguet",{size:5.5})+Ms(61,102,92,120)+Le(80,129,"Crochet",{size:5.5})+`<path d="M140 19 V58" stroke="${ue}" stroke-width=".8"/><rect x="128" y="58" width="24" height="56" rx="3" fill="${Di}" stroke="${ue}" stroke-width="1.1"/><circle cx="140" cy="67" r="5" fill="${Ft}" stroke="${ue}" stroke-width=".8"/>`+[0,1,2].map(i=>`<rect x="132" y="${77+i*11}" width="7" height="7" fill="#222" /><rect x="141" y="${77+i*11}" width="7" height="7" fill="#222"/>`).join("")+Ms(145,66,172,60)+Le(174,62,"Arr\xEAt d'urgence",{size:5.5})+Ms(152,96,172,98)+Le(174,100,"Bo\xEEte de commande",{size:5.5})+`<path d="M178 132 c10 -12 30 -12 40 0" stroke="${Vn}" stroke-width="4" fill="none"/>`+Le(198,146,"\xC9lingues",{anchor:"middle",size:5.5})+`<rect x="194" y="120" width="8" height="5" fill="#fff" stroke="${ue}" stroke-width=".5"/>`),"\xC9nergie et cadenassage":Bn(`<rect x="40" y="18" width="80" height="110" fill="${Jh}" stroke="${ue}" stroke-width="1.3"/>`+Le(80,32,"Sectionneur",{anchor:"middle",size:7,weight:700})+Le(80,41,"principal",{anchor:"middle",size:6})+`<rect x="114" y="66" width="18" height="10" fill="${js}" stroke="${ue}" stroke-width="1"/><path d="M128 71 L148 96" stroke="${Ft}" stroke-width="5" stroke-linecap="round"/>`+Le(108,60,"ON",{size:5.5,anchor:"end"})+Le(108,98,"OFF",{size:5.5,anchor:"end",weight:800})+`<path d="M150 100 v-8 a6 6 0 0 1 12 0 v8" stroke="${ue}" stroke-width="2" fill="none"/><rect x="146" y="100" width="20" height="16" rx="2" fill="${Ft}" stroke="${ue}" stroke-width="1"/><path d="M156 116 v8" stroke="${ue}" stroke-width=".8"/><rect x="146" y="124" width="22" height="28" fill="#fff" stroke="${ue}" stroke-width="1"/>`+Le(157,133,"Danger",{anchor:"middle",size:5,fill:Ft,weight:800})+Le(157,141,"Ne pas",{anchor:"middle",size:4.4})+Le(157,147,"utiliser",{anchor:"middle",size:4.4})+`<g class="th-blink">${Ks(196,108)}</g>`+Le(196,126,"Cadenass\xE9",{anchor:"middle",size:6,weight:700})+`<path d="M40 140 H120" stroke="${ue}" stroke-width=".7"/>`+Le(80,150,"Aucun d\xE9marrage possible",{anchor:"middle",size:6,upper:!1}))};var N=i=>document.querySelector(i),mt=i=>[...document.querySelectorAll(i)],Re=i=>String(i).replace(/[&<>"]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[e]),Qh=i=>Re(i).replace(/\*\*(.+?)\*\*/g,"<b>$1</b>"),fn=i=>{let e=[...i];for(let t=e.length-1;t>0;t--){let n=Math.floor(Math.random()*(t+1));[e[t],e[n]]=[e[n],e[t]]}return e},Qs=(i,e=1)=>i.toFixed(e).replace(".",","),zi=(i,e,t)=>Math.max(e,Math.min(t,i)),Tt={get(i,e){try{let t=localStorage.getItem("pont-"+i);return t===null?e:JSON.parse(t)}catch{return e}},set(i,e){try{localStorage.setItem("pont-"+i,JSON.stringify(e))}catch{}}},y0=i=>[i.t+".",i.d,...i.p].join(" "),hi=1/120,ui=[.8,.9,1,1.15,1.3,1.5,1.75],Xl=class{constructor(){this.muted=!1,this.ctx=null}init(){if(!this.ctx)try{let e=window.AudioContext||window.webkitAudioContext;this.ctx=new e,this.master=this.ctx.createGain(),this.master.gain.value=.5,this.master.connect(this.ctx.destination);let t=this.ctx.createOscillator(),n=this.ctx.createBiquadFilter(),s=this.ctx.createGain();t.type="sawtooth",t.frequency.value=70,n.type="lowpass",n.frequency.value=300,s.gain.value=0,t.connect(n),n.connect(s),s.connect(this.master),t.start(),this.motor={o:t,g:s}}catch{this.ctx=null}}setMuted(e){this.muted=e,this.master&&(this.master.gain.value=e?0:.5)}tone(e,t,n="square",s=.25,r=0){if(!this.ctx)return;let a=this.ctx.currentTime+r,o=this.ctx.createOscillator(),l=this.ctx.createGain();o.type=n,o.frequency.value=e,l.gain.setValueAtTime(s,a),l.gain.exponentialRampToValueAtTime(.001,a+t),o.connect(l),l.connect(this.master),o.start(a),o.stop(a+t+.05)}horn(){this.tone(440,.6,"square",.18),this.tone(554,.6,"square",.14)}thud(e=1){this.tone(70,.35*e+.1,"sine",.6*e),this.tone(140,.12,"triangle",.25*e)}snap(){this.tone(1800,.08,"square",.2),this.tone(900,.2,"sawtooth",.15,.03)}ding(){this.tone(880,.18,"sine",.2),this.tone(1320,.25,"sine",.15,.12)}buzz(){this.tone(160,.35,"sawtooth",.2)}setMotor(e,t){this.motor&&(this.motor.g.gain.setTargetAtTime(e*.12,this.ctx.currentTime,.08),this.motor.o.frequency.setTargetAtTime(60+e*50+(t?30:0),this.ctx.currentTime,.1))}},Yl=class{constructor(){this.keys=new Set,this.pd=new Set,this.onAction=null,this.enabled=!1,addEventListener("keydown",e=>{if(e.target.closest&&e.target.closest("input, select, textarea"))return;let t=e.key.length===1?e.key.toLowerCase():e.key;if(!(!this.enabled&&t!=="Escape")){if(["ArrowUp","ArrowDown","ArrowLeft","ArrowRight"," "].includes(t)&&e.preventDefault(),!e.repeat){let n={h:"horn",Enter:"rig"," ":"estop",e:"on",c:"camera",Escape:"pause"};n[t]&&this.onAction&&this.onAction(n[t])}this.keys.add(t),e.shiftKey&&this.keys.add("Shift")}}),addEventListener("keyup",e=>{let t=e.key.length===1?e.key.toLowerCase():e.key;this.keys.delete(t),e.shiftKey||this.keys.delete("Shift")}),addEventListener("blur",()=>{this.keys.clear(),this.pd.clear()}),this.padPrev={}}bindPendant(e,t){e.querySelectorAll("[data-pd]").forEach(n=>{let s=n.dataset.pd,r=["up","down","n","s","e","o"].includes(s);if(n.addEventListener("pointerdown",a=>{if(a.preventDefault(),r){this.pd.add(s),n.classList.add("on");try{n.setPointerCapture(a.pointerId)}catch{}}else s==="fast"?(this.pd.has("fast")?this.pd.delete("fast"):this.pd.add("fast"),n.classList.toggle("on",this.pd.has("fast"))):t({estop:"estop",on:"on",horn:"horn",rig:"rig"}[s])}),r)for(let a of["pointerup","pointercancel","lostpointercapture"])n.addEventListener(a,()=>{this.pd.delete(s),n.classList.remove("on")})})}read(){let e=this.keys,t=this.pd,n=(...c)=>c.some(u=>e.has(u)),s=(n("ArrowUp","w")||t.has("n")?1:0)-(n("ArrowDown","s")||t.has("s")?1:0),r=(n("ArrowRight","d")||t.has("e")?1:0)-(n("ArrowLeft","a")||t.has("o")?1:0),a=(n("r")||t.has("up")?1:0)-(n("f")||t.has("down")?1:0),o=e.has("Shift")||t.has("fast"),l=navigator.getGamepads?[...navigator.getGamepads()].find(c=>c&&c.connected):null;if(l){let c=f=>Math.abs(l.axes[f]||0)>.35?Math.sign(l.axes[f]):0;s=s||-c(1),r=r||c(0),a=a||-c(3);let u=f=>!!(l.buttons[f]&&l.buttons[f].pressed);o=o||l.buttons[7]&&l.buttons[7].value>.5;let h={0:"horn",1:"estop",2:"rig",3:"camera",8:"on",9:"pause"};for(let[f,m]of Object.entries(h)){let g=u(+f);g&&!this.padPrev[f]&&this.onAction&&(this.enabled||m==="pause")&&this.onAction(m),this.padPrev[f]=g}}return this.enabled?{bridge:s,trolley:r,hoist:a,fast:o}:{bridge:0,trolley:0,hoist:0,fast:!1}}},Zl=class{constructor(){this.settings=Object.assign({inspection:!0,sound:!0,quality:"high",pass:75,scale:"auto",narration:!0,narrSlides:!1,student:!1},Tt.get("settings",{})),this.store=Tt,this.EXERCISES=ai,this.DEMOS=vt,this.PARTS=nt,this.mode="menu",this.camIdx=0,this.progress=Tt.get("progress",{})||{},this.initRenderer(),this.world=new sa(this.scene),this.crane=new na(this.scene),this.crane.addDisconnect(this.scene,qe-.32,-Ie-.55,-Math.PI/2),this.sim=new aa(this.world),this.safety=new oa(this.sim,this.world,(e,t,n)=>this.toast(e,t,n)),this.sim.on((e,t)=>this.onSimEvent(e,t)),this.sfx=new Xl,this.sfx.setMuted(!this.settings.sound),this.narrator=new ma,this.narrator.setEnabled(!0),this.input=new Yl,this.input.onAction=e=>this.action(e),this.input.bindPendant(N("#pendant"),e=>this.action(e)),this.explorer=new da(this),this.home3d=new xa(this),this.overview={yaw:.4,pitch:.5,dist:30},this.bindUI(),this.applyLook(),this.applyTouch(),this.buildMenu(),this.clock=new Jr,this.acc=0,N("#loading").classList.add("hidden"),this.syncNav(),this.loop()}initRenderer(){let e=this.renderer=new Hr({antialias:!0,preserveDrawingBuffer:!1});e.setPixelRatio(Math.min(2,window.devicePixelRatio||1)),e.setSize(innerWidth,innerHeight),e.shadowMap.enabled=this.settings.quality!=="low",e.shadowMap.type=pl,e.outputColorSpace=Pt,e.toneMapping=ml,e.toneMappingExposure=1.05,N("#app").appendChild(e.domElement);let t=this.scene=new cs;t.background=new Be(13226973),t.fog=new Vr(13226973,45,110);let n=new ls(e);t.environment=n.fromScene(new ta,.04).texture,t.environmentIntensity=.6,t.add(new Xr(16777215,8422538,1));let s=new Zr(16777215,1.6);s.position.set(10,26,8),s.castShadow=!0,s.shadow.mapSize.set(2048,2048),Object.assign(s.shadow.camera,{left:-26,right:26,top:14,bottom:-14,near:1,far:70}),s.shadow.bias=-6e-4,t.add(s),this.camera=new It(55,innerWidth/innerHeight,.05,200),this.camera.position.set(-18,6,12),this.camera.lookAt(0,4,0),addEventListener("resize",()=>{e.setSize(innerWidth,innerHeight),this.camera.aspect=innerWidth/innerHeight,this.camera.updateProjectionMatrix(),this.settings.scale==="auto"&&this.applyLook(),this.fitSlideText()});let r=null;e.domElement.addEventListener("pointerdown",a=>{r={x:a.clientX,y:a.clientY}}),addEventListener("pointerup",()=>{r=null}),addEventListener("pointermove",a=>{if(!r||this.mode==="explore")return;let o=this.overview;o.yaw-=(a.clientX-r.x)*.006,o.pitch=zi(o.pitch+(a.clientY-r.y)*.004,.1,1.4),r={x:a.clientX,y:a.clientY}}),e.domElement.addEventListener("wheel",a=>{this.mode!=="explore"&&(this.overview.dist=zi(this.overview.dist*(a.deltaY>0?1.1:.9),8,60))},{passive:!0})}simState(){let e=this.sim;return{x:e.x,z:e.z,hookY:e.hookY,swingX:e.thx,swingZ:e.thz}}loop(){requestAnimationFrame(()=>this.loop());let e=Math.min(.05,this.clock.getDelta()),t=this.clock.elapsedTime;this.mode==="play"?this.updatePlay(e):this.mode==="demo"?this.updateDemo(e):this.input.read(),this.world.update(this.mode==="demo"?0:e),this.crane.beaconOn=this.sim.moving,this.crane.update(this.simState(),t);let n=!!this.sim.hookFall;this.crane.ropes.forEach(s=>{s.visible=!n});for(let s of this.world.loads)s.updateSlings(this.crane.hookPos,(s===this.sim.load,-1));if(this.mode==="menu"&&this.home3d.update(e,t),this.mode==="explore"?this.explorer.update(e):["play","demo","pause"].includes(this.mode)?this.updateCamera(e):this.mode!=="shot"&&this.idleCamera(t),this.render(),this.mode==="play"||this.mode==="demo"){let s=Math.max(Math.abs(this.sim.vx)/.9,Math.abs(this.sim.vz)/.6,Math.abs(this.sim.vy)/.22);this.sfx.setMotor(Math.min(1,s),Math.abs(this.sim.vy)>.01)}else this.sfx.setMotor(0)}render(){let e=this.renderer;if(this.mode==="explore"&&document.body.classList.contains("xp-catalog")){let t=N("#xp-view").getBoundingClientRect(),n=innerHeight;e.setScissorTest(!1),e.setViewport(0,0,innerWidth,n),e.setClearColor(14673644,1),e.clear(),this.camera.aspect=t.width/t.height,this.camera.updateProjectionMatrix(),e.setViewport(t.left,n-t.bottom,t.width,t.height),e.setScissor(t.left,n-t.bottom,t.width,t.height),e.setScissorTest(!0),e.render(this.scene,this.camera),e.setScissorTest(!1),e.setViewport(0,0,innerWidth,n);return}this.camera.aspect!==innerWidth/innerHeight&&(this.camera.aspect=innerWidth/innerHeight,this.camera.updateProjectionMatrix()),e.render(this.scene,this.camera)}idleCamera(e){let t=e*.04;this.camera.position.set(Math.sin(t)*22,7.5,Math.cos(t)*16),this.camera.lookAt(0,5.5,0)}updateCamera(e){let t=this.sim,n=this.crane.hookPos,s=this.camera,r=t.load&&t.load.lifted?t.load.g.position:null,a=new R(n.x,r?r.y+.4:zi(n.y*.7,1,4.5),n.z),o;if(this.mode==="demo"&&this.demo){let c=this.demo.cam;o=new R(...c.pos);let u=new R(...c.look).lerp(a,.35);this.shake>0&&(this.shake=Math.max(0,this.shake-e),o.y+=(Math.random()-.5)*this.shake*.4),s.position.lerp(o,this.camSnap?1:Math.min(1,e*2)),this.camSnap=!1,s.lookAt(u);return}let l=this.camIdx%3;if(l===0)o=new R(zi(n.x-8.5,-qe-2,qe),1.7,zi(n.z+2.5,-Ie+.5,Ie+1.5)),this.opPos=this.opPos||o.clone(),this.opPos.lerp(o,Math.min(1,e*1.2)),s.position.copy(this.opPos),s.lookAt(a);else if(l===1){let c=this.overview;s.position.set(n.x-Math.cos(c.yaw)*Math.cos(c.pitch)*c.dist,1+Math.sin(c.pitch)*c.dist,n.z+Math.sin(c.yaw)*Math.cos(c.pitch)*c.dist),s.lookAt(n.x,2.5,n.z)}else{s.position.set(t.x-.01,22,t.z),s.up.set(1,0,0),s.lookAt(t.x,0,t.z),s.up.set(0,1,0);return}s.up.set(0,1,0)}showScreen(e){mt(".screen").forEach(t=>t.classList.add("hidden")),e&&N(e).classList.remove("hidden"),e&&e!=="#pause"&&N("#hud").classList.add("hidden"),this.input.enabled=!e&&this.mode==="play",this.syncNav()}syncNav(){let e=["inspection","brief","play","pause","report","demo","demo-end"].includes(this.mode);document.body.classList.toggle("with-nav",!e),document.body.classList.toggle("in-play",this.mode==="play"||this.mode==="pause"),document.body.classList.toggle("demo",this.mode==="demo"||this.mode==="demo-end")}navWidth(){return!document.body.classList.contains("with-nav")||innerWidth<=800?0:N("#side-nav").getBoundingClientRect().right}selectTab(e){if(!this.unlocked(e)){let n=Fn.findIndex(r=>r.tab===e),s=Fn.slice(1,n).find(r=>!this.stepReq(r.tab).done);if(s){this.flash(`\xC9tape verrouill\xE9e. Terminez d'abord l'\xE9tape ${s.n}, ${s.title} : ${this.stepReq(s.tab).text}.`);return}}if(this.setNavOpen(!1),(this.mode==="demo"||this.mode==="demo-end")&&this.quitDemo(!0),e==="discover"){mt(".tabs button[data-tab]").forEach(n=>n.classList.toggle("active",n.dataset.tab===e)),this.syncNavToggle(),this.currentTab=e,this.mode!=="explore"&&this.explorer.start(null),this.enterStep(e);return}this.mode==="explore"&&this.explorer.exit(null),this.mode==="quiz"&&(this.mode="menu"),this.mode="menu",this.showScreen("#menu"),this.currentTab=e,mt(".tabs button[data-tab]").forEach(n=>n.classList.toggle("active",n.dataset.tab===e)),this.syncNavToggle(),mt(".tab").forEach(n=>n.classList.toggle("active",n.id==="tab-"+e));let t=N(".menu-main");t&&(t.scrollTop=0),this.enterStep(e),e==="theory"&&requestAnimationFrame(()=>this.fitSlideText())}enterStep(e){let t=xs(e);this.stepsSeen=this.stepsSeen||Tt.get("stepsSeen",{}),t&&t.n&&(this.stepsSeen[e]=!0,Tt.set("stepsSeen",this.stepsSeen)),this.syncSteps(),t&&this.speakPage(e==="home"?la:t.voice)}setNavOpen(e){document.body.classList.toggle("nav-open",e);let t=N("#nav-toggle");t&&t.setAttribute("aria-expanded",String(e))}syncNavToggle(){let e=N("#nav-toggle .nt-cur"),t=N(".tabs button.active");e&&t&&(e.innerHTML=t.innerHTML)}stepReq(e){let t=this.progress,n=this.settings.level,s=n==="experimente"&&!!t.placement;if(n==="connais"||s){if(e==="theory")return{done:!!t.theoryQuiz||s,text:`r\xE9ussir le quiz de s\xE9curit\xE9 (80 %)${t.theoryQuiz||s?" \u2714":""}`};if(e==="discover")return{done:!!t.partsQuiz||s,text:`r\xE9ussir le quiz des pi\xE8ces (80 %)${t.partsQuiz||s?" \u2714":""}`};if(e==="demo")return{done:!!t.demosQuiz||s||vt.every(r=>(this.demosSeen||{})[r.id]),text:`r\xE9ussir le quiz de pr\xE9vention ou voir toutes les d\xE9monstrations${t.demosQuiz||s?" \u2714":""}`};if(e==="synth")return{done:!!t.review||s,text:`r\xE9ussir le quiz de r\xE9vision (80 %)${t.review||s?" \u2714":""}`}}return e==="theory"?{done:nn.every(r=>this.theoryRead&&this.theoryRead[r.t])&&!!t.theoryQuiz,text:"voir toutes les vignettes et r\xE9ussir le quiz de s\xE9curit\xE9"}:e==="discover"?{done:this.explorer&&this.explorer.allKeySeen()&&!!t.partsQuiz,text:"voir les pi\xE8ces essentielles et r\xE9ussir le quiz des pi\xE8ces"}:e==="demo"?{done:vt.every(r=>(this.demosSeen||{})[r.id]),text:"voir toutes les d\xE9monstrations"}:e==="synth"?{done:!!t.review,text:"r\xE9ussir le quiz de r\xE9vision"}:{done:!0,text:""}}unlocked(e){if(!this.settings.student)return!0;if(this.settings.level==="experimente")return e!=="ex"||!!this.progress.placement;let t=Fn.findIndex(n=>n.tab===e);return Fn.slice(1,t).every(n=>this.stepReq(n.tab).done)}progressSet(e){this.progress[e]=!0,Tt.set("progress",this.progress),this.syncSteps()}syncSteps(){for(let e of Fn){let t=N(`.tabs button[data-tab="${e.tab}"]`);if(!t)continue;let n=e.n&&e.tab!=="home"&&(this.settings.student?this.stepReq(e.tab).done:(this.stepsSeen||{})[e.tab]);t.classList.toggle("done",!!n),t.classList.toggle("visited",!!n),t.classList.toggle("locked",!this.unlocked(e.tab));let s=N(`#course-path li[data-step="${e.tab}"]`);s&&(s.classList.toggle("done",!!n),s.classList.toggle("visited",!!n),s.classList.toggle("locked",!this.unlocked(e.tab)));let r=N(`[data-req="${e.tab}"]`);if(r){let a=this.stepReq(e.tab);r.hidden=!this.settings.student||!a.text,r.innerHTML=a.done?"<b>\u2714 \xC9tape termin\xE9e.</b> L'\xE9tape suivante est ouverte dans le menu des sections.":`<b>Pour terminer cette \xE9tape :</b> ${Re(a.text)}.`}}document.body.classList.toggle("student",!!this.settings.student)}flash(e){let t=N("#flash");t||(t=document.createElement("div"),t.id="flash",t.setAttribute("role","status"),document.body.appendChild(t)),t.textContent=e,t.classList.add("on"),clearTimeout(this.flashT),this.flashT=setTimeout(()=>t.classList.remove("on"),4200)}speakPage(e){!this.settings.narrSlides||!e||this.narrator.sayAll([e])}syncVoiceBtn(){let e=N("#voice-btn");e&&(e.classList.toggle("off",!this.settings.narrSlides),e.setAttribute("aria-pressed",String(!!this.settings.narrSlides)))}buildMenu(){mt(".app-version").forEach(n=>{n.textContent=`v${Uh}`});let e=n=>`<svg class="sec-ico" aria-hidden="true"><use href="#ic-${n}"/></svg>`;N("#home-fig").innerHTML='<img src="assets/pont-roulant.png" alt="Le pont roulant bipoutre de 5 t utilis\xE9 dans la formation"><canvas id="home-3d" aria-hidden="true"></canvas>',N("#course-path").innerHTML=Fn.filter(n=>n.tab!=="home").map(n=>`<li data-step="${n.tab}"${n.practice?' class="practice"':""}><button data-goto="${n.tab}">${e(n.icon)}${n.practice?'<span class="p-tag">Pratique</span>':""}<span class="p-step">${n.practice?"":n.n+". "}${n.title}</span><span class="p-goal">${n.goal}</span></button></li>`).join("");for(let n of Fn){let s=N(`#tab-${n.tab} .sec-head`);if(!s)continue;let r=n.practice?"":`<span class="step-num" aria-hidden="true">${String(n.n).padStart(2,"0")}</span>`,a=n.practice?"":`\xC9tape ${n.n} sur ${Fh}`,o=n.tab==="theory"?'<div class="sec-tools"><button class="sec-reset" id="sec-reset" title="Pour un nouveau groupe, remettre toutes les vignettes \xE0 \xAB non consult\xE9e \xBB"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 12a9 9 0 1 0 3-6.7" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/><path d="M3 4v5h5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>Tout d\xE9cocher</button></div>':"";s.classList.toggle("teal",!!n.n&&n.n%2===0),s.classList.toggle("slim",!!n.practice),s.innerHTML=`${e(n.icon)}${r}<div>${a?`<span class="kicker">${a}</span>`:""}<h2 class="tab-title">${n.title}</h2><p class="lead">${n.lead}</p><p class="req" data-req="${n.tab}" hidden></p></div>${o}`}let t=N("#sec-reset");t&&t.addEventListener("click",()=>this.resetTheory()),N("#level-row").innerHTML=Dl.map(n=>`<button type="button" class="level-btn" role="radio" aria-checked="false" data-level="${n.id}"><b>${Re(n.t)}</b><span>${Re(n.d)}</span></button>`).join(""),mt("#level-row [data-level]").forEach(n=>n.addEventListener("click",()=>this.setLevel(n.dataset.level))),this.syncLevel(),this.buildTheoryDeck(),this.buildCalc(),this.buildDemoCards(),this.buildExerciseCards(),this.buildSynth(),this.syncSteps(),this.syncVoiceBtn(),this.selectTab("home")}buildTheoryDeck(){this.theoryRead=Tt.get("theoryRead",{})||{},N("#theory").innerHTML=`<div class="sec-deck">
      <div class="sec-strip" role="tablist">${nn.map((e,t)=>`<button class="sec-thumb${this.theoryRead[e.t]?" read":""}" role="tab" data-slide="${t}" title="${Re(e.t)}">
        <span class="th-mini">${ya[e.t]||""}</span><span class="th-word">${Re(e.w)}</span><i class="seen">\u2714</i></button>`).join("")}
        <button class="sec-thumb sec-quiz" data-act="quiz-rules" data-from="theory" title="Quiz de l'\xE9tape : r\xE9viser les r\xE8gles de s\xE9curit\xE9"><span class="th-mini"><svg class="sec-ico" aria-hidden="true"><use href="#ic-quiz"/></svg></span><span class="th-word">Quiz</span><i class="seen">\u2714</i></button></div>
      <div class="sec-slide" id="sec-slide"></div>
    </div>`,mt("#theory .sec-thumb[data-slide]").forEach(e=>e.addEventListener("click",()=>{this.theoryUser=!0,this.showTheorySlide(+e.dataset.slide)})),this.resetTheory=()=>{this.theoryRead={},Tt.set("theoryRead",{}),mt("#theory .sec-thumb[data-slide]").forEach(e=>e.classList.remove("read")),this.markTheoryRead(nn[this.theoryIdx])},this.showTheorySlide(0)}showTheorySlide(e){let t=nn.length;e=(e+t)%t,this.theoryIdx=e;let n=nn[e],s=N("#sec-slide"),r=n.w==="\xC9lingage"?`<p class="th-more"><button class="sec-link" data-act="calc">Calculateur d'\xE9lingage \u25B8</button></p>`:"",a=n.w==="Signaux";s.classList.toggle("sig-slide",a),s.innerHTML=`${a?this.signalsHTML():`<figure class="th-fig">${ya[n.t]||""}${n.img?`<figcaption>${Re(n.img)}</figcaption>`:""}</figure>`}
      <div class="sec-text"><h3>${Re(n.t)}</h3><p class="th-danger"><span class="th-warn" aria-label="Important">\u26A0</span> <span>${Qh(n.d)}</span></p><ul>${n.p.map(o=>`<li>${Qh(o)}</li>`).join("")}</ul>${r}</div>`,mt("#theory .sec-thumb[data-slide]").forEach(o=>{let l=+o.dataset.slide===e;o.classList.toggle("on",l),o.setAttribute("aria-selected",String(l))}),a&&this.bindSignals(),this.markTheoryRead(n),requestAnimationFrame(()=>this.fitSlideText()),this.theoryUser&&this.speakPage(y0(n))}fitSlideText(){let e=N("#sec-slide .sec-text");if(!e||e.offsetParent===null)return;if(innerWidth<=1e3){e.style.fontSize="";return}let t=1.25;for(e.style.fontSize=t+"em";e.scrollHeight>e.clientHeight+1&&t>.68;)t-=.03,e.style.fontSize=t.toFixed(2)+"em"}markTheoryRead(e){let t=nn.every(s=>this.theoryRead[s.t]);this.theoryRead[e.t]=!0,Tt.set("theoryRead",this.theoryRead);let n=N(`#theory .sec-thumb[data-slide="${nn.indexOf(e)}"]`);n&&n.classList.add("read"),this.settings.student&&this.syncSteps(),!t&&nn.every(s=>this.theoryRead[s.t])&&this.inviteQuiz(N("#sec-slide .th-fig")||N("#sec-slide"),"quiz-rules","theory")}inviteQuiz(e,t,n){if(!e)return;this.closeQuizInvite();let s=document.createElement("div");s.className="quiz-invite",s.setAttribute("role","dialog"),s.innerHTML=`<div class="qi-card"><p class="qi-t">\u2714 Vous avez tout consult\xE9.</p><p class="qi-q">${Re(Ul)}</p>
      <div class="qi-acts"><button class="primary" data-act="${t}" data-from="${n}">Commencer le quiz</button><button class="qi-later">Plus tard</button></div></div>`,s.addEventListener("click",r=>{let a=r.target.closest("[data-act]");if(a&&a.dataset.act==="xq-start"){this.closeQuizInvite(),this.explorer.startQuiz();return}(a||r.target.closest(".qi-later"))&&this.closeQuizInvite()}),e.appendChild(s),this.speakPage(Ul)}closeQuizInvite(){mt(".quiz-invite").forEach(e=>e.parentNode.removeChild(e))}signalsHTML(){return`<div class="th-fig sig-fig"><div class="sig-grid">${vs.map(e=>`<button class="gold sig" data-sig="${e.id}" title="${Re(e.d)}"><span class="gold-pic">${$l(e.id)}</span><span class="gold-r">${Re(e.t)}</span></button>`).join("")}</div><p class="sig-desc" id="sig-desc">Touchez un signal pour lire sa description.</p></div>`}bindSignals(){mt("#sec-slide [data-sig]").forEach(e=>e.addEventListener("click",()=>{mt("#sec-slide [data-sig]").forEach(n=>n.classList.toggle("on",n===e));let t=vs.find(n=>n.id===e.dataset.sig);N("#sig-desc").innerHTML=`<b>${Re(t.t)} :</b> ${Re(t.d)}`,this.speakPage(`${t.t}. ${t.d}`)}))}buildCalc(){let e=this.calcBox=document.createElement("div");e.className="calc sling-calc",e.innerHTML=`<div class="sc-in">
        <label>Poids de la charge et des accessoires <span><input type="range" id="c-m" min="200" max="5000" step="100" value="2000"> <b id="c-m-t"></b></span></label>
        <label>Angle des \xE9lingues avec l'horizontale <span><input type="range" id="c-a" min="20" max="90" step="5" value="60"> <b id="c-a-t"></b></span></label>
        <label>Charge nominale de chaque \xE9lingue (levage vertical) <span><select id="c-wll"><option value="1000">1 000 kg</option><option value="1600">1 600 kg</option><option value="2000" selected>2 000 kg</option><option value="3200">3 200 kg</option></select></span></label>
        <p class="note">Calcul pour 2 brins porteurs. Pour 3 ou 4 brins, comptez seulement 2 brins : la charge n'est jamais r\xE9partie de fa\xE7on \xE9gale.</p>
        <p class="note">Valeur pour un <b>levage vertical</b>. En n\u0153ud coulant, la charge nominale de l'\xE9lingue est plus basse : lisez l'\xE9tiquette.</p>
      </div><div class="sc-out"><svg id="c-svg" viewBox="0 0 240 150"></svg><div id="c-res"></div></div>`;let t=()=>{let n=+N("#c-m").value,s=+N("#c-a").value,r=+N("#c-wll").value,a=1/Math.sin(s*Math.PI/180),o=n/2*a;N("#c-m-t").textContent=`${n.toLocaleString("fr-CA")} kg`,N("#c-a-t").textContent=`${s}\xB0`;let l=o<=r&&s>=30,c=s<60,u=Math.tan(s*Math.PI/180)*70,h=128,f=Math.max(10,h-Math.min(u,110)),m=l?c?"#b07800":"#2e7d32":"#c62828";N("#c-svg").innerHTML=`<path d="M120 0 V${f}" stroke="#4a4f55" stroke-width="2"/><path d="M120 ${f} L50 ${h} M120 ${f} L190 ${h}" stroke="${m}" stroke-width="3"/><rect x="36" y="${h}" width="168" height="18" fill="#e2cfa8" stroke="#23272b"/><path d="M76 ${h} A26 26 0 0 0 ${50+26*Math.cos(s*Math.PI/180)} ${h-26*Math.sin(s*Math.PI/180)}" fill="none" stroke="#23272b"/><text x="82" y="${h-6}" font-size="11" font-weight="700" fill="#23272b">${s}\xB0</text><text x="120" y="${h+13}" font-size="11" font-weight="700" text-anchor="middle" fill="#23272b">${n.toLocaleString("fr-CA")} kg</text>`,N("#c-res").innerHTML=`<div class="calc-key"><span>Facteur d'angle</span><b>\xD7 ${Qs(a,2)}</b></div><div class="calc-key"><span>Force dans chaque \xE9lingue</span><b class="${l?"":"bad"}">${Math.round(o).toLocaleString("fr-CA")} kg</b></div>
        <p class="${l?c?"warn-t":"good":"bad"}"><b>${l?c?"\u26A0 Acceptable, mais visez 60\xB0 ou plus.":"\u2714 \xC9lingage conforme.":s<30?"\u2716 Angle sous 30\xB0 : ne levez pas.":"\u2716 \xC9lingues trop faibles : la force d\xE9passe leur charge nominale."}</b></p>`};N("#calc-slot-tools").appendChild(e),e.addEventListener("input",t),t()}buildDemoCards(){this.demosSeen=Tt.get("demosSeen",{})||{},N("#demo-list").innerHTML=vt.map((e,t)=>`<button class="card vcard${this.demosSeen[e.id]?" seen":""}" data-demo="${t}" title="${Re(e.summary)}">
      <span class="vcard-pic"><img class="vcard-img" src="assets/cartes/demo-${t}.jpg" alt="" loading="lazy"><i class="vcard-play">\u25B6</i><i class="seen" aria-hidden="true">\u2714</i></span>
      <h3>${t+1}. ${Re(e.title)}</h3></button>`).join("")+'<button class="card vcard demo-quiz-card" data-act="quiz-demos" data-from="demo"><span class="vcard-pic vcard-ico"><svg class="sec-ico big" aria-hidden="true"><use href="#ic-quiz"/></svg></span><h3>Quiz de pr\xE9vention</h3></button>',mt("[data-demo]").forEach(e=>e.addEventListener("click",()=>{this.sfx.init(),this.startDemo(vt[+e.dataset.demo])}))}buildExerciseCards(){let e=(n,s)=>`<button class="card vcard" data-ex="${s}">
      <span class="vcard-pic"><img class="vcard-img" src="assets/cartes/ex-${s}.jpg" alt="" loading="lazy"></span>
      <h3>${Re(n.title)}</h3><span class="meta"><span class="tag">${n.steps.length} \xE9tapes</span></span></button>`,t=ai.findIndex(n=>n.free);N("#ex-free").innerHTML=`<button class="card vcard free-card" data-ex="0">
      <span class="vcard-pic"><img class="vcard-img" src="assets/cartes/ex-0.jpg" alt="" loading="lazy"></span>
      <span class="free-txt"><span class="free-kick">Recommand\xE9 pour commencer</span><h3>${Re(ai[0].title)}</h3>
      <span class="free-d">${Re(ai[0].text)}</span><span class="free-go">Prendre les commandes \u25B6</span></span></button>`,N("#ex-welcome").innerHTML=`<h3>Man\u0153uvres dans l'atelier</h3>
      <p>Les exercices reproduisent des levages courants. Le simulateur observe vos man\u0153uvres et pr\xE9sente un bilan \xE0 la fin. Chaque exercice est not\xE9 sur 100. Le seuil de r\xE9ussite est de ${this.settings.pass}.</p>
      <details class="fold"><summary>Les fautes qui retirent des points (${Object.values(ri).filter(n=>!n.critical).length})</summary>
      <table class="rules-table rules-2col">${Object.values(ri).filter(n=>!n.critical).map(n=>`<tr><td><b>${Re(n.label)}</b><div class="rep-why">${Re(n.why)}</div></td><td>\u2212${n.pts}</td></tr>`).join("")}</table></details>
      <p class="crit"><b>\u26A0 Fautes graves :</b> ${Object.values(ri).filter(n=>n.critical).map(n=>Re(n.label.toLowerCase())).join(" \xB7 ")}. Une faute grave met fin \xE0 l'exercice, comme lors d'une vraie \xE9valuation.</p>
      <p><b>Commandes :</b> fl\xE8ches (pont et chariot), R et F (levage), Maj (vitesse 2), H (klaxon), Entr\xE9e (\xE9linguer), Espace (arr\xEAt d'urgence). La bo\xEEte de commande \xE0 l'\xE9cran se touche aussi.</p>`,N("#ex-list").innerHTML=["D\xE9butant","Interm\xE9diaire","Avanc\xE9","Libre"].map(n=>{let s=ai.map((r,a)=>[r,a]).filter(([r],a)=>r.level===n&&a!==0);return s.length?`<div class="lvl-group"><h4 class="lvl-t lvl-${{D\u00E9butant:1,Interm\u00E9diaire:2,Avanc\u00E9:3,Libre:1}[n]}">${n}<span>${s.length} exercice${s.length>1?"s":""}</span></h4>
        <div class="cards">${s.map(([r,a])=>e(r,a)).join("")}</div></div>`:""}).join(""),mt("[data-ex]").forEach(n=>n.addEventListener("click",()=>{this.sfx.init(),this.prepareExercise(ai[+n.dataset.ex])}))}buildSynth(){let e=n=>n.th&&ya[n.th]||"";N("#gold-grid").innerHTML=ha.map((n,s)=>`<button class="gold" data-gold="${s}"><span class="gold-pic">${e(n.art)}</span><span class="gold-n">${s+1}</span><span class="gold-r">${Re(n.r)}</span></button>`).join(""),mt("#gold-grid .gold").forEach(n=>n.addEventListener("click",()=>{mt("#gold-grid .gold").forEach(s=>s.classList.toggle("on",s===n)),this.speakPage(ha[+n.dataset.gold].v)}));let t=Tt.get("ready",{})||{};N("#ready-list").innerHTML=Oh.map((n,s)=>`<li><button class="ready${t[s]?" yes":""}" data-ready="${s}" aria-pressed="${!!t[s]}"><span class="box"></span>${Re(n.s)}</button><button class="ready-back" data-goto-step="${n.tab}">Revoir</button></li>`).join(""),mt("#ready-list .ready").forEach(n=>n.addEventListener("click",()=>{let s=+n.dataset.ready;t[s]=!t[s],n.classList.toggle("yes",t[s]),n.setAttribute("aria-pressed",String(t[s])),Tt.set("ready",t)})),mt("#ready-list [data-goto-step]").forEach(n=>n.addEventListener("click",()=>this.selectTab(n.dataset.gotoStep))),N("#next-path").innerHTML=Bh.map(n=>`<li><b>${Re(n.t)}</b><span>${Re(n.d)}</span></li>`).join("")}bindUI(){document.addEventListener("click",s=>{let r=s.target.closest("[data-goto]");if(r){this.selectTab(r.dataset.goto);return}let a=s.target.closest(".tabs button[data-tab]");if(a){this.selectTab(a.dataset.tab);return}let o=s.target.closest("[data-act]");o&&!o.closest("#xp-side")&&!o.closest("#xp-foot")&&!o.closest(".quiz-invite #xq")&&this.uiAct(o.dataset.act,o)}),N("#nav-toggle").addEventListener("click",()=>this.setNavOpen(!document.body.classList.contains("nav-open"))),this.narrator.onchange=()=>this.syncNarrCtl(),N("#nc-toggle").addEventListener("click",()=>{this.narrator.paused?this.narrator.resume():this.narrator.pause()}),N("#nc-stop").addEventListener("click",()=>this.narrator.stop());let e=N("#nc-inline");if(e){e.querySelector(".nci-toggle").addEventListener("click",()=>{this.narrator.paused?this.narrator.resume():this.narrator.pause()}),e.querySelector(".nci-stop").addEventListener("click",()=>this.narrator.stop());let s=e.querySelector(".nci-rate");s&&(s.style.display="none")}let t=this.settings,n=()=>Tt.set("settings",t);N("#opt-inspection").checked=t.inspection,N("#opt-inspection").onchange=s=>{t.inspection=s.target.checked,n()},N("#opt-sound").checked=t.sound,N("#opt-sound").onchange=s=>{t.sound=s.target.checked,this.sfx.setMuted(!t.sound),n()},N("#opt-scale").value=t.scale,N("#opt-scale").onchange=s=>{t.scale=s.target.value,this.applyLook(),n()},N("#opt-quality").value=t.quality,N("#opt-quality").onchange=s=>{t.quality=s.target.value,this.renderer.shadowMap.enabled=t.quality!=="low",n()},N("#opt-pass").value=t.pass,N("#opt-pass").onchange=s=>{t.pass=zi(+s.target.value||75,0,100),n()},N("#opt-narration").checked=t.narration,N("#opt-narration").onchange=s=>{t.narration=s.target.checked,n()},N("#opt-narr-slides").checked=t.narrSlides,N("#opt-narr-slides").onchange=s=>{t.narrSlides=s.target.checked,this.syncVoiceBtn(),n()},mt('input[name="opt-mode"]').forEach(s=>{s.checked=s.value==="student"==!!t.student,s.onchange=()=>this.setStudent(s.value==="student")}),N("#narr-sheet").addEventListener("click",s=>{s.target.id==="narr-sheet"&&this.closeNarrSheet()}),document.addEventListener("keydown",s=>{s.key==="Escape"&&!N("#narr-sheet").classList.contains("hidden")&&(s.stopPropagation(),this.closeNarrSheet())},!0),N("#voice-info").textContent=this.narrator.recordedCount?`${this.narrator.recordedCount} phrases pr\xE9enregistr\xE9es (voix fr-CA). Les autres phrases sont lues par la voix de l'ordinateur.`:"Les phrases sont lues par la voix de l'ordinateur. Les enregistrements fr-CA sont g\xE9n\xE9r\xE9s \xE0 la publication.",this.syncMode(),N("#insp-cancel").onclick=()=>this.backToMenu("ex"),N("#insp-submit").onclick=()=>this.submitInspection(),N("#brief-back").onclick=()=>this.backToMenu("ex"),N("#brief-go").onclick=()=>this.startPlay(),this.syncFullscreenBtn(),document.addEventListener("fullscreenchange",()=>this.syncFullscreenBtn())}syncMode(){let e=N("#mode-badge");e&&(e.innerHTML=`<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><circle cx="9" cy="8" r="3"/><path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6"/>${this.settings.student?"":'<circle cx="17" cy="9" r="2.4"/><path d="M15.5 14.2c3 .2 5.5 2.6 5.5 5.8"/>'}</svg><span>${this.settings.student?"Individuel":"En classe"}</span>`),this.syncSteps()}syncNarrCtl(){let e=this.narrator,t=this.mode==="demo"||this.mode==="demo-end",n=e.speaking&&!t,s=this.mode==="menu";document.body.classList.toggle("narr-explore",this.mode==="explore"),N("#narr-ctl").classList.toggle("hidden",!n||s),N("#narr-ctl").classList.toggle("paused",!!e.paused);let r=N("#nc-inline");r&&(r.classList.toggle("hidden",!n||!s),r.classList.toggle("paused",!!e.paused))}syncFullscreenBtn(){let e=!!document.fullscreenElement,t=n=>`<svg class="fs-ico" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="square">${n.map((s,r)=>`<path class="c${r}" d="${s}"/>`).join("")}</svg>`;mt(".fs-btn").forEach(n=>{n.innerHTML=t(e?["M9 4v5H4","M20 9h-5V4","M15 20v-5h5","M4 15h5v5"]:["M4 9V4h5","M15 4h5v5","M20 15v5h-5","M9 20H4v-5"]),n.title=e?"Quitter le plein \xE9cran":"Plein \xE9cran (F11)"})}applyLook(){document.body.classList.add("theme-cahier");let e=parseFloat(this.settings.scale),t=matchMedia&&matchMedia("(pointer: coarse)").matches;e>0||(e=innerWidth>=2400?1.3:innerWidth>=1800?1:innerWidth<1300||t?.85:.9),document.body.classList.toggle("compact",innerWidth<1300||t),document.documentElement.style.setProperty("--ui-scale",e),document.body.classList.toggle("big-ui",e>1.01),this.uiScale=e;let n=N("#menu .tt-pct");n&&(n.innerHTML=`${Math.round(e*100)}&nbsp;%`,n.classList.toggle("manual",parseFloat(this.settings.scale)>0),N("#menu .tt-a-down").disabled=e<=ui[0]+.001,N("#menu .tt-a-up").disabled=e>=ui[ui.length-1]-.001)}stepScale(e){var r,a;let t=this.uiScale||1,n="auto";e>0?n=String((r=ui.find(o=>o>t+.001))!=null?r:ui[ui.length-1]):e<0&&(n=String((a=[...ui].reverse().find(o=>o<t-.001))!=null?a:ui[0])),this.settings.scale=n,Tt.set("settings",this.settings);let s=N("#opt-scale");s&&([...s.options].some(o=>o.value===n)||s.add(new Option(`${Math.round(parseFloat(n)*100)} %`,n)),s.value=n),this.applyLook(),this.fitSlideText()}setLevel(e){zl(e)&&(this.settings.level=e,this.settings.student=e!=="enseignant",Tt.set("settings",this.settings),mt('input[name="opt-mode"]').forEach(t=>{t.checked=t.value==="student"===this.settings.student}),this.syncMode(),this.syncLevel())}setStudent(e){let t=this.settings.level;e?this.setLevel(t&&t!=="enseignant"?t:"decouvre"):this.setLevel("enseignant")}syncLevel(){let e=this.settings.level||(this.settings.student?"":"enseignant"),t=zl(e);mt("#level-row [data-level]").forEach(r=>{let a=r.dataset.level===e;r.classList.toggle("on",a),r.setAttribute("aria-checked",String(a))});let n=N("#level-path"),s=N("#level-go");n&&(n.textContent=t?t.path:"Choisissez votre niveau. Le parcours s'adapte \xE0 votre choix. Le contenu reste complet pour tous."),s&&(s.textContent=t?t.start:"Commencer l'\xE9tape 1"),document.body.dataset.level=e||""}levelGo(){let e=this.settings.level;e==="connais"?this.startQuiz("rules","theory"):e==="experimente"?this.startQuiz("placement","synth"):this.selectTab("theory")}narrSheet(){let e=this.mode==="explore"?"discover":this.currentTab||"home",t=xs(e),n=[];return e==="home"?n.push({h:"Bienvenue",p:[la]}):t&&t.voice&&n.push({h:t.title,p:[t.voice]}),e==="theory"&&(nn.forEach(s=>n.push({h:s.t,p:[s.d,...s.p,s.img].filter(Boolean)})),n.push({h:"Signaux \xE0 bras",p:vs.map(s=>`**${s.t}** : ${s.d}`)})),e==="discover"&&(n.push({h:"Pr\xE9sentation",p:ua}),nt.filter(s=>s.s).forEach(s=>n.push({h:s.n,p:[Fl(s).slice(s.n.length+2)]}))),e==="demo"&&vt.forEach((s,r)=>n.push({h:`${r+1}. ${s.title}`,p:[s.predict,...s.bad.caps.map(a=>a[1]),...s.good.caps.map(a=>a[1]),...s.lesson]})),e==="synth"&&n.push({h:"Les 10 r\xE8gles d'or",p:ha.map(s=>s.v)}),e==="ex"&&ai.forEach(s=>n.push({h:s.title,p:[s.text]})),{title:!t||e==="home"?"Accueil":t.practice?t.title:`${t.n}. ${t.title}`,sections:n}}openNarrSheet(){let{title:e,sections:t}=this.narrSheet(),n=u=>Re(String(u)).replace(/\*\*(.+?)\*\*/g,"<b>$1</b>");N("#ns-sub").textContent=e;let s=t.length?t.map(u=>`<section class="ns-sec"><h3>${Re(u.h)}</h3>${u.p.map(h=>`<p>${n(h)}</p>`).join("")}</section>`).join(""):"<p>Cette page n'a pas de narration.</p>",r=N("#ns-body"),a=s.replace(/<[^>]+>/g,"").length,o=innerWidth>800,l=o&&t.length>2;r.className="ns-body"+(l?" ns-grid":""),r.innerHTML=l?s:`<div class="ns-flow">${s}</div>`;let c=r.querySelector(".ns-flow");c&&(c.style.columnCount=o?a>2600?"3":a>900?"2":"1":"1"),N("#narr-sheet").classList.remove("hidden"),r.scrollTop=0,N("#narr-sheet .ns-close").focus()}closeNarrSheet(){N("#narr-sheet").classList.add("hidden")}applyTouch(){let e=matchMedia&&matchMedia("(pointer: coarse)").matches;document.body.classList.toggle("touch",e);let t=navigator.userAgent||"";document.body.classList.toggle("mobile",/Android.+Mobile|iPhone|iPod|Windows Phone|Mobile Safari|Opera Mini/i.test(t)||e&&Math.min(screen.width,screen.height)<=600)}uiAct(e,t){switch(this.sfx.init(),e){case"quiz-rules":this.startQuiz("rules",t.dataset.from);break;case"quiz-demos":this.startQuiz("demos",t.dataset.from);break;case"quiz-review":this.startQuiz("review",t.dataset.from);break;case"quiz-signals":this.startQuiz("signals",t.dataset.from);break;case"calc":this.selectTab("help"),requestAnimationFrame(()=>{let n=N("#calc-slot-tools").closest("details");n.open=!0,n.scrollIntoView({block:"start"})});break;case"voice":if(this.settings.narrSlides=!this.settings.narrSlides,Tt.set("settings",this.settings),N("#opt-narr-slides").checked=this.settings.narrSlides,this.syncVoiceBtn(),!this.settings.narrSlides)this.narrator.stop();else{let n=xs(this.currentTab||"home");this.speakPage(this.currentTab==="home"?la:n&&n.voice)}break;case"fullscreen":document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen().catch(()=>{});break;case"tools":this.selectTab("help");break;case"level-go":this.levelGo();break;case"font-up":this.stepScale(1);break;case"font-down":this.stepScale(-1);break;case"font-reset":this.stepScale(0);break;case"narr-text":this.openNarrSheet();break;case"narr-text-close":this.closeNarrSheet();break;case"mode-toggle":this.setStudent(!this.settings.student);break;case"reset-progress":this.progress={},Tt.set("progress",{}),this.stepsSeen={},Tt.set("stepsSeen",{}),this.syncSteps(),this.flash("Progression effac\xE9e.");break;case"camera":this.action("camera");break;case"mute":this.settings.sound=!this.settings.sound,this.sfx.setMuted(!this.settings.sound),N("#mute-btn").textContent=this.settings.sound?"\u{1F50A}":"\u{1F507}",Tt.set("settings",this.settings);break;case"pause":this.action("pause");break;case"resume":this.resume();break;case"restart":this.startPlay();break;case"finish":this.finish(!1,!0);break;case"menu":this.backToMenu("ex");break;case"predict-go":this.endPrediction();break;case"demo-quit":this.quitDemo();break;case"demo-replay":this.startDemo(this.demo);break;case"demo-menu":this.quitDemo();break;case"demo-next":{let n=vt.indexOf(this.demo);n+1<vt.length?this.startDemo(vt[n+1]):this.quitDemo();break}case"review-th":{let n=nn.findIndex(s=>s.t===t.dataset.th);this.backToMenu("theory"),this.theoryUser=!0,this.showTheorySlide(n);break}default:break}}startQuiz(e,t){this.quizFrom=t,this.quizKind=e;let n,s=()=>vt.map(o=>({...o.quiz,c:0})),r=()=>vs.map(o=>({q:"Quel est ce signal ?",svg:$l(o.id),a:[o.t,...fn(vs.filter(l=>l!==o)).slice(0,3).map(l=>l.t)],c:0,e:o.d}));e==="rules"?n=[...fn(ca.filter(o=>o.s==="theory")).slice(0,8),...fn(r()).slice(0,2)]:e==="demos"?n=s():e==="signals"?n=r():e==="placement"?n=[...fn(ca).slice(0,10),...fn(s()).slice(0,3),...fn(r()).slice(0,2)]:n=[...fn(ca).slice(0,6),...fn(s()).slice(0,2),...fn(r()).slice(0,2)];let a=fn(n).slice(0,e==="placement"?15:10).map(o=>({...o,order:fn(o.a.map((l,c)=>c))}));this.quiz={qs:a,i:0,good:0},this.mode==="explore"&&this.explorer.exit(null),this.mode="quiz",this.showScreen("#quiz"),this.renderQuiz()}renderQuiz(){let e=this.quiz,t=N("#quiz-body");if(e.i>=e.qs.length){let s=Math.round(e.good/e.qs.length*100),r=s>=80;r&&this.progressSet({rules:"theoryQuiz",review:"review",demos:"demosQuiz",signals:"signalsQuiz",placement:"placement"}[this.quizKind]);let a=this.quizKind==="placement";t.innerHTML=`<h2>${a?"R\xE9sultat du test de positionnement":this.settings.student?"Votre r\xE9sultat":"R\xE9sultat de la classe"}</h2><div class="rep-score">${e.good}<small> / ${e.qs.length}</small></div>
        <p class="quiz-verdict ${r?"good":"bad"}">${r?"\u2714 Objectif atteint":"\u21BA Objectif pas encore atteint"} (${s} %).</p>
        <p>${a?r?"Test r\xE9ussi. Toutes les \xE9tapes et la conduite sont ouvertes. Revoyez les sections o\xF9 vous avez manqu\xE9 des questions.":"Lisez les sections de la formation. Ensuite, refaites le test.":r?"Objectif atteint. Passez \xE0 l'\xE9tape suivante dans le menu des sections.":"Revoyez ensemble les points manqu\xE9s. Ensuite, refaites le quiz."}</p>
        <div class="modal-actions"><button id="qz-again">Recommencer</button><button id="qz-close" class="primary">Terminer</button></div>`,N("#qz-again").onclick=()=>this.startQuiz(this.quizKind,this.quizFrom),N("#qz-close").onclick=()=>this.backToMenu(this.quizFrom||"synth");return}let n=e.qs[e.i];t.innerHTML=`<div class="note">Question ${e.i+1} sur ${e.qs.length}</div>${n.svg?`<div class="quiz-sig">${n.svg}</div>`:""}<div class="quiz-q">${Re(n.q)}</div>
      <div class="quiz-a">${n.order.map(s=>`<button data-k="${s}">${Re(n.a[s])}</button>`).join("")}</div>
      <div id="qz-e"></div>
      <div class="modal-actions"><button id="qz-quit">Quitter</button><button id="qz-next" class="primary hidden">Suivante \u25B6</button></div>`,N("#qz-quit").onclick=()=>this.backToMenu(this.quizFrom||"synth"),t.querySelectorAll(".quiz-a button").forEach(s=>s.addEventListener("click",()=>{if(e.answered===e.i)return;e.answered=e.i;let r=+s.dataset.k,a=r===n.c;a&&e.good++,t.querySelectorAll(".quiz-a button").forEach(o=>{+o.dataset.k===n.c&&o.classList.add("right")}),a||s.classList.add("wrong"),t.querySelector(".quiz-a").classList.add("answered"),N("#qz-e").innerHTML=`<div class="quiz-e">${a?'<b class="good">Bonne r\xE9ponse.</b> ':'<b class="bad">R\xE9ponse inexacte.</b> '}${Re(n.e)}</div>`,N("#qz-next").classList.remove("hidden")})),N("#qz-next").onclick=()=>{e.i++,this.renderQuiz()}}backToMenu(e){(this.mode==="demo"||this.mode==="demo-end")&&this.quitDemo(!0),this.mode="menu",this.world.clear(),this.sim.reset(),N("#hud").classList.add("hidden"),this.showScreen("#menu"),this.selectTab(e)}prepareExercise(e){this.ex=e,this.pendingFaults=[],this.settings.inspection?this.startInspection():this.showBrief()}startInspection(){this.mode="inspection",this.showScreen("#inspection");let e=Math.random()<.5?Math.floor(Math.random()*oi.length):-1;this.insp={defect:e,ans:{}},N("#insp-result").classList.add("hidden"),N("#insp-submit").textContent="Valider l'inspection \u25B6",N("#insp-submit").onclick=()=>this.submitInspection(),N("#insp-list").innerHTML=`<div class="insp-grid">${oi.map((t,n)=>`<div class="insp-card" data-i="${n}"><b>${n+1}. ${Re(t.t)}</b><p>${Re(n===e?t.bad:t.ok)}</p>
      <div class="insp-btns"><button data-v="ok">\u2714 Conforme</button><button data-v="bad">\u2716 D\xE9fectueux</button></div></div>`).join("")}</div>`,mt("#insp-list .insp-card").forEach(t=>t.addEventListener("click",n=>{let s=n.target.closest("[data-v]");s&&(this.insp.ans[t.dataset.i]=s.dataset.v,t.querySelectorAll("[data-v]").forEach(r=>r.classList.toggle("on",r===s)),t.classList.toggle("marked-bad",s.dataset.v==="bad"))}))}submitInspection(){let e=this.insp,t=oi.filter((o,l)=>!e.ans[l]).length,n=N("#insp-result");if(n.classList.remove("hidden"),t){n.innerHTML=`<b class="bad">Inspection incompl\xE8te :</b> ${t} point(s) \xE0 v\xE9rifier.`;return}let s=oi.filter((o,l)=>l!==e.defect&&e.ans[l]==="bad").length,r=e.defect>=0&&e.ans[e.defect]==="bad";mt("#insp-list .insp-card").forEach(o=>{let l=+o.dataset.i;o.classList.toggle("truth-bad",l===e.defect),o.classList.toggle("truth-ok",l!==e.defect)});let a;e.defect<0?a=s?`<b class="warn-t">Le pont \xE9tait conforme.</b> ${s} point(s) signal\xE9(s) \xE0 tort.`:'<b class="good">\u2714 Inspection juste : le pont est conforme.</b>':r?a=`<b class="good">\u2714 D\xE9fectuosit\xE9 d\xE9tect\xE9e : ${Re(oi[e.defect].t)}.</b> Le pont est \xE9tiquet\xE9 et retir\xE9 du service. Votre superviseur vous assigne un pont conforme pour l'exercice.`:a=`<b class="bad">\u2716 D\xE9fectuosit\xE9 non d\xE9tect\xE9e : ${Re(oi[e.defect].t)}.</b> ${Re(oi[e.defect].bad)} Ce pont ne devait pas \xEAtre utilis\xE9 (\u2212${ri.inspection.pts}).`,n.innerHTML=a,this.pendingFaults=[],e.defect>=0&&!r&&this.pendingFaults.push("inspection");for(let o=0;o<Math.min(2,s);o++)this.pendingFaults.push("inspection_false");N("#insp-submit").textContent="Continuer \u25B6",N("#insp-submit").onclick=()=>this.showBrief()}showBrief(){let e=this.ex;this.mode="brief",this.showScreen("#brief"),N("#brief-title").textContent=e.title,N("#brief-meta").textContent=`${e.level} \xB7 ${e.steps.length} \xE9tape${e.steps.length>1?"s":""} \xB7 not\xE9 sur 100`,N("#brief-text").textContent=e.text,N("#brief-goals").innerHTML=e.goals.map(t=>`<li>${Re(t)}</li>`).join("")}startPlay(){let e=this.ex;this.world.clear(),this.sim.reset(e.pose),this.safety.reset(),this.safety.fdcAllowed=!1,e.setup.call(e,this);for(let t of this.pendingFaults||[])this.safety.cool={},this.safety.penalty(t);this.stepIdx=0,this.elapsed=0,this.camIdx=0,this.opPos=null,this.mode="play",this.showScreen(null),this.input.enabled=!0,N("#hud").classList.remove("hidden"),N("#toasts").innerHTML="",N("#ex-title").textContent=e.title,this.showStep()}showStep(){let e=this.ex,t=e.steps[this.stepIdx];N("#step-count").textContent=e.free?"Libre":`${Math.min(this.stepIdx+1,e.steps.length)} / ${e.steps.length}`,N("#step-text").textContent=t?t.text:"",N("#step-hint").textContent=t&&t.hint?t.hint:"",N("#step-bar").style.width=`${this.stepIdx/e.steps.length*100}%`,this.safety.fdcAllowed=!!(t&&t.fdc)}action(e){if(e==="pause"){this.mode==="play"?(this.mode="pause",this.showScreen("#pause")):this.mode==="pause"?this.resume():this.mode==="demo"&&this.setDemoPaused(!this.demoPaused);return}if(e==="camera"){this.camIdx++,this.opPos=null,N("#cam-label").textContent=["Op\xE9rateur","Vue d'ensemble","Dessus"][this.camIdx%3];return}if(this.mode!=="play")return;let t=this.sim;e==="horn"&&(t.horn(),this.sfx.horn()),e==="estop"&&(t.setEstop(!0),this.toast("Arr\xEAt d'urgence : tous les mouvements sont coup\xE9s. Appuyez sur Marche (E) pour r\xE9armer.","warn")),e==="on"&&t.estop&&(t.setEstop(!1),this.toast("Pont r\xE9arm\xE9.","info")),e==="rig"&&(t.load?t.detach()?this.toast("\xC9lingues retir\xE9es par l'\xE9lingueur.","info"):this.toast("D\xE9posez la charge et donnez du mou au c\xE2ble avant de retirer les \xE9lingues.","warn"):t.attach()?this.toast("Charge \xE9lingu\xE9e. Montez lentement pour tendre les \xE9lingues.","info"):this.toast("Le crochet n'est pas en place. Arr\xEAtez le crochet au-dessus de la charge, puis descendez-le jusqu'\xE0 ce qu'il touche le dessus de la charge.","warn"))}resume(){this.mode="play",this.showScreen(null),this.input.enabled=!0,N("#hud").classList.remove("hidden")}updatePlay(e){this.elapsed+=e;let t=this.input.read();for(Object.assign(this.sim.cmd,t),this.acc+=e;this.acc>=hi;)this.sim.step(hi),this.acc-=hi;this.safety.check(e);let n=this.ex;n.tick&&n.tick.call(n,this);let s=n.steps[this.stepIdx];if(s&&s.check.call(n,this)){if(this.stepIdx++,this.sfx.ding(),this.stepIdx>=n.steps.length){this.finish(!0);return}this.toast("\u2714 \xC9tape r\xE9ussie.","good"),this.showStep()}if(this.safety.failed){this.finish(!1);return}this.updateHud()}updateHud(){let e=this.sim,t=performance.now();if(t-(this.lastHud||0)<80)return;this.lastHud=t,N("#score").textContent=this.safety.score;let n=Math.floor(this.elapsed);N("#timer").textContent=`${Math.floor(n/60)}:${String(n%60).padStart(2,"0")}`,N("#st-power").classList.toggle("on",e.powered&&!e.estop),N("#st-estop").classList.toggle("bad",e.estop),N("#st-speed").classList.toggle("on",!!e.cmd.fast),N("#g-weight").textContent=`${e.weight.toLocaleString("fr-CA")} kg`,N("#cd-hook").textContent=`${Qs(e.hookPos.y,2)} m`;let s=e.load;N("#cd-clear").textContent=s&&s.lifted?`${Qs(Math.max(0,s.g.position.y-this.world.supportY(s.x,s.z,.3)),2)} m`:"\u2014";let r=e.swingDeg;N("#cd-swing").textContent=`${Qs(r)}\xB0`,N("#cd-swing").classList.toggle("bad",r>6);let a=zi(Math.atan2(Math.sin(e.thx),1)*180/Math.PI*5,-60,60);N("#cd-needle").setAttribute("transform",`rotate(${-a} 60 2)`);let o=[];Math.abs(e.vx)>.02&&o.push(e.vx>0?"N":"S"),Math.abs(e.vz)>.02&&o.push(e.vz>0?"E":"O"),Math.abs(e.vy)>.005&&o.push(e.vy>0?"\u25B2":"\u25BC"),N("#cd-move").textContent=o.length?o.join(" ")+(e.cmd.fast?" \xB7 V2":" \xB7 V1"):"\u2014";let l=N("#pendant .pd-rig");l.textContent=e.load?"Retirer les \xE9lingues":"\xC9linguer";let c=!!(e.load?e.canDetach():e.canAttach());l.classList.toggle("ready",c),!e.load&&c&&!this.rigTold&&t-(this.rigToldT||0)>8e3&&(this.rigTold=!0,this.rigToldT=t,this.toast("\u2714 Crochet en place. Appuyez sur \xC9linguer (Entr\xE9e) : l'\xE9lingueur accroche les \xE9lingues au crochet.","good"),this.sfx.ding()),(e.load||!c)&&(this.rigTold=!1);let u=N("#warn");this.safety.warn?(u.textContent="\u26A0 "+this.safety.warn,u.classList.remove("hidden")):u.classList.add("hidden"),this.drawMap()}drawMap(){let e=N("#minimap"),t=e.getContext("2d"),n=e.width,s=e.height,r=Math.min(n/(2*Ie+3),s/(2*qe+4)),a=(p,d)=>[n/2+d*r,s/2-p*r],o=(p,d,w,S)=>{let[b,U]=a(p,d),[T,A]=a(w,S);return[Math.min(b,T),Math.min(U,A),Math.abs(T-b),Math.abs(A-U)]};t.clearRect(0,0,n,s),t.fillStyle="rgba(20,28,36,.6)",t.fillRect(0,0,n,s),t.strokeStyle="rgba(255,255,255,.35)",t.lineWidth=2;for(let p of[-1,1]){let[d,w]=a(-qe,p*Ie),[S,b]=a(qe,p*Ie);t.beginPath(),t.moveTo(d,w),t.lineTo(S,b),t.stroke()}t.fillStyle="#6b7884";for(let p of this.world.obstacles)t.fillRect(...o(p.minX,p.minZ,p.maxX,p.maxZ));t.strokeStyle="#2ecc71",t.lineWidth=2;for(let p of this.world.zones)t.strokeRect(...o(p.x-p.w/2,p.z-p.d/2,p.x+p.w/2,p.z+p.d/2));for(let p of this.world.loads)t.fillStyle=p===this.sim.load?"#f5b800":"#c9a16a",t.fillRect(...o(p.x-p.size[0]/2,p.z-p.size[2]/2,p.x+p.size[0]/2,p.z+p.size[2]/2));for(let p of this.world.workers){let[d,w]=a(p.x,p.z);t.fillStyle="#ff7a00",t.beginPath(),t.arc(d,w,5,0,7),t.fill()}let[l,c]=a(this.sim.x,-Ie),[u]=a(this.sim.x,Ie);t.strokeStyle="#f5b800",t.lineWidth=4,t.beginPath(),t.moveTo(l,c),t.lineTo(u,c),t.stroke();let h=this.crane.hookPos,[f,m]=a(h.x,h.z);t.fillStyle="#2a7bff",t.beginPath(),t.arc(f,m,6,0,7),t.fill();let g=this.ex&&this.ex.steps[this.stepIdx],x=g&&g.target?g.target.call(this.ex,this):null;if(x){let[p,d]=a(x.x,x.z);t.strokeStyle="#00e5ff",t.setLineDash([6,5]),t.lineWidth=2,t.beginPath(),t.moveTo(f,m),t.lineTo(p,d),t.stroke(),t.setLineDash([]),t.beginPath(),t.arc(p,d,9,0,7),t.stroke()}t.fillStyle="rgba(255,255,255,.75)",t.font="700 30px Barlow Condensed, sans-serif",t.textAlign="center",t.fillText("N",n/2,28),t.fillText("S",n/2,s-6),t.fillText("E",n-14,s/2+10),t.fillText("O",16,s/2+10),t.textAlign="start"}finish(e,t=!1){let n=this.ex,s=this.safety;this.mode="report",this.input.enabled=!1;let r=s.failed,a=r?0:s.score,o=!r&&(e||n.free||t&&n.free)&&a>=this.settings.pass,l=Math.floor(this.elapsed),c={};for(let h of s.faults)c[h.id]=(c[h.id]||0)+1;let u=Object.entries(c).map(([h,f])=>{let m=ri[h];return`<tr><td><b>${Re(m.label)}</b>${f>1?` <span class="tag">\xD7 ${f}</span>`:""}<div class="rep-why">${Re(m.why)}</div>${m.th?`<button class="sec-link" data-act="review-th" data-th="${Re(m.th)}">Revoir la fiche \xAB ${Re(nn.find(g=>g.t===m.th).w)} \xBB \u25B8</button>`:""}</td><td>${m.critical?'<b class="bad">\xC9chec</b>':`\u2212${m.pts*f}`}</td></tr>`}).join("");N("#report-body").innerHTML=`<h2>Bilan \xB7 ${Re(n.title)}</h2>
      <div class="rep-score ${o?"good":"bad"}">${a}<small> / 100</small></div>
      <p class="quiz-verdict ${o?"good":"bad"}">${r?`\u2716 Faute grave : ${Re(ri[r].label.toLowerCase())}.`:!e&&!n.free?"\u21BA Exercice interrompu.":o?"\u2714 Exercice r\xE9ussi.":`\u21BA Seuil de r\xE9ussite non atteint (${this.settings.pass}).`}</p>
      <p class="meta">Dur\xE9e : ${Math.floor(l/60)} min ${l%60} s \xB7 \xC9tapes : ${Math.min(this.stepIdx,n.steps.length)} / ${n.steps.length}${n.maxSwing!==void 0?` \xB7 Balancement maximal : ${Qs(n.maxSwing)}\xB0`:""}</p>
      ${u?`<table class="rules-table rules-2col">${u}</table>`:'<p class="good"><b>Aucune faute : man\u0153uvres s\xE9curitaires.</b></p>'}`,this.showScreen("#report"),this.sfx.setMotor(0)}onSimEvent(e,t){this.mode==="play"&&this.safety.onEvent(e,t),e==="horn"&&this.mode==="demo"&&this.sfx.horn(),e==="impact"&&(this.sfx.thud(Math.min(1,(t.speed||3)/6)),this.shake=.6),e==="collide"&&this.sfx.thud(.4),(e==="drop"||e==="twoblock")&&this.sfx.snap(),e==="hit_person"&&t.worker&&t.worker.fall(t.load&&t.load.x>t.worker.x?-1:1),e==="overload"&&this.mode==="play"&&this.sfx.buzz(),e==="fdc"&&this.sfx.tone(600,.15,"square",.12)}toast(e,t="info",n=""){let s=N("#toasts"),r=document.createElement("div");for(r.className=`toast ${t}`,r.innerHTML=Re(e)+(n?`<small>${Re(n)}</small>`:""),s.prepend(r);s.children.length>4;)s.removeChild(s.lastChild);setTimeout(()=>{r.classList.add("out"),setTimeout(()=>r.remove(),500)},t==="bad"?7e3:4500)}startDemo(e){this.mode==="explore"&&this.explorer.exit(null),this.demo=e,this.mode="demo",this.showScreen(null),N("#menu").classList.add("hidden"),N("#hud").classList.remove("hidden"),document.body.classList.add("demo"),this.demoRuns=[{kind:"bad",speed:1},{kind:"replay",speed:.4},{kind:"good",speed:1}],this.buildTimeline(),this.startRun(0);let t=vt.indexOf(e);N("#sc-num").textContent=String(t+1).padStart(2,"0"),N("#sc-of").textContent=`D\xE9monstration ${t+1} sur ${vt.length}`,N("#sc-title").textContent=e.title,N("#demo-predict .dp-sub").textContent=e.predict,N("#dp-focus").textContent=e.focus||"",N("#demo-predict").classList.remove("hidden"),this.demoPaused=!0,this.syncDemoPlay(),this.settings.narration&&this.narrator.say(e.predict,!0)}endPrediction(){N("#demo-predict").classList.contains("hidden")||(N("#demo-predict").classList.add("hidden"),this.setDemoPaused(!1))}phaseOf(e){return e.kind==="good"?this.demo.good:this.demo.bad}startRun(e){this.runIdx=e;let t=this.demoRuns[e],n=this.phaseOf(t);this.world.clear(),this.sim.reset({x:0,z:0,hookY:5}),this.safety.reset(),this.safety.enabled=!1,this.demoT=0,this.acc=0,this.fired=n.script.map(()=>!1),n.setup.call(n,this),this.camSnap=!0,this.capIdx=-1;let s=N("#demo-phase");s.className=t.kind==="good"?"good":t.kind==="replay"?"bad replay":"bad",s.innerHTML=`<span class="dp-title">D\xE9monstration ${vt.indexOf(this.demo)+1} \xB7 ${Re(this.demo.title)}</span>`+(t.kind==="replay"?"\u{1F501} Reprise au ralenti <small>pratique \xE0 risque</small>":t.kind==="bad"?"\u26A0 Pratique \xE0 risque":"\u2714 Bonne pratique"),N("#demo-slowmo").classList.toggle("hidden",t.kind!=="replay"),N("#demo-cap").classList.remove("hidden"),N("#dtl-kind").textContent={bad:"Pratique \xE0 risque",replay:"Ralenti",good:"Bonne pratique"}[t.kind],N("#dtl-kind").className=`dtl-kind ${t.kind}`,mt("#demo-tl .dtl-seg").forEach((r,a)=>r.classList.toggle("on",a===e))}demoTick(){let e=this.demoRuns[this.runIdx],t=this.phaseOf(e);this.demoT+=hi,t.script.forEach((n,s)=>{this.fired[s]||(n.t!==void 0&&this.demoT>=n.t||n.when&&n.when.call(t,this))&&(this.fired[s]=!0,n.do.call(t,this))}),this.sim.step(hi),t.tick&&t.tick.call(t,this),this.world.update(hi)}updateDemo(e){this.input.read();let t=this.demoRuns[this.runIdx],n=this.phaseOf(t);if(!this.demoPaused)for(this.acc+=e*t.speed;this.acc>=hi;)this.demoTick(),this.acc-=hi;let s=n.caps||[],r=-1;s.forEach((a,o)=>{this.demoT>=a[0]&&(r=o)}),r!==this.capIdx&&(this.capIdx=r,N("#demo-text").textContent=r>=0?s[r][1]:"",r>=0&&this.settings.narration&&!this.demoPaused&&this.narrator.say(s[r][1],t.kind!=="replay")),this.syncTimeline(),this.demoT>=n.dur&&(this.runIdx+1<this.demoRuns.length?this.startRun(this.runIdx+1):this.endDemo())}setDemoPaused(e){this.demoPaused=e,this.syncDemoPlay(),e?this.narrator.pause():this.narrator.paused&&this.narrator.resume()}syncDemoPlay(){let e=N("#demo-tl .dtl-play");e&&e.classList.toggle("paused",!!this.demoPaused)}demoDur(e){let t=this.demoRuns[e];return this.phaseOf(t).dur/t.speed}demoPos(){let e=0;for(let t=0;t<this.runIdx;t++)e+=this.demoDur(t);return e+this.demoT/this.demoRuns[this.runIdx].speed}seekGlobal(e){let t=0;for(e=Math.max(0,e);t<this.demoRuns.length-1&&e>this.demoDur(t);)e-=this.demoDur(t),t++;this.startRun(t);let n=Math.min(this.phaseOf(this.demoRuns[t]).dur-.05,e*this.demoRuns[t].speed);for(;this.demoT<n;)this.demoTick();this.camSnap=!0,this.narrator.stop()}buildTimeline(){let e=N("#demo-tl"),t=vt.indexOf(this.demo),n=vt.length,s=l=>`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${l}" fill="currentColor"/></svg>`,r={bad:"Pratique \xE0 risque",replay:"Ralenti",good:"Bonne pratique"};e.innerHTML=`<div class="dtl-trans" role="group" aria-label="Lecture">
        <button class="dtl-btn" data-tl="prev" title="D\xE9but de la d\xE9monstration">${s("M6 5h2v14H6zM20 5v14L9 12z")}</button>
        <button class="dtl-btn" data-tl="back" title="Reculer de 5 s">${s("M11 6v12L3 12zM21 6v12l-8-6z")}</button>
        <button class="dtl-btn dtl-play" data-tl="play" title="Lecture ou pause (\xC9chap)"><svg class="i-pause" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 5h4v14H7zM13 5h4v14h-4z" fill="currentColor"/></svg><svg class="i-play" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 5v14l12-7z" fill="currentColor"/></svg></button>
        <button class="dtl-btn" data-tl="fwd" title="Avancer de 5 s">${s("M13 6v12l8-6zM3 6v12l8-6z")}</button>
        <button class="dtl-btn" data-tl="next" title="${t+1<n?"D\xE9monstration suivante":"Terminer"}">${s("M16 5h2v14h-2zM4 5v14l11-7z")}</button>
      </div>
      <div class="dtl-track"><div class="dtl-segs">${this.demoRuns.map((l,c)=>`<button class="dtl-seg ${l.kind}" data-run="${c}" style="flex:${this.demoDur(c).toFixed(2)}" title="${r[l.kind]}"><i></i><span>${r[l.kind]}</span></button>`).join("")}</div>
        <input type="range" id="dtl-range" min="0" max="100" step="0.05" value="0" aria-label="Position dans la d\xE9monstration"></div>
      <span id="dtl-time" class="dtl-time">0:00</span><span class="dtl-dn">D\xE9mo ${t+1} / ${n}</span>`;let a=(l,c)=>e.querySelector(l).addEventListener("click",()=>{this.endPrediction(),c()});a('[data-tl="prev"]',()=>{this.seekGlobal(0),this.setDemoPaused(!1)}),a('[data-tl="back"]',()=>this.seekGlobal(this.demoPos()-5)),a('[data-tl="fwd"]',()=>this.seekGlobal(this.demoPos()+5)),a('[data-tl="play"]',()=>this.setDemoPaused(!this.demoPaused)),a('[data-tl="next"]',()=>{t+1<n?this.startDemo(vt[t+1]):this.endDemo()}),e.querySelectorAll("[data-run]").forEach(l=>l.addEventListener("click",()=>{this.endPrediction(),this.startRun(+l.dataset.run),this.setDemoPaused(!1)}));let o=N("#dtl-range");o.addEventListener("input",()=>{let l=this.demoRuns.reduce((c,u,h)=>c+this.demoDur(h),0);this.endPrediction(),this.seekGlobal(o.value/100*l)})}syncTimeline(){let e=this.demoRuns.reduce((r,a,o)=>r+this.demoDur(o),0),t=this.demoPos(),n=N("#dtl-range");n&&document.activeElement!==n&&(n.value=t/e*100);let s=Math.floor(t);N("#dtl-time").textContent=`${Math.floor(s/60)}:${String(s%60).padStart(2,"0")}`}endDemo(){let e=this.demo,t=vt.indexOf(e),n=vt[t+1];this.demosSeen[e.id]=!0,Tt.set("demosSeen",this.demosSeen);let s=N(`[data-demo="${t}"]`);s&&s.classList.add("seen"),this.mode="demo-end",N("#demo-cap").classList.add("hidden"),N("#demo-phase").classList.add("hidden"),N("#demo-slowmo").classList.add("hidden"),N("#demo-end-body").innerHTML=`<p class="de-num">D\xE9monstration ${t+1} sur ${vt.length}</p><h2>${e.icon} ${Re(e.title)}</h2>${n?`<p class="de-next">Prochaine : ${t+2}. ${Re(n.title)}</p>`:'<p class="de-next">Cette d\xE9monstration est la derni\xE8re.</p>'}<h4>\xC0 retenir</h4><ul>${e.lesson.map(r=>`<li>${Re(r)}</li>`).join("")}</ul>`,N("#demo-next-btn").textContent=n?"D\xE9monstration suivante \u25B6":"Quiz de pr\xE9vention \u25B6",N("#demo-next-btn").dataset.act=n?"demo-next":"quiz-demos",N("#demo-next-btn").dataset.from="demo",this.showScreen("#demo-end"),this.settings.narration&&this.narrator.say("\xC0 retenir. "+e.lesson.join(" "),!0),this.syncSteps()}quitDemo(e=!1){this.narrator.stop(),["#demo-cap","#demo-phase","#demo-slowmo","#demo-predict"].forEach(t=>N(t).classList.add("hidden")),document.body.classList.remove("demo"),this.world.clear(),this.sim.reset(),this.mode="menu",N("#hud").classList.add("hidden"),e||(this.showScreen("#menu"),this.selectTab("demo"))}};addEventListener("DOMContentLoaded",()=>{try{window.app=new Zl,Xh()}catch(i){console.error(i),document.getElementById("loading").textContent="Erreur : impossible de d\xE9marrer la formation. La formation exige WebGL. "+i.message}});})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
