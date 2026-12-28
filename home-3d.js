/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var Ei={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Ti={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Lh=0,oc=1,Uh=2;var ac=1,ha=2,kn=3,Tn=0,Pe=1,pe=2,si=0,Bi=1,un=2,lc=3,cc=4,Nh=5,_i=100,Fh=101,Oh=102,Bh=103,zh=104,kh=200,Hh=201,Vh=202,Gh=203,No=204,Fo=205,Wh=206,Xh=207,qh=208,Yh=209,Zh=210,$h=211,Jh=212,jh=213,Qh=214,ua=0,fa=1,da=2,zi=3,pa=4,ma=5,ga=6,_a=7,xa=0,Kh=1,tu=2,ri=0,eu=1,nu=2,iu=3,ya=4,su=5,ru=6,ou=7;var hc=300,Zi=301,$i=302,va=303,Ma=304,Xr=306,Fn=1e3,Ln=1001,Oo=1002,tn=1003,au=1004;var qr=1005;var wn=1006,ba=1007;var wi=1008;var Cn=1009,uc=1010,fc=1011,Bs=1012,Sa=1013,Ai=1014,Pn=1015,zs=1016,Ea=1017,Ta=1018,ks=1020,dc=35902,pc=35899,mc=1021,gc=1022,_n=1023,Ts=1026,Hs=1027,wa=1028,Aa=1029,_c=1030,Ra=1031;var Ca=1033,Yr=33776,Zr=33777,$r=33778,Jr=33779,Pa=35840,Ia=35841,Da=35842,La=35843,Ua=36196,Na=37492,Fa=37496,Oa=37808,Ba=37809,za=37810,ka=37811,Ha=37812,Va=37813,Ga=37814,Wa=37815,Xa=37816,qa=37817,Ya=37818,Za=37819,$a=37820,Ja=37821,ja=36492,Qa=36494,Ka=36495,tl=36283,el=36284,nl=36285,il=36286;var pr=2300,Bo=2301,Uo=2302,Yl=2400,Zl=2401,$l=2402;var lu=3200,cu=3201;var sl=0,hu=1,oi="",Se="srgb",ki="srgb-linear",mr="linear",ce="srgb";var Oi=7680;var Jl=519,uu=512,fu=513,du=514,xc=515,pu=516,mu=517,gu=518,_u=519,zo=35044;var yc="300 es",En=2e3,gr=2001;var On=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Ve=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],th=1234567,hr=Math.PI/180,Hi=180/Math.PI;function Nn(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ve[i&255]+Ve[i>>8&255]+Ve[i>>16&255]+Ve[i>>24&255]+"-"+Ve[t&255]+Ve[t>>8&255]+"-"+Ve[t>>16&15|64]+Ve[t>>24&255]+"-"+Ve[e&63|128]+Ve[e>>8&255]+"-"+Ve[e>>16&255]+Ve[e>>24&255]+Ve[n&255]+Ve[n>>8&255]+Ve[n>>16&255]+Ve[n>>24&255]).toLowerCase()}function Yt(i,t,e){return Math.max(t,Math.min(e,i))}function vc(i,t){return(i%t+t)%t}function Gf(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Wf(i,t,e){return i!==t?(e-i)/(t-i):0}function ur(i,t,e){return(1-e)*i+e*t}function Xf(i,t,e,n){return ur(i,t,1-Math.exp(-e*n))}function qf(i,t=1){return t-Math.abs(vc(i,t*2)-t)}function Yf(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Zf(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function $f(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Jf(i,t){return i+Math.random()*(t-i)}function jf(i){return i*(.5-Math.random())}function Qf(i){i!==void 0&&(th=i);let t=th+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Kf(i){return i*hr}function td(i){return i*Hi}function ed(i){return(i&i-1)===0&&i!==0}function nd(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function id(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function sd(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+n)/2),h=o((t+n)/2),f=r((t-n)/2),d=o((t-n)/2),u=r((n-t)/2),m=o((n-t)/2);switch(s){case"XYX":i.set(a*h,l*f,l*d,a*c);break;case"YZY":i.set(l*d,a*h,l*f,a*c);break;case"ZXZ":i.set(l*f,l*d,a*h,a*c);break;case"XZX":i.set(a*h,l*m,l*u,a*c);break;case"YXY":i.set(l*u,a*h,l*m,a*c);break;case"ZYZ":i.set(l*m,l*u,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Sn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function ae(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Mc={DEG2RAD:hr,RAD2DEG:Hi,generateUUID:Nn,clamp:Yt,euclideanModulo:vc,mapLinear:Gf,inverseLerp:Wf,lerp:ur,damp:Xf,pingpong:qf,smoothstep:Yf,smootherstep:Zf,randInt:$f,randFloat:Jf,randFloatSpread:jf,seededRandom:Qf,degToRad:Kf,radToDeg:td,isPowerOfTwo:ed,ceilPowerOfTwo:nd,floorPowerOfTwo:id,setQuaternionFromProperEuler:sd,normalize:ae,denormalize:Sn},$=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Yt(this.x,t.x,e.x),this.y=Yt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Yt(this.x,t,e),this.y=Yt(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Yt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Yt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},We=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],f=n[s+3],d=r[o+0],u=r[o+1],m=r[o+2],_=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f;return}if(a===1){t[e+0]=d,t[e+1]=u,t[e+2]=m,t[e+3]=_;return}if(f!==_||l!==d||c!==u||h!==m){let g=1-a,p=l*d+c*u+h*m+f*_,x=p>=0?1:-1,S=1-p*p;if(S>Number.EPSILON){let v=Math.sqrt(S),E=Math.atan2(v,p*x);g=Math.sin(g*E)/v,a=Math.sin(a*E)/v}let y=a*x;if(l=l*g+d*y,c=c*g+u*y,h=h*g+m*y,f=f*g+_*y,g===1-a){let v=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=v,c*=v,h*=v,f*=v}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],f=r[o],d=r[o+1],u=r[o+2],m=r[o+3];return t[e]=a*m+h*f+l*u-c*d,t[e+1]=l*m+h*d+c*f-a*u,t[e+2]=c*m+h*u+a*d-l*f,t[e+3]=h*m-a*f-l*d-c*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),f=a(r/2),d=l(n/2),u=l(s/2),m=l(r/2);switch(o){case"XYZ":this._x=d*h*f+c*u*m,this._y=c*u*f-d*h*m,this._z=c*h*m+d*u*f,this._w=c*h*f-d*u*m;break;case"YXZ":this._x=d*h*f+c*u*m,this._y=c*u*f-d*h*m,this._z=c*h*m-d*u*f,this._w=c*h*f+d*u*m;break;case"ZXY":this._x=d*h*f-c*u*m,this._y=c*u*f+d*h*m,this._z=c*h*m+d*u*f,this._w=c*h*f-d*u*m;break;case"ZYX":this._x=d*h*f-c*u*m,this._y=c*u*f+d*h*m,this._z=c*h*m-d*u*f,this._w=c*h*f+d*u*m;break;case"YZX":this._x=d*h*f+c*u*m,this._y=c*u*f+d*h*m,this._z=c*h*m-d*u*f,this._w=c*h*f-d*u*m;break;case"XZY":this._x=d*h*f-c*u*m,this._y=c*u*f-d*h*m,this._z=c*h*m+d*u*f,this._w=c*h*f+d*u*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],f=e[10],d=n+a+f;if(d>0){let u=.5/Math.sqrt(d+1);this._w=.25/u,this._x=(h-l)*u,this._y=(r-c)*u,this._z=(o-s)*u}else if(n>a&&n>f){let u=2*Math.sqrt(1+n-a-f);this._w=(h-l)/u,this._x=.25*u,this._y=(s+o)/u,this._z=(r+c)/u}else if(a>f){let u=2*Math.sqrt(1+a-n-f);this._w=(r-c)/u,this._x=(s+o)/u,this._y=.25*u,this._z=(l+h)/u}else{let u=2*Math.sqrt(1+f-n-a);this._w=(o-s)/u,this._x=(r+c)/u,this._y=(l+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Yt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let u=1-e;return this._w=u*o+e*this._w,this._x=u*n+e*this._x,this._y=u*s+e*this._y,this._z=u*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),f=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=o*f+this._w*d,this._x=n*f+this._x*d,this._y=s*f+this._y*d,this._z=r*f+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(eh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(eh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),f=2*(r*n-o*e);return this.x=e+l*c+o*f-a*h,this.y=n+l*h+a*c-r*f,this.z=s+l*f+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Yt(this.x,t.x,e.x),this.y=Yt(this.y,t.y,e.y),this.z=Yt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Yt(this.x,t,e),this.y=Yt(this.y,t,e),this.z=Yt(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Yt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return vl.copy(this).projectOnVector(t),this.sub(vl)}reflect(t){return this.sub(vl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Yt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},vl=new U,eh=new We,Xt=class i{constructor(t,e,n,s,r,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],f=n[7],d=n[2],u=n[5],m=n[8],_=s[0],g=s[3],p=s[6],x=s[1],S=s[4],y=s[7],v=s[2],E=s[5],w=s[8];return r[0]=o*_+a*x+l*v,r[3]=o*g+a*S+l*E,r[6]=o*p+a*y+l*w,r[1]=c*_+h*x+f*v,r[4]=c*g+h*S+f*E,r[7]=c*p+h*y+f*w,r[2]=d*_+u*x+m*v,r[5]=d*g+u*S+m*E,r[8]=d*p+u*y+m*w,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=h*o-a*c,d=a*l-h*r,u=c*r-o*l,m=e*f+n*d+s*u;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/m;return t[0]=f*_,t[1]=(s*c-h*n)*_,t[2]=(a*n-s*o)*_,t[3]=d*_,t[4]=(h*e-s*l)*_,t[5]=(s*r-a*e)*_,t[6]=u*_,t[7]=(n*l-c*e)*_,t[8]=(o*e-n*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Ml.makeScale(t,e)),this}rotate(t){return this.premultiply(Ml.makeRotation(-t)),this}translate(t,e){return this.premultiply(Ml.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Ml=new Xt;function bc(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function _r(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function xu(){let i=_r("canvas");return i.style.display="block",i}var nh={};function ws(i){i in nh||(nh[i]=!0,console.warn(i))}function yu(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var ih=new Xt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),sh=new Xt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function rd(){let i={enabled:!0,workingColorSpace:ki,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ce&&(s.r=Qn(s.r),s.g=Qn(s.g),s.b=Qn(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ce&&(s.r=Es(s.r),s.g=Es(s.g),s.b=Es(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===oi?mr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return ws("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return ws("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ki]:{primaries:t,whitePoint:n,transfer:mr,toXYZ:ih,fromXYZ:sh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Se},outputColorSpaceConfig:{drawingBufferColorSpace:Se}},[Se]:{primaries:t,whitePoint:n,transfer:ce,toXYZ:ih,fromXYZ:sh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Se}}}),i}var te=rd();function Qn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Es(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var as,ko=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{as===void 0&&(as=_r("canvas")),as.width=t.width,as.height=t.height;let s=as.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=as}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=_r("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Qn(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Qn(e[n]/255)*255):e[n]=Qn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},od=0,As=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:od++}),this.uuid=Nn(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(bl(s[o].image)):r.push(bl(s[o]))}else r=bl(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function bl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ko.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var ad=0,Sl=new U,je=class i extends On{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Ln,s=Ln,r=wn,o=wi,a=_n,l=Cn,c=i.DEFAULT_ANISOTROPY,h=oi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ad++}),this.uuid=Nn(),this.name="",this.source=new As(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new $(0,0),this.repeat=new $(1,1),this.center=new $(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Xt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Sl).x}get height(){return this.source.getSize(Sl).y}get depth(){return this.source.getSize(Sl).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==hc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Fn:t.x=t.x-Math.floor(t.x);break;case Ln:t.x=t.x<0?0:1;break;case Oo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Fn:t.y=t.y-Math.floor(t.y);break;case Ln:t.y=t.y<0?0:1;break;case Oo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};je.DEFAULT_IMAGE=null;je.DEFAULT_MAPPING=hc;je.DEFAULT_ANISOTROPY=1;var le=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],f=l[8],d=l[1],u=l[5],m=l[9],_=l[2],g=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(f-_)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(f+_)<.1&&Math.abs(m+g)<.1&&Math.abs(c+u+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let S=(c+1)/2,y=(u+1)/2,v=(p+1)/2,E=(h+d)/4,w=(f+_)/4,C=(m+g)/4;return S>y&&S>v?S<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(S),s=E/n,r=w/n):y>v?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=E/s,r=C/s):v<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(v),n=w/r,s=C/r),this.set(n,s,r,e),this}let x=Math.sqrt((g-m)*(g-m)+(f-_)*(f-_)+(d-h)*(d-h));return Math.abs(x)<.001&&(x=1),this.x=(g-m)/x,this.y=(f-_)/x,this.z=(d-h)/x,this.w=Math.acos((c+u+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Yt(this.x,t.x,e.x),this.y=Yt(this.y,t.y,e.y),this.z=Yt(this.z,t.z,e.z),this.w=Yt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Yt(this.x,t,e),this.y=Yt(this.y,t,e),this.z=Yt(this.z,t,e),this.w=Yt(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Yt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ho=class extends On{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:wn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new le(0,0,t,e),this.scissorTest=!1,this.viewport=new le(0,0,t,e);let s={width:t,height:e,depth:n.depth},r=new je(s);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){let e={minFilter:wn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new As(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Bn=class extends Ho{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},xr=class extends je{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=tn,this.minFilter=tn,this.wrapR=Ln,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Vo=class extends je{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=tn,this.minFilter=tn,this.wrapR=Ln,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var mn=class{constructor(t=new U(1/0,1/0,1/0),e=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(vn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(vn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=vn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,vn):vn.fromBufferAttribute(r,o),vn.applyMatrix4(t.matrixWorld),this.expandByPoint(vn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),oo.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),oo.copy(n.boundingBox)),oo.applyMatrix4(t.matrixWorld),this.union(oo)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,vn),vn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ks),ao.subVectors(this.max,Ks),ls.subVectors(t.a,Ks),cs.subVectors(t.b,Ks),hs.subVectors(t.c,Ks),ui.subVectors(cs,ls),fi.subVectors(hs,cs),Li.subVectors(ls,hs);let e=[0,-ui.z,ui.y,0,-fi.z,fi.y,0,-Li.z,Li.y,ui.z,0,-ui.x,fi.z,0,-fi.x,Li.z,0,-Li.x,-ui.y,ui.x,0,-fi.y,fi.x,0,-Li.y,Li.x,0];return!El(e,ls,cs,hs,ao)||(e=[1,0,0,0,1,0,0,0,1],!El(e,ls,cs,hs,ao))?!1:(lo.crossVectors(ui,fi),e=[lo.x,lo.y,lo.z],El(e,ls,cs,hs,ao))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,vn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(vn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(qn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),qn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),qn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),qn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),qn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),qn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),qn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),qn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(qn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},qn=[new U,new U,new U,new U,new U,new U,new U,new U],vn=new U,oo=new mn,ls=new U,cs=new U,hs=new U,ui=new U,fi=new U,Li=new U,Ks=new U,ao=new U,lo=new U,Ui=new U;function El(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Ui.fromArray(i,r);let a=s.x*Math.abs(Ui.x)+s.y*Math.abs(Ui.y)+s.z*Math.abs(Ui.z),l=t.dot(Ui),c=e.dot(Ui),h=n.dot(Ui);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var ld=new mn,tr=new U,Tl=new U,Kn=class{constructor(t=new U,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):ld.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;tr.subVectors(t,this.center);let e=tr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(tr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Tl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(tr.copy(t.center).add(Tl)),this.expandByPoint(tr.copy(t.center).sub(Tl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Yn=new U,wl=new U,co=new U,di=new U,Al=new U,ho=new U,Rl=new U,xi=class{constructor(t=new U,e=new U(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Yn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Yn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Yn.copy(this.origin).addScaledVector(this.direction,e),Yn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){wl.copy(t).add(e).multiplyScalar(.5),co.copy(e).sub(t).normalize(),di.copy(this.origin).sub(wl);let r=t.distanceTo(e)*.5,o=-this.direction.dot(co),a=di.dot(this.direction),l=-di.dot(co),c=di.lengthSq(),h=Math.abs(1-o*o),f,d,u,m;if(h>0)if(f=o*l-a,d=o*a-l,m=r*h,f>=0)if(d>=-m)if(d<=m){let _=1/h;f*=_,d*=_,u=f*(f+o*d+2*a)+d*(o*f+d+2*l)+c}else d=r,f=Math.max(0,-(o*d+a)),u=-f*f+d*(d+2*l)+c;else d=-r,f=Math.max(0,-(o*d+a)),u=-f*f+d*(d+2*l)+c;else d<=-m?(f=Math.max(0,-(-o*r+a)),d=f>0?-r:Math.min(Math.max(-r,-l),r),u=-f*f+d*(d+2*l)+c):d<=m?(f=0,d=Math.min(Math.max(-r,-l),r),u=d*(d+2*l)+c):(f=Math.max(0,-(o*r+a)),d=f>0?r:Math.min(Math.max(-r,-l),r),u=-f*f+d*(d+2*l)+c);else d=o>0?-r:r,f=Math.max(0,-(o*d+a)),u=-f*f+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(wl).addScaledVector(co,d),u}intersectSphere(t,e){Yn.subVectors(t.center,this.origin);let n=Yn.dot(this.direction),s=Yn.dot(Yn)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-d.z)*f,l=(t.max.z-d.z)*f):(a=(t.max.z-d.z)*f,l=(t.min.z-d.z)*f),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Yn)!==null}intersectTriangle(t,e,n,s,r){Al.subVectors(e,t),ho.subVectors(n,t),Rl.crossVectors(Al,ho);let o=this.direction.dot(Rl),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;di.subVectors(this.origin,t);let l=a*this.direction.dot(ho.crossVectors(di,ho));if(l<0)return null;let c=a*this.direction.dot(Al.cross(di));if(c<0||l+c>o)return null;let h=-a*di.dot(Rl);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},$t=class i{constructor(t,e,n,s,r,o,a,l,c,h,f,d,u,m,_,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,f,d,u,m,_,g)}set(t,e,n,s,r,o,a,l,c,h,f,d,u,m,_,g){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=f,p[14]=d,p[3]=u,p[7]=m,p[11]=_,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/us.setFromMatrixColumn(t,0).length(),r=1/us.setFromMatrixColumn(t,1).length(),o=1/us.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let d=o*h,u=o*f,m=a*h,_=a*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=u+m*c,e[5]=d-_*c,e[9]=-a*l,e[2]=_-d*c,e[6]=m+u*c,e[10]=o*l}else if(t.order==="YXZ"){let d=l*h,u=l*f,m=c*h,_=c*f;e[0]=d+_*a,e[4]=m*a-u,e[8]=o*c,e[1]=o*f,e[5]=o*h,e[9]=-a,e[2]=u*a-m,e[6]=_+d*a,e[10]=o*l}else if(t.order==="ZXY"){let d=l*h,u=l*f,m=c*h,_=c*f;e[0]=d-_*a,e[4]=-o*f,e[8]=m+u*a,e[1]=u+m*a,e[5]=o*h,e[9]=_-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let d=o*h,u=o*f,m=a*h,_=a*f;e[0]=l*h,e[4]=m*c-u,e[8]=d*c+_,e[1]=l*f,e[5]=_*c+d,e[9]=u*c-m,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let d=o*l,u=o*c,m=a*l,_=a*c;e[0]=l*h,e[4]=_-d*f,e[8]=m*f+u,e[1]=f,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=u*f+m,e[10]=d-_*f}else if(t.order==="XZY"){let d=o*l,u=o*c,m=a*l,_=a*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=d*f+_,e[5]=o*h,e[9]=u*f-m,e[2]=m*f-u,e[6]=a*h,e[10]=_*f+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(cd,t,hd)}lookAt(t,e,n){let s=this.elements;return on.subVectors(t,e),on.lengthSq()===0&&(on.z=1),on.normalize(),pi.crossVectors(n,on),pi.lengthSq()===0&&(Math.abs(n.z)===1?on.x+=1e-4:on.z+=1e-4,on.normalize(),pi.crossVectors(n,on)),pi.normalize(),uo.crossVectors(on,pi),s[0]=pi.x,s[4]=uo.x,s[8]=on.x,s[1]=pi.y,s[5]=uo.y,s[9]=on.y,s[2]=pi.z,s[6]=uo.z,s[10]=on.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],f=n[5],d=n[9],u=n[13],m=n[2],_=n[6],g=n[10],p=n[14],x=n[3],S=n[7],y=n[11],v=n[15],E=s[0],w=s[4],C=s[8],b=s[12],M=s[1],T=s[5],A=s[9],P=s[13],D=s[2],F=s[6],O=s[10],W=s[14],V=s[3],st=s[7],nt=s[11],mt=s[15];return r[0]=o*E+a*M+l*D+c*V,r[4]=o*w+a*T+l*F+c*st,r[8]=o*C+a*A+l*O+c*nt,r[12]=o*b+a*P+l*W+c*mt,r[1]=h*E+f*M+d*D+u*V,r[5]=h*w+f*T+d*F+u*st,r[9]=h*C+f*A+d*O+u*nt,r[13]=h*b+f*P+d*W+u*mt,r[2]=m*E+_*M+g*D+p*V,r[6]=m*w+_*T+g*F+p*st,r[10]=m*C+_*A+g*O+p*nt,r[14]=m*b+_*P+g*W+p*mt,r[3]=x*E+S*M+y*D+v*V,r[7]=x*w+S*T+y*F+v*st,r[11]=x*C+S*A+y*O+v*nt,r[15]=x*b+S*P+y*W+v*mt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],f=t[6],d=t[10],u=t[14],m=t[3],_=t[7],g=t[11],p=t[15];return m*(+r*l*f-s*c*f-r*a*d+n*c*d+s*a*u-n*l*u)+_*(+e*l*u-e*c*d+r*o*d-s*o*u+s*c*h-r*l*h)+g*(+e*c*f-e*a*u-r*o*f+n*o*u+r*a*h-n*c*h)+p*(-s*a*h-e*l*f+e*a*d+s*o*f-n*o*d+n*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=t[9],d=t[10],u=t[11],m=t[12],_=t[13],g=t[14],p=t[15],x=f*g*c-_*d*c+_*l*u-a*g*u-f*l*p+a*d*p,S=m*d*c-h*g*c-m*l*u+o*g*u+h*l*p-o*d*p,y=h*_*c-m*f*c+m*a*u-o*_*u-h*a*p+o*f*p,v=m*f*l-h*_*l-m*a*d+o*_*d+h*a*g-o*f*g,E=e*x+n*S+s*y+r*v;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let w=1/E;return t[0]=x*w,t[1]=(_*d*r-f*g*r-_*s*u+n*g*u+f*s*p-n*d*p)*w,t[2]=(a*g*r-_*l*r+_*s*c-n*g*c-a*s*p+n*l*p)*w,t[3]=(f*l*r-a*d*r-f*s*c+n*d*c+a*s*u-n*l*u)*w,t[4]=S*w,t[5]=(h*g*r-m*d*r+m*s*u-e*g*u-h*s*p+e*d*p)*w,t[6]=(m*l*r-o*g*r-m*s*c+e*g*c+o*s*p-e*l*p)*w,t[7]=(o*d*r-h*l*r+h*s*c-e*d*c-o*s*u+e*l*u)*w,t[8]=y*w,t[9]=(m*f*r-h*_*r-m*n*u+e*_*u+h*n*p-e*f*p)*w,t[10]=(o*_*r-m*a*r+m*n*c-e*_*c-o*n*p+e*a*p)*w,t[11]=(h*a*r-o*f*r-h*n*c+e*f*c+o*n*u-e*a*u)*w,t[12]=v*w,t[13]=(h*_*s-m*f*s+m*n*d-e*_*d-h*n*g+e*f*g)*w,t[14]=(m*a*s-o*_*s-m*n*l+e*_*l+o*n*g-e*a*g)*w,t[15]=(o*f*s-h*a*s+h*n*l-e*f*l-o*n*d+e*a*d)*w,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,f=a+a,d=r*c,u=r*h,m=r*f,_=o*h,g=o*f,p=a*f,x=l*c,S=l*h,y=l*f,v=n.x,E=n.y,w=n.z;return s[0]=(1-(_+p))*v,s[1]=(u+y)*v,s[2]=(m-S)*v,s[3]=0,s[4]=(u-y)*E,s[5]=(1-(d+p))*E,s[6]=(g+x)*E,s[7]=0,s[8]=(m+S)*w,s[9]=(g-x)*w,s[10]=(1-(d+_))*w,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=us.set(s[0],s[1],s[2]).length(),o=us.set(s[4],s[5],s[6]).length(),a=us.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Mn.copy(this);let c=1/r,h=1/o,f=1/a;return Mn.elements[0]*=c,Mn.elements[1]*=c,Mn.elements[2]*=c,Mn.elements[4]*=h,Mn.elements[5]*=h,Mn.elements[6]*=h,Mn.elements[8]*=f,Mn.elements[9]*=f,Mn.elements[10]*=f,e.setFromRotationMatrix(Mn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=En,l=!1){let c=this.elements,h=2*r/(e-t),f=2*r/(n-s),d=(e+t)/(e-t),u=(n+s)/(n-s),m,_;if(l)m=r/(o-r),_=o*r/(o-r);else if(a===En)m=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===gr)m=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=f,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=En,l=!1){let c=this.elements,h=2/(e-t),f=2/(n-s),d=-(e+t)/(e-t),u=-(n+s)/(n-s),m,_;if(l)m=1/(o-r),_=o/(o-r);else if(a===En)m=-2/(o-r),_=-(o+r)/(o-r);else if(a===gr)m=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=f,c[9]=0,c[13]=u,c[2]=0,c[6]=0,c[10]=m,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},us=new U,Mn=new $t,cd=new U(0,0,0),hd=new U(1,1,1),pi=new U,uo=new U,on=new U,rh=new $t,oh=new We,Xe=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],f=s[2],d=s[6],u=s[10];switch(e){case"XYZ":this._y=Math.asin(Yt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Yt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,u),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Yt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,u),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Yt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,u),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Yt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,u));break;case"XZY":this._z=Math.asin(-Yt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,u),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return rh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(rh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return oh.setFromEuler(this),this.setFromQuaternion(oh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Xe.DEFAULT_ORDER="XYZ";var Rs=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},ud=0,ah=new U,fs=new We,Zn=new $t,fo=new U,er=new U,fd=new U,dd=new We,lh=new U(1,0,0),ch=new U(0,1,0),hh=new U(0,0,1),uh={type:"added"},pd={type:"removed"},ds={type:"childadded",child:null},Cl={type:"childremoved",child:null},xe=class i extends On{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ud++}),this.uuid=Nn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new U,e=new Xe,n=new We,s=new U(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new $t},normalMatrix:{value:new Xt}}),this.matrix=new $t,this.matrixWorld=new $t,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Rs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return fs.setFromAxisAngle(t,e),this.quaternion.multiply(fs),this}rotateOnWorldAxis(t,e){return fs.setFromAxisAngle(t,e),this.quaternion.premultiply(fs),this}rotateX(t){return this.rotateOnAxis(lh,t)}rotateY(t){return this.rotateOnAxis(ch,t)}rotateZ(t){return this.rotateOnAxis(hh,t)}translateOnAxis(t,e){return ah.copy(t).applyQuaternion(this.quaternion),this.position.add(ah.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(lh,t)}translateY(t){return this.translateOnAxis(ch,t)}translateZ(t){return this.translateOnAxis(hh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Zn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?fo.copy(t):fo.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),er.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Zn.lookAt(er,fo,this.up):Zn.lookAt(fo,er,this.up),this.quaternion.setFromRotationMatrix(Zn),s&&(Zn.extractRotation(s.matrixWorld),fs.setFromRotationMatrix(Zn),this.quaternion.premultiply(fs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(uh),ds.child=t,this.dispatchEvent(ds),ds.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(pd),Cl.child=t,this.dispatchEvent(Cl),Cl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Zn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Zn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Zn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(uh),ds.child=t,this.dispatchEvent(ds),ds.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(er,t,fd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(er,dd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),f=o(t.shapes),d=o(t.skeletons),u=o(t.animations),m=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),d.length>0&&(n.skeletons=d),u.length>0&&(n.animations=u),m.length>0&&(n.nodes=m)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};xe.DEFAULT_UP=new U(0,1,0);xe.DEFAULT_MATRIX_AUTO_UPDATE=!0;xe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var bn=new U,$n=new U,Pl=new U,Jn=new U,ps=new U,ms=new U,fh=new U,Il=new U,Dl=new U,Ll=new U,Ul=new le,Nl=new le,Fl=new le,jn=class i{constructor(t=new U,e=new U,n=new U){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),bn.subVectors(t,e),s.cross(bn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){bn.subVectors(s,e),$n.subVectors(n,e),Pl.subVectors(t,e);let o=bn.dot(bn),a=bn.dot($n),l=bn.dot(Pl),c=$n.dot($n),h=$n.dot(Pl),f=o*c-a*a;if(f===0)return r.set(0,0,0),null;let d=1/f,u=(c*l-a*h)*d,m=(o*h-a*l)*d;return r.set(1-u-m,m,u)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Jn)===null?!1:Jn.x>=0&&Jn.y>=0&&Jn.x+Jn.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,Jn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Jn.x),l.addScaledVector(o,Jn.y),l.addScaledVector(a,Jn.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return Ul.setScalar(0),Nl.setScalar(0),Fl.setScalar(0),Ul.fromBufferAttribute(t,e),Nl.fromBufferAttribute(t,n),Fl.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Ul,r.x),o.addScaledVector(Nl,r.y),o.addScaledVector(Fl,r.z),o}static isFrontFacing(t,e,n,s){return bn.subVectors(n,e),$n.subVectors(t,e),bn.cross($n).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return bn.subVectors(this.c,this.b),$n.subVectors(this.a,this.b),bn.cross($n).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;ps.subVectors(s,n),ms.subVectors(r,n),Il.subVectors(t,n);let l=ps.dot(Il),c=ms.dot(Il);if(l<=0&&c<=0)return e.copy(n);Dl.subVectors(t,s);let h=ps.dot(Dl),f=ms.dot(Dl);if(h>=0&&f<=h)return e.copy(s);let d=l*f-h*c;if(d<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(n).addScaledVector(ps,o);Ll.subVectors(t,r);let u=ps.dot(Ll),m=ms.dot(Ll);if(m>=0&&u<=m)return e.copy(r);let _=u*c-l*m;if(_<=0&&c>=0&&m<=0)return a=c/(c-m),e.copy(n).addScaledVector(ms,a);let g=h*m-u*f;if(g<=0&&f-h>=0&&u-m>=0)return fh.subVectors(r,s),a=(f-h)/(f-h+(u-m)),e.copy(s).addScaledVector(fh,a);let p=1/(g+_+d);return o=_*p,a=d*p,e.copy(n).addScaledVector(ps,o).addScaledVector(ms,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},vu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},mi={h:0,s:0,l:0},po={h:0,s:0,l:0};function Ol(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var rt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Se){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,te.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=te.workingColorSpace){return this.r=t,this.g=e,this.b=n,te.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=te.workingColorSpace){if(t=vc(t,1),e=Yt(e,0,1),n=Yt(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Ol(o,r,t+1/3),this.g=Ol(o,r,t),this.b=Ol(o,r,t-1/3)}return te.colorSpaceToWorking(this,s),this}setStyle(t,e=Se){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Se){let n=vu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Qn(t.r),this.g=Qn(t.g),this.b=Qn(t.b),this}copyLinearToSRGB(t){return this.r=Es(t.r),this.g=Es(t.g),this.b=Es(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Se){return te.workingToColorSpace(Ge.copy(this),t),Math.round(Yt(Ge.r*255,0,255))*65536+Math.round(Yt(Ge.g*255,0,255))*256+Math.round(Yt(Ge.b*255,0,255))}getHexString(t=Se){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=te.workingColorSpace){te.workingToColorSpace(Ge.copy(this),e);let n=Ge.r,s=Ge.g,r=Ge.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=h<=.5?f/(o+a):f/(2-o-a),o){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=te.workingColorSpace){return te.workingToColorSpace(Ge.copy(this),e),t.r=Ge.r,t.g=Ge.g,t.b=Ge.b,t}getStyle(t=Se){te.workingToColorSpace(Ge.copy(this),t);let e=Ge.r,n=Ge.g,s=Ge.b;return t!==Se?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(mi),this.setHSL(mi.h+t,mi.s+e,mi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(mi),t.getHSL(po);let n=ur(mi.h,po.h,e),s=ur(mi.s,po.s,e),r=ur(mi.l,po.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ge=new rt;rt.NAMES=vu;var md=0,An=class extends On{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:md++}),this.uuid=Nn(),this.name="",this.type="Material",this.blending=Bi,this.side=Tn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=No,this.blendDst=Fo,this.blendEquation=_i,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new rt(0,0,0),this.blendAlpha=0,this.depthFunc=zi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Jl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Oi,this.stencilZFail=Oi,this.stencilZPass=Oi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Bi&&(n.blending=this.blending),this.side!==Tn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==No&&(n.blendSrc=this.blendSrc),this.blendDst!==Fo&&(n.blendDst=this.blendDst),this.blendEquation!==_i&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==zi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Jl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Oi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Oi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Oi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Re=class extends An{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new rt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xe,this.combine=xa,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Ie=new U,mo=new $,gd=0,Le=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:gd++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=zo,this.updateRanges=[],this.gpuType=Pn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)mo.fromBufferAttribute(this,e),mo.applyMatrix3(t),this.setXY(e,mo.x,mo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ie.fromBufferAttribute(this,e),Ie.applyMatrix3(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ie.fromBufferAttribute(this,e),Ie.applyMatrix4(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ie.fromBufferAttribute(this,e),Ie.applyNormalMatrix(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ie.fromBufferAttribute(this,e),Ie.transformDirection(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Sn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ae(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Sn(e,this.array)),e}setX(t,e){return this.normalized&&(e=ae(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Sn(e,this.array)),e}setY(t,e){return this.normalized&&(e=ae(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Sn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ae(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Sn(e,this.array)),e}setW(t,e){return this.normalized&&(e=ae(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=ae(e,this.array),n=ae(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=ae(e,this.array),n=ae(n,this.array),s=ae(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=ae(e,this.array),n=ae(n,this.array),s=ae(s,this.array),r=ae(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==zo&&(t.usage=this.usage),t}};var yr=class extends Le{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var vr=class extends Le{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Dt=class extends Le{constructor(t,e,n){super(new Float32Array(t),e,n)}},_d=0,pn=new $t,Bl=new xe,gs=new U,an=new mn,nr=new mn,Oe=new U,Kt=class i extends On{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:_d++}),this.uuid=Nn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(bc(t)?vr:yr)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Xt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return pn.makeRotationFromQuaternion(t),this.applyMatrix4(pn),this}rotateX(t){return pn.makeRotationX(t),this.applyMatrix4(pn),this}rotateY(t){return pn.makeRotationY(t),this.applyMatrix4(pn),this}rotateZ(t){return pn.makeRotationZ(t),this.applyMatrix4(pn),this}translate(t,e,n){return pn.makeTranslation(t,e,n),this.applyMatrix4(pn),this}scale(t,e,n){return pn.makeScale(t,e,n),this.applyMatrix4(pn),this}lookAt(t){return Bl.lookAt(t),Bl.updateMatrix(),this.applyMatrix4(Bl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(gs).negate(),this.translate(gs.x,gs.y,gs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Dt(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new mn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];an.setFromBufferAttribute(r),this.morphTargetsRelative?(Oe.addVectors(this.boundingBox.min,an.min),this.boundingBox.expandByPoint(Oe),Oe.addVectors(this.boundingBox.max,an.max),this.boundingBox.expandByPoint(Oe)):(this.boundingBox.expandByPoint(an.min),this.boundingBox.expandByPoint(an.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Kn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(t){let n=this.boundingSphere.center;if(an.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];nr.setFromBufferAttribute(a),this.morphTargetsRelative?(Oe.addVectors(an.min,nr.min),an.expandByPoint(Oe),Oe.addVectors(an.max,nr.max),an.expandByPoint(Oe)):(an.expandByPoint(nr.min),an.expandByPoint(nr.max))}an.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Oe.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Oe));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Oe.fromBufferAttribute(a,c),l&&(gs.fromBufferAttribute(t,c),Oe.add(gs)),s=Math.max(s,n.distanceToSquared(Oe))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Le(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let C=0;C<n.count;C++)a[C]=new U,l[C]=new U;let c=new U,h=new U,f=new U,d=new $,u=new $,m=new $,_=new U,g=new U;function p(C,b,M){c.fromBufferAttribute(n,C),h.fromBufferAttribute(n,b),f.fromBufferAttribute(n,M),d.fromBufferAttribute(r,C),u.fromBufferAttribute(r,b),m.fromBufferAttribute(r,M),h.sub(c),f.sub(c),u.sub(d),m.sub(d);let T=1/(u.x*m.y-m.x*u.y);isFinite(T)&&(_.copy(h).multiplyScalar(m.y).addScaledVector(f,-u.y).multiplyScalar(T),g.copy(f).multiplyScalar(u.x).addScaledVector(h,-m.x).multiplyScalar(T),a[C].add(_),a[b].add(_),a[M].add(_),l[C].add(g),l[b].add(g),l[M].add(g))}let x=this.groups;x.length===0&&(x=[{start:0,count:t.count}]);for(let C=0,b=x.length;C<b;++C){let M=x[C],T=M.start,A=M.count;for(let P=T,D=T+A;P<D;P+=3)p(t.getX(P+0),t.getX(P+1),t.getX(P+2))}let S=new U,y=new U,v=new U,E=new U;function w(C){v.fromBufferAttribute(s,C),E.copy(v);let b=a[C];S.copy(b),S.sub(v.multiplyScalar(v.dot(b))).normalize(),y.crossVectors(E,b);let T=y.dot(l[C])<0?-1:1;o.setXYZW(C,S.x,S.y,S.z,T)}for(let C=0,b=x.length;C<b;++C){let M=x[C],T=M.start,A=M.count;for(let P=T,D=T+A;P<D;P+=3)w(t.getX(P+0)),w(t.getX(P+1)),w(t.getX(P+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Le(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,u=n.count;d<u;d++)n.setXYZ(d,0,0,0);let s=new U,r=new U,o=new U,a=new U,l=new U,c=new U,h=new U,f=new U;if(t)for(let d=0,u=t.count;d<u;d+=3){let m=t.getX(d+0),_=t.getX(d+1),g=t.getX(d+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,g),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),a.fromBufferAttribute(n,m),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,g),a.add(h),l.add(h),c.add(h),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,u=e.count;d<u;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Oe.fromBufferAttribute(t,e),Oe.normalize(),t.setXYZ(e,Oe.x,Oe.y,Oe.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,f=a.normalized,d=new c.constructor(l.length*h),u=0,m=0;for(let _=0,g=l.length;_<g;_++){a.isInterleavedBufferAttribute?u=l[_]*a.data.stride+a.offset:u=l[_]*h;for(let p=0;p<h;p++)d[m++]=c[u++]}return new Le(d,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,n);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,f=c.length;h<f;h++){let d=c[h],u=t(d,n);l.push(u)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,d=c.length;f<d;f++){let u=c[f];h.push(u.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],f=r[c];for(let d=0,u=f.length;d<u;d++)h.push(f[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},dh=new $t,Ni=new xi,go=new Kn,ph=new U,_o=new U,xo=new U,yo=new U,zl=new U,vo=new U,mh=new U,Mo=new U,Et=class extends xe{constructor(t=new Kt,e=new Re){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){vo.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],f=r[l];h!==0&&(zl.fromBufferAttribute(f,t),o?vo.addScaledVector(zl,h):vo.addScaledVector(zl.sub(e),h))}e.add(vo)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),go.copy(n.boundingSphere),go.applyMatrix4(r),Ni.copy(t.ray).recast(t.near),!(go.containsPoint(Ni.origin)===!1&&(Ni.intersectSphere(go,ph)===null||Ni.origin.distanceToSquared(ph)>(t.far-t.near)**2))&&(dh.copy(r).invert(),Ni.copy(t.ray).applyMatrix4(dh),!(n.boundingBox!==null&&Ni.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ni)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,d=r.groups,u=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,_=d.length;m<_;m++){let g=d[m],p=o[g.materialIndex],x=Math.max(g.start,u.start),S=Math.min(a.count,Math.min(g.start+g.count,u.start+u.count));for(let y=x,v=S;y<v;y+=3){let E=a.getX(y),w=a.getX(y+1),C=a.getX(y+2);s=bo(this,p,t,n,c,h,f,E,w,C),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,u.start),_=Math.min(a.count,u.start+u.count);for(let g=m,p=_;g<p;g+=3){let x=a.getX(g),S=a.getX(g+1),y=a.getX(g+2);s=bo(this,o,t,n,c,h,f,x,S,y),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,_=d.length;m<_;m++){let g=d[m],p=o[g.materialIndex],x=Math.max(g.start,u.start),S=Math.min(l.count,Math.min(g.start+g.count,u.start+u.count));for(let y=x,v=S;y<v;y+=3){let E=y,w=y+1,C=y+2;s=bo(this,p,t,n,c,h,f,E,w,C),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,u.start),_=Math.min(l.count,u.start+u.count);for(let g=m,p=_;g<p;g+=3){let x=g,S=g+1,y=g+2;s=bo(this,o,t,n,c,h,f,x,S,y),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function xd(i,t,e,n,s,r,o,a){let l;if(t.side===Pe?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===Tn,a),l===null)return null;Mo.copy(a),Mo.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Mo);return c<e.near||c>e.far?null:{distance:c,point:Mo.clone(),object:i}}function bo(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,_o),i.getVertexPosition(l,xo),i.getVertexPosition(c,yo);let h=xd(i,t,e,n,_o,xo,yo,mh);if(h){let f=new U;jn.getBarycoord(mh,_o,xo,yo,f),s&&(h.uv=jn.getInterpolatedAttribute(s,a,l,c,f,new $)),r&&(h.uv1=jn.getInterpolatedAttribute(r,a,l,c,f,new $)),o&&(h.normal=jn.getInterpolatedAttribute(o,a,l,c,f,new U),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new U,materialIndex:0};jn.getNormal(_o,xo,yo,d.normal),h.face=d,h.barycoord=f}return h}var Qt=class i extends Kt{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],f=[],d=0,u=0;m("z","y","x",-1,-1,n,e,t,o,r,0),m("z","y","x",1,-1,n,e,-t,o,r,1),m("x","z","y",1,1,t,n,e,s,o,2),m("x","z","y",1,-1,t,n,-e,s,o,3),m("x","y","z",1,-1,t,e,n,s,r,4),m("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Dt(c,3)),this.setAttribute("normal",new Dt(h,3)),this.setAttribute("uv",new Dt(f,2));function m(_,g,p,x,S,y,v,E,w,C,b){let M=y/w,T=v/C,A=y/2,P=v/2,D=E/2,F=w+1,O=C+1,W=0,V=0,st=new U;for(let nt=0;nt<O;nt++){let mt=nt*T-P;for(let It=0;It<F;It++){let Bt=It*M-A;st[_]=Bt*x,st[g]=mt*S,st[p]=D,c.push(st.x,st.y,st.z),st[_]=0,st[g]=0,st[p]=E>0?1:-1,h.push(st.x,st.y,st.z),f.push(It/w),f.push(1-nt/C),W+=1}}for(let nt=0;nt<C;nt++)for(let mt=0;mt<w;mt++){let It=d+mt+F*nt,Bt=d+mt+F*(nt+1),Jt=d+(mt+1)+F*(nt+1),Wt=d+(mt+1)+F*nt;l.push(It,Bt,Wt),l.push(Bt,Jt,Wt),V+=6}a.addGroup(u,V,b),u+=V,d+=W}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Ji(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Ye(i){let t={};for(let e=0;e<i.length;e++){let n=Ji(i[e]);for(let s in n)t[s]=n[s]}return t}function yd(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Sc(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:te.workingColorSpace}var Mu={clone:Ji,merge:Ye},vd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Md=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,qe=class extends An{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=vd,this.fragmentShader=Md,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ji(t.uniforms),this.uniformsGroups=yd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Mr=class extends xe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new $t,this.projectionMatrix=new $t,this.projectionMatrixInverse=new $t,this.coordinateSystem=En,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},gi=new U,gh=new $,_h=new $,Be=class extends Mr{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Hi*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(hr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Hi*2*Math.atan(Math.tan(hr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){gi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(gi.x,gi.y).multiplyScalar(-t/gi.z),gi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(gi.x,gi.y).multiplyScalar(-t/gi.z)}getViewSize(t,e){return this.getViewBounds(t,gh,_h),e.subVectors(_h,gh)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(hr*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},_s=-90,xs=1,Go=class extends xe{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Be(_s,xs,t,e);s.layers=this.layers,this.add(s);let r=new Be(_s,xs,t,e);r.layers=this.layers,this.add(r);let o=new Be(_s,xs,t,e);o.layers=this.layers,this.add(o);let a=new Be(_s,xs,t,e);a.layers=this.layers,this.add(a);let l=new Be(_s,xs,t,e);l.layers=this.layers,this.add(l);let c=new Be(_s,xs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===En)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===gr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,f=t.getRenderTarget(),d=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(f,d,u),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},br=class extends je{constructor(t=[],e=Zi,n,s,r,o,a,l,c,h){super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Wo=class extends Bn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new br(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Qt(5,5,5),r=new qe({name:"CubemapFromEquirect",uniforms:Ji(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Pe,blending:si});r.uniforms.tEquirect.value=e;let o=new Et(s,r),a=e.minFilter;return e.minFilter===wi&&(e.minFilter=wn),new Go(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},Ae=class extends xe{constructor(){super(),this.isGroup=!0,this.type="Group"}},bd={type:"move"},Cs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ae,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ae,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ae,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let _ of t.hand.values()){let g=e.getJointPose(_,n),p=this._getHandJoint(c,_);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],d=h.position.distanceTo(f.position),u=.02,m=.005;c.inputState.pinching&&d>u+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=u-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(bd)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Ae;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}};var Sr=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new rt(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},yi=class extends xe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Xe,this.environmentIntensity=1,this.environmentRotation=new Xe,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},Er=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=zo,this.updateRanges=[],this.version=0,this.uuid=Nn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Nn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Nn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Je=new U,Ps=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Je.fromBufferAttribute(this,e),Je.applyMatrix4(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Je.fromBufferAttribute(this,e),Je.applyNormalMatrix(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Je.fromBufferAttribute(this,e),Je.transformDirection(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Sn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ae(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=ae(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=ae(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=ae(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=ae(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Sn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Sn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Sn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Sn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=ae(e,this.array),n=ae(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=ae(e,this.array),n=ae(n,this.array),s=ae(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=ae(e,this.array),n=ae(n,this.array),s=ae(s,this.array),r=ae(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Le(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Rn=class extends An{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new rt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},ys,ir=new U,vs=new U,Ms=new U,bs=new $,sr=new $,bu=new $t,So=new U,rr=new U,Eo=new U,xh=new $,kl=new $,yh=new $,ti=class extends xe{constructor(t=new Rn){if(super(),this.isSprite=!0,this.type="Sprite",ys===void 0){ys=new Kt;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Er(e,5);ys.setIndex([0,1,2,0,2,3]),ys.setAttribute("position",new Ps(n,3,0,!1)),ys.setAttribute("uv",new Ps(n,2,3,!1))}this.geometry=ys,this.material=t,this.center=new $(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),vs.setFromMatrixScale(this.matrixWorld),bu.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Ms.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&vs.multiplyScalar(-Ms.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;To(So.set(-.5,-.5,0),Ms,o,vs,s,r),To(rr.set(.5,-.5,0),Ms,o,vs,s,r),To(Eo.set(.5,.5,0),Ms,o,vs,s,r),xh.set(0,0),kl.set(1,0),yh.set(1,1);let a=t.ray.intersectTriangle(So,rr,Eo,!1,ir);if(a===null&&(To(rr.set(-.5,.5,0),Ms,o,vs,s,r),kl.set(0,1),a=t.ray.intersectTriangle(So,Eo,rr,!1,ir),a===null))return;let l=t.ray.origin.distanceTo(ir);l<t.near||l>t.far||e.push({distance:l,point:ir.clone(),uv:jn.getInterpolation(ir,So,rr,Eo,xh,kl,yh,new $),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function To(i,t,e,n,s,r){bs.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(sr.x=r*bs.x-s*bs.y,sr.y=s*bs.x+r*bs.y):sr.copy(bs),i.copy(t),i.x+=sr.x,i.y+=sr.y,i.applyMatrix4(bu)}var Xo=class extends je{constructor(t=null,e=1,n=1,s,r,o,a,l,c=tn,h=tn,f,d){super(null,o,a,l,c,h,s,r,f,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Is=class extends Le{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Ss=new $t,vh=new $t,wo=[],Mh=new mn,Sd=new $t,or=new Et,ar=new Kn,en=class extends Et{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Is(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Sd)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new mn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ss),Mh.copy(t.boundingBox).applyMatrix4(Ss),this.boundingBox.union(Mh)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Kn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ss),ar.copy(t.boundingSphere).applyMatrix4(Ss),this.boundingSphere.union(ar)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(or.geometry=this.geometry,or.material=this.material,or.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ar.copy(this.boundingSphere),ar.applyMatrix4(n),t.ray.intersectsSphere(ar)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ss),vh.multiplyMatrices(n,Ss),or.matrixWorld=vh,or.raycast(t,wo);for(let o=0,a=wo.length;o<a;o++){let l=wo[o];l.instanceId=r,l.object=this,e.push(l)}wo.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Is(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Xo(new Float32Array(s*this.count),s,this.count,wa,Pn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Hl=new U,Ed=new U,Td=new Xt,Ke=class{constructor(t=new U(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Hl.subVectors(n,e).cross(Ed.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Hl),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Td.getNormalMatrix(t),s=this.coplanarPoint(Hl).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Fi=new Kn,wd=new $(.5,.5),Ao=new U,Ds=class{constructor(t=new Ke,e=new Ke,n=new Ke,s=new Ke,r=new Ke,o=new Ke){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=En,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],f=r[5],d=r[6],u=r[7],m=r[8],_=r[9],g=r[10],p=r[11],x=r[12],S=r[13],y=r[14],v=r[15];if(s[0].setComponents(c-o,u-h,p-m,v-x).normalize(),s[1].setComponents(c+o,u+h,p+m,v+x).normalize(),s[2].setComponents(c+a,u+f,p+_,v+S).normalize(),s[3].setComponents(c-a,u-f,p-_,v-S).normalize(),n)s[4].setComponents(l,d,g,y).normalize(),s[5].setComponents(c-l,u-d,p-g,v-y).normalize();else if(s[4].setComponents(c-l,u-d,p-g,v-y).normalize(),e===En)s[5].setComponents(c+l,u+d,p+g,v+y).normalize();else if(e===gr)s[5].setComponents(l,d,g,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Fi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Fi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Fi)}intersectsSprite(t){Fi.center.set(0,0,0);let e=wd.distanceTo(t.center);return Fi.radius=.7071067811865476+e,Fi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Fi)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Ao.x=s.normal.x>0?t.max.x:t.min.x,Ao.y=s.normal.y>0?t.max.y:t.min.y,Ao.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ao)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Vi=class extends An{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new rt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},bh=new $t,jl=new xi,Ro=new Kn,Co=new U,Ls=class extends xe{constructor(t=new Kt,e=new Vi){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ro.copy(n.boundingSphere),Ro.applyMatrix4(s),Ro.radius+=r,t.ray.intersectsSphere(Ro)===!1)return;bh.copy(s).invert(),jl.copy(t.ray).applyMatrix4(bh);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,f=n.attributes.position;if(c!==null){let d=Math.max(0,o.start),u=Math.min(c.count,o.start+o.count);for(let m=d,_=u;m<_;m++){let g=c.getX(m);Co.fromBufferAttribute(f,g),Sh(Co,g,l,s,t,e,this)}}else{let d=Math.max(0,o.start),u=Math.min(f.count,o.start+o.count);for(let m=d,_=u;m<_;m++)Co.fromBufferAttribute(f,m),Sh(Co,m,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Sh(i,t,e,n,s,r,o){let a=jl.distanceSqToPoint(i);if(a<e){let l=new U;jl.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var ln=class extends je{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Tr=class extends je{constructor(t,e,n=Ai,s,r,o,a=tn,l=tn,c,h=Ts,f=1){if(h!==Ts&&h!==Hs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:f};super(d,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new As(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},wr=class extends je{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};var gn=class i extends Kt{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new U,h=new $;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let f=0,d=3;f<=e;f++,d+=3){let u=n+f/e*s;c.x=t*Math.cos(u),c.y=t*Math.sin(u),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[d]/t+1)/2,h.y=(o[d+1]/t+1)/2,l.push(h.x,h.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new Dt(o,3)),this.setAttribute("normal",new Dt(a,3)),this.setAttribute("uv",new Dt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Ce=class i extends Kt{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],d=[],u=[],m=0,_=[],g=n/2,p=0;x(),o===!1&&(t>0&&S(!0),e>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new Dt(f,3)),this.setAttribute("normal",new Dt(d,3)),this.setAttribute("uv",new Dt(u,2));function x(){let y=new U,v=new U,E=0,w=(e-t)/n;for(let C=0;C<=r;C++){let b=[],M=C/r,T=M*(e-t)+t;for(let A=0;A<=s;A++){let P=A/s,D=P*l+a,F=Math.sin(D),O=Math.cos(D);v.x=T*F,v.y=-M*n+g,v.z=T*O,f.push(v.x,v.y,v.z),y.set(F,w,O).normalize(),d.push(y.x,y.y,y.z),u.push(P,1-M),b.push(m++)}_.push(b)}for(let C=0;C<s;C++)for(let b=0;b<r;b++){let M=_[b][C],T=_[b+1][C],A=_[b+1][C+1],P=_[b][C+1];(t>0||b!==0)&&(h.push(M,T,P),E+=3),(e>0||b!==r-1)&&(h.push(T,A,P),E+=3)}c.addGroup(p,E,0),p+=E}function S(y){let v=m,E=new $,w=new U,C=0,b=y===!0?t:e,M=y===!0?1:-1;for(let A=1;A<=s;A++)f.push(0,g*M,0),d.push(0,M,0),u.push(.5,.5),m++;let T=m;for(let A=0;A<=s;A++){let D=A/s*l+a,F=Math.cos(D),O=Math.sin(D);w.x=b*O,w.y=g*M,w.z=b*F,f.push(w.x,w.y,w.z),d.push(0,M,0),E.x=F*.5+.5,E.y=O*.5*M+.5,u.push(E.x,E.y),m++}for(let A=0;A<s;A++){let P=v+A,D=T+A;y===!0?h.push(D,D+1,P):h.push(D+1,D,P),C+=3}c.addGroup(p,C,y===!0?1:2),p+=C}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Gi=class i extends Ce{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},qo=class i extends Kt{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new Dt(r,3)),this.setAttribute("normal",new Dt(r.slice(),3)),this.setAttribute("uv",new Dt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(x){let S=new U,y=new U,v=new U;for(let E=0;E<e.length;E+=3)u(e[E+0],S),u(e[E+1],y),u(e[E+2],v),l(S,y,v,x)}function l(x,S,y,v){let E=v+1,w=[];for(let C=0;C<=E;C++){w[C]=[];let b=x.clone().lerp(y,C/E),M=S.clone().lerp(y,C/E),T=E-C;for(let A=0;A<=T;A++)A===0&&C===E?w[C][A]=b:w[C][A]=b.clone().lerp(M,A/T)}for(let C=0;C<E;C++)for(let b=0;b<2*(E-C)-1;b++){let M=Math.floor(b/2);b%2===0?(d(w[C][M+1]),d(w[C+1][M]),d(w[C][M])):(d(w[C][M+1]),d(w[C+1][M+1]),d(w[C+1][M]))}}function c(x){let S=new U;for(let y=0;y<r.length;y+=3)S.x=r[y+0],S.y=r[y+1],S.z=r[y+2],S.normalize().multiplyScalar(x),r[y+0]=S.x,r[y+1]=S.y,r[y+2]=S.z}function h(){let x=new U;for(let S=0;S<r.length;S+=3){x.x=r[S+0],x.y=r[S+1],x.z=r[S+2];let y=g(x)/2/Math.PI+.5,v=p(x)/Math.PI+.5;o.push(y,1-v)}m(),f()}function f(){for(let x=0;x<o.length;x+=6){let S=o[x+0],y=o[x+2],v=o[x+4],E=Math.max(S,y,v),w=Math.min(S,y,v);E>.9&&w<.1&&(S<.2&&(o[x+0]+=1),y<.2&&(o[x+2]+=1),v<.2&&(o[x+4]+=1))}}function d(x){r.push(x.x,x.y,x.z)}function u(x,S){let y=x*3;S.x=t[y+0],S.y=t[y+1],S.z=t[y+2]}function m(){let x=new U,S=new U,y=new U,v=new U,E=new $,w=new $,C=new $;for(let b=0,M=0;b<r.length;b+=9,M+=6){x.set(r[b+0],r[b+1],r[b+2]),S.set(r[b+3],r[b+4],r[b+5]),y.set(r[b+6],r[b+7],r[b+8]),E.set(o[M+0],o[M+1]),w.set(o[M+2],o[M+3]),C.set(o[M+4],o[M+5]),v.copy(x).add(S).add(y).divideScalar(3);let T=g(v);_(E,M+0,x,T),_(w,M+2,S,T),_(C,M+4,y,T)}}function _(x,S,y,v){v<0&&x.x===1&&(o[S]=x.x-1),y.x===0&&y.z===0&&(o[S]=v/2/Math.PI+.5)}function g(x){return Math.atan2(x.z,-x.x)}function p(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}};var cn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],d=n[s+1]-h,u=(o-h)/d;return(s+u)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new $:new U);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new U,s=[],r=[],o=[],a=new U,l=new $t;for(let u=0;u<=t;u++){let m=u/t;s[u]=this.getTangentAt(m,new U)}r[0]=new U,o[0]=new U;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let u=1;u<=t;u++){if(r[u]=r[u-1].clone(),o[u]=o[u-1].clone(),a.crossVectors(s[u-1],s[u]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(Yt(s[u-1].dot(s[u]),-1,1));r[u].applyMatrix4(l.makeRotationAxis(a,m))}o[u].crossVectors(s[u],r[u])}if(e===!0){let u=Math.acos(Yt(r[0].dot(r[t]),-1,1));u/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(u=-u);for(let m=1;m<=t;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],u*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},vi=class extends cn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new $){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),d=l-this.aX,u=c-this.aY;l=d*h-u*f+this.aX,c=d*f+u*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Yo=class extends vi{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Ec(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,f){let d=(o-r)/c-(a-r)/(c+h)+(a-o)/h,u=(a-o)/h-(l-o)/(h+f)+(l-a)/f;d*=h,u*=h,s(o,a,d,u)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var Po=new U,Vl=new Ec,Gl=new Ec,Wl=new Ec,Us=class extends cn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new U){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(Po.subVectors(s[0],s[1]).add(s[0]),c=Po);let f=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Po.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Po),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(f),u),_=Math.pow(f.distanceToSquared(d),u),g=Math.pow(d.distanceToSquared(h),u);_<1e-4&&(_=1),m<1e-4&&(m=_),g<1e-4&&(g=_),Vl.initNonuniformCatmullRom(c.x,f.x,d.x,h.x,m,_,g),Gl.initNonuniformCatmullRom(c.y,f.y,d.y,h.y,m,_,g),Wl.initNonuniformCatmullRom(c.z,f.z,d.z,h.z,m,_,g)}else this.curveType==="catmullrom"&&(Vl.initCatmullRom(c.x,f.x,d.x,h.x,this.tension),Gl.initCatmullRom(c.y,f.y,d.y,h.y,this.tension),Wl.initCatmullRom(c.z,f.z,d.z,h.z,this.tension));return n.set(Vl.calc(l),Gl.calc(l),Wl.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new U().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Eh(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function Ad(i,t){let e=1-i;return e*e*t}function Rd(i,t){return 2*(1-i)*i*t}function Cd(i,t){return i*i*t}function fr(i,t,e,n){return Ad(i,t)+Rd(i,e)+Cd(i,n)}function Pd(i,t){let e=1-i;return e*e*e*t}function Id(i,t){let e=1-i;return 3*e*e*i*t}function Dd(i,t){return 3*(1-i)*i*i*t}function Ld(i,t){return i*i*i*t}function dr(i,t,e,n,s){return Pd(i,t)+Id(i,e)+Dd(i,n)+Ld(i,s)}var Ar=class extends cn{constructor(t=new $,e=new $,n=new $,s=new $){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new $){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(dr(t,s.x,r.x,o.x,a.x),dr(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Zo=class extends cn{constructor(t=new U,e=new U,n=new U,s=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new U){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(dr(t,s.x,r.x,o.x,a.x),dr(t,s.y,r.y,o.y,a.y),dr(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Rr=class extends cn{constructor(t=new $,e=new $){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new $){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new $){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},$o=class extends cn{constructor(t=new U,e=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new U){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new U){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Cr=class extends cn{constructor(t=new $,e=new $,n=new $){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new $){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(fr(t,s.x,r.x,o.x),fr(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Pr=class extends cn{constructor(t=new U,e=new U,n=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new U){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(fr(t,s.x,r.x,o.x),fr(t,s.y,r.y,o.y),fr(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ir=class extends cn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new $){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return n.set(Eh(a,l.x,c.x,h.x,f.x),Eh(a,l.y,c.y,h.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new $().fromArray(s))}return this}},Jo=Object.freeze({__proto__:null,ArcCurve:Yo,CatmullRomCurve3:Us,CubicBezierCurve:Ar,CubicBezierCurve3:Zo,EllipseCurve:vi,LineCurve:Rr,LineCurve3:$o,QuadraticBezierCurve:Cr,QuadraticBezierCurve3:Pr,SplineCurve:Ir}),jo=class extends cn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Jo[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Jo[s.type]().fromJSON(s))}return this}},ei=class extends jo{constructor(t){super(),this.type="Path",this.currentPoint=new $,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Rr(this.currentPoint.clone(),new $(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Cr(this.currentPoint.clone(),new $(t,e),new $(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new Ar(this.currentPoint.clone(),new $(t,e),new $(n,s),new $(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Ir(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){let c=new vi(t,e,n,s,r,o,a,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},ni=class extends ei{constructor(t){super(t),this.uuid=Nn(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new ei().fromJSON(s))}return this}};function Ud(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Su(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=zd(i,t,r,e)),i.length>80*e){a=1/0,l=1/0;let h=-1/0,f=-1/0;for(let d=e;d<s;d+=e){let u=i[d],m=i[d+1];u<a&&(a=u),m<l&&(l=m),u>h&&(h=u),m>f&&(f=m)}c=Math.max(h-a,f-l),c=c!==0?32767/c:0}return Dr(r,o,e,a,l,c,0),o}function Su(i,t,e,n,s){let r;if(s===Jd(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=Th(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=Th(o/n|0,i[o],i[o+1],r);return r&&Ns(r,r.next)&&(Ur(r),r=r.next),r}function Wi(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Ns(e,e.next)||Ee(e.prev,e,e.next)===0)){if(Ur(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Dr(i,t,e,n,s,r,o){if(!i)return;!o&&r&&Wd(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?Fd(i,n,s,r):Nd(i)){t.push(l.i,i.i,c.i),Ur(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=Od(Wi(i),t),Dr(i,t,e,n,s,r,2)):o===2&&Bd(i,t,e,n,s,r):Dr(Wi(i),t,e,n,s,r,1);break}}}function Nd(i){let t=i.prev,e=i,n=i.next;if(Ee(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=Math.min(s,r,o),f=Math.min(a,l,c),d=Math.max(s,r,o),u=Math.max(a,l,c),m=n.next;for(;m!==t;){if(m.x>=h&&m.x<=d&&m.y>=f&&m.y<=u&&cr(s,a,r,l,o,c,m.x,m.y)&&Ee(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Fd(i,t,e,n){let s=i.prev,r=i,o=i.next;if(Ee(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,f=r.y,d=o.y,u=Math.min(a,l,c),m=Math.min(h,f,d),_=Math.max(a,l,c),g=Math.max(h,f,d),p=Ql(u,m,t,e,n),x=Ql(_,g,t,e,n),S=i.prevZ,y=i.nextZ;for(;S&&S.z>=p&&y&&y.z<=x;){if(S.x>=u&&S.x<=_&&S.y>=m&&S.y<=g&&S!==s&&S!==o&&cr(a,h,l,f,c,d,S.x,S.y)&&Ee(S.prev,S,S.next)>=0||(S=S.prevZ,y.x>=u&&y.x<=_&&y.y>=m&&y.y<=g&&y!==s&&y!==o&&cr(a,h,l,f,c,d,y.x,y.y)&&Ee(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;S&&S.z>=p;){if(S.x>=u&&S.x<=_&&S.y>=m&&S.y<=g&&S!==s&&S!==o&&cr(a,h,l,f,c,d,S.x,S.y)&&Ee(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;y&&y.z<=x;){if(y.x>=u&&y.x<=_&&y.y>=m&&y.y<=g&&y!==s&&y!==o&&cr(a,h,l,f,c,d,y.x,y.y)&&Ee(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function Od(i,t){let e=i;do{let n=e.prev,s=e.next.next;!Ns(n,s)&&Tu(n,e,e.next,s)&&Lr(n,s)&&Lr(s,n)&&(t.push(n.i,e.i,s.i),Ur(e),Ur(e.next),e=i=s),e=e.next}while(e!==i);return Wi(e)}function Bd(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Yd(o,a)){let l=wu(o,a);o=Wi(o,o.next),l=Wi(l,l.next),Dr(o,t,e,n,s,r,0),Dr(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function zd(i,t,e,n){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=Su(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(qd(c))}s.sort(kd);for(let r=0;r<s.length;r++)e=Hd(s[r],e);return e}function kd(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function Hd(i,t){let e=Vd(i,t);if(!e)return t;let n=wu(e,i);return Wi(n,n.next),Wi(e,e.next)}function Vd(i,t){let e=t,n=i.x,s=i.y,r=-1/0,o;if(Ns(i,e))return e;do{if(Ns(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let f=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=n&&f>r&&(r=f,o=e.x<e.next.x?e:e.next,f===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&Eu(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let f=Math.abs(s-e.y)/(n-e.x);Lr(e,i)&&(f<h||f===h&&(e.x>o.x||e.x===o.x&&Gd(o,e)))&&(o=e,h=f)}e=e.next}while(e!==a);return o}function Gd(i,t){return Ee(i.prev,i,t.prev)<0&&Ee(t.next,i,i.next)<0}function Wd(i,t,e,n){let s=i;do s.z===0&&(s.z=Ql(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Xd(s)}function Xd(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function Ql(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function qd(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Eu(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function cr(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&Eu(i,t,e,n,s,r,o,a)}function Yd(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Zd(i,t)&&(Lr(i,t)&&Lr(t,i)&&$d(i,t)&&(Ee(i.prev,i,t.prev)||Ee(i,t.prev,t))||Ns(i,t)&&Ee(i.prev,i,i.next)>0&&Ee(t.prev,t,t.next)>0)}function Ee(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Ns(i,t){return i.x===t.x&&i.y===t.y}function Tu(i,t,e,n){let s=Do(Ee(i,t,e)),r=Do(Ee(i,t,n)),o=Do(Ee(e,n,i)),a=Do(Ee(e,n,t));return!!(s!==r&&o!==a||s===0&&Io(i,e,t)||r===0&&Io(i,n,t)||o===0&&Io(e,i,n)||a===0&&Io(e,t,n))}function Io(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Do(i){return i>0?1:i<0?-1:0}function Zd(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Tu(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Lr(i,t){return Ee(i.prev,i,i.next)<0?Ee(i,t,i.next)>=0&&Ee(i,i.prev,t)>=0:Ee(i,t,i.prev)<0||Ee(i,i.next,t)<0}function $d(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function wu(i,t){let e=Kl(i.i,i.x,i.y),n=Kl(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Th(i,t,e,n){let s=Kl(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Ur(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Kl(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Jd(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var tc=class{static triangulate(t,e,n=2){return Ud(t,e,n)}},Un=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];wh(t),Ah(n,t);let o=t.length;e.forEach(wh);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,Ah(n,e[l]);let a=tc.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function wh(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Ah(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Mi=class i extends Kt{constructor(t=new ni([new $(.5,.5),new $(-.5,.5),new $(-.5,-.5),new $(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new Dt(s,3)),this.setAttribute("uv",new Dt(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,u=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:u-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,p=e.extrudePath,x=e.UVGenerator!==void 0?e.UVGenerator:jd,S,y=!1,v,E,w,C;p&&(S=p.getSpacedPoints(h),y=!0,d=!1,v=p.computeFrenetFrames(h,!1),E=new U,w=new U,C=new U),d||(g=0,u=0,m=0,_=0);let b=a.extractPoints(c),M=b.shape,T=b.holes;if(!Un.isClockWise(M)){M=M.reverse();for(let it=0,Q=T.length;it<Q;it++){let j=T[it];Un.isClockWise(j)&&(T[it]=j.reverse())}}function P(it){let j=10000000000000001e-36,J=it[0];for(let ft=1;ft<=it.length;ft++){let ot=ft%it.length,dt=it[ot],Ht=dt.x-J.x,kt=dt.y-J.y,L=Ht*Ht+kt*kt,R=Math.max(Math.abs(dt.x),Math.abs(dt.y),Math.abs(J.x),Math.abs(J.y)),H=j*R*R;if(L<=H){it.splice(ot,1),ft--;continue}J=dt}}P(M),T.forEach(P);let D=T.length,F=M;for(let it=0;it<D;it++){let Q=T[it];M=M.concat(Q)}function O(it,Q,j){return Q||console.error("THREE.ExtrudeGeometry: vec does not exist"),it.clone().addScaledVector(Q,j)}let W=M.length;function V(it,Q,j){let J,ft,ot,dt=it.x-Q.x,Ht=it.y-Q.y,kt=j.x-it.x,L=j.y-it.y,R=dt*dt+Ht*Ht,H=dt*L-Ht*kt;if(Math.abs(H)>Number.EPSILON){let q=Math.sqrt(R),et=Math.sqrt(kt*kt+L*L),Y=Q.x-Ht/q,Pt=Q.y+dt/q,ut=j.x-L/et,At=j.y+kt/et,Rt=((ut-Y)*L-(At-Pt)*kt)/(dt*L-Ht*kt);J=Y+dt*Rt-it.x,ft=Pt+Ht*Rt-it.y;let at=J*J+ft*ft;if(at<=2)return new $(J,ft);ot=Math.sqrt(at/2)}else{let q=!1;dt>Number.EPSILON?kt>Number.EPSILON&&(q=!0):dt<-Number.EPSILON?kt<-Number.EPSILON&&(q=!0):Math.sign(Ht)===Math.sign(L)&&(q=!0),q?(J=-Ht,ft=dt,ot=Math.sqrt(R)):(J=dt,ft=Ht,ot=Math.sqrt(R/2))}return new $(J/ot,ft/ot)}let st=[];for(let it=0,Q=F.length,j=Q-1,J=it+1;it<Q;it++,j++,J++)j===Q&&(j=0),J===Q&&(J=0),st[it]=V(F[it],F[j],F[J]);let nt=[],mt,It=st.concat();for(let it=0,Q=D;it<Q;it++){let j=T[it];mt=[];for(let J=0,ft=j.length,ot=ft-1,dt=J+1;J<ft;J++,ot++,dt++)ot===ft&&(ot=0),dt===ft&&(dt=0),mt[J]=V(j[J],j[ot],j[dt]);nt.push(mt),It=It.concat(mt)}let Bt;if(g===0)Bt=Un.triangulateShape(F,T);else{let it=[],Q=[];for(let j=0;j<g;j++){let J=j/g,ft=u*Math.cos(J*Math.PI/2),ot=m*Math.sin(J*Math.PI/2)+_;for(let dt=0,Ht=F.length;dt<Ht;dt++){let kt=O(F[dt],st[dt],ot);Tt(kt.x,kt.y,-ft),J===0&&it.push(kt)}for(let dt=0,Ht=D;dt<Ht;dt++){let kt=T[dt];mt=nt[dt];let L=[];for(let R=0,H=kt.length;R<H;R++){let q=O(kt[R],mt[R],ot);Tt(q.x,q.y,-ft),J===0&&L.push(q)}J===0&&Q.push(L)}}Bt=Un.triangulateShape(it,Q)}let Jt=Bt.length,Wt=m+_;for(let it=0;it<W;it++){let Q=d?O(M[it],It[it],Wt):M[it];y?(w.copy(v.normals[0]).multiplyScalar(Q.x),E.copy(v.binormals[0]).multiplyScalar(Q.y),C.copy(S[0]).add(w).add(E),Tt(C.x,C.y,C.z)):Tt(Q.x,Q.y,0)}for(let it=1;it<=h;it++)for(let Q=0;Q<W;Q++){let j=d?O(M[Q],It[Q],Wt):M[Q];y?(w.copy(v.normals[it]).multiplyScalar(j.x),E.copy(v.binormals[it]).multiplyScalar(j.y),C.copy(S[it]).add(w).add(E),Tt(C.x,C.y,C.z)):Tt(j.x,j.y,f/h*it)}for(let it=g-1;it>=0;it--){let Q=it/g,j=u*Math.cos(Q*Math.PI/2),J=m*Math.sin(Q*Math.PI/2)+_;for(let ft=0,ot=F.length;ft<ot;ft++){let dt=O(F[ft],st[ft],J);Tt(dt.x,dt.y,f+j)}for(let ft=0,ot=T.length;ft<ot;ft++){let dt=T[ft];mt=nt[ft];for(let Ht=0,kt=dt.length;Ht<kt;Ht++){let L=O(dt[Ht],mt[Ht],J);y?Tt(L.x,L.y+S[h-1].y,S[h-1].x+j):Tt(L.x,L.y,f+j)}}}Z(),tt();function Z(){let it=s.length/3;if(d){let Q=0,j=W*Q;for(let J=0;J<Jt;J++){let ft=Bt[J];Mt(ft[2]+j,ft[1]+j,ft[0]+j)}Q=h+g*2,j=W*Q;for(let J=0;J<Jt;J++){let ft=Bt[J];Mt(ft[0]+j,ft[1]+j,ft[2]+j)}}else{for(let Q=0;Q<Jt;Q++){let j=Bt[Q];Mt(j[2],j[1],j[0])}for(let Q=0;Q<Jt;Q++){let j=Bt[Q];Mt(j[0]+W*h,j[1]+W*h,j[2]+W*h)}}n.addGroup(it,s.length/3-it,0)}function tt(){let it=s.length/3,Q=0;_t(F,Q),Q+=F.length;for(let j=0,J=T.length;j<J;j++){let ft=T[j];_t(ft,Q),Q+=ft.length}n.addGroup(it,s.length/3-it,1)}function _t(it,Q){let j=it.length;for(;--j>=0;){let J=j,ft=j-1;ft<0&&(ft=it.length-1);for(let ot=0,dt=h+g*2;ot<dt;ot++){let Ht=W*ot,kt=W*(ot+1),L=Q+J+Ht,R=Q+ft+Ht,H=Q+ft+kt,q=Q+J+kt;Zt(L,R,H,q)}}}function Tt(it,Q,j){l.push(it),l.push(Q),l.push(j)}function Mt(it,Q,j){re(it),re(Q),re(j);let J=s.length/3,ft=x.generateTopUV(n,s,J-3,J-2,J-1);N(ft[0]),N(ft[1]),N(ft[2])}function Zt(it,Q,j,J){re(it),re(Q),re(J),re(Q),re(j),re(J);let ft=s.length/3,ot=x.generateSideWallUV(n,s,ft-6,ft-3,ft-2,ft-1);N(ot[0]),N(ot[1]),N(ot[3]),N(ot[1]),N(ot[2]),N(ot[3])}function re(it){s.push(l[it*3+0]),s.push(l[it*3+1]),s.push(l[it*3+2])}function N(it){r.push(it.x),r.push(it.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Qd(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Jo[s.type]().fromJSON(s)),new i(n,t.options)}},jd={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new $(r,o),new $(a,l),new $(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],f=t[n*3+2],d=t[s*3],u=t[s*3+1],m=t[s*3+2],_=t[r*3],g=t[r*3+1],p=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new $(o,1-l),new $(c,1-f),new $(d,1-m),new $(_,1-p)]:[new $(a,1-l),new $(h,1-f),new $(u,1-m),new $(g,1-p)]}};function Qd(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Xi=class i extends qo{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},Nr=class i extends Kt{constructor(t=[new $(0,-.5),new $(.5,0),new $(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=Yt(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/e,f=new U,d=new $,u=new U,m=new U,_=new U,g=0,p=0;for(let x=0;x<=t.length-1;x++)switch(x){case 0:g=t[x+1].x-t[x].x,p=t[x+1].y-t[x].y,u.x=p*1,u.y=-g,u.z=p*0,_.copy(u),u.normalize(),l.push(u.x,u.y,u.z);break;case t.length-1:l.push(_.x,_.y,_.z);break;default:g=t[x+1].x-t[x].x,p=t[x+1].y-t[x].y,u.x=p*1,u.y=-g,u.z=p*0,m.copy(u),u.x+=_.x,u.y+=_.y,u.z+=_.z,u.normalize(),l.push(u.x,u.y,u.z),_.copy(m)}for(let x=0;x<=e;x++){let S=n+x*h*s,y=Math.sin(S),v=Math.cos(S);for(let E=0;E<=t.length-1;E++){f.x=t[E].x*y,f.y=t[E].y,f.z=t[E].x*v,o.push(f.x,f.y,f.z),d.x=x/e,d.y=E/(t.length-1),a.push(d.x,d.y);let w=l[3*E+0]*y,C=l[3*E+1],b=l[3*E+0]*v;c.push(w,C,b)}}for(let x=0;x<e;x++)for(let S=0;S<t.length-1;S++){let y=S+x*t.length,v=y,E=y+t.length,w=y+t.length+1,C=y+1;r.push(v,E,C),r.push(w,C,E)}this.setIndex(r),this.setAttribute("position",new Dt(o,3)),this.setAttribute("uv",new Dt(a,2)),this.setAttribute("normal",new Dt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var De=class i extends Kt{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,f=t/a,d=e/l,u=[],m=[],_=[],g=[];for(let p=0;p<h;p++){let x=p*d-o;for(let S=0;S<c;S++){let y=S*f-r;m.push(y,-x,0),_.push(0,0,1),g.push(S/a),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let x=0;x<a;x++){let S=x+c*p,y=x+c*(p+1),v=x+1+c*(p+1),E=x+1+c*p;u.push(S,y,E),u.push(y,v,E)}this.setIndex(u),this.setAttribute("position",new Dt(m,3)),this.setAttribute("normal",new Dt(_,3)),this.setAttribute("uv",new Dt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var Fr=class i extends Kt{constructor(t=new ni([new $(0,.5),new $(-.5,-.5),new $(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new Dt(s,3)),this.setAttribute("normal",new Dt(r,3)),this.setAttribute("uv",new Dt(o,2));function c(h){let f=s.length/3,d=h.extractPoints(e),u=d.shape,m=d.holes;Un.isClockWise(u)===!1&&(u=u.reverse());for(let g=0,p=m.length;g<p;g++){let x=m[g];Un.isClockWise(x)===!0&&(m[g]=x.reverse())}let _=Un.triangulateShape(u,m);for(let g=0,p=m.length;g<p;g++){let x=m[g];u=u.concat(x)}for(let g=0,p=u.length;g<p;g++){let x=u[g];s.push(x.x,x.y,0),r.push(0,0,1),o.push(x.x,x.y)}for(let g=0,p=_.length;g<p;g++){let x=_[g],S=x[0]+f,y=x[1]+f,v=x[2]+f;n.push(S,y,v),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return Kd(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];n.push(o)}return new i(n,t.curveSegments)}};function Kd(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var ze=class i extends Kt{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],f=new U,d=new U,u=[],m=[],_=[],g=[];for(let p=0;p<=n;p++){let x=[],S=p/n,y=0;p===0&&o===0?y=.5/e:p===n&&l===Math.PI&&(y=-.5/e);for(let v=0;v<=e;v++){let E=v/e;f.x=-t*Math.cos(s+E*r)*Math.sin(o+S*a),f.y=t*Math.cos(o+S*a),f.z=t*Math.sin(s+E*r)*Math.sin(o+S*a),m.push(f.x,f.y,f.z),d.copy(f).normalize(),_.push(d.x,d.y,d.z),g.push(E+y,1-S),x.push(c++)}h.push(x)}for(let p=0;p<n;p++)for(let x=0;x<e;x++){let S=h[p][x+1],y=h[p][x],v=h[p+1][x],E=h[p+1][x+1];(p!==0||o>0)&&u.push(S,y,E),(p!==n-1||l<Math.PI)&&u.push(y,v,E)}this.setIndex(u),this.setAttribute("position",new Dt(m,3)),this.setAttribute("normal",new Dt(_,3)),this.setAttribute("uv",new Dt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var zn=class i extends Kt{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],l=[],c=[],h=new U,f=new U,d=new U;for(let u=0;u<=n;u++)for(let m=0;m<=s;m++){let _=m/s*r,g=u/n*Math.PI*2;f.x=(t+e*Math.cos(g))*Math.cos(_),f.y=(t+e*Math.cos(g))*Math.sin(_),f.z=e*Math.sin(g),a.push(f.x,f.y,f.z),h.x=t*Math.cos(_),h.y=t*Math.sin(_),d.subVectors(f,h).normalize(),l.push(d.x,d.y,d.z),c.push(m/s),c.push(u/n)}for(let u=1;u<=n;u++)for(let m=1;m<=s;m++){let _=(s+1)*u+m-1,g=(s+1)*(u-1)+m-1,p=(s+1)*(u-1)+m,x=(s+1)*u+m;o.push(_,g,x),o.push(g,p,x)}this.setIndex(o),this.setAttribute("position",new Dt(a,3)),this.setAttribute("normal",new Dt(l,3)),this.setAttribute("uv",new Dt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var Fs=class i extends Kt{constructor(t=new Pr(new U(-1,-1,0),new U(-1,1,0),new U(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new U,l=new U,c=new $,h=new U,f=[],d=[],u=[],m=[];_(),this.setIndex(m),this.setAttribute("position",new Dt(f,3)),this.setAttribute("normal",new Dt(d,3)),this.setAttribute("uv",new Dt(u,2));function _(){for(let S=0;S<e;S++)g(S);g(r===!1?e:0),x(),p()}function g(S){h=t.getPointAt(S/e,h);let y=o.normals[S],v=o.binormals[S];for(let E=0;E<=s;E++){let w=E/s*Math.PI*2,C=Math.sin(w),b=-Math.cos(w);l.x=b*y.x+C*v.x,l.y=b*y.y+C*v.y,l.z=b*y.z+C*v.z,l.normalize(),d.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,f.push(a.x,a.y,a.z)}}function p(){for(let S=1;S<=e;S++)for(let y=1;y<=s;y++){let v=(s+1)*(S-1)+(y-1),E=(s+1)*S+(y-1),w=(s+1)*S+y,C=(s+1)*(S-1)+y;m.push(v,E,C),m.push(E,w,C)}}function x(){for(let S=0;S<=e;S++)for(let y=0;y<=s;y++)c.x=S/e,c.y=y/s,u.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new Jo[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var se=class extends An{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new rt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new rt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=sl,this.normalScale=new $(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xe,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var ke=class extends An{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new rt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new rt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=sl,this.normalScale=new $(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xe,this.combine=xa,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Qo=class extends An{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=lu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ko=class extends An{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Lo(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function tp(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var qi=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},ta=class extends qi{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Yl,endingEnd:Yl}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Zl:r=t,a=2*e-n;break;case $l:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Zl:o=t,l=2*n-e;break;case $l:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,f=this._offsetNext,d=this._weightPrev,u=this._weightNext,m=(n-e)/(s-e),_=m*m,g=_*m,p=-d*g+2*d*_-d*m,x=(1+d)*g+(-1.5-2*d)*_+(-.5+d)*m+1,S=(-1-u)*g+(1.5+u)*_+.5*m,y=u*g-u*_;for(let v=0;v!==a;++v)r[v]=p*o[h+v]+x*o[c+v]+S*o[l+v]+y*o[f+v];return r}},ea=class extends qi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(n-e)/(s-e),f=1-h;for(let d=0;d!==a;++d)r[d]=o[c+d]*f+o[l+d]*h;return r}},na=class extends qi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},hn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Lo(e,this.TimeBufferType),this.values=Lo(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Lo(t.times,Array),values:Lo(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new na(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ea(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ta(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case pr:e=this.InterpolantFactoryMethodDiscrete;break;case Bo:e=this.InterpolantFactoryMethodLinear;break;case Uo:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return pr;case this.InterpolantFactoryMethodLinear:return Bo;case this.InterpolantFactoryMethodSmooth:return Uo}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&tp(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Uo,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let f=a*n,d=f-n,u=f+n;for(let m=0;m!==n;++m){let _=e[f+m];if(_!==e[d+m]||_!==e[u+m]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let f=a*n,d=o*n;for(let u=0;u!==n;++u)e[d+u]=e[f+u]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};hn.prototype.ValueTypeName="";hn.prototype.TimeBufferType=Float32Array;hn.prototype.ValueBufferType=Float32Array;hn.prototype.DefaultInterpolation=Bo;var bi=class extends hn{constructor(t,e,n){super(t,e,n)}};bi.prototype.ValueTypeName="bool";bi.prototype.ValueBufferType=Array;bi.prototype.DefaultInterpolation=pr;bi.prototype.InterpolantFactoryMethodLinear=void 0;bi.prototype.InterpolantFactoryMethodSmooth=void 0;var ia=class extends hn{constructor(t,e,n,s){super(t,e,n,s)}};ia.prototype.ValueTypeName="color";var sa=class extends hn{constructor(t,e,n,s){super(t,e,n,s)}};sa.prototype.ValueTypeName="number";var ra=class extends qi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)We.slerpFlat(r,0,o,c-a,o,c,l);return r}},Or=class extends hn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new ra(this.times,this.values,this.getValueSize(),t)}};Or.prototype.ValueTypeName="quaternion";Or.prototype.InterpolantFactoryMethodSmooth=void 0;var Si=class extends hn{constructor(t,e,n){super(t,e,n)}};Si.prototype.ValueTypeName="string";Si.prototype.ValueBufferType=Array;Si.prototype.DefaultInterpolation=pr;Si.prototype.InterpolantFactoryMethodLinear=void 0;Si.prototype.InterpolantFactoryMethodSmooth=void 0;var oa=class extends hn{constructor(t,e,n,s){super(t,e,n,s)}};oa.prototype.ValueTypeName="vector";var aa=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,d=c.length;f<d;f+=2){let u=c[f],m=c[f+1];if(u.global&&(u.lastIndex=0),u.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Au=new aa,la=class{constructor(t){this.manager=t!==void 0?t:Au,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};la.DEFAULT_MATERIAL_NAME="__DEFAULT";var Yi=class extends xe{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new rt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Br=class extends Yi{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(xe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new rt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Xl=new $t,Rh=new U,Ch=new U,zr=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new $(512,512),this.mapType=Cn,this.map=null,this.mapPass=null,this.matrix=new $t,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ds,this._frameExtents=new $(1,1),this._viewportCount=1,this._viewports=[new le(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Rh.setFromMatrixPosition(t.matrixWorld),e.position.copy(Rh),Ch.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Ch),e.updateMatrixWorld(),Xl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Xl,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Xl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},ec=class extends zr{constructor(){super(new Be(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){let e=this.camera,n=Hi*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=t.distance||e.far;(n!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}},kr=class extends Yi{constructor(t,e,n=0,s=Math.PI/3,r=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(xe.DEFAULT_UP),this.updateMatrix(),this.target=new xe,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new ec}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}},Ph=new $t,lr=new U,ql=new U,nc=class extends zr{constructor(){super(new Be(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new $(4,2),this._viewportCount=6,this._viewports=[new le(2,1,1,1),new le(0,1,1,1),new le(3,1,1,1),new le(1,1,1,1),new le(3,0,1,1),new le(1,0,1,1)],this._cubeDirections=[new U(1,0,0),new U(-1,0,0),new U(0,0,1),new U(0,0,-1),new U(0,1,0),new U(0,-1,0)],this._cubeUps=[new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,0,1),new U(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),lr.setFromMatrixPosition(t.matrixWorld),n.position.copy(lr),ql.copy(n.position),ql.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(ql),n.updateMatrixWorld(),s.makeTranslation(-lr.x,-lr.y,-lr.z),Ph.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ph,n.coordinateSystem,n.reversedDepth)}},ii=class extends Yi{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new nc}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},Hr=class extends Mr{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},ic=class extends zr{constructor(){super(new Hr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Vr=class extends Yi{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(xe.DEFAULT_UP),this.updateMatrix(),this.target=new xe,this.shadow=new ic}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var ca=class extends Be{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var Tc="\\[\\]\\.:\\/",ep=new RegExp("["+Tc+"]","g"),wc="[^"+Tc+"]",np="[^"+Tc.replace("\\.","")+"]",ip=/((?:WC+[\/:])*)/.source.replace("WC",wc),sp=/(WCOD+)?/.source.replace("WCOD",np),rp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",wc),op=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",wc),ap=new RegExp("^"+ip+sp+rp+op+"$"),lp=["material","materials","bones","map"],sc=class{constructor(t,e,n){let s=n||ge.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ge=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(ep,"")}static parseTrackName(t){let e=ap.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);lp.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ge.Composite=sc;ge.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ge.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ge.prototype.GetterByBindingType=[ge.prototype._getValue_direct,ge.prototype._getValue_array,ge.prototype._getValue_arrayElement,ge.prototype._getValue_toArray];ge.prototype.SetterByBindingTypeAndVersioning=[[ge.prototype._setValue_direct,ge.prototype._setValue_direct_setNeedsUpdate,ge.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ge.prototype._setValue_array,ge.prototype._setValue_array_setNeedsUpdate,ge.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ge.prototype._setValue_arrayElement,ge.prototype._setValue_arrayElement_setNeedsUpdate,ge.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ge.prototype._setValue_fromArray,ge.prototype._setValue_fromArray_setNeedsUpdate,ge.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Mx=new Float32Array(1);var Ih=new $t,Gr=class{constructor(t,e,n=0,s=1/0){this.ray=new xi(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Rs,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Ih.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Ih),this}intersectObject(t,e=!0,n=[]){return rc(t,this,n,e),n.sort(Dh),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)rc(t[s],this,n,e);return n.sort(Dh),n}};function Dh(i,t){return i.distance-t.distance}function rc(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)rc(r[o],t,e,!0)}}var Os=class{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Yt(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(Yt(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Wr=class extends On{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){if(t===void 0){console.warn("THREE.Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function Ac(i,t,e,n){let s=cp(n);switch(e){case mc:return i*t;case wa:return i*t/s.components*s.byteLength;case Aa:return i*t/s.components*s.byteLength;case _c:return i*t*2/s.components*s.byteLength;case Ra:return i*t*2/s.components*s.byteLength;case gc:return i*t*3/s.components*s.byteLength;case _n:return i*t*4/s.components*s.byteLength;case Ca:return i*t*4/s.components*s.byteLength;case Yr:case Zr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case $r:case Jr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ia:case La:return Math.max(i,16)*Math.max(t,8)/4;case Pa:case Da:return Math.max(i,8)*Math.max(t,8)/2;case Ua:case Na:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Fa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Oa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ba:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case za:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case ka:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Ha:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Va:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Ga:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Wa:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Xa:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case qa:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Ya:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Za:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case $a:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Ja:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case ja:case Qa:case Ka:return Math.ceil(i/4)*Math.ceil(t/4)*16;case tl:case el:return Math.ceil(i/4)*Math.ceil(t/4)*8;case nl:case il:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function cp(i){switch(i){case Cn:case uc:return{byteLength:1,components:1};case Bs:case fc:case zs:return{byteLength:2,components:1};case Ea:case Ta:return{byteLength:2,components:4};case Ai:case Sa:case Pn:return{byteLength:4,components:1};case dc:case pc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function ju(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function pp(i){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,f=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,h),a.onUploadCallback();let u;if(c instanceof Float32Array)u=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)u=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?u=i.HALF_FLOAT:u=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)u=i.SHORT;else if(c instanceof Uint32Array)u=i.UNSIGNED_INT;else if(c instanceof Int32Array)u=i.INT;else if(c instanceof Int8Array)u=i.BYTE;else if(c instanceof Uint8Array)u=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)u=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:u,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,l,c){let h=l.array,f=l.updateRanges;if(i.bindBuffer(c,a),f.length===0)i.bufferSubData(c,0,h);else{f.sort((u,m)=>u.start-m.start);let d=0;for(let u=1;u<f.length;u++){let m=f[d],_=f[u];_.start<=m.start+m.count+1?m.count=Math.max(m.count,_.start+_.count-m.start):(++d,f[d]=_)}f.length=d+1;for(let u=0,m=f.length;u<m;u++){let _=f[u];i.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var mp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,gp=`#ifdef USE_ALPHAHASH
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
#endif`,_p=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,xp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,yp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,vp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Mp=`#ifdef USE_AOMAP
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
#endif`,bp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Sp=`#ifdef USE_BATCHING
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
#endif`,Ep=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Tp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,wp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ap=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Rp=`#ifdef USE_IRIDESCENCE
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
#endif`,Cp=`#ifdef USE_BUMPMAP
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
#endif`,Pp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ip=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Dp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Lp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Up=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Np=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Fp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Op=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Bp=`#define PI 3.141592653589793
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
} // validated`,zp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,kp=`vec3 transformedNormal = objectNormal;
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
#endif`,Hp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Vp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Gp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Wp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Xp="gl_FragColor = linearToOutputTexel( gl_FragColor );",qp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Yp=`#ifdef USE_ENVMAP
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
#endif`,Zp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,$p=`#ifdef USE_ENVMAP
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
#endif`,Jp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,jp=`#ifdef USE_ENVMAP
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
#endif`,Qp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Kp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,tm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,em=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,nm=`#ifdef USE_GRADIENTMAP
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
}`,im=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,sm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,rm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,om=`uniform bool receiveShadow;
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
#endif`,am=`#ifdef USE_ENVMAP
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
#endif`,lm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,cm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,hm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,um=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,fm=`PhysicalMaterial material;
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
#endif`,dm=`struct PhysicalMaterial {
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
}`,pm=`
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
#endif`,mm=`#if defined( RE_IndirectDiffuse )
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
#endif`,gm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,_m=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,xm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ym=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,vm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Mm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,bm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Sm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Em=`#if defined( USE_POINTS_UV )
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
#endif`,Tm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,wm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Am=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Rm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Cm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Pm=`#ifdef USE_MORPHTARGETS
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
#endif`,Im=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Dm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Lm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Um=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Nm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Fm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Om=`#ifdef USE_NORMALMAP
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
#endif`,Bm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,zm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,km=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Hm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Vm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Gm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Wm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Xm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,qm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ym=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Zm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,$m=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Jm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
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
#endif`,jm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Qm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Km=`float getShadowMask() {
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
}`,t0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,e0=`#ifdef USE_SKINNING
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
#endif`,n0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,i0=`#ifdef USE_SKINNING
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
#endif`,s0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,r0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,o0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,a0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,l0=`#ifdef USE_TRANSMISSION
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
#endif`,c0=`#ifdef USE_TRANSMISSION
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
#endif`,h0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,u0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,f0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,d0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,p0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,m0=`uniform sampler2D t2D;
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
}`,g0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,x0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,y0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,v0=`#include <common>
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
}`,M0=`#if DEPTH_PACKING == 3200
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,b0=`#define DISTANCE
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
}`,S0=`#define DISTANCE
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
}`,E0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,T0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,w0=`uniform float scale;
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
}`,A0=`uniform vec3 diffuse;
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
}`,R0=`#include <common>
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
}`,C0=`uniform vec3 diffuse;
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
}`,P0=`#define LAMBERT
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
}`,I0=`#define LAMBERT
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
}`,D0=`#define MATCAP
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
}`,L0=`#define MATCAP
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
}`,U0=`#define NORMAL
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
}`,N0=`#define NORMAL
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
}`,F0=`#define PHONG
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
}`,O0=`#define PHONG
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
}`,B0=`#define STANDARD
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
}`,z0=`#define STANDARD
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
}`,k0=`#define TOON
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
}`,H0=`#define TOON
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
}`,V0=`uniform float size;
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
}`,G0=`uniform vec3 diffuse;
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
}`,W0=`#include <common>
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
}`,X0=`uniform vec3 color;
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
}`,q0=`uniform float rotation;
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
}`,Y0=`uniform vec3 diffuse;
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
}`,Gt={alphahash_fragment:mp,alphahash_pars_fragment:gp,alphamap_fragment:_p,alphamap_pars_fragment:xp,alphatest_fragment:yp,alphatest_pars_fragment:vp,aomap_fragment:Mp,aomap_pars_fragment:bp,batching_pars_vertex:Sp,batching_vertex:Ep,begin_vertex:Tp,beginnormal_vertex:wp,bsdfs:Ap,iridescence_fragment:Rp,bumpmap_pars_fragment:Cp,clipping_planes_fragment:Pp,clipping_planes_pars_fragment:Ip,clipping_planes_pars_vertex:Dp,clipping_planes_vertex:Lp,color_fragment:Up,color_pars_fragment:Np,color_pars_vertex:Fp,color_vertex:Op,common:Bp,cube_uv_reflection_fragment:zp,defaultnormal_vertex:kp,displacementmap_pars_vertex:Hp,displacementmap_vertex:Vp,emissivemap_fragment:Gp,emissivemap_pars_fragment:Wp,colorspace_fragment:Xp,colorspace_pars_fragment:qp,envmap_fragment:Yp,envmap_common_pars_fragment:Zp,envmap_pars_fragment:$p,envmap_pars_vertex:Jp,envmap_physical_pars_fragment:am,envmap_vertex:jp,fog_vertex:Qp,fog_pars_vertex:Kp,fog_fragment:tm,fog_pars_fragment:em,gradientmap_pars_fragment:nm,lightmap_pars_fragment:im,lights_lambert_fragment:sm,lights_lambert_pars_fragment:rm,lights_pars_begin:om,lights_toon_fragment:lm,lights_toon_pars_fragment:cm,lights_phong_fragment:hm,lights_phong_pars_fragment:um,lights_physical_fragment:fm,lights_physical_pars_fragment:dm,lights_fragment_begin:pm,lights_fragment_maps:mm,lights_fragment_end:gm,logdepthbuf_fragment:_m,logdepthbuf_pars_fragment:xm,logdepthbuf_pars_vertex:ym,logdepthbuf_vertex:vm,map_fragment:Mm,map_pars_fragment:bm,map_particle_fragment:Sm,map_particle_pars_fragment:Em,metalnessmap_fragment:Tm,metalnessmap_pars_fragment:wm,morphinstance_vertex:Am,morphcolor_vertex:Rm,morphnormal_vertex:Cm,morphtarget_pars_vertex:Pm,morphtarget_vertex:Im,normal_fragment_begin:Dm,normal_fragment_maps:Lm,normal_pars_fragment:Um,normal_pars_vertex:Nm,normal_vertex:Fm,normalmap_pars_fragment:Om,clearcoat_normal_fragment_begin:Bm,clearcoat_normal_fragment_maps:zm,clearcoat_pars_fragment:km,iridescence_pars_fragment:Hm,opaque_fragment:Vm,packing:Gm,premultiplied_alpha_fragment:Wm,project_vertex:Xm,dithering_fragment:qm,dithering_pars_fragment:Ym,roughnessmap_fragment:Zm,roughnessmap_pars_fragment:$m,shadowmap_pars_fragment:Jm,shadowmap_pars_vertex:jm,shadowmap_vertex:Qm,shadowmask_pars_fragment:Km,skinbase_vertex:t0,skinning_pars_vertex:e0,skinning_vertex:n0,skinnormal_vertex:i0,specularmap_fragment:s0,specularmap_pars_fragment:r0,tonemapping_fragment:o0,tonemapping_pars_fragment:a0,transmission_fragment:l0,transmission_pars_fragment:c0,uv_pars_fragment:h0,uv_pars_vertex:u0,uv_vertex:f0,worldpos_vertex:d0,background_vert:p0,background_frag:m0,backgroundCube_vert:g0,backgroundCube_frag:_0,cube_vert:x0,cube_frag:y0,depth_vert:v0,depth_frag:M0,distanceRGBA_vert:b0,distanceRGBA_frag:S0,equirect_vert:E0,equirect_frag:T0,linedashed_vert:w0,linedashed_frag:A0,meshbasic_vert:R0,meshbasic_frag:C0,meshlambert_vert:P0,meshlambert_frag:I0,meshmatcap_vert:D0,meshmatcap_frag:L0,meshnormal_vert:U0,meshnormal_frag:N0,meshphong_vert:F0,meshphong_frag:O0,meshphysical_vert:B0,meshphysical_frag:z0,meshtoon_vert:k0,meshtoon_frag:H0,points_vert:V0,points_frag:G0,shadow_vert:W0,shadow_frag:X0,sprite_vert:q0,sprite_frag:Y0},gt={common:{diffuse:{value:new rt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Xt},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Xt}},envmap:{envMap:{value:null},envMapRotation:{value:new Xt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Xt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Xt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Xt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Xt},normalScale:{value:new $(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Xt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Xt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Xt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Xt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new rt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new rt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0},uvTransform:{value:new Xt}},sprite:{diffuse:{value:new rt(16777215)},opacity:{value:1},center:{value:new $(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Xt},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0}}},Hn={basic:{uniforms:Ye([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.fog]),vertexShader:Gt.meshbasic_vert,fragmentShader:Gt.meshbasic_frag},lambert:{uniforms:Ye([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,gt.lights,{emissive:{value:new rt(0)}}]),vertexShader:Gt.meshlambert_vert,fragmentShader:Gt.meshlambert_frag},phong:{uniforms:Ye([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,gt.lights,{emissive:{value:new rt(0)},specular:{value:new rt(1118481)},shininess:{value:30}}]),vertexShader:Gt.meshphong_vert,fragmentShader:Gt.meshphong_frag},standard:{uniforms:Ye([gt.common,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.roughnessmap,gt.metalnessmap,gt.fog,gt.lights,{emissive:{value:new rt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Gt.meshphysical_vert,fragmentShader:Gt.meshphysical_frag},toon:{uniforms:Ye([gt.common,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.gradientmap,gt.fog,gt.lights,{emissive:{value:new rt(0)}}]),vertexShader:Gt.meshtoon_vert,fragmentShader:Gt.meshtoon_frag},matcap:{uniforms:Ye([gt.common,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,{matcap:{value:null}}]),vertexShader:Gt.meshmatcap_vert,fragmentShader:Gt.meshmatcap_frag},points:{uniforms:Ye([gt.points,gt.fog]),vertexShader:Gt.points_vert,fragmentShader:Gt.points_frag},dashed:{uniforms:Ye([gt.common,gt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Gt.linedashed_vert,fragmentShader:Gt.linedashed_frag},depth:{uniforms:Ye([gt.common,gt.displacementmap]),vertexShader:Gt.depth_vert,fragmentShader:Gt.depth_frag},normal:{uniforms:Ye([gt.common,gt.bumpmap,gt.normalmap,gt.displacementmap,{opacity:{value:1}}]),vertexShader:Gt.meshnormal_vert,fragmentShader:Gt.meshnormal_frag},sprite:{uniforms:Ye([gt.sprite,gt.fog]),vertexShader:Gt.sprite_vert,fragmentShader:Gt.sprite_frag},background:{uniforms:{uvTransform:{value:new Xt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Gt.background_vert,fragmentShader:Gt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Xt}},vertexShader:Gt.backgroundCube_vert,fragmentShader:Gt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Gt.cube_vert,fragmentShader:Gt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Gt.equirect_vert,fragmentShader:Gt.equirect_frag},distanceRGBA:{uniforms:Ye([gt.common,gt.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Gt.distanceRGBA_vert,fragmentShader:Gt.distanceRGBA_frag},shadow:{uniforms:Ye([gt.lights,gt.fog,{color:{value:new rt(0)},opacity:{value:1}}]),vertexShader:Gt.shadow_vert,fragmentShader:Gt.shadow_frag}};Hn.physical={uniforms:Ye([Hn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Xt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Xt},clearcoatNormalScale:{value:new $(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Xt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Xt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Xt},sheen:{value:0},sheenColor:{value:new rt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Xt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Xt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Xt},transmissionSamplerSize:{value:new $},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Xt},attenuationDistance:{value:0},attenuationColor:{value:new rt(0)},specularColor:{value:new rt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Xt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Xt},anisotropyVector:{value:new $},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Xt}}]),vertexShader:Gt.meshphysical_vert,fragmentShader:Gt.meshphysical_frag};var rl={r:0,b:0,g:0},ji=new Xe,Z0=new $t;function $0(i,t,e,n,s,r,o){let a=new rt(0),l=r===!0?0:1,c,h,f=null,d=0,u=null;function m(S){let y=S.isScene===!0?S.background:null;return y&&y.isTexture&&(y=(S.backgroundBlurriness>0?e:t).get(y)),y}function _(S){let y=!1,v=m(S);v===null?p(a,l):v&&v.isColor&&(p(v,1),y=!0);let E=i.xr.getEnvironmentBlendMode();E==="additive"?n.buffers.color.setClear(0,0,0,1,o):E==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(S,y){let v=m(y);v&&(v.isCubeTexture||v.mapping===Xr)?(h===void 0&&(h=new Et(new Qt(1,1,1),new qe({name:"BackgroundCubeMaterial",uniforms:Ji(Hn.backgroundCube.uniforms),vertexShader:Hn.backgroundCube.vertexShader,fragmentShader:Hn.backgroundCube.fragmentShader,side:Pe,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(E,w,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),ji.copy(y.backgroundRotation),ji.x*=-1,ji.y*=-1,ji.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(ji.y*=-1,ji.z*=-1),h.material.uniforms.envMap.value=v,h.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Z0.makeRotationFromEuler(ji)),h.material.toneMapped=te.getTransfer(v.colorSpace)!==ce,(f!==v||d!==v.version||u!==i.toneMapping)&&(h.material.needsUpdate=!0,f=v,d=v.version,u=i.toneMapping),h.layers.enableAll(),S.unshift(h,h.geometry,h.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new Et(new De(2,2),new qe({name:"BackgroundMaterial",uniforms:Ji(Hn.background.uniforms),vertexShader:Hn.background.vertexShader,fragmentShader:Hn.background.fragmentShader,side:Tn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=te.getTransfer(v.colorSpace)!==ce,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(f!==v||d!==v.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,f=v,d=v.version,u=i.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null))}function p(S,y){S.getRGB(rl,Sc(i)),n.buffers.color.setClear(rl.r,rl.g,rl.b,y,o)}function x(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(S,y=1){a.set(S),l=y,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(S){l=S,p(a,l)},render:_,addToRenderList:g,dispose:x}}function J0(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(M,T,A,P,D){let F=!1,O=f(P,A,T);r!==O&&(r=O,c(r.object)),F=u(M,P,A,D),F&&m(M,P,A,D),D!==null&&t.update(D,i.ELEMENT_ARRAY_BUFFER),(F||o)&&(o=!1,y(M,T,A,P),D!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(D).buffer))}function l(){return i.createVertexArray()}function c(M){return i.bindVertexArray(M)}function h(M){return i.deleteVertexArray(M)}function f(M,T,A){let P=A.wireframe===!0,D=n[M.id];D===void 0&&(D={},n[M.id]=D);let F=D[T.id];F===void 0&&(F={},D[T.id]=F);let O=F[P];return O===void 0&&(O=d(l()),F[P]=O),O}function d(M){let T=[],A=[],P=[];for(let D=0;D<e;D++)T[D]=0,A[D]=0,P[D]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:T,enabledAttributes:A,attributeDivisors:P,object:M,attributes:{},index:null}}function u(M,T,A,P){let D=r.attributes,F=T.attributes,O=0,W=A.getAttributes();for(let V in W)if(W[V].location>=0){let nt=D[V],mt=F[V];if(mt===void 0&&(V==="instanceMatrix"&&M.instanceMatrix&&(mt=M.instanceMatrix),V==="instanceColor"&&M.instanceColor&&(mt=M.instanceColor)),nt===void 0||nt.attribute!==mt||mt&&nt.data!==mt.data)return!0;O++}return r.attributesNum!==O||r.index!==P}function m(M,T,A,P){let D={},F=T.attributes,O=0,W=A.getAttributes();for(let V in W)if(W[V].location>=0){let nt=F[V];nt===void 0&&(V==="instanceMatrix"&&M.instanceMatrix&&(nt=M.instanceMatrix),V==="instanceColor"&&M.instanceColor&&(nt=M.instanceColor));let mt={};mt.attribute=nt,nt&&nt.data&&(mt.data=nt.data),D[V]=mt,O++}r.attributes=D,r.attributesNum=O,r.index=P}function _(){let M=r.newAttributes;for(let T=0,A=M.length;T<A;T++)M[T]=0}function g(M){p(M,0)}function p(M,T){let A=r.newAttributes,P=r.enabledAttributes,D=r.attributeDivisors;A[M]=1,P[M]===0&&(i.enableVertexAttribArray(M),P[M]=1),D[M]!==T&&(i.vertexAttribDivisor(M,T),D[M]=T)}function x(){let M=r.newAttributes,T=r.enabledAttributes;for(let A=0,P=T.length;A<P;A++)T[A]!==M[A]&&(i.disableVertexAttribArray(A),T[A]=0)}function S(M,T,A,P,D,F,O){O===!0?i.vertexAttribIPointer(M,T,A,D,F):i.vertexAttribPointer(M,T,A,P,D,F)}function y(M,T,A,P){_();let D=P.attributes,F=A.getAttributes(),O=T.defaultAttributeValues;for(let W in F){let V=F[W];if(V.location>=0){let st=D[W];if(st===void 0&&(W==="instanceMatrix"&&M.instanceMatrix&&(st=M.instanceMatrix),W==="instanceColor"&&M.instanceColor&&(st=M.instanceColor)),st!==void 0){let nt=st.normalized,mt=st.itemSize,It=t.get(st);if(It===void 0)continue;let Bt=It.buffer,Jt=It.type,Wt=It.bytesPerElement,Z=Jt===i.INT||Jt===i.UNSIGNED_INT||st.gpuType===Sa;if(st.isInterleavedBufferAttribute){let tt=st.data,_t=tt.stride,Tt=st.offset;if(tt.isInstancedInterleavedBuffer){for(let Mt=0;Mt<V.locationSize;Mt++)p(V.location+Mt,tt.meshPerAttribute);M.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=tt.meshPerAttribute*tt.count)}else for(let Mt=0;Mt<V.locationSize;Mt++)g(V.location+Mt);i.bindBuffer(i.ARRAY_BUFFER,Bt);for(let Mt=0;Mt<V.locationSize;Mt++)S(V.location+Mt,mt/V.locationSize,Jt,nt,_t*Wt,(Tt+mt/V.locationSize*Mt)*Wt,Z)}else{if(st.isInstancedBufferAttribute){for(let tt=0;tt<V.locationSize;tt++)p(V.location+tt,st.meshPerAttribute);M.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=st.meshPerAttribute*st.count)}else for(let tt=0;tt<V.locationSize;tt++)g(V.location+tt);i.bindBuffer(i.ARRAY_BUFFER,Bt);for(let tt=0;tt<V.locationSize;tt++)S(V.location+tt,mt/V.locationSize,Jt,nt,mt*Wt,mt/V.locationSize*tt*Wt,Z)}}else if(O!==void 0){let nt=O[W];if(nt!==void 0)switch(nt.length){case 2:i.vertexAttrib2fv(V.location,nt);break;case 3:i.vertexAttrib3fv(V.location,nt);break;case 4:i.vertexAttrib4fv(V.location,nt);break;default:i.vertexAttrib1fv(V.location,nt)}}}}x()}function v(){C();for(let M in n){let T=n[M];for(let A in T){let P=T[A];for(let D in P)h(P[D].object),delete P[D];delete T[A]}delete n[M]}}function E(M){if(n[M.id]===void 0)return;let T=n[M.id];for(let A in T){let P=T[A];for(let D in P)h(P[D].object),delete P[D];delete T[A]}delete n[M.id]}function w(M){for(let T in n){let A=n[T];if(A[M.id]===void 0)continue;let P=A[M.id];for(let D in P)h(P[D].object),delete P[D];delete A[M.id]}}function C(){b(),o=!0,r!==s&&(r=s,c(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:C,resetDefaultState:b,dispose:v,releaseStatesOfGeometry:E,releaseStatesOfProgram:w,initAttributes:_,enableAttribute:g,disableUnusedAttributes:x}}function j0(i,t,e){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function o(c,h,f){f!==0&&(i.drawArraysInstanced(n,c,h,f),e.update(h,n,f))}function a(c,h,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,f);let u=0;for(let m=0;m<f;m++)u+=h[m];e.update(u,n,1)}function l(c,h,f,d){if(f===0)return;let u=t.get("WEBGL_multi_draw");if(u===null)for(let m=0;m<c.length;m++)o(c[m],h[m],d[m]);else{u.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,f);let m=0;for(let _=0;_<f;_++)m+=h[_]*d[_];e.update(m,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Q0(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let w=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(w){return!(w!==_n&&n.convert(w)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(w){let C=w===zs&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(w!==Cn&&n.convert(w)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==Pn&&!C)}function l(w){if(w==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=e.logarithmicDepthBuffer===!0,d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),v=m>0,E=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:u,maxVertexTextures:m,maxTextureSize:_,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:x,maxVaryings:S,maxFragmentUniforms:y,vertexTextures:v,maxSamples:E}}function K0(i){let t=this,e=null,n=0,s=!1,r=!1,o=new Ke,a=new Xt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){let u=f.length!==0||d||n!==0||s;return s=d,n=f.length,u},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,d){e=h(f,d,0)},this.setState=function(f,d,u){let m=f.clippingPlanes,_=f.clipIntersection,g=f.clipShadows,p=i.get(f);if(!s||m===null||m.length===0||r&&!g)r?h(null):c();else{let x=r?0:n,S=x*4,y=p.clippingState||null;l.value=y,y=h(m,d,S,u);for(let v=0;v!==S;++v)y[v]=e[v];p.clippingState=y,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,d,u,m){let _=f!==null?f.length:0,g=null;if(_!==0){if(g=l.value,m!==!0||g===null){let p=u+_*4,x=d.matrixWorldInverse;a.getNormalMatrix(x),(g===null||g.length<p)&&(g=new Float32Array(p));for(let S=0,y=u;S!==_;++S,y+=4)o.copy(f[S]).applyMatrix4(x,a),o.normal.toArray(g,y),g[y+3]=o.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,g}}function tg(i){let t=new WeakMap;function e(o,a){return a===va?o.mapping=Zi:a===Ma&&(o.mapping=$i),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===va||a===Ma)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Wo(l.height);return c.fromEquirectangularTexture(i,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var Gs=4,Ru=[.125,.215,.35,.446,.526,.582],ts=20,Rc=new Hr,Cu=new rt,Cc=null,Pc=0,Ic=0,Dc=!1,Ki=(1+Math.sqrt(5))/2,Vs=1/Ki,Pu=[new U(-Ki,Vs,0),new U(Ki,Vs,0),new U(-Vs,0,Ki),new U(Vs,0,Ki),new U(0,Ki,-Vs),new U(0,Ki,Vs),new U(-1,1,-1),new U(1,1,-1),new U(-1,1,1),new U(1,1,1)],eg=new U,es=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=eg}=r;Cc=this._renderer.getRenderTarget(),Pc=this._renderer.getActiveCubeFace(),Ic=this._renderer.getActiveMipmapLevel(),Dc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,s,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Lu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Du(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Cc,Pc,Ic),this._renderer.xr.enabled=Dc,t.scissorTest=!1,ol(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Zi||t.mapping===$i?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Cc=this._renderer.getRenderTarget(),Pc=this._renderer.getActiveCubeFace(),Ic=this._renderer.getActiveMipmapLevel(),Dc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:wn,minFilter:wn,generateMipmaps:!1,type:zs,format:_n,colorSpace:ki,depthBuffer:!1},s=Iu(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Iu(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=ng(r)),this._blurMaterial=ig(r,t,e)}return s}_compileMaterial(t){let e=new Et(this._lodPlanes[0],t);this._renderer.compile(e,Rc)}_sceneToCubeUV(t,e,n,s,r){let l=new Be(90,1,e,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],f=this._renderer,d=f.autoClear,u=f.toneMapping;f.getClearColor(Cu),f.toneMapping=ri,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(s),f.clearDepth(),f.setRenderTarget(null));let _=new Re({name:"PMREM.Background",side:Pe,depthWrite:!1,depthTest:!1}),g=new Et(new Qt,_),p=!1,x=t.background;x?x.isColor&&(_.color.copy(x),t.background=null,p=!0):(_.color.copy(Cu),p=!0);for(let S=0;S<6;S++){let y=S%3;y===0?(l.up.set(0,c[S],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[S],r.y,r.z)):y===1?(l.up.set(0,0,c[S]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[S],r.z)):(l.up.set(0,c[S],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[S]));let v=this._cubeSize;ol(s,y*v,S>2?v:0,v,v),f.setRenderTarget(s),p&&f.render(g,l),f.render(t,l)}g.geometry.dispose(),g.material.dispose(),f.toneMapping=u,f.autoClear=d,t.background=x}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===Zi||t.mapping===$i;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Lu()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Du());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Et(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;ol(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,Rc)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Pu[(s-r-1)%Pu.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,f=new Et(this._lodPlanes[s],c),d=c.uniforms,u=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*u):2*Math.PI/(2*ts-1),_=r/m,g=isFinite(r)?1+Math.floor(h*_):ts;g>ts&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${ts}`);let p=[],x=0;for(let w=0;w<ts;++w){let C=w/_,b=Math.exp(-C*C/2);p.push(b),w===0?x+=b:w<g&&(x+=2*b)}for(let w=0;w<p.length;w++)p[w]=p[w]/x;d.envMap.value=t.texture,d.samples.value=g,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:S}=this;d.dTheta.value=m,d.mipInt.value=S-n;let y=this._sizeLods[s],v=3*y*(s>S-Gs?s-S+Gs:0),E=4*(this._cubeSize-y);ol(e,v,E,3*y,2*y),l.setRenderTarget(e),l.render(f,Rc)}};function ng(i){let t=[],e=[],n=[],s=i,r=i-Gs+1+Ru.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>i-Gs?l=Ru[o-i+Gs-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,f=1+c,d=[h,h,f,h,f,f,h,h,f,f,h,f],u=6,m=6,_=3,g=2,p=1,x=new Float32Array(_*m*u),S=new Float32Array(g*m*u),y=new Float32Array(p*m*u);for(let E=0;E<u;E++){let w=E%3*2/3-1,C=E>2?0:-1,b=[w,C,0,w+2/3,C,0,w+2/3,C+1,0,w,C,0,w+2/3,C+1,0,w,C+1,0];x.set(b,_*m*E),S.set(d,g*m*E);let M=[E,E,E,E,E,E];y.set(M,p*m*E)}let v=new Kt;v.setAttribute("position",new Le(x,_)),v.setAttribute("uv",new Le(S,g)),v.setAttribute("faceIndex",new Le(y,p)),t.push(v),s>Gs&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Iu(i,t,e){let n=new Bn(i,t,e);return n.texture.mapping=Xr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ol(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function ig(i,t,e){let n=new Float32Array(ts),s=new U(0,1,0);return new qe({name:"SphericalGaussianBlur",defines:{n:ts,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Vc(),fragmentShader:`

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
		`,blending:si,depthTest:!1,depthWrite:!1})}function Du(){return new qe({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Vc(),fragmentShader:`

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
		`,blending:si,depthTest:!1,depthWrite:!1})}function Lu(){return new qe({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Vc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:si,depthTest:!1,depthWrite:!1})}function Vc(){return`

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
	`}function sg(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===va||l===Ma,h=l===Zi||l===$i;if(c||h){let f=t.get(a),d=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new es(i)),f=c?e.fromEquirectangular(a,f):e.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),f.texture;if(f!==void 0)return f.texture;{let u=a.image;return c&&u&&u.height>0||h&&u&&s(u)?(e===null&&(e=new es(i)),f=c?e.fromEquirectangular(a):e.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),a.addEventListener("dispose",r),f.texture):null}}}return a}function s(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function rg(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&ws("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function og(i,t,e,n){let s={},r=new WeakMap;function o(f){let d=f.target;d.index!==null&&t.remove(d.index);for(let m in d.attributes)t.remove(d.attributes[m]);d.removeEventListener("dispose",o),delete s[d.id];let u=r.get(d);u&&(t.remove(u),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(f,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,e.memory.geometries++),d}function l(f){let d=f.attributes;for(let u in d)t.update(d[u],i.ARRAY_BUFFER)}function c(f){let d=[],u=f.index,m=f.attributes.position,_=0;if(u!==null){let x=u.array;_=u.version;for(let S=0,y=x.length;S<y;S+=3){let v=x[S+0],E=x[S+1],w=x[S+2];d.push(v,E,E,w,w,v)}}else if(m!==void 0){let x=m.array;_=m.version;for(let S=0,y=x.length/3-1;S<y;S+=3){let v=S+0,E=S+1,w=S+2;d.push(v,E,E,w,w,v)}}else return;let g=new(bc(d)?vr:yr)(d,1);g.version=_;let p=r.get(f);p&&t.remove(p),r.set(f,g)}function h(f){let d=r.get(f);if(d){let u=f.index;u!==null&&d.version<u.version&&c(f)}else c(f);return r.get(f)}return{get:a,update:l,getWireframeAttribute:h}}function ag(i,t,e){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,u){i.drawElements(n,u,r,d*o),e.update(u,n,1)}function c(d,u,m){m!==0&&(i.drawElementsInstanced(n,u,r,d*o,m),e.update(u,n,m))}function h(d,u,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,d,0,m);let g=0;for(let p=0;p<m;p++)g+=u[p];e.update(g,n,1)}function f(d,u,m,_){if(m===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<d.length;p++)c(d[p]/o,u[p],_[p]);else{g.multiDrawElementsInstancedWEBGL(n,u,0,r,d,0,_,0,m);let p=0;for(let x=0;x<m;x++)p+=u[x]*_[x];e.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function lg(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function cg(i,t,e){let n=new WeakMap,s=new le;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==f){let b=function(){w.dispose(),n.delete(a),a.removeEventListener("dispose",b)};d!==void 0&&d.texture.dispose();let u=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],x=a.morphAttributes.color||[],S=0;u===!0&&(S=1),m===!0&&(S=2),_===!0&&(S=3);let y=a.attributes.position.count*S,v=1;y>t.maxTextureSize&&(v=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let E=new Float32Array(y*v*4*f),w=new xr(E,y,v,f);w.type=Pn,w.needsUpdate=!0;let C=S*4;for(let M=0;M<f;M++){let T=g[M],A=p[M],P=x[M],D=y*v*4*M;for(let F=0;F<T.count;F++){let O=F*C;u===!0&&(s.fromBufferAttribute(T,F),E[D+O+0]=s.x,E[D+O+1]=s.y,E[D+O+2]=s.z,E[D+O+3]=0),m===!0&&(s.fromBufferAttribute(A,F),E[D+O+4]=s.x,E[D+O+5]=s.y,E[D+O+6]=s.z,E[D+O+7]=0),_===!0&&(s.fromBufferAttribute(P,F),E[D+O+8]=s.x,E[D+O+9]=s.y,E[D+O+10]=s.z,E[D+O+11]=P.itemSize===4?s.w:1)}}d={count:f,texture:w,size:new $(y,v)},n.set(a,d),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let u=0;for(let _=0;_<c.length;_++)u+=c[_];let m=a.morphTargetsRelative?1:1-u;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function hg(i,t,e,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,f=t.get(l,h);if(s.get(f)!==c&&(t.update(f),s.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return f}function o(){s=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}var Qu=new je,Uu=new Tr(1,1),Ku=new xr,tf=new Vo,ef=new br,Nu=[],Fu=[],Ou=new Float32Array(16),Bu=new Float32Array(9),zu=new Float32Array(4);function Xs(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Nu[s];if(r===void 0&&(r=new Float32Array(s),Nu[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Ue(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ne(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function cl(i,t){let e=Fu[t];e===void 0&&(e=new Int32Array(t),Fu[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function ug(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function fg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ue(e,t))return;i.uniform2fv(this.addr,t),Ne(e,t)}}function dg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ue(e,t))return;i.uniform3fv(this.addr,t),Ne(e,t)}}function pg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ue(e,t))return;i.uniform4fv(this.addr,t),Ne(e,t)}}function mg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ue(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ne(e,t)}else{if(Ue(e,n))return;zu.set(n),i.uniformMatrix2fv(this.addr,!1,zu),Ne(e,n)}}function gg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ue(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ne(e,t)}else{if(Ue(e,n))return;Bu.set(n),i.uniformMatrix3fv(this.addr,!1,Bu),Ne(e,n)}}function _g(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ue(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ne(e,t)}else{if(Ue(e,n))return;Ou.set(n),i.uniformMatrix4fv(this.addr,!1,Ou),Ne(e,n)}}function xg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function yg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ue(e,t))return;i.uniform2iv(this.addr,t),Ne(e,t)}}function vg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ue(e,t))return;i.uniform3iv(this.addr,t),Ne(e,t)}}function Mg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ue(e,t))return;i.uniform4iv(this.addr,t),Ne(e,t)}}function bg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Sg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ue(e,t))return;i.uniform2uiv(this.addr,t),Ne(e,t)}}function Eg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ue(e,t))return;i.uniform3uiv(this.addr,t),Ne(e,t)}}function Tg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ue(e,t))return;i.uniform4uiv(this.addr,t),Ne(e,t)}}function wg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Uu.compareFunction=xc,r=Uu):r=Qu,e.setTexture2D(t||r,s)}function Ag(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||tf,s)}function Rg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||ef,s)}function Cg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Ku,s)}function Pg(i){switch(i){case 5126:return ug;case 35664:return fg;case 35665:return dg;case 35666:return pg;case 35674:return mg;case 35675:return gg;case 35676:return _g;case 5124:case 35670:return xg;case 35667:case 35671:return yg;case 35668:case 35672:return vg;case 35669:case 35673:return Mg;case 5125:return bg;case 36294:return Sg;case 36295:return Eg;case 36296:return Tg;case 35678:case 36198:case 36298:case 36306:case 35682:return wg;case 35679:case 36299:case 36307:return Ag;case 35680:case 36300:case 36308:case 36293:return Rg;case 36289:case 36303:case 36311:case 36292:return Cg}}function Ig(i,t){i.uniform1fv(this.addr,t)}function Dg(i,t){let e=Xs(t,this.size,2);i.uniform2fv(this.addr,e)}function Lg(i,t){let e=Xs(t,this.size,3);i.uniform3fv(this.addr,e)}function Ug(i,t){let e=Xs(t,this.size,4);i.uniform4fv(this.addr,e)}function Ng(i,t){let e=Xs(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Fg(i,t){let e=Xs(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Og(i,t){let e=Xs(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Bg(i,t){i.uniform1iv(this.addr,t)}function zg(i,t){i.uniform2iv(this.addr,t)}function kg(i,t){i.uniform3iv(this.addr,t)}function Hg(i,t){i.uniform4iv(this.addr,t)}function Vg(i,t){i.uniform1uiv(this.addr,t)}function Gg(i,t){i.uniform2uiv(this.addr,t)}function Wg(i,t){i.uniform3uiv(this.addr,t)}function Xg(i,t){i.uniform4uiv(this.addr,t)}function qg(i,t,e){let n=this.cache,s=t.length,r=cl(e,s);Ue(n,r)||(i.uniform1iv(this.addr,r),Ne(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Qu,r[o])}function Yg(i,t,e){let n=this.cache,s=t.length,r=cl(e,s);Ue(n,r)||(i.uniform1iv(this.addr,r),Ne(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||tf,r[o])}function Zg(i,t,e){let n=this.cache,s=t.length,r=cl(e,s);Ue(n,r)||(i.uniform1iv(this.addr,r),Ne(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||ef,r[o])}function $g(i,t,e){let n=this.cache,s=t.length,r=cl(e,s);Ue(n,r)||(i.uniform1iv(this.addr,r),Ne(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Ku,r[o])}function Jg(i){switch(i){case 5126:return Ig;case 35664:return Dg;case 35665:return Lg;case 35666:return Ug;case 35674:return Ng;case 35675:return Fg;case 35676:return Og;case 5124:case 35670:return Bg;case 35667:case 35671:return zg;case 35668:case 35672:return kg;case 35669:case 35673:return Hg;case 5125:return Vg;case 36294:return Gg;case 36295:return Wg;case 36296:return Xg;case 35678:case 36198:case 36298:case 36306:case 35682:return qg;case 35679:case 36299:case 36307:return Yg;case 35680:case 36300:case 36308:case 36293:return Zg;case 36289:case 36303:case 36311:case 36292:return $g}}var Uc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Pg(e.type)}},Nc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Jg(e.type)}},Fc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Lc=/(\w+)(\])?(\[|\.)?/g;function ku(i,t){i.seq.push(t),i.map[t.id]=t}function jg(i,t,e){let n=i.name,s=n.length;for(Lc.lastIndex=0;;){let r=Lc.exec(n),o=Lc.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){ku(e,c===void 0?new Uc(a,i,t):new Nc(a,i,t));break}else{let f=e.map[a];f===void 0&&(f=new Fc(a),ku(e,f)),e=f}}}var Ws=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);jg(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Hu(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Qg=37297,Kg=0;function t_(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Vu=new Xt;function e_(i){te._getMatrix(Vu,te.workingColorSpace,i);let t=`mat3( ${Vu.elements.map(e=>e.toFixed(4))} )`;switch(te.getTransfer(i)){case mr:return[t,"LinearTransferOETF"];case ce:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Gu(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+t_(i.getShaderSource(t),a)}else return r}function n_(i,t){let e=e_(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function i_(i,t){let e;switch(t){case eu:e="Linear";break;case nu:e="Reinhard";break;case iu:e="Cineon";break;case ya:e="ACESFilmic";break;case ru:e="AgX";break;case ou:e="Neutral";break;case su:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var al=new U;function s_(){te.getLuminanceCoefficients(al);let i=al.x.toFixed(4),t=al.y.toFixed(4),e=al.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function r_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(jr).join(`
`)}function o_(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function a_(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function jr(i){return i!==""}function Wu(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Xu(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var l_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Oc(i){return i.replace(l_,h_)}var c_=new Map;function h_(i,t){let e=Gt[t];if(e===void 0){let n=c_.get(t);if(n!==void 0)e=Gt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Oc(e)}var u_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function qu(i){return i.replace(u_,f_)}function f_(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Yu(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function d_(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===ac?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===ha?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===kn&&(t="SHADOWMAP_TYPE_VSM"),t}function p_(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Zi:case $i:t="ENVMAP_TYPE_CUBE";break;case Xr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function m_(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case $i:t="ENVMAP_MODE_REFRACTION";break}return t}function g_(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case xa:t="ENVMAP_BLENDING_MULTIPLY";break;case Kh:t="ENVMAP_BLENDING_MIX";break;case tu:t="ENVMAP_BLENDING_ADD";break}return t}function __(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function x_(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=d_(e),c=p_(e),h=m_(e),f=g_(e),d=__(e),u=r_(e),m=o_(r),_=s.createProgram(),g,p,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(jr).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(jr).join(`
`),p.length>0&&(p+=`
`)):(g=[Yu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(jr).join(`
`),p=[Yu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ri?"#define TONE_MAPPING":"",e.toneMapping!==ri?Gt.tonemapping_pars_fragment:"",e.toneMapping!==ri?i_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Gt.colorspace_pars_fragment,n_("linearToOutputTexel",e.outputColorSpace),s_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(jr).join(`
`)),o=Oc(o),o=Wu(o,e),o=Xu(o,e),a=Oc(a),a=Wu(a,e),a=Xu(a,e),o=qu(o),a=qu(a),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,g=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",e.glslVersion===yc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===yc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let S=x+g+o,y=x+p+a,v=Hu(s,s.VERTEX_SHADER,S),E=Hu(s,s.FRAGMENT_SHADER,y);s.attachShader(_,v),s.attachShader(_,E),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function w(T){if(i.debug.checkShaderErrors){let A=s.getProgramInfoLog(_)||"",P=s.getShaderInfoLog(v)||"",D=s.getShaderInfoLog(E)||"",F=A.trim(),O=P.trim(),W=D.trim(),V=!0,st=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(V=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,v,E);else{let nt=Gu(s,v,"vertex"),mt=Gu(s,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+F+`
`+nt+`
`+mt)}else F!==""?console.warn("THREE.WebGLProgram: Program Info Log:",F):(O===""||W==="")&&(st=!1);st&&(T.diagnostics={runnable:V,programLog:F,vertexShader:{log:O,prefix:g},fragmentShader:{log:W,prefix:p}})}s.deleteShader(v),s.deleteShader(E),C=new Ws(s,_),b=a_(s,_)}let C;this.getUniforms=function(){return C===void 0&&w(this),C};let b;this.getAttributes=function(){return b===void 0&&w(this),b};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(_,Qg)),M},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Kg++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=v,this.fragmentShader=E,this}var y_=0,Bc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new zc(t),e.set(t,n)),n}},zc=class{constructor(t){this.id=y_++,this.code=t,this.usedTimes=0}};function v_(i,t,e,n,s,r,o){let a=new Rs,l=new Bc,c=new Set,h=[],f=s.logarithmicDepthBuffer,d=s.vertexTextures,u=s.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(b){return c.add(b),b===0?"uv":`uv${b}`}function g(b,M,T,A,P){let D=A.fog,F=P.geometry,O=b.isMeshStandardMaterial?A.environment:null,W=(b.isMeshStandardMaterial?e:t).get(b.envMap||O),V=W&&W.mapping===Xr?W.image.height:null,st=m[b.type];b.precision!==null&&(u=s.getMaxPrecision(b.precision),u!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",u,"instead."));let nt=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,mt=nt!==void 0?nt.length:0,It=0;F.morphAttributes.position!==void 0&&(It=1),F.morphAttributes.normal!==void 0&&(It=2),F.morphAttributes.color!==void 0&&(It=3);let Bt,Jt,Wt,Z;if(st){let oe=Hn[st];Bt=oe.vertexShader,Jt=oe.fragmentShader}else Bt=b.vertexShader,Jt=b.fragmentShader,l.update(b),Wt=l.getVertexShaderID(b),Z=l.getFragmentShaderID(b);let tt=i.getRenderTarget(),_t=i.state.buffers.depth.getReversed(),Tt=P.isInstancedMesh===!0,Mt=P.isBatchedMesh===!0,Zt=!!b.map,re=!!b.matcap,N=!!W,it=!!b.aoMap,Q=!!b.lightMap,j=!!b.bumpMap,J=!!b.normalMap,ft=!!b.displacementMap,ot=!!b.emissiveMap,dt=!!b.metalnessMap,Ht=!!b.roughnessMap,kt=b.anisotropy>0,L=b.clearcoat>0,R=b.dispersion>0,H=b.iridescence>0,q=b.sheen>0,et=b.transmission>0,Y=kt&&!!b.anisotropyMap,Pt=L&&!!b.clearcoatMap,ut=L&&!!b.clearcoatNormalMap,At=L&&!!b.clearcoatRoughnessMap,Rt=H&&!!b.iridescenceMap,at=H&&!!b.iridescenceThicknessMap,vt=q&&!!b.sheenColorMap,Ot=q&&!!b.sheenRoughnessMap,Lt=!!b.specularMap,xt=!!b.specularColorMap,qt=!!b.specularIntensityMap,B=et&&!!b.transmissionMap,ht=et&&!!b.thicknessMap,pt=!!b.gradientMap,St=!!b.alphaMap,lt=b.alphaTest>0,K=!!b.alphaHash,Ct=!!b.extensions,Vt=ri;b.toneMapped&&(tt===null||tt.isXRRenderTarget===!0)&&(Vt=i.toneMapping);let de={shaderID:st,shaderType:b.type,shaderName:b.name,vertexShader:Bt,fragmentShader:Jt,defines:b.defines,customVertexShaderID:Wt,customFragmentShaderID:Z,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:u,batching:Mt,batchingColor:Mt&&P._colorsTexture!==null,instancing:Tt,instancingColor:Tt&&P.instanceColor!==null,instancingMorph:Tt&&P.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:tt===null?i.outputColorSpace:tt.isXRRenderTarget===!0?tt.texture.colorSpace:ki,alphaToCoverage:!!b.alphaToCoverage,map:Zt,matcap:re,envMap:N,envMapMode:N&&W.mapping,envMapCubeUVHeight:V,aoMap:it,lightMap:Q,bumpMap:j,normalMap:J,displacementMap:d&&ft,emissiveMap:ot,normalMapObjectSpace:J&&b.normalMapType===hu,normalMapTangentSpace:J&&b.normalMapType===sl,metalnessMap:dt,roughnessMap:Ht,anisotropy:kt,anisotropyMap:Y,clearcoat:L,clearcoatMap:Pt,clearcoatNormalMap:ut,clearcoatRoughnessMap:At,dispersion:R,iridescence:H,iridescenceMap:Rt,iridescenceThicknessMap:at,sheen:q,sheenColorMap:vt,sheenRoughnessMap:Ot,specularMap:Lt,specularColorMap:xt,specularIntensityMap:qt,transmission:et,transmissionMap:B,thicknessMap:ht,gradientMap:pt,opaque:b.transparent===!1&&b.blending===Bi&&b.alphaToCoverage===!1,alphaMap:St,alphaTest:lt,alphaHash:K,combine:b.combine,mapUv:Zt&&_(b.map.channel),aoMapUv:it&&_(b.aoMap.channel),lightMapUv:Q&&_(b.lightMap.channel),bumpMapUv:j&&_(b.bumpMap.channel),normalMapUv:J&&_(b.normalMap.channel),displacementMapUv:ft&&_(b.displacementMap.channel),emissiveMapUv:ot&&_(b.emissiveMap.channel),metalnessMapUv:dt&&_(b.metalnessMap.channel),roughnessMapUv:Ht&&_(b.roughnessMap.channel),anisotropyMapUv:Y&&_(b.anisotropyMap.channel),clearcoatMapUv:Pt&&_(b.clearcoatMap.channel),clearcoatNormalMapUv:ut&&_(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:At&&_(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Rt&&_(b.iridescenceMap.channel),iridescenceThicknessMapUv:at&&_(b.iridescenceThicknessMap.channel),sheenColorMapUv:vt&&_(b.sheenColorMap.channel),sheenRoughnessMapUv:Ot&&_(b.sheenRoughnessMap.channel),specularMapUv:Lt&&_(b.specularMap.channel),specularColorMapUv:xt&&_(b.specularColorMap.channel),specularIntensityMapUv:qt&&_(b.specularIntensityMap.channel),transmissionMapUv:B&&_(b.transmissionMap.channel),thicknessMapUv:ht&&_(b.thicknessMap.channel),alphaMapUv:St&&_(b.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(J||kt),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!F.attributes.uv&&(Zt||St),fog:!!D,useFog:b.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:b.flatShading===!0&&b.wireframe===!1,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:_t,skinning:P.isSkinnedMesh===!0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:mt,morphTextureStride:It,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:i.shadowMap.enabled&&T.length>0,shadowMapType:i.shadowMap.type,toneMapping:Vt,decodeVideoTexture:Zt&&b.map.isVideoTexture===!0&&te.getTransfer(b.map.colorSpace)===ce,decodeVideoTextureEmissive:ot&&b.emissiveMap.isVideoTexture===!0&&te.getTransfer(b.emissiveMap.colorSpace)===ce,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===pe,flipSided:b.side===Pe,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Ct&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ct&&b.extensions.multiDraw===!0||Mt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return de.vertexUv1s=c.has(1),de.vertexUv2s=c.has(2),de.vertexUv3s=c.has(3),c.clear(),de}function p(b){let M=[];if(b.shaderID?M.push(b.shaderID):(M.push(b.customVertexShaderID),M.push(b.customFragmentShaderID)),b.defines!==void 0)for(let T in b.defines)M.push(T),M.push(b.defines[T]);return b.isRawShaderMaterial===!1&&(x(M,b),S(M,b),M.push(i.outputColorSpace)),M.push(b.customProgramCacheKey),M.join()}function x(b,M){b.push(M.precision),b.push(M.outputColorSpace),b.push(M.envMapMode),b.push(M.envMapCubeUVHeight),b.push(M.mapUv),b.push(M.alphaMapUv),b.push(M.lightMapUv),b.push(M.aoMapUv),b.push(M.bumpMapUv),b.push(M.normalMapUv),b.push(M.displacementMapUv),b.push(M.emissiveMapUv),b.push(M.metalnessMapUv),b.push(M.roughnessMapUv),b.push(M.anisotropyMapUv),b.push(M.clearcoatMapUv),b.push(M.clearcoatNormalMapUv),b.push(M.clearcoatRoughnessMapUv),b.push(M.iridescenceMapUv),b.push(M.iridescenceThicknessMapUv),b.push(M.sheenColorMapUv),b.push(M.sheenRoughnessMapUv),b.push(M.specularMapUv),b.push(M.specularColorMapUv),b.push(M.specularIntensityMapUv),b.push(M.transmissionMapUv),b.push(M.thicknessMapUv),b.push(M.combine),b.push(M.fogExp2),b.push(M.sizeAttenuation),b.push(M.morphTargetsCount),b.push(M.morphAttributeCount),b.push(M.numDirLights),b.push(M.numPointLights),b.push(M.numSpotLights),b.push(M.numSpotLightMaps),b.push(M.numHemiLights),b.push(M.numRectAreaLights),b.push(M.numDirLightShadows),b.push(M.numPointLightShadows),b.push(M.numSpotLightShadows),b.push(M.numSpotLightShadowsWithMaps),b.push(M.numLightProbes),b.push(M.shadowMapType),b.push(M.toneMapping),b.push(M.numClippingPlanes),b.push(M.numClipIntersection),b.push(M.depthPacking)}function S(b,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),M.gradientMap&&a.enable(22),b.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),b.push(a.mask)}function y(b){let M=m[b.type],T;if(M){let A=Hn[M];T=Mu.clone(A.uniforms)}else T=b.uniforms;return T}function v(b,M){let T;for(let A=0,P=h.length;A<P;A++){let D=h[A];if(D.cacheKey===M){T=D,++T.usedTimes;break}}return T===void 0&&(T=new x_(i,M,b,r),h.push(T)),T}function E(b){if(--b.usedTimes===0){let M=h.indexOf(b);h[M]=h[h.length-1],h.pop(),b.destroy()}}function w(b){l.remove(b)}function C(){l.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:y,acquireProgram:v,releaseProgram:E,releaseShaderCache:w,programs:h,dispose:C}}function M_(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function b_(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Zu(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function $u(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(f,d,u,m,_,g){let p=i[t];return p===void 0?(p={id:f.id,object:f,geometry:d,material:u,groupOrder:m,renderOrder:f.renderOrder,z:_,group:g},i[t]=p):(p.id=f.id,p.object=f,p.geometry=d,p.material=u,p.groupOrder=m,p.renderOrder=f.renderOrder,p.z=_,p.group=g),t++,p}function a(f,d,u,m,_,g){let p=o(f,d,u,m,_,g);u.transmission>0?n.push(p):u.transparent===!0?s.push(p):e.push(p)}function l(f,d,u,m,_,g){let p=o(f,d,u,m,_,g);u.transmission>0?n.unshift(p):u.transparent===!0?s.unshift(p):e.unshift(p)}function c(f,d){e.length>1&&e.sort(f||b_),n.length>1&&n.sort(d||Zu),s.length>1&&s.sort(d||Zu)}function h(){for(let f=t,d=i.length;f<d;f++){let u=i[f];if(u.id===null)break;u.id=null,u.object=null,u.geometry=null,u.material=null,u.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function S_(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new $u,i.set(n,[o])):s>=r.length?(o=new $u,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function E_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new U,color:new rt};break;case"SpotLight":e={position:new U,direction:new U,color:new rt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new U,color:new rt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new U,skyColor:new rt,groundColor:new rt};break;case"RectAreaLight":e={color:new rt,position:new U,halfWidth:new U,halfHeight:new U};break}return i[t.id]=e,e}}}function T_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var w_=0;function A_(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function R_(i){let t=new E_,e=T_(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new U);let s=new U,r=new $t,o=new $t;function a(c){let h=0,f=0,d=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let u=0,m=0,_=0,g=0,p=0,x=0,S=0,y=0,v=0,E=0,w=0;c.sort(A_);for(let b=0,M=c.length;b<M;b++){let T=c[b],A=T.color,P=T.intensity,D=T.distance,F=T.shadow&&T.shadow.map?T.shadow.map.texture:null;if(T.isAmbientLight)h+=A.r*P,f+=A.g*P,d+=A.b*P;else if(T.isLightProbe){for(let O=0;O<9;O++)n.probe[O].addScaledVector(T.sh.coefficients[O],P);w++}else if(T.isDirectionalLight){let O=t.get(T);if(O.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){let W=T.shadow,V=e.get(T);V.shadowIntensity=W.intensity,V.shadowBias=W.bias,V.shadowNormalBias=W.normalBias,V.shadowRadius=W.radius,V.shadowMapSize=W.mapSize,n.directionalShadow[u]=V,n.directionalShadowMap[u]=F,n.directionalShadowMatrix[u]=T.shadow.matrix,x++}n.directional[u]=O,u++}else if(T.isSpotLight){let O=t.get(T);O.position.setFromMatrixPosition(T.matrixWorld),O.color.copy(A).multiplyScalar(P),O.distance=D,O.coneCos=Math.cos(T.angle),O.penumbraCos=Math.cos(T.angle*(1-T.penumbra)),O.decay=T.decay,n.spot[_]=O;let W=T.shadow;if(T.map&&(n.spotLightMap[v]=T.map,v++,W.updateMatrices(T),T.castShadow&&E++),n.spotLightMatrix[_]=W.matrix,T.castShadow){let V=e.get(T);V.shadowIntensity=W.intensity,V.shadowBias=W.bias,V.shadowNormalBias=W.normalBias,V.shadowRadius=W.radius,V.shadowMapSize=W.mapSize,n.spotShadow[_]=V,n.spotShadowMap[_]=F,y++}_++}else if(T.isRectAreaLight){let O=t.get(T);O.color.copy(A).multiplyScalar(P),O.halfWidth.set(T.width*.5,0,0),O.halfHeight.set(0,T.height*.5,0),n.rectArea[g]=O,g++}else if(T.isPointLight){let O=t.get(T);if(O.color.copy(T.color).multiplyScalar(T.intensity),O.distance=T.distance,O.decay=T.decay,T.castShadow){let W=T.shadow,V=e.get(T);V.shadowIntensity=W.intensity,V.shadowBias=W.bias,V.shadowNormalBias=W.normalBias,V.shadowRadius=W.radius,V.shadowMapSize=W.mapSize,V.shadowCameraNear=W.camera.near,V.shadowCameraFar=W.camera.far,n.pointShadow[m]=V,n.pointShadowMap[m]=F,n.pointShadowMatrix[m]=T.shadow.matrix,S++}n.point[m]=O,m++}else if(T.isHemisphereLight){let O=t.get(T);O.skyColor.copy(T.color).multiplyScalar(P),O.groundColor.copy(T.groundColor).multiplyScalar(P),n.hemi[p]=O,p++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=gt.LTC_FLOAT_1,n.rectAreaLTC2=gt.LTC_FLOAT_2):(n.rectAreaLTC1=gt.LTC_HALF_1,n.rectAreaLTC2=gt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=d;let C=n.hash;(C.directionalLength!==u||C.pointLength!==m||C.spotLength!==_||C.rectAreaLength!==g||C.hemiLength!==p||C.numDirectionalShadows!==x||C.numPointShadows!==S||C.numSpotShadows!==y||C.numSpotMaps!==v||C.numLightProbes!==w)&&(n.directional.length=u,n.spot.length=_,n.rectArea.length=g,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=x,n.directionalShadowMap.length=x,n.pointShadow.length=S,n.pointShadowMap.length=S,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=x,n.pointShadowMatrix.length=S,n.spotLightMatrix.length=y+v-E,n.spotLightMap.length=v,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=w,C.directionalLength=u,C.pointLength=m,C.spotLength=_,C.rectAreaLength=g,C.hemiLength=p,C.numDirectionalShadows=x,C.numPointShadows=S,C.numSpotShadows=y,C.numSpotMaps=v,C.numLightProbes=w,n.version=w_++)}function l(c,h){let f=0,d=0,u=0,m=0,_=0,g=h.matrixWorldInverse;for(let p=0,x=c.length;p<x;p++){let S=c[p];if(S.isDirectionalLight){let y=n.directional[f];y.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(g),f++}else if(S.isSpotLight){let y=n.spot[u];y.position.setFromMatrixPosition(S.matrixWorld),y.position.applyMatrix4(g),y.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(g),u++}else if(S.isRectAreaLight){let y=n.rectArea[m];y.position.setFromMatrixPosition(S.matrixWorld),y.position.applyMatrix4(g),o.identity(),r.copy(S.matrixWorld),r.premultiply(g),o.extractRotation(r),y.halfWidth.set(S.width*.5,0,0),y.halfHeight.set(0,S.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),m++}else if(S.isPointLight){let y=n.point[d];y.position.setFromMatrixPosition(S.matrixWorld),y.position.applyMatrix4(g),d++}else if(S.isHemisphereLight){let y=n.hemi[_];y.direction.setFromMatrixPosition(S.matrixWorld),y.direction.transformDirection(g),_++}}}return{setup:a,setupView:l,state:n}}function Ju(i){let t=new R_(i),e=[],n=[];function s(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function C_(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Ju(i),t.set(s,[a])):r>=o.length?(a=new Ju(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var P_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,I_=`uniform sampler2D shadow_pass;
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
}`;function D_(i,t,e){let n=new Ds,s=new $,r=new $,o=new le,a=new Qo({depthPacking:cu}),l=new Ko,c={},h=e.maxTextureSize,f={[Tn]:Pe,[Pe]:Tn,[pe]:pe},d=new qe({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new $},radius:{value:4}},vertexShader:P_,fragmentShader:I_}),u=d.clone();u.defines.HORIZONTAL_PASS=1;let m=new Kt;m.setAttribute("position",new Le(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Et(m,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ac;let p=this.type;this.render=function(E,w,C){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||E.length===0)return;let b=i.getRenderTarget(),M=i.getActiveCubeFace(),T=i.getActiveMipmapLevel(),A=i.state;A.setBlending(si),A.buffers.depth.getReversed()===!0?A.buffers.color.setClear(0,0,0,0):A.buffers.color.setClear(1,1,1,1),A.buffers.depth.setTest(!0),A.setScissorTest(!1);let P=p!==kn&&this.type===kn,D=p===kn&&this.type!==kn;for(let F=0,O=E.length;F<O;F++){let W=E[F],V=W.shadow;if(V===void 0){console.warn("THREE.WebGLShadowMap:",W,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);let st=V.getFrameExtents();if(s.multiply(st),r.copy(V.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/st.x),s.x=r.x*st.x,V.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/st.y),s.y=r.y*st.y,V.mapSize.y=r.y)),V.map===null||P===!0||D===!0){let mt=this.type!==kn?{minFilter:tn,magFilter:tn}:{};V.map!==null&&V.map.dispose(),V.map=new Bn(s.x,s.y,mt),V.map.texture.name=W.name+".shadowMap",V.camera.updateProjectionMatrix()}i.setRenderTarget(V.map),i.clear();let nt=V.getViewportCount();for(let mt=0;mt<nt;mt++){let It=V.getViewport(mt);o.set(r.x*It.x,r.y*It.y,r.x*It.z,r.y*It.w),A.viewport(o),V.updateMatrices(W,mt),n=V.getFrustum(),y(w,C,V.camera,W,this.type)}V.isPointLightShadow!==!0&&this.type===kn&&x(V,C),V.needsUpdate=!1}p=this.type,g.needsUpdate=!1,i.setRenderTarget(b,M,T)};function x(E,w){let C=t.update(_);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,u.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,u.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new Bn(s.x,s.y)),d.uniforms.shadow_pass.value=E.map.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(w,null,C,d,_,null),u.uniforms.shadow_pass.value=E.mapPass.texture,u.uniforms.resolution.value=E.mapSize,u.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(w,null,C,u,_,null)}function S(E,w,C,b){let M=null,T=C.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(T!==void 0)M=T;else if(M=C.isPointLight===!0?l:a,i.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0||w.alphaToCoverage===!0){let A=M.uuid,P=w.uuid,D=c[A];D===void 0&&(D={},c[A]=D);let F=D[P];F===void 0&&(F=M.clone(),D[P]=F,w.addEventListener("dispose",v)),M=F}if(M.visible=w.visible,M.wireframe=w.wireframe,b===kn?M.side=w.shadowSide!==null?w.shadowSide:w.side:M.side=w.shadowSide!==null?w.shadowSide:f[w.side],M.alphaMap=w.alphaMap,M.alphaTest=w.alphaToCoverage===!0?.5:w.alphaTest,M.map=w.map,M.clipShadows=w.clipShadows,M.clippingPlanes=w.clippingPlanes,M.clipIntersection=w.clipIntersection,M.displacementMap=w.displacementMap,M.displacementScale=w.displacementScale,M.displacementBias=w.displacementBias,M.wireframeLinewidth=w.wireframeLinewidth,M.linewidth=w.linewidth,C.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let A=i.properties.get(M);A.light=C}return M}function y(E,w,C,b,M){if(E.visible===!1)return;if(E.layers.test(w.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&M===kn)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,E.matrixWorld);let P=t.update(E),D=E.material;if(Array.isArray(D)){let F=P.groups;for(let O=0,W=F.length;O<W;O++){let V=F[O],st=D[V.materialIndex];if(st&&st.visible){let nt=S(E,st,b,M);E.onBeforeShadow(i,E,w,C,P,nt,V),i.renderBufferDirect(C,null,P,nt,E,V),E.onAfterShadow(i,E,w,C,P,nt,V)}}}else if(D.visible){let F=S(E,D,b,M);E.onBeforeShadow(i,E,w,C,P,F,null),i.renderBufferDirect(C,null,P,F,E,null),E.onAfterShadow(i,E,w,C,P,F,null)}}let A=E.children;for(let P=0,D=A.length;P<D;P++)y(A[P],w,C,b,M)}function v(E){E.target.removeEventListener("dispose",v);for(let C in c){let b=c[C],M=E.target.uuid;M in b&&(b[M].dispose(),delete b[M])}}}var L_={[ua]:fa,[da]:ga,[pa]:_a,[zi]:ma,[fa]:ua,[ga]:da,[_a]:pa,[ma]:zi};function U_(i,t){function e(){let B=!1,ht=new le,pt=null,St=new le(0,0,0,0);return{setMask:function(lt){pt!==lt&&!B&&(i.colorMask(lt,lt,lt,lt),pt=lt)},setLocked:function(lt){B=lt},setClear:function(lt,K,Ct,Vt,de){de===!0&&(lt*=Vt,K*=Vt,Ct*=Vt),ht.set(lt,K,Ct,Vt),St.equals(ht)===!1&&(i.clearColor(lt,K,Ct,Vt),St.copy(ht))},reset:function(){B=!1,pt=null,St.set(-1,0,0,0)}}}function n(){let B=!1,ht=!1,pt=null,St=null,lt=null;return{setReversed:function(K){if(ht!==K){let Ct=t.get("EXT_clip_control");K?Ct.clipControlEXT(Ct.LOWER_LEFT_EXT,Ct.ZERO_TO_ONE_EXT):Ct.clipControlEXT(Ct.LOWER_LEFT_EXT,Ct.NEGATIVE_ONE_TO_ONE_EXT),ht=K;let Vt=lt;lt=null,this.setClear(Vt)}},getReversed:function(){return ht},setTest:function(K){K?tt(i.DEPTH_TEST):_t(i.DEPTH_TEST)},setMask:function(K){pt!==K&&!B&&(i.depthMask(K),pt=K)},setFunc:function(K){if(ht&&(K=L_[K]),St!==K){switch(K){case ua:i.depthFunc(i.NEVER);break;case fa:i.depthFunc(i.ALWAYS);break;case da:i.depthFunc(i.LESS);break;case zi:i.depthFunc(i.LEQUAL);break;case pa:i.depthFunc(i.EQUAL);break;case ma:i.depthFunc(i.GEQUAL);break;case ga:i.depthFunc(i.GREATER);break;case _a:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}St=K}},setLocked:function(K){B=K},setClear:function(K){lt!==K&&(ht&&(K=1-K),i.clearDepth(K),lt=K)},reset:function(){B=!1,pt=null,St=null,lt=null,ht=!1}}}function s(){let B=!1,ht=null,pt=null,St=null,lt=null,K=null,Ct=null,Vt=null,de=null;return{setTest:function(oe){B||(oe?tt(i.STENCIL_TEST):_t(i.STENCIL_TEST))},setMask:function(oe){ht!==oe&&!B&&(i.stencilMask(oe),ht=oe)},setFunc:function(oe,Xn,Dn){(pt!==oe||St!==Xn||lt!==Dn)&&(i.stencilFunc(oe,Xn,Dn),pt=oe,St=Xn,lt=Dn)},setOp:function(oe,Xn,Dn){(K!==oe||Ct!==Xn||Vt!==Dn)&&(i.stencilOp(oe,Xn,Dn),K=oe,Ct=Xn,Vt=Dn)},setLocked:function(oe){B=oe},setClear:function(oe){de!==oe&&(i.clearStencil(oe),de=oe)},reset:function(){B=!1,ht=null,pt=null,St=null,lt=null,K=null,Ct=null,Vt=null,de=null}}}let r=new e,o=new n,a=new s,l=new WeakMap,c=new WeakMap,h={},f={},d=new WeakMap,u=[],m=null,_=!1,g=null,p=null,x=null,S=null,y=null,v=null,E=null,w=new rt(0,0,0),C=0,b=!1,M=null,T=null,A=null,P=null,D=null,F=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),O=!1,W=0,V=i.getParameter(i.VERSION);V.indexOf("WebGL")!==-1?(W=parseFloat(/^WebGL (\d)/.exec(V)[1]),O=W>=1):V.indexOf("OpenGL ES")!==-1&&(W=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),O=W>=2);let st=null,nt={},mt=i.getParameter(i.SCISSOR_BOX),It=i.getParameter(i.VIEWPORT),Bt=new le().fromArray(mt),Jt=new le().fromArray(It);function Wt(B,ht,pt,St){let lt=new Uint8Array(4),K=i.createTexture();i.bindTexture(B,K),i.texParameteri(B,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(B,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ct=0;Ct<pt;Ct++)B===i.TEXTURE_3D||B===i.TEXTURE_2D_ARRAY?i.texImage3D(ht,0,i.RGBA,1,1,St,0,i.RGBA,i.UNSIGNED_BYTE,lt):i.texImage2D(ht+Ct,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,lt);return K}let Z={};Z[i.TEXTURE_2D]=Wt(i.TEXTURE_2D,i.TEXTURE_2D,1),Z[i.TEXTURE_CUBE_MAP]=Wt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Z[i.TEXTURE_2D_ARRAY]=Wt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Z[i.TEXTURE_3D]=Wt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),tt(i.DEPTH_TEST),o.setFunc(zi),j(!1),J(oc),tt(i.CULL_FACE),it(si);function tt(B){h[B]!==!0&&(i.enable(B),h[B]=!0)}function _t(B){h[B]!==!1&&(i.disable(B),h[B]=!1)}function Tt(B,ht){return f[B]!==ht?(i.bindFramebuffer(B,ht),f[B]=ht,B===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=ht),B===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=ht),!0):!1}function Mt(B,ht){let pt=u,St=!1;if(B){pt=d.get(ht),pt===void 0&&(pt=[],d.set(ht,pt));let lt=B.textures;if(pt.length!==lt.length||pt[0]!==i.COLOR_ATTACHMENT0){for(let K=0,Ct=lt.length;K<Ct;K++)pt[K]=i.COLOR_ATTACHMENT0+K;pt.length=lt.length,St=!0}}else pt[0]!==i.BACK&&(pt[0]=i.BACK,St=!0);St&&i.drawBuffers(pt)}function Zt(B){return m!==B?(i.useProgram(B),m=B,!0):!1}let re={[_i]:i.FUNC_ADD,[Fh]:i.FUNC_SUBTRACT,[Oh]:i.FUNC_REVERSE_SUBTRACT};re[Bh]=i.MIN,re[zh]=i.MAX;let N={[kh]:i.ZERO,[Hh]:i.ONE,[Vh]:i.SRC_COLOR,[No]:i.SRC_ALPHA,[Zh]:i.SRC_ALPHA_SATURATE,[qh]:i.DST_COLOR,[Wh]:i.DST_ALPHA,[Gh]:i.ONE_MINUS_SRC_COLOR,[Fo]:i.ONE_MINUS_SRC_ALPHA,[Yh]:i.ONE_MINUS_DST_COLOR,[Xh]:i.ONE_MINUS_DST_ALPHA,[$h]:i.CONSTANT_COLOR,[Jh]:i.ONE_MINUS_CONSTANT_COLOR,[jh]:i.CONSTANT_ALPHA,[Qh]:i.ONE_MINUS_CONSTANT_ALPHA};function it(B,ht,pt,St,lt,K,Ct,Vt,de,oe){if(B===si){_===!0&&(_t(i.BLEND),_=!1);return}if(_===!1&&(tt(i.BLEND),_=!0),B!==Nh){if(B!==g||oe!==b){if((p!==_i||y!==_i)&&(i.blendEquation(i.FUNC_ADD),p=_i,y=_i),oe)switch(B){case Bi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case un:i.blendFunc(i.ONE,i.ONE);break;case lc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case cc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}else switch(B){case Bi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case un:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case lc:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case cc:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}x=null,S=null,v=null,E=null,w.set(0,0,0),C=0,g=B,b=oe}return}lt=lt||ht,K=K||pt,Ct=Ct||St,(ht!==p||lt!==y)&&(i.blendEquationSeparate(re[ht],re[lt]),p=ht,y=lt),(pt!==x||St!==S||K!==v||Ct!==E)&&(i.blendFuncSeparate(N[pt],N[St],N[K],N[Ct]),x=pt,S=St,v=K,E=Ct),(Vt.equals(w)===!1||de!==C)&&(i.blendColor(Vt.r,Vt.g,Vt.b,de),w.copy(Vt),C=de),g=B,b=!1}function Q(B,ht){B.side===pe?_t(i.CULL_FACE):tt(i.CULL_FACE);let pt=B.side===Pe;ht&&(pt=!pt),j(pt),B.blending===Bi&&B.transparent===!1?it(si):it(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),o.setFunc(B.depthFunc),o.setTest(B.depthTest),o.setMask(B.depthWrite),r.setMask(B.colorWrite);let St=B.stencilWrite;a.setTest(St),St&&(a.setMask(B.stencilWriteMask),a.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),a.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),ot(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?tt(i.SAMPLE_ALPHA_TO_COVERAGE):_t(i.SAMPLE_ALPHA_TO_COVERAGE)}function j(B){M!==B&&(B?i.frontFace(i.CW):i.frontFace(i.CCW),M=B)}function J(B){B!==Lh?(tt(i.CULL_FACE),B!==T&&(B===oc?i.cullFace(i.BACK):B===Uh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):_t(i.CULL_FACE),T=B}function ft(B){B!==A&&(O&&i.lineWidth(B),A=B)}function ot(B,ht,pt){B?(tt(i.POLYGON_OFFSET_FILL),(P!==ht||D!==pt)&&(i.polygonOffset(ht,pt),P=ht,D=pt)):_t(i.POLYGON_OFFSET_FILL)}function dt(B){B?tt(i.SCISSOR_TEST):_t(i.SCISSOR_TEST)}function Ht(B){B===void 0&&(B=i.TEXTURE0+F-1),st!==B&&(i.activeTexture(B),st=B)}function kt(B,ht,pt){pt===void 0&&(st===null?pt=i.TEXTURE0+F-1:pt=st);let St=nt[pt];St===void 0&&(St={type:void 0,texture:void 0},nt[pt]=St),(St.type!==B||St.texture!==ht)&&(st!==pt&&(i.activeTexture(pt),st=pt),i.bindTexture(B,ht||Z[B]),St.type=B,St.texture=ht)}function L(){let B=nt[st];B!==void 0&&B.type!==void 0&&(i.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function R(){try{i.compressedTexImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function H(){try{i.compressedTexImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function q(){try{i.texSubImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function et(){try{i.texSubImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Y(){try{i.compressedTexSubImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Pt(){try{i.compressedTexSubImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function ut(){try{i.texStorage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function At(){try{i.texStorage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Rt(){try{i.texImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function at(){try{i.texImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function vt(B){Bt.equals(B)===!1&&(i.scissor(B.x,B.y,B.z,B.w),Bt.copy(B))}function Ot(B){Jt.equals(B)===!1&&(i.viewport(B.x,B.y,B.z,B.w),Jt.copy(B))}function Lt(B,ht){let pt=c.get(ht);pt===void 0&&(pt=new WeakMap,c.set(ht,pt));let St=pt.get(B);St===void 0&&(St=i.getUniformBlockIndex(ht,B.name),pt.set(B,St))}function xt(B,ht){let St=c.get(ht).get(B);l.get(ht)!==St&&(i.uniformBlockBinding(ht,St,B.__bindingPointIndex),l.set(ht,St))}function qt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},st=null,nt={},f={},d=new WeakMap,u=[],m=null,_=!1,g=null,p=null,x=null,S=null,y=null,v=null,E=null,w=new rt(0,0,0),C=0,b=!1,M=null,T=null,A=null,P=null,D=null,Bt.set(0,0,i.canvas.width,i.canvas.height),Jt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:tt,disable:_t,bindFramebuffer:Tt,drawBuffers:Mt,useProgram:Zt,setBlending:it,setMaterial:Q,setFlipSided:j,setCullFace:J,setLineWidth:ft,setPolygonOffset:ot,setScissorTest:dt,activeTexture:Ht,bindTexture:kt,unbindTexture:L,compressedTexImage2D:R,compressedTexImage3D:H,texImage2D:Rt,texImage3D:at,updateUBOMapping:Lt,uniformBlockBinding:xt,texStorage2D:ut,texStorage3D:At,texSubImage2D:q,texSubImage3D:et,compressedTexSubImage2D:Y,compressedTexSubImage3D:Pt,scissor:vt,viewport:Ot,reset:qt}}function N_(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new $,h=new WeakMap,f,d=new WeakMap,u=!1;try{u=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(L,R){return u?new OffscreenCanvas(L,R):_r("canvas")}function _(L,R,H){let q=1,et=kt(L);if((et.width>H||et.height>H)&&(q=H/Math.max(et.width,et.height)),q<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let Y=Math.floor(q*et.width),Pt=Math.floor(q*et.height);f===void 0&&(f=m(Y,Pt));let ut=R?m(Y,Pt):f;return ut.width=Y,ut.height=Pt,ut.getContext("2d").drawImage(L,0,0,Y,Pt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+et.width+"x"+et.height+") to ("+Y+"x"+Pt+")."),ut}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+et.width+"x"+et.height+")."),L;return L}function g(L){return L.generateMipmaps}function p(L){i.generateMipmap(L)}function x(L){return L.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?i.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(L,R,H,q,et=!1){if(L!==null){if(i[L]!==void 0)return i[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let Y=R;if(R===i.RED&&(H===i.FLOAT&&(Y=i.R32F),H===i.HALF_FLOAT&&(Y=i.R16F),H===i.UNSIGNED_BYTE&&(Y=i.R8)),R===i.RED_INTEGER&&(H===i.UNSIGNED_BYTE&&(Y=i.R8UI),H===i.UNSIGNED_SHORT&&(Y=i.R16UI),H===i.UNSIGNED_INT&&(Y=i.R32UI),H===i.BYTE&&(Y=i.R8I),H===i.SHORT&&(Y=i.R16I),H===i.INT&&(Y=i.R32I)),R===i.RG&&(H===i.FLOAT&&(Y=i.RG32F),H===i.HALF_FLOAT&&(Y=i.RG16F),H===i.UNSIGNED_BYTE&&(Y=i.RG8)),R===i.RG_INTEGER&&(H===i.UNSIGNED_BYTE&&(Y=i.RG8UI),H===i.UNSIGNED_SHORT&&(Y=i.RG16UI),H===i.UNSIGNED_INT&&(Y=i.RG32UI),H===i.BYTE&&(Y=i.RG8I),H===i.SHORT&&(Y=i.RG16I),H===i.INT&&(Y=i.RG32I)),R===i.RGB_INTEGER&&(H===i.UNSIGNED_BYTE&&(Y=i.RGB8UI),H===i.UNSIGNED_SHORT&&(Y=i.RGB16UI),H===i.UNSIGNED_INT&&(Y=i.RGB32UI),H===i.BYTE&&(Y=i.RGB8I),H===i.SHORT&&(Y=i.RGB16I),H===i.INT&&(Y=i.RGB32I)),R===i.RGBA_INTEGER&&(H===i.UNSIGNED_BYTE&&(Y=i.RGBA8UI),H===i.UNSIGNED_SHORT&&(Y=i.RGBA16UI),H===i.UNSIGNED_INT&&(Y=i.RGBA32UI),H===i.BYTE&&(Y=i.RGBA8I),H===i.SHORT&&(Y=i.RGBA16I),H===i.INT&&(Y=i.RGBA32I)),R===i.RGB&&(H===i.UNSIGNED_INT_5_9_9_9_REV&&(Y=i.RGB9_E5),H===i.UNSIGNED_INT_10F_11F_11F_REV&&(Y=i.R11F_G11F_B10F)),R===i.RGBA){let Pt=et?mr:te.getTransfer(q);H===i.FLOAT&&(Y=i.RGBA32F),H===i.HALF_FLOAT&&(Y=i.RGBA16F),H===i.UNSIGNED_BYTE&&(Y=Pt===ce?i.SRGB8_ALPHA8:i.RGBA8),H===i.UNSIGNED_SHORT_4_4_4_4&&(Y=i.RGBA4),H===i.UNSIGNED_SHORT_5_5_5_1&&(Y=i.RGB5_A1)}return(Y===i.R16F||Y===i.R32F||Y===i.RG16F||Y===i.RG32F||Y===i.RGBA16F||Y===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Y}function y(L,R){let H;return L?R===null||R===Ai||R===ks?H=i.DEPTH24_STENCIL8:R===Pn?H=i.DEPTH32F_STENCIL8:R===Bs&&(H=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===Ai||R===ks?H=i.DEPTH_COMPONENT24:R===Pn?H=i.DEPTH_COMPONENT32F:R===Bs&&(H=i.DEPTH_COMPONENT16),H}function v(L,R){return g(L)===!0||L.isFramebufferTexture&&L.minFilter!==tn&&L.minFilter!==wn?Math.log2(Math.max(R.width,R.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?R.mipmaps.length:1}function E(L){let R=L.target;R.removeEventListener("dispose",E),C(R),R.isVideoTexture&&h.delete(R)}function w(L){let R=L.target;R.removeEventListener("dispose",w),M(R)}function C(L){let R=n.get(L);if(R.__webglInit===void 0)return;let H=L.source,q=d.get(H);if(q){let et=q[R.__cacheKey];et.usedTimes--,et.usedTimes===0&&b(L),Object.keys(q).length===0&&d.delete(H)}n.remove(L)}function b(L){let R=n.get(L);i.deleteTexture(R.__webglTexture);let H=L.source,q=d.get(H);delete q[R.__cacheKey],o.memory.textures--}function M(L){let R=n.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),n.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let q=0;q<6;q++){if(Array.isArray(R.__webglFramebuffer[q]))for(let et=0;et<R.__webglFramebuffer[q].length;et++)i.deleteFramebuffer(R.__webglFramebuffer[q][et]);else i.deleteFramebuffer(R.__webglFramebuffer[q]);R.__webglDepthbuffer&&i.deleteRenderbuffer(R.__webglDepthbuffer[q])}else{if(Array.isArray(R.__webglFramebuffer))for(let q=0;q<R.__webglFramebuffer.length;q++)i.deleteFramebuffer(R.__webglFramebuffer[q]);else i.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&i.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&i.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let q=0;q<R.__webglColorRenderbuffer.length;q++)R.__webglColorRenderbuffer[q]&&i.deleteRenderbuffer(R.__webglColorRenderbuffer[q]);R.__webglDepthRenderbuffer&&i.deleteRenderbuffer(R.__webglDepthRenderbuffer)}let H=L.textures;for(let q=0,et=H.length;q<et;q++){let Y=n.get(H[q]);Y.__webglTexture&&(i.deleteTexture(Y.__webglTexture),o.memory.textures--),n.remove(H[q])}n.remove(L)}let T=0;function A(){T=0}function P(){let L=T;return L>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+s.maxTextures),T+=1,L}function D(L){let R=[];return R.push(L.wrapS),R.push(L.wrapT),R.push(L.wrapR||0),R.push(L.magFilter),R.push(L.minFilter),R.push(L.anisotropy),R.push(L.internalFormat),R.push(L.format),R.push(L.type),R.push(L.generateMipmaps),R.push(L.premultiplyAlpha),R.push(L.flipY),R.push(L.unpackAlignment),R.push(L.colorSpace),R.join()}function F(L,R){let H=n.get(L);if(L.isVideoTexture&&dt(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&H.__version!==L.version){let q=L.image;if(q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Z(H,L,R);return}}else L.isExternalTexture&&(H.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,H.__webglTexture,i.TEXTURE0+R)}function O(L,R){let H=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&H.__version!==L.version){Z(H,L,R);return}e.bindTexture(i.TEXTURE_2D_ARRAY,H.__webglTexture,i.TEXTURE0+R)}function W(L,R){let H=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&H.__version!==L.version){Z(H,L,R);return}e.bindTexture(i.TEXTURE_3D,H.__webglTexture,i.TEXTURE0+R)}function V(L,R){let H=n.get(L);if(L.version>0&&H.__version!==L.version){tt(H,L,R);return}e.bindTexture(i.TEXTURE_CUBE_MAP,H.__webglTexture,i.TEXTURE0+R)}let st={[Fn]:i.REPEAT,[Ln]:i.CLAMP_TO_EDGE,[Oo]:i.MIRRORED_REPEAT},nt={[tn]:i.NEAREST,[au]:i.NEAREST_MIPMAP_NEAREST,[qr]:i.NEAREST_MIPMAP_LINEAR,[wn]:i.LINEAR,[ba]:i.LINEAR_MIPMAP_NEAREST,[wi]:i.LINEAR_MIPMAP_LINEAR},mt={[uu]:i.NEVER,[_u]:i.ALWAYS,[fu]:i.LESS,[xc]:i.LEQUAL,[du]:i.EQUAL,[gu]:i.GEQUAL,[pu]:i.GREATER,[mu]:i.NOTEQUAL};function It(L,R){if(R.type===Pn&&t.has("OES_texture_float_linear")===!1&&(R.magFilter===wn||R.magFilter===ba||R.magFilter===qr||R.magFilter===wi||R.minFilter===wn||R.minFilter===ba||R.minFilter===qr||R.minFilter===wi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(L,i.TEXTURE_WRAP_S,st[R.wrapS]),i.texParameteri(L,i.TEXTURE_WRAP_T,st[R.wrapT]),(L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY)&&i.texParameteri(L,i.TEXTURE_WRAP_R,st[R.wrapR]),i.texParameteri(L,i.TEXTURE_MAG_FILTER,nt[R.magFilter]),i.texParameteri(L,i.TEXTURE_MIN_FILTER,nt[R.minFilter]),R.compareFunction&&(i.texParameteri(L,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(L,i.TEXTURE_COMPARE_FUNC,mt[R.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===tn||R.minFilter!==qr&&R.minFilter!==wi||R.type===Pn&&t.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||n.get(R).__currentAnisotropy){let H=t.get("EXT_texture_filter_anisotropic");i.texParameterf(L,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,s.getMaxAnisotropy())),n.get(R).__currentAnisotropy=R.anisotropy}}}function Bt(L,R){let H=!1;L.__webglInit===void 0&&(L.__webglInit=!0,R.addEventListener("dispose",E));let q=R.source,et=d.get(q);et===void 0&&(et={},d.set(q,et));let Y=D(R);if(Y!==L.__cacheKey){et[Y]===void 0&&(et[Y]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,H=!0),et[Y].usedTimes++;let Pt=et[L.__cacheKey];Pt!==void 0&&(et[L.__cacheKey].usedTimes--,Pt.usedTimes===0&&b(R)),L.__cacheKey=Y,L.__webglTexture=et[Y].texture}return H}function Jt(L,R,H){return Math.floor(Math.floor(L/H)/R)}function Wt(L,R,H,q){let Y=L.updateRanges;if(Y.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,R.width,R.height,H,q,R.data);else{Y.sort((at,vt)=>at.start-vt.start);let Pt=0;for(let at=1;at<Y.length;at++){let vt=Y[Pt],Ot=Y[at],Lt=vt.start+vt.count,xt=Jt(Ot.start,R.width,4),qt=Jt(vt.start,R.width,4);Ot.start<=Lt+1&&xt===qt&&Jt(Ot.start+Ot.count-1,R.width,4)===xt?vt.count=Math.max(vt.count,Ot.start+Ot.count-vt.start):(++Pt,Y[Pt]=Ot)}Y.length=Pt+1;let ut=i.getParameter(i.UNPACK_ROW_LENGTH),At=i.getParameter(i.UNPACK_SKIP_PIXELS),Rt=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,R.width);for(let at=0,vt=Y.length;at<vt;at++){let Ot=Y[at],Lt=Math.floor(Ot.start/4),xt=Math.ceil(Ot.count/4),qt=Lt%R.width,B=Math.floor(Lt/R.width),ht=xt,pt=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,qt),i.pixelStorei(i.UNPACK_SKIP_ROWS,B),e.texSubImage2D(i.TEXTURE_2D,0,qt,B,ht,pt,H,q,R.data)}L.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,ut),i.pixelStorei(i.UNPACK_SKIP_PIXELS,At),i.pixelStorei(i.UNPACK_SKIP_ROWS,Rt)}}function Z(L,R,H){let q=i.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(q=i.TEXTURE_2D_ARRAY),R.isData3DTexture&&(q=i.TEXTURE_3D);let et=Bt(L,R),Y=R.source;e.bindTexture(q,L.__webglTexture,i.TEXTURE0+H);let Pt=n.get(Y);if(Y.version!==Pt.__version||et===!0){e.activeTexture(i.TEXTURE0+H);let ut=te.getPrimaries(te.workingColorSpace),At=R.colorSpace===oi?null:te.getPrimaries(R.colorSpace),Rt=R.colorSpace===oi||ut===At?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,R.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,R.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Rt);let at=_(R.image,!1,s.maxTextureSize);at=Ht(R,at);let vt=r.convert(R.format,R.colorSpace),Ot=r.convert(R.type),Lt=S(R.internalFormat,vt,Ot,R.colorSpace,R.isVideoTexture);It(q,R);let xt,qt=R.mipmaps,B=R.isVideoTexture!==!0,ht=Pt.__version===void 0||et===!0,pt=Y.dataReady,St=v(R,at);if(R.isDepthTexture)Lt=y(R.format===Hs,R.type),ht&&(B?e.texStorage2D(i.TEXTURE_2D,1,Lt,at.width,at.height):e.texImage2D(i.TEXTURE_2D,0,Lt,at.width,at.height,0,vt,Ot,null));else if(R.isDataTexture)if(qt.length>0){B&&ht&&e.texStorage2D(i.TEXTURE_2D,St,Lt,qt[0].width,qt[0].height);for(let lt=0,K=qt.length;lt<K;lt++)xt=qt[lt],B?pt&&e.texSubImage2D(i.TEXTURE_2D,lt,0,0,xt.width,xt.height,vt,Ot,xt.data):e.texImage2D(i.TEXTURE_2D,lt,Lt,xt.width,xt.height,0,vt,Ot,xt.data);R.generateMipmaps=!1}else B?(ht&&e.texStorage2D(i.TEXTURE_2D,St,Lt,at.width,at.height),pt&&Wt(R,at,vt,Ot)):e.texImage2D(i.TEXTURE_2D,0,Lt,at.width,at.height,0,vt,Ot,at.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){B&&ht&&e.texStorage3D(i.TEXTURE_2D_ARRAY,St,Lt,qt[0].width,qt[0].height,at.depth);for(let lt=0,K=qt.length;lt<K;lt++)if(xt=qt[lt],R.format!==_n)if(vt!==null)if(B){if(pt)if(R.layerUpdates.size>0){let Ct=Ac(xt.width,xt.height,R.format,R.type);for(let Vt of R.layerUpdates){let de=xt.data.subarray(Vt*Ct/xt.data.BYTES_PER_ELEMENT,(Vt+1)*Ct/xt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,lt,0,0,Vt,xt.width,xt.height,1,vt,de)}R.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,lt,0,0,0,xt.width,xt.height,at.depth,vt,xt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,lt,Lt,xt.width,xt.height,at.depth,0,xt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else B?pt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,lt,0,0,0,xt.width,xt.height,at.depth,vt,Ot,xt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,lt,Lt,xt.width,xt.height,at.depth,0,vt,Ot,xt.data)}else{B&&ht&&e.texStorage2D(i.TEXTURE_2D,St,Lt,qt[0].width,qt[0].height);for(let lt=0,K=qt.length;lt<K;lt++)xt=qt[lt],R.format!==_n?vt!==null?B?pt&&e.compressedTexSubImage2D(i.TEXTURE_2D,lt,0,0,xt.width,xt.height,vt,xt.data):e.compressedTexImage2D(i.TEXTURE_2D,lt,Lt,xt.width,xt.height,0,xt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):B?pt&&e.texSubImage2D(i.TEXTURE_2D,lt,0,0,xt.width,xt.height,vt,Ot,xt.data):e.texImage2D(i.TEXTURE_2D,lt,Lt,xt.width,xt.height,0,vt,Ot,xt.data)}else if(R.isDataArrayTexture)if(B){if(ht&&e.texStorage3D(i.TEXTURE_2D_ARRAY,St,Lt,at.width,at.height,at.depth),pt)if(R.layerUpdates.size>0){let lt=Ac(at.width,at.height,R.format,R.type);for(let K of R.layerUpdates){let Ct=at.data.subarray(K*lt/at.data.BYTES_PER_ELEMENT,(K+1)*lt/at.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,K,at.width,at.height,1,vt,Ot,Ct)}R.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,at.width,at.height,at.depth,vt,Ot,at.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Lt,at.width,at.height,at.depth,0,vt,Ot,at.data);else if(R.isData3DTexture)B?(ht&&e.texStorage3D(i.TEXTURE_3D,St,Lt,at.width,at.height,at.depth),pt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,at.width,at.height,at.depth,vt,Ot,at.data)):e.texImage3D(i.TEXTURE_3D,0,Lt,at.width,at.height,at.depth,0,vt,Ot,at.data);else if(R.isFramebufferTexture){if(ht)if(B)e.texStorage2D(i.TEXTURE_2D,St,Lt,at.width,at.height);else{let lt=at.width,K=at.height;for(let Ct=0;Ct<St;Ct++)e.texImage2D(i.TEXTURE_2D,Ct,Lt,lt,K,0,vt,Ot,null),lt>>=1,K>>=1}}else if(qt.length>0){if(B&&ht){let lt=kt(qt[0]);e.texStorage2D(i.TEXTURE_2D,St,Lt,lt.width,lt.height)}for(let lt=0,K=qt.length;lt<K;lt++)xt=qt[lt],B?pt&&e.texSubImage2D(i.TEXTURE_2D,lt,0,0,vt,Ot,xt):e.texImage2D(i.TEXTURE_2D,lt,Lt,vt,Ot,xt);R.generateMipmaps=!1}else if(B){if(ht){let lt=kt(at);e.texStorage2D(i.TEXTURE_2D,St,Lt,lt.width,lt.height)}pt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,vt,Ot,at)}else e.texImage2D(i.TEXTURE_2D,0,Lt,vt,Ot,at);g(R)&&p(q),Pt.__version=Y.version,R.onUpdate&&R.onUpdate(R)}L.__version=R.version}function tt(L,R,H){if(R.image.length!==6)return;let q=Bt(L,R),et=R.source;e.bindTexture(i.TEXTURE_CUBE_MAP,L.__webglTexture,i.TEXTURE0+H);let Y=n.get(et);if(et.version!==Y.__version||q===!0){e.activeTexture(i.TEXTURE0+H);let Pt=te.getPrimaries(te.workingColorSpace),ut=R.colorSpace===oi?null:te.getPrimaries(R.colorSpace),At=R.colorSpace===oi||Pt===ut?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,R.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,R.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,At);let Rt=R.isCompressedTexture||R.image[0].isCompressedTexture,at=R.image[0]&&R.image[0].isDataTexture,vt=[];for(let K=0;K<6;K++)!Rt&&!at?vt[K]=_(R.image[K],!0,s.maxCubemapSize):vt[K]=at?R.image[K].image:R.image[K],vt[K]=Ht(R,vt[K]);let Ot=vt[0],Lt=r.convert(R.format,R.colorSpace),xt=r.convert(R.type),qt=S(R.internalFormat,Lt,xt,R.colorSpace),B=R.isVideoTexture!==!0,ht=Y.__version===void 0||q===!0,pt=et.dataReady,St=v(R,Ot);It(i.TEXTURE_CUBE_MAP,R);let lt;if(Rt){B&&ht&&e.texStorage2D(i.TEXTURE_CUBE_MAP,St,qt,Ot.width,Ot.height);for(let K=0;K<6;K++){lt=vt[K].mipmaps;for(let Ct=0;Ct<lt.length;Ct++){let Vt=lt[Ct];R.format!==_n?Lt!==null?B?pt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,Ct,0,0,Vt.width,Vt.height,Lt,Vt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,Ct,qt,Vt.width,Vt.height,0,Vt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):B?pt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,Ct,0,0,Vt.width,Vt.height,Lt,xt,Vt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,Ct,qt,Vt.width,Vt.height,0,Lt,xt,Vt.data)}}}else{if(lt=R.mipmaps,B&&ht){lt.length>0&&St++;let K=kt(vt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,St,qt,K.width,K.height)}for(let K=0;K<6;K++)if(at){B?pt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,vt[K].width,vt[K].height,Lt,xt,vt[K].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,qt,vt[K].width,vt[K].height,0,Lt,xt,vt[K].data);for(let Ct=0;Ct<lt.length;Ct++){let de=lt[Ct].image[K].image;B?pt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,Ct+1,0,0,de.width,de.height,Lt,xt,de.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,Ct+1,qt,de.width,de.height,0,Lt,xt,de.data)}}else{B?pt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,Lt,xt,vt[K]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,qt,Lt,xt,vt[K]);for(let Ct=0;Ct<lt.length;Ct++){let Vt=lt[Ct];B?pt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,Ct+1,0,0,Lt,xt,Vt.image[K]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,Ct+1,qt,Lt,xt,Vt.image[K])}}}g(R)&&p(i.TEXTURE_CUBE_MAP),Y.__version=et.version,R.onUpdate&&R.onUpdate(R)}L.__version=R.version}function _t(L,R,H,q,et,Y){let Pt=r.convert(H.format,H.colorSpace),ut=r.convert(H.type),At=S(H.internalFormat,Pt,ut,H.colorSpace),Rt=n.get(R),at=n.get(H);if(at.__renderTarget=R,!Rt.__hasExternalTextures){let vt=Math.max(1,R.width>>Y),Ot=Math.max(1,R.height>>Y);et===i.TEXTURE_3D||et===i.TEXTURE_2D_ARRAY?e.texImage3D(et,Y,At,vt,Ot,R.depth,0,Pt,ut,null):e.texImage2D(et,Y,At,vt,Ot,0,Pt,ut,null)}e.bindFramebuffer(i.FRAMEBUFFER,L),ot(R)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,q,et,at.__webglTexture,0,ft(R)):(et===i.TEXTURE_2D||et>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&et<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,q,et,at.__webglTexture,Y),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Tt(L,R,H){if(i.bindRenderbuffer(i.RENDERBUFFER,L),R.depthBuffer){let q=R.depthTexture,et=q&&q.isDepthTexture?q.type:null,Y=y(R.stencilBuffer,et),Pt=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ut=ft(R);ot(R)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ut,Y,R.width,R.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,ut,Y,R.width,R.height):i.renderbufferStorage(i.RENDERBUFFER,Y,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Pt,i.RENDERBUFFER,L)}else{let q=R.textures;for(let et=0;et<q.length;et++){let Y=q[et],Pt=r.convert(Y.format,Y.colorSpace),ut=r.convert(Y.type),At=S(Y.internalFormat,Pt,ut,Y.colorSpace),Rt=ft(R);H&&ot(R)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Rt,At,R.width,R.height):ot(R)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Rt,At,R.width,R.height):i.renderbufferStorage(i.RENDERBUFFER,At,R.width,R.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Mt(L,R){if(R&&R.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,L),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let q=n.get(R.depthTexture);q.__renderTarget=R,(!q.__webglTexture||R.depthTexture.image.width!==R.width||R.depthTexture.image.height!==R.height)&&(R.depthTexture.image.width=R.width,R.depthTexture.image.height=R.height,R.depthTexture.needsUpdate=!0),F(R.depthTexture,0);let et=q.__webglTexture,Y=ft(R);if(R.depthTexture.format===Ts)ot(R)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,et,0,Y):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,et,0);else if(R.depthTexture.format===Hs)ot(R)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,et,0,Y):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,et,0);else throw new Error("Unknown depthTexture format")}function Zt(L){let R=n.get(L),H=L.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==L.depthTexture){let q=L.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),q){let et=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,q.removeEventListener("dispose",et)};q.addEventListener("dispose",et),R.__depthDisposeCallback=et}R.__boundDepthTexture=q}if(L.depthTexture&&!R.__autoAllocateDepthBuffer){if(H)throw new Error("target.depthTexture not supported in Cube render targets");let q=L.texture.mipmaps;q&&q.length>0?Mt(R.__webglFramebuffer[0],L):Mt(R.__webglFramebuffer,L)}else if(H){R.__webglDepthbuffer=[];for(let q=0;q<6;q++)if(e.bindFramebuffer(i.FRAMEBUFFER,R.__webglFramebuffer[q]),R.__webglDepthbuffer[q]===void 0)R.__webglDepthbuffer[q]=i.createRenderbuffer(),Tt(R.__webglDepthbuffer[q],L,!1);else{let et=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Y=R.__webglDepthbuffer[q];i.bindRenderbuffer(i.RENDERBUFFER,Y),i.framebufferRenderbuffer(i.FRAMEBUFFER,et,i.RENDERBUFFER,Y)}}else{let q=L.texture.mipmaps;if(q&&q.length>0?e.bindFramebuffer(i.FRAMEBUFFER,R.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=i.createRenderbuffer(),Tt(R.__webglDepthbuffer,L,!1);else{let et=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Y=R.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Y),i.framebufferRenderbuffer(i.FRAMEBUFFER,et,i.RENDERBUFFER,Y)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function re(L,R,H){let q=n.get(L);R!==void 0&&_t(q.__webglFramebuffer,L,L.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),H!==void 0&&Zt(L)}function N(L){let R=L.texture,H=n.get(L),q=n.get(R);L.addEventListener("dispose",w);let et=L.textures,Y=L.isWebGLCubeRenderTarget===!0,Pt=et.length>1;if(Pt||(q.__webglTexture===void 0&&(q.__webglTexture=i.createTexture()),q.__version=R.version,o.memory.textures++),Y){H.__webglFramebuffer=[];for(let ut=0;ut<6;ut++)if(R.mipmaps&&R.mipmaps.length>0){H.__webglFramebuffer[ut]=[];for(let At=0;At<R.mipmaps.length;At++)H.__webglFramebuffer[ut][At]=i.createFramebuffer()}else H.__webglFramebuffer[ut]=i.createFramebuffer()}else{if(R.mipmaps&&R.mipmaps.length>0){H.__webglFramebuffer=[];for(let ut=0;ut<R.mipmaps.length;ut++)H.__webglFramebuffer[ut]=i.createFramebuffer()}else H.__webglFramebuffer=i.createFramebuffer();if(Pt)for(let ut=0,At=et.length;ut<At;ut++){let Rt=n.get(et[ut]);Rt.__webglTexture===void 0&&(Rt.__webglTexture=i.createTexture(),o.memory.textures++)}if(L.samples>0&&ot(L)===!1){H.__webglMultisampledFramebuffer=i.createFramebuffer(),H.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let ut=0;ut<et.length;ut++){let At=et[ut];H.__webglColorRenderbuffer[ut]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,H.__webglColorRenderbuffer[ut]);let Rt=r.convert(At.format,At.colorSpace),at=r.convert(At.type),vt=S(At.internalFormat,Rt,at,At.colorSpace,L.isXRRenderTarget===!0),Ot=ft(L);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ot,vt,L.width,L.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ut,i.RENDERBUFFER,H.__webglColorRenderbuffer[ut])}i.bindRenderbuffer(i.RENDERBUFFER,null),L.depthBuffer&&(H.__webglDepthRenderbuffer=i.createRenderbuffer(),Tt(H.__webglDepthRenderbuffer,L,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Y){e.bindTexture(i.TEXTURE_CUBE_MAP,q.__webglTexture),It(i.TEXTURE_CUBE_MAP,R);for(let ut=0;ut<6;ut++)if(R.mipmaps&&R.mipmaps.length>0)for(let At=0;At<R.mipmaps.length;At++)_t(H.__webglFramebuffer[ut][At],L,R,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,At);else _t(H.__webglFramebuffer[ut],L,R,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0);g(R)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Pt){for(let ut=0,At=et.length;ut<At;ut++){let Rt=et[ut],at=n.get(Rt),vt=i.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(vt=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(vt,at.__webglTexture),It(vt,Rt),_t(H.__webglFramebuffer,L,Rt,i.COLOR_ATTACHMENT0+ut,vt,0),g(Rt)&&p(vt)}e.unbindTexture()}else{let ut=i.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(ut=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ut,q.__webglTexture),It(ut,R),R.mipmaps&&R.mipmaps.length>0)for(let At=0;At<R.mipmaps.length;At++)_t(H.__webglFramebuffer[At],L,R,i.COLOR_ATTACHMENT0,ut,At);else _t(H.__webglFramebuffer,L,R,i.COLOR_ATTACHMENT0,ut,0);g(R)&&p(ut),e.unbindTexture()}L.depthBuffer&&Zt(L)}function it(L){let R=L.textures;for(let H=0,q=R.length;H<q;H++){let et=R[H];if(g(et)){let Y=x(L),Pt=n.get(et).__webglTexture;e.bindTexture(Y,Pt),p(Y),e.unbindTexture()}}}let Q=[],j=[];function J(L){if(L.samples>0){if(ot(L)===!1){let R=L.textures,H=L.width,q=L.height,et=i.COLOR_BUFFER_BIT,Y=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Pt=n.get(L),ut=R.length>1;if(ut)for(let Rt=0;Rt<R.length;Rt++)e.bindFramebuffer(i.FRAMEBUFFER,Pt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Rt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Pt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Rt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Pt.__webglMultisampledFramebuffer);let At=L.texture.mipmaps;At&&At.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Pt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Pt.__webglFramebuffer);for(let Rt=0;Rt<R.length;Rt++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(et|=i.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(et|=i.STENCIL_BUFFER_BIT)),ut){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Pt.__webglColorRenderbuffer[Rt]);let at=n.get(R[Rt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,at,0)}i.blitFramebuffer(0,0,H,q,0,0,H,q,et,i.NEAREST),l===!0&&(Q.length=0,j.length=0,Q.push(i.COLOR_ATTACHMENT0+Rt),L.depthBuffer&&L.resolveDepthBuffer===!1&&(Q.push(Y),j.push(Y),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,j)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Q))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ut)for(let Rt=0;Rt<R.length;Rt++){e.bindFramebuffer(i.FRAMEBUFFER,Pt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Rt,i.RENDERBUFFER,Pt.__webglColorRenderbuffer[Rt]);let at=n.get(R[Rt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Pt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Rt,i.TEXTURE_2D,at,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Pt.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&l){let R=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[R])}}}function ft(L){return Math.min(s.maxSamples,L.samples)}function ot(L){let R=n.get(L);return L.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function dt(L){let R=o.render.frame;h.get(L)!==R&&(h.set(L,R),L.update())}function Ht(L,R){let H=L.colorSpace,q=L.format,et=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||H!==ki&&H!==oi&&(te.getTransfer(H)===ce?(q!==_n||et!==Cn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",H)),R}function kt(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=P,this.resetTextureUnits=A,this.setTexture2D=F,this.setTexture2DArray=O,this.setTexture3D=W,this.setTextureCube=V,this.rebindTextures=re,this.setupRenderTarget=N,this.updateRenderTargetMipmap=it,this.updateMultisampleRenderTarget=J,this.setupDepthRenderbuffer=Zt,this.setupFrameBufferTexture=_t,this.useMultisampledRTT=ot}function F_(i,t){function e(n,s=oi){let r,o=te.getTransfer(s);if(n===Cn)return i.UNSIGNED_BYTE;if(n===Ea)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ta)return i.UNSIGNED_SHORT_5_5_5_1;if(n===dc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===pc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===uc)return i.BYTE;if(n===fc)return i.SHORT;if(n===Bs)return i.UNSIGNED_SHORT;if(n===Sa)return i.INT;if(n===Ai)return i.UNSIGNED_INT;if(n===Pn)return i.FLOAT;if(n===zs)return i.HALF_FLOAT;if(n===mc)return i.ALPHA;if(n===gc)return i.RGB;if(n===_n)return i.RGBA;if(n===Ts)return i.DEPTH_COMPONENT;if(n===Hs)return i.DEPTH_STENCIL;if(n===wa)return i.RED;if(n===Aa)return i.RED_INTEGER;if(n===_c)return i.RG;if(n===Ra)return i.RG_INTEGER;if(n===Ca)return i.RGBA_INTEGER;if(n===Yr||n===Zr||n===$r||n===Jr)if(o===ce)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Yr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Zr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===$r)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Jr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Yr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Zr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===$r)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Jr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Pa||n===Ia||n===Da||n===La)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Pa)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ia)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Da)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===La)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ua||n===Na||n===Fa)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ua||n===Na)return o===ce?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Fa)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Oa||n===Ba||n===za||n===ka||n===Ha||n===Va||n===Ga||n===Wa||n===Xa||n===qa||n===Ya||n===Za||n===$a||n===Ja)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Oa)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ba)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===za)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ka)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ha)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Va)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ga)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Wa)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Xa)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===qa)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ya)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Za)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===$a)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ja)return o===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ja||n===Qa||n===Ka)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===ja)return o===ce?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Qa)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ka)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===tl||n===el||n===nl||n===il)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===tl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===el)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===nl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===il)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ks?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var O_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,B_=`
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

}`,kc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new wr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new qe({vertexShader:O_,fragmentShader:B_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Et(new De(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Hc=class extends On{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,f=null,d=null,u=null,m=null,_=typeof XRWebGLBinding<"u",g=new kc,p={},x=e.getContextAttributes(),S=null,y=null,v=[],E=[],w=new $,C=null,b=new Be;b.viewport=new le;let M=new Be;M.viewport=new le;let T=[b,M],A=new ca,P=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let tt=v[Z];return tt===void 0&&(tt=new Cs,v[Z]=tt),tt.getTargetRaySpace()},this.getControllerGrip=function(Z){let tt=v[Z];return tt===void 0&&(tt=new Cs,v[Z]=tt),tt.getGripSpace()},this.getHand=function(Z){let tt=v[Z];return tt===void 0&&(tt=new Cs,v[Z]=tt),tt.getHandSpace()};function F(Z){let tt=E.indexOf(Z.inputSource);if(tt===-1)return;let _t=v[tt];_t!==void 0&&(_t.update(Z.inputSource,Z.frame,c||o),_t.dispatchEvent({type:Z.type,data:Z.inputSource}))}function O(){s.removeEventListener("select",F),s.removeEventListener("selectstart",F),s.removeEventListener("selectend",F),s.removeEventListener("squeeze",F),s.removeEventListener("squeezestart",F),s.removeEventListener("squeezeend",F),s.removeEventListener("end",O),s.removeEventListener("inputsourceschange",W);for(let Z=0;Z<v.length;Z++){let tt=E[Z];tt!==null&&(E[Z]=null,v[Z].disconnect(tt))}P=null,D=null,g.reset();for(let Z in p)delete p[Z];t.setRenderTarget(S),u=null,d=null,f=null,s=null,y=null,Wt.stop(),n.isPresenting=!1,t.setPixelRatio(C),t.setSize(w.width,w.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){a=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return d!==null?d:u},this.getBinding=function(){return f===null&&_&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(S=t.getRenderTarget(),s.addEventListener("select",F),s.addEventListener("selectstart",F),s.addEventListener("selectend",F),s.addEventListener("squeeze",F),s.addEventListener("squeezestart",F),s.addEventListener("squeezeend",F),s.addEventListener("end",O),s.addEventListener("inputsourceschange",W),x.xrCompatible!==!0&&await e.makeXRCompatible(),C=t.getPixelRatio(),t.getSize(w),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let _t=null,Tt=null,Mt=null;x.depth&&(Mt=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,_t=x.stencil?Hs:Ts,Tt=x.stencil?ks:Ai);let Zt={colorFormat:e.RGBA8,depthFormat:Mt,scaleFactor:r};f=this.getBinding(),d=f.createProjectionLayer(Zt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),y=new Bn(d.textureWidth,d.textureHeight,{format:_n,type:Cn,depthTexture:new Tr(d.textureWidth,d.textureHeight,Tt,void 0,void 0,void 0,void 0,void 0,void 0,_t),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let _t={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,e,_t),s.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),y=new Bn(u.framebufferWidth,u.framebufferHeight,{format:_n,type:Cn,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Wt.setContext(s),Wt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function W(Z){for(let tt=0;tt<Z.removed.length;tt++){let _t=Z.removed[tt],Tt=E.indexOf(_t);Tt>=0&&(E[Tt]=null,v[Tt].disconnect(_t))}for(let tt=0;tt<Z.added.length;tt++){let _t=Z.added[tt],Tt=E.indexOf(_t);if(Tt===-1){for(let Zt=0;Zt<v.length;Zt++)if(Zt>=E.length){E.push(_t),Tt=Zt;break}else if(E[Zt]===null){E[Zt]=_t,Tt=Zt;break}if(Tt===-1)break}let Mt=v[Tt];Mt&&Mt.connect(_t)}}let V=new U,st=new U;function nt(Z,tt,_t){V.setFromMatrixPosition(tt.matrixWorld),st.setFromMatrixPosition(_t.matrixWorld);let Tt=V.distanceTo(st),Mt=tt.projectionMatrix.elements,Zt=_t.projectionMatrix.elements,re=Mt[14]/(Mt[10]-1),N=Mt[14]/(Mt[10]+1),it=(Mt[9]+1)/Mt[5],Q=(Mt[9]-1)/Mt[5],j=(Mt[8]-1)/Mt[0],J=(Zt[8]+1)/Zt[0],ft=re*j,ot=re*J,dt=Tt/(-j+J),Ht=dt*-j;if(tt.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(Ht),Z.translateZ(dt),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),Mt[10]===-1)Z.projectionMatrix.copy(tt.projectionMatrix),Z.projectionMatrixInverse.copy(tt.projectionMatrixInverse);else{let kt=re+dt,L=N+dt,R=ft-Ht,H=ot+(Tt-Ht),q=it*N/L*kt,et=Q*N/L*kt;Z.projectionMatrix.makePerspective(R,H,q,et,kt,L),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function mt(Z,tt){tt===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(tt.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let tt=Z.near,_t=Z.far;g.texture!==null&&(g.depthNear>0&&(tt=g.depthNear),g.depthFar>0&&(_t=g.depthFar)),A.near=M.near=b.near=tt,A.far=M.far=b.far=_t,(P!==A.near||D!==A.far)&&(s.updateRenderState({depthNear:A.near,depthFar:A.far}),P=A.near,D=A.far),A.layers.mask=Z.layers.mask|6,b.layers.mask=A.layers.mask&3,M.layers.mask=A.layers.mask&5;let Tt=Z.parent,Mt=A.cameras;mt(A,Tt);for(let Zt=0;Zt<Mt.length;Zt++)mt(Mt[Zt],Tt);Mt.length===2?nt(A,b,M):A.projectionMatrix.copy(b.projectionMatrix),It(Z,A,Tt)};function It(Z,tt,_t){_t===null?Z.matrix.copy(tt.matrixWorld):(Z.matrix.copy(_t.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(tt.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(tt.projectionMatrix),Z.projectionMatrixInverse.copy(tt.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=Hi*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return A},this.getFoveation=function(){if(!(d===null&&u===null))return l},this.setFoveation=function(Z){l=Z,d!==null&&(d.fixedFoveation=Z),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=Z)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(A)},this.getCameraTexture=function(Z){return p[Z]};let Bt=null;function Jt(Z,tt){if(h=tt.getViewerPose(c||o),m=tt,h!==null){let _t=h.views;u!==null&&(t.setRenderTargetFramebuffer(y,u.framebuffer),t.setRenderTarget(y));let Tt=!1;_t.length!==A.cameras.length&&(A.cameras.length=0,Tt=!0);for(let N=0;N<_t.length;N++){let it=_t[N],Q=null;if(u!==null)Q=u.getViewport(it);else{let J=f.getViewSubImage(d,it);Q=J.viewport,N===0&&(t.setRenderTargetTextures(y,J.colorTexture,J.depthStencilTexture),t.setRenderTarget(y))}let j=T[N];j===void 0&&(j=new Be,j.layers.enable(N),j.viewport=new le,T[N]=j),j.matrix.fromArray(it.transform.matrix),j.matrix.decompose(j.position,j.quaternion,j.scale),j.projectionMatrix.fromArray(it.projectionMatrix),j.projectionMatrixInverse.copy(j.projectionMatrix).invert(),j.viewport.set(Q.x,Q.y,Q.width,Q.height),N===0&&(A.matrix.copy(j.matrix),A.matrix.decompose(A.position,A.quaternion,A.scale)),Tt===!0&&A.cameras.push(j)}let Mt=s.enabledFeatures;if(Mt&&Mt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){f=n.getBinding();let N=f.getDepthInformation(_t[0]);N&&N.isValid&&N.texture&&g.init(N,s.renderState)}if(Mt&&Mt.includes("camera-access")&&_){t.state.unbindTexture(),f=n.getBinding();for(let N=0;N<_t.length;N++){let it=_t[N].camera;if(it){let Q=p[it];Q||(Q=new wr,p[it]=Q);let j=f.getCameraImage(it);Q.sourceTexture=j}}}}for(let _t=0;_t<v.length;_t++){let Tt=E[_t],Mt=v[_t];Tt!==null&&Mt!==void 0&&Mt.update(Tt,tt,c||o)}Bt&&Bt(Z,tt),tt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:tt}),m=null}let Wt=new ju;Wt.setAnimationLoop(Jt),this.setAnimationLoop=function(Z){Bt=Z},this.dispose=function(){}}},Qi=new Xe,z_=new $t;function k_(i,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,Sc(i)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,x,S,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),f(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p)):p.isMeshStandardMaterial?(r(g,p),d(g,p),p.isMeshPhysicalMaterial&&u(g,p,y)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),_(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?l(g,p,x,S):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===Pe&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===Pe&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let x=t.get(p),S=x.envMap,y=x.envMapRotation;S&&(g.envMap.value=S,Qi.copy(y),Qi.x*=-1,Qi.y*=-1,Qi.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(Qi.y*=-1,Qi.z*=-1),g.envMapRotation.value.setFromMatrix4(z_.makeRotationFromEuler(Qi)),g.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,x,S){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*x,g.scale.value=S*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function f(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function d(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function u(g,p,x){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Pe&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=x.texture,g.transmissionSamplerSize.value.set(x.width,x.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function _(g,p){let x=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(x.matrixWorld),g.nearDistance.value=x.shadow.camera.near,g.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function H_(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(x,S){let y=S.program;n.uniformBlockBinding(x,y)}function c(x,S){let y=s[x.id];y===void 0&&(m(x),y=h(x),s[x.id]=y,x.addEventListener("dispose",g));let v=S.program;n.updateUBOMapping(x,v);let E=t.render.frame;r[x.id]!==E&&(d(x),r[x.id]=E)}function h(x){let S=f();x.__bindingPointIndex=S;let y=i.createBuffer(),v=x.__size,E=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,v,E),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,S,y),y}function f(){for(let x=0;x<a;x++)if(o.indexOf(x)===-1)return o.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(x){let S=s[x.id],y=x.uniforms,v=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let E=0,w=y.length;E<w;E++){let C=Array.isArray(y[E])?y[E]:[y[E]];for(let b=0,M=C.length;b<M;b++){let T=C[b];if(u(T,E,b,v)===!0){let A=T.__offset,P=Array.isArray(T.value)?T.value:[T.value],D=0;for(let F=0;F<P.length;F++){let O=P[F],W=_(O);typeof O=="number"||typeof O=="boolean"?(T.__data[0]=O,i.bufferSubData(i.UNIFORM_BUFFER,A+D,T.__data)):O.isMatrix3?(T.__data[0]=O.elements[0],T.__data[1]=O.elements[1],T.__data[2]=O.elements[2],T.__data[3]=0,T.__data[4]=O.elements[3],T.__data[5]=O.elements[4],T.__data[6]=O.elements[5],T.__data[7]=0,T.__data[8]=O.elements[6],T.__data[9]=O.elements[7],T.__data[10]=O.elements[8],T.__data[11]=0):(O.toArray(T.__data,D),D+=W.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,A,T.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(x,S,y,v){let E=x.value,w=S+"_"+y;if(v[w]===void 0)return typeof E=="number"||typeof E=="boolean"?v[w]=E:v[w]=E.clone(),!0;{let C=v[w];if(typeof E=="number"||typeof E=="boolean"){if(C!==E)return v[w]=E,!0}else if(C.equals(E)===!1)return C.copy(E),!0}return!1}function m(x){let S=x.uniforms,y=0,v=16;for(let w=0,C=S.length;w<C;w++){let b=Array.isArray(S[w])?S[w]:[S[w]];for(let M=0,T=b.length;M<T;M++){let A=b[M],P=Array.isArray(A.value)?A.value:[A.value];for(let D=0,F=P.length;D<F;D++){let O=P[D],W=_(O),V=y%v,st=V%W.boundary,nt=V+st;y+=st,nt!==0&&v-nt<W.storage&&(y+=v-nt),A.__data=new Float32Array(W.storage/Float32Array.BYTES_PER_ELEMENT),A.__offset=y,y+=W.storage}}}let E=y%v;return E>0&&(y+=v-E),x.__size=y,x.__cache={},this}function _(x){let S={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(S.boundary=4,S.storage=4):x.isVector2?(S.boundary=8,S.storage=8):x.isVector3||x.isColor?(S.boundary=16,S.storage=12):x.isVector4?(S.boundary=16,S.storage=16):x.isMatrix3?(S.boundary=48,S.storage=48):x.isMatrix4?(S.boundary=64,S.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),S}function g(x){let S=x.target;S.removeEventListener("dispose",g);let y=o.indexOf(S.__bindingPointIndex);o.splice(y,1),i.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function p(){for(let x in s)i.deleteBuffer(s[x]);o=[],s={},r={}}return{bind:l,update:c,dispose:p}}var ll=class{constructor(t={}){let{canvas:e=xu(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let u;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");u=n.getContextAttributes().alpha}else u=o;let m=new Uint32Array(4),_=new Int32Array(4),g=null,p=null,x=[],S=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ri,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let y=this,v=!1;this._outputColorSpace=Se;let E=0,w=0,C=null,b=-1,M=null,T=new le,A=new le,P=null,D=new rt(0),F=0,O=e.width,W=e.height,V=1,st=null,nt=null,mt=new le(0,0,O,W),It=new le(0,0,O,W),Bt=!1,Jt=new Ds,Wt=!1,Z=!1,tt=new $t,_t=new U,Tt=new le,Mt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Zt=!1;function re(){return C===null?V:1}let N=n;function it(I,z){return e.getContext(I,z)}try{let I={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",pt,!1),e.addEventListener("webglcontextrestored",St,!1),e.addEventListener("webglcontextcreationerror",lt,!1),N===null){let z="webgl2";if(N=it(z,I),N===null)throw it(z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(I){throw console.error("THREE.WebGLRenderer: "+I.message),I}let Q,j,J,ft,ot,dt,Ht,kt,L,R,H,q,et,Y,Pt,ut,At,Rt,at,vt,Ot,Lt,xt,qt;function B(){Q=new rg(N),Q.init(),Lt=new F_(N,Q),j=new Q0(N,Q,t,Lt),J=new U_(N,Q),j.reversedDepthBuffer&&d&&J.buffers.depth.setReversed(!0),ft=new lg(N),ot=new M_,dt=new N_(N,Q,J,ot,j,Lt,ft),Ht=new tg(y),kt=new sg(y),L=new pp(N),xt=new J0(N,L),R=new og(N,L,ft,xt),H=new hg(N,R,L,ft),at=new cg(N,j,dt),ut=new K0(ot),q=new v_(y,Ht,kt,Q,j,xt,ut),et=new k_(y,ot),Y=new S_,Pt=new C_(Q),Rt=new $0(y,Ht,kt,J,H,u,l),At=new D_(y,H,j),qt=new H_(N,ft,j,J),vt=new j0(N,Q,ft),Ot=new ag(N,Q,ft),ft.programs=q.programs,y.capabilities=j,y.extensions=Q,y.properties=ot,y.renderLists=Y,y.shadowMap=At,y.state=J,y.info=ft}B();let ht=new Hc(y,N);this.xr=ht,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let I=Q.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){let I=Q.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(I){I!==void 0&&(V=I,this.setSize(O,W,!1))},this.getSize=function(I){return I.set(O,W)},this.setSize=function(I,z,G=!0){if(ht.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}O=I,W=z,e.width=Math.floor(I*V),e.height=Math.floor(z*V),G===!0&&(e.style.width=I+"px",e.style.height=z+"px"),this.setViewport(0,0,I,z)},this.getDrawingBufferSize=function(I){return I.set(O*V,W*V).floor()},this.setDrawingBufferSize=function(I,z,G){O=I,W=z,V=G,e.width=Math.floor(I*G),e.height=Math.floor(z*G),this.setViewport(0,0,I,z)},this.getCurrentViewport=function(I){return I.copy(T)},this.getViewport=function(I){return I.copy(mt)},this.setViewport=function(I,z,G,X){I.isVector4?mt.set(I.x,I.y,I.z,I.w):mt.set(I,z,G,X),J.viewport(T.copy(mt).multiplyScalar(V).round())},this.getScissor=function(I){return I.copy(It)},this.setScissor=function(I,z,G,X){I.isVector4?It.set(I.x,I.y,I.z,I.w):It.set(I,z,G,X),J.scissor(A.copy(It).multiplyScalar(V).round())},this.getScissorTest=function(){return Bt},this.setScissorTest=function(I){J.setScissorTest(Bt=I)},this.setOpaqueSort=function(I){st=I},this.setTransparentSort=function(I){nt=I},this.getClearColor=function(I){return I.copy(Rt.getClearColor())},this.setClearColor=function(){Rt.setClearColor(...arguments)},this.getClearAlpha=function(){return Rt.getClearAlpha()},this.setClearAlpha=function(){Rt.setClearAlpha(...arguments)},this.clear=function(I=!0,z=!0,G=!0){let X=0;if(I){let k=!1;if(C!==null){let ct=C.texture.format;k=ct===Ca||ct===Ra||ct===Aa}if(k){let ct=C.texture.type,yt=ct===Cn||ct===Ai||ct===Bs||ct===ks||ct===Ea||ct===Ta,wt=Rt.getClearColor(),bt=Rt.getClearAlpha(),Ft=wt.r,zt=wt.g,Ut=wt.b;yt?(m[0]=Ft,m[1]=zt,m[2]=Ut,m[3]=bt,N.clearBufferuiv(N.COLOR,0,m)):(_[0]=Ft,_[1]=zt,_[2]=Ut,_[3]=bt,N.clearBufferiv(N.COLOR,0,_))}else X|=N.COLOR_BUFFER_BIT}z&&(X|=N.DEPTH_BUFFER_BIT),G&&(X|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",pt,!1),e.removeEventListener("webglcontextrestored",St,!1),e.removeEventListener("webglcontextcreationerror",lt,!1),Rt.dispose(),Y.dispose(),Pt.dispose(),ot.dispose(),Ht.dispose(),kt.dispose(),H.dispose(),xt.dispose(),qt.dispose(),q.dispose(),ht.dispose(),ht.removeEventListener("sessionstart",Dn),ht.removeEventListener("sessionend",Zc),Ii.stop()};function pt(I){I.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),v=!0}function St(){console.log("THREE.WebGLRenderer: Context Restored."),v=!1;let I=ft.autoReset,z=At.enabled,G=At.autoUpdate,X=At.needsUpdate,k=At.type;B(),ft.autoReset=I,At.enabled=z,At.autoUpdate=G,At.needsUpdate=X,At.type=k}function lt(I){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function K(I){let z=I.target;z.removeEventListener("dispose",K),Ct(z)}function Ct(I){Vt(I),ot.remove(I)}function Vt(I){let z=ot.get(I).programs;z!==void 0&&(z.forEach(function(G){q.releaseProgram(G)}),I.isShaderMaterial&&q.releaseShaderCache(I))}this.renderBufferDirect=function(I,z,G,X,k,ct){z===null&&(z=Mt);let yt=k.isMesh&&k.matrixWorld.determinant()<0,wt=Of(I,z,G,X,k);J.setMaterial(X,yt);let bt=G.index,Ft=1;if(X.wireframe===!0){if(bt=R.getWireframeAttribute(G),bt===void 0)return;Ft=2}let zt=G.drawRange,Ut=G.attributes.position,jt=zt.start*Ft,he=(zt.start+zt.count)*Ft;ct!==null&&(jt=Math.max(jt,ct.start*Ft),he=Math.min(he,(ct.start+ct.count)*Ft)),bt!==null?(jt=Math.max(jt,0),he=Math.min(he,bt.count)):Ut!=null&&(jt=Math.max(jt,0),he=Math.min(he,Ut.count));let we=he-jt;if(we<0||we===1/0)return;xt.setup(k,X,wt,G,bt);let me,fe=vt;if(bt!==null&&(me=L.get(bt),fe=Ot,fe.setIndex(me)),k.isMesh)X.wireframe===!0?(J.setLineWidth(X.wireframeLinewidth*re()),fe.setMode(N.LINES)):fe.setMode(N.TRIANGLES);else if(k.isLine){let Nt=X.linewidth;Nt===void 0&&(Nt=1),J.setLineWidth(Nt*re()),k.isLineSegments?fe.setMode(N.LINES):k.isLineLoop?fe.setMode(N.LINE_LOOP):fe.setMode(N.LINE_STRIP)}else k.isPoints?fe.setMode(N.POINTS):k.isSprite&&fe.setMode(N.TRIANGLES);if(k.isBatchedMesh)if(k._multiDrawInstances!==null)ws("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),fe.renderMultiDrawInstances(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount,k._multiDrawInstances);else if(Q.get("WEBGL_multi_draw"))fe.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{let Nt=k._multiDrawStarts,Me=k._multiDrawCounts,ne=k._multiDrawCount,sn=bt?L.get(bt).bytesPerElement:1,os=ot.get(X).currentProgram.getUniforms();for(let rn=0;rn<ne;rn++)os.setValue(N,"_gl_DrawID",rn),fe.render(Nt[rn]/sn,Me[rn])}else if(k.isInstancedMesh)fe.renderInstances(jt,we,k.count);else if(G.isInstancedBufferGeometry){let Nt=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,Me=Math.min(G.instanceCount,Nt);fe.renderInstances(jt,we,Me)}else fe.render(jt,we)};function de(I,z,G){I.transparent===!0&&I.side===pe&&I.forceSinglePass===!1?(I.side=Pe,I.needsUpdate=!0,ro(I,z,G),I.side=Tn,I.needsUpdate=!0,ro(I,z,G),I.side=pe):ro(I,z,G)}this.compile=function(I,z,G=null){G===null&&(G=I),p=Pt.get(G),p.init(z),S.push(p),G.traverseVisible(function(k){k.isLight&&k.layers.test(z.layers)&&(p.pushLight(k),k.castShadow&&p.pushShadow(k))}),I!==G&&I.traverseVisible(function(k){k.isLight&&k.layers.test(z.layers)&&(p.pushLight(k),k.castShadow&&p.pushShadow(k))}),p.setupLights();let X=new Set;return I.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;let ct=k.material;if(ct)if(Array.isArray(ct))for(let yt=0;yt<ct.length;yt++){let wt=ct[yt];de(wt,G,k),X.add(wt)}else de(ct,G,k),X.add(ct)}),p=S.pop(),X},this.compileAsync=function(I,z,G=null){let X=this.compile(I,z,G);return new Promise(k=>{function ct(){if(X.forEach(function(yt){ot.get(yt).currentProgram.isReady()&&X.delete(yt)}),X.size===0){k(I);return}setTimeout(ct,10)}Q.get("KHR_parallel_shader_compile")!==null?ct():setTimeout(ct,10)})};let oe=null;function Xn(I){oe&&oe(I)}function Dn(){Ii.stop()}function Zc(){Ii.start()}let Ii=new ju;Ii.setAnimationLoop(Xn),typeof self<"u"&&Ii.setContext(self),this.setAnimationLoop=function(I){oe=I,ht.setAnimationLoop(I),I===null?Ii.stop():Ii.start()},ht.addEventListener("sessionstart",Dn),ht.addEventListener("sessionend",Zc),this.render=function(I,z){if(z!==void 0&&z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(v===!0)return;if(I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),ht.enabled===!0&&ht.isPresenting===!0&&(ht.cameraAutoUpdate===!0&&ht.updateCamera(z),z=ht.getCamera()),I.isScene===!0&&I.onBeforeRender(y,I,z,C),p=Pt.get(I,S.length),p.init(z),S.push(p),tt.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),Jt.setFromProjectionMatrix(tt,En,z.reversedDepth),Z=this.localClippingEnabled,Wt=ut.init(this.clippingPlanes,Z),g=Y.get(I,x.length),g.init(),x.push(g),ht.enabled===!0&&ht.isPresenting===!0){let ct=y.xr.getDepthSensingMesh();ct!==null&&xl(ct,z,-1/0,y.sortObjects)}xl(I,z,0,y.sortObjects),g.finish(),y.sortObjects===!0&&g.sort(st,nt),Zt=ht.enabled===!1||ht.isPresenting===!1||ht.hasDepthSensing()===!1,Zt&&Rt.addToRenderList(g,I),this.info.render.frame++,Wt===!0&&ut.beginShadows();let G=p.state.shadowsArray;At.render(G,I,z),Wt===!0&&ut.endShadows(),this.info.autoReset===!0&&this.info.reset();let X=g.opaque,k=g.transmissive;if(p.setupLights(),z.isArrayCamera){let ct=z.cameras;if(k.length>0)for(let yt=0,wt=ct.length;yt<wt;yt++){let bt=ct[yt];Jc(X,k,I,bt)}Zt&&Rt.render(I);for(let yt=0,wt=ct.length;yt<wt;yt++){let bt=ct[yt];$c(g,I,bt,bt.viewport)}}else k.length>0&&Jc(X,k,I,z),Zt&&Rt.render(I),$c(g,I,z);C!==null&&w===0&&(dt.updateMultisampleRenderTarget(C),dt.updateRenderTargetMipmap(C)),I.isScene===!0&&I.onAfterRender(y,I,z),xt.resetDefaultState(),b=-1,M=null,S.pop(),S.length>0?(p=S[S.length-1],Wt===!0&&ut.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,x.pop(),x.length>0?g=x[x.length-1]:g=null};function xl(I,z,G,X){if(I.visible===!1)return;if(I.layers.test(z.layers)){if(I.isGroup)G=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update(z);else if(I.isLight)p.pushLight(I),I.castShadow&&p.pushShadow(I);else if(I.isSprite){if(!I.frustumCulled||Jt.intersectsSprite(I)){X&&Tt.setFromMatrixPosition(I.matrixWorld).applyMatrix4(tt);let yt=H.update(I),wt=I.material;wt.visible&&g.push(I,yt,wt,G,Tt.z,null)}}else if((I.isMesh||I.isLine||I.isPoints)&&(!I.frustumCulled||Jt.intersectsObject(I))){let yt=H.update(I),wt=I.material;if(X&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),Tt.copy(I.boundingSphere.center)):(yt.boundingSphere===null&&yt.computeBoundingSphere(),Tt.copy(yt.boundingSphere.center)),Tt.applyMatrix4(I.matrixWorld).applyMatrix4(tt)),Array.isArray(wt)){let bt=yt.groups;for(let Ft=0,zt=bt.length;Ft<zt;Ft++){let Ut=bt[Ft],jt=wt[Ut.materialIndex];jt&&jt.visible&&g.push(I,yt,jt,G,Tt.z,Ut)}}else wt.visible&&g.push(I,yt,wt,G,Tt.z,null)}}let ct=I.children;for(let yt=0,wt=ct.length;yt<wt;yt++)xl(ct[yt],z,G,X)}function $c(I,z,G,X){let k=I.opaque,ct=I.transmissive,yt=I.transparent;p.setupLightsView(G),Wt===!0&&ut.setGlobalState(y.clippingPlanes,G),X&&J.viewport(T.copy(X)),k.length>0&&so(k,z,G),ct.length>0&&so(ct,z,G),yt.length>0&&so(yt,z,G),J.buffers.depth.setTest(!0),J.buffers.depth.setMask(!0),J.buffers.color.setMask(!0),J.setPolygonOffset(!1)}function Jc(I,z,G,X){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[X.id]===void 0&&(p.state.transmissionRenderTarget[X.id]=new Bn(1,1,{generateMipmaps:!0,type:Q.has("EXT_color_buffer_half_float")||Q.has("EXT_color_buffer_float")?zs:Cn,minFilter:wi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:te.workingColorSpace}));let ct=p.state.transmissionRenderTarget[X.id],yt=X.viewport||T;ct.setSize(yt.z*y.transmissionResolutionScale,yt.w*y.transmissionResolutionScale);let wt=y.getRenderTarget(),bt=y.getActiveCubeFace(),Ft=y.getActiveMipmapLevel();y.setRenderTarget(ct),y.getClearColor(D),F=y.getClearAlpha(),F<1&&y.setClearColor(16777215,.5),y.clear(),Zt&&Rt.render(G);let zt=y.toneMapping;y.toneMapping=ri;let Ut=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),p.setupLightsView(X),Wt===!0&&ut.setGlobalState(y.clippingPlanes,X),so(I,G,X),dt.updateMultisampleRenderTarget(ct),dt.updateRenderTargetMipmap(ct),Q.has("WEBGL_multisampled_render_to_texture")===!1){let jt=!1;for(let he=0,we=z.length;he<we;he++){let me=z[he],fe=me.object,Nt=me.geometry,Me=me.material,ne=me.group;if(Me.side===pe&&fe.layers.test(X.layers)){let sn=Me.side;Me.side=Pe,Me.needsUpdate=!0,jc(fe,G,X,Nt,Me,ne),Me.side=sn,Me.needsUpdate=!0,jt=!0}}jt===!0&&(dt.updateMultisampleRenderTarget(ct),dt.updateRenderTargetMipmap(ct))}y.setRenderTarget(wt,bt,Ft),y.setClearColor(D,F),Ut!==void 0&&(X.viewport=Ut),y.toneMapping=zt}function so(I,z,G){let X=z.isScene===!0?z.overrideMaterial:null;for(let k=0,ct=I.length;k<ct;k++){let yt=I[k],wt=yt.object,bt=yt.geometry,Ft=yt.group,zt=yt.material;zt.allowOverride===!0&&X!==null&&(zt=X),wt.layers.test(G.layers)&&jc(wt,z,G,bt,zt,Ft)}}function jc(I,z,G,X,k,ct){I.onBeforeRender(y,z,G,X,k,ct),I.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),k.onBeforeRender(y,z,G,X,I,ct),k.transparent===!0&&k.side===pe&&k.forceSinglePass===!1?(k.side=Pe,k.needsUpdate=!0,y.renderBufferDirect(G,z,X,k,I,ct),k.side=Tn,k.needsUpdate=!0,y.renderBufferDirect(G,z,X,k,I,ct),k.side=pe):y.renderBufferDirect(G,z,X,k,I,ct),I.onAfterRender(y,z,G,X,k,ct)}function ro(I,z,G){z.isScene!==!0&&(z=Mt);let X=ot.get(I),k=p.state.lights,ct=p.state.shadowsArray,yt=k.state.version,wt=q.getParameters(I,k.state,ct,z,G),bt=q.getProgramCacheKey(wt),Ft=X.programs;X.environment=I.isMeshStandardMaterial?z.environment:null,X.fog=z.fog,X.envMap=(I.isMeshStandardMaterial?kt:Ht).get(I.envMap||X.environment),X.envMapRotation=X.environment!==null&&I.envMap===null?z.environmentRotation:I.envMapRotation,Ft===void 0&&(I.addEventListener("dispose",K),Ft=new Map,X.programs=Ft);let zt=Ft.get(bt);if(zt!==void 0){if(X.currentProgram===zt&&X.lightsStateVersion===yt)return Kc(I,wt),zt}else wt.uniforms=q.getUniforms(I),I.onBeforeCompile(wt,y),zt=q.acquireProgram(wt,bt),Ft.set(bt,zt),X.uniforms=wt.uniforms;let Ut=X.uniforms;return(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)&&(Ut.clippingPlanes=ut.uniform),Kc(I,wt),X.needsLights=zf(I),X.lightsStateVersion=yt,X.needsLights&&(Ut.ambientLightColor.value=k.state.ambient,Ut.lightProbe.value=k.state.probe,Ut.directionalLights.value=k.state.directional,Ut.directionalLightShadows.value=k.state.directionalShadow,Ut.spotLights.value=k.state.spot,Ut.spotLightShadows.value=k.state.spotShadow,Ut.rectAreaLights.value=k.state.rectArea,Ut.ltc_1.value=k.state.rectAreaLTC1,Ut.ltc_2.value=k.state.rectAreaLTC2,Ut.pointLights.value=k.state.point,Ut.pointLightShadows.value=k.state.pointShadow,Ut.hemisphereLights.value=k.state.hemi,Ut.directionalShadowMap.value=k.state.directionalShadowMap,Ut.directionalShadowMatrix.value=k.state.directionalShadowMatrix,Ut.spotShadowMap.value=k.state.spotShadowMap,Ut.spotLightMatrix.value=k.state.spotLightMatrix,Ut.spotLightMap.value=k.state.spotLightMap,Ut.pointShadowMap.value=k.state.pointShadowMap,Ut.pointShadowMatrix.value=k.state.pointShadowMatrix),X.currentProgram=zt,X.uniformsList=null,zt}function Qc(I){if(I.uniformsList===null){let z=I.currentProgram.getUniforms();I.uniformsList=Ws.seqWithValue(z.seq,I.uniforms)}return I.uniformsList}function Kc(I,z){let G=ot.get(I);G.outputColorSpace=z.outputColorSpace,G.batching=z.batching,G.batchingColor=z.batchingColor,G.instancing=z.instancing,G.instancingColor=z.instancingColor,G.instancingMorph=z.instancingMorph,G.skinning=z.skinning,G.morphTargets=z.morphTargets,G.morphNormals=z.morphNormals,G.morphColors=z.morphColors,G.morphTargetsCount=z.morphTargetsCount,G.numClippingPlanes=z.numClippingPlanes,G.numIntersection=z.numClipIntersection,G.vertexAlphas=z.vertexAlphas,G.vertexTangents=z.vertexTangents,G.toneMapping=z.toneMapping}function Of(I,z,G,X,k){z.isScene!==!0&&(z=Mt),dt.resetTextureUnits();let ct=z.fog,yt=X.isMeshStandardMaterial?z.environment:null,wt=C===null?y.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:ki,bt=(X.isMeshStandardMaterial?kt:Ht).get(X.envMap||yt),Ft=X.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,zt=!!G.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Ut=!!G.morphAttributes.position,jt=!!G.morphAttributes.normal,he=!!G.morphAttributes.color,we=ri;X.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(we=y.toneMapping);let me=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,fe=me!==void 0?me.length:0,Nt=ot.get(X),Me=p.state.lights;if(Wt===!0&&(Z===!0||I!==M)){let $e=I===M&&X.id===b;ut.setState(X,I,$e)}let ne=!1;X.version===Nt.__version?(Nt.needsLights&&Nt.lightsStateVersion!==Me.state.version||Nt.outputColorSpace!==wt||k.isBatchedMesh&&Nt.batching===!1||!k.isBatchedMesh&&Nt.batching===!0||k.isBatchedMesh&&Nt.batchingColor===!0&&k.colorTexture===null||k.isBatchedMesh&&Nt.batchingColor===!1&&k.colorTexture!==null||k.isInstancedMesh&&Nt.instancing===!1||!k.isInstancedMesh&&Nt.instancing===!0||k.isSkinnedMesh&&Nt.skinning===!1||!k.isSkinnedMesh&&Nt.skinning===!0||k.isInstancedMesh&&Nt.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&Nt.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&Nt.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&Nt.instancingMorph===!1&&k.morphTexture!==null||Nt.envMap!==bt||X.fog===!0&&Nt.fog!==ct||Nt.numClippingPlanes!==void 0&&(Nt.numClippingPlanes!==ut.numPlanes||Nt.numIntersection!==ut.numIntersection)||Nt.vertexAlphas!==Ft||Nt.vertexTangents!==zt||Nt.morphTargets!==Ut||Nt.morphNormals!==jt||Nt.morphColors!==he||Nt.toneMapping!==we||Nt.morphTargetsCount!==fe)&&(ne=!0):(ne=!0,Nt.__version=X.version);let sn=Nt.currentProgram;ne===!0&&(sn=ro(X,z,k));let os=!1,rn=!1,Qs=!1,be=sn.getUniforms(),fn=Nt.uniforms;if(J.useProgram(sn.program)&&(os=!0,rn=!0,Qs=!0),X.id!==b&&(b=X.id,rn=!0),os||M!==I){J.buffers.depth.getReversed()&&I.reversedDepth!==!0&&(I._reversedDepth=!0,I.updateProjectionMatrix()),be.setValue(N,"projectionMatrix",I.projectionMatrix),be.setValue(N,"viewMatrix",I.matrixWorldInverse);let Qe=be.map.cameraPosition;Qe!==void 0&&Qe.setValue(N,_t.setFromMatrixPosition(I.matrixWorld)),j.logarithmicDepthBuffer&&be.setValue(N,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&be.setValue(N,"isOrthographic",I.isOrthographicCamera===!0),M!==I&&(M=I,rn=!0,Qs=!0)}if(k.isSkinnedMesh){be.setOptional(N,k,"bindMatrix"),be.setOptional(N,k,"bindMatrixInverse");let $e=k.skeleton;$e&&($e.boneTexture===null&&$e.computeBoneTexture(),be.setValue(N,"boneTexture",$e.boneTexture,dt))}k.isBatchedMesh&&(be.setOptional(N,k,"batchingTexture"),be.setValue(N,"batchingTexture",k._matricesTexture,dt),be.setOptional(N,k,"batchingIdTexture"),be.setValue(N,"batchingIdTexture",k._indirectTexture,dt),be.setOptional(N,k,"batchingColorTexture"),k._colorsTexture!==null&&be.setValue(N,"batchingColorTexture",k._colorsTexture,dt));let dn=G.morphAttributes;if((dn.position!==void 0||dn.normal!==void 0||dn.color!==void 0)&&at.update(k,G,sn),(rn||Nt.receiveShadow!==k.receiveShadow)&&(Nt.receiveShadow=k.receiveShadow,be.setValue(N,"receiveShadow",k.receiveShadow)),X.isMeshGouraudMaterial&&X.envMap!==null&&(fn.envMap.value=bt,fn.flipEnvMap.value=bt.isCubeTexture&&bt.isRenderTargetTexture===!1?-1:1),X.isMeshStandardMaterial&&X.envMap===null&&z.environment!==null&&(fn.envMapIntensity.value=z.environmentIntensity),rn&&(be.setValue(N,"toneMappingExposure",y.toneMappingExposure),Nt.needsLights&&Bf(fn,Qs),ct&&X.fog===!0&&et.refreshFogUniforms(fn,ct),et.refreshMaterialUniforms(fn,X,V,W,p.state.transmissionRenderTarget[I.id]),Ws.upload(N,Qc(Nt),fn,dt)),X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(Ws.upload(N,Qc(Nt),fn,dt),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&be.setValue(N,"center",k.center),be.setValue(N,"modelViewMatrix",k.modelViewMatrix),be.setValue(N,"normalMatrix",k.normalMatrix),be.setValue(N,"modelMatrix",k.matrixWorld),X.isShaderMaterial||X.isRawShaderMaterial){let $e=X.uniformsGroups;for(let Qe=0,yl=$e.length;Qe<yl;Qe++){let Di=$e[Qe];qt.update(Di,sn),qt.bind(Di,sn)}}return sn}function Bf(I,z){I.ambientLightColor.needsUpdate=z,I.lightProbe.needsUpdate=z,I.directionalLights.needsUpdate=z,I.directionalLightShadows.needsUpdate=z,I.pointLights.needsUpdate=z,I.pointLightShadows.needsUpdate=z,I.spotLights.needsUpdate=z,I.spotLightShadows.needsUpdate=z,I.rectAreaLights.needsUpdate=z,I.hemisphereLights.needsUpdate=z}function zf(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(I,z,G){let X=ot.get(I);X.__autoAllocateDepthBuffer=I.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1&&(X.__useRenderToTexture=!1),ot.get(I.texture).__webglTexture=z,ot.get(I.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:G,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(I,z){let G=ot.get(I);G.__webglFramebuffer=z,G.__useDefaultFramebuffer=z===void 0};let kf=N.createFramebuffer();this.setRenderTarget=function(I,z=0,G=0){C=I,E=z,w=G;let X=!0,k=null,ct=!1,yt=!1;if(I){let bt=ot.get(I);if(bt.__useDefaultFramebuffer!==void 0)J.bindFramebuffer(N.FRAMEBUFFER,null),X=!1;else if(bt.__webglFramebuffer===void 0)dt.setupRenderTarget(I);else if(bt.__hasExternalTextures)dt.rebindTextures(I,ot.get(I.texture).__webglTexture,ot.get(I.depthTexture).__webglTexture);else if(I.depthBuffer){let Ut=I.depthTexture;if(bt.__boundDepthTexture!==Ut){if(Ut!==null&&ot.has(Ut)&&(I.width!==Ut.image.width||I.height!==Ut.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");dt.setupDepthRenderbuffer(I)}}let Ft=I.texture;(Ft.isData3DTexture||Ft.isDataArrayTexture||Ft.isCompressedArrayTexture)&&(yt=!0);let zt=ot.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(Array.isArray(zt[z])?k=zt[z][G]:k=zt[z],ct=!0):I.samples>0&&dt.useMultisampledRTT(I)===!1?k=ot.get(I).__webglMultisampledFramebuffer:Array.isArray(zt)?k=zt[G]:k=zt,T.copy(I.viewport),A.copy(I.scissor),P=I.scissorTest}else T.copy(mt).multiplyScalar(V).floor(),A.copy(It).multiplyScalar(V).floor(),P=Bt;if(G!==0&&(k=kf),J.bindFramebuffer(N.FRAMEBUFFER,k)&&X&&J.drawBuffers(I,k),J.viewport(T),J.scissor(A),J.setScissorTest(P),ct){let bt=ot.get(I.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+z,bt.__webglTexture,G)}else if(yt){let bt=z;for(let Ft=0;Ft<I.textures.length;Ft++){let zt=ot.get(I.textures[Ft]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+Ft,zt.__webglTexture,G,bt)}}else if(I!==null&&G!==0){let bt=ot.get(I.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,bt.__webglTexture,G)}b=-1},this.readRenderTargetPixels=function(I,z,G,X,k,ct,yt,wt=0){if(!(I&&I.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let bt=ot.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&yt!==void 0&&(bt=bt[yt]),bt){J.bindFramebuffer(N.FRAMEBUFFER,bt);try{let Ft=I.textures[wt],zt=Ft.format,Ut=Ft.type;if(!j.textureFormatReadable(zt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!j.textureTypeReadable(Ut)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=I.width-X&&G>=0&&G<=I.height-k&&(I.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+wt),N.readPixels(z,G,X,k,Lt.convert(zt),Lt.convert(Ut),ct))}finally{let Ft=C!==null?ot.get(C).__webglFramebuffer:null;J.bindFramebuffer(N.FRAMEBUFFER,Ft)}}},this.readRenderTargetPixelsAsync=async function(I,z,G,X,k,ct,yt,wt=0){if(!(I&&I.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let bt=ot.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&yt!==void 0&&(bt=bt[yt]),bt)if(z>=0&&z<=I.width-X&&G>=0&&G<=I.height-k){J.bindFramebuffer(N.FRAMEBUFFER,bt);let Ft=I.textures[wt],zt=Ft.format,Ut=Ft.type;if(!j.textureFormatReadable(zt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!j.textureTypeReadable(Ut))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let jt=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,jt),N.bufferData(N.PIXEL_PACK_BUFFER,ct.byteLength,N.STREAM_READ),I.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+wt),N.readPixels(z,G,X,k,Lt.convert(zt),Lt.convert(Ut),0);let he=C!==null?ot.get(C).__webglFramebuffer:null;J.bindFramebuffer(N.FRAMEBUFFER,he);let we=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await yu(N,we,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,jt),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,ct),N.deleteBuffer(jt),N.deleteSync(we),ct}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(I,z=null,G=0){let X=Math.pow(2,-G),k=Math.floor(I.image.width*X),ct=Math.floor(I.image.height*X),yt=z!==null?z.x:0,wt=z!==null?z.y:0;dt.setTexture2D(I,0),N.copyTexSubImage2D(N.TEXTURE_2D,G,0,0,yt,wt,k,ct),J.unbindTexture()};let Hf=N.createFramebuffer(),Vf=N.createFramebuffer();this.copyTextureToTexture=function(I,z,G=null,X=null,k=0,ct=null){ct===null&&(k!==0?(ws("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ct=k,k=0):ct=0);let yt,wt,bt,Ft,zt,Ut,jt,he,we,me=I.isCompressedTexture?I.mipmaps[ct]:I.image;if(G!==null)yt=G.max.x-G.min.x,wt=G.max.y-G.min.y,bt=G.isBox3?G.max.z-G.min.z:1,Ft=G.min.x,zt=G.min.y,Ut=G.isBox3?G.min.z:0;else{let dn=Math.pow(2,-k);yt=Math.floor(me.width*dn),wt=Math.floor(me.height*dn),I.isDataArrayTexture?bt=me.depth:I.isData3DTexture?bt=Math.floor(me.depth*dn):bt=1,Ft=0,zt=0,Ut=0}X!==null?(jt=X.x,he=X.y,we=X.z):(jt=0,he=0,we=0);let fe=Lt.convert(z.format),Nt=Lt.convert(z.type),Me;z.isData3DTexture?(dt.setTexture3D(z,0),Me=N.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(dt.setTexture2DArray(z,0),Me=N.TEXTURE_2D_ARRAY):(dt.setTexture2D(z,0),Me=N.TEXTURE_2D),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,z.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,z.unpackAlignment);let ne=N.getParameter(N.UNPACK_ROW_LENGTH),sn=N.getParameter(N.UNPACK_IMAGE_HEIGHT),os=N.getParameter(N.UNPACK_SKIP_PIXELS),rn=N.getParameter(N.UNPACK_SKIP_ROWS),Qs=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,me.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,me.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,Ft),N.pixelStorei(N.UNPACK_SKIP_ROWS,zt),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Ut);let be=I.isDataArrayTexture||I.isData3DTexture,fn=z.isDataArrayTexture||z.isData3DTexture;if(I.isDepthTexture){let dn=ot.get(I),$e=ot.get(z),Qe=ot.get(dn.__renderTarget),yl=ot.get($e.__renderTarget);J.bindFramebuffer(N.READ_FRAMEBUFFER,Qe.__webglFramebuffer),J.bindFramebuffer(N.DRAW_FRAMEBUFFER,yl.__webglFramebuffer);for(let Di=0;Di<bt;Di++)be&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,ot.get(I).__webglTexture,k,Ut+Di),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,ot.get(z).__webglTexture,ct,we+Di)),N.blitFramebuffer(Ft,zt,yt,wt,jt,he,yt,wt,N.DEPTH_BUFFER_BIT,N.NEAREST);J.bindFramebuffer(N.READ_FRAMEBUFFER,null),J.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(k!==0||I.isRenderTargetTexture||ot.has(I)){let dn=ot.get(I),$e=ot.get(z);J.bindFramebuffer(N.READ_FRAMEBUFFER,Hf),J.bindFramebuffer(N.DRAW_FRAMEBUFFER,Vf);for(let Qe=0;Qe<bt;Qe++)be?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,dn.__webglTexture,k,Ut+Qe):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,dn.__webglTexture,k),fn?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,$e.__webglTexture,ct,we+Qe):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,$e.__webglTexture,ct),k!==0?N.blitFramebuffer(Ft,zt,yt,wt,jt,he,yt,wt,N.COLOR_BUFFER_BIT,N.NEAREST):fn?N.copyTexSubImage3D(Me,ct,jt,he,we+Qe,Ft,zt,yt,wt):N.copyTexSubImage2D(Me,ct,jt,he,Ft,zt,yt,wt);J.bindFramebuffer(N.READ_FRAMEBUFFER,null),J.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else fn?I.isDataTexture||I.isData3DTexture?N.texSubImage3D(Me,ct,jt,he,we,yt,wt,bt,fe,Nt,me.data):z.isCompressedArrayTexture?N.compressedTexSubImage3D(Me,ct,jt,he,we,yt,wt,bt,fe,me.data):N.texSubImage3D(Me,ct,jt,he,we,yt,wt,bt,fe,Nt,me):I.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,ct,jt,he,yt,wt,fe,Nt,me.data):I.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,ct,jt,he,me.width,me.height,fe,me.data):N.texSubImage2D(N.TEXTURE_2D,ct,jt,he,yt,wt,fe,Nt,me);N.pixelStorei(N.UNPACK_ROW_LENGTH,ne),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,sn),N.pixelStorei(N.UNPACK_SKIP_PIXELS,os),N.pixelStorei(N.UNPACK_SKIP_ROWS,rn),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Qs),ct===0&&z.generateMipmaps&&N.generateMipmap(Me),J.unbindTexture()},this.initRenderTarget=function(I){ot.get(I).__webglFramebuffer===void 0&&dt.setupRenderTarget(I)},this.initTexture=function(I){I.isCubeTexture?dt.setTextureCube(I,0):I.isData3DTexture?dt.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?dt.setTexture2DArray(I,0):dt.setTexture2D(I,0),J.unbindTexture()},this.resetState=function(){E=0,w=0,C=null,J.reset(),xt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return En}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=te._getDrawingBufferColorSpace(t),e.unpackColorSpace=te._getUnpackColorSpace()}};var nf={type:"change"},Wc={type:"start"},rf={type:"end"},hl=new xi,sf=new Ke,V_=Math.cos(70*Mc.DEG2RAD),Fe=new U,nn=2*Math.PI,ue={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Gc=1e-6,ul=class extends Wr{constructor(t,e=null){super(t,e),this.state=ue.NONE,this.target=new U,this.cursor=new U,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Ei.ROTATE,MIDDLE:Ei.DOLLY,RIGHT:Ei.PAN},this.touches={ONE:Ti.ROTATE,TWO:Ti.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new U,this._lastQuaternion=new We,this._lastTargetPosition=new U,this._quat=new We().setFromUnitVectors(t.up,new U(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Os,this._sphericalDelta=new Os,this._scale=1,this._panOffset=new U,this._rotateStart=new $,this._rotateEnd=new $,this._rotateDelta=new $,this._panStart=new $,this._panEnd=new $,this._panDelta=new $,this._dollyStart=new $,this._dollyEnd=new $,this._dollyDelta=new $,this._dollyDirection=new U,this._mouse=new $,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=W_.bind(this),this._onPointerDown=G_.bind(this),this._onPointerUp=X_.bind(this),this._onContextMenu=Q_.bind(this),this._onMouseWheel=Z_.bind(this),this._onKeyDown=$_.bind(this),this._onTouchStart=J_.bind(this),this._onTouchMove=j_.bind(this),this._onMouseDown=q_.bind(this),this._onMouseMove=Y_.bind(this),this._interceptControlDown=K_.bind(this),this._interceptControlUp=tx.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(nf),this.update(),this.state=ue.NONE}update(t=null){let e=this.object.position;Fe.copy(e).sub(this.target),Fe.applyQuaternion(this._quat),this._spherical.setFromVector3(Fe),this.autoRotate&&this.state===ue.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=nn:n>Math.PI&&(n-=nn),s<-Math.PI?s+=nn:s>Math.PI&&(s-=nn),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(Fe.setFromSpherical(this._spherical),Fe.applyQuaternion(this._quatInverse),e.copy(this.target).add(Fe),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=Fe.length();o=this._clampDistance(a*this._scale);let l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let a=new U(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new U(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=Fe.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(hl.origin.copy(this.object.position),hl.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(hl.direction))<V_?this.object.lookAt(this.target):(sf.setFromNormalAndCoplanarPoint(this.object.up,this.target),hl.intersectPlane(sf,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Gc||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Gc||this._lastTargetPosition.distanceToSquared(this.target)>Gc?(this.dispatchEvent(nf),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?nn/60*this.autoRotateSpeed*t:nn/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){Fe.setFromMatrixColumn(e,0),Fe.multiplyScalar(-t),this._panOffset.add(Fe)}_panUp(t,e){this.screenSpacePanning===!0?Fe.setFromMatrixColumn(e,1):(Fe.setFromMatrixColumn(e,0),Fe.crossVectors(this.object.up,Fe)),Fe.multiplyScalar(t),this._panOffset.add(Fe)}_pan(t,e){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;Fe.copy(s).sub(this.target);let r=Fe.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/n.clientHeight,this.object.matrix),this._panUp(2*e*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=t-n.left,r=e-n.top,o=n.width,a=n.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(nn*this._rotateDelta.x/e.clientHeight),this._rotateUp(nn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(nn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-nn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(nn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-nn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),r=.5*(t.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(nn*this._rotateDelta.x/e.clientHeight),this._rotateUp(nn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new $,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function G_(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i)))}function W_(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function X_(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(rf),this.state=ue.NONE;break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function q_(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Ei.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=ue.DOLLY;break;case Ei.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=ue.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=ue.ROTATE}break;case Ei.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=ue.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=ue.PAN}break;default:this.state=ue.NONE}this.state!==ue.NONE&&this.dispatchEvent(Wc)}function Y_(i){switch(this.state){case ue.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case ue.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case ue.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function Z_(i){this.enabled===!1||this.enableZoom===!1||this.state!==ue.NONE||(i.preventDefault(),this.dispatchEvent(Wc),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(rf))}function $_(i){this.enabled!==!1&&this._handleKeyDown(i)}function J_(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case Ti.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=ue.TOUCH_ROTATE;break;case Ti.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=ue.TOUCH_PAN;break;default:this.state=ue.NONE}break;case 2:switch(this.touches.TWO){case Ti.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=ue.TOUCH_DOLLY_PAN;break;case Ti.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=ue.TOUCH_DOLLY_ROTATE;break;default:this.state=ue.NONE}break;default:this.state=ue.NONE}this.state!==ue.NONE&&this.dispatchEvent(Wc)}function j_(i){switch(this._trackPointer(i),this.state){case ue.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case ue.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case ue.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case ue.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=ue.NONE}}function Q_(i){this.enabled!==!1&&i.preventDefault()}function K_(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function tx(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var fl=class extends yi{constructor(){super();let t=new Qt;t.deleteAttribute("uv");let e=new se({side:Pe}),n=new se,s=new ii(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new Et(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let o=new en(t,n,6),a=new xe;a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),a.updateMatrix(),o.setMatrixAt(0,a.matrix),a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),a.updateMatrix(),o.setMatrixAt(1,a.matrix),a.position.set(6.167,.857,7.803),a.rotation.set(0,.561,0),a.scale.set(3.927,6.285,3.687),a.updateMatrix(),o.setMatrixAt(2,a.matrix),a.position.set(-2.017,.018,6.124),a.rotation.set(0,.333,0),a.scale.set(2.002,4.566,2.064),a.updateMatrix(),o.setMatrixAt(3,a.matrix),a.position.set(2.291,-.756,-2.621),a.rotation.set(0,-.286,0),a.scale.set(1.546,1.552,1.496),a.updateMatrix(),o.setMatrixAt(4,a.matrix),a.position.set(-2.193,-.369,-5.547),a.rotation.set(0,.516,0),a.scale.set(3.875,3.487,2.986),a.updateMatrix(),o.setMatrixAt(5,a.matrix),this.add(o);let l=new Et(t,qs(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new Et(t,qs(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let h=new Et(t,qs(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let f=new Et(t,qs(43));f.position.set(-.462,8.89,14.52),f.scale.set(4.38,5.441,.088),this.add(f);let d=new Et(t,qs(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);let u=new Et(t,qs(100));u.position.set(0,20,0),u.scale.set(1,.1,1),this.add(u)}dispose(){let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function qs(i){return new ke({color:0,emissive:16777215,emissiveIntensity:i})}var Kr=new U;function xn(i,t,e,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;Kr.copy(t),Kr[n]=0,Kr.normalize();let c=.5*o/(o+a),h=1-Kr.angleTo(i)/l;return Math.sign(Kr[e])===1?h*c:a/(o+a)+c+c*(1-h)}var ai=class i extends Qt{constructor(t=1,e=1,n=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new U,c=new U,h=new U(t,e,n).divideScalar(2).subScalar(r),f=this.attributes.position.array,d=this.attributes.normal.array,u=this.attributes.uv.array,m=f.length/6,_=new U,g=.5/o;for(let p=0,x=0;p<f.length;p+=3,x+=2)switch(l.fromArray(f,p),c.copy(l),c.x-=Math.sign(c.x)*g,c.y-=Math.sign(c.y)*g,c.z-=Math.sign(c.z)*g,c.normalize(),f[p+0]=h.x*Math.sign(l.x)+c.x*r,f[p+1]=h.y*Math.sign(l.y)+c.y*r,f[p+2]=h.z*Math.sign(l.z)+c.z*r,d[p+0]=c.x,d[p+1]=c.y,d[p+2]=c.z,Math.floor(p/m)){case 0:_.set(1,0,0),u[x+0]=xn(_,c,"z","y",r,n),u[x+1]=1-xn(_,c,"y","z",r,e);break;case 1:_.set(-1,0,0),u[x+0]=1-xn(_,c,"z","y",r,n),u[x+1]=1-xn(_,c,"y","z",r,e);break;case 2:_.set(0,1,0),u[x+0]=1-xn(_,c,"x","z",r,t),u[x+1]=xn(_,c,"z","x",r,n);break;case 3:_.set(0,-1,0),u[x+0]=1-xn(_,c,"x","z",r,t),u[x+1]=1-xn(_,c,"z","x",r,n);break;case 4:_.set(0,0,1),u[x+0]=1-xn(_,c,"x","y",r,t),u[x+1]=1-xn(_,c,"y","x",r,e);break;case 5:_.set(0,0,-1),u[x+0]=xn(_,c,"x","y",r,t),u[x+1]=1-xn(_,c,"y","x",r,e);break}}static fromJSON(t){return new i(t.width,t.height,t.depth,t.segments,t.radius)}};function ns(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new Kt,c=0;for(let h=0;h<i.length;++h){let f=i[h],d=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let u in f.attributes){if(!n.has(u))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+u+'" attribute exists among all geometries, or in none of them.'),null;r[u]===void 0&&(r[u]=[]),r[u].push(f.attributes[u]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let u in f.morphAttributes){if(!s.has(u))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[u]===void 0&&(o[u]=[]),o[u].push(f.morphAttributes[u])}if(t){let u;if(e)u=f.index.count;else if(f.attributes.position!==void 0)u=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,u,h),c+=u}}if(e){let h=0,f=[];for(let d=0;d<i.length;++d){let u=i[d].index;for(let m=0;m<u.count;++m)f.push(u.getX(m)+h);h+=i[d].attributes.position.count}l.setIndex(f)}for(let h in r){let f=of(r[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,f)}for(let h in o){let f=o[h][0].length;if(f===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<f;++d){let u=[];for(let _=0;_<o[h].length;++_)u.push(o[h][_][d]);let m=of(u);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(m)}}return l}function of(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new Le(o,e,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let f=l/e;for(let d=0,u=h.count;d<u;d++)for(let m=0;m<e;m++){let _=h.getComponent(d,m);a.setComponent(d+f,m,_)}}else o.set(h.array,l);l+=h.count*e}return s!==void 0&&(a.gpuType=s),a}var He=Math.PI,dl=class{constructor(){this.mats=new Map,this.bins=new Map,this.m=new $t}mat(t,e={}){if(t?.isMaterial)return t;let n=t+JSON.stringify(e);return this.mats.has(n)||this.mats.set(n,new se({color:t,roughness:.82,...e})),this.mats.get(n)}at(t,e,n,s=0){return this.m.makeRotationY(s).setPosition(t,e,n),this}put(t,e,n=0,s=0,r=0,o=0,a=0,l=0){t.index&&(t=t.toNonIndexed());for(let h of Object.keys(t.attributes))["position","normal","uv"].includes(h)||t.deleteAttribute(h);t.applyMatrix4(new $t().makeRotationFromEuler(new Xe(o,a,l)).setPosition(n,s,r)),t.applyMatrix4(this.m);let c=this.mat(e);this.bins.has(c)||this.bins.set(c,[]),this.bins.get(c).push(t)}box(t,e,n,s,r,o,a,l=.05){let c=Math.min(t,e,n);l=Math.min(l,c*.45),this.put(l>.03?new ai(t,e,n,l>.15?3:2,l):new Qt(t,e,n),a,s,r+e/2,o)}cyl(t,e,n,s,r,o,a,l=18){this.put(new Ce(t,e,n,l),a,s,r+n/2,o)}ball(t,e,n,s,r,o=1,a=14){let l=new ze(t,a,Math.round(a*.7));l.scale(1,o,1),this.put(l,r,e,n,s)}legs(t,e,n,s,r=.14,o=.12,a=0){for(let l of[-1,1])for(let c of[-1,1])this.box(r,n,r,l*(t/2-o),a,c*(e/2-o),s,.03)}flush(t){for(let[e,n]of this.bins){let s=new Et(ns(n),e);s.castShadow=!e.transparent,s.receiveShadow=!0,t.add(s)}this.bins.clear()}},Te=(i,t)=>"#"+new rt(i).multiplyScalar(t).getHexString(),Ri="#1b1a1a",li="#f2f0ea",Ys={metalness:.9,roughness:.25};function af(i,t,e,n,s,r,o,a=0){let l=new ze(.5,18,12),c=l.attributes.position;for(let h=0;h<c.count;h++){let f=d=>Math.sign(d)*Math.pow(Math.abs(d)*2,.55)/2;c.setXYZ(h,f(c.getX(h))*t,c.getY(h)*.5,f(c.getZ(h))*e)}l.computeVertexNormals(),i.put(l,o,n,s,r,a)}function lf(i,t,e,n,s,r,o,a,l="#3b3732"){i.box(t,n,e,0,s,0,a,.06),i.box(t+.1,.1,e+.1,0,s+n,0,Te(a,1.06),.03);let c=(n-.12)/r,h=(t-.1)/o;for(let f=0;f<r;f++)for(let d=0;d<o;d++){let u=-t/2+.05+h*(d+.5),m=s+.08+c*f;i.box(h-.1,c-.09,.08,u,m,e/2+.02,Te(a,1.12),.03);for(let _ of h>1.7?[-1,1]:[0])i.ball(.055,u+_*h*.28,m+c/2,e/2+.1,l,1,8)}}function Zs(i,t,e,n,s,r){let o=i.m.clone();i.m.multiply(new $t().makeRotationY(n).setPosition(t,0,e)),i.legs(1.45,1.45,1.45,s,.11,.08),i.box(1.5,.14,1.5,0,1.45,0,r||s,.06);for(let a of[-1,1])i.box(.11,1.7,.11,a*.64,1.5,-.66,s,.03);for(let a of[2.1,2.55,2.95])i.box(1.3,.2,.07,0,a,-.68,s,.03);i.m.copy(o)}function cf(i,t,e,n,s,r,o,a){for(let l=0;l<o;l++){let c=l*2.4,h=.35+a()*.75,f=new ze(.5,7,5);f.scale(.34*s,.03,s*(.8+a()*.4)),f.translate(0,0,s*.45),f.rotateX(-h),f.rotateY(c),i.put(f,l%3?r:Te(r,1.35),t,e+a()*s*.9,n)}}var Xc={bed(i,t,e,n){let s=n.wood||"#7a5a3c",r=n.c||"#e8e5de",o=e-.25,a=n.style;if(a==="iron"||a==="slat"){let h=a==="iron"?.09:.13;for(let[f,d]of[[-e/2+.1,a==="iron"?3.7:3.2],[e/2-.1,2.3]]){for(let m of[-1,1])i.box(h*1.6,d,h*1.6,m*(t/2-.1),0,f,s,.05);i.box(t-.1,h*1.4,h,0,d-.18,f,s,.04),i.box(t-.1,h,h,0,1,f,s,.03);let u=Math.round(t/.52);for(let m=1;m<u;m++)i.box(a==="iron"?.05:.2,d-1.15,.06,-t/2+t*m/u,1,f,s,.02)}for(let f of[-1,1])i.box(.12,.35,e-.2,f*(t/2-.08),.75,0,s,.03)}else if(i.box(t,.75,e,0,.25,0,s,.08),i.legs(t,e,.3,s,.25),a!=="house")i.box(t+.2,3.7,.32,0,.2,-e/2+.05,n.head||s,.14);else{for(let m of[-1,1])for(let _ of[-1,1])i.box(.17,5.1-1.2,.17,m*(t/2-.17/2),0,_*(e/2-.17/2),s,.03);for(let m of[-1,1])i.box(.17,.17,e,m*(t/2-.17/2),5.1-1.25,0,s,.03);let d=Math.hypot(t/2,1.25),u=Math.atan2(1.25,t/2);for(let m of[-1,1])for(let _ of[-1,1])i.put(new Qt(d,.17,.17),s,_*t/4,5.1-1.2+.63,m*(e/2-.17/2),0,0,-_*u);i.box(.17,.17,e,0,5.1-.02,0,s,.03),i.box(t,.9,.12,0,.9,-e/2+.1,s,.03)}let l=n.top||1.95;i.box(t-.22,l-.95,o,0,.95,0,"#f3f1ec",.18),i.box(t+.05,l-.95,o*.7,0,1.12,e*.5-o*.35-.05,r,.24),i.box(t+.08,.24,.95,0,l+.02,e*.5-o*.7+.35,n.fold||Te(r,1.08),.11),n.throw&&i.box(t+.14,l-.85,1.5,0,1.12,e/2-1.5,n.throw,.24);let c=t>4.4;for(let h of c?[-1,1]:[0]){let f=c?t*.44:t*.68;af(i,f,1.35,h*t*.235,l+.2,-e/2+1.1,n.pillow||"#faf8f3",-.32),n.sham&&af(i,f*.8,.95,h*t*.22,l+.3,-e/2+1.75,n.sham,-.5)}},nightstand(i,t,e,n){let s=n.h||1.9,r=n.c||"#7a5a3c";i.legs(t,e,.45,r),lf(i,t,e,s-.55,.4,2,1,r)},dresser(i,t,e,n){let s=n.h||2.9,r=n.c||"#8b8074";i.legs(t,e,.4,Te(r,.8)),lf(i,t,e,s-.45,.35,n.rows||3,n.cols||2,r,n.knob),n.mirror&&(i.box(t*.62,2.1,.12,0,s+.2,-e/2+.08,Te(r,.85),.05),i.box(t*.62-.3,1.8,.05,0,s+.35,-e/2+.16,i.mat("#cfd8de",{metalness:.9,roughness:.08}),0))},armoire(i,t,e,n){let s=n.h||5.2,r=n.c||"#8a5a34";i.box(t,s,e,0,0,0,r,.06),i.box(t+.25,.2,e+.2,0,s,0,Te(r,.9),.06);for(let o of[-1,1])i.box(t/2-.12,s-1.5,.08,o*t/4,1.25,e/2,Te(r,1.18),.04),i.ball(.07,o*.14,s*.55,e/2+.1,"#c9a24e",1,8);i.box(t-.2,.85,.08,0,.2,e/2,Te(r,1.18),.04)},desk(i,t,e,n){let s=n.c||"#c9b08a",r=2.45;if(i.box(t,.14,e,0,r,0,s,.04),i.legs(t,e,r,n.leg||s,.14),i.box(t-.3,.4,.08,0,r-.42,-e/2+.15,s,.02),n.drawers){i.box(1.3,1.9,e-.25,t/2-.8,r-1.95,0,Te(s,.95),.04);for(let o=0;o<3;o++)i.box(1.15,.55,.06,t/2-.8,r-1.9+o*.62,e/2-.1,Te(s,1.1),.03)}n.pc&&(i.box(2,1.15,.08,0,r+.55,-e/2+.45,Ri,.03),i.box(.7,.05,.5,0,r+.14,-e/2+.45,Ri,.02),i.box(.12,.5,.08,0,r+.14,-e/2+.4,Ri,0),i.box(1.4,.05,.45,0,r+.14,.2,"#3a3c40",.02)),n.chair!==!1&&Zs(i,0,e/2+.35,He,n.chair||s,n.seat)},table(i,t,e,n){let s=n.c||"#6d4a30",r=n.h||2.45;n.round?(i.cyl(t/2,t/2,.13,0,r,0,s,40),i.cyl(.22,.3,r,0,0,0,s),i.cyl(t*.27,t*.3,.14,0,0,0,s,24)):(i.box(t,.15,e,0,r,0,s,.05),i.box(t-.5,.3,e-.5,0,r-.3,0,Te(s,.9),.02),i.legs(t,e,r,s,.22,.25)),n.shelf&&i.box(t-.4,.1,e-.4,0,.45,0,s,.03);let o=n.chairs||0;if(n.round)for(let a=0;a<o;a++){let l=a/o*2*He+.4;Zs(i,Math.sin(l)*(t/2+.45),Math.cos(l)*(t/2+.45),l+He,n.cc||s,n.seat)}else{let a=Math.floor(o/2)-(o>5?1:0);for(let l=0;l<a;l++){let c=(l-(a-1)/2)*(t/a)*.9;Zs(i,c,e/2+.4,He,n.cc||s,n.seat),Zs(i,c,-e/2-.4,0,n.cc||s,n.seat)}o>5&&(Zs(i,t/2+.4,0,-He/2,n.cc||s,n.seat),Zs(i,-t/2-.4,0,He/2,n.cc||s,n.seat))}n.bowl&&i.cyl(.55,.3,.28,0,r+.13,0,"#dfe3e0",20)},sofa(i,t,e,n){let s=n.c||"#77736d",r=.62,o=Math.max(1,Math.round((t-2*r)/2.5)),a=t-2*r,l=n.arms??3;i.box(t,.75,e,0,.28,0,s,.14),i.box(t,2.35,.8,0,.35,-e/2+.4,s,.22),l&1&&i.box(r,1.75,e,-t/2+r/2,.3,0,s,.2),l&2&&i.box(r,1.75,e,t/2-r/2,.3,0,s,.2);let c=-t/2+(l&1?r:0),h=t/2-(l&2?r:0),f=(h-c)/o;for(let d=0;d<o;d++){let u=c+f*(d+.5);i.box(f-.06,.55,e-.85,u,.98,.38,Te(s,1.07),.17),i.put(new ai(f-.1,1.35,.55,3,.22),Te(s,1.04),u,2.1,-e/2+.98,-.16)}(n.pillows||[]).forEach((d,u)=>{let m=u%2?1:-1,_=m*(a/2-.6-Math.floor(u/2)*1.1),g=new ai(1.25,1.25,.42,3,.2);i.put(g,d,_,2.05,-e/2+1.42,-.35,0,m*.12)}),i.legs(t,e,.3,"#2c241e",.18,.25)},armchair(i,t,e,n){let s=n.c||"#5a3b2a";i.legs(t,e,.55,"#241a14",.17,.2),i.box(t-.2,.75,e-.2,0,.5,0,s,.15),i.box(t-.9,.42,e-.8,0,1.2,.2,Te(s,1.12),.17),i.put(new ai(t-.5,2.1,.6,3,.24),s,0,1.9,-e/2+.38,-.14);for(let r of[-1,1])i.box(.5,1.55,e-.15,r*(t/2-.25),.5,.05,s,.18);n.pillow&&i.put(new ai(1.1,1.1,.35,3,.17),n.pillow,0,2.05,-e/2+.95,-.3)},ottoman(i,t,e,n){i.box(t,1.25,e,0,.2,0,n.c||"#77736d",.24),i.legs(t,e,.25,"#2c241e",.16,.25)},rug(i,t,e,n){if(i.box(t,.06,e,0,.02,0,n.b||Te(n.c,.8),.02),i.box(t-.6,.07,e-.6,0,.02,0,n.c,.02),n.in&&(i.box(t-1.4,.08,e-1.4,0,.02,0,n.in,.02),i.box(t-1.7,.085,e-1.7,0,.02,0,n.c,.02)),n.shag){let r=Math.min(500,Math.round(t*e*7));for(let o=0;o<r;o++){let a=new Gi(.09,.2,4);i.put(a,o%2?n.c:Te(n.c,1.2),(n.rnd()-.5)*(t-.1),.14,(n.rnd()-.5)*(e-.1),(n.rnd()-.5)*.9,0,(n.rnd()-.5)*.9)}}},curtain(i,t,e,n){let r=n.pw||1.5;i.put(new Ce(.05,.05,t+.4,8),"#2a2522",0,5.15+.12,0,0,0,He/2);for(let o of n.side?[n.side]:[-1,1]){let a=new De(r,5.15,28,1),l=a.attributes.position;for(let c=0;c<l.count;c++)l.setZ(c,Math.sin(l.getX(c)/r*34)*.13);a.computeVertexNormals(),i.put(a,i.mat(n.c||"#d8d2c6",{side:pe,roughness:.95}),o*(t/2-r/2),5.15/2+.05,0)}},tub(i,t,e){i.box(t,1.55,.3,0,0,e/2-.15,li,.09),i.box(t,1.55,.3,0,0,-e/2+.15,li,.09),i.box(.35,1.55,e,t/2-.17,0,0,li,.09),i.box(.35,1.55,e,-t/2+.17,0,0,li,.09),i.box(t-.3,.35,e-.3,0,0,0,"#e6e6e2",.05),i.box(.12,.12,.5,-t/2+.4,1.7,0,i.mat("#c9ced2",Ys),.04)},spa(i,t,e,n){let r=n.c||"#c4a27e",o=new ni([[-t/2,e/2],[t/2,e/2],[t/2,-e*.1],[t*.1,-e/2],[-t/2,-e/2]].map(f=>new $(...f)));o.holes.push(new ei(new vi(-t*.06,e*.06,t*.38,e*.36,0,He*2).getPoints(36)));let a=new Mi(o,{depth:1.7,bevelEnabled:!1});a.rotateX(-He/2),i.put(a,r);let l=new zn(1,.045,8,40);l.rotateX(He/2),l.scale(t*.38,2.2,e*.36),i.put(l,li,-t*.06,1.7,-e*.06);let c=new Ce(1,.86,.9,40,1,!0);c.scale(t*.38,1,e*.36),i.put(c,i.mat("#efeee9",{side:pe}),-t*.06,1.7-.45,-e*.06);let h=new gn(1,40);h.rotateX(-He/2),h.scale(t*.36,1,e*.34),i.put(h,"#e9e8e3",-t*.06,.85,-e*.06)},shower(i,t,e,n){i.box(t,.35,e,0,0,0,n.c||"#a9876a",.04),i.box(t-.4,.05,e-.4,0,.34,0,"#6f6a63",0);let s=i.mat("#cfe4ea",{transparent:!0,opacity:.22,roughness:.05});for(let r of n.glass||["f","r"])r==="f"?i.box(t,4.8,.05,0,.35,e/2-.05,s,0):i.box(.05,4.8,e,(r==="r"?1:-1)*(t/2-.05),.35,0,s,0);i.cyl(.25,.3,.08,-t/2+.6,5,0,i.mat("#c9ced2",Ys))},toilet(i,t,e){i.box(1.5,1.3,.62,0,1.2,-e/2+.33,li,.12),i.box(1.55,.12,.68,0,2.5,-e/2+.33,li,.05);let n=new Ce(.72,.42,1.25,26);n.scale(1,1,1.28),i.put(n,li,0,.63,.35);let s=new Ce(.75,.75,.12,26);s.scale(1,1,1.28),i.put(s,"#fbfaf6",0,1.32,.35)},vanity(i,t,e,n){let s=n.c||"#d8cfba",r=2.7,o=n.sinks||1;i.box(t,r-.3,e-.15,0,.3,0,s,.04),i.box(t-.2,.32,e-.4,0,0,0,Te(s,.6),0),i.box(t+.1,.13,e,0,r,.02,n.t||"#cdb48c",.04),i.box(t+.1,.35,.08,0,r+.1,-e/2+.04,n.t||"#cdb48c",.02);let a=Math.max(2,Math.round(t/1.35));for(let l=0;l<a;l++){let c=-t/2+t*(l+.5)/a;i.box(t/a-.1,r-.85,.06,c,.42,e/2-.06,Te(s,1.1),.03),i.ball(.05,c+t/a*.3,r-.75,e/2+.03,"#2a2725",1,8)}for(let l=0;l<o;l++){let c=((l+.5)/o-.5)*t;new ze(.6,24,8,0,He*2,He/2,He/2).scale(1.15,.12,.72),i.put(new Ce(.62,.62,.03,28).scale(1.15,1,.75),"#fbfbf9",c,r+.14,.05),i.put(new Ce(.5,.5,.03,28).scale(1.15,1,.75),"#dfe1df",c,r+.15,.05),i.cyl(.05,.05,.5,c,r+.12,-e/2+.32,i.mat(n.tap||"#2a2725",{metalness:.6,roughness:.35})),i.box(.08,.07,.5,c,r+.56,-e/2+.52,i.mat(n.tap||"#2a2725",{metalness:.6,roughness:.35}),.02)}i.box(t*.92,2.05,.06,0,r+.55,-e/2+.04,i.mat("#c9d4db",{metalness:.92,roughness:.06}),0)},washer(i,t,e,n){for(let[s,r]of[[0,-t/4],[1,t/4]])i.box(t/2-.08,3.1,e,r,.05,0,n.c||"#f1f1ef",.08),i.put(new zn(.72,.09,10,30),"#9aa0a5",r,1.6,e/2),i.put(new Ce(.68,.68,.06,30),i.mat("#23282d",{roughness:.15,metalness:.3}),r,1.6,e/2,He/2),i.box(t/2-.3,.35,.05,r,2.65,e/2,"#33383d",.02)},fridge(i,t,e,n){let s=i.mat(n.c||"#b4b8bb",{metalness:.65,roughness:.35});i.box(t,5.4,e,0,.05,0,s,.08),i.box(.03,3.4,.05,0,2,e/2,"#55595d",0);for(let r of[-1,1])i.box(.08,2.2,.12,r*.2,2.5,e/2+.08,"#8b9094",.03);i.box(t,.04,.05,0,1.95,e/2,"#55595d",0)},counter(i,t,e,n){let s=n.c||"#efe9da",r=2.85,o=Math.max(1,Math.round(t/1.55));i.box(t,r-.32,e,0,.32,0,s,.03),i.box(t,.32,e-.35,0,0,-.1,"#4a4743",0),i.box(t+.06,.14,e+.12,0,r,.04,n.t||"#a98f73",.04);for(let a of n.island?[1,-1]:[1])for(let l=0;l<o;l++){let c=-t/2+t*(l+.5)/o;i.box(t/o-.12,r-1.15,.06,c,.42,a*(e/2+.01),Te(s,1.05),.03),i.box(t/o-.12,.5,.06,c,r-.62,a*(e/2+.01),Te(s,1.05),.03),i.ball(.05,c,r-.37,a*(e/2+.08),"#3a342e",1,8)}if(n.sink&&(i.box(2.3,.05,1.3,0,r+.12,.05,i.mat("#aab0b4",Ys),.02),i.box(2,.055,1,0,r+.12,.05,"#5d6266",.02),i.cyl(.05,.05,1,0,r+.14,-e/2+.25,i.mat("#c9ced2",Ys))),n.hob){i.box(2.5,.05,1.7,0,r+.13,0,"#17181a",.02);for(let a of[-.65,.65])for(let l of[-.42,.42]){let c=new zn(.28,.03,6,20);c.rotateX(He/2),i.put(c,"#4a4d50",a,r+.2,l)}}if(n.stools)for(let a=0;a<n.stools;a++){let l=((a+.5)/n.stools-.5)*t;i.cyl(.55,.55,.22,l,2.1,e/2+.9,n.sc||"#3b2a20");for(let c=0;c<4;c++)i.box(.1,2.1,.1,l+(c%2?.36:-.36),0,e/2+.9+(c>1?.36:-.36),n.lc||"#5a3a26",.02)}},bar(i,t,e,n){let s="#4d1815";i.box(t,3.35,e*.62,0,0,-e*.12,s,.06),i.box(t+.35,.18,e+.1,0,3.35,0,i.mat("#5e1f1a",{roughness:.3}),.07);let o=Math.round(t/1.9);for(let a=0;a<o;a++)i.box(t/o-.35,3.35-1,.07,-t/2+t*(a+.5)/o,.5,e*.19+.01,Te(s,1.35),.03);i.box(1.7,.04,.7,-t*.3,3.35+.18,.1,"#17181a",.01);for(let a=0;a<(n.stools||3);a++){let l=((a+.5)/(n.stools||3)-.5)*t*.92,c=e/2+.75;i.cyl(.62,.62,.25,l,2.35,c,i.mat("#141414",{roughness:.4})),i.cyl(.66,.6,.16,l,2.2,c,"#5c2415");for(let h of[-1,1])for(let f of[-1,1])i.box(.13,2.25,.13,l+h*.42,0,c+f*.42,"#5c2415",.03);for(let h of[-.45,0,.45])i.box(.13,1.35,.09,l+h,2.5,c+.56,"#5c2415",.03);i.box(1.25,.3,.11,l,3.75,c+.56,"#5c2415",.05)}},shelf(i,t,e,n){let s=n.c||"#d9c7a6",r=n.h||4.6,o=n.n||4;for(let l of[-1,1])i.box(.1,r,e,l*(t/2-.05),0,0,s,.02);i.box(t,r,.06,0,0,-e/2+.03,Te(s,.85),0);let a=n.pal||["#a8443a","#33608a","#d9b24c","#4d7a56","#e4ded2","#5b4a6e"];for(let l=0;l<=o;l++){let c=l*(r-.1)/o;if(i.box(t,.09,e,0,c,0,s,.02),l<o&&!n.empty){let h=-t/2+.16;for(;h<t/2-.35;){let f=.12+n.rnd()*.2,d=r/o*(.5+n.rnd()*.32);n.rnd()>.22&&i.box(f,d,e*.68,h+f/2,c+.09,-.05,a[Math.floor(n.rnd()*a.length)],.015),h+=f+.015}}}},clothes(i,t,e,n){i.box(t,.09,e,0,5.05,0,li,.02),i.put(new Ce(.05,.05,t,8),i.mat("#b9bec2",Ys),0,4.75,0,0,0,He/2);let s=n.pal||["#2d3e55","#8b97a3","#d9d4ca","#3a3a3d","#7c4a44","#5f7a6b","#b79a72","#ece9e3"];for(let r=-t/2+.12;r<t/2-.1;r+=.17+n.rnd()*.06)i.box(.13,(n.long?3.2:2.2)+n.rnd()*.7,e*.78,r,0,0,s[Math.floor(n.rnd()*s.length)],.04)},plant(i,t,e,n){let s=n.h||3.2;i.cyl(.55,.42,1,0,0,0,n.pot||"#e4dfd6",24),i.cyl(.5,.5,.04,0,.98,0,"#3b2b20",20);for(let r of[0,2,4])i.put(new Ce(.035,.05,s-.6,6),"#6d5a3c",Math.sin(r)*.12,1+(s-.6)/2,Math.cos(r)*.12,Math.cos(r)*.12,0,-Math.sin(r)*.12);cf(i,0,s*.55,0,1.15,"#3f6b38",16,n.rnd),cf(i,0,s*.85,0,.95,"#4b7a40",14,n.rnd)},art(i,t,e,n){i.box(t,n.h||1.5,.08,0,n.y||3.1,0,n.f||"#2f2a26",.02),i.box(t-.22,(n.h||1.5)-.22,.03,0,(n.y||3.1)+.11,.045,n.c||"#c9b8a5",0),n.c2&&i.box(t*.4,(n.h||1.5)*.35,.02,.05,(n.y||3.1)+(n.h||1.5)*.3,.065,n.c2,0)},crate(i,t,e,n){let s=n.h||1.5;i.box(t,s,e,0,0,0,n.c||"#cbb28a",.06),(n.toys||["#d9483b","#3f8fd2","#f0b93a","#59a65b"]).forEach((r,o)=>i.ball(.27,(o-1.5)*t*.2,s+.08,(o%2-.5)*e*.3,r,1,12))},blocks(i,t,e,n){(n.pal||["#d9483b","#f0b93a","#59a65b","#3f8fd2"]).forEach((s,r)=>i.box(t,.5,e,0,r*.5,0,s,.12))},mantel(i,t,e,n){let s=n.c||"#1c1b1b";for(let r of[-1,1])i.box(.85,4,e,r*(t/2-.42),0,0,s,.05);i.box(t,1.1,e,0,2.95,0,s,.04),i.box(t+.6,.22,e+.45,0,4.02,.1,s,.05),i.box(t-1.6,2.95,.1,0,0,.05,"#4a4642",0),i.box(t-3,2.1,.2,0,.1,.12,"#0c0b0b",.02),i.box(t+.4,.12,1.7,0,0,e/2+.6,"#3a3835",.03)},tv(i,t,e,n){let s=n.y||3;i.box(t,t*.57,.12,0,s,0,Ri,.04),n.stand&&i.box(t+1,1.7,1.3,0,0,0,n.stand,.05)},rig(i){i.box(2,.05,4.6,0,.01,.3,"#1a1a1c",0);for(let t of[-1,1])i.box(.14,.14,4,t*.75,.2,.2,Ri,.03);i.box(1.7,.45,1.6,0,.7,1,Ri,.18),i.put(new ai(1.65,2.7,.5,3,.2),Ri,0,2,2,.28);for(let t of[-1,1])i.box(.13,2.1,.13,t*.72,.2,-.75,Ri,.03);i.box(1.6,.3,.7,0,2.1,-.7,"#2a2b2e",.06),i.put(new zn(.5,.075,10,26),"#0f0f10",0,2.7,-.25,-.35)},heater(i,t,e){i.cyl(.85,.85,4.6,-t/4,.1,0,"#d9dbdc",26),i.box(1.9,4.4,2.1,t/4,.05,0,"#8f959a",.04),i.cyl(.35,.35,.9,t/4,4.4,0,i.mat("#b4b9bd",Ys))},workbench(i,t,e){i.box(t,.2,e,0,2.75,0,"#b08d5d",.03),i.legs(t,e,2.75,"#5b5f64",.2),i.box(t-.2,.1,e-.2,0,.6,0,"#a8875a",.02);for(let n=0;n<3;n++)i.box(1.1,.8,.9,(n-1)*1.6,.7,0,["#c23b2e","#3a6ea5","#6f757b"][n],.06)}};var yn=i=>()=>{i|=0,i=i+1831565813|0;let t=Math.imul(i^i>>>15,1|i);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296},hi=i=>(i.onUpdate=()=>{let t=i.image;i.onUpdate=null,t?.getContext&&setTimeout(()=>{i.source.data={width:t.width,height:t.height,spent:!0},t.width=t.height=0},0)},i),Js=i=>{if(!(!i||i.userData.lean)){i.userData.lean=1,i.computeBoundingSphere(),i.computeBoundingBox();for(let t of Object.values(i.attributes))t.onUpload(function(){this.array=new this.array.constructor(0)})}},ee=(i,t,e)=>new U(i,t,e),ml=ee(0,1,0),ex=[.1,.08,.3,.8,1,1,1,1,.97,.85,.5,.15],nx=[["#a97545","#93623b"],["#a97545","#93623b"],["#a3bf58","#b9c96a"],["#a0b96c","#8fab60"],["#84a45c","#779a56"],["#789a56","#85a15e","#6d9050"],["#76965a","#829f5e","#6c8d50"],["#78975a","#86a05e","#6d8d50"],["#8a9c5c","#9aa460","#7b9355"],["#cf8a2e","#b9502a","#d9ad3c","#86923a","#c26a28"],["#a85a25","#8f3f22","#b57f32","#7d5a2c"],["#b3773f","#9a6236","#c08a4c"]],ix=["#9f9c78","#a09d79","#93a06c","#7f9c62","#76975a","#729456","#719355","#739456","#79965a","#85975f","#93986a","#9b9a73"];function qc(i){return{m:i,leaf:ex[i],tones:nx[i],turf:ix[i],bloom:i>=2&&i<=4}}var ci=(i,t,e,n=!0)=>{let s=document.createElement("canvas");s.width=i,s.height=t,e(s.getContext("2d"),i,t);let r=new ln(s);return r.wrapS=r.wrapT=Fn,r.anisotropy=4,n&&(r.colorSpace=Se),hi(r)};function pl(i,t){let e=n=>(s,r)=>{let o=yn(t);s.fillStyle=n?"#b9b9b9":"#000",s.fillRect(0,0,r,r),s.lineCap="round";let a=c=>{let h=n?Math.round(255*c):255;return`rgb(${h},${h},${h})`},l=(c,h,f,d,u,m)=>{s.save(),s.translate(c,h),s.rotate(f),s.fillStyle=a(m),s.beginPath(),s.moveTo(0,0),s.quadraticCurveTo(d*.45,-u,d,0),s.quadraticCurveTo(d*.45,u,0,0),s.fill(),n&&(s.strokeStyle=a(Math.min(1,m*1.18)),s.lineWidth=1.2,s.beginPath(),s.moveTo(2,0),s.lineTo(d*.9,0),s.stroke()),s.restore()};if(i==="leaf"||i==="small"){let c=i==="leaf"?74:150,h=i==="leaf"?40:25;for(let f=0;f<c;f++){let d=o()*6.283,u=Math.sqrt(o())*(r/2-h*.95);l(r/2+Math.cos(d)*u,r/2+Math.sin(d)*u,d+(o()-.5)*2.2,h*(.7+o()*.5),h*.36,.62+.38*o())}}else if(i==="pine")for(let c=0;c<11;c++){let h=o()*6.283,f=Math.sqrt(o())*r*.31,d=r/2+Math.cos(h)*f,u=r/2+Math.sin(h)*f;for(let m=0;m<38;m++){let _=o()*6.283,g=r*(.11+o()*.08);s.strokeStyle=a(.55+.45*o()),s.lineWidth=1.9,s.beginPath(),s.moveTo(d,u),s.quadraticCurveTo(d+Math.cos(_)*g*.6,u+Math.sin(_)*g*.6,d+Math.cos(_)*g,u+Math.sin(_)*g+5),s.stroke()}}else{let c=(h,f,d,u,m)=>{if(u<15)return;let _=h+Math.cos(d)*u,g=f+Math.sin(d)*u;s.strokeStyle=a(.7+.2*o()),s.lineWidth=m,s.beginPath(),s.moveTo(h,f),s.lineTo(_,g),s.stroke();let p=2+(o()>.55?1:0);for(let x=0;x<p;x++)c(_,g,d+(o()-.5)*1.3,u*(.68+o()*.2),Math.max(1.1,m*.66))};for(let h of[-1.75,-1.2])c(r/2,r-4,h,r*.24,3.4)}};return{map:ci(256,256,e(!0)),alphaMap:ci(256,256,e(!1),!1)}}var hf=(i,t,e)=>ci(128,256,(n,s,r)=>{let o=yn(e);n.fillStyle=i,n.fillRect(0,0,s,r);for(let a=0;a<420;a++)n.fillStyle=o()>.5?t:"#0003",n.fillRect(o()*s,o()*r,1.5+o()*3.5,10+o()*46)});function df(i){let t=Math.max(1,i);return{n:t,yT:{value:0},yW:{value:0},yOn:{value:0},yP:{value:Array.from({length:t},()=>ee(0,-999,0))},yC:{value:Array.from({length:t},()=>new rt(0,0,0))},yD:{value:ee(0,.8,-.6).normalize()}}}function Vn(i,t,{wrap:e=.35,sway:n=0,both:s=!1,ground:r=!1,far:o=!1,extra:a}={}){return i.onBeforeCompile=l=>{for(let h of["yT","yW","yOn","yP","yC","yD"])l.uniforms[h]=t[h];a&&Object.assign(l.uniforms,a),l.vertexShader=l.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vYp;uniform float yT,yW;`).replace("#include <begin_vertex>",`#include <begin_vertex>
#ifdef USE_INSTANCING
float yPh=instanceMatrix[3].x*.13+instanceMatrix[3].z*.17;
${n?`transformed.xz+=yW*transformed.y*transformed.y*vec2(sin(yT*1.1+yPh),cos(yT*.8+yPh*1.3))*.011;${n>1?"transformed+=yW*.0035*vec3(sin(yT*3.1+position.y*60.+yPh),cos(yT*2.7+position.x*60.),sin(yT*2.3+position.z*60.));":""}`:""}
vYp=(modelMatrix*instanceMatrix*vec4(transformed,1.)).xyz;
#else
vYp=(modelMatrix*vec4(transformed,1.)).xyz;
#endif`);let c=l.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vYp;uniform float yOn;uniform vec3 yP[${t.n}],yC[${t.n}],yD;${r?"uniform sampler2D yL;uniform float yE;":""}
float yH(vec2 p){p=fract(p*vec2(.1031,.1030));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x);}
float yN(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(yH(i),yH(i+vec2(1,0)),f.x),mix(yH(i+vec2(0,1)),yH(i+vec2(1,1)),f.x),f.y);}
vec3 yard(vec3 p,vec3 n){vec3 s=vec3(0.);if(yOn<.004)return s;for(int i=0;i<${t.n};i++){vec3 d=p-yP[i];float r=length(d);d/=max(r,.01);
${r?"float c=.42*exp(-r*r*.012)+.5*smoothstep(-.1,.8,dot(normalize(vec3(d.x,0.,d.z)),vec3(0,0,-1)))*exp(-r*.05);s+=yC[i]*c;":`float c=smoothstep(.3,.95,dot(d,yD));s+=yC[i]*c*(1./(1.+r*r*.0022))*(${e.toFixed(2)}+${(1-e).toFixed(2)}*max(dot(n,-d),0.));`}}return s*yOn;}`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance+=diffuseColor.rgb*yard(vYp,inverseTransformDirection(normal,viewMatrix));`);r&&(c=c.replace("#include <map_fragment>",`#include <map_fragment>
float yQ=yN(vYp.xz*.09),yM=smoothstep(yE+5.,yE-7.,vYp.z+(yQ-.5)*16.);diffuseColor.rgb=mix(diffuseColor.rgb,texture2D(yL,vYp.xz/11.).rgb,yM);
float yB=yN(vYp.xz*.21);diffuseColor.rgb*=.72+.3*yQ+.22*yB;
diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*mix(vec3(1.16,1.02,.78),vec3(.84,1.,.8),yB),(1.-yM)*smoothstep(.25,.8,yQ));`)),s&&(c=c.replace("#include <alphamap_fragment>","diffuseColor.a*=texture2D(alphaMap,vAlphaMapUv,-1.5).g;")),s&&(c=c.replace("#include <normal_fragment_begin>",Gt.normal_fragment_begin.replace("gl_FrontFacing ? 1.0 : - 1.0","1.0"))),o&&(c=c.replace("#include <lights_fragment_begin>",Gt.lights_fragment_begin.replace("( NUM_POINT_LIGHTS > 0 )","( 0 > 1 )").replace("( NUM_SPOT_LIGHTS > 0 )","( 0 > 1 )"))),l.fragmentShader=c},i.customProgramCacheKey=()=>[t.n,e,n,s,r,o].join(),i}var $s=class{constructor(){this.p=[],this.n=[],this.u=[],this.c=[]}add(t,e,n,s,r,o=1,a){let l=a?a.clone():ee(n()-.5,(n()-.5)*o,n()-.5).normalize(),c=ee(n()-.5,n()-.5,n()-.5).cross(l).normalize(),h=t.clone().sub(s).normalize().add(ee(0,.25,0)).normalize(),f=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([u,m])=>t.clone().addScaledVector(c,u*e/2).addScaledVector(l,a?(m+1)*e/2:m*e/2)),d=[[0,0],[1,0],[1,1],[0,1]];for(let u of[0,1,2,0,2,3])this.p.push(f[u].x,f[u].y,f[u].z),this.n.push(h.x,h.y,h.z),this.u.push(...d[u]),this.c.push(r,r,r)}geo(){let t=new Kt;for(let[e,n,s]of[["position",this.p,3],["normal",this.n,3],["uv",this.u,2],["color",this.c,3]])t.setAttribute(e,new Dt(n,s));return t}},gl=class{constructor(){this.p=[],this.n=[],this.u=[]}seg(t,e,n,s,r){let o=e.clone().sub(t).normalize(),a=Math.abs(o.y)>.95?ee(1,0,0):ml,l=a.clone().cross(o).normalize(),c=o.clone().cross(l),h=t.distanceTo(e),f=(d,u,m)=>{let _=m/r*6.28319,g=l.clone().multiplyScalar(Math.cos(_)).addScaledVector(c,Math.sin(_));return[d.clone().addScaledVector(g,u),g]};for(let d=0;d<r;d++){let u=f(t,n,d),m=f(t,n,d+1),_=f(e,s,d+1),g=f(e,s,d),p=Math.max(1,Math.round(n*60));for(let[x,S,y]of[[u,d,0],[m,d+1,0],[_,d+1,1],[u,d,0],[_,d+1,1],[g,d,1]])this.p.push(x[0].x,x[0].y,x[0].z),this.n.push(x[1].x,x[1].y,x[1].z),this.u.push(S/r*p,y*h*9)}}geo(){let t=new Kt;return t.setAttribute("position",new Dt(this.p,3)),t.setAttribute("normal",new Dt(this.n,3)),t.setAttribute("uv",new Dt(this.u,2)),t}};function to(i,{low:t=.3,wide:e=.25,girth:n=.0135,stems:s=1,leafSize:r=.1}={}){let o=yn(i),a=new gl,l=new $s,c=new $s,h=[],f=ee(0,.66,0),d=(_,g,p,x,S)=>{let y=S===0?4:3,v=_.clone(),E=g.clone();for(let w=0;w<y;w++){let C=v.clone().addScaledVector(E,p/y),b=x*(1-w/y*.45),M=x*(1-(w+1)/y*.45);if(a.seg(v,C,b,M,[6,5,4,3][Math.min(3,S)]),v=C,E.add(ee((o()-.5)*.34,.09,(o()-.5)*.34)).normalize(),S<3&&w>0){let T=o()*6.283,A=ee(Math.cos(T),.45+o()*.5,Math.sin(T)).normalize();d(v,E.clone().lerp(A,.62).normalize(),p*(.52+o()*.16),M*.62,S+1)}S>=2&&h.push([v.clone(),E.clone()])}S<3?d(v,E.clone().add(ee((o()-.5)*.9,.1,(o()-.5)*.9)).normalize(),p*.62,x*.5,S+1):h.push([v.clone(),E.clone()])};for(let _=0;_<s;_++){let g=s>1?.3:.05,p=_/s*6.283+o(),x=ee(Math.cos(p)*(s>1?.02:0),-.03,Math.sin(p)*(s>1?.02:0)),S=ee(Math.cos(p)*g,1,Math.sin(p)*g).normalize(),y=.72,v=9,E=n/Math.sqrt(s);for(let w=0;w<v;w++){let C=w/v,b=x.clone().addScaledVector(S,y/v),M=E*(1-C*.7)*(w===0?1.35:1);if(a.seg(x,b,M,E*(1-(w+1)/v*.7),8),x=b,S.add(ee((o()-.5)*.09,.05,(o()-.5)*.09)).normalize(),b.y>t)for(let T=0;T<(s>1?1:2);T++){let A=w*2.4+T*3.1+o()*.7,P=(b.y-t)/(y-t);d(b,ee(Math.cos(A),.62+P*.9,Math.sin(A)).normalize(),e*(.62-P*.28)*(.8+o()*.4)/Math.sqrt(s),E*(.5-P*.2),1)}}d(x,S,.17,E*.3,1)}let u=h.map(_=>[o(),_]).sort((_,g)=>_[0]-g[0]).map(_=>_[1]),m=_=>.55+.55*Math.min(1,ee(_.x/.3,(_.y-.66)/.34,_.z/.3).length())*(.85+o()*.3);for(let[_,g]of u)l.add(_.clone().addScaledVector(g,.012),r*(.8+o()*.5),o,f,m(_)),c.add(_,r*(.75+o()*.4),o,f,.8+o()*.3,1,g);return{wood:a.geo(),leaf:l.geo(),twig:c.geo(),span:1}}function uf(i){let t=yn(i),e=new gl,n=new $s,s=.0125,r=ee(0,-.03,0),o=ee((t()-.5)*.05,1,(t()-.5)*.05).normalize();for(let a=0;a<12;a++){let l=r.clone().addScaledVector(o,.084),c=a/12;if(e.seg(r,l,s*(1-c*.75)*(a?1:1.3),s*(1-(a+1)/12*.75),7),r=l,o.add(ee((t()-.5)*.04,.05,(t()-.5)*.04)).normalize(),l.y<.5){if(l.y>.3&&t()>.5){let h=t()*6.283;e.seg(l,l.clone().add(ee(Math.cos(h)*.05,.005,Math.sin(h)*.05)),.002,8e-4,3)}continue}for(let h=0;h<6;h++){let f=h*1.05+a*.6+t()*.5,d=(l.y-.5)/.5,u=(.19*Math.sin(.5+d*2.3)+.02)*(.7+t()*.5),m=l.clone().addScaledVector(o,-t()*.06),_=m.clone().add(ee(Math.cos(f)*u,u*(.12+d*.6),Math.sin(f)*u));e.seg(m,_,.0032,.0012,3);for(let g of[.4,.58,.74,.88,1,1.06]){let p=m.clone().lerp(_,g).add(ee((t()-.5)*.045,t()*.022,(t()-.5)*.045));n.add(p,.062+t()*.03,t,ee(0,l.y-.06,0),.62+.45*g*(.8+t()*.3),.6)}}}for(let a=0;a<9;a++)n.add(r.clone().add(ee((t()-.5)*.05,(t()-.6)*.06,(t()-.5)*.05)),.085,t,ee(0,.9,0),1,.8);return{wood:e.geo(),leaf:n.geo()}}function sx(i){let t=yn(i),e=new $s;for(let n=0;n<230;n++){let s=1-1.55*((n+.5)/230),r=Math.sqrt(1-s*s),o=n*2.39996,a=.86+t()*.16;e.add(ee(Math.cos(o)*r*a,s*a,Math.sin(o)*r*a),.42+t()*.16,t,ee(0,-.1,0),.72+.34*Math.max(0,s)+t()*.14)}return e.geo()}function ff(i,t){let e=i.geometry,n=(e.index||e.attributes.position).count,s=e.index?3:6,r;i.onBeforeShadow=()=>{r=e.drawRange.count,e.setDrawRange(0,Math.floor(Math.min(n,r)*t/s)*s)},i.onAfterShadow=()=>e.setDrawRange(0,r)}function pf(i,t,{X:e,Z:n,ground:s,month:r,U:o,share:a=1}){let l=qc(r),c=yn(77),h={},f={S:l},d=pl("leaf",3),u=pl("pine",5),m=pl("twig",9),_=pl("small",12),g=(C,b={},M=.32)=>Vn(new ke({...C,vertexColors:!0,side:pe,alphaTest:M,alphaToCoverage:!0,...b}),o,{wrap:.55,sway:2,both:!0,far:!0}),p={leaf:g(d),pine:g(u),twig:g(m,{color:"#a5937f"},.16),shrub:Vn(new ke({..._,vertexColors:!0,side:pe,alphaTest:.32,alphaToCoverage:!0}),o,{wrap:.5,both:!0}),core:Vn(new ke({color:"#1c2a16"}),o),oak:Vn(new ke({map:hf("#6e6256","#8b7e70",21)}),o,{wrap:.25,sway:1,far:!0}),pineBark:Vn(new ke({map:hf("#6b4b39","#94705a",23)}),o,{wrap:.25,sway:1,far:!0})},x={oak:[to(11),to(29,{low:.38,wide:.21}),to(47,{low:.26,wide:.29})],pine:[uf(5),uf(17)],small:[to(61,{low:.24,wide:.36,stems:4,girth:.03,leafSize:.15}),to(83,{low:.24,wide:.34,girth:.02,leafSize:.14})]},S={};(t.trees||[]).forEach((C,b)=>{if(a<1&&b>20&&b*.618%1>a)return;let M=C[3]||(b*7%5<2?"pine":"oak"),T=(C[4]??b)%x[M].length;(S[M+T]||={kind:M,g:x[M][T],list:[]}).list.push(C)});let y=new $t,v=new We,E=new rt;for(let{kind:C,g:b,list:M}of Object.values(S)){let T=C==="pine",A=[[b.wood,T?p.pineBark:p.oak],...b.twig?[[b.twig,p.twig]]:[],[b.leaf,T?p.pine:p.leaf]];T||b.leaf.setDrawRange(0,Math.floor(b.leaf.attributes.position.count/6*l.leaf)*6),b.twig&&b.twig.setDrawRange(0,Math.floor(b.twig.attributes.position.count/6*(l.leaf>.75?0:.62))*6);let P=M.map(()=>[c()*6.283,.9+c()*.2,c(),c()]);A.forEach(([D,F],O)=>{let W=new en(D,F,M.length),V=O===A.length-1;M.forEach(([st,nt,mt],It)=>{let[Bt,Jt,Wt,Z]=P[It];y.compose(ee(e(st),s(st,nt),n(nt)),v.setFromAxisAngle(ml,Bt),ee(mt*Jt,mt,mt*Jt)),W.setMatrixAt(It,y),V&&W.setColorAt(It,T?E.set("#83a35c").lerp(new rt("#6a8f4e"),Wt).multiplyScalar(.9+Z*.25):E.set(l.tones[Math.floor(Wt*l.tones.length)]).multiplyScalar(.9+Z*.3))}),W.castShadow=!0,(V||D===b.twig)&&ff(W,V?.62:.5),W.userData.flat=V||D===b.twig,W.frustumCulled=!1,W.userData.keep=1,i.add(W)})}let w=t.shrubs||[];if(w.length){let C=new en(sx(8),p.shrub,w.length),b=new en(new Xi(.86,2),p.core,w.length);w.forEach(([M,T,A,P],D)=>{let F=P&&!/^#[0-9a-f]{6}!$/i.test(P);y.compose(ee(e(M),s(M,T)+A*.55,n(T)),v.setFromAxisAngle(ml,c()*6.283),ee(A*(.98+c()*.1),A*.88,A*(.98+c()*.1))),C.setMatrixAt(D,y),b.setMatrixAt(D,y),C.setColorAt(D,E.set(P?F?l.bloom?P:"#5b7a3c":P.slice(0,7):"#648d47").multiplyScalar(.92+c()*.2))}),ff(C,.4);for(let M of[C,b])M.castShadow=M.receiveShadow=!0,M.frustumCulled=!1,M.userData.keep=1,i.add(M)}if(t.fence){let C=Vn(new ke({map:ci(256,128,(T,A,P)=>{let D=yn(31);for(let F=0;F<16;F++)T.fillStyle=`hsl(28,${16+D()*10}%,${26+D()*10}%)`,T.fillRect(F*16,0,16,P),T.fillStyle="#0009",T.fillRect(F*16,0,1.6,P)})}),o),b=[];for(let[T,A,P,D]of t.fence){let F=Math.ceil(Math.hypot(P-T,D-A)/8);for(let O=0;O<F;O++){let W=(O+.5)/F;b.push([T+(P-T)*W,A+(D-A)*W,Math.atan2(-(D-A),P-T)])}}let M=new en(new Qt(8,7,.25),C,b.length);b.forEach(([T,A,P],D)=>{y.compose(ee(e(T),s(T,A)+3,n(A)),v.setFromAxisAngle(ml,P),ee(1,1,1)),M.setMatrixAt(D,y)}),M.castShadow=M.receiveShadow=!0,M.frustumCulled=!1,M.userData.keep=1,i.add(M)}return f}function mf(i,t,e){let n=new rt(i.turf),s=ci(1024,1024,(o,a,l)=>{let c=yn(2),h=new rt;o.fillStyle=i.turf,o.fillRect(0,0,a,l),o.lineCap="round";for(let f=0;f<26e3;f++){h.copy(n).offsetHSL((c()-.5)*.035,(c()-.5)*.12,(c()-.5)*.17),o.strokeStyle="#"+h.getHexString(),o.lineWidth=1+c()*1.6;let d=c()*a,u=c()*l;o.beginPath(),o.moveTo(d,u),o.lineTo(d+(c()-.5)*9,u-5-c()*12),o.stroke()}}),r=ci(512,512,(o,a,l)=>{let c=yn(4),h=["#7c5236","#8d5f3c","#66442f","#9a6a43","#553a29","#a2764c","#6b5a37"];o.fillStyle="#5e412c",o.fillRect(0,0,a,l);for(let f=0;f<5200;f++)o.save(),o.translate(c()*a,c()*l),o.rotate(c()*6.28),o.fillStyle=h[Math.floor(c()*h.length)],o.globalAlpha=.85,o.beginPath(),o.ellipse(0,0,3+c()*6,1.6+c()*2.8,0,0,7),o.fill(),o.restore()});return Vn(new ke({map:s}),t,{ground:!0,extra:{yL:{value:r},yE:{value:e}}})}function gf(){return new se({roughness:.92,map:ci(512,512,(i,t,e)=>{let n=yn(6);i.fillStyle="#b8b3a8",i.fillRect(0,0,t,e);for(let s=0;s<9e3;s++){let r=150+n()*70;i.fillStyle=`rgba(${r},${r-4},${r-12},.35)`,i.fillRect(n()*t,n()*e,1+n()*2,1+n()*2)}for(let s=0;s<26;s++)i.fillStyle=`rgba(90,86,78,${.03+n()*.05})`,i.beginPath(),i.ellipse(n()*t,n()*e,20+n()*70,14+n()*50,n()*3,0,7),i.fill();i.fillStyle="#807b72",i.fillRect(0,0,t,3),i.fillRect(0,0,3,e)})})}function _f(i){return Vn(new ke({map:ci(512,512,(t,e,n)=>{let s=yn(14);t.fillStyle="#3a241a",t.fillRect(0,0,e,n);for(let r=0;r<5200;r++)t.save(),t.translate(s()*e,s()*n),t.rotate(s()*6.28),t.fillStyle=["#5a3626","#6e4430","#472a1e","#7d5038","#2f1d15"][Math.floor(s()*5)],t.fillRect(0,0,6+s()*14,2+s()*2.5),t.restore()})}),i)}function xf(i,t){let e=ci(2048,256,(r,o,a)=>{let l=yn(40);r.clearRect(0,0,o,a);let c=(d,u,m,_,g)=>{for(let p=0;p<d;p++){let x=l()*o,S=a*(u+l()*(m-u)),y=l()<.4,v=S*(y?.16:.26);r.globalAlpha=g,r.fillStyle=_[Math.floor(l()*_.length)];for(let E=0;E<46;E++){let w=l(),C=a-S+w*S*(y?.55:.75),b=y?.25+w:Math.sin(.35+w*2.5);for(let M of[-o,0,o])r.beginPath(),r.ellipse(x+M+(l()-.5)*2*v*b,C,3+l()*9,2+l()*6,l()*3,0,7),r.fill()}r.fillRect(x-1,a-S*.7,2.5,S*.7)}},h=i.leaf<.6,f=h?["#a3a19c","#989793","#aca79d","#8c998c","#82918a"]:[...i.tones,"#5c7f45"];r.fillStyle=h?"#9b9a94":"#4f6b3a",r.fillRect(0,a*.72,o,a*.28),c(210,.5,.95,f,.55),c(200,.35,.7,f,.8),r.globalAlpha=1});e.repeat.set(3,1),e.wrapT=Ln;let n=new Et(new Ce(t,t,58,72,1,!0),new ke({map:e,transparent:!0,alphaTest:.25,side:Pe,depthWrite:!1,fog:!1}));n.position.y=20,n.userData.keep=1,n.renderOrder=-5;let s=n.geometry.attributes.normal;for(let r=0;r<s.count;r++)s.setXYZ(r,0,-1,0);return n}var Ze=(i,t,e)=>new U(i,t,e),_l=i=>t=>{if(t<=i[0][0])return i[0][1];let e=i.length;if(t>=i[e-1][0])return i[e-1][1];let n=0;for(;t>i[n+1][0];)n++;let s=h=>(i[h+1][1]-i[h][1])/(i[h+1][0]-i[h][0]),r=h=>{if(h===0)return s(0);if(h===e-1)return s(e-2);let f=s(h-1),d=s(h);return f*d<=0?0:2*f*d/(f+d)},o=i[n+1][0]-i[n][0],a=(t-i[n][0])/o,l=a*a,c=l*a;return(2*c-3*l+1)*i[n][1]+(c-2*l+a)*o*r(n)+(-2*c+3*l)*i[n+1][1]+(c-l)*o*r(n+1)},rx={ev9:{L:16.45,W:6.5,H:5.8,axle:[-5.15,5.02],tire:1.29,port:[6.35,3.05],belt:[[-8.22,2.5],[-8.12,3.05],[-7.85,3.38],[-7,3.55],[-4.6,3.78],[0,3.86],[7.2,3.98],[7.9,3.85],[8.14,3.5],[8.22,3.1]],floor:[[-8.22,1.25],[-8,.92],[-6,.82],[6,.82],[7.8,1.05],[8.22,1.5]],wide:[[-8.22,2.55],[-8.05,2.92],[-7.5,3.14],[-6,3.24],[5.5,3.25],[7.3,3.15],[8,2.98],[8.22,2.72]],roof:[[-4.7,3.76],[-3.5,4.66],[-2.35,5.33],[-1.5,5.5],[1.5,5.6],[5,5.52],[6.7,5.36],[7.1,5.12],[7.5,4.5],[7.85,3.9]],cab:[-4.7,7.85],base:2.98,top:2.42},suv:{L:14.93,W:6.04,H:5.45,axle:[-4.55,4.3],tire:1.17,port:null,belt:[[-7.46,2.2],[-7.36,2.62],[-7,2.95],[-6,3.2],[-3.5,3.5],[0,3.62],[5.8,3.86],[6.7,3.72],[7.25,3.3],[7.46,2.8]],floor:[[-7.46,1.2],[-7.1,.84],[-5,.76],[5,.78],[7,1.02],[7.46,1.4]],wide:[[-7.46,1.85],[-7.25,2.35],[-6.7,2.72],[-5.5,2.94],[-3,3],[4.5,3.02],[6.3,2.86],[7.1,2.55],[7.46,2.15]],roof:[[-3.6,3.48],[-2.4,4.35],[-1.2,4.98],[-.2,5.2],[1.4,5.28],[3.6,5.12],[5.1,4.86],[5.7,4.55],[6.65,3.74]],cab:[-3.6,6.65],base:2.78,top:2.1}},ye=62;function ox(i,t,e){let r=Math.ceil(t.H*ye),o=Math.ceil(t.W*ye),a=h=>{let f=document.createElement("canvas"),d=h?.5:1;f.width=1024*d,f.height=1024*d;let u=f.getContext("2d");u.scale(d,d),u.fillStyle=h?"#000":e,u.fillRect(0,0,1024,1024),h&&(u.globalCompositeOperation="lighter");let m=A=>(A+t.L/2)*ye,_=A=>(t.H-A)*ye,g=(A,P,D,F)=>{u.beginPath(),A.forEach(([O,W],V)=>u[V?"lineTo":"moveTo"](O,W)),F&&u.closePath(),u.lineWidth=P,u.strokeStyle=D,u.lineJoin="round",u.stroke()},p=(A,P)=>{u.beginPath(),A.forEach(([D,F],O)=>u[O?"lineTo":"moveTo"](D,F)),u.closePath(),u.fillStyle=P,u.fill()},x=A=>A.map(([P,D])=>[m(P),_(D)]),S="rgba(0,0,0,.62)",y=i==="ev9";if(!h){let A="#0c0d0f",P="#0a0d11";p(x([[-9,0],[9,0],[9,y?1.32:1.2],[-9,y?1.32:1.2]]),A),y&&p(x([[-3.6,1.34],[3.5,1.34],[3.3,1.62],[-3.4,1.62]]),"#202327");for(let D of t.axle){let F=t.tire+.36;y?p(x([[D-F-.25,.6],[D-F+.02,2],[D-F*.55,2.78],[D+F*.55,2.78],[D+F-.02,2],[D+F+.25,.6]]),A):(u.beginPath(),u.arc(m(D),_(t.tire),F*ye,0,7),u.fillStyle=A,u.fill()),u.beginPath(),u.arc(m(D),_(t.tire),(t.tire+.17)*ye,0,7),u.fillStyle="#020203",u.fill()}if(y){p(x([[-4.35,3.92],[-2.45,5.28],[-1.5,5.4],[6.2,5.38],[7.05,4.06]]),P),p(x([[4.55,3.98],[4.95,5.36],[5.35,5.36],[5.05,3.98]]),e);for(let[D,F]of[[-.75,-.6],[2.55,2.62]])p(x([[D,3.92],[F,5.4],[F+.24,5.4],[D+.24,3.92]]),"#040506");for(let D of[[[-3.35,1.7],[-3.5,3],[-3.2,3.85]],[[-.6,1.55],[-.6,3.9]],[[2.7,1.55],[2.7,3.9]],[[3.5,2.7],[4.1,3.2],[4.4,3.95]]])g(x(D),2.2,S);g(x([[-3.4,1.62],[3.4,1.62]]),2,S);for(let D of[-1.55,1.75])p(x([[D,3.2],[D+.8,3.2],[D+.8,3.36],[D,3.36]]),"#00000059"),g(x([[D,3.36],[D+.8,3.36]]),1.5,"#ffffff2e");g(x([[-7.4,3.02],[-3,3.2],[7.2,3.3]]),3,"#ffffff17"),g(x([[-7.4,2.95],[-3,3.13],[7.2,3.23]]),3,"#00000030"),u.strokeStyle=S,u.lineWidth=1.8,u.strokeRect(m(t.port[0]-.3),_(t.port[1]+.27),.6*ye,.54*ye)}else{p(x([[-3.15,3.66],[-1.35,4.9],[-.3,5.06],[3.4,4.92],[5.1,4.45],[5.55,3.98],[4.9,3.9]]),P),p(x([[4,3.86],[3.75,4.86],[4.02,4.84],[4.4,3.88]]),e),p(x([[.62,3.7],[.78,5.06],[1.06,5.06],[.94,3.7]]),"#050607"),g(x([[-3.2,3.62],[0,3.72],[4.9,3.86],[5.6,3.95]]),2.6,"#c9ced2");for(let D of[[[-2.75,1.3],[-2.9,2.6],[-2.6,3.6]],[[.78,1.3],[.78,3.7]],[[3.1,1.5],[3.05,2.4],[3.75,3.1],[3.95,3.8]]])g(x(D),2,"rgba(0,0,0,.42)");for(let D of[-.4,2.55])p(x([[D,3.02],[D+.7,3.06],[D+.7,3.2],[D,3.16]]),"#00000038"),g(x([[D,3.17],[D+.7,3.21]]),2,"#ffffffb0");u.beginPath(),u.moveTo(m(-6.6),_(2.62)),u.quadraticCurveTo(m(-1),_(2.9),m(1),_(2.2)),u.lineWidth=7,u.strokeStyle="#0000001c",u.stroke()}}y?(p(x([[-8.3,2.3],[-8.3,3.1],[-7.75,3.2],[-7.95,2.3]]),h?"#5a6470":"#cfd8df"),p(x([[8.3,2],[7.62,2.35],[7.75,3.1],[7.35,4.6],[7.55,4.62],[8.1,3.3],[8.3,3.2]]),h?"#a00c06":"#7b0f0c")):(p(x([[-7.5,2.42],[-7.1,2.78],[-5.95,2.98],[-6.5,2.6]]),h?"#4a525a":"#aeb8c0"),p(x([[7.5,2.75],[6,2.98],[6.1,3.2],[7.5,3.3]]),h?"#8a0a06":"#8d1512"));let v=A=>({x:P=>A+(P+t.W/2)*ye,y:P=>r+12+(t.H-P)*ye}),E=(A,P,D,F,O,W,V=0)=>{u.fillStyle=W,u.beginPath(),u.roundRect(A.x(P),A.y(O),(F-P)*ye,(O-D)*ye,V),u.fill()},w=A=>{A(1),A(-1)},C=(A,P,D,F)=>p(P.map(([O,W])=>[A.x(O*D),A.y(W)]),F),b=v(6),M=v(6+o+12);if(y){if(!h){E(b,-3.3,0,3.3,1.45,"#0d0e10"),E(b,-2.35,1.5,2.35,2.95,"#101316",10);for(let A=0;A<7;A++)g([[b.x(-2.2),b.y(1.68+A*.18)],[b.x(2.2),b.y(1.68+A*.18)]],1.4,"#ffffff12");E(b,-.75,1,.75,1.5,"#24282d",3),E(M,-3.3,0,3.3,1.5,"#0d0e10"),E(M,-2.55,4.05,2.55,5.15,"#07090c",12),g([[M.x(-2.9),M.y(1.75)],[M.x(-2.7),M.y(3.95)],[M.x(2.7),M.y(3.95)],[M.x(2.9),M.y(1.75)]],2.2,S),E(M,-.8,2.15,.8,2.75,"#1b1e22",4)}w(A=>{C(b,[[2.42,1.75],[2.42,3.05],[2.66,3.12],[2.66,1.75]],A,h?"#dfeaff":"#f2f6fa");for(let P=0;P<3;P++)for(let D=0;D<4;D++)E(b,Math.min(A*(2-P*.28),A*(2.18-P*.28)),1.82+D*.3,Math.max(A*(2-P*.28),A*(2.18-P*.28)),2.02+D*.3,h?"#5d6f88":"#aab6c2",2);C(M,[[2.98,1.95],[2.55,2.3],[2.72,3.3],[2.45,4.7],[2.62,4.72],[2.95,3.4]],A,h?"#ff1408":"#a11410")})}else h||(p([[b.x(-1.55),b.y(2.75)],[b.x(1.55),b.y(2.75)],[b.x(1.3),b.y(1.95)],[b.x(0),b.y(1.6)],[b.x(-1.3),b.y(1.95)]],"#0b0c0e"),g([[b.x(-1.62),b.y(2.6)],[b.x(-1.32),b.y(1.92)],[b.x(0),b.y(1.55)],[b.x(1.32),b.y(1.92)],[b.x(1.62),b.y(2.6)]],4,"#c5cbd0"),E(b,-2.2,0,2.2,1.35,"#15171a",8),E(M,-3,0,3,1.35,"#15171a"),E(M,-2.1,3.9,2.1,4.75,"#0a0c0f",12),g([[M.x(-2.4),M.y(1.6)],[M.x(-2.2),M.y(3.8)],[M.x(2.2),M.y(3.8)],[M.x(2.4),M.y(1.6)]],2,"rgba(0,0,0,.4)"),E(M,-.75,1.95,.75,2.5,"#d9dcdf",3)),w(A=>{C(b,[[1.5,2.5],[1.6,2.82],[2.6,2.98],[2.45,2.62]],A,h?"#cfe0f5":"#dfe6ec"),C(M,[[1.15,2.95],[1.2,3.3],[2.7,3.36],[2.6,2.9]],A,h?"#ff1a0c":"#a81a14")});if(!h){let A=1024-6.6*ye*.62,P=(F,O)=>[m(F),A+(O+3.3)*ye*.62];u.fillStyle=e,u.fillRect(0,A-8,1024,420);let D=y?[-4.4,-2,6.6,7.6,2.5]:[-3.2,-.9,5.2,6.4,2.15];p([P(D[0],-D[4]),P(D[1],-D[4]*.93),P(D[1],D[4]*.93),P(D[0],D[4])],"#0a0d11"),p([P(D[2],-D[4]*.9),P(D[3],-D[4]),P(D[3],D[4]),P(D[2],D[4]*.9)],"#0a0d11"),y&&(p([P(-1.6,-2),P(1.6,-2),P(1.6,2),P(-1.6,2)],"#0c0f13"),p([P(2.1,-2),P(4.8,-2),P(4.8,2),P(2.1,2)],"#0c0f13"));for(let F of[-1,1])g([P(-t.L/2+.7,F*1.9),P(D[0],F*2.35)],2,"rgba(0,0,0,.35)");g([P(-t.L/2+.35,-2.6),P(-t.L/2+.25,0),P(-t.L/2+.35,2.6)],2,"rgba(0,0,0,.45)")}let T=new ln(f);return T.anisotropy=8,T.colorSpace=Se,hi(T)},l=1024-6.6*ye*.62,c=(h,f)=>{let d=Math.abs(f.y),u=Math.abs(f.z),m,_;return f.y<-.55&&h.y<2?[.5,1-(t.H-.5)*ye/1024]:(f.x<-.62&&d<.62?(m=6+(h.z+t.W/2)*ye,_=r+12+(t.H-h.y)*ye):f.x>.62&&d<.62?(m=6+o+12+(h.z+t.W/2)*ye,_=r+12+(t.H-h.y)*ye):d>.6&&d>u?(m=(h.x+t.L/2)*ye,_=l+(h.z+3.3)*ye*.62):(m=(h.x+t.L/2)*ye,_=(t.H-h.y)*ye),[Math.min(1022,Math.max(2,m))/1024,1-Math.min(1022,Math.max(2,_))/1024])};return{map:a(!1),glow:a(!0),uv:c}}function ax(i,t){let e=_l(i.belt),n=_l(i.floor),s=_l(i.wide),r=_l(i.roof),o=[],a=(h,f)=>{let d=h.map(b=>f(b).map(([M,T])=>Ze(b,T,M))),u=d[0].length,m=[],_=[];for(let b of d)for(let M of b)m.push(M.x,M.y,M.z);for(let b=0;b<d.length-1;b++)for(let M=0;M<u-1;M++){let T=b*u+M,A=T+1,P=T+u,D=P+1;_.push(T,A,P,A,D,P)}for(let[b,M]of[[0,1],[d.length-1,0]]){let T=m.length/3,A=d[b],P=0;for(let F of A)m.push(F.x,F.y,F.z),P+=F.y/u;let D=m.length/3;m.push(A[0].x+(M?-.05:.05),P,0);for(let F=0;F<u;F++){let O=(F+1)%u;_.push(...M?[D,T+O,T+F]:[D,T+F,T+O])}}let g=new Kt;g.setAttribute("position",new Dt(m,3)),g.setIndex(_),g.computeVertexNormals();{let b=g.attributes.normal,M=g.attributes.position,T=0;for(let A=0;A<M.count;A++)T+=b.getZ(A)*Math.sign(M.getZ(A));if(T<0){for(let A=0;A<_.length;A+=3)[_[A],_[A+1]]=[_[A+1],_[A]];g.setIndex(_),g.computeVertexNormals()}}let p=g.toNonIndexed(),x=p.attributes.position,S=p.attributes.normal,y=[],v=Ze(0,0,0),E=Ze(0,0,0),w=Ze(0,0,0),C=Ze(0,0,0);for(let b=0;b<x.count;b+=3){v.fromBufferAttribute(x,b),E.fromBufferAttribute(x,b+1),w.fromBufferAttribute(x,b+2),C.copy(E).sub(v).cross(w.clone().sub(v)).normalize();for(let M of[v,E,w])y.push(...t(M,C))}p.setAttribute("uv",new Dt(y,2)),o.push(p)},l=(h,f,d)=>Array.from({length:d+1},(u,m)=>{let _=m/d;return h+(f-h)*(_<.5?2*_*_*.5+_*.5:1-(2*(1-_)*(1-_)*.5+(1-_)*.5))}),c=h=>[...h.map(([f,d])=>[f,d]),...h.slice(0,-1).reverse().map(([f,d])=>[-f,d])];return a(l(-i.L/2,i.L/2,56),h=>{let f=s(h),d=e(h),u=n(h),m=d-u;return c([[f*.86,u],[f*.95,u+m*.06],[f*.985,u+m*.2],[f,u+m*.42],[f*.998,u+m*.62],[f*.982,u+m*.8],[f*.95,u+m*.92],[f*.88,u+m*.985],[f*.7,d+.03],[f*.35,d+.07],[0,d+.08]])}),a(l(i.cab[0],i.cab[1],44),h=>{let f=e(h)-.06,d=Math.max(f+.05,r(h)),u=Math.min(1,(d-f)/(i.H-f-.2)),m=Math.min(i.base,s(h)*.93),_=m+(i.top-m)*u,g=d-f;return c([[m,f],[m+(_-m)*.45,f+g*.45],[m+(_-m)*.86,f+g*.84],[_*.985,f+g*.94],[_*.92,f+g*.985],[_*.6,d],[0,d+.04*u]])}),ns(o)}var lx=i=>{let t=document.createElement("canvas");t.width=t.height=256;let e=t.getContext("2d");e.fillStyle="#050506",e.fillRect(0,0,256,256),e.translate(128,128),e.beginPath(),e.arc(0,0,122,0,7),e.fillStyle=i?"#17191c":"#7d8388",e.fill(),e.beginPath(),e.arc(0,0,110,0,7),e.fillStyle="#0a0b0c",e.fill(),e.beginPath(),e.arc(0,0,66,0,7),e.fillStyle="#3a3d40",e.fill();let n=5;for(let r=0;r<n;r++){if(e.save(),e.rotate(r/n*6.2832),i)e.beginPath(),e.moveTo(-14,-12),e.lineTo(-44,-114),e.lineTo(44,-114),e.lineTo(14,-12),e.closePath(),e.fillStyle="#1d2024",e.fill(),e.beginPath(),e.moveTo(0,-48),e.lineTo(-22,-104),e.lineTo(22,-104),e.closePath(),e.fillStyle="#050607",e.fill(),e.strokeStyle="#8d959c",e.lineWidth=3,e.stroke();else for(let o of[-1,1])e.beginPath(),e.moveTo(o*4,-14),e.lineTo(o*30,-112),e.lineTo(o*14,-114),e.lineTo(o*0,-16),e.closePath(),e.fillStyle="#a9afb4",e.fill();e.restore()}e.beginPath(),e.arc(0,0,17,0,7),e.fillStyle=i?"#2a2d31":"#8f959a",e.fill();let s=new ln(t);return s.colorSpace=Se,s.anisotropy=4,hi(s)};function yf({model:i,color:t},e){let n=i==="ev9"?"ev9":"suv",s=rx[n],r=n==="ev9",o=new Ae,a=ox(n,s,t||(r?"#2f3134":"#d3d6d7")),l={cT:{value:0},cA:{value:0},cC:{value:new rt("#2cf5a0")}},c=new rt(t||"#444").getHSL({}).l>.6,h=new se({map:a.map,emissiveMap:a.glow,emissive:"#fff",emissiveIntensity:.12,metalness:c?.05:.42,roughness:c?.3:.25,side:pe});h.onBeforeCompile=M=>{Object.assign(M.uniforms,l),M.vertexShader=M.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vCar;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vCar=position;`),M.fragmentShader=M.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vCar;uniform float cT,cA;uniform vec3 cC;`).replace("#include <metalnessmap_fragment>",`#include <metalnessmap_fragment>
float dk=1.-smoothstep(.006,.016,max(diffuseColor.r,max(diffuseColor.g,diffuseColor.b)));float up=smoothstep(3.55,3.75,vCar.y);metalnessFactor*=1.-dk;roughnessFactor=mix(roughnessFactor,mix(.62,.05,up),dk);`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
if(cA>.001){float q=fract(cT*.32)*26.-6.,b=exp(-pow((9.-vCar.x-q)*.75,2.));float f=pow(1.-abs(dot(normal,normalize(vViewPosition))),4.2);totalEmissiveRadiance+=cC*cA*(b*.36+f*.2+(1.-smoothstep(.5,3.4,vCar.y))*.13);}`)};let f=new Et(ax(s,a.uv),h);o.add(f);let d=new se({color:"#0c0d0f",roughness:.5,metalness:.2}),u=new se({color:"#111214",roughness:.92}),m=new se({map:lx(r),roughness:.35,metalness:.45}),_=[],g=[],p=[],x=[],S=s.tire,y=s.W/2,v=[[S*.72,-.4],[S*.93,-.4],[S,-.28],[S,.28],[S*.93,.4],[S*.72,.4]].map(([M,T])=>new $(M,T));for(let M of s.axle)for(let T of[-1,1]){let A=new Nr(v,30);A.rotateX(Math.PI/2),A.translate(M,S,T*(y-.4)),g.push(A);let P=new gn(S*.76,30);T<0&&P.rotateY(Math.PI),P.translate(M,S,T*(y-.06)),x.push(P)}let E=(M,T,A,P,D,F)=>{let O=new Qt(M,T,A);O.translate(P,D,F),p.push(O)};E(s.L*.9,.35,s.W*.8,0,r?.98:.92,0);for(let M of[-1,1]){let T=r?-3:-2.05,A=r?4.02:3.75;{let P=new ze(.5,14,10);P.scale(.42,.48,.72),P.translate(T,A,M*(y+.22)),_.push(P)}if(E(.16,.12,.5,T+.1,A-.2,M*(y-.1)),r){E(7.2,.09,.11,2.1,5.72,M*2.12);for(let P of[-1.4,2,5.6])E(.3,.16,.1,P,5.62,M*2.12)}}r?E(.75,.1,4.5,6.95,5.38,0):E(.7,.09,3.7,5.6,4.86,0);let w=(M,T)=>{let A=new Et(ns(M.map(P=>P.index?P.toNonIndexed():P)),T);return o.add(A),A};w(g,u),w(x,m),w(p,d);let C=new se({color:r?"#121315":t||"#d3d6d7",roughness:.25,metalness:.1});w(_,C);let b=new Et(new De(s.L*1.22,s.W*1.5),new Re({map:e,color:"#000",transparent:!0,opacity:.85,depthWrite:!1}));return b.rotation.x=-Math.PI/2,b.position.y=.05,b.userData.soft=1,o.add(b),o.traverse(M=>{M.isMesh&&Js(M.geometry)}),{g:o,m:s,paint:h,U:l,shiny:[h,m,C]}}function vf({car:i,plug:t,wall:e,door:n,ground:s,inside:r}){let o={t:{value:0},a:{value:0},run:{value:0},pct:{value:.5},col:{value:new rt("#2cf5a0")}},a=new Ae,l=new Ae,c=new Ae,h=new se({color:"#17191b",roughness:.6}),f={transparent:!0,depthWrite:!1,blending:un,toneMapped:!1},d=s+.12,[u,m,_]=t,g=new Us([Ze(...e),Ze(e[0]-.3,e[1]-1.6,e[2]+.5),Ze(n[0]+.7,r+.12,n[1]-.3),Ze(n[0]-.6,d,n[1]),Ze(n[0]-2.6,d,n[1]+.35),Ze((n[0]+u)/2+.6,d,_-2.1),Ze(u+1.1,d,_-2.15),Ze(u+.35,d+.35,_-1.75),Ze(u+.05,d+1.7,_-1.15),Ze(u,m-.12,_-.72),Ze(u,m,_-.3)],!1,"centripetal",.5);a.add(new Et(new Fs(g,90,.075,7),h));let p=new Et(new Fs(g,90,.2,7),new qe({...f,uniforms:o,vertexShader:"varying vec2 u;varying vec3 n,e;void main(){u=uv;vec4 p=modelViewMatrix*vec4(position,1.);n=normalMatrix*normal;e=-p.xyz;gl_Position=projectionMatrix*p;}",fragmentShader:"uniform float t,a,run;uniform vec3 col;varying vec2 u;varying vec3 n,e;void main(){float s=fract(u.x*5.-t*.9);float p=pow(s,5.)*run;float f=pow(max(0.,dot(normalize(n),normalize(e))),1.4);gl_FragColor=vec4(mix(col,vec3(1.),p*.55),a*f*(.3+1.5*p));}"}));a.add(p);let x=new Et(new Ce(.16,.2,.75,12),h);x.rotation.x=Math.PI/2,x.position.set(u,m,_-.35),a.add(x);let S=i.m.L+3.4,y=i.m.W+3.4,v=5,E=new Et(new De(S+v*2,y+v*2),new qe({...f,uniforms:{...o,half_:{value:new $(S/2,y/2)}},vertexShader:"varying vec2 p;void main(){p=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`uniform float t,a,run,pct;uniform vec3 col;uniform vec2 half_;varying vec2 p;
float along(vec2 q){vec2 h=half_;float P=4.*(h.x+h.y),s;vec2 k=q/h;if(abs(k.y)>=abs(k.x))s=k.y>0.?h.x-q.x:2.*h.x+2.*h.y+(q.x+h.x);else s=k.x<0.?2.*h.x+(h.y-q.y):4.*h.x+2.*h.y+(q.y+h.y);return s/P;}
void main(){float R=1.8;vec2 d=abs(p)-half_+R;float D=length(max(d,0.))+min(max(d.x,d.y),0.)-R;float s=along(p);float on=1.-smoothstep(pct-.004,pct+.004,s);
float core=1.-smoothstep(.09,.2,abs(D)),halo=exp(-abs(D)*1.15)*.42;float seg=smoothstep(.06,.12,abs(fract(s*48.)-.5)*2.);float w=pow(fract(s-t*.16),10.)*run;float tip=run*exp(-abs(s-pct)*90.)*(.6+.4*sin(t*5.));
float v=(core*mix(.4,1.,1.-seg*0.)+halo)*(.13+on*(.62+1.3*w)+tip*1.4);v+=on*run*.05*smoothstep(0.,-3.,D);gl_FragColor=vec4(mix(col,vec3(1.),core*w*.7),a*v);}`}));E.rotation.x=-Math.PI/2,E.position.set(i.g.position.x,s+.09,i.g.position.z),E.renderOrder=2,a.add(E);let w=new se({color:"#2b2e31",roughness:.45}),C=new Re({color:"#7fb8ff",toneMapped:!1}),b=new Et(new Qt(.62,.95,.34),w);b.position.set(e[0],e[1]+.3,e[2]-.08);let M=new Et(new Qt(.4,.05,.02),C);M.position.set(e[0],e[1]+.12,e[2]+.1),c.add(b,M);for(let T=0;T<3;T++){let A=new Et(new zn(.62+T*.09,.055,6,28),h);A.scale.y=1.35,A.position.set(e[0],e[1]-.65-T*.1,e[2]+.06+T*.06),l.add(A)}for(let T of[p,E])T.raycast=()=>{},T.userData.soft=1;return{out:a,idle:l,box:c,U:o,led:C}}var is=i=>()=>(i=i*16807%2147483647,i/2147483647),ss=(i,t,e,n=1)=>{let s=document.createElement("canvas");s.width=i,s.height=t,e(s.getContext("2d"),i,t);let r=new ln(s);return r.wrapS=r.wrapT=Fn,r.colorSpace=Se,r.anisotropy=4,r.userData={ft:n},hi(r)},js=(i,t,e)=>i+(t-i)*e,eo=(i,t,e,n=1,s)=>{let r=new Qt(i,t,e),o=r.attributes.uv,a=[[e,t],[e,t],[i,e],[i,e],[i,t],[i,t]];for(let l=0;l<6;l++)for(let c=l*4;c<l*4+4;c++){let h=o.getX(c)*a[l][0]/n,f=o.getY(c)*a[l][1]/n;s?o.setXY(c,f,h):o.setXY(c,h,f)}return r},cx=(i,t=1)=>{let e=[],n=[];for(let[r,o,a,l,c]of i)e.push(r,o,a),n.push((l??r)/t,(c??o)/t);let s=new Kt;return s.setAttribute("position",new Dt(e,3)),s.setAttribute("uv",new Dt(n,2)),s.computeVertexNormals(),s};function Sf(i,t){return ss(512,512,(e,n,s)=>{let r=is(91),o=new rt,a=44,l=s/a,c=n/16;e.fillStyle=t,e.fillRect(0,0,n,s);for(let h=0;h<a;h++)for(let f=-1;f<16;f++){let d=r(),u=d<.13;o.set(i).offsetHSL((r()-.5)*.018,(r()-.5)*.1,0).multiplyScalar(u?.42+r()*.2:.78+r()*.42);let m=f*c+h%2*c/2;e.fillStyle="#"+o.getHexString(),e.fillRect(m+1,h*l+1,c-2,l-2),e.fillStyle="#ffffff12",e.fillRect(m+1,h*l+1,c-2,1.4),e.fillStyle="#00000030",e.fillRect(m+1,h*l+l-2.4,c-2,1.4)}},10)}function Ef(i){return ss(128,256,(t,e,n)=>{let s=is(17),r=8,o=n/r;for(let a=0;a<r;a++){t.fillStyle=i,t.fillRect(0,a*o,e,o);let l=t.createLinearGradient(0,a*o,0,a*o+o);l.addColorStop(0,"#0000005c"),l.addColorStop(.09,"#00000018"),l.addColorStop(.3,"#ffffff0a"),l.addColorStop(.9,"#ffffff14"),l.addColorStop(1,"#00000070"),t.fillStyle=l,t.fillRect(0,a*o,e,o)}for(let a=0;a<260;a++)t.fillStyle=s()>.5?"#ffffff0a":"#0000000d",t.fillRect(s()*e,s()*n,12+s()*30,1)},5)}var Mf=i=>ss(64,128,(t,e,n)=>{t.fillStyle="#e4e4e4",t.fillRect(0,0,e,n);for(let[s,r,o,a]of i)t.fillStyle="#6f6f6f",t.fillRect(s*e,r*n,o*e,a*n),t.fillStyle="#ffffff",t.fillRect(s*e+2,r*n+2,o*e-2,a*n-2),t.fillStyle="#c9c9c9",t.fillRect(s*e+5,r*n+5,o*e-10,a*n-10)}),hx=()=>ss(256,256,(i,t)=>{i.scale(t/512,t/512);let s=is(53),r=["#8d8f86","#7f8a86","#a0977f","#8a9088","#9a9482","#76827f","#ab9c7c"];i.fillStyle="#c9c4b6",i.fillRect(0,0,512,512);let o=(a,l,c,h,f)=>{if(f>0&&(c>190||h>190||f>1&&c*h>13e3)){let u=.36+s()*.28;c>h*(.8+s()*.4)?(o(a,l,c*u,h,f-1),o(a+c*u,l,c*(1-u),h,f-1)):(o(a,l,c,h*u,f-1),o(a,l+h*u,c,h*(1-u),f-1));return}let d=()=>4+s()*5;i.fillStyle=r[Math.floor(s()*r.length)],i.beginPath(),i.moveTo(a+d(),l+d()),i.lineTo(a+c-d(),l+d()),i.lineTo(a+c-d(),l+h-d()),i.lineTo(a+d(),l+h-d()),i.closePath(),i.fill();for(let u=0;u<14;u++)i.fillStyle=s()>.5?"#ffffff12":"#00000012",i.beginPath(),i.ellipse(a+c*s(),l+h*s(),6+s()*26,3+s()*12,s()*3,0,7),i.fill()};o(0,0,512,512,6)},9),ux=()=>ss(256,128,(i,t,e)=>{let n=is(29);i.fillStyle="#6d6558",i.fillRect(0,0,t,e);for(let s=0;s<8;s++)for(let r=-n()*30;r<t;){let o=24+n()*50;i.fillStyle=`hsl(${28+n()*14},${12+n()*14}%,${46+n()*26}%)`,i.fillRect(r+1,s*16+1,o-2,14),i.fillStyle="#ffffff18",i.fillRect(r+1,s*16+1,o-2,2),r+=o}},4),bf=i=>ss(64,128,(t,e,n)=>{if(i){let r=t.createRadialGradient(e*.5,n*.24,4,e*.5,n*.42,n*.72);r.addColorStop(0,"#ffffff"),r.addColorStop(.45,"#c4c4c4"),r.addColorStop(1,"#5a5a5a"),t.fillStyle=r}else t.fillStyle="#c9ccc9";t.fillRect(0,0,e,n);for(let r=0;r<n;r+=5)t.fillStyle=i?"#00000042":"#30383d8c",t.fillRect(0,r,e,i?1.6:2);let s=t.createLinearGradient(0,0,0,n);s.addColorStop(0,"#00000080"),s.addColorStop(.1,"#00000010"),s.addColorStop(1,"#00000000"),t.fillStyle=s,t.fillRect(0,0,e,n),t.fillStyle="#00000050",t.fillRect(0,0,3,n),t.fillRect(e-3,0,3,n)});function Tf(i){let t=n=>new se({roughness:.8,...n}),e={day:bf(!1),lit:bf(!0)};return e.shutter=t({color:i.c.shutter,roughness:.6,map:Mf([[.14,.06,.72,.4],[.14,.52,.72,.42]])}),e.door=t({color:i.c.door,roughness:.5,map:Mf([[.12,.05,.33,.13],[.55,.05,.33,.13],[.12,.23,.33,.36],[.55,.23,.33,.36],[.12,.65,.33,.29],[.55,.65,.33,.29]])}),e.brass=t({color:"#b58b46",metalness:.8,roughness:.35}),e.black=t({color:"#1d1b1b",roughness:.55}),e.cloth=t({color:"#e9e6de",roughness:.95}),e.shade=new Re({color:"#000",vertexColors:!0,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,fog:!1,side:pe,forceSinglePass:!0}),e}var wf=(i,t,e)=>new se({color:"#a9b6bb",map:i.day,emissiveMap:i.lit,roughness:.1,metalness:.55,emissive:"#ffcf8a",emissiveIntensity:0});function Af(i,{K:t,M:e,D:n,X:s,Z:r,ground:o}){t.at(0,0,0);let a=(l,c,h,f,d,u,m,_=0,g=0)=>t.put(new Qt(l,c,h),m,f,d,u,g,0,_);for(let l of i.roofs||[]){let c=l.over??1.2,[h,f,d,u]=l.r,m=s(h)-c,_=s(d)+c,g=r(f)-c,p=r(u)+c,x=l.eave,S=x+l.rise,y=(m+_)/2,v=(g+p)/2,E=_-m,w=p-g;if(l.type==="hip")for(let C of[-1,1])a(E+.7,.4,.4,y,x-.12,v+C*(w/2+.32),e.trim),a(.4,.4,w+.7,y+C*(E/2+.32),x-.12,v,e.trim);if(l.type==="gable"){let C=Math.hypot(y-m,l.rise),b=Math.atan2(l.rise,y-m),M=Math.sin(b),T=Math.cos(b);for(let A of[-1,1]){a(.3,.55,w,y+A*(E/2),x-.24,v,e.trim),a(.38,.38,w,y+A*(E/2+.3),x-.08,v,e.trim);for(let[P,D]of[[p,l.front],[g,l.back]])if(D){let F=P>v?-1:1,O=(W,V,st,nt,mt,It=C)=>a(It,st,nt,y+A*((y-m)/2+M*W),x+l.rise/2+T*W,P+F*V,mt,-A*b);O(.14,-.06,.13,.62,e.ridge,C+.3),O(-.86,.22,.42,.24,e.trim,C*.95)}}if((l.m||"roof")==="metal"){let A=Math.round(w/1.35);for(let P of[-1,1])for(let D=0;D<=A;D++)a(C,.13,.07,y+P*(y-m)/2,x+l.rise/2+.05,g+w*D/A,e.metal,-P*b)}}if(l.type==="shed"){let C=Math.hypot(w,l.rise),b=Math.atan2(l.rise,w),M=Math.max(1,Math.round(E/1.35));!l.plain&&E>3&&a(E,.38,.38,y,x-.1,p+.3,e.trim);for(let T=0;T<=M;T++)a(.07,.13,C,m+E*T/M,x+l.rise/2+.05,v,e.metal,0,b)}}for(let[l,c,h,f]of i.spouts||[]){a(.3,h-f,.24,s(l),(h+f)/2,r(c),e.trim),a(.3,.24,.8,s(l),f+.1,r(c)+.35,e.trim);for(let d of[.25,.75])a(.42,.1,.32,s(l),js(f,h,d),r(c),e.trim)}for(let l of i.boxes||[])if(l[6]==="trim"&&l[5]-l[4]>6&&l[2]-l[0]<1.6){let c=l[2]-l[0],h=s((l[0]+l[2])/2),f=r((l[1]+l[3])/2);for(let[d,u,m]of[[.42,.42,l[4]+.21],[.2,.14,l[4]+.5],[.18,.16,l[5]-1.15],[.46,.22,l[5]-.75],[.62,.2,l[5]-.55]])a(c+d,u,c+d,h,m,f,e.trim)}for(let l of i.windows||[])l.f==="front"&&!l.color&&l.w>1.5&&(t.put(new Qt(l.w+1.1,.24,.55),e.trim,s(l.at),l.z-.42,r(l.p)+.3),l.arch||t.put(eo(l.w+.9,.72,.16,10,!0),e.brick,s(l.at),l.z+l.h+.72,r(l.p)+.06));for(let[l,c,h]of i.chairs||[])fx(t,n,s(l),-.2,r(c),h);for(let[l,c]of i.pots||[]){let h=o(l,c)+.12;t.at(s(l),h,r(c)),t.cyl(.95,.68,1.7,0,0,0,n.black,16),t.cyl(1.02,1.02,.16,0,1.6,0,n.black,16);let f=new Gi(.62,2.9,9,5),d=f.attributes.position,u=is(5);for(let m=0;m<d.count;m++)d.setXYZ(m,d.getX(m)*(.8+u()*.5),d.getY(m),d.getZ(m)*(.8+u()*.5));f.computeVertexNormals(),t.put(f,"#4d6b3a",0,3.1,0)}t.at(0,0,0)}function fx(i,t,e,n,s,r){i.at(e,n,s,r);let o=(a,l,c,h,f,d,u=t.black,m=0)=>i.put(new Qt(a,l,c),u,h,f,d,m);for(let a of[-.92,.92])o(.1,.12,2.9,a,.1,-.1),o(.13,1.9,.13,a,1.05,.72),o(.13,3.9,.13,a,2,-.85,t.black,-.16),o(.24,.09,1.9,a,2.05,-.05);o(1.8,.12,1.7,0,1.3,-.02);for(let a=-3;a<=3;a++)o(.14,2.2,.06,a*.25,2.6,-.98,t.black,-.16);o(1.9,.3,.12,0,3.8,-1.18,t.black,-.16),o(1.35,.95,.34,0,1.9,-.6,t.cloth,-.3)}function Rf(i,{D:t,X:e,Z:n,ground:s}){let r=[],o=[],a=(h,f,d,u,m)=>{for(let[_,g]of[[h,m],[f,m],[d,0],[h,m],[d,0],[u,0]])r.push(..._),o.push(1,1,1,g)};for(let h of i.solids||[]){let[f,d,u,m]=h.r,_=h.z[1],g=.05,p=[[[f,m],[u,m],[0,1]],[[u,d],[f,d],[0,-1]],[[u,m],[u,d],[1,0]],[[f,d],[f,m],[-1,0]]];for(let[[x,S],[y,v],[E,w]]of p){let C=(T,A,P,D=g)=>[e(T)+E*D,P,n(A)+w*D],b=s(x,S)+.17,M=s(y,v)+.17;a(C(y,v,_),C(x,S,_),C(x,S,_-2.6),C(y,v,_-2.6),.5),h.z[0]<Math.max(b,M)+1&&(a(C(x,S,b),C(y,v,M),C(y,v,M+1.5),C(x,S,b+1.5),.34),a(C(y,v,M),C(x,S,b),C(x,S,b,3),C(y,v,M,3),.42))}}let l=new Kt;l.setAttribute("position",new Dt(r,3)),l.setAttribute("color",new Dt(o,4)),l.computeVertexNormals();let c=new Et(l,t.shade);return c.userData.keep=c.userData.flat=1,c.castShadow=!1,c.renderOrder=1,c}function Cf(i,t,e){let n=[],s=[],o=(h,f)=>{let d=h/28*Math.PI*2,u=Math.sin(d),m=Math.cos(d),_=.42;return[Math.sign(m)*Math.abs(m)**_*(i/2-.5+f),0,Math.sign(u)*Math.abs(u)**_*(t/2-.5+f)]},a=[[-t,.85],[-.4,.8],[.5,.34],[1.7,0]];for(let h=0;h<28;h++)for(let f=0;f<3;f++){let[d,u]=a[f],[m,_]=a[f+1],g=f?o(h,d):[0,0,0],p=f?o(h+1,d):[0,0,0],x=o(h+1,m),S=o(h,m);for(let[y,v]of[[g,u],[p,u],[x,_],[g,u],[x,_],[S,_]])n.push(...y),s.push(1,1,1,v)}let l=new Kt;l.setAttribute("position",new Dt(n,3)),l.setAttribute("color",new Dt(s,4)),l.computeVertexNormals();let c=new Et(l,e);return c.position.y=.06,c.renderOrder=1,c}function Pf(i,t,{K:e,M:n,D:s,X:r,Z:o,ground:a,U:l}){let c=[],h=new $t,f=new We,d=new Xe(0,0,0,"YZX"),u=new U,m=new U,_=(y,v,E,w,C,b,M=0,T=0)=>c.push(h.clone().compose(u.set(w,C,b),f.setFromEuler(d.set(0,M,T)),m.set(y,v,E))),g=(y,v,E,w,C,b,M=0)=>{let T=v[0]-y[0],A=v[1]-y[1],P=Math.hypot(T,A),D=Math.atan2(-A,T);_(Math.hypot(P,b-C)+.05,E,w,(y[0]+v[0])/2+A/P*M,(C+b)/2,(y[1]+v[1])/2-T/P*M,D,Math.atan2(b-C,P))};for(let y of t.fences||[])for(let v=0;v+1<y.pts.length;v++){let[E,w]=[y.pts[v],y.pts[v+1]],C=Math.hypot(w[0]-E[0],w[1]-E[1]),b=T=>{let A=js(E[0],w[0],T),P=js(E[1],w[1],T);return[r(A),o(P),a(A,P)]};if(y.gate){let T=Math.round(C/.55),A=b(.04),P=b(.96);for(let D=0;D<=T;D++){let F=b(js(.05,.95,D/T));_(.28,4.1,.09,F[0],F[2]+2.3,F[1],Math.atan2(-(P[1]-A[1]),P[0]-A[0]))}for(let D of[1,3.7])g(A,P,.34,.12,A[2]+D,P[2]+D,.12);g(A,P,.34,.1,A[2]+1,P[2]+3.7,.12);continue}let M=Math.max(1,Math.round(C/8));for(let T=0;T<=M;T++){let A=b(T/M);if(_(.46,5,.46,A[0],A[2]+2.2,A[1],.01),T<M){let P=b((T+1)/M);for(let D of[.75,1.95,3.15,4.35])g(A,P,.46,.13,A[2]+D,P[2]+D,.2)}}}let p=c.length,x=is(71),S=new rt;for(let y of t.edging||[])for(let v=0;v+1<y.length;v++){let[E,w]=[y[v],y[v+1]],C=Math.hypot(w[0]-E[0],w[1]-E[1]),b=Math.max(1,Math.round(C));for(let M=0;M<b;M++){let T=(M+.5)/b,A=js(E[0],w[0],T),P=js(E[1],w[1],T);_(C/b*.96,.42+x()*.05,.5,r(A),a(A,P)+.24,o(P),Math.atan2(-(w[1]-E[1]),w[0]-E[0])+(x()-.5)*.06)}}if(c.length){let y=ss(128,64,(E,w,C)=>{let b=is(37);E.fillStyle="#dcdcdc",E.fillRect(0,0,w,C);for(let M=0;M<260;M++)E.fillStyle=b()>.5?"#00000024":"#ffffff40",E.fillRect(b()*w,b()*C,20+b()*70,1+b()*1.5)}),v=new en(new Qt(1,1,1),Vn(new ke({map:y}),l),c.length);c.forEach((E,w)=>{v.setMatrixAt(w,E),v.setColorAt(w,w<p?S.set("#3a302b").multiplyScalar(.8+x()*.4):S.set("#c09a6c").multiplyScalar(.78+x()*.36))}),v.castShadow=v.receiveShadow=!0,v.frustumCulled=!1,v.userData.keep=1,i.add(v)}t.shed&&dx(t.shed,{K:e,M:n,D:s,X:r,Z:o,ground:a})}function dx(i,{K:t,M:e,D:n,X:s,Z:r,ground:o}){let[a,l]=i.at,c=i.w||9,h=i.d||13,f=7.6,d=3.7,u=.7,m=o(a,l),_=e.siding.map.userData.ft,g=new se({map:ux(),roughness:.95});t.at(s(a),m,r(l),i.turn||0);let p=(v,E,w,C,b,M,T,A=0)=>t.put(new Qt(v,E,w),T,C,b,M,0,0,A);t.put(eo(c,f+1.5,h,_),e.siding,0,(f-1.5)/2,0),t.put(eo(c+.5,3.4,h+.5,4),g,0,.2,0);for(let v of[1,-1])t.put(cx(v>0?[[-c/2,f,h/2],[c/2,f,h/2],[0,f+d,h/2]]:[[c/2,f,-h/2],[-c/2,f,-h/2],[0,f+d,-h/2]],_),e.siding);let x=Math.hypot(c/2+u,d*(1+2*u/c)),S=Math.atan2(d,c/2);for(let v of[-1,1]){t.put(eo(x,.2,h+1.6,e.roof.map.userData.ft),e.roof,v*(c/2+u)/2,f+d-d*(1+2*u/c)/2+.16,0,0,0,-v*S);for(let E of[-1,1])p(x,.5,.2,v*(c/2+u)/2,f+d-d*(1+2*u/c)/2-.1,E*(h/2+.7),e.trim,-v*S);for(let E of[-1,1])p(.4,f-1.8,.4,v*c/2,(f+1.9)/2,E*h/2,e.trim)}p(5.6,7.3,.2,0,3.55,h/2+.28,e.trim);let y=t.mat("#33403a",{metalness:.7,roughness:.15});for(let v of[-1,1]){p(2.4,6.7,.14,v*1.26,3.5,h/2+.4,e.white),p(1.5,4.7,.06,v*1.26,4,h/2+.47,y),p(.09,4.7,.05,v*1.26,4,h/2+.52,e.white);for(let E=1;E<5;E++)p(1.5,.09,.05,v*1.26,1.65+E*.94,h/2+.52,e.white)}p(.5,.9,.45,0,8.4,h/2+.3,n.black);for(let v of[-1,1]){p(.2,2.9,2.9,v*(c/2+.06),4.9,.4,e.trim),p(.1,2.4,2.4,v*(c/2+.14),4.9,.4,y);for(let E of[-1,1])p(.14,2.9,1,v*(c/2+.1),4.9,.4+E*2.05,n.black)}for(let v of[-1,1])t.put(eo(5.5,.9,.7,4),g,v*(c/2+2.9),.35,h/2+.6);t.at(0,0,0)}var If=()=>new se({roughness:.85,map:hx()});function Df(i){i.updateMatrixWorld(!0);let t=new Map,e=[],n=i.matrixWorld.clone().invert(),s=new $t;i.traverse(r=>{if(!r.isMesh||r.isInstancedMesh||r.userData.keep||r.userData.strand||r.onBeforeRender!==xe.prototype.onBeforeRender||!r.visible||r.geometry.attributes.position.count>6e3)return;let o=r.geometry.index?r.geometry.toNonIndexed():r.geometry.clone(),a=Array.isArray(r.material)?r.geometry.groups.map(l=>[r.material[l.materialIndex],l]):[[r.material,null]];s.multiplyMatrices(n,r.matrixWorld);for(let[l,c]of a){let h=new Kt;for(let[d,u]of[["position",3],["normal",3],["uv",2]]){let m=o.attributes[d];h.setAttribute(d,new Le(m?c?m.array.slice(c.start*u,(c.start+c.count)*u):m.array:new Float32Array(o.attributes.position.count*u),u))}h.applyMatrix4(s);let f=l.uuid+r.castShadow+r.receiveShadow;t.has(f)||t.set(f,{mat:l,cast:r.castShadow,get:r.receiveShadow,gs:[]}),t.get(f).gs.push(h)}e.push(r)});for(let r of e)r.parent.remove(r),r.geometry.dispose();for(let{mat:r,cast:o,get:a,gs:l}of t.values()){let c=new Et(l.length>1?ns(l):l[0],r);c.castShadow=o,c.receiveShadow=a,r.transparent||(c.renderOrder=-3),Js(c.geometry),i.add(c)}}var Ci=i=>String(i??"").replace(/[&<>"']/g,t=>`&#${t.charCodeAt(0)};`),_e=(i,t,e)=>i+(t-i)*e,Gn=i=>(i=Math.min(1,Math.max(0,i)),i*i*(3-2*i)),px={gap:26},Lf=`
:host{display:block;container-type:inline-size}
*{box-sizing:border-box}
ha-card{position:relative;display:block;overflow:hidden;border:0;border-radius:var(--ha-card-border-radius,20px);background:#1a1d22;color:#f3f4f5;height:calc(100dvh - var(--header-height,56px) - 16px);min-height:520px;font-size:15px;user-select:none;-webkit-user-select:none}
canvas{position:absolute;inset:0;width:100%!important;height:100%!important;touch-action:none;outline:none}
.labels{position:absolute;inset:0;pointer-events:none;overflow:hidden}
.labels span{position:absolute;left:0;top:0;padding:4px 10px;border-radius:99px;background:#0009;font-size:13px;font-weight:600;white-space:nowrap;transition:opacity .3s}
.labels span.on{background:#fff2d6;color:#3a2700}
.bar{position:absolute;left:12px;right:12px;top:12px;display:flex;gap:8px;flex-wrap:wrap;align-items:center;pointer-events:none}
.bar>*{pointer-events:auto}
.tabs{display:flex;gap:4px;padding:4px;border-radius:18px;background:#0b0d10d9;max-width:100%;overflow-x:auto;scrollbar-width:none}
button{font:inherit;font-weight:600;color:inherit;border:0;border-radius:14px;min-height:44px;min-width:44px;padding:0 14px;background:#2b2e33;cursor:pointer;white-space:nowrap}
button:focus-visible{outline:3px solid #fff;outline-offset:2px}
.tabs button{flex:none;padding:0 11px;background:none;color:#c3c8cd}.tabs button[aria-pressed=true]{background:#f3f4f5;color:#141517}
.chip{border-radius:99px;background:#0b0d10d9}
.chip.ev{background:#000d;box-shadow:inset 0 0 0 1px var(--n1),0 0 16px -4px var(--n1);display:flex;align-items:center;gap:8px}.chip.ev::before{content:"";width:9px;height:9px;border-radius:50%;background:var(--n1);box-shadow:0 0 9px 2px var(--n1)}.chip.live{background:#5fe3c8;color:#0c2a25}.chip.warn{background:#ff8a66;color:#2b0d03}
.foot{position:absolute;left:12px;right:12px;bottom:12px;display:flex;gap:8px;justify-content:space-between;align-items:end;pointer-events:none;flex-wrap:wrap}
.foot>*{pointer-events:auto}
.foot .quiet{background:#0b0d10d9}
.sheet{position:absolute;left:12px;bottom:68px;width:min(380px,calc(100% - 24px));max-height:62%;overflow:auto;padding:16px;border-radius:22px;background:#17191df2;display:grid;gap:14px}
.sheet[hidden]{display:none}
.sheet header{display:flex;align-items:center;gap:10px}.sheet h2{margin:0;font-size:20px;flex:1}.sheet small{display:block;font-size:14px;font-weight:400;color:#a9afb5}
.sheet .go{background:#f3f4f5;color:#141517}
.x{background:none;font-size:22px;padding:0}
input[type=range]{width:100%;height:44px;accent-color:#ffc46b;margin:0}
.sw{display:flex;gap:8px;flex-wrap:wrap}.sw button{width:44px;padding:0;border-radius:50%;border:2px solid #ffffff40}
.lamps{display:grid;gap:6px}.lamps button{display:flex;align-items:center;gap:10px;text-align:left;font-weight:500}
.lamps i{width:14px;height:14px;border-radius:50%;background:#55595f;flex:none}
.msg{padding:22px;line-height:1.5}
:host([scene]) ha-card{height:100%;min-height:0;border-radius:inherit;background:none}
:host([scene]) .bar,:host([scene]) .foot,:host([scene]) .sheet,:host([scene]) .labels{display:none!important}
:host([scene]) canvas{touch-action:auto;cursor:pointer}
.wide{text-transform:none}@container (max-width:640px){.quiet.wide{display:none}}
.cartag{position:absolute;left:0;top:0;pointer-events:none;display:grid;gap:1px;padding:7px 13px 8px;border-radius:12px;background:#04100ce0;color:#fff;font-size:14px;line-height:1.25;white-space:nowrap;box-shadow:inset 0 0 0 1px var(--e),0 0 20px -3px var(--e)}.cartag[hidden]{display:none}.cartag b{font-weight:650;color:color-mix(in srgb,var(--e) 55%,#fff)}.cartag span{color:#dfe7e4}
.poster{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;pointer-events:none}
.err{color:#ffb7a5;font-size:14px}.err:empty{display:none}
@container (max-width:560px){.tabs button{padding:0 11px;font-size:14px}.sheet{bottom:64px}}
`;function Wn(i,t,e,n){let s=document.createElement("canvas");s.width=i,s.height=t,e(s.getContext("2d"),i,t);let r=new ln(s);return r.wrapS=r.wrapT=Fn,r.colorSpace=Se,r.anisotropy=4,r.userData={ft:n},hi(r)}var Uf=7,ie=()=>(Uf=Uf*16807%2147483647)/2147483647,Pi=(i,t)=>{let e=new rt(i);return e.multiplyScalar(t),"#"+e.getHexString()};function mx(i){let t={brick:"#8c3d33",mortar:"#a88f84",siding:"#84817d",trim:"#ece9e2",roof:"#474a50",metal:"#2f3236",grass:"#5f8f45",drive:"#b9b5ac",door:"#9fc3c8",shutter:"#26282b",wood:"#b07b45",vinyl:"#a39a90",carpet:"#d6cdbf",tile:"#d6bfa1",hall:"#8b7f74",concrete:"#a5a49f",garage:"#53565b",deck:"#77716a",mulch:"#7a4a35",...i},e=(_,g)=>new se({map:_,roughness:.95,...g}),n=(_,g)=>new se({color:_,roughness:.85,...g}),s=Sf(t.brick,t.mortar),r=Ef(t.siding),o=Wn(256,256,(_,g,p)=>{for(let x=0;x<16;x++)for(let S=-1;S<16;S++)_.fillStyle=Pi(t.roof,.78+ie()*.42),_.fillRect(S*16+x%2*8,x*16,16,15);_.fillStyle="#0003";for(let x=0;x<16;x++)_.fillRect(0,x*16+14,g,2)},8),a=(_,g)=>Wn(512,512,(p,x,S)=>{let v=x/10;for(let E=0;E<10;E++){let w=-ie()*260;for(;w<S;){let C=200+ie()*210,b=.84+ie()*.3;p.fillStyle=Pi(_,b),p.fillRect(E*v,w,v,C);for(let M=0;M<16;M++)p.fillStyle=Pi(_,b*(.86+ie()*.2))+"66",p.fillRect(E*v+ie()*v,w+ie()*C*.5,.8+ie()*1.4,C*(.3+ie()*.5));p.fillStyle="#0000004d",p.fillRect(E*v,w+C-1.5,v,1.5),p.fillRect((E+1)*v-1.2,w,1.2,C),w+=C}}},g),l=a(t.wood,3.4),c=a(t.vinyl,5),h=Wn(512,512,(_,g,p)=>{_.fillStyle=t.carpet,_.fillRect(0,0,g,p);for(let x=0;x<26;x++){let S=90+ie()*(g-180),y=90+ie()*(p-180),v=40+ie()*50,E=_.createRadialGradient(S,y,0,S,y,v),w=ie()>.5;E.addColorStop(0,w?"#ffffff0b":"#00000008"),E.addColorStop(1,"#0000"),_.fillStyle=E,_.fillRect(0,0,g,p)}for(let x=0;x<42e3;x++)_.fillStyle=ie()>.5?"#ffffff2e":"#5a504422",_.fillRect(ie()*g,ie()*p,1.6,1.6)},5),f=Wn(256,256,(_,g,p)=>{_.fillStyle=t.hall,_.fillRect(0,0,g,p),_.strokeStyle=Pi(t.hall,1.75),_.lineWidth=5;let x=4,S=g/x;for(let y=-1;y<=x;y++)for(let v=-1;v<=x;v++){let E=(y+(v%2?.5:0))*S,w=v*S;_.beginPath();for(let C=0;C<6;C++){let b=C/6*6.283+.5236;_[C?"lineTo":"moveTo"](E+Math.cos(b)*S*.46,w+Math.sin(b)*S*.56)}_.closePath(),_.stroke()}for(let y=0;y<9e3;y++)_.fillStyle=ie()>.5?"#ffffff18":"#00000020",_.fillRect(ie()*g,ie()*p,1.5,1.5)},2.6),d=Wn(512,512,(_,g,p)=>{_.fillStyle=Pi(t.tile,.78),_.fillRect(0,0,g,p);let x=4,S=g/x;for(let y=0;y<x;y++)for(let v=0;v<x;v++){_.fillStyle=Pi(t.tile,.92+ie()*.16),_.fillRect(y*S+2,v*S+2,S-4,S-4);for(let E=0;E<26;E++)_.fillStyle=ie()>.5?"#ffffff24":"#7a5a3a1c",_.beginPath(),_.ellipse(y*S+8+ie()*(S-16),v*S+8+ie()*(S-16),3+ie()*16,2+ie()*6,ie()*3,0,7),_.fill()}},5.6);d.rotation=0;let u=Wn(256,256,(_,g,p)=>{_.fillStyle=t.grass,_.fillRect(0,0,g,p);for(let x=0;x<2600;x++)_.fillStyle=Pi(t.grass,.8+ie()*.4),_.fillRect(ie()*g,ie()*p,2,3)},16),m={c:t,brick:e(s),siding:e(r),roof:e(o,{side:pe}),wood:e(l,{roughness:.42}),vinyl:e(c,{roughness:.55}),carpet:e(h,{roughness:1,bumpMap:h,bumpScale:1.2}),trellis:e(f,{roughness:1}),tile:e(d,{roughness:.4}),grass:e(u),trim:n(t.trim),metal:n(t.metal,{metalness:.3,roughness:.6,side:pe}),drive:n(t.drive),door:n(t.door),shutter:n(t.shutter),concrete:n(t.concrete),garage:n(t.garage),deck:n(t.deck),mulch:n(t.mulch),wall:n("#e4e1da"),cap:n("#3d4046",{roughness:.6}),ridge:n(Pi(t.roof,.86)),white:n("#f4f2ec",{roughness:.55}),shrub:n("#33552f"),leaf:n("#5f8a45"),leaf2:n("#4f7a3d"),leaf3:n("#6f9650"),iron:n("#1b1c1e",{roughness:.5}),trunk:n("#6b5846"),step:n("#b9b2a8")};return m.roof.userData.wet=.5,m.drive.userData.wet=m.concrete.userData.wet=.36,m}function In(i,t,e,n,s,r,o,a){let l=new Qt(i,t,e),c=l.attributes.uv,h=[[e,t],[e,t],[i,e],[i,e],[i,t],[i,t]],f=a||Array(6).fill(o);for(let u=0;u<6;u++){let m=f[u].map?.userData.ft||1;for(let _=0;_<4;_++)c.setXY(u*4+_,c.getX(u*4+_)*h[u][0]/m,c.getY(u*4+_)*h[u][1]/m)}let d=new Et(l,a||o);return d.position.set(n,s,r),d}function rs(i,t,e,n){let s=new Kt,r=[],o=[],a=e.map?.userData.ft||1;for(let l of t)for(let c of l){r.push(...i[c]);let h=n(i[c]);o.push(h[0]/a,h[1]/a)}return s.setAttribute("position",new Dt(r,3)),s.setAttribute("uv",new Dt(o,2)),s.computeVertexNormals(),new Et(s,e)}function gx(){return Wn(128,128,i=>{let t=i.createRadialGradient(64,64,0,64,64,64);t.addColorStop(0,"#ffffffff"),t.addColorStop(.25,"#ffffff90"),t.addColorStop(.6,"#ffffff22"),t.addColorStop(1,"#ffffff00"),i.fillStyle=t,i.fillRect(0,0,128,128)},1)}var io=matchMedia("(pointer:coarse)").matches||navigator.maxTouchPoints>1,Ff={high:{px:6e6,ratio:2,sun:4096,lamp:512,trees:1,run:42,rest:0},medium:{px:23e5,ratio:2,sun:2048,lamp:256,trees:1,run:60,rest:45e3},light:{px:15e5,ratio:1.5,sun:1024,lamp:0,trees:.6,run:120,rest:2e4}},ve={get:i=>{try{return localStorage.getItem("home3d-"+i)}catch{return null}},set:(i,t)=>{try{t===null?localStorage.removeItem("home3d-"+i):localStorage.setItem("home3d-"+i,t)}catch{}}},_x=()=>ve.get("auto")||(io?"medium":"high"),xx=()=>{let i=ve.get("detail");return Ff[i]?i:_x()},Nf=!1;function yx(){if(Nf)return;Nf=!0;let i=+ve.get("open"),t=Date.now()-(+ve.get("cut")||0)<7*864e5;io&&i&&Date.now()-i<6*36e5&&(t?(ve.set("auto","light"),ve.set("cut",null)):ve.set("cut",Date.now())),ve.set("open",null),addEventListener("pagehide",()=>{ve.set("open",null),ve.set("flight",null)}),document.addEventListener("visibilitychange",()=>{document.hidden&&ve.set("flight",null)})}var no={home:{az:-26,el:9,of:"all"},drive:{az:-62,el:11,of:"cars"},porch:{az:24,el:9,of:"house"},high:{az:-20,el:40,of:"all"},back:{view:"back"}},vx=[{az:62,el:46,of:"all",far:1.25},{az:25,el:30,of:"all",far:.95},{az:-12,el:16,of:"all",far:.8},{az:-46,el:11,of:"all",far:.8},no.home],Yc=class extends HTMLElement{static getStubConfig(){return{house:null}}constructor(){super(),this.attachShadow({mode:"open"}),this._view="outside",this._sel=null,this._t=0,this._motion=[],this.shadowRoot.addEventListener("click",t=>{let e=t.target.closest("[data-a]");e&&this._act(e.dataset.a,e.dataset.v)}),this.shadowRoot.addEventListener("input",t=>{t.target.id==="dim"&&this._dim(+t.target.value)})}setConfig(t){this._config=t,this._lite=this._still=!!t.scene,this.toggleAttribute("scene",this._lite);let e=typeof t.house=="string"?JSON.parse(t.house):t.house,n=JSON.stringify(e);n!==this._key&&(this._key=n,this._house=e,this._dispose(),this._shell(),this.isConnected&&this._start())}set hass(t){this._hass=t,this._scene&&this._sync()}async ready(){for(let e=0;e<300&&this.isConnected&&!(this._scene&&this._w);e++)await new Promise(n=>setTimeout(n,20));let t=this._r;return!t||!this._w?!1:(this._ready||await this._compile(t),this._r===t&&(this._ready=!0))}get shaky(){return io&&Date.now()-(+ve.get("flight")||0)<864e5}set room(t){this._rect=t}_points(t){if(this._pts?.[t])return this._pts[t];let e=this._house,n=[],s=[];for(let a of e.exterior?.roofs||[]){let[l,c,h,f]=a.r;for(let d of[l,h])for(let u of[c,f])for(let m of[0,a.eave])n.push([this.X(d),m,this.Z(u)]);n.push([this.X((l+h)/2),a.eave+a.rise,this.Z((c+f)/2)])}for(let a of[this._carG,...this._others.map(l=>l.g)])if(a)for(let l of[-9,9])for(let c of[-4,4])for(let h of[0,6])s.push([a.position.x+l,a.position.y+h,a.position.z+c]);let r=a=>a.map(l=>new U(...l)),o=s.length?{all:r([...n,...s]),house:r(n),cars:r([...s,...s.map(([a,l,c])=>[a+14,l?12:0,c])])}:{all:r(n),house:r(n),cars:r(n)};return this._pts=o,o[t]}_frame({az:t,el:e,of:n,far:s=1,view:r}){if(r){let b=this._house.views[r],M=this._cam.aspect,T=M<.9&&b.tall?{...b,...b.tall}:b,A=new U(...T.look),P=new U(...T.from).sub(A),D=P.length();return{az:Math.atan2(P.x,P.z),el:Math.asin(P.y/D),d:D*(M<1.12?Math.min(T.fit||3,1.12/M):1),at:A,sx:0,sy:0}}let o=this._points(n),[a,l,c,h]=this._rect||[.03,.05,.97,.95],f=t*Math.PI/180,d=e*Math.PI/180,u=new mn().setFromPoints(o),m=u.getCenter(new U),_=1/Math.tan(this._cam.fov*Math.PI/360),g=this._cam.aspect,p=new U(Math.sin(f)*Math.cos(d),Math.sin(d),Math.cos(f)*Math.cos(d)),x=new U(Math.cos(f),0,-Math.sin(f)),S=new U().crossVectors(p,x),y=new U,v=b=>{let M=9,T=-9,A=9,P=-9;for(let D of o){y.copy(D).sub(m);let F=b-y.dot(p),O=y.dot(x)/F*_/g,W=y.dot(S)/F*_;if(F<2)return null;M=Math.min(M,O),T=Math.max(T,O),A=Math.min(A,W),P=Math.max(P,W)}return[M,T,A,P]},E=20,w=420;for(let b=0;b<24;b++){let M=(E+w)/2,T=v(M);T&&T[1]-T[0]<=2*(c-a)&&T[3]-T[2]<=2*(h-l)?w=M:E=M}let C=v(w);return{az:f,el:d,d:w*s,at:m,sx:a+c-1-(C[0]+C[1])/2,sy:1-l-h-(C[2]+C[3])/2}}_stand(t){let e=this._cam,n=e.projectionMatrix.elements;e.position.set(Math.sin(t.az)*Math.cos(t.el),Math.sin(t.el),Math.cos(t.az)*Math.cos(t.el)).multiplyScalar(t.d).add(t.at),e.lookAt(t.at),e.updateProjectionMatrix(),n[8]=-t.sx,n[9]=-t.sy,e.projectionMatrixInverse.copy(e.projectionMatrix).invert(),e.updateMatrixWorld();let s=Math.max(1,t.d/110);this._scene.fog&&(this._scene.fog.near=150*s*(this._mist||1),this._scene.fog.far=390*s*(this._mist||1)),this._fk=s}async take(t){if(!no[t]||no[t].view&&!this._house.views?.[no[t].view]||!await this.ready())return null;this._ext&&this._extSet(this._ext.to,1),this._stand(this._frame(no[t])),this._dirty=0,this._r.render(this._scene,this._cam);let e=r=>{let o=this._carG.position.clone();return o.y+=r,o.project(this._cam),[(o.x+1)/2,(1-o.y)/2,o.z<1]},n=this._carG&&this._carHome&&t!=="back"&&t!=="porch"?{tag:e(8.2),spot:e(1.2)}:null,s=this._photo(t==="home"?1800:1500,.84);return s&&{id:t,src:s,car:n}}async fly(t,e){if(!await this.ready())return!1;this._ext&&this._extSet(this._ext.to,1);let n=this._r,s=vx.map(c=>this._frame(c)),r=s.length-1,o=["az","el","d","sx","sy"],a=(c,h,f,d,u)=>.5*(2*h+(f-c)*u+(2*c-5*h+4*f-d)*u*u+(3*h-c-3*f+d)*u*u*u),l=c=>{let h=Math.min(r-1e-6,c*r),f=Math.floor(h),d=h-f,u=_=>s[Math.max(0,Math.min(r,_))],m={};for(let _ of o)m[_]=a(u(f-1)[_],u(f)[_],u(f+1)[_],u(f+2)[_],d);return m.at=s[r].at,m};return this._stand(l(0)),n.render(this._scene,this._cam),this._drawTag(),e?.(),ve.set("flight",Date.now()),new Promise(c=>{let h=p=>{ve.set("flight",null),c(p)},f=0,d=performance.now(),u=0,m=0,_=0,g=p=>{if(this._r!==n||!this.isConnected||document.hidden)return h(!1);let x=p-d;d=p,f=Math.min(1,f+Math.min(x,++_<4?40:300)/t),x>250&&++m>14&&(f=1),x>70&&++u===12&&!this._eased&&(this._eased=!0,n.setPixelRatio(Math.max(1,n.getPixelRatio()*.72)),n.setSize(this._w,this._h,!1)),this._charging&&this._evc&&(this._evc.U.t.value=this._ev.U.cT.value=p/1e3%3600),this._stand(l(.45*Gn(f)+.55*(1-(1-f)**2.4))),n.render(this._scene,this._cam),this._drawTag(),f<1?requestAnimationFrame(g):h(!0)};requestAnimationFrame(g)})}async _compile(t){try{t.compile(this._scene,this._cam)}catch{return}for(let e=0;e<200&&this._r===t&&!t.info.programs.every(n=>n.isReady());e++)await new Promise(n=>setTimeout(n,15))}_photo(t,e){let n=this._r.domElement,s=Math.min(1,t/n.width),r=document.createElement("canvas");r.width=n.width*s,r.height=n.height*s,r.getContext("2d").drawImage(n,0,0,r.width,r.height);let o=r.toDataURL("image/jpeg",e);return r.width=0,o.length>5e3?o:null}getCardSize(){return 14}getGridOptions(){return{columns:"full",rows:"auto"}}connectedCallback(){clearInterval(this._min),this._min=setInterval(()=>{this._scene&&this._hass&&!document.hidden&&this._sync()},3e4),yx(),this._house&&!this._scene&&this._start(),this._loop(),this._vis||=()=>{document.hidden?io&&this._sleep():this._wake()},this._stir||=()=>{this._touched=performance.now(),this._kick()},document.addEventListener("visibilitychange",this._vis);for(let t of["pointerdown","wheel","scroll"])window.addEventListener(t,this._stir,{passive:!0,capture:!0});this._stir()}disconnectedCallback(){clearInterval(this._min),document.removeEventListener("visibilitychange",this._vis);for(let t of["pointerdown","wheel","scroll"])window.removeEventListener(t,this._stir,{capture:!0});clearTimeout(this._retry),clearTimeout(this._nap),cancelAnimationFrame(this._raf),this._raf=0,this._dispose(),this._poster?.remove(),this._poster=null}_sleep(){if(!this._r)return;let t=this._q("ha-card");try{this._r.render(this._scene,this._cam);let e=new Image;e.src=this._photo(1100,.8),e.alt="",e.className="poster",this._poster?.remove(),this._poster=e,t.prepend(e)}catch{}this._keep={p:this._cam.position.clone(),t:this._ctl.target.clone()},this._dispose()}_wake(){if(this._scene||!this.isConnected||!this._house)return;let t=this._keep;this._keep=null,this._start(),this._r&&(t&&(this._cam.position.copy(t.p),this._ctl.target.copy(t.t),this._held=!0),this._loop())}_shell(){if(!this._house){this.shadowRoot.innerHTML=`<style>${Lf}</style><ha-card><div class="msg"><b>No house yet.</b><br>This card needs a house layout in its settings.</div></ha-card>`;return}this.shadowRoot.innerHTML=`<style>${Lf}</style><ha-card>
      <div class="labels"></div>
      <div class="bar"><div class="tabs" role="group" aria-label="View"></div><span class="chips" style="display:contents"></span></div>
      <div class="sheet" hidden></div>
      <div class="foot"><span class="left"></span><span class="right" style="display:flex;gap:8px"></span></div></ha-card>`,this._labels={},this._tabs()}_q(t){return this.shadowRoot.querySelector(t)}_tabs(){let t=[["outside","Outside"],...this._house.views?.drive?[["drive","Driveway"]]:[],...this._house.views?.back?[["back","Backyard"]]:[],...[...this._house.floors].sort((e,n)=>n.level-e.level).map(e=>[e.id,e.name]),["all","All floors"]];this._q(".tabs").innerHTML=t.map(([e,n])=>`<button data-a="view" data-v="${e}" aria-pressed="${this._view===e}">${Ci(n)}</button>`).join("")}_start(){let t=this._house,e=this._q("ha-card");if(!t||!e)return;this._sig=null,this._lv=Ff[xx()];let n;ve.set("open",Date.now());try{n=new ll({antialias:!0,powerPreference:io?"default":"low-power"})}catch{e.insertAdjacentHTML("beforeend",`<div class="msg" style="padding-top:90px">This device can't show 3D graphics.</div>`);return}n.toneMapping=ya,n.toneMappingExposure=1.06,n.shadowMap.enabled=!0,n.shadowMap.type=ha,n.shadowMap.autoUpdate=!1,this._drawn=0,n.domElement.addEventListener("webglcontextlost",a=>{this._r===n&&(a.preventDefault(),this._lost=(this._lost||0)+1,this._lost===2&&!ve.get("detail")&&ve.set("auto","light"),this._keep={p:this._cam.position.clone(),t:this._ctl.target.clone()},this._dispose(),clearTimeout(this._retry),this._lost<6&&(this._retry=setTimeout(()=>{document.hidden||this._wake()},700*this._lost)))}),e.prepend(n.domElement),this._r=n,n.domElement.setAttribute("aria-label","3D model of the house. Use the room list buttons for the same controls."),n.domElement.setAttribute("role","img"),this._scene=new yi;{let a=new es(n),l=new fl;this._env=a.fromScene(l,.04),this._scene.environment=this._env.texture,a.dispose()}this._cam=new Be(38,1,1,900),this._ctl=new ul(this._cam,n.domElement),Object.assign(this._ctl,{enableDamping:!0,dampingFactor:.08,maxPolarAngle:1.45,minDistance:22,maxDistance:260}),this._ctl.addEventListener("start",()=>{this._fly=null,this._moved=!0}),this._ctl.addEventListener("change",()=>{this._dirty=2,this._kick()}),this._hemi=new Br("#fff","#665",1.2),this._sun=new Vr("#fff",2),this._scene.add(this._hemi,this._sun,this._sun.target),this._sun.castShadow=!0;let s=Math.min(this._lv.sun,Math.min(innerWidth,innerHeight)>700?4096:2048);if(this._sun.shadow.mapSize.set(s,s),this._sun.shadow.bias=-4e-4,this._sun.shadow.normalBias=.05,this._sun.shadow.radius=3,this._kit=new dl,this._mats=mx(t.colors),this._glow=gx(),this._cx=t.center[0],this._cy=t.center[1],this._bulbs={},this._rooms={},this._pick=[],this._panes=[],this._groups={},this._lite)for(let a of t.floors){this._groups[a.id]=new Ae;for(let l of a.rooms)this._rooms[l.id]={...l,fid:a.id,tiles:[],c:new U}}else for(let a of t.floors)this._stub(a);this._exterior(t.exterior),this._car();let r=n.domElement,o;if(this._lite&&(this._ctl.enabled=!1,r.style.touchAction="auto"),r.addEventListener("pointerdown",a=>{o=[a.clientX,a.clientY,performance.now()],this._edit&&this._grab(a)}),r.addEventListener("pointermove",a=>{this._drag&&this._move(a)}),r.addEventListener("pointerup",a=>{if(this._drag){this._drop();return}o&&Math.hypot(a.clientX-o[0],a.clientY-o[1])<7&&performance.now()-o[2]<600&&this._tap(a)}),this._ro=new ResizeObserver(()=>{let a=e.clientWidth,l=e.clientHeight;if(!a||!l||!this._r)return;let c=Math.min(devicePixelRatio||1,this._lv.ratio,Math.sqrt(this._lv.px/(a*l)));a===this._w&&l===this._h&&c===n.getPixelRatio()||(this._w=a,this._h=l,n.setPixelRatio(c),n.setSize(a,l,!1),this._cam.aspect=a/l,this._cam.updateProjectionMatrix(),this._held?(this._held=!1,this._ctl.update()):this._go(this._view,!0),this._dirty=2)}),this._ro.observe(e),this._io=new IntersectionObserver(a=>{this._off=!a[a.length-1].isIntersecting}),this._io.observe(e),this._applyView(!0),this._hass&&this._sync(),this._loop(),!this._still){let a=n;this._ready=!1;let l=()=>{this._r===a&&(this._ready=!0,this._dirty=2,this._born=performance.now(),this._kick())};this._compile(n).then(l,l)}}_dispose(){this._falls?.stop(),this._falls=null,this._wetNow=void 0,this._ready=!1,this._pts=null,this._ro?.disconnect(),this._io?.disconnect(),this._off=!1,this._ctl?.dispose(),this._scene?.traverse(t=>{t.geometry?.dispose(),t.isInstancedMesh&&t.dispose(),t.shadow?.dispose?.();for(let e of[t.material].flat())e?.map?.dispose(),e?.alphaMap?.dispose(),e?.emissiveMap?.dispose(),e?.dispose?.()}),this._r&&(this._r.dispose(),this._r.forceContextLoss(),this._r.domElement.remove());for(let t of Object.values(this._mats||{}))t?.isMaterial&&(t.map?.dispose(),t.dispose());this._mats=this._kit=this._glow=null,this._pick=[],this._panes=[],this._w=this._h=0,this._watch=null,this._shKey=null,this._scene&&ve.set("open",null),this._env?.dispose(),this._skyEnv?.dispose(),this._skyEnv=this._glass=this._skyKey=this._yu=null,this._strands=[],this._screens=null,this._cars=this._carG=this._ev=this._dark=null,this._evc=this._pad=null,this._others=[],this._tag?.remove(),this._tag=null,this._ext=this._sky=null,this._r=this._scene=this._ctl=this._env=null}_isOut(){return["outside","back","drive"].includes(this._view)}X(t){return t-this._cx}Z(t){return t-this._cy}_shapes(t){let e=n=>{let s=[];for(let r=0;r<n.length;r+=2)s.push(new $(this.X(n[r]),-this.Z(n[r+1])));return s};return t.map(([n,...s])=>{let r=new ni(e(n));for(let o of s)r.holes.push(new ei(e(o)));return r})}_stub(t){let e=new Ae;e.userData.y=t.y,e.visible=!1,this._groups[t.id]=e,this._scene.add(e);for(let n of t.rooms){let s=0,r=0,o=0;for(let[a,l,c,h]of n.rects||[]){let f=(c-a)*(h-l);f>o&&(o=f,s=this.X((a+c)/2),r=this.Z((l+h)/2))}n.at&&(s=this.X(n.at[0]),r=this.Z(n.at[1])),this._rooms[n.id]={...n,fid:t.id,tiles:[],c:new U(s,.5,r)}}}_need(t){if(this._lite||this._isOut())return;let e=0;for(let n of this._house.floors)(t==="all"||t===n.id)&&!this._groups[n.id].userData.built&&(this._groups[n.id].userData.built=1,this._floor(n),e=1);e&&(this._watch=null,this._hass&&this._sync(!0))}_floor(t){let e=this._groups[t.id],n=this._mats,s=this._kit,r=this._house.wall||5.5,o=u=>this.X(u),a=u=>this.Z(u);e.userData.y=t.y;let l=(u,m,_=!0,g=!0)=>{let p=new Et(u,m);return p.castShadow=_,p.receiveShadow=g,e.add(p),p},c=u=>u.rotateX(-Math.PI/2),h=c(new Mi(this._shapes(t.shapes||[]),{depth:r,bevelEnabled:!1}));if(l(h,[n.cap,n.wall]),t.slab){let u=c(new Mi(this._shapes(t.slab),{depth:.65,bevelEnabled:!1}));u.translate(0,-.69,0);let m=u.attributes.uv,_=u.attributes.position,g=n[t.under||"carpet"],p=g.map?.userData.ft||1;for(let x=0;x<m.count;x++)m.setXY(x,_.getX(x)/p,_.getZ(x)/p);l(u,[g,n.step])}s.at(0,0,0);for(let u of[...t.rooms,...t.paint||[]])for(let[m,_,g,p,x,S]of u.faces||[]){let y=Math.hypot(g-m,p-_),v=o((m+g)/2),E=a((_+p)/2),w=Math.atan2(x,S),C=new De(y,r);s.put(C,s.mat(u.paint||"#d8d5cc",{roughness:.94}),v+x*.13,r/2,E+S*.13,0,w),s.put(new Qt(y,.42,.07),n.white,v+x*.16,.21,E+S*.16,0,w)}let f=s.mat("#c4dcea",{transparent:!0,opacity:.26,roughness:.04,metalness:.1});for(let u of t.windows||[]){let m=u[2]-u[0]>u[3]-u[1],_=m?u[2]-u[0]:u[3]-u[1],g=m?u[3]-u[1]:u[2]-u[0],p=u[4]??2,x=u[5]||1;s.at(o((u[0]+u[2])/2),0,a((u[1]+u[3])/2),m?0:Math.PI/2),p&&(s.box(_+.02,p,g,0,0,0,n.wall,0),s.box(_,.42,g+.34,0,0,0,n.white,0),s.box(_+.5,.14,g+.7,0,p,0,n.white,.03));for(let S of[-1,1])s.box(.24,r-p,g+.3,S*(_/2-.1),p,0,n.white,.02);for(let S=1;S<x;S++)s.box(.24,r-p,g*.8,-_/2+_*S/x,p,0,n.white,.02);if(s.box(_,.16,g*.5,0,p+(r-p)*.55,0,n.white,.02),s.box(_,r-p,.06,0,p,0,f,0),u[6])for(let S=0;S<14;S++)s.put(new Qt(_-.5,.03,.2),"#fbfaf6",0,p+.25+S*((r-p-.2)/14),g/2+.1,.5)}for(let[u,m,_,g,p,x]of t.doors||[]){let S=Math.hypot(_-u,g-m),y=Math.atan2(-(g-m),_-u);s.at(o((u+_)/2),0,a((m+g)/2),y);for(let E of[-1,1])s.box(.3,r,.78,E*(S/2+.02),0,0,n.white,.03);let v=(E,w,C,b)=>{s.at(o(E),0,a(w),b),s.box(C,r-.12,.14,C/2,.06,0,n.white,.02);for(let M of[-1,1]){for(let[T,A]of[[.45,1.7],[2.5,2.4]])for(let P of[.29,.71])s.box(C*.33,A,.03,C*P,T,M*.075,"#e4e1d9",0);s.ball(.1,C-.25,2.9,M*.18,"#2b2725",1,10)}};x!=="open"&&(x==="double"?(v(u,m,S/2-.05,y+p),v(_,g,S/2-.05,y+Math.PI-p)):v(u,m,S-.08,y+p))}let d=new Ae;t.wells&&(s.flush(e),d.userData.well=1,e.add(d));for(let u of t.wells||[]){for(let[m,_,g,p]of u.floor){let x=c(new De(g-m,p-_)),S=n[u.mat||"wood"],y=x.attributes.uv,v=S.map?.userData.ft||1;for(let w=0;w<y.count;w++)y.setXY(w,y.getX(w)*(g-m)/v,y.getY(w)*(p-_)/v);x.translate(o((m+g)/2),u.y,a((_+p)/2));let E=l(x,S,!1);E.userData.well=1}s.at(0,0,0);for(let[m,_,g,p,x,S]of u.faces)s.put(new De(Math.hypot(g-m,p-_),-u.y-.02),s.mat(u.paint||"#d8d5cc",{side:pe}),o((m+g)/2),u.y/2,a((_+p)/2),0,Math.atan2(x,S))}for(let u of t.stairs||[]){let[m,_,g,p,x,S,y=0,v=4.5,E=8]=u,w=x==="y",C=w?p-_:g-m,b=w?g-m:p-_;s.at(0,0,0);for(let M=0;M<E;M++){let T=(M+.5)/E,A=S>0?M+1:E-M,P=_e(y,v,A/E),D=Math.min(P-y,1.2)||.4,F=w?(m+g)/2:_e(m,g,T),O=w?_e(_,p,T):(_+p)/2,W=w?b:C/E,V=w?C/E:b;s.box(W,D,V,o(F),P-D,a(O),"#efece5",0),s.box(w?W:W+.08,.09,w?V+.08:V,o(F),P-.04,a(O),u[9]||"#7a4a26",.02),u[10]&&s.box(w?W*.72:W+.1,.05,w?V+.1:V*.72,o(F),P+.04,a(O),u[10],.02)}}t.wells&&s.flush(d);for(let[u,m,_,g,p=.3]of t.half||[]){let x=Math.hypot(_-u,g-m);s.at(o((u+_)/2),0,a((m+g)/2),Math.atan2(-(g-m),_-u)),s.box(x,3.6,p,0,0,0,n.wall,.02),s.box(x+.1,.12,p+.14,0,3.6,0,n.white,.03)}for(let[u,m,_,g,p=0,x=0]of t.rails||[]){let S=Math.hypot(_-u,g-m),y=x-p,v=Math.max(2,Math.round(S/.42)),E=s.mat("#191716",{roughness:.35});s.at(0,0,0);let w=Math.atan2(-(g-m),_-u),C=Math.atan2(y,S),b=(p+x)/2,M=(T,A,P,D)=>{let F=new Qt(Math.hypot(S,y),P,A);F.rotateZ(C),F.rotateY(w),s.put(F,D,o((u+_)/2),b+T,a((m+g)/2))};M(3.05,.26,.17,E),M(.09,.34,.16,n.white);for(let T=1;T<v;T++){let A=T/v;s.box(.1,2.9,.1,o(_e(u,_,A)),_e(p,x,A)+.1,a(_e(m,g,A)),n.white,.02)}for(let T of[0,1]){let A=o(_e(u,_,T)),P=a(_e(m,g,T)),D=_e(p,x,T);s.box(.32,3.35,.32,A,D,P,E,.04),s.ball(.2,A,D+3.5,P,E,.8,12)}}for(let[u,m,_,g,p,x,S={}]of t.items||[])Xc[u]&&(s.at(o(m),S.lift||0,a(_),-x*Math.PI/2),Xc[u](s,g,p,{...S,rnd:ie}));s.flush(e);for(let u of t.rooms){let m=n[u.floor||"carpet"].clone(),_=[],g=0,p=0,x=0;if(u.tint&&m.color.set(u.tint),u.poly){let y=c(new Fr(this._shapes(u.poly))),v=y.attributes.uv,E=y.attributes.position,w=m.map?.userData.ft||1,C=u.floor==="tile"?Math.SQRT1_2:0;for(let M=0;M<v.count;M++){let T=E.getX(M)/w,A=E.getZ(M)/w;v.setXY(M,C?(T+A)*C:T,C?(T-A)*C:A)}let b=l(y,m,!1);b.userData.room=u.id,_.push(b),this._pick.push(b)}for(let[y,v,E,w]of u.rects||[]){let C=In(E-y,.4,w-v,o((y+E)/2),-.2,a((v+w)/2),m);C.receiveShadow=!0,C.userData={room:u.id},e.add(C),_.push(C),this._pick.push(C);let b=(E-y)*(w-v);b>x&&(x=b,g=o((y+E)/2),p=a((v+w)/2))}u.at&&(g=o(u.at[0]),p=a(u.at[1]));let S=u.area?new ii("#ffd9a0",0,32,1.35):null;S&&(S.position.set(g,4.9,p),S.shadow.mapSize.set(this._lv.lamp||64,this._lv.lamp||64),S.shadow.bias=-.004,S.shadow.normalBias=.08,S.shadow.radius=4,S.shadow.camera.near=.4,e.add(S)),Object.assign(this._rooms[u.id],{tiles:_,mat:m,lamp:S,c:new U(g,.5,p)})}this._contact(t,e);for(let u of t.screens||[]){let m=In(u.size[0],u.size[1],u.size[2],o(u.at[0]),u.at[2],a(u.at[1]),new se({color:"#0b0c0e",emissive:"#6fa8ff",emissiveIntensity:0,roughness:.2}));m.userData={more:u.entity},e.add(m),this._pick.push(m),(this._screens||=[]).push({...u,m})}e.traverse(u=>{u.isMesh&&!this._pick.includes(u)&&Js(u.geometry)})}_contact(t,e){let n=1e9,s=1e9,r=-1e9,o=-1e9;for(let[p]of t.shapes||[])for(let x=0;x<p.length;x+=2)n=Math.min(n,p[x]),r=Math.max(r,p[x]),s=Math.min(s,p[x+1]),o=Math.max(o,p[x+1]);if(r<n)return;n-=1,s-=1,r+=1,o+=1;let a=1024/Math.max(r-n,o-s),l=Math.ceil((r-n)*a),c=Math.ceil((o-s)*a),h=document.createElement("canvas");h.width=l,h.height=c;let f=h.getContext("2d"),d=6e3;f.shadowOffsetX=d,f.fillStyle="#000";let u=(p,x)=>{f.shadowBlur=p*a,f.shadowColor=`rgba(20,14,10,${x})`},m=()=>{f.beginPath();for(let p of t.shapes)for(let x of p){for(let S=0;S<x.length;S+=2)f[S?"lineTo":"moveTo"]((x[S]-n)*a-d,(x[S+1]-s)*a);f.closePath()}f.fill("evenodd")};u(1.7,.5),m(),u(.55,.35),m();for(let[p,x,S,y,v,E,w={}]of t.items||[]){if(["rug","art","curtain"].includes(p)||w.lift)continue;let C=E%2;u(.8,.6);let b=C?v:y,M=C?y:v;f.fillRect((x-b/2-n)*a-d,(S-M/2-s)*a,b*a,M*a)}f.shadowColor="transparent",f.globalCompositeOperation="destination-out";for(let p of t.wells||[])for(let[x,S,y,v]of p.floor)f.fillRect((x-n)*a,(S-s)*a,(y-x)*a,(v-S)*a);let _=hi(new ln(h));_.colorSpace=Se,_.anisotropy=4;let g=new Et(new De(r-n,o-s),new Re({map:_,transparent:!0,depthWrite:!1}));g.rotation.x=-Math.PI/2,g.position.set(this.X((n+r)/2),.018,this.Z((s+o)/2)),g.renderOrder=1,e.add(g)}_bulb(t,e,n,s){let r=this._groups[e.fid],o={},a=n;if(!a){let d=s*2.4;a=[e.c.x+this._cx+Math.cos(d)*2.6,e.c.z+this._cy+Math.sin(d)*2.6,3]}o.id=t,o.room=e.id,o.p=[...a];let l=a[3]||(a[2]>4.8?"can":"table"),c=new Ae,h=new se({color:"#8a6a45",roughness:.4,metalness:.4}),f=(d,u,m,_,g,p=24)=>{let x=new Et(new Ce(d,u,m,p,1,g.side===pe),g);return x.position.y=_,c.add(x),x};if(o.kind=l,o.fix=c,o.shade=new se({color:"#e9e2d3",roughness:.9,side:l==="can"||l==="play"?Tn:pe,emissive:"#000"}),l==="can")f(.34,.34,.06,0,o.shade),f(.44,.44,.05,.04,this._mats.white);else if(l==="play")f(.13,.13,1,0,o.shade),f(.2,.2,.06,-.5,this._mats.cap);else if(l==="cone")f(.42,.42,Math.max(1,a[2]),-a[2]/2+.3,o.shade),f(.5,.5,.12,-a[2]+.08,this._mats.cap);else{let d=l==="floor",u=d?a[2]:1.25;if(f(.045,.045,u,-u/2,h,8),f(d?.55:.3,d?.6:.36,.1,-u+.05,h),!d){let m=new Et(new ze(.27,16,12),h);m.position.y=-.78,c.add(m)}f(.4,.62,.78,.12,o.shade,28)}c.traverse(d=>{d.isMesh&&(d.receiveShadow=!1)}),o.ball=new Et(new ze(l==="can"?.2:.17,12,8),new Re({color:"#77797d"})),o.hit=new Et(new ze(1.35,8,6),new Re({visible:!1})),o.hit.userData={light:t},o.halo=new ti(new Rn({map:this._glow,blending:un,transparent:!0,depthWrite:!1,opacity:0})),o.pool=new Et(new De(1,1),new Re({map:this._glow,blending:un,transparent:!0,depthWrite:!1,opacity:0})),o.pool.rotation.x=-Math.PI/2,r.add(c,o.ball,o.hit,o.halo,o.pool),this._pick.push(o.hit),this._bulbs[t]=o,this._place(o)}_place(t){let e=this.X(t.p[0]),n=this.Z(t.p[1]),s=t.p[2];for(let r of[t.fix,t.ball,t.hit,t.halo])r.position.set(e,s,n);t.pool.position.set(e,.13,n)}_exterior(t){let e=new Ae,n=this._mats;if(this._out=e,this._scene.add(e),!t)return;let s=v=>this.X(v),r=v=>this.Z(v);for(let v of t.solids||[]){let[E,w,C,b]=v.r,M=T=>n[v[T]||v.m];e.add(In(C-E,v.z[1]-v.z[0],b-w,s((E+C)/2),(v.z[0]+v.z[1])/2,r((w+b)/2),null,[M("right"),M("left"),M("top"),M("m"),M("front"),M("back")]))}for(let v of t.roofs||[]){let E=v.over??1.2,[w,C,b,M]=v.r,T=s(w)-E,A=s(b)+E,P=r(C)-E,D=r(M)+E,F=n[v.m||"roof"],O=v.eave,W=v.eave+v.rise,V=nt=>[nt[0],Math.hypot(nt[1]-O,0)*1.4+nt[2]*0],st=nt=>[nt[2],(nt[1]-O)*1.4];if(v.type==="gable"){let nt=(T+A)/2;e.add(rs([[T,O,P],[T,O,D],[nt,W,D],[nt,W,P],[A,O,P],[A,O,D]],[[0,1,2],[0,2,3],[5,4,3],[5,3,2]],F,st));let mt=v.rise/(nt-T),It=O+E*mt;for(let[Bt,Jt,Wt]of[[r(M),v.front,0],[r(C),v.back,1]])if(Jt){let Z=[[s(w),O-.2,Bt],[s(b),O-.2,Bt],[s(b),It,Bt],[nt,W-.05,Bt],[s(w),It,Bt]];e.add(rs(Z,Wt?[[1,0,4],[1,4,3],[1,3,2]]:[[0,1,2],[0,2,3],[0,3,4]],n[Jt],_t=>[_t[0],_t[1]]));let tt=Wt?P:D;for(let _t of[-1,1]){let Tt=Math.hypot(nt-T,v.rise),Mt=In(Tt,.75,.35,nt+_t*(nt-T)/2,O+v.rise/2-.3,tt,n.trim);Mt.rotation.z=-_t*Math.atan2(v.rise,nt-T),e.add(Mt)}}}else if(v.type==="hip"){let nt=A-T,mt=D-P,It=Math.min(nt,mt)/2,Bt=(P+D)/2,Jt=(T+A)/2,Wt=nt>=mt?[[T+It,W,Bt],[A-It,W,Bt]]:[[Jt,W,P+It],[Jt,W,D-It]],Z=[[T,O,D],[A,O,D],[A,O,P],[T,O,P],Wt[0],Wt[1]];e.add(...nt>=mt?[rs(Z,[[0,1,5],[0,5,4],[2,3,4],[2,4,5]],F,V),rs(Z,[[1,2,5],[3,0,4]],F,st)]:[rs(Z,[[1,2,4],[1,4,5],[3,0,5],[3,5,4]],F,st),rs(Z,[[0,1,5],[2,3,4]],F,V)]);let tt=(_t,Tt)=>{let Mt=new U(..._t),Zt=new U(...Tt),re=In(.8,.26,Mt.distanceTo(Zt)+.3,0,0,0,n.ridge);re.position.copy(Mt).add(Zt).multiplyScalar(.5),re.lookAt(Zt),e.add(re)};for(let[_t,Tt]of nt>=mt?[[0,4],[3,4],[1,5],[2,5],[4,5]]:[[0,5],[1,5],[2,4],[3,4],[4,5]])tt(Z[_t],Z[Tt])}else v.type==="shed"&&e.add(rs([[T,O,D],[A,O,D],[A,W,P],[T,W,P]],[[0,1,2],[0,2,3]],F,V));if(v.type!=="gable"&&!v.plain)for(let[nt,mt,It,Bt]of[[A-T,.3,(T+A)/2,D],[A-T,.3,(T+A)/2,P],[.3,D-P,T,(P+D)/2],[.3,D-P,A,(P+D)/2]])e.add(In(nt,.7,mt,It,O-.3,Bt,n.trim))}let o=Tf(n);this._dark=o.shade;let a=(v,E,w,C,b,M,T)=>{let A=new Et(new Qt(v,E,w),T);return A.position.set(C,b,M),A};for(let v of t.windows||[]){let E=new Ae,w=v.color?v.color==="door"?o.door:new se({color:n.c[v.color]||v.color,roughness:.5,metalness:.05}):wf(o),C=v.n||1,b=v.w/C;v.bare||E.add(In(v.w+.7,v.h+.7,.3,0,0,0,n.trim));for(let A=0;A<C;A++)E.add(v.color==="garage"?In(b-.35,v.h,.2,(A-(C-1)/2)*b,0,.12,w):a(b-.35,v.h,.2,(A-(C-1)/2)*b,0,.12,w)),v.color||E.add(In(b-.35,.18,.08,(A-(C-1)/2)*b,0,.26,n.trim));if(v.arch){let A=new Et(new gn(v.w/2+.35,24,0,Math.PI),n.trim),P=new Et(new gn(v.w/2-.15,24,0,Math.PI),w);A.position.set(0,v.h/2,.16),P.position.set(0,v.h/2,.24),E.add(A,P)}if(v.shutters)for(let A of[-1,1])E.add(a(1.3,v.h+.3,.25,A*(v.w/2+1.15),0,.05,o.shutter));if(v.color==="door"){let A=new Et(new ze(.13,10,8),o.brass);A.position.set(v.w/2-.5,-.2,.32),E.add(A)}if(v.color==="garage"){let A=Math.round(v.w/2);w.map=Wn(A*128,512,(P,D,F)=>{P.fillStyle="#fff",P.fillRect(0,0,D,F);for(let O=0;O<4;O++)for(let W=0;W<A;W++){let V=W*128+10,st=O*128+14;if(O)P.fillStyle="#8f8f8f",P.fillRect(V,st,108,98),P.fillStyle="#f4f4f4",P.fillRect(V+3,st+4,105,94),P.fillStyle="#c6c6c6",P.fillRect(V+14,st+14,80,70),P.fillStyle="#fbfbfb",P.fillRect(V+17,st+18,77,66);else{P.fillStyle="#1a222b",P.fillRect(V,st+22,108,60),P.fillStyle="#d8d8d8";for(let nt of[27,54,81])P.fillRect(V+nt-2,st+22,4,60);P.fillRect(V,st+50,108,4),P.strokeStyle="#cfcfcf",P.lineWidth=5,P.strokeRect(V,st+22,108,60)}}P.fillStyle="#6a6a6a";for(let O=1;O<4;O++)P.fillRect(0,O*128-2,D,5)},1),w.map.repeat.set(1/(b-.35),1/v.h),w.color.multiplyScalar(1.25),w.needsUpdate=!0}else if(v.lines)for(let A=1;A<v.lines;A++)E.add(In(v.w-.4,.12,.05,0,-v.h/2+v.h*A/v.lines,.25,n.shutter));let M=v.z+v.h/2,T=v.f;T==="front"?E.position.set(s(v.at),M,r(v.p)+.1):T==="back"?(E.position.set(s(v.at),M,r(v.p)-.1),E.rotation.y=Math.PI):T==="right"?(E.position.set(s(v.p)+.1,M,r(v.at)),E.rotation.y=Math.PI/2):(E.position.set(s(v.p)-.1,M,r(v.at)),E.rotation.y=-Math.PI/2),e.add(E),v.color||(this._glass||=[]).push(w),v.room&&this._panes.push({room:v.room,pane:w})}for(let v of t.boxes||[])e.add(In(v[2]-v[0],v[5]-v[4],v[3]-v[1],s((v[0]+v[2])/2),(v[4]+v[5])/2,r((v[1]+v[3])/2),n[v[6]]));let l=this._kit;l.at(0,0,0);let c=this._config.month??(new Date().getMonth()+((this._hass?.config?.latitude??40)<0?6:0))%12,h=qc(c),f=this._yu=df((t.yard_lights||[]).reduce((v,E)=>v+E.at.length,0));e.add(xf(h,226)),pf(e,t,{share:this._lv.trees,X:s,Z:r,ground:(v,E)=>this._ground(v,E),month:c,U:f});for(let[v,E,w,C,b,M]of t.rails||[]){let T=Math.hypot(w-v,C-E),A=Math.max(2,Math.round(T/.36)),P=Math.atan2(-(C-E),w-v),D=Math.atan2(M-b,T);for(let F of[3,.35]){let O=new Qt(Math.hypot(T,M-b),.12,.12);O.rotateZ(D),O.rotateY(P),l.put(O,n.iron,s((v+w)/2),(b+M)/2+F,r((E+C)/2))}for(let F=0;F<=A;F++){let O=F/A;l.put(new Qt(.06,3,.06),n.iron,s(_e(v,w,O)),_e(b,M,O)+1.5,r(_e(E,C,O)))}}Af(t,{K:l,M:n,D:o,X:s,Z:r,ground:(v,E)=>this._ground(v,E)}),Pf(e,t,{K:l,M:n,D:o,X:s,Z:r,U:f,ground:(v,E)=>this._ground(v,E)}),l.flush(e),e.add(Rf(t,{D:o,X:s,Z:r,ground:(v,E)=>this._ground(v,E)}));let d=108,u=460,m=new De(u,u,d,d);m.rotateX(-Math.PI/2);let _=m.attributes.position,g=m.attributes.uv;for(let v=0;v<_.count;v++){let E=_.getX(v),w=_.getZ(v),C=Math.max(Math.abs(E),Math.abs(w))||1,b=Math.hypot(E,w)||1;E*=C/b,w*=C/b,_.setXYZ(v,E,this._ground(E+this._cx,w+this._cy),w),g.setXY(v,E/22,w/22)}m.computeVertexNormals();let p=new Et(m,mf(h,f,r(t.woods??-9999)));p.renderOrder=-2,e.add(p);let x=gf();x.userData.wet=.24,x.color.set("#dedcd8");let S=_f(f),y;for(let v of t.paths||[]){let[E,w,C,b]=v.r,M=new De(C-E,b-w,12,12);M.rotateX(-Math.PI/2);let T=M.attributes.position;for(let A=0;A<T.count;A++){let P=T.getX(A)+(E+C)/2,D=T.getZ(A)+(w+b)/2;T.setXYZ(A,s(P),this._ground(P,D)+(v.up||.12),r(D))}{let A=M.attributes.uv,P=v.m==="mulch"?6:v.m==="flag"?9:12;for(let D=0;D<T.count;D++)A.setXY(D,T.getX(D)/P,T.getZ(D)/P)}M.computeVertexNormals(),e.add(new Et(M,v.m==="drive"?x:v.m==="mulch"?S:v.m==="flag"?y||=If():n[v.m]))}e.traverse(v=>{v.isMesh&&(v.userData.keep||(v.castShadow=v.geometry.type!=="PlaneGeometry"),v.receiveShadow=!v.userData.flat)}),Df(e),this._yardLights(t.yard_lights||[],e),this._skyBuild(e),this._lighting(t.lighting,e)}_skyBuild(t){let e=new Ae,n={top:{value:new rt},low:{value:new rt},cov:{value:.3},lit:{value:new rt("#fff")},shade:{value:new rt("#9ab")}},s=new Et(new ze(500,32,20),new qe({uniforms:n,side:Pe,depthWrite:!1,depthTest:!1,vertexShader:"varying float h;varying vec3 vd;void main(){vd=normalize(position);h=vd.y;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`uniform vec3 top,low,lit,shade;uniform float cov;varying float h;varying vec3 vd;float H(vec2 p){p=fract(p*vec2(.1031,.1030));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x);}float N(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(H(i),H(i+vec2(1,0)),f.x),mix(H(i+vec2(0,1)),H(i+vec2(1,1)),f.x),f.y);}float F(vec2 p){float a=.5,s=0.;for(int i=0;i<5;i++){s+=a*N(p);p=mat2(1.6,1.2,-1.2,1.6)*p;a*=.5;}return s;}void main(){vec3 c=mix(low,top,pow(clamp(h*1.7,0.,1.),.62));if(h>.01){vec2 p=vd.xz/(h+.2)*1.9+vec2(4.3,1.7);float d=F(p),e=F(p+vec2(.22,-.16)),t=1.-cov*.82;float a=smoothstep(t-.2,t+.16,d+.1)*smoothstep(.01,.2,h);c=mix(c,mix(lit,shade,smoothstep(-.12,.2,d-e+.35*(d-t))),a*.9);}gl_FragColor=vec4(c,1.);
#include <colorspace_fragment>
}`}));s.renderOrder=-10,s.frustumCulled=!1,e.add(s);let r=[];for(let d=0;d<520;d++){let u=ie()*6.283,m=.06+ie()*.94,_=Math.sqrt(1-m*m);r.push(Math.cos(u)*_*480,m*480,Math.sin(u)*_*480)}let o=new Kt;o.setAttribute("position",new Dt(r,3));let a=new Ls(o,new Vi({color:"#dfe8ff",size:1.7,sizeAttenuation:!1,transparent:!0,opacity:0,depthWrite:!1,fog:!1}));a.renderOrder=-9,a.frustumCulled=!1,e.add(a);let l=((Date.now()/864e5-10962.76)/29.530588%1+1)%1,c=Wn(128,128,d=>{let u=d.createImageData(128,128),m=l*6.28318;for(let _=0;_<128;_++)for(let g=0;g<128;g++){let p=(g-63.5)/60,x=(_-63.5)/60,S=p*p+x*x,y=(_*128+g)*4;if(S>1)continue;let v=Math.sqrt(1-S),E=Math.max(0,p*Math.sin(m)-v*Math.cos(m)),w=Math.min(1,.1+1.5*E)*(.96+.04*Math.sin(p*5)*Math.cos(x*4));u.data.set([250*w,246*w,232*w,255*Math.min(1,(1-S)*18)],y)}d.putImageData(u,0,0)},1),h=new ti(new Rn({map:c,transparent:!0,depthWrite:!1,fog:!1,toneMapped:!1})),f=new ti(new Rn({map:this._glow,color:"#9fb6e6",transparent:!0,opacity:0,depthWrite:!1,fog:!1,blending:un}));for(let[d,u]of[[f,95],[h,15]])d.position.set(296,136,-352),d.scale.setScalar(u),d.renderOrder=-8,e.add(d);s.onBeforeRender=(d,u,m)=>{e.position.copy(m.position),e.updateMatrixWorld()},this._sky={u:n,dome:s,stars:a,moon:h,glow:f,full:1-Math.abs(l-.5)*2,g:e},t.add(e)}_lighting(t,e){if(this._ext=null,!t)return;let n=h=>this.X(h),s=h=>this.Z(h),r=this._kit,o=this._mats,a=t.color||"#ffa24a",l={k:0,to:0,lamps:[],halos:[],lens:new Re({color:"#4a4540",toneMapped:!1}),seasons:[]},c=(h,f,d,u,m,_=a)=>{let g=new ti(new Rn({map:this._glow,color:_,blending:un,transparent:!0,opacity:0,depthWrite:!1}));g.position.set(h,f,d),g.scale.setScalar(u),e.add(g),l.halos.push([g,m])};r.at(0,0,0);for(let[h,f,d,u,m,_,g=1,p]of t.floods||[]){let x=new kr(a,0,44,1.25,.9,1.15);x.position.set(n(h),d+.35,s(f)),x.target.position.set(n(u),_,s(m)),e.add(x,x.target),l.lamps.push([x,125*g]),!p&&(r.box(.5,.3,.35,n(h),d,s(f),o.iron,.05),r.put(new gn(.2,14),l.lens,n(h),d+.32,s(f),-Math.PI/2),c(n(h),d+.7,s(f)-.2,3.4*Math.sqrt(g),.8))}for(let[h,f,d=1]of t.spots||[]){let u=this._ground(h,f),m=new ii(a,0,17,1.35);m.position.set(n(h),u+1.6,s(f)-.35),e.add(m),l.lamps.push([m,24*d]),r.cyl(.05,.05,.8,n(h),u,s(f),o.iron,6),r.ball(.17,n(h),u+.95,s(f),l.lens,1.2,10),r.cyl(.24,.2,.08,n(h),u+1.14,s(f),o.iron,12),c(n(h),u+1,s(f)+.1,2.6,.75)}if(t.porch){let[h,f,d,u=1]=t.porch,m=new ii(t.porchColor||a,0,30,1.2);m.position.set(n(h),d,s(f)),e.add(m),l.lamps.push([m,13*u]),l.porch=m,l.porchBase=new rt(t.porchColor||a)}r.flush(e);for(let h of t.seasons||[]){let f=new Ae,d=[];f.visible=!1;for(let _ of h.wreaths||[]){let[g,p,x,S]=_;r.at(n(g),x,s(p));for(let y=0;y<26;y++){let v=y/26*6.283,E=new Xi(S*.26,0);r.put(E,y%2?"#2f5a33":"#24482a",Math.cos(v)*S,Math.sin(v)*S,0,v,v)}r.box(S*.5,S*.34,.14,0,-S*1.12,.14,"#b3202a",.05);for(let y=0;y<9;y++){let v=y/9*6.283;d.push([n(g)+Math.cos(v)*S,x+Math.sin(v)*S,s(p)+S*.26,"#ffe2a8"])}}r.flush(f);let u=h.colors||["#ffd9a0"],m=0;for(let _ of h.strings||[])for(let g=0;g+5<_.length;g+=3){let p=_.slice(g,g+3),x=_.slice(g+3,g+6),S=Math.hypot(x[0]-p[0],x[1]-p[1],x[2]-p[2]),y=Math.max(1,Math.round(S/(h.gap||.5)));for(let v=0;v<y;v++){let E=v/y;d.push([n(_e(p[0],x[0],E)),_e(p[2],x[2],E)-Math.sin(E*Math.PI*Math.max(1,Math.round(S/4)))**2*.12,s(_e(p[1],x[1],E)),u[m++%u.length]])}}if(d.length){let _=new en(new ze(.085,6,5),new Re({toneMapped:!1}),d.length),g=new $t;d.forEach((S,y)=>_.setMatrixAt(y,g.makeTranslation(S[0],S[1],S[2]))),_.frustumCulled=!1,f.add(_);let p=new Kt;p.setAttribute("position",new Dt(d.flatMap(S=>S.slice(0,3)),3)),p.setAttribute("color",new Dt(new Float32Array(d.length*3),3));let x=new Ls(p,new Vi({map:this._glow,size:1.15,vertexColors:!0,transparent:!0,depthWrite:!1,blending:un,opacity:.85}));x.frustumCulled=!1,f.add(x),l.seasons.push({s:h,g:f,im:_,gl:x,cols:d.map(S=>new rt(S[3]))})}else l.seasons.push({s:h,g:f});e.add(f)}this._ext=l,this._extSet(0)}_extSet(t,e=0){let n=this._ext;if(!n)return;n.k=t;let s=t*t*(3-2*t);for(let[a,l]of n.lamps)a.intensity=l*s,a.visible=s>.001;for(let[a,l]of n.halos)a.material.opacity=l*s;n.lens.color.set("#4a4540").lerp(new rt("#ffe3b8"),s);let r=new rt,o=new rt("#3a3a3a");for(let a of n.seasons)if(a.g.visible&&a.im){let l=a.gl.geometry.attributes.color;a.cols.forEach((c,h)=>{let f=s*(.72+.28*Math.sin(e*1.6+h*2.1));a.im.setColorAt(h,r.copy(o).lerp(c,s).multiplyScalar(s>.5?.75+.5*f:1)),l.setXYZ(h,c.r*f,c.g*f,c.b*f)}),a.im.instanceColor.needsUpdate=!0,l.needsUpdate=!0}this._dirty=Math.max(this._dirty||0,2)}_yardLights(t,e){this._strands=[];let n=this._kit,s=this._yu,r=0;n.at(0,0,0);let o=Wn(64,128,(a,l,c)=>{let h=a.createImageData(l,c);for(let f=0;f<c;f++)for(let d=0;d<l;d++){let u=1-f/c,m=.06+u*.44,_=Math.abs(d/l-.5)/m,g=_<1?(1-_*_)**2*(1-u)**1.7:0;h.data.set([255,255,255,255*g],(f*l+d)*4)}a.putImageData(h,0,0)},1);for(let{entity:a,at:l}of t){let c={entity:a,ids:[],lens:new Re({color:"#333",toneMapped:!1}),halo:new Rn({map:this._glow,blending:un,transparent:!0,opacity:0,depthWrite:!1}),beam:new Rn({map:o,blending:un,transparent:!0,opacity:0,depthWrite:!1})};for(let[h,f]of l){let d=this._ground(h,f),u=this.X(h),m=this.Z(f);s.yP.value[r].set(u,d+.9,m),c.ids.push(r++),n.cyl(.05,.05,.6,u,d,m,this._mats.iron,6),n.put(new Qt(.95,.62,.3),this._mats.iron,u,d+.85,m,-.7),n.put(new De(.8,.48),c.lens,u,d+.95,m-.17,Math.PI-.7);for(let[g,p,x,S]of[[c.halo,5,5,.5],[c.beam,15,30,0]]){let y=new ti(g);y.center.set(.5,S),y.scale.set(p,x,1),y.position.set(u,d+.9,m-.2),y.raycast=()=>{},e.add(y)}let _=new Et(new ze(3,8,6),new Re({visible:!1}));_.position.set(u,d+1,m),_.userData={strand:a,keep:1},e.add(_),this._pick.push(_)}this._strands.push(c)}n.flush(e)}_yardSync(){let t=this._yu;if(!t||!this._hass)return;let e=Gn((this._sunNow().el+6)/14),n=_e(1,.012,e),s=0;for(let r of this._strands){let o=this._hass.states[r.entity],a=o?.state==="on",l=a?.25+.75*(o.attributes.brightness??255)/255:0,c=a?this._color(o):new rt(0,0,0);a&&(s=1);let h=.2126*c.r+.7152*c.g+.0722*c.b,f=c.clone().multiplyScalar(1+1.2*Math.max(0,.35-h)).lerp(new rt(1,1,1),.05);for(let d of r.ids)t.yC.value[d].copy(f).multiplyScalar(4.4*l);r.lens.color.set("#2c2c2e"),a&&r.lens.color.copy(c).lerp(new rt("#fff"),.55),r.halo.color.copy(c),r.halo.opacity=a?.9*_e(1,.3,e)*l:0,r.beam.color.copy(f),r.beam.opacity=a?.2*l*(1-e):0}t.yOn.value=s*n}_reflect(){if(!this._glass||!this._sky||!this._isOut())return;let t=this._sunNow().el,e=`${Math.round(t/(Math.abs(t)<12?2:6))}|${this._sky.u.cov.value}`;if(e===this._skyKey)return;this._skyKey=e;let n=new yi,s=new Et(new gn(400,24),new Re({color:this._sky.u.low.value.clone().multiplyScalar(.28)})),r=new Et(this._sky.dome.geometry,this._sky.dome.material);s.rotation.x=-Math.PI/2,s.position.y=-4,n.add(r,s);let o=new es(this._r),a=o.fromScene(n,0,1,900);o.dispose(),this._skyEnv?.dispose(),this._skyEnv=a,s.geometry.dispose(),s.material.dispose();for(let l of this._glass)l.envMap=a.texture,l.emissiveMap||(l.envMapIntensity=1),l.needsUpdate=!0}_sunNow(){let t=window.ev9Look.sun(this._hass);return this._peek==="night"?{el:-20,az:250,down:!0}:this._peek==="day"?{el:38,az:200,down:!1}:t}_extSync(){let t=this._ext;if(!t)return;let e=this._house.exterior.lighting.entity,n=new Date,s=String(n.getMonth()+1).padStart(2,"0")+"-"+String(n.getDate()).padStart(2,"0");t.to=(e&&!this._peek&&this._hass?.states[e]?this._hass.states[e].state==="on":this._sunNow().down)?1:0;let r=null;for(let o of t.seasons){let{from:a,to:l}=o.s,c=a<=l?s>=a&&s<=l:s>=a||s<=l;o.g.visible!==c&&(o.g.visible=c,t.k=-1),c&&o.s.porch&&(r=o.s.porch)}t.porch&&t.porch.color.copy(r?new rt(r):t.porchBase),(t.k<0||!this._isOut()||!t.ready)&&(t.ready=1,this._extSet(t.to))}_ground(t,e){let n=this._house.exterior?.terrain;if(!n)return 0;let s=n.rise?n.rise.h*Gn((n.rise.y0-e)/(n.rise.y0-n.rise.y1)):0;return _e(n.high,n.low,Gn((n.y0-e)/(n.y0-n.y1))*Gn((t-n.x0)/(n.x1-n.x0)))+s}_car(){let t=this._house.car;if(!t)return;let e=this._cars=new Ae,n=(u,m)=>this._ground(u,m)+.12;this._scene.add(e);let s=u=>{let m=yf(u,this._glow);return m.g.position.set(this.X(u.at[0]),n(...u.at),this.Z(u.at[1])),m.g.rotation.y=u.turn||0,m.g.traverse(_=>{_.isMesh&&!_.userData.soft&&(_.castShadow=_.receiveShadow=!0)}),(this._glass||=[]).push(...m.shiny),this._dark&&m.g.add(Cf(m.m.L,m.m.W,this._dark)),e.add(m.g),m},r=this._ev=s({model:"ev9",...t}),o=r.m.L,a=r.m.W,l=this._carG=r.g;this._gy=n(...t.at),this._others=(this._house.cars||[]).map(u=>({...s(u),entity:u.entity}));let c=new Et(new Qt(o,6,a),new Re({visible:!1}));c.position.y=3,c.userData={car:1},l.add(c),this._pick.push(c);let h=this._house.charger;if(h){let u=new U(r.m.port[0],r.m.port[1],-a/2).applyAxisAngle(new U(0,1,0),t.turn||0).add(l.position);this._evc=vf({car:r,plug:u.toArray(),wall:[this.X(h.wall[0]),h.wall[2]+this._gy,this.Z(h.wall[1])],door:[this.X(h.door[0]),this.Z(h.door[1])],ground:this._gy,inside:this._gy}),e.add(this._evc.out,this._evc.idle,this._evc.box)}let f=this._house.exterior?.paths?.[0]?.r;f&&(this._pad=new Et(new De(f[2]-f[0],f[3]-f[1]),new se({color:"#6b6a67",roughness:.95})),this._pad.rotation.x=-Math.PI/2,this._pad.position.set(this.X((f[0]+f[2])/2),this._gy-.04,this.Z((f[1]+f[3])/2)),this._pad.receiveShadow=!0,e.add(this._pad));let d=this._tag=document.createElement("div");d.className="cartag",d.hidden=!0,this._q("ha-card").append(d)}_evse(){let t=window.ev9Look.charge(this._hass);return this._tryc?{...t,on:!0,plug:!0,pct:t.pct??72,kw:9.1,left:95,miles:null}:t}_lightsIn(t){let e=this._hass;if(!t)return[];let n=new Set(this._config.hide||[]);return Object.values(e.entities).filter(s=>s.entity_id.startsWith("light.")&&!s.hidden&&!n.has(s.entity_id)&&e.states[s.entity_id]&&!e.states[s.entity_id].attributes.is_hue_group&&(s.area_id||e.devices[s.device_id]?.area_id)===t).map(s=>s.entity_id)}_name(t){return(this._hass.states[t]?.attributes.friendly_name||t).trim()}_color(t){let e=t.attributes.rgb_color||[255,214,160];return new rt(e[0]/255,e[1]/255,e[2]/255).convertSRGBToLinear()}_sync(t){let e=this._hass,n=this._house,s=Object.keys(e.states).length;(!this._watch||this._ents!==e.entities||this._count!==s)&&(this._watch=Object.keys(e.states).filter(l=>/^(light|media_player|lock|device_tracker|weather|climate)\./.test(l)||/motion|occupancy|ev_battery|ev_charg|estimated_charge/.test(l)||e.entities[l]?.platform==="chargepoint"),this._count=s,this._ents=e.entities,t=!0);let r=window.ev9Look.sun(e),o=Math.round(r.el*2)+"/"+Math.round(r.az/2);if(!t&&this._seen&&o===this._skyWas&&this._watch.every(l=>e.states[l]===this._seen[l]))return;this._skyWas=o,this._seen={};let a=o;for(let l of this._watch){let c=this._seen[l]=e.states[l];if(!c)continue;let h=c.attributes;a+=l+c.state+(l.startsWith("light.")?`${h.brightness}${h.rgb_color}${h.effect||""}`:l.startsWith("weather.")?h.wind_speed:"")+";"}if(!(a===this._sig&&!t)){this._sig=a;for(let l of Object.values(this._rooms)){let c=this._lightsIn(l.area);l.ids=c,l.on=0,l.bri=0,l.lx=l.ly=l.lk=0,l.col=new rt(0,0,0);let h=n.floors.find(f=>f.id===l.fid).lights||{};c.forEach((f,d)=>{if(this._lite||!this._groups[l.fid].userData.built){let x=e.states[f];x.state==="on"&&(l.on++,l.bri+=(x.attributes.brightness??255)/255,l.col.add(this._color(x)));return}this._bulbs[f]&&this._bulbs[f].room!==l.id&&this._forget(f),this._bulbs[f]||this._bulb(f,l,h[f],d);let u=e.states[f],m=this._bulbs[f],_=u.state==="on",g=_?(u.attributes.brightness??255)/255:0,p=this._color(u);m.on=_,m.ball.material.color.set(_?"#fff":u.state==="unavailable"?"#4a3030":"#77797d"),_&&m.ball.material.color.copy(p).lerp(new rt("#fff"),.45),m.halo.material.color.copy(p),m.halo.material.opacity=_?.22+.3*g:0,m.halo.scale.setScalar(m.kind==="can"?2+1.6*g:2.6+2.4*g),m.shade.emissive.copy(_?p:new rt(0,0,0)),m.shade.emissiveIntensity=_?.55+.8*g:0,m.pool.material.color.copy(p),m.pool.material.opacity=_&&m.kind==="can"?.08+.16*g:0,m.pool.scale.setScalar(7+4*g),_&&(l.lx=(l.lx||0)+m.p[0]*g,l.ly=(l.ly||0)+m.p[1]*g,l.lk=(l.lk||0)+g),_&&(l.on++,l.bri+=g,l.col.add(p))}),l.on&&l.col.multiplyScalar(1/l.on),l.lamp&&(l.lk>.01&&l.lamp.position.set(_e(this.X(l.lx/l.lk),l.c.x,.25),4.7,_e(this.Z(l.ly/l.lk),l.c.z,.25)),l.lamp.color.copy(l.col),l.lamp.intensity=l.on?14+26*Math.min(1,l.bri/Math.max(2,l.ids.length)):0)}for(let l of this._panes){let c=this._rooms[l.room];l.pane.emissiveIntensity=c?.on?1.5:0,c?.on&&l.pane.emissive.copy(c.col).lerp(new rt("#ffcf8a"),.35)}for(let l of this._screens||[]){let c=e.states[l.entity]?.state,h=c&&!["off","unavailable","standby","unknown"].includes(c);l.m.material.emissiveIntensity=h?1.3:0}this._motion=Object.values(e.states).filter(l=>l.entity_id.startsWith("binary_sensor.")&&l.attributes.device_class==="motion"&&l.state==="on"),this._carSync(),this._light(),this._chrome(),this._sheet(),this._shade(),this._dirty=Math.max(this._dirty||0,1)}}_shade(){let t=this._sun.position,e=this._isOut()?`${this._view}|${this._carHome}|${Math.round(t.x/3)},${Math.round(t.y/3)},${Math.round(t.z/3)}`:`${this._view}|${this._carHome}|${Object.values(this._rooms).map(n=>n.fid===this._view&&n.on?`${Math.round(n.lamp?.position.x)},${Math.round(n.lamp?.position.z)}`:"").join()}`;e!==this._shKey&&(this._shKey=e,this._r.shadowMap.needsUpdate=!0)}_forget(t){let e=this._bulbs[t];for(let n of[e.fix,e.ball,e.hit,e.halo,e.pool])n.removeFromParent();this._pick=this._pick.filter(n=>n!==e.hit),delete this._bulbs[t]}_kia(t,e){let n=Object.values(this._hass.entities).find(s=>s.platform==="kia_uvo"&&s.translation_key===e&&s.entity_id.startsWith(t+"."));return n&&this._hass.states[n.entity_id]}_carSync(){if(!this._carG)return;let t=this._kia("device_tracker","location")?.state,e=this._es=this._evse(),n=this._charging;this._carHome=t===void 0||t==="home"||!!this._tryc,this._carG.visible=this._carHome,this._charging=e.on&&this._carHome,this._warm=e.climate;for(let r of this._others)if(r.entity){let o=this._hass.states[r.entity]?.state;r.g.visible=o===void 0||["home","on","unknown","unavailable"].includes(o)}let s=this._evc;if(s){let r=e.plug&&this._carHome,o=new rt(this._charging?this._house.charger.color||"#2cf5a0":"#8fc7ff");s.out.visible=r,s.idle.visible=!r,s.U.col.value.copy(o),s.U.a.value=this._charging?1:.38,s.U.run.value=this._charging?1:0,s.U.pct.value=Math.min(1,Math.max(.01,(e.pct??50)/100)),s.led.color.set(this._charging?o:r?"#8fc7ff":"#3f5a74"),this._ev.U.cC.value.copy(o),this._ev.U.cA.value=this._charging?1:0,this._tag.innerHTML=window.ev9Look.chargeText({...e,plug:r}),this._tag.style.setProperty("--e","#"+o.getHexString())}n!==this._charging&&(this._dirty=2)}_light(){let t=this._sunNow(),e=t.el,n=t.az*Math.PI/180;this._extSync();let s=Gn((e+6)/16),r=Math.exp(-(((e-1)/(e<1?4.5:7))**2)),o=!this._isOut(),a=(this._house.facing??180)*Math.PI/180,l=n-a;this._sun.position.set(-Math.sin(l)*90,Math.max(14,Math.sin(e*Math.PI/180)*110),Math.cos(l)*90+20),this._sun.color.set("#8fa8d8").lerp(new rt("#fff4e2"),s).lerp(new rt("#ff9a55"),r),this._sun.intensity=o?.7+.55*s:.42+3.1*s;let c=Object.values(this._hass?.states||{}).find(g=>g.entity_id.startsWith("weather."))?.state,h=o?0:{rainy:.8,pouring:1,"lightning-rainy":1,lightning:.9,hail:.9,snowy:.75,"snowy-rainy":.85,fog:.8,cloudy:.55}[c]||0;this._sun.intensity*=1-.62*h*s,o&&(this._sun.position.set(-46,88,40),this._sun.color.set("#dbe4f5").lerp(new rt("#fff3e0"),s),this._sun.intensity=.8+.5*s);let f=this._sun.shadow.camera,d=o?46:78;f.right!==d&&(f.left=f.bottom=-d,f.right=f.top=d,f.near=1,f.far=260,f.updateProjectionMatrix()),this._sun.castShadow=this._view!=="all",this._sun.shadow.intensity=o?.75:(.35+.6*s)*(1-.6*h*s);for(let g of Object.values(this._rooms))g.lamp&&(g.lamp.castShadow=this._lv.lamp>0&&this._view===g.fid);this._scene.environmentIntensity=o?.3+.08*s:.05+.29*s,this._hemi.intensity=o?.45+.1*s:.34+(.2+.75*h)*s,this._hemi.color.set(o?"#a9b6cc":"#6f86ad").lerp(new rt("#eaf3ff"),s);let u=new rt("#1d2f5c").lerp(new rt("#c4dcef"),s).lerp(new rt("#f3a56c"),r*.7),m=new rt("#050b1f").lerp(new rt("#5d9bd8"),s).lerp(new rt("#46608f"),r*.5);u.lerp(new rt("#a9b4bd"),.75*h*s),m.lerp(new rt("#7c8a98"),.8*h*s);let _=this._fk||1;if(this._scene.background=o?new rt("#14171c"):u,this._scene.fog=o?null:new Sr(u.clone().multiplyScalar(_e(.3,1,s)),150*_*(this._mist=1-.25*h),390*_*this._mist),this._sky){this._sky.u.top.value.copy(m),this._sky.u.low.value.copy(u);let g=Gn((-e-3)/9);this._sky.stars.material.opacity=.9*g,this._sky.moon.material.opacity=Gn((4-e)/8),this._sky.glow.material.opacity=.5*g*this._sky.full;let p=Object.values(this._hass?.states||{}).find(v=>v.entity_id.startsWith("weather."))?.state,x={sunny:.28,"clear-night":.2,partlycloudy:.52,windy:.4,cloudy:.82,fog:.9,rainy:.88,pouring:.95,lightning:.9,"lightning-rainy":.95,snowy:.88,"snowy-rainy":.9,hail:.9,"windy-variant":.6}[p]??.32,S=this._sky.u,y=Gn((x-.6)/.3);S.cov.value=x,S.lit.value.set("#26304c").lerp(new rt("#ffffff"),s).lerp(new rt("#ffb98a"),r*.75).multiplyScalar(1-.22*y),S.shade.value.set("#10172b").lerp(new rt("#a9bccd"),s).lerp(new rt("#8d6f86"),r*.6).multiplyScalar(1-.2*y),this._sky.stars.material.opacity*=1-.75*x,this._sky.moon.material.opacity*=1-.7*y,this._reflect()}if(this._weatherSync(o),this._yardSync(),this._ev){let g=this._hass&&this._kia("lock","door_lock")?.state==="unlocked",p=o?.12:_e(.42,.08,s);this._ev.paint.emissiveIntensity=g?1.7:this._charging?.8:p;for(let x of this._others)x.paint.emissiveIntensity=p*.7;for(let x of[this._ev,...this._others])for(let S of x.shiny)S.envMapIntensity=o?2.4:_e(.55,1.15,s)}}_weatherSync(t){let e=Object.values(this._hass?.states||{}).find(s=>s.entity_id.startsWith("weather."))?.state,n=/rain|pouring|hail/.test(e||"");if(n!==this._wetNow){this._wetNow=n;let s=new Set;this._scene.traverse(r=>{for(let o of[r.material].flat())if(o?.userData.wet&&!s.has(o)){s.add(o);let a=o.userData;a.dry||={r:o.roughness,c:o.color.clone()},o.roughness=n?a.wet:a.dry.r,o.color.copy(a.dry.c).multiplyScalar(n?.5:1)}})}this._lite||!window.ev9Look?.weather||(!this._falls&&!t&&e&&(this._falls=window.ev9Look.weather(this._r.domElement.parentNode),this._falls.c.style.zIndex="auto",this._r.domElement.after(this._falls.c)),this._falls?.set(t?"":e))}_chrome(){let t=this._hass,e=[],n=this._kia("sensor","ev_battery_percentage"),s=this._kia("lock","door_lock");n&&this._config.car_path&&e.push(`<button class="chip ${this._charging?"live":s?.state==="unlocked"?"warn":"ev"}" style="--n1:#5b9dff" data-a="car">EV9 ${Math.round(+n.state)||"\u2013"}%${this._charging?", charging":s?.state==="unlocked"?", unlocked":""}</button>`),this._motion.length&&e.push(`<button class="chip" data-a="more" data-v="${Ci(this._motion[0].entity_id)}">Motion: ${Ci(t.areas[t.entities[this._motion[0].entity_id]?.area_id||t.devices[t.entities[this._motion[0].entity_id]?.device_id]?.area_id]?.name||"somewhere")}</button>`),this._html(".chips",e.join(""));let r=this._viewLights(),o=r.filter(h=>t.states[h]?.state==="on").length,a=(this._strands||[]).map(h=>h.entity).filter(h=>t.states[h]&&t.states[h].state!=="unavailable"),l=a.some(h=>t.states[h].state==="on");this._view==="back"&&a.length?this._html(".left",`<button class="quiet" data-a="yard">${l?"Turn off the floodlights":"Turn on the floodlights"}</button>`):this._html(".left",this._edit?'<button class="quiet">Drag each light to its spot</button>':o?`<button class="quiet" data-a="alloff">${o} light${o>1?"s":""} on. Turn off</button>`:'<button class="quiet" disabled>All lights off</button>');let c=t.user?.is_admin&&!(this._isOut()||this._view==="all");if(this._isOut()&&this._ext){let h=this._view==="drive"&&this._evc&&(this._tryc||!this._es?.plug)?`<button class="quiet" data-a="tryc">${this._tryc?"End preview":"Preview charging"}</button>`:"";this._html(".right",`${h}<button class="quiet" data-a="peek">${this._peek?"Back to live":this._sunNow().down?"See by day":"See at night"}</button><button class="quiet wide" data-a="detail">Detail: ${ve.get("detail")||"auto"}</button>`);return}this._html(".right",c?`<button class="quiet" data-a="edit">${this._edit?"Done":"Move lights"}</button>`:"")}_html(t,e){let n=this._q(t);n&&n._h!==e&&(n._h=e,n.innerHTML=e)}_viewLights(){let t=this._isOut()||this._view==="all";return Object.values(this._rooms).filter(e=>t||e.fid===this._view).flatMap(e=>e.ids||[])}_sheet(){let t=this._q(".sheet"),e=this._rooms[this._sel];if(!e){t.hidden=!0;return}if(t.hidden=!1,this._dimming)return;let n=this._hass,s=e.ids||[],r=e.on,o=r?Math.round(e.bri/r*100):0,a=s.some(c=>(n.states[c].attributes.supported_color_modes||[]).some(h=>["xy","hs","rgb","rgbw","rgbww"].includes(h))),l=[["warm","#ffb869"],["soft","#ffe3bd"],["bright","#f1f6ff"],...a?[["red","#ff3b30"],["blue","#2f7bff"],["purple","#a24bff"],["green","#35c26b"]]:[]];this._html(".sheet",`<header><h2>${Ci(e.name)}<small>${s.length?r?`${r} of ${s.length} light${s.length>1?"s":""} on`:"Lights off":"No lights connected here yet"}</small></h2>${s.length?`<button class="go" data-a="room">${r?"Turn off":"Turn on"}</button>`:""}<button class="x" data-a="close" aria-label="Close">\xD7</button></header>
      <div class="err" role="alert">${Ci(this._err||"")}</div>
      ${s.length?`<label><span style="font-size:14px;color:#a9afb5">Brightness</span><input id="dim" type="range" min="1" max="100" value="${o||60}"></label><div class="sw">${l.map(([c,h])=>`<button data-a="tone" data-v="${c}" aria-label="${c}" style="background:${h}"></button>`).join("")}</div>
      <div class="lamps">${s.map(c=>{let h=n.states[c],f=h.attributes.rgb_color;return`<button data-a="lamp" data-v="${Ci(c)}" aria-pressed="${h.state==="on"}"><i style="${h.state==="on"?`background:rgb(${f||"255,214,160"})`:""}"></i>${Ci(this._name(c))}</button>`}).join("")}</div>`:""}`)}async _call(t,e,n={}){this._err="";try{await this._hass.callService("light",t,{entity_id:e,...n})}catch(s){this._err=`That didn't work: ${s?.message||"unknown error"}`,this._sheet()}}_dim(t){this._dimming=!0,clearTimeout(this._dt);let e=this._rooms[this._sel];this._dt=setTimeout(()=>{let n=e.ids.filter(s=>this._hass.states[s].state==="on");this._call("turn_on",n.length?n:e.ids,{brightness_pct:t}),setTimeout(()=>{this._dimming=!1,this._sheet()},900)},250)}_act(t,e){if(!this._scene&&(this._wake(),!this._scene))return;let n=this._rooms[this._sel];if(t==="view")this._view=e,this._peek=null,this._tryc&&(this._tryc=!1,this._carSync()),this._sel=null,this._edit=!1,this._applyView();else if(t==="close")this._sel=null,this._sheet();else if(t==="room")this._call(n.on?"turn_off":"turn_on",n.ids);else if(t==="lamp")this._call("toggle",[e]);else if(t==="tone"){let s={warm:2200,soft:2900,bright:4800}[e],r={red:[255,40,30],blue:[30,90,255],purple:[160,50,255],green:[40,220,100]}[e],o=(l,c)=>(this._hass.states[l].attributes.supported_color_modes||[]).some(h=>c?h==="color_temp":["xy","hs","rgb","rgbw","rgbww"].includes(h)),a=n.ids.filter(l=>o(l,!!s));a.length&&this._call("turn_on",a,s?{color_temp_kelvin:s}:{rgb_color:r})}else if(t==="peek")this._peek=this._peek?null:this._sunNow().down?"day":"night",this._light(),this._chrome(),this._r.shadowMap.needsUpdate=!0,this._dirty=2;else if(t==="alloff")this._call("turn_off",this._viewLights().filter(s=>this._hass.states[s].state==="on"));else if(t==="car")history.pushState(null,"",this._config.car_path),window.dispatchEvent(new CustomEvent("location-changed",{detail:{replace:!1}}));else if(t==="more")this.dispatchEvent(new CustomEvent("hass-more-info",{bubbles:!0,composed:!0,detail:{entityId:e}}));else if(t==="yard"){let s=this._strands.map(o=>o.entity).filter(o=>this._hass.states[o]&&this._hass.states[o].state!=="unavailable"),r=s.filter(o=>this._hass.states[o].state==="on");this._call(r.length?"turn_off":"turn_on",r.length?r:s)}else if(t==="tryc")this._tryc=!this._tryc,this._sync(!0);else if(t==="detail"){let s=[null,"high","medium","light"],r=s[(s.indexOf(ve.get("detail"))+1)%4];ve.set("detail",r),r||(ve.set("auto",null),ve.set("cut",null)),this._lost=0,this._eased=!1,this._sleep(),this._wake()}else t==="edit"&&(this._edit=!this._edit,this._sel=null,this._sheet(),this._chrome(),this._dirty=2)}_applyView(t){let e=this._view,n=this._isOut(),s=[...this._house.floors].sort((r,o)=>r.level-o.level);if(this._out.visible=n,this._ctl&&(this._ctl.maxPolarAngle=n?1.6:1.45),this._need(e),this._cars){let r=this._groups[this._house.car.floor];(n?this._scene:r).add(this._cars),this._cars.position.y=n?0:-this._gy,this._pad&&(this._pad.visible=!n)}s.forEach((r,o)=>{let a=this._groups[r.id];a.visible=e==="all"||e===r.id,a.userData.to=e==="all"?(o-(s.length-1)/2)*px.gap:0,a.position.y=t||e!=="all"?a.userData.to:0}),this._r.shadowMap.needsUpdate=!0;for(let r of Object.values(this._groups))r.traverse(o=>{o.userData.well&&(o.visible=e!=="all")});this._go(e,t),this._tabs(),this._labelSet(),this._hass&&(this._light(),this._chrome(),this._sheet()),this._dirty=2}_go(t,e){if(!this._cam)return;let n=this._cam.aspect||1,s=this._house.views?.[t]||{},r=n<.9&&s.tall?{...s,...s.tall}:s,o=this._lite?1.12:1.45,a=n<o?Math.min(r.fit||3,o/n):1;this._scene.fog&&(this._scene.fog.near=150*a*(this._mist||1),this._scene.fog.far=390*a*(this._mist||1)),this._fk=a;let l=new U(...r.look||[0,0,0]),c=new U(...r.from||[10,62,52]);c.sub(l).multiplyScalar(a).add(l),e?(this._cam.position.copy(c),this._ctl.target.copy(l),this._ctl.update(),this._fly=null):this._fly={t:0,p0:this._cam.position.clone(),p1:c,a0:this._ctl.target.clone(),a1:l}}_ray(t){let e=this._r.domElement.getBoundingClientRect(),n=new Gr;return n.setFromCamera(new $((t.clientX-e.left)/e.width*2-1,-((t.clientY-e.top)/e.height)*2+1),this._cam),n}_hit(t){let e=s=>{for(let r=s;r;r=r.parent)if(!r.visible)return!1;return!0},n=this._ray(t).intersectObjects(this._pick.filter(e),!1);return n.find(s=>s.object.userData.light)&&n[0].distance>n.find(s=>s.object.userData.light).distance-12?n.find(s=>s.object.userData.light):n[0]}_tap(t){if(this._lite){this.dispatchEvent(new CustomEvent("scene-tap",{bubbles:!0,composed:!0}));return}if(this._edit)return;if(this._view==="back"){let n=this._hit(t)?.object.userData.strand;n&&this._call("toggle",[n]);return}if(this._isOut()&&this._hit(t)?.object.userData.car){this._view==="drive"?this._act("car"):this._act("view",this._house.views?.drive?"drive":this._house.enter||this._house.floors[0].id);return}if(this._view==="drive")return;if(this._view==="outside"){this._act("view",this._house.enter||this._house.floors[0].id);return}let e=this._hit(t)?.object.userData;if(!e){this._sel=null,this._sheet();return}e.light?this._call("toggle",[e.light]):e.car?this._act("car"):e.more?this._act("more",e.more):e.room&&(this._sel=e.room,this._sheet())}_grab(t){let e=this._hit(t)?.object.userData;e?.light&&(this._drag=this._bulbs[e.light],this._ctl.enabled=!1,this._r.domElement.setPointerCapture(t.pointerId))}_move(t){let e=new U,n=this._groups[this._view];this._ray(t).ray.intersectPlane(new Ke(new U(0,1,0),-(n.position.y+this._drag.p[2])),e)&&(this._drag.p[0]=Math.round((e.x+this._cx)*10)/10,this._drag.p[1]=Math.round((e.z+this._cy)*10)/10,this._place(this._drag),this._dirty=2)}async _drop(){let t=this._drag;this._drag=null,this._ctl.enabled=!0;let e=location.pathname.split("/")[1],n=e==="lovelace"?null:e;try{let s=await this._hass.callWS({type:"lovelace/config",url_path:n}),r=l=>{if(l?.type===this._config.type&&l.house)return l;for(let c of Object.values(l||{}))if(c&&typeof c=="object"){let h=r(c);if(h)return h}},o=r(s),a=o.house.floors.find(l=>l.id===this._rooms[t.room].fid);(a.lights||={})[t.id]=t.p,this._house.floors.find(l=>l.id===a.id).lights=a.lights,this._key=JSON.stringify(o.house),await this._hass.callWS({type:"lovelace/config/save",url_path:n,config:s})}catch(s){this._html(".left",`<button class="quiet">Could not save: ${Ci(s?.message||s)}</button>`)}}_drawTag(){let t=this._tag;if(!t)return;let e=this._isOut()&&this._view!=="back"&&this._evc?.out.visible;if(t.hidden===e&&(t.hidden=!e),!e)return;let n=this._carG.position.clone();n.y+=8.2,n.project(this._cam);let s=this._r.domElement,r=(t._w=t.offsetWidth||t._w||0)/2+10;t.style.transform=`translate(${Math.min(s.clientWidth-r,Math.max(r,(n.x+1)/2*s.clientWidth))}px,${(1-n.y)/2*s.clientHeight}px) translate(-50%,-100%)`,t.style.opacity=n.z>1||Math.abs(n.x)>1.25?0:1}_labelSet(){let t=this._q(".labels");if(t.innerHTML="",this._labels={},!this._isOut()){for(let e of Object.values(this._rooms))if((this._view==="all"?e.area:e.fid===this._view)&&!e.nolabel){let n=document.createElement("span");n.textContent=e.name,t.append(n),this._labels[e.id]=n}}}_drawLabels(){let t=this._r.domElement.clientWidth,e=this._r.domElement.clientHeight,n=new U,s=[],r=Object.entries(this._labels).sort(([o],[a])=>(this._rooms[a].ids?.length||0)-(this._rooms[o].ids?.length||0));for(let[o,a]of r){let l=this._rooms[o];n.copy(l.c),n.y+=this._groups[l.fid].position.y,n.project(this._cam);let c=(n.x+1)/2*t,h=(1-n.y)/2*e,f=a._w||=a.offsetWidth,d=s.some(u=>Math.abs(u[0]-c)<(u[2]+f)/2+4&&Math.abs(u[1]-h)<34);a.style.opacity=d||n.z>1?0:1,d||s.push([c,h,f]),a.style.transform=`translate(${c}px,${h}px) translate(-50%,-50%)`,a.classList.toggle("on",!!l.on)}}_loop(){if(this._raf||!this.isConnected||this._still)return;let t=matchMedia("(prefers-reduced-motion:reduce)").matches,e=performance.now(),n=s=>{this._dirty>0||this._fly||s-(this._busyAt||0)<300?this._raf=requestAnimationFrame(n):(this._raf=-1,this._nap=setTimeout(()=>{this._raf=requestAnimationFrame(n)},this._charging?50:120));let r=Math.min(.05,(s-e)/1e3);if(e=s,!this._scene||!this._ready||document.hidden||this._off)return;let o=this._lv.rest>0&&s-(this._touched||0)>this._lv.rest;if(this._fly){let l=this._fly;l.t=t?1:Math.min(1,l.t+r/(l.slow||1.1));let c=Gn(l.t);this._cam.position.lerpVectors(l.p0,l.p1,c),this._ctl.target.lerpVectors(l.a0,l.a1,c),l.t>=1&&(this._fly=null),this._dirty=2}for(let l of Object.values(this._groups))Math.abs(l.position.y-l.userData.to)>.02&&(l.position.y=t?l.userData.to:_e(l.position.y,l.userData.to,1-Math.exp(-r*6)),this._r.shadowMap.needsUpdate=!0,this._dirty=2);this._charging&&this._evc&&!t&&this._view!=="back"&&(this._isOut()||this._groups[this._house.car.floor].visible)&&s-(this._ch||0)>(o?800:this._lv.run)&&(this._ch=s,this._evc.U.t.value=this._ev.U.cT.value=s/1e3%3600,this._dirty=Math.max(this._dirty,1));let a=this._ext;if(a&&this._isOut()&&a.k!==a.to&&this._extSet(t?a.to:a.to>a.k?Math.min(1,a.k+r/2.2):Math.max(0,a.k-r/2.2),s/1e3),this._born&&!this._dirty&&s-this._born>3e3&&(this._born=0,this._view==="outside"&&!this._peek&&!this._tryc&&!this._fly&&!this._moved))try{this._r.render(this._scene,this._cam),ve.set("pic",JSON.stringify({up:!window.ev9Look.sun(this._hass).down,w:innerWidth,src:this._photo(1600,.8)}))}catch{}if(this._ctl.update(),this._isOut()&&this._cam.position.y<3&&(this._cam.position.y=3),this._dirty>0&&(this._dirty--,(this._fly||!this._charging)&&(this._busyAt=s),this._r.render(this._scene,this._cam),this._isOut()||this._drawLabels(),this._drawTag(),this._poster&&(this._poster.remove(),this._poster=null),this._told||(this._told=!0,this.dispatchEvent(new CustomEvent("scene-drawn"))),r>0)){if(this._drawn++,this._drawn>40&&this._last&&s-this._last<400&&(this._avg=_e(this._avg||16,s-this._last,.05),this._avg>110&&!this._eased)){this._eased=!0;let l=Math.max(1,this._r.getPixelRatio()*.72);this._r.setPixelRatio(l),this._r.setSize(this._w,this._h,!1),this._dirty=1}this._last=s}};this._raf=requestAnimationFrame(n),this._tick=n}_kick(){this._busyAt=performance.now(),this._raf===-1&&(clearTimeout(this._nap),this._raf=requestAnimationFrame(this._tick))}};customElements.get("home-3d-view")||customElements.define("home-3d-view",Yc);
