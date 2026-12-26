import{A as e,C as t,D as n,E as r,F as i,I as a,L as o,M as s,N as c,P as l,R as u,S as d,T as f,_ as p,a as m,b as h,c as g,d as _,f as v,g as y,h as b,i as x,j as S,k as C,l as w,m as T,n as E,o as ee,p as te,r as D,s as ne,t as re,u as ie,v as ae,w as oe,x as se,y as ce,z as le}from"./three.core-Bzsa3_gL.js";var ue=Object.defineProperty,de=(e,t)=>{let n={};for(var r in e)ue(n,r,{get:e[r],enumerable:!0});return t||ue(n,Symbol.toStringTag,{value:`Module`}),n};const fe=1.25,pe=65535,me=2**-24,he=Symbol(`SKIP_GENERATION`),ge={strategy:0,maxDepth:40,targetLeafSize:10,useSharedArrayBuffer:!1,setBoundingBox:!0,onProgress:null,indirect:!1,verbose:!0,range:null,[he]:!1};function O(e,t,n){return n.min.x=t[e],n.min.y=t[e+1],n.min.z=t[e+2],n.max.x=t[e+3],n.max.y=t[e+4],n.max.z=t[e+5],n}function _e(e){let t=-1,n=-1/0;for(let r=0;r<3;r++){let i=e[r+3]-e[r];i>n&&(n=i,t=r)}return t}function ve(e,t,n){for(let r=0;r<3;r++){let i=t[e+2*r],a=t[e+2*r+1],o=i-a,s=i+a;o<n[r]&&(n[r]=o),s>n[r+3]&&(n[r+3]=s)}}function ye(e){let t=e[3]-e[0],n=e[4]-e[1],r=e[5]-e[2];return 2*(t*n+n*r+r*t)}function k(e,t){return t[e+15]===pe}function A(e,t){return t[e+6]}function j(e,t){return t[e+14]}function M(e){return e+8}function N(e,t){return e+t[e+6]*8}function be(e,t){return t[e+7]}function P(e){return e}function xe(e,t,n,r,i){let a=1/0,o=1/0,s=1/0,c=-1/0,l=-1/0,u=-1/0,d=1/0,f=1/0,p=1/0,m=-1/0,h=-1/0,g=-1/0,_=e.offset||0;for(let r=(t-_)*6,i=(t+n-_)*6;r<i;r+=6){let t=e[r+0],n=e[r+1],i=t-n,_=t+n;i<a&&(a=i),_>c&&(c=_),t<d&&(d=t),t>m&&(m=t);let v=e[r+2],y=e[r+3],b=v-y,x=v+y;b<o&&(o=b),x>l&&(l=x),v<f&&(f=v),v>h&&(h=v);let S=e[r+4],C=e[r+5],w=S-C,T=S+C;w<s&&(s=w),T>u&&(u=T),S<p&&(p=S),S>g&&(g=S)}r[0]=a,r[1]=o,r[2]=s,r[3]=c,r[4]=l,r[5]=u,i[0]=d,i[1]=f,i[2]=p,i[3]=m,i[4]=h,i[5]=g}const Se=/* @__PURE__ */ new Int32Array(8),F=/* @__PURE__ */ new Float32Array(48),Ce=/* @__PURE__ */ new Float32Array(48),I=/* @__PURE__ */ new Float32Array(6),we=/* @__PURE__ */ new Float32Array(6),Te=/* @__PURE__ */ new Int32Array(8),Ee=/* @__PURE__ */ new Float32Array(48);function De(e,t,n,r){for(let i=0;i<3;i++){let a=t[e+2*i],o=t[e+2*i+1],s=a-o,c=a+o;s<n[r+i]&&(n[r+i]=s),c>n[r+i+3]&&(n[r+i+3]=c)}}function Oe(e,t){let n=e[t+3]-e[t],r=e[t+4]-e[t+1],i=e[t+5]-e[t+2];return 2*(n*r+r*i+i*n)}function ke(e,t,n,r,i,a){let o=-1,s=0;if(a===0)o=_e(t),o!==-1&&(s=(t[o]+t[o+3])/2);else if(a===1)o=_e(e),o!==-1&&(s=Ae(n,r,i,o));else if(a===2){let a=ye(e),c=fe*i,l=n.offset||0,u=(r-l)*6,d=(r+i-l)*6;for(let e=0;e<3;e++){let r=t[e],l=(t[e+3]-r)/8;if(i<8){for(let t=0;t<i;t++){let r=u+t*6,i=n[r+2*e],a=t;for(;a>0&&n[Te[a-1]+2*e]>i;)Te[a]=Te[a-1],a--;Te[a]=r}for(let e=0;e<3;e++)I[e]=1/0,I[e+3]=-1/0,we[e]=1/0,we[e+3]=-1/0;for(let e=i-1;e>=0;e--)ve(Te[e],n,we),Ee.set(we,e*6);for(let t=0;t<i-1;t++){ve(Te[t],n,I);let r=n[Te[t+1]+2*e];if(n[Te[t]+2*e]===r)continue;let l=t+1,u=i-l,d=ye(I)/a,f=Oe(Ee,l*6)/a,p=1+fe*(d*l+f*u);p<c&&(o=e,c=p,s=r)}}else{for(let e=0;e<8;e++){Se[e]=0;for(let t=0;t<3;t++)F[e*6+t]=1/0,F[e*6+t+3]=-1/0}for(let t=u;t<d;t+=6){let i=~~((n[t+2*e]-r)/l);i>=8&&(i=7),Se[i]++,De(t,n,F,i*6)}for(let e=0;e<6;e++)Ce[42+e]=F[42+e];for(let e=6;e>=0;e--){let t=e*6,n=t+6;for(let e=0;e<3;e++)Ce[t+e]=Math.min(F[t+e],Ce[n+e]),Ce[t+e+3]=Math.max(F[t+e+3],Ce[n+e+3])}let t=0;for(let n=0;n<7;n++){let u=n*6,d=Se[n];if(d!==0)for(let e=0;e<3;e++)t===0?(I[e]=F[u+e],I[e+3]=F[u+e+3]):(I[e]=Math.min(I[e],F[u+e]),I[e+3]=Math.max(I[e+3],F[u+e+3]));t+=d;let f=0,p=0;t!==0&&(f=ye(I)/a);let m=i-t;m!==0&&(p=Oe(Ce,u+6)/a);let h=1+fe*(f*t+p*m);h<c&&(o=e,c=h,s=r+l+n*l)}}}}else console.warn(`BVH: Invalid build strategy value ${a} used.`);return{axis:o,pos:s}}function Ae(e,t,n,r){let i=0,a=e.offset;for(let o=t,s=t+n;o<s;o++)i+=e[(o-a)*6+r*2];return i/n}function je(e,t,n,r,i,a){let o=r,s=r+i-1,c=a.pos,l=a.axis*2,u=n.offset||0;for(;;){for(;o<=s&&n[(o-u)*6+l]<c;)o++;for(;o<=s&&n[(s-u)*6+l]>=c;)s--;if(o<s){for(let n=0;n<t;n++){let r=e[o*t+n];e[o*t+n]=e[s*t+n],e[s*t+n]=r}for(let e=0;e<6;e++){let t=o-u,r=s-u,i=n[t*6+e];n[t*6+e]=n[r*6+e],n[r*6+e]=i}o++,s--}else return o}}const Me=2**32,Ne=/* @__PURE__ */ new Float32Array(6),Pe=/* @__PURE__ */ new Float32Array(6);function Fe(e,t,n,r,i,a){let{maxDepth:o,verbose:s,targetLeafSize:c,_strictLeafSize:l=1/0,strategy:u,onProgress:d,useSharedArrayBuffer:f=!1}=i,p=e.primitiveBuffer,m=e.primitiveBufferStride,h=new(f?SharedArrayBuffer:ArrayBuffer)(32*Math.max(1,2*Math.ceil(r)-1)),g=new Float32Array(h),_=new Uint32Array(h),v=new Uint16Array(h),y=0,b=!1;return xe(t,n,r,Ne,Pe),C(n,r,0),h.slice(0,y*32);function x(e){d&&d((e-a.offset)/a.count)}function S(e,t,n){let r=e*2;_[e+6]=t,v[r+14]=n,v[r+15]=pe,x(t+n)}function C(e,n,r){let i=y++,a=i*8;g.set(Ne,a),!b&&r>=o&&(b=!0,s&&console.warn(`BVH: Max depth of ${o} reached when generating BVH. Consider increasing maxDepth.`));let d=n>l;if(n<=c&&!d||r>=o){S(a,e,n);return}let f=ke(Ne,Pe,t,e,n,u),h=f.axis===-1?-1:je(p,m,t,e,n,f);if(f.axis===-1||h===e||h===e+n){if(!d){S(a,e,n);return}f.axis=Math.max(0,_e(Ne)),h=e+Math.max(1,Math.floor(n/2))}_[a+7]=f.axis;let v=h-e;xe(t,e,v,Ne,Pe),C(e,v,r+1);let x=y-i;if(x>Me)throw Error(`MeshBVH: Cannot store relative child node offset greater than 32 bits.`);_[a+6]=x;let w=n-v;xe(t,h,w,Ne,Pe),C(h,w,r+1)}}function Ie(e,t){let n=e.getRootRanges(t.range),r=n[0],i=n[n.length-1],a={offset:r.offset,count:i.offset+i.count-r.offset},o=new Float32Array(6*a.count);o.offset=a.offset,e.computePrimitiveBounds(a.offset,a.count,o),e._roots=n.map(n=>Fe(e,o,n.offset,n.count,t,a))}var Le=class{constructor(e){this._getNewPrimitive=e,this._primitives=[]}getPrimitive(){let e=this._primitives;return e.length===0?this._getNewPrimitive():e.pop()}releasePrimitive(e){this._primitives.push(e)}};const L=/* @__PURE__ */ new class{constructor(){this.float32Array=null,this.uint16Array=null,this.uint32Array=null;let e=[],t=null;this.setBuffer=n=>{t&&e.push(t),t=n,this.float32Array=new Float32Array(n),this.uint16Array=new Uint16Array(n),this.uint32Array=new Uint32Array(n)},this.clearBuffer=()=>{t=null,this.float32Array=null,this.uint16Array=null,this.uint32Array=null,e.length!==0&&this.setBuffer(e.pop())}}};let Re,ze;const Be=[],Ve=/* @__PURE__ */ new Le(()=>new E);function He(e,t,n,r,i,a){Re=Ve.getPrimitive(),ze=Ve.getPrimitive(),Be.push(Re,ze),L.setBuffer(e._roots[t]);let o=Ue(0,e.geometry,n,r,i,a);L.clearBuffer(),Ve.releasePrimitive(Re),Ve.releasePrimitive(ze),Be.pop(),Be.pop();let s=Be.length;return s>0&&(ze=Be[s-1],Re=Be[s-2]),o}function Ue(e,t,n,r,i=null,a=0,o=0){let{float32Array:s,uint16Array:c,uint32Array:l}=L,u=e*2;if(k(u,c)){let t=A(e,l),n=j(u,c);return O(P(e),s,Re),r(t,n,!1,o,a+e/8,Re)}{let u=M(e),d=N(e,l),f=u,p=d,m,h,g,_;if(i&&(g=Re,_=ze,O(P(f),s,g),O(P(p),s,_),m=i(g),h=i(_),h<m)){f=d,p=u;let e=m;m=h,h=e,g=_}g||(g=Re,O(P(f),s,g));let v=k(f*2,c),y=n(g,v,m,o+1,a+f/8),b;if(y===2){let e=w(f);b=r(e,T(f)-e,!0,o+1,a+f/8,g)}else b=y&&Ue(f,t,n,r,i,a,o+1);if(b)return!0;_=ze,O(P(p),s,_);let x=k(p*2,c),S=n(_,x,h,o+1,a+p/8),C;if(S===2){let e=w(p);C=r(e,T(p)-e,!0,o+1,a+p/8,_)}else C=S&&Ue(p,t,n,r,i,a,o+1);return!!C;function w(e){let{uint16Array:t,uint32Array:n}=L,r=e*2;for(;!k(r,t);)e=M(e),r=e*2;return A(e,n)}function T(e){let{uint16Array:t,uint32Array:n}=L,r=e*2;for(;!k(r,t);)e=N(e,n),r=e*2;return A(e,n)+j(r,t)}}}const We=/* @__PURE__ */ new L.constructor,Ge=/* @__PURE__ */ new L.constructor,R=/* @__PURE__ */ new Le(()=>new E),Ke=/* @__PURE__ */ new E,qe=/* @__PURE__ */ new E,Je=/* @__PURE__ */ new E,Ye=/* @__PURE__ */ new E;let Xe=!1;function Ze(e,t,n,r){if(Xe)throw Error(`MeshBVH: Recursive calls to bvhcast not supported.`);Xe=!0;let i=e._roots,a=t._roots,o,s=0,c=0,l=new y().copy(n).invert();for(let e=0,t=i.length;e<t;e++){We.setBuffer(i[e]),c=0;let t=R.getPrimitive();O(P(0),We.float32Array,t),t.applyMatrix4(l);for(let e=0,i=a.length;e<i&&(Ge.setBuffer(a[e]),o=z(0,0,n,l,r,s,c,0,0,t),Ge.clearBuffer(),c+=a[e].byteLength/32,!o);e++);if(R.releasePrimitive(t),We.clearBuffer(),s+=i[e].byteLength/32,o)break}return Xe=!1,o}function z(e,t,n,r,i,a=0,o=0,s=0,c=0,l=null,u=!1){let d,f;u?(d=Ge,f=We):(d=We,f=Ge);let p=d.float32Array,m=d.uint32Array,h=d.uint16Array,g=f.float32Array,_=f.uint32Array,v=f.uint16Array,y=e*2,b=t*2,x=k(y,h),S=k(b,v),C=!1;if(S&&x)C=u?i(A(t,_),j(t*2,v),A(e,m),j(e*2,h),c,o+t/8,s,a+e/8):i(A(e,m),j(e*2,h),A(t,_),j(t*2,v),s,a+e/8,c,o+t/8);else if(S){let l=R.getPrimitive();O(P(t),g,l),l.applyMatrix4(n);let d=M(e),f=N(e,m);O(P(d),p,Ke),O(P(f),p,qe);let h=l.intersectsBox(Ke),_=l.intersectsBox(qe);C=h&&z(t,d,r,n,i,o,a,c,s+1,l,!u)||_&&z(t,f,r,n,i,o,a,c,s+1,l,!u),R.releasePrimitive(l)}else{let d=M(t),f=N(t,_);O(P(d),g,Je),O(P(f),g,Ye);let h=l.intersectsBox(Je),v=l.intersectsBox(Ye);if(h&&v)C=z(e,d,n,r,i,a,o,s,c+1,l,u)||z(e,f,n,r,i,a,o,s,c+1,l,u);else if(h){if(x)C=z(e,d,n,r,i,a,o,s,c+1,l,u);else{let t=R.getPrimitive();t.copy(Je).applyMatrix4(n);let l=M(e),f=N(e,m);O(P(l),p,Ke),O(P(f),p,qe);let h=t.intersectsBox(Ke),g=t.intersectsBox(qe);C=h&&z(d,l,r,n,i,o,a,c,s+1,t,!u)||g&&z(d,f,r,n,i,o,a,c,s+1,t,!u),R.releasePrimitive(t)}}else if(v){if(x)C=z(e,f,n,r,i,a,o,s,c+1,l,u);else{let t=R.getPrimitive();t.copy(Ye).applyMatrix4(n);let l=M(e),d=N(e,m);O(P(l),p,Ke),O(P(d),p,qe);let h=t.intersectsBox(Ke),g=t.intersectsBox(qe);C=h&&z(f,l,r,n,i,o,a,c,s+1,t,!u)||g&&z(f,d,r,n,i,o,a,c,s+1,t,!u),R.releasePrimitive(t)}}}return C}const Qe=new class{constructor(){let e=null,t=null,n=null,r=!1;this.root=null,this.buffer=null,this.uint32Array=null,this.uint16Array=null,this.setBVH=(i,a)=>{if(r)throw Error(`BVHTraversalHelper: cannot call setBVH during an active traversal.`);this.root=a,this.buffer=e=i._roots[a],this.uint16Array=n=new Uint16Array(e),this.uint32Array=t=new Uint32Array(e)},this.reset=()=>{this.root=null,this.buffer=e=null,this.uint16Array=n=null,this.uint32Array=t=null},this.getRangeStart=e=>{let r=e*2;for(;!k(r,n);)e=M(e),r=e*2;return A(e,t)},this.getRangeEnd=e=>{let r=e*2;for(;!k(r,n);)e=N(e,t),r=e*2;return A(e,t)+j(r,n)};let i=(e,r,a)=>{let o=k(r*2,n);if(!e(a,o,r)&&!o){let n=M(r),o=N(r,t);i(e,n,a+1),i(e,o,a+1)}};this.traverseBuffer=e=>{if(r)throw Error(`BVHTraversalHelper: cannot start a traversal during an active traversal.`);r=!0;try{i(e,0,0)}finally{r=!1}},this.traverse=r=>{this.traverseBuffer((i,a,o)=>{if(a){let s=o*2,c=t[o+6],l=n[s+14];return r(i,a,new Float32Array(e,o*4,6),c,l)}{let n=be(o,t);return r(i,a,new Float32Array(e,o*4,6),n)}})}}},$e=/* @__PURE__ */ new E,et=/* @__PURE__ */ new Float32Array(6);var tt=class{constructor(){this._roots=null,this.primitiveBuffer=null,this.primitiveBufferStride=null}init(e){e={...ge,...e},`maxLeafSize`in e&&(console.warn(`BVH: "maxLeafSize" option has been deprecated. Use "targetLeafSize", instead.`),e={...e,targetLeafSize:e.maxLeafSize}),Ie(this,e)}getRootRanges(){throw Error(`BVH: getRootRanges() not implemented`)}writePrimitiveBounds(){throw Error(`BVH: writePrimitiveBounds() not implemented`)}writePrimitiveRangeBounds(e,t,n,r){let i=1/0,a=1/0,o=1/0,s=-1/0,c=-1/0,l=-1/0;for(let n=e,r=e+t;n<r;n++){this.writePrimitiveBounds(n,et,0);let[e,t,r,u,d,f]=et;e<i&&(i=e),u>s&&(s=u),t<a&&(a=t),d>c&&(c=d),r<o&&(o=r),f>l&&(l=f)}return n[r+0]=i,n[r+1]=a,n[r+2]=o,n[r+3]=s,n[r+4]=c,n[r+5]=l,n}computePrimitiveBounds(e,t,n){let r=n.offset||0;for(let i=e,a=e+t;i<a;i++){this.writePrimitiveBounds(i,et,0);let[e,t,a,o,s,c]=et,l=(e+o)/2,u=(t+s)/2,d=(a+c)/2,f=(o-e)/2,p=(s-t)/2,m=(c-a)/2,h=(i-r)*6;n[h+0]=l,n[h+1]=f+(Math.abs(l)+f)*me,n[h+2]=u,n[h+3]=p+(Math.abs(u)+p)*me,n[h+4]=d,n[h+5]=m+(Math.abs(d)+m)*me}return n}shiftPrimitiveOffsets(e){let t=this._indirectBuffer;if(t)for(let n=0,r=t.length;n<r;n++)t[n]+=e;else{let t=this._roots;for(let n=0;n<t.length;n++){let r=t[n],i=new Uint32Array(r),a=new Uint16Array(r),o=r.byteLength/32;for(let t=0;t<o;t++){let n=8*t;k(2*n,a)&&(i[n+6]+=e)}}}}traverse(e,t=0){Qe.setBVH(this,t),Qe.traverse(e),Qe.reset()}refit(){let e=this._roots;for(let t=0,n=e.length;t<n;t++){let n=e[t],r=new Uint32Array(n),i=new Uint16Array(n),a=new Float32Array(n),o=n.byteLength/32;for(let e=o-1;e>=0;e--){let t=e*8,n=t*2;if(k(n,i)){let e=A(t,r),o=j(n,i);this.writePrimitiveRangeBounds(e,o,et,0),a.set(et,t)}else{let e=M(t),n=N(t,r);for(let r=0;r<3;r++){let i=a[e+r],o=a[e+r+3],s=a[n+r],c=a[n+r+3];a[t+r]=i<s?i:s,a[t+r+3]=o>c?o:c}}}}}getBoundingBox(e){return e.makeEmpty(),this._roots.forEach(t=>{O(0,new Float32Array(t),$e),e.union($e)}),e}shapecast(e){let{boundsTraverseOrder:t,intersectsBounds:n,intersectsRange:r,intersectsPrimitive:i,scratchPrimitive:a,iterate:o}=e;if(r&&i){let e=r;r=(t,n,r,s,c)=>e(t,n,r,s,c)?!0:o(t,n,this,i,r,s,a)}else r||=i?(e,t,n,r)=>o(e,t,this,i,n,r,a):(e,t,n)=>n;let s=!1,c=0,l=this._roots;for(let e=0,i=l.length;e<i;e++){let i=l[e];if(s=He(this,e,n,r,t,c),s)break;c+=i.byteLength/32}return s}bvhcast(e,t,n){let{intersectsRanges:r}=n;return Ze(this,e,t,r)}};function nt(){return typeof SharedArrayBuffer<`u`}function rt(e){return e.index?e.index.count:e.attributes.position.count}function it(e){return rt(e)/3}function at(e,t=ArrayBuffer){return e>65535?new Uint32Array(new t(4*e)):new Uint16Array(new t(2*e))}function ot(e,t){if(!e.index){let n=e.attributes.position.count,r=at(n,t.useSharedArrayBuffer?SharedArrayBuffer:ArrayBuffer);e.setIndex(new D(r,1));for(let e=0;e<n;e++)r[e]=e}}function st(e,t,n){let r=rt(e)/n,i=t||e.drawRange,a=i.start/n,o=(i.start+i.count)/n,s=Math.max(0,a),c=Math.min(r,o)-s;return{offset:Math.floor(s),count:Math.floor(c)}}function ct(e,t){return e.groups.map(e=>({offset:e.start/t,count:e.count/t}))}function lt(e,t,n){let r=st(e,t,n),i=ct(e,n);if(!i.length)return[r];let a=[],o=r.offset,s=r.offset+r.count,c=rt(e)/n,l=[];for(let e of i){let{offset:t,count:n}=e,r=t,i=t+(isFinite(n)?n:c-t);r<s&&i>o&&(l.push({pos:Math.max(o,r),isStart:!0}),l.push({pos:Math.min(s,i),isStart:!1}))}l.sort((e,t)=>e.pos===t.pos?e.type===`end`?-1:1:e.pos-t.pos);let u=0,d=null;for(let e of l){let t=e.pos;u!==0&&t!==d&&a.push({offset:d,count:t-d}),u+=e.isStart?1:-1,d=t}return a}function ut(e,t){let n=e[e.length-1],r=n.offset+n.count>2**16,i=e.reduce((e,t)=>e+t.count,0),a=r?4:2,o=t?new SharedArrayBuffer(i*a):new ArrayBuffer(i*a),s=r?new Uint32Array(o):new Uint16Array(o),c=0;for(let t=0;t<e.length;t++){let{offset:n,count:r}=e[t];for(let e=0;e<r;e++)s[c+e]=n+e;c+=r}return s}var dt=class extends tt{get indirect(){return!!this._indirectBuffer}get primitiveStride(){return null}get primitiveBufferStride(){return this.indirect?1:this.primitiveStride}set primitiveBufferStride(e){}get primitiveBuffer(){return this.indirect?this._indirectBuffer:this.geometry.index.array}set primitiveBuffer(e){}constructor(e,t={}){if(!e.isBufferGeometry)throw Error(`BVH: Only BufferGeometries are supported.`);if(e.index&&e.index.isInterleavedBufferAttribute)throw Error(`BVH: InterleavedBufferAttribute is not supported for the index attribute.`);if(t.useSharedArrayBuffer&&!nt())throw Error(`BVH: SharedArrayBuffer is not available.`);super(),this.geometry=e,this.resolvePrimitiveIndex=t.indirect?e=>this._indirectBuffer[e]:e=>e,this.primitiveBuffer=null,this.primitiveBufferStride=null,this._indirectBuffer=null,t={...ge,...t},t[he]||this.init(t)}init(e){let{geometry:t,primitiveStride:n}=this;if(e.indirect){let r=ut(lt(t,e.range,n),e.useSharedArrayBuffer);this._indirectBuffer=r}else ot(t,e);super.init(e),!t.boundingBox&&e.setBoundingBox&&(t.boundingBox=this.getBoundingBox(new E))}getRootRanges(e){return this.indirect?[{offset:0,count:this._indirectBuffer.length}]:lt(this.geometry,e,this.primitiveStride)}raycastObject3D(){throw Error(`BVH: raycastObject3D() not implemented`)}},B=class{constructor(){this.min=1/0,this.max=-1/0}setFromPointsField(e,t){let n=1/0,r=-1/0;for(let i=0,a=e.length;i<a;i++){let a=e[i][t];n=a<n?a:n,r=a>r?a:r}this.min=n,this.max=r}setFromPoints(e,t){let n=1/0,r=-1/0;for(let i=0,a=t.length;i<a;i++){let a=t[i],o=e.dot(a);n=o<n?o:n,r=o>r?o:r}this.min=n,this.max=r}isSeparated(e){return this.min>e.max||e.min>this.max}};B.prototype.setFromBox=(function(){let e=/* @__PURE__ */ new u;return function(t,n){let r=n.min,i=n.max,a=1/0,o=-1/0;for(let n=0;n<=1;n++)for(let s=0;s<=1;s++)for(let c=0;c<=1;c++){e.x=r.x*n+i.x*(1-n),e.y=r.y*s+i.y*(1-s),e.z=r.z*c+i.z*(1-c);let l=t.dot(e);a=Math.min(l,a),o=Math.max(l,o)}this.min=a,this.max=o}})();const ft=(function(){let e=/* @__PURE__ */ new u,t=/* @__PURE__ */ new u,n=/* @__PURE__ */ new u;return function(r,i,a){let o=r.start,s=e,c=i.start,l=t;n.subVectors(o,c),e.subVectors(r.end,r.start),t.subVectors(i.end,i.start);let u=n.dot(l),d=l.dot(s),f=l.dot(l),p=n.dot(s),m=s.dot(s)*f-d*d,h,g;h=m===0?0:(u*d-p*f)/m,g=(u+h*d)/f,a.x=h,a.y=g}})(),pt=(function(){let e=/* @__PURE__ */ new o,t=/* @__PURE__ */ new u,n=/* @__PURE__ */ new u;return function(r,i,a,o){ft(r,i,e);let s=e.x,c=e.y;if(s>=0&&s<=1&&c>=0&&c<=1)r.at(s,a),i.at(c,o);else if(s>=0&&s<=1)c<0?i.at(0,o):i.at(1,o),r.closestPointToPoint(o,!0,a);else if(c>=0&&c<=1)s<0?r.at(0,a):r.at(1,a),i.closestPointToPoint(a,!0,o);else{let e;e=s<0?r.start:r.end;let l;l=c<0?i.start:i.end;let u=t,d=n;if(r.closestPointToPoint(l,!0,t),i.closestPointToPoint(e,!0,n),u.distanceToSquared(l)<=d.distanceToSquared(e)){a.copy(u),o.copy(l);return}a.copy(e),o.copy(d);return}}})(),mt=(function(){let e=/* @__PURE__ */ new u,t=/* @__PURE__ */ new u,n=/* @__PURE__ */ new se,r=/* @__PURE__ */ new _;return function(i,a){let{radius:o,center:s}=i,{a:c,b:l,c:u}=a;if(r.start=c,r.end=l,r.closestPointToPoint(s,!0,e).distanceTo(s)<=o||(r.start=c,r.end=u,r.closestPointToPoint(s,!0,e).distanceTo(s)<=o)||(r.start=l,r.end=u,r.closestPointToPoint(s,!0,e).distanceTo(s)<=o))return!0;let d=a.getPlane(n);if(Math.abs(d.distanceToPoint(s))<=o){let e=d.projectPoint(s,t);if(a.containsPoint(e))return!0}return!1}})(),ht=[`x`,`y`,`z`],V=1e-15,gt=V*V;function H(e){return Math.abs(e)<V}var U=class extends c{constructor(...e){super(...e),this.isExtendedTriangle=!0,this.satAxes=[,,,,].fill().map(()=>new u),this.satBounds=[,,,,].fill().map(()=>new B),this.points=[this.a,this.b,this.c],this.plane=new se,this.isDegenerateIntoSegment=!1,this.isDegenerateIntoPoint=!1,this.degenerateSegment=new _,this.needsUpdate=!0}intersectsSphere(e){return mt(e,this)}update(){let e=this.a,t=this.b,n=this.c,r=this.points,i=this.satAxes,a=this.satBounds,o=i[0],s=a[0];this.getNormal(o),s.setFromPoints(o,r);let c=i[1],l=a[1];c.subVectors(e,t),l.setFromPoints(c,r);let u=i[2],d=a[2];u.subVectors(t,n),d.setFromPoints(u,r);let f=i[3],p=a[3];f.subVectors(n,e),p.setFromPoints(f,r);let m=c.length(),h=u.length(),g=f.length();this.isDegenerateIntoPoint=!1,this.isDegenerateIntoSegment=!1,m<V?h<V||g<V?this.isDegenerateIntoPoint=!0:(this.isDegenerateIntoSegment=!0,this.degenerateSegment.start.copy(e),this.degenerateSegment.end.copy(n)):h<V?g<V?this.isDegenerateIntoPoint=!0:(this.isDegenerateIntoSegment=!0,this.degenerateSegment.start.copy(t),this.degenerateSegment.end.copy(e)):g<V&&(this.isDegenerateIntoSegment=!0,this.degenerateSegment.start.copy(n),this.degenerateSegment.end.copy(t)),this.plane.setFromNormalAndCoplanarPoint(o,e),this.needsUpdate=!1}};U.prototype.closestPointToSegment=(function(){let e=/* @__PURE__ */ new u,t=/* @__PURE__ */ new u,n=/* @__PURE__ */ new _;return function(r,i=null,a=null){this.needsUpdate&&this.update();let{start:o,end:s}=r,c=this.points,l,u=1/0;if(this.plane.distanceToPoint(o)*this.plane.distanceToPoint(s)<0&&this.plane.intersectLine(r,e)!==null&&this.containsPoint(e))return i&&i.copy(e),a&&a.copy(e),0;for(let o=0;o<3;o++){let s=(o+1)%3;n.start.copy(c[o]),n.end.copy(c[s]),pt(n,r,e,t),l=e.distanceToSquared(t),l<u&&(u=l,i&&i.copy(e),a&&a.copy(t))}return this.closestPointToPoint(o,e),l=o.distanceToSquared(e),l<u&&(u=l,i&&i.copy(e),a&&a.copy(o)),this.closestPointToPoint(s,e),l=s.distanceToSquared(e),l<u&&(u=l,i&&i.copy(e),a&&a.copy(s)),Math.sqrt(u)}})(),U.prototype.intersectsTriangle=(function(){let e=/* @__PURE__ */ new U,t=/* @__PURE__ */ new B,n=/* @__PURE__ */ new B,r=/* @__PURE__ */ new u,i=/* @__PURE__ */ new u,a=/* @__PURE__ */ new u,s=/* @__PURE__ */ new u,c=/* @__PURE__ */ new _,l=/* @__PURE__ */ new _,d=/* @__PURE__ */ new u,f=/* @__PURE__ */ new o,p=/* @__PURE__ */ new o;function m(e,i,a,o){let c=r;!e.isDegenerateIntoPoint&&!e.isDegenerateIntoSegment?c.copy(e.plane.normal):c.copy(i.plane.normal);let l=e.satBounds,u=e.satAxes;for(let r=1;r<4;r++){let a=l[r],o=u[r];if(t.setFromPoints(o,i.points),a.isSeparated(t)||(s.copy(c).cross(o),t.setFromPoints(s,e.points),n.setFromPoints(s,i.points),t.isSeparated(n)))return!1}let d=i.satBounds,f=i.satAxes;for(let r=1;r<4;r++){let a=d[r],o=f[r];if(t.setFromPoints(o,e.points),a.isSeparated(t)||(s.crossVectors(c,o),t.setFromPoints(s,e.points),n.setFromPoints(s,i.points),t.isSeparated(n)))return!1}return a&&(o||console.warn(`ExtendedTriangle.intersectsTriangle: Triangles are coplanar which does not support an output edge. Setting edge to 0, 0, 0.`),a.start.set(0,0,0),a.end.set(0,0,0)),!0}function h(e,t,n,r,i,a,o,s,c,l,u){let d=o/(o-s);l.x=r+(i-r)*d,u.start.subVectors(t,e).multiplyScalar(d).add(e),d=o/(o-c),l.y=r+(a-r)*d,u.end.subVectors(n,e).multiplyScalar(d).add(e)}function g(e,t,n,r,i,a,o,s,c,l,u){if(i>0)h(e.c,e.a,e.b,r,t,n,c,o,s,l,u);else if(a>0)h(e.b,e.a,e.c,n,t,r,s,o,c,l,u);else if(s*c>0||o!=0)h(e.a,e.b,e.c,t,n,r,o,s,c,l,u);else if(s!=0)h(e.b,e.a,e.c,n,t,r,s,o,c,l,u);else if(c!=0)h(e.c,e.a,e.b,r,t,n,c,o,s,l,u);else return!0;return!1}function v(e,t,n,i){let a=t.degenerateSegment,o=e.plane.distanceToPoint(a.start),s=e.plane.distanceToPoint(a.end);return H(o)?H(s)?m(e,t,n,i):(n&&(n.start.copy(a.start),n.end.copy(a.start)),e.containsPoint(a.start)):H(s)?(n&&(n.start.copy(a.end),n.end.copy(a.end)),e.containsPoint(a.end)):e.plane.intersectLine(a,r)!=null&&(n&&(n.start.copy(r),n.end.copy(r)),e.containsPoint(r))}function y(e,t,n){let r=t.a;return H(e.plane.distanceToPoint(r))&&e.containsPoint(r)?(n&&(n.start.copy(r),n.end.copy(r)),!0):!1}function b(e,t,n){let i=e.degenerateSegment,a=t.a;return i.closestPointToPoint(a,!0,r),a.distanceToSquared(r)<gt&&(n&&(n.start.copy(a),n.end.copy(a)),!0)}function x(e,t,n,o){if(e.isDegenerateIntoSegment){if(t.isDegenerateIntoSegment){let o=e.degenerateSegment,s=t.degenerateSegment,c=i,l=a;o.delta(c),s.delta(l);let u=r.subVectors(s.start,o.start),d=c.x*l.y-c.y*l.x;if(H(d))return!1;let f=(u.x*l.y-u.y*l.x)/d,p=-(c.x*u.y-c.y*u.x)/d;return f<0||f>1||p<0||p>1?!1:H(o.start.z+c.z*f-(s.start.z+l.z*p))?(n&&(n.start.copy(o.start).addScaledVector(c,f),n.end.copy(o.start).addScaledVector(c,f)),!0):!1}return t.isDegenerateIntoPoint?b(e,t,n):v(t,e,n,o)}if(e.isDegenerateIntoPoint)return t.isDegenerateIntoPoint?t.a.distanceToSquared(e.a)<gt&&(n&&(n.start.copy(e.a),n.end.copy(e.a)),!0):t.isDegenerateIntoSegment?b(t,e,n):y(t,e,n);if(t.isDegenerateIntoPoint)return y(e,t,n);if(t.isDegenerateIntoSegment)return v(e,t,n,o)}return function(t,n=null,r=!1){this.needsUpdate&&this.update(),t.isExtendedTriangle?t.needsUpdate&&t.update():(e.copy(t),e.update(),t=e);let o=x(this,t,n,r);if(o!==void 0)return o;let s=this.plane,u=t.plane,h=u.distanceToPoint(this.a),_=u.distanceToPoint(this.b),v=u.distanceToPoint(this.c);H(h)&&(h=0),H(_)&&(_=0),H(v)&&(v=0);let y=h*_,b=h*v;if(y>0&&b>0)return!1;let S=s.distanceToPoint(t.a),C=s.distanceToPoint(t.b),w=s.distanceToPoint(t.c);H(S)&&(S=0),H(C)&&(C=0),H(w)&&(w=0);let T=S*C,E=S*w;if(T>0&&E>0)return!1;i.copy(s.normal),a.copy(u.normal);let ee=i.cross(a),te=0,D=Math.abs(ee.x),ne=Math.abs(ee.y);ne>D&&(D=ne,te=1),Math.abs(ee.z)>D&&(te=2);let re=ht[te],ie=this.a[re],ae=this.b[re],oe=this.c[re],se=t.a[re],ce=t.b[re],le=t.c[re];if(g(this,ie,ae,oe,y,b,h,_,v,f,c)||g(t,se,ce,le,T,E,S,C,w,p,l))return m(this,t,n,r);if(f.y<f.x){let e=f.y;f.y=f.x,f.x=e,d.copy(c.start),c.start.copy(c.end),c.end.copy(d)}if(p.y<p.x){let e=p.y;p.y=p.x,p.x=e,d.copy(l.start),l.start.copy(l.end),l.end.copy(d)}return f.y<p.x||p.y<f.x?!1:(n&&(p.x>f.x?n.start.copy(l.start):n.start.copy(c.start),p.y<f.y?n.end.copy(l.end):n.end.copy(c.end)),!0)}})(),U.prototype.distanceToPoint=(function(){let e=/* @__PURE__ */ new u;return function(t){return this.closestPointToPoint(t,e),t.distanceTo(e)}})(),U.prototype.distanceToTriangle=(function(){let e=/* @__PURE__ */ new u,t=/* @__PURE__ */ new u,n=[`a`,`b`,`c`],r=/* @__PURE__ */ new _,i=/* @__PURE__ */ new _;return function(a,o=null,s=null){let c=o||s?r:null;if(this.intersectsTriangle(a,c,!0))return(o||s)&&(o&&c.getCenter(o),s&&c.getCenter(s)),0;let l=1/0;for(let t=0;t<3;t++){let r,i=n[t],c=a[i];this.closestPointToPoint(c,e),r=c.distanceToSquared(e),r<l&&(l=r,o&&o.copy(e),s&&s.copy(c));let u=this[i];a.closestPointToPoint(u,e),r=u.distanceToSquared(e),r<l&&(l=r,o&&o.copy(u),s&&s.copy(e))}for(let c=0;c<3;c++){let u=n[c],d=n[(c+1)%3];r.set(this[u],this[d]);for(let c=0;c<3;c++){let u=n[c],d=n[(c+1)%3];i.set(a[u],a[d]),pt(r,i,e,t);let f=e.distanceToSquared(t);f<l&&(l=f,o&&o.copy(e),s&&s.copy(t))}}return Math.sqrt(l)}})();var W=class{constructor(e,t,n){this.isOrientedBox=!0,this.min=new u,this.max=new u,this.matrix=new y,this.invMatrix=new y,this.points=Array(8).fill().map(()=>new u),this.satAxes=[,,,].fill().map(()=>new u),this.satBounds=[,,,].fill().map(()=>new B),this.alignedSatBounds=[,,,].fill().map(()=>new B),this.needsUpdate=!1,e&&this.min.copy(e),t&&this.max.copy(t),n&&this.matrix.copy(n)}set(e,t,n){this.min.copy(e),this.max.copy(t),this.matrix.copy(n),this.needsUpdate=!0}copy(e){this.min.copy(e.min),this.max.copy(e.max),this.matrix.copy(e.matrix),this.needsUpdate=!0}};W.prototype.update=(function(){return function(){let e=this.matrix,t=this.min,n=this.max,r=this.points;for(let i=0;i<=1;i++)for(let a=0;a<=1;a++)for(let o=0;o<=1;o++){let s=r[1*i|2*a|4*o];s.x=i?n.x:t.x,s.y=a?n.y:t.y,s.z=o?n.z:t.z,s.applyMatrix4(e)}let i=this.satBounds,a=this.satAxes,o=r[0];for(let e=0;e<3;e++){let t=a[e],n=i[e],s=r[1<<e];t.subVectors(o,s),n.setFromPoints(t,r)}let s=this.alignedSatBounds;s[0].setFromPointsField(r,`x`),s[1].setFromPointsField(r,`y`),s[2].setFromPointsField(r,`z`),this.invMatrix.copy(this.matrix).invert(),this.needsUpdate=!1}})(),W.prototype.intersectsBox=(function(){let e=/* @__PURE__ */ new B;return function(t){this.needsUpdate&&this.update();let n=t.min,r=t.max,i=this.satBounds,a=this.satAxes,o=this.alignedSatBounds;if(e.min=n.x,e.max=r.x,o[0].isSeparated(e)||(e.min=n.y,e.max=r.y,o[1].isSeparated(e))||(e.min=n.z,e.max=r.z,o[2].isSeparated(e)))return!1;for(let n=0;n<3;n++){let r=a[n],o=i[n];if(e.setFromBox(r,t),o.isSeparated(e))return!1}return!0}})(),W.prototype.intersectsTriangle=(function(){let e=/* @__PURE__ */ new U,t=[,,,],n=/* @__PURE__ */ new B,r=/* @__PURE__ */ new B,i=/* @__PURE__ */ new u;return function(a){this.needsUpdate&&this.update(),a.isExtendedTriangle?a.needsUpdate&&a.update():(e.copy(a),e.update(),a=e);let o=this.satBounds,s=this.satAxes;t[0]=a.a,t[1]=a.b,t[2]=a.c;for(let e=0;e<3;e++){let r=o[e],i=s[e];if(n.setFromPoints(i,t),r.isSeparated(n))return!1}let c=a.satBounds,l=a.satAxes,u=this.points;for(let e=0;e<3;e++){let t=c[e],r=l[e];if(n.setFromPoints(r,u),t.isSeparated(n))return!1}for(let e=0;e<3;e++){let a=s[e];for(let e=0;e<4;e++){let o=l[e];if(i.crossVectors(a,o),n.setFromPoints(i,t),r.setFromPoints(i,u),n.isSeparated(r))return!1}}return!0}})(),W.prototype.closestPointToPoint=(function(){return function(e,t){return this.needsUpdate&&this.update(),t.copy(e).applyMatrix4(this.invMatrix).clamp(this.min,this.max).applyMatrix4(this.matrix),t}})(),W.prototype.distanceToPoint=(function(){let e=new u;return function(t){return this.closestPointToPoint(t,e),t.distanceTo(e)}})(),W.prototype.distanceToBox=(function(){let e=[`x`,`y`,`z`],t=/* @__PURE__ */ Array(12).fill().map(()=>new _),n=/* @__PURE__ */ Array(12).fill().map(()=>new _),r=/* @__PURE__ */ new u,i=/* @__PURE__ */ new u;return function(a,o=0,s=null,c=null){if(this.needsUpdate&&this.update(),this.intersectsBox(a))return(s||c)&&(a.getCenter(i),this.closestPointToPoint(i,r),a.closestPointToPoint(r,i),s&&s.copy(r),c&&c.copy(i)),0;let l=o*o,u=a.min,d=a.max,f=this.points,p=1/0;for(let e=0;e<8;e++){let t=f[e];i.copy(t).clamp(u,d);let n=t.distanceToSquared(i);if(n<p&&(p=n,s&&s.copy(t),c&&c.copy(i),n<l))return Math.sqrt(n)}let m=0;for(let r=0;r<3;r++)for(let i=0;i<=1;i++)for(let a=0;a<=1;a++){let o=(r+1)%3,s=(r+2)%3,c=i<<o|a<<s,l=1<<r|i<<o|a<<s,p=f[c],h=f[l];t[m].set(p,h);let g=e[r],_=e[o],v=e[s],y=n[m],b=y.start,x=y.end;b[g]=u[g],b[_]=i?u[_]:d[_],b[v]=a?u[v]:d[v],x[g]=d[g],x[_]=i?u[_]:d[_],x[v]=a?u[v]:d[v],m++}for(let e=0;e<=1;e++)for(let t=0;t<=1;t++)for(let n=0;n<=1;n++){i.x=e?d.x:u.x,i.y=t?d.y:u.y,i.z=n?d.z:u.z,this.closestPointToPoint(i,r);let a=i.distanceToSquared(r);if(a<p&&(p=a,s&&s.copy(r),c&&c.copy(i),a<l))return Math.sqrt(a)}for(let e=0;e<12;e++){let a=t[e];for(let e=0;e<12;e++){let t=n[e];pt(a,t,r,i);let o=r.distanceToSquared(i);if(o<p&&(p=o,s&&s.copy(r),c&&c.copy(i),o<l))return Math.sqrt(o)}}return Math.sqrt(p)}})();const G=/* @__PURE__ */ new class extends Le{constructor(){super(()=>new U)}},_t=/* @__PURE__ */ new u,vt=/* @__PURE__ */ new u;function yt(e,t,n={},r=0,i=1/0){let a=r*r,o=i*i,s=1/0,c=null;if(e.shapecast({boundsTraverseOrder:e=>(_t.copy(t).clamp(e.min,e.max),_t.distanceToSquared(t)),intersectsBounds:(e,t,n)=>n<s&&n<o,intersectsTriangle:(e,n)=>{e.closestPointToPoint(t,_t);let r=t.distanceToSquared(_t);return r<s&&(vt.copy(_t),s=r,c=n),r<a}}),s===1/0)return null;let l=Math.sqrt(s);return n.point?n.point.copy(vt):n.point=vt.clone(),n.distance=l,n.faceIndex=c,n}const bt=/* @__PURE__ */ new u,xt=/* @__PURE__ */ new u,St=/* @__PURE__ */ new u,Ct=/* @__PURE__ */ new o,wt=/* @__PURE__ */ new o,Tt=/* @__PURE__ */ new o,Et=/* @__PURE__ */ new u,Dt=/* @__PURE__ */ new u,Ot=/* @__PURE__ */ new u,kt=/* @__PURE__ */ new u;function At(e,t,n,r,i,a,o,s){let c;if(c=a===1?e.intersectTriangle(r,n,t,!0,i):e.intersectTriangle(t,n,r,a!==2,i),c===null)return null;let l=e.origin.distanceTo(i);return l<o||l>s?null:{distance:l,point:i.clone()}}function jt(e,t,n,r,i,a,s,l,d,f,p){bt.fromBufferAttribute(t,a),xt.fromBufferAttribute(t,s),St.fromBufferAttribute(t,l);let m=At(e,bt,xt,St,kt,d,f,p);if(m){r&&(Ct.fromBufferAttribute(r,a),wt.fromBufferAttribute(r,s),Tt.fromBufferAttribute(r,l),m.uv=new o,c.getInterpolation(kt,bt,xt,St,Ct,wt,Tt,m.uv)),i&&(Ct.fromBufferAttribute(i,a),wt.fromBufferAttribute(i,s),Tt.fromBufferAttribute(i,l),m.uv1=new o,c.getInterpolation(kt,bt,xt,St,Ct,wt,Tt,m.uv1)),n&&(Et.fromBufferAttribute(n,a),Dt.fromBufferAttribute(n,s),Ot.fromBufferAttribute(n,l),m.normal=new u,c.getInterpolation(kt,bt,xt,St,Et,Dt,Ot,m.normal),m.normal.dot(e.direction)>0&&m.normal.multiplyScalar(-1));let t={a,b:s,c:l,normal:new u,materialIndex:0};c.getNormal(bt,xt,St,t.normal),m.face=t,m.faceIndex=a;{let e=new u;c.getBarycoord(kt,bt,xt,St,e),m.barycoord=e}}return m}function Mt(e){return e&&e.isMaterial?e.side:e}function Nt(e,t,n,r,i,a,o){let s=r*3,c=s+0,l=s+1,u=s+2,{index:d,groups:f}=e;e.index&&(c=d.getX(c),l=d.getX(l),u=d.getX(u));let{position:p,normal:m,uv:h,uv1:g}=e.attributes;if(Array.isArray(t)){let e=r*3;for(let s=0,d=f.length;s<d;s++){let{start:d,count:_,materialIndex:v}=f[s];if(e>=d&&e<d+_){let e=Mt(t[v]),s=jt(n,p,m,h,g,c,l,u,e,a,o);if(s){if(s.faceIndex=r,s.face.materialIndex=v,i)i.push(s);else return s}}}}else{let e=Mt(t),s=jt(n,p,m,h,g,c,l,u,e,a,o);if(s){if(s.faceIndex=r,s.face.materialIndex=0,i)i.push(s);else return s}}return null}function K(e,t,n,r){let i=e.a,a=e.b,o=e.c,s=t,c=t+1,l=t+2;n&&(s=n.getX(s),c=n.getX(c),l=n.getX(l)),i.x=r.getX(s),i.y=r.getY(s),i.z=r.getZ(s),a.x=r.getX(c),a.y=r.getY(c),a.z=r.getZ(c),o.x=r.getX(l),o.y=r.getY(l),o.z=r.getZ(l)}const Pt=/* @__PURE__ */ new u,Ft=/* @__PURE__ */ new u,It=/* @__PURE__ */ new u,Lt=/* @__PURE__ */ new o,Rt=/* @__PURE__ */ new o,zt=/* @__PURE__ */ new o;function Bt(e,t,n,r){let i=t.getIndex().array,a=t.getAttribute(`position`),s=t.getAttribute(`uv`),l=i[n*3],d=i[n*3+1],f=i[n*3+2];Pt.fromBufferAttribute(a,l),Ft.fromBufferAttribute(a,d),It.fromBufferAttribute(a,f);let p=0,m=t.groups,h=n*3;for(let e=0,t=m.length;e<t;e++){let t=m[e],{start:n,count:r}=t;if(h>=n&&h<n+r){p=t.materialIndex;break}}let g=r&&r.barycoord?r.barycoord:new u;c.getBarycoord(e,Pt,Ft,It,g);let _=null;return s&&(Lt.fromBufferAttribute(s,l),Rt.fromBufferAttribute(s,d),zt.fromBufferAttribute(s,f),_=r&&r.uv?r.uv:new o,c.getInterpolation(e,Pt,Ft,It,Lt,Rt,zt,_)),r?(r.face||={},r.face.a=l,r.face.b=d,r.face.c=f,r.face.materialIndex=p,r.face.normal||(r.face.normal=new u),c.getNormal(Pt,Ft,It,r.face.normal),_&&(r.uv=_),r.barycoord=g,r):{face:{a:l,b:d,c:f,materialIndex:p,normal:c.getNormal(Pt,Ft,It,new u)},uv:_,barycoord:g}}function Vt(e,t,n,r,i,a,o,s){let{geometry:c,_indirectBuffer:l}=e;for(let e=r,l=r+i;e<l;e++)Nt(c,t,n,e,a,o,s)}function Ht(e,t,n,r,i,a,o){let{geometry:s,_indirectBuffer:c}=e,l=1/0,u=null;for(let e=r,c=r+i;e<c;e++){let r;r=Nt(s,t,n,e,null,a,o),r&&r.distance<l&&(u=r,l=r.distance)}return u}function Ut(e,t,n,r,i,a,o){let{geometry:s}=n,{index:c}=s,l=s.attributes.position;for(let n=e,s=t+e;n<s;n++){let e;if(e=n,K(o,e*3,c,l),o.needsUpdate=!0,r(o,e,i,a))return!0}return!1}function Wt(e,t=null){t&&Array.isArray(t)&&(t=new Set(t));let n=e.geometry,r=n.index?n.index.array:null,i=n.attributes.position,a,o,s,c,l=0,u=e._roots;for(let e=0,t=u.length;e<t;e++)a=u[e],o=new Uint32Array(a),s=new Uint16Array(a),c=new Float32Array(a),d(0,l),l+=a.byteLength;function d(e,n,a=!1){let l=e*2;if(k(l,s)){let t=A(e,o),n=j(l,s),a=1/0,u=1/0,d=1/0,f=-1/0,p=-1/0,m=-1/0;for(let e=3*t,o=3*(t+n);e<o;e++){let t=r[e],n=i.getX(t),o=i.getY(t),s=i.getZ(t);n<a&&(a=n),n>f&&(f=n),o<u&&(u=o),o>p&&(p=o),s<d&&(d=s),s>m&&(m=s)}return c[e+0]!==a||c[e+1]!==u||c[e+2]!==d||c[e+3]!==f||c[e+4]!==p||c[e+5]!==m?(c[e+0]=a,c[e+1]=u,c[e+2]=d,c[e+3]=f,c[e+4]=p,c[e+5]=m,!0):!1}{let r=M(e),i=N(e,o),s=a,l=!1,u=!1;if(t){if(!s){let e=r/8+n/32,a=i/8+n/32;l=t.has(e),u=t.has(a),s=!l&&!u}}else l=!0,u=!0;let f=s||l,p=s||u,m=!1;f&&(m=d(r,n,s));let h=!1;p&&(h=d(i,n,s));let g=m||h;if(g)for(let t=0;t<3;t++){let n=r+t,a=i+t,o=c[n],s=c[n+3],l=c[a],u=c[a+3];c[e+t]=o<l?o:l,c[e+t+3]=s>u?s:u}return g}}}function q(e,t,n,r,i){let a,o,s,c,l,u,d=1/n.direction.x,f=1/n.direction.y,p=1/n.direction.z,m=n.origin.x,h=n.origin.y,g=n.origin.z,_=t[e],v=t[e+3],y=t[e+1],b=t[e+3+1],x=t[e+2],S=t[e+3+2];return d>=0?(a=(_-m)*d,o=(v-m)*d):(a=(v-m)*d,o=(_-m)*d),f>=0?(s=(y-h)*f,c=(b-h)*f):(s=(b-h)*f,c=(y-h)*f),a>c||s>o||((s>a||isNaN(a))&&(a=s),(c<o||isNaN(o))&&(o=c),p>=0?(l=(x-g)*p,u=(S-g)*p):(l=(S-g)*p,u=(x-g)*p),a>u||l>o)?!1:((l>a||a!==a)&&(a=l),(u<o||o!==o)&&(o=u),a<=i&&o>=r)}function Gt(e,t,n,r,i,a,o,s){let{geometry:c,_indirectBuffer:l}=e;for(let e=r,u=r+i;e<u;e++)Nt(c,t,n,l?l[e]:e,a,o,s)}function Kt(e,t,n,r,i,a,o){let{geometry:s,_indirectBuffer:c}=e,l=1/0,u=null;for(let e=r,d=r+i;e<d;e++){let r;r=Nt(s,t,n,c?c[e]:e,null,a,o),r&&r.distance<l&&(u=r,l=r.distance)}return u}function qt(e,t,n,r,i,a,o){let{geometry:s}=n,{index:c}=s,l=s.attributes.position;for(let s=e,u=t+e;s<u;s++){let e;if(e=n.resolveTriangleIndex(s),K(o,e*3,c,l),o.needsUpdate=!0,r(o,e,i,a))return!0}return!1}function Jt(e,t,n,r,i,a,o){L.setBuffer(e._roots[t]),q(0,L.float32Array,r,a,o)&&Yt(0,e,n,r,i,a,o),L.clearBuffer()}function Yt(e,t,n,r,i,a,o){let{float32Array:s,uint16Array:c,uint32Array:l}=L,u=e*2;if(k(u,c))Vt(t,n,r,A(e,l),j(u,c),i,a,o);else{let c=M(e);q(c,s,r,a,o)&&Yt(c,t,n,r,i,a,o);let u=N(e,l);q(u,s,r,a,o)&&Yt(u,t,n,r,i,a,o)}}const Xt=[`x`,`y`,`z`];function Zt(e,t,n,r,i,a){L.setBuffer(e._roots[t]);let o=null;return q(0,L.float32Array,r,i,a)&&(o=Qt(0,e,n,r,i,a)),L.clearBuffer(),o}function Qt(e,t,n,r,i,a){let{float32Array:o,uint16Array:s,uint32Array:c}=L,l=e*2;if(k(l,s))return Ht(t,n,r,A(e,c),j(l,s),i,a);{let s=be(e,c),l=Xt[s],u=r.direction[l]>=0,d,f;u?(d=M(e),f=N(e,c)):(d=N(e,c),f=M(e));let p=q(d,o,r,i,a)?Qt(d,t,n,r,i,a):null;if(p){let e=p.point[l];if(u?e<=o[f+s]:e>=o[f+s+3])return p}let m=q(f,o,r,i,a)?Qt(f,t,n,r,i,a):null;return p&&m?p.distance<=m.distance?p:m:p||m||null}}const $t=/* @__PURE__ */ new E,en=/* @__PURE__ */ new U,tn=/* @__PURE__ */ new U,nn=/* @__PURE__ */ new y,rn=/* @__PURE__ */ new W,an=/* @__PURE__ */ new W;function on(e,t,n,r){L.setBuffer(e._roots[t]);let i=sn(0,e,n,r);return L.clearBuffer(),i}function sn(e,t,n,r,i=null){let{float32Array:a,uint16Array:o,uint32Array:s}=L,c=e*2;if(i===null&&(n.boundingBox||n.computeBoundingBox(),rn.set(n.boundingBox.min,n.boundingBox.max,r),i=rn),k(c,o)){let i=t.geometry,l=i.index,u=i.attributes.position,d=n.index,f=n.attributes.position,p=A(e,s),m=j(c,o);if(nn.copy(r).invert(),n.boundsTree)return O(P(e),a,an),an.matrix.copy(nn),an.needsUpdate=!0,n.boundsTree.shapecast({intersectsBounds:e=>an.intersectsBox(e),intersectsTriangle:e=>{e.a.applyMatrix4(r),e.b.applyMatrix4(r),e.c.applyMatrix4(r),e.needsUpdate=!0;for(let t=p*3,n=(m+p)*3;t<n;t+=3)if(K(tn,t,l,u),tn.needsUpdate=!0,e.intersectsTriangle(tn))return!0;return!1}});{let e=it(n);for(let t=p*3,n=(m+p)*3;t<n;t+=3){K(en,t,l,u),en.a.applyMatrix4(nn),en.b.applyMatrix4(nn),en.c.applyMatrix4(nn),en.needsUpdate=!0;for(let t=0,n=e*3;t<n;t+=3)if(K(tn,t,d,f),tn.needsUpdate=!0,en.intersectsTriangle(tn))return!0}}}else{let o=M(e),c=N(e,s);return O(P(o),a,$t),!!(i.intersectsBox($t)&&sn(o,t,n,r,i)||(O(P(c),a,$t),i.intersectsBox($t)&&sn(c,t,n,r,i)))}}const cn=/* @__PURE__ */ new y,ln=/* @__PURE__ */ new W,un=/* @__PURE__ */ new W,dn=/* @__PURE__ */ new u,fn=/* @__PURE__ */ new u,pn=/* @__PURE__ */ new u,mn=/* @__PURE__ */ new u;function hn(e,t,n,r={},i={},a=0,o=1/0){t.boundingBox||t.computeBoundingBox(),ln.set(t.boundingBox.min,t.boundingBox.max,n),ln.needsUpdate=!0;let s=e.geometry,c=s.attributes.position,l=s.index,u=t.attributes.position,d=t.index,f=G.getPrimitive(),p=G.getPrimitive(),m=dn,h=fn,g=null,_=null;i&&(g=pn,_=mn);let v=1/0,y=null,b=null;return cn.copy(n).invert(),un.matrix.copy(cn),e.shapecast({boundsTraverseOrder:e=>ln.distanceToBox(e),intersectsBounds:(e,t,n)=>n<v&&n<o&&(t&&(un.min.copy(e.min),un.max.copy(e.max),un.needsUpdate=!0),!0),intersectsRange:(e,r)=>{if(t.boundsTree)return t.boundsTree.shapecast({boundsTraverseOrder:e=>un.distanceToBox(e),intersectsBounds:(e,t,n)=>n<v&&n<o,intersectsRange:(t,i)=>{for(let o=t,s=t+i;o<s;o++){K(p,3*o,d,u),p.a.applyMatrix4(n),p.b.applyMatrix4(n),p.c.applyMatrix4(n),p.needsUpdate=!0;for(let t=e,n=e+r;t<n;t++){K(f,3*t,l,c),f.needsUpdate=!0;let e=f.distanceToTriangle(p,m,g);if(e<v&&(h.copy(m),_&&_.copy(g),v=e,y=t,b=o),e<a)return!0}}}});{let i=it(t);for(let t=0,o=i;t<o;t++){K(p,3*t,d,u),p.a.applyMatrix4(n),p.b.applyMatrix4(n),p.c.applyMatrix4(n),p.needsUpdate=!0;for(let n=e,i=e+r;n<i;n++){K(f,3*n,l,c),f.needsUpdate=!0;let e=f.distanceToTriangle(p,m,g);if(e<v&&(h.copy(m),_&&_.copy(g),v=e,y=n,b=t),e<a)return!0}}}}}),G.releasePrimitive(f),G.releasePrimitive(p),v===1/0?null:(r.point?r.point.copy(h):r.point=h.clone(),r.distance=v,r.faceIndex=y,i&&(i.point?i.point.copy(_):i.point=_.clone(),i.point.applyMatrix4(cn),h.applyMatrix4(cn),i.distance=h.sub(i.point).length(),i.faceIndex=b),r)}function gn(e,t=null){t&&Array.isArray(t)&&(t=new Set(t));let n=e.geometry,r=n.index?n.index.array:null,i=n.attributes.position,a,o,s,c,l=0,u=e._roots;for(let e=0,t=u.length;e<t;e++)a=u[e],o=new Uint32Array(a),s=new Uint16Array(a),c=new Float32Array(a),d(0,l),l+=a.byteLength;function d(n,a,l=!1){let u=n*2;if(k(u,s)){let t=A(n,o),a=j(u,s),l=1/0,d=1/0,f=1/0,p=-1/0,m=-1/0,h=-1/0;for(let n=t,o=t+a;n<o;n++){let t=3*e.resolveTriangleIndex(n);for(let e=0;e<3;e++){let n=t+e;n=r?r[n]:n;let a=i.getX(n),o=i.getY(n),s=i.getZ(n);a<l&&(l=a),a>p&&(p=a),o<d&&(d=o),o>m&&(m=o),s<f&&(f=s),s>h&&(h=s)}}return c[n+0]!==l||c[n+1]!==d||c[n+2]!==f||c[n+3]!==p||c[n+4]!==m||c[n+5]!==h?(c[n+0]=l,c[n+1]=d,c[n+2]=f,c[n+3]=p,c[n+4]=m,c[n+5]=h,!0):!1}{let e=M(n),r=N(n,o),i=l,s=!1,u=!1;if(t){if(!i){let n=e/8+a/32,o=r/8+a/32;s=t.has(n),u=t.has(o),i=!s&&!u}}else s=!0,u=!0;let f=i||s,p=i||u,m=!1;f&&(m=d(e,a,i));let h=!1;p&&(h=d(r,a,i));let g=m||h;if(g)for(let t=0;t<3;t++){let i=e+t,a=r+t,o=c[i],s=c[i+3],l=c[a],u=c[a+3];c[n+t]=o<l?o:l,c[n+t+3]=s>u?s:u}return g}}}function _n(e,t,n,r,i,a,o){L.setBuffer(e._roots[t]),q(0,L.float32Array,r,a,o)&&vn(0,e,n,r,i,a,o),L.clearBuffer()}function vn(e,t,n,r,i,a,o){let{float32Array:s,uint16Array:c,uint32Array:l}=L,u=e*2;if(k(u,c))Gt(t,n,r,A(e,l),j(u,c),i,a,o);else{let c=M(e);q(c,s,r,a,o)&&vn(c,t,n,r,i,a,o);let u=N(e,l);q(u,s,r,a,o)&&vn(u,t,n,r,i,a,o)}}const yn=[`x`,`y`,`z`];function bn(e,t,n,r,i,a){L.setBuffer(e._roots[t]);let o=null;return q(0,L.float32Array,r,i,a)&&(o=xn(0,e,n,r,i,a)),L.clearBuffer(),o}function xn(e,t,n,r,i,a){let{float32Array:o,uint16Array:s,uint32Array:c}=L,l=e*2;if(k(l,s))return Kt(t,n,r,A(e,c),j(l,s),i,a);{let s=be(e,c),l=yn[s],u=r.direction[l]>=0,d,f;u?(d=M(e),f=N(e,c)):(d=N(e,c),f=M(e));let p=q(d,o,r,i,a)?xn(d,t,n,r,i,a):null;if(p){let e=p.point[l];if(u?e<=o[f+s]:e>=o[f+s+3])return p}let m=q(f,o,r,i,a)?xn(f,t,n,r,i,a):null;return p&&m?p.distance<=m.distance?p:m:p||m||null}}const Sn=/* @__PURE__ */ new E,Cn=/* @__PURE__ */ new U,wn=/* @__PURE__ */ new U,Tn=/* @__PURE__ */ new y,En=/* @__PURE__ */ new W,Dn=/* @__PURE__ */ new W;function On(e,t,n,r){L.setBuffer(e._roots[t]);let i=kn(0,e,n,r);return L.clearBuffer(),i}function kn(e,t,n,r,i=null){let{float32Array:a,uint16Array:o,uint32Array:s}=L,c=e*2;if(i===null&&(n.boundingBox||n.computeBoundingBox(),En.set(n.boundingBox.min,n.boundingBox.max,r),i=En),k(c,o)){let i=t.geometry,l=i.index,u=i.attributes.position,d=n.index,f=n.attributes.position,p=A(e,s),m=j(c,o);if(Tn.copy(r).invert(),n.boundsTree)return O(P(e),a,Dn),Dn.matrix.copy(Tn),Dn.needsUpdate=!0,n.boundsTree.shapecast({intersectsBounds:e=>Dn.intersectsBox(e),intersectsTriangle:e=>{e.a.applyMatrix4(r),e.b.applyMatrix4(r),e.c.applyMatrix4(r),e.needsUpdate=!0;for(let n=p,r=m+p;n<r;n++)if(K(wn,3*t.resolveTriangleIndex(n),l,u),wn.needsUpdate=!0,e.intersectsTriangle(wn))return!0;return!1}});{let e=it(n);for(let n=p,r=m+p;n<r;n++){let r=t.resolveTriangleIndex(n);K(Cn,3*r,l,u),Cn.a.applyMatrix4(Tn),Cn.b.applyMatrix4(Tn),Cn.c.applyMatrix4(Tn),Cn.needsUpdate=!0;for(let t=0,n=e*3;t<n;t+=3)if(K(wn,t,d,f),wn.needsUpdate=!0,Cn.intersectsTriangle(wn))return!0}}}else{let o=M(e),c=N(e,s);return O(P(o),a,Sn),!!(i.intersectsBox(Sn)&&kn(o,t,n,r,i)||(O(P(c),a,Sn),i.intersectsBox(Sn)&&kn(c,t,n,r,i)))}}const An=/* @__PURE__ */ new y,jn=/* @__PURE__ */ new W,Mn=/* @__PURE__ */ new W,Nn=/* @__PURE__ */ new u,Pn=/* @__PURE__ */ new u,Fn=/* @__PURE__ */ new u,In=/* @__PURE__ */ new u;function Ln(e,t,n,r={},i={},a=0,o=1/0){t.boundingBox||t.computeBoundingBox(),jn.set(t.boundingBox.min,t.boundingBox.max,n),jn.needsUpdate=!0;let s=e.geometry,c=s.attributes.position,l=s.index,u=t.attributes.position,d=t.index,f=G.getPrimitive(),p=G.getPrimitive(),m=Nn,h=Pn,g=null,_=null;i&&(g=Fn,_=In);let v=1/0,y=null,b=null;return An.copy(n).invert(),Mn.matrix.copy(An),e.shapecast({boundsTraverseOrder:e=>jn.distanceToBox(e),intersectsBounds:(e,t,n)=>n<v&&n<o&&(t&&(Mn.min.copy(e.min),Mn.max.copy(e.max),Mn.needsUpdate=!0),!0),intersectsRange:(r,i)=>{if(t.boundsTree){let s=t.boundsTree;return s.shapecast({boundsTraverseOrder:e=>Mn.distanceToBox(e),intersectsBounds:(e,t,n)=>n<v&&n<o,intersectsRange:(t,o)=>{for(let x=t,S=t+o;x<S;x++){let t=s.resolveTriangleIndex(x);K(p,3*t,d,u),p.a.applyMatrix4(n),p.b.applyMatrix4(n),p.c.applyMatrix4(n),p.needsUpdate=!0;for(let t=r,n=r+i;t<n;t++){let n=e.resolveTriangleIndex(t);K(f,3*n,l,c),f.needsUpdate=!0;let r=f.distanceToTriangle(p,m,g);if(r<v&&(h.copy(m),_&&_.copy(g),v=r,y=t,b=x),r<a)return!0}}}})}{let o=it(t);for(let t=0,s=o;t<s;t++){K(p,3*t,d,u),p.a.applyMatrix4(n),p.b.applyMatrix4(n),p.c.applyMatrix4(n),p.needsUpdate=!0;for(let n=r,o=r+i;n<o;n++){let r=e.resolveTriangleIndex(n);K(f,3*r,l,c),f.needsUpdate=!0;let i=f.distanceToTriangle(p,m,g);if(i<v&&(h.copy(m),_&&_.copy(g),v=i,y=n,b=t),i<a)return!0}}}}}),G.releasePrimitive(f),G.releasePrimitive(p),v===1/0?null:(r.point?r.point.copy(h):r.point=h.clone(),r.distance=v,r.faceIndex=y,i&&(i.point?i.point.copy(_):i.point=_.clone(),i.point.applyMatrix4(An),h.applyMatrix4(An),i.distance=h.sub(i.point).length(),i.faceIndex=b),r)}function Rn(e,t,n){return e===null?null:(e.point.applyMatrix4(t.matrixWorld),e.distance=e.point.distanceTo(n.ray.origin),e.object=t,e)}const zn=/* @__PURE__ */ new W,Bn=/* @__PURE__ */ new n,Vn=/* @__PURE__ */ new u,Hn=/* @__PURE__ */ new y,Un=/* @__PURE__ */ new u,Wn=[`getX`,`getY`,`getZ`];var Gn=class e extends dt{static serialize(e,t={}){t={cloneBuffers:!0,...t};let n=e.geometry,r=e._roots,i=e._indirectBuffer,a=n.getIndex(),o={version:1,roots:null,index:null,indirectBuffer:null};return t.cloneBuffers?(o.roots=r.map(e=>e.slice()),o.index=a?a.array.slice():null,o.indirectBuffer=i?i.slice():null):(o.roots=r,o.index=a?a.array:null,o.indirectBuffer=i),o}static deserialize(t,n,r={}){r={setIndex:!0,indirect:!!t.indirectBuffer,...r};let{index:i,roots:a,indirectBuffer:o}=t;t.version||(console.warn(`MeshBVH.deserialize: Serialization format has been changed and will be fixed up. It is recommended to regenerate any stored serialized data.`),c(a));let s=new e(n,{...r,[he]:!0});if(s._roots=a,s._indirectBuffer=o||null,r.setIndex){let e=n.getIndex();if(e===null){let e=new D(t.index,1,!1);n.setIndex(e)}else e.array!==i&&(e.array.set(i),e.needsUpdate=!0)}return s;function c(e){for(let t=0;t<e.length;t++){let n=e[t],r=new Uint32Array(n),i=new Uint16Array(n);for(let e=0,t=n.byteLength/32;e<t;e++){let t=8*e;k(2*t,i)||(r[t+6]=r[t+6]/8-e)}}}}get primitiveStride(){return 3}get resolveTriangleIndex(){return this.resolvePrimitiveIndex}constructor(e,t={}){t.maxLeafTris&&(console.warn(`MeshBVH: "maxLeafTris" option has been deprecated. Use "targetLeafSize", instead.`),t={...t,targetLeafSize:t.maxLeafTris}),super(e,t)}shiftTriangleOffsets(e){return super.shiftPrimitiveOffsets(e)}writePrimitiveBounds(e,t,n){let r=this.geometry,i=this._indirectBuffer,a=r.attributes.position,o=r.index?r.index.array:null,s=(i?i[e]:e)*3,c=s+0,l=s+1,u=s+2;o&&(c=o[c],l=o[l],u=o[u]);for(let e=0;e<3;e++){let r=a[Wn[e]](c),i=a[Wn[e]](l),o=a[Wn[e]](u),s=r;i<s&&(s=i),o<s&&(s=o);let d=r;i>d&&(d=i),o>d&&(d=o),t[n+e]=s,t[n+e+3]=d}return t}computePrimitiveBounds(e,t,n){let r=this.geometry,i=this._indirectBuffer,a=r.attributes.position,o=r.index?r.index.array:null,s=a.normalized;if(e<0||t+e-n.offset>n.length/6)throw Error(`MeshBVH: compute triangle bounds range is invalid.`);let c=a.array,l=a.offset||0,u=3;a.isInterleavedBufferAttribute&&(u=a.data.stride);let d=[`getX`,`getY`,`getZ`],f=n.offset;for(let r=e,p=e+t;r<p;r++){let e=(i?i[r]:r)*3,t=(r-f)*6,p=e+0,m=e+1,h=e+2;o&&(p=o[p],m=o[m],h=o[h]),s||(p=p*u+l,m=m*u+l,h=h*u+l);for(let e=0;e<3;e++){let r,i,o;s?(r=a[d[e]](p),i=a[d[e]](m),o=a[d[e]](h)):(r=c[p+e],i=c[m+e],o=c[h+e]);let l=r;i<l&&(l=i),o<l&&(l=o);let u=r;i>u&&(u=i),o>u&&(u=o);let f=(u-l)/2,g=e*2;n[t+g+0]=l+f,n[t+g+1]=f+(Math.abs(l)+f)*me}}return n}raycastObject3D(e,t,n=[]){let{material:r}=e;if(r===void 0)return;Hn.copy(e.matrixWorld).invert(),Bn.copy(t.ray).applyMatrix4(Hn),Un.setFromMatrixScale(e.matrixWorld),Vn.copy(Bn.direction).multiply(Un);let i=Vn.length(),a=t.near/i,o=t.far/i;if(t.firstHitOnly===!0){let i=this.raycastFirst(Bn,r,a,o);i=Rn(i,e,t),i&&n.push(i)}else{let i=this.raycast(Bn,r,a,o);for(let r=0,a=i.length;r<a;r++){let a=Rn(i[r],e,t);a&&n.push(a)}}return n}refit(e=null){return(this.indirect?gn:Wt)(this,e)}raycast(e,t=0,n=0,r=1/0){let i=this._roots,a=[],o=this.indirect?_n:Jt;for(let s=0,c=i.length;s<c;s++)o(this,s,t,e,a,n,r);return a}raycastFirst(e,t=0,n=0,r=1/0){let i=this._roots,a=null,o=this.indirect?bn:Zt;for(let s=0,c=i.length;s<c;s++){let i=o(this,s,t,e,n,r);i!=null&&(a==null||i.distance<a.distance)&&(a=i)}return a}intersectsGeometry(e,t){let n=!1,r=this._roots,i=this.indirect?On:on;for(let a=0,o=r.length;a<o&&(n=i(this,a,e,t),!n);a++);return n}shapecast(e){let t=G.getPrimitive(),n=super.shapecast({...e,intersectsPrimitive:e.intersectsTriangle,scratchPrimitive:t,iterate:this.indirect?qt:Ut});return G.releasePrimitive(t),n}bvhcast(t,n,r){let{intersectsRanges:i,intersectsTriangles:a}=r,o=G.getPrimitive(),s=this.geometry.index,c=this.geometry.attributes.position,l=this.indirect?e=>{let t=this.resolveTriangleIndex(e);K(o,t*3,s,c)}:e=>{K(o,e*3,s,c)},u=G.getPrimitive(),d=t.geometry.index,f=t.geometry.attributes.position,p=t.indirect?e=>{let n=t.resolveTriangleIndex(e);K(u,n*3,d,f)}:e=>{K(u,e*3,d,f)};if(a){if(!(t instanceof e))throw Error(`MeshBVH: "intersectsTriangles" callback can only be used with another MeshBVH.`);let r=(e,t,r,i,s,c,d,f)=>{for(let m=r,h=r+i;m<h;m++){p(m),u.a.applyMatrix4(n),u.b.applyMatrix4(n),u.c.applyMatrix4(n),u.needsUpdate=!0;for(let n=e,r=e+t;n<r;n++)if(l(n),o.needsUpdate=!0,a(o,u,n,m,s,c,d,f))return!0}return!1};if(i){let e=i;i=function(t,n,i,a,o,s,c,l){return e(t,n,i,a,o,s,c,l)?!0:r(t,n,i,a,o,s,c,l)}}else i=r}return super.bvhcast(t,n,{intersectsRanges:i})}intersectsBox(e,t){return zn.set(e.min,e.max,t),zn.needsUpdate=!0,this.shapecast({intersectsBounds:e=>zn.intersectsBox(e),intersectsTriangle:e=>zn.intersectsTriangle(e)})}intersectsSphere(e){return this.shapecast({intersectsBounds:t=>e.intersectsBox(t),intersectsTriangle:t=>t.intersectsSphere(e)})}closestPointToGeometry(e,t,n={},r={},i=0,a=1/0){return(this.indirect?Ln:hn)(this,e,t,n,r,i,a)}closestPointToPoint(e,t={},n=0,r=1/0){return yt(this,e,t,n,r)}};const Kn=/* @__PURE__ */ new y,qn=/* @__PURE__ */ new n,Jn=/* @__PURE__ */ new Le(()=>new _),Yn=/*@__PURE__*/ new u,Xn=/*@__PURE__*/ new u,Zn=/* @__PURE__ */ new E,Qn=/* @__PURE__ */ new u,$n=[`getX`,`getY`,`getZ`];var er=class extends dt{get primitiveStride(){return 2}writePrimitiveBounds(e,t,n){let r=this._indirectBuffer,{geometry:i,primitiveStride:a}=this,o=i.attributes.position,s=i.index,c=s?s.count:o.count,l=(r?r[e]:e)*a,u=(l+1)%c;s&&(l=s.getX(l),u=s.getX(u));for(let e=0;e<3;e++){let r=o[$n[e]](l),i=o[$n[e]](u),a=r<i?r:i,s=r>i?r:i;t[n+e]=a,t[n+e+3]=s}return t}shapecast(e){let t=Jn.getPrimitive(),n=super.shapecast({...e,intersectsPrimitive:e.intersectsLine,scratchPrimitive:t,iterate:rr});return Jn.releasePrimitive(t),n}raycastObject3D(e,t,n=[]){let{matrixWorld:r}=e,{firstHitOnly:i}=t;Kn.copy(r).invert(),qn.copy(t.ray).applyMatrix4(Kn);let a=t.params.Line.threshold/((e.scale.x+e.scale.y+e.scale.z)/3),o=a*a,s=null,c=1/0;return this.shapecast({boundsTraverseOrder:e=>e.distanceToPoint(qn.origin),intersectsBounds:e=>{if(Zn.copy(e).expandByScalar(a),i){if(!qn.intersectBox(Zn,Qn))return 0;let e;return Zn.containsPoint(qn.origin)?e=0:(Qn.applyMatrix4(r),e=t.ray.origin.distanceTo(Qn)),+(e<c)}return+!!qn.intersectsBox(Zn)},intersectsLine:(a,l)=>{if(qn.distanceSqToSegment(a.start,a.end,Yn,Xn)>o)return;Yn.applyMatrix4(e.matrixWorld);let u=t.ray.origin.distanceTo(Yn);u<t.near||u>t.far||i&&u>=c||(c=u,l=this.resolvePrimitiveIndex(l),s={distance:u,point:Xn.clone().applyMatrix4(r),index:l*this.primitiveStride,face:null,faceIndex:null,barycoord:null,object:e},i||n.push(s))}}),i&&s&&n.push(s),n}},tr=class extends er{get primitiveStride(){return 1}constructor(e,t={}){t={...t,indirect:!0},super(e,t)}},nr=class extends tr{getRootRanges(...e){let t=super.getRootRanges(...e);return t.forEach(e=>e.count--),t}};function rr(e,t,n,r,i,a,o){let{geometry:s,primitiveStride:c}=n,{index:l}=s,u=s.attributes.position,d=l?l.count:u.count;for(let s=e,f=t+e;s<f;s++){let e=n.resolvePrimitiveIndex(s)*c,t=(e+1)%d;if(l&&(e=l.getX(e),t=l.getX(t)),o.start.fromBufferAttribute(u,e),o.end.fromBufferAttribute(u,t),r(o,s,i,a))return!0}return!1}const ir=/* @__PURE__ */ new y,ar=/* @__PURE__ */ new n,or=/* @__PURE__ */ new Le(()=>new u),sr=/* @__PURE__ */ new E,cr=/* @__PURE__ */ new u;var lr=class extends dt{get primitiveStride(){return 1}writePrimitiveBounds(e,t,n){let r=this._indirectBuffer,{geometry:i}=this,a=i.attributes.position,o=i.index,s=r?r[e]:e;o&&(s=o.getX(s));let c=a.getX(s),l=a.getY(s),u=a.getZ(s);return t[n+0]=c,t[n+1]=l,t[n+2]=u,t[n+3]=c,t[n+4]=l,t[n+5]=u,t}shapecast(e){let t=or.getPrimitive(),n=super.shapecast({...e,intersectsPrimitive:e.intersectsPoint,scratchPrimitive:t,iterate:ur});return or.releasePrimitive(t),n}raycastObject3D(e,t,n=[]){let{geometry:r}=this,{matrixWorld:i}=e,{firstHitOnly:a}=t;ir.copy(i).invert(),ar.copy(t.ray).applyMatrix4(ir);let o=t.params.Points.threshold/((e.scale.x+e.scale.y+e.scale.z)/3),s=o*o,c=null,l=1/0;return this.shapecast({boundsTraverseOrder:e=>e.distanceToPoint(ar.origin),intersectsBounds:e=>{if(sr.copy(e).expandByScalar(o),a){if(!ar.intersectBox(sr,cr))return 0;let e;return sr.containsPoint(ar.origin)?e=0:(cr.applyMatrix4(i),e=t.ray.origin.distanceTo(cr)),+(e<l)}return+!!ar.intersectsBox(sr)},intersectsPoint:(o,d)=>{let f=ar.distanceSqToPoint(o);if(f<s){let s=new u;ar.closestPointToPoint(o,s),s.applyMatrix4(i);let p=t.ray.origin.distanceTo(s);if(p<t.near||p>t.far||a&&p>=l)return;l=p,d=this.resolvePrimitiveIndex(d),c={distance:p,distanceToRay:Math.sqrt(f),point:s,index:r.index?r.index.getX(d):d,face:null,faceIndex:null,barycoord:null,object:e},a||n.push(c)}}}),a&&c&&n.push(c),n}};function ur(e,t,n,r,i,a,o){let{geometry:s}=n,{index:c}=s,l=s.attributes.position;for(let s=e,u=t+e;s<u;s++){let e=n.resolvePrimitiveIndex(s),t=c?c.array[e]:e;if(o.fromBufferAttribute(l,t),r(o,s,i,a))return!0}return!1}const J=/* @__PURE__ */ new x,Y=/* @__PURE__ */ new y,dr=/* @__PURE__ */ new y,fr=/* @__PURE__ */ new E,pr=/* @__PURE__ */ new s,X=/* @__PURE__ */ new u,mr=/* @__PURE__ */ new n,Z=/* @__PURE__ */ new p,hr={};var gr=class extends tt{constructor(e,t={}){t={precise:!1,includeInstances:!0,matrixWorld:Array.isArray(e)?new y:e.matrixWorld,targetLeafSize:1,...t},super();let n=/* @__PURE__ */ new Set;yr(e,n);let r=Array.from(n),i=Math.ceil(Math.log2(r.length)),a=(1<<i)-1;this.objects=r,this.idBits=i,this.idMask=a,this.primitiveBuffer=null,this.primitiveBufferStride=1,this.precise=t.precise,this.includeInstances=t.includeInstances,this.matrixWorld=t.matrixWorld,this.init(t)}getObjectFromId(e){let{idMask:t,objects:n}=this;return n[_r(e,t)]}getInstanceFromId(e){let{idMask:t,idBits:n}=this;return vr(e,n,t)}init(e){let{objects:t,idBits:n,matrixWorld:r}=this;dr.copy(r).invert(),this.primitiveBuffer=new Uint32Array(this._countPrimitives(t)),this._fillPrimitiveBuffer(t,n,this.primitiveBuffer),super.init(e)}refit(...e){dr.copy(this.matrixWorld).invert(),super.refit(...e)}writePrimitiveBounds(e,t,n){let{primitiveBuffer:r}=this;this._getPrimitiveBoundingBox(r[e],dr,fr);let{min:i,max:a}=fr;t[n+0]=i.x,t[n+1]=i.y,t[n+2]=i.z,t[n+3]=a.x,t[n+4]=a.y,t[n+5]=a.z}getRootRanges(){return[{offset:0,count:this.primitiveBuffer.length}]}shapecast(e){return super.shapecast({...e,intersectsPrimitive:e.intersectsObject,scratchPrimitive:null,iterate:xr})}raycast(e,t=[]){let{matrixWorld:n,includeInstances:r}=this,{firstHitOnly:i}=e,a=[];dr.copy(n).invert(),mr.copy(e.ray).applyMatrix4(dr);let o=1/0,s=null;return this.shapecast({boundsTraverseOrder:e=>e.distanceToPoint(mr.origin),intersectsBounds:t=>{if(i){if(!mr.intersectBox(t,X))return 0;let r;return t.containsPoint(mr.origin)?r=0:(X.applyMatrix4(n),r=e.ray.origin.distanceTo(X)),+(r<o)}return+!!mr.intersectsBox(t)},intersectsObject(n,c){if(n.visible){if(a.length=0,n.isInstancedMesh&&r)Z.geometry=n.geometry,Z.material=n.material,n.getMatrixAt(c,Z.matrixWorld),Z.matrixWorld.premultiply(n.matrixWorld),Z.raycast(e,a),a.forEach(e=>{e.object=n,e.instanceId=c}),Z.material=null;else if(n.isBatchedMesh&&r){if(!n.getVisibleAt(c))return;let t=n.getGeometryIdAt(c),r=n.getGeometryRangeAt(t,hr);J.index=n.geometry.index,J.attributes=n.geometry.attributes,J.setDrawRange(r.start,r.count),Z.geometry=J,Z.material=n.material,n.getMatrixAt(c,Z.matrixWorld),Z.matrixWorld.premultiply(n.matrixWorld),Z.raycast(e,a),a.forEach(e=>{e.object=n,e.batchId=c}),Z.material=null,J.index=null,J.attributes=null,J.setDrawRange(0,1/0)}else n.raycast(e,a);i?a.forEach(e=>{e.distance<o&&(o=e.distance,s=e)}):t.push(...a)}}}),i&&s&&t.push(s),t}_getPrimitiveBoundingBox(e,t,n){let{objects:r,idMask:i,idBits:a,precise:o,includeInstances:s}=this,c=_r(e,i),l=vr(e,a,i),u=r[c];if(!s&&(u.isInstancedMesh||u.isBatchedMesh))u.boundingBox||u.computeBoundingBox(),u.boundingSphere||u.computeBoundingSphere(),Y.copy(u.matrixWorld).premultiply(t),pr.copy(u.boundingSphere).applyMatrix4(Y),n.copy(u.boundingBox).applyMatrix4(Y),Sr(n,pr);else if(o){if(u.isInstancedMesh)u.getMatrixAt(l,Y),Y.premultiply(u.matrixWorld).premultiply(t),br(u.geometry,Y,n);else if(u.isBatchedMesh){let e=u.getGeometryIdAt(l),r=u.getGeometryRangeAt(e,hr);J.index=u.geometry.index,J.attributes=u.geometry.attributes,J.setDrawRange(r.start,r.count),u.getMatrixAt(l,Y),Y.premultiply(u.matrixWorld).premultiply(t),br(J,Y,n),J.attributes=null}else Y.copy(u.matrixWorld).premultiply(t),n.setFromObject(u,!0).applyMatrix4(t)}else if(u.isInstancedMesh)u.geometry.boundingBox||u.geometry.computeBoundingBox(),u.geometry.boundingSphere||u.geometry.computeBoundingSphere(),u.getMatrixAt(l,Y),Y.premultiply(u.matrixWorld).premultiply(t),pr.copy(u.geometry.boundingSphere).applyMatrix4(Y),n.copy(u.geometry.boundingBox).applyMatrix4(Y),Sr(n,pr);else if(u.isBatchedMesh){let e=u.getGeometryIdAt(l);u.getMatrixAt(l,Y),Y.premultiply(u.matrixWorld).premultiply(t),u.getBoundingSphereAt(e,pr).applyMatrix4(Y),u.getBoundingBoxAt(e,n).applyMatrix4(Y),Sr(n,pr)}else n.setFromObject(u,!1).applyMatrix4(t)}_countPrimitives(e){let{includeInstances:t}=this,n=0;return e.forEach(e=>{if(e.isInstancedMesh&&t)n+=e.count;else if(e.isBatchedMesh&&t){if(!(`instanceCount`in e))throw Error(`ObjectBVH: Three.js revision >= r169 is required to use BatchedMesh.`);n+=e.instanceCount}else n++}),n}_fillPrimitiveBuffer(e,t,n){let{includeInstances:r}=this,i=0;e.forEach((e,a)=>{if(e.isInstancedMesh&&r){let r=e.count;for(let e=0;e<r;e++)n[i]=e<<t|a,i++}else if(e.isBatchedMesh&&r){let{instanceCount:r,maxInstanceCount:o}=e,s=0,c=0;for(;s<r&&c<o;){try{e.getVisibleAt(c),n[i]=c<<t|a,s++,i++}catch{}c++}}else n[i]=a,i++})}};function _r(e,t){return e&t}function vr(e,t,n){return(e&~n)>>>t}function yr(e,t=/* @__PURE__ */ new Set){Array.isArray(e)?e.forEach(e=>yr(e,t)):e.traverse(e=>{(e.isMesh||e.isLine||e.isPoints)&&t.add(e)})}function br(e,t,n){n.makeEmpty();let r=e.drawRange,i=e.index,a=e.attributes.position,o=r.start,s=i?i.count:a.count,c=Math.min(s-o,r.count);for(let e=o,r=o+c;e<r;e++){let r=e;i&&(r=i.getX(r)),X.fromBufferAttribute(a,r).applyMatrix4(t),n.expandByPoint(X)}return n}function xr(e,t,n,r,i,a){let{primitiveBuffer:o,objects:s,idMask:c,idBits:l}=n;for(let n=e,u=t+e;n<u;n++){let e=o[n],t=_r(e,c),u=vr(e,l,c),d=s[t];if(r(d,u,i,a))return!0}return!1}function Sr(e,t){X.copy(t.center).addScalar(-t.radius),e.min.max(X),X.copy(t.center).addScalar(t.radius),e.max.min(X)}const Cr=/* @__PURE__ */ new u,wr=/* @__PURE__ */ new u,Tr=/* @__PURE__ */ new u,Q=/* @__PURE__ */ new n,Er=/* @__PURE__ */ new y,Dr=/* @__PURE__ */ new u,Or=/* @__PURE__ */ new u,kr=[`x`,`y`,`z`],Ar=/* @__PURE__ */ new o,jr=/* @__PURE__ */ new o,Mr=/* @__PURE__ */ new o,Nr=/* @__PURE__ */ new u,Pr=/* @__PURE__ */ new u,Fr=/* @__PURE__ */ new u;var Ir=class extends dt{get primitiveStride(){return 3}constructor(e,t={}){if(!e.isMesh)throw Error(`SkinnedMeshBVH: First argument must be a Mesh.`);super(e.geometry,{...t,[he]:!0}),this.mesh=e,t[he]||this.init(t)}writePrimitiveBounds(e,t,n){let{mesh:r,geometry:i}=this,a=this._indirectBuffer,o=i.index?i.index.array:null,s=(a?a[e]:e)*3,c=s+0,l=s+1,u=s+2;o&&(c=o[c],l=o[l],u=o[u]),r.getVertexPosition(c,Cr),r.getVertexPosition(l,wr),r.getVertexPosition(u,Tr);for(let e=0;e<3;e++){let r=kr[e],i=Cr[r],a=wr[r],o=Tr[r],s=i;a<s&&(s=a),o<s&&(s=o);let c=i;a>c&&(c=a),o>c&&(c=o),t[n+e]=s,t[n+e+3]=c}return t}shapecast(e){let t=new U;return super.shapecast({...e,intersectsPrimitive:e.intersectsTriangle,scratchPrimitive:t,iterate:Lr})}raycastObject3D(e,t,n=[]){let{material:r}=e;if(r===void 0)return;let{matrixWorld:i}=e,{firstHitOnly:a}=t;Er.copy(i).invert(),Q.copy(t.ray).applyMatrix4(Er);let s=null,l=1/0;return this.shapecast({boundsTraverseOrder:e=>e.distanceToPoint(Q.origin),intersectsBounds:e=>{if(a){if(!Q.intersectBox(e,Or))return 0;let n;return e.containsPoint(Q.origin)?n=0:(Or.applyMatrix4(i),n=t.ray.origin.distanceTo(Or)),+(n<l)}return+!!Q.intersectsBox(e)},intersectsTriangle:(d,f)=>{let p=null;if(p=r.side===0?Q.intersectTriangle(d.a,d.b,d.c,!0,Dr):r.side===1?Q.intersectTriangle(d.c,d.b,d.a,!0,Dr):Q.intersectTriangle(d.a,d.b,d.c,!1,Dr),!p)return;p=p.clone().applyMatrix4(i);let m=t.ray.origin.distanceTo(p);if(m>=t.near&&m<=t.far){if(a&&m>=l)return;let{geometry:t}=this,{index:r}=t,i=this.resolvePrimitiveIndex(f),h=i*3,g=h+0,_=h+1,v=h+2;r&&(g=r.array[g],_=r.array[_],v=r.array[v]);let y={distance:m,point:p.clone(),object:e,uv:null,uv1:null,normal:null,face:{a:g,b:_,c:v,normal:c.getNormal(d.a,d.b,d.c,new u),materialIndex:0},faceIndex:i};{let e=new u;c.getBarycoord(Dr,d.a,d.b,d.c,e),y.barycoord=e}let b=t.attributes.uv,x=t.attributes.uv1,S=t.attributes.normal;b&&(Ar.fromBufferAttribute(b,g),jr.fromBufferAttribute(b,_),Mr.fromBufferAttribute(b,v),y.uv=new o,c.getInterpolation(Dr,d.a,d.b,d.c,Ar,jr,Mr,y.uv)),x&&(Ar.fromBufferAttribute(x,g),jr.fromBufferAttribute(x,_),Mr.fromBufferAttribute(x,v),y.uv1=new o,c.getInterpolation(Dr,d.a,d.b,d.c,Ar,jr,Mr,y.uv1)),S&&(Nr.fromBufferAttribute(S,g),Pr.fromBufferAttribute(S,_),Fr.fromBufferAttribute(S,v),y.normal=new u,c.getInterpolation(Dr,d.a,d.b,d.c,Nr,Pr,Fr,y.normal),y.normal.dot(Q.direction)>0&&y.normal.multiplyScalar(-1)),l=y.distance,s=y,a||n.push(y)}}}),a&&s&&n.push(s),n}};function Lr(e,t,n,r,i,a,o){let{mesh:s,geometry:c}=n,l=c.index?c.index.array:null;for(let c=e,u=t+e;c<u;c++){let e=n.resolvePrimitiveIndex(c),t=3*e+0,u=3*e+1,d=3*e+2;if(l&&(t=l[t],u=l[u],d=l[d]),s.getVertexPosition(t,o.a),s.getVertexPosition(u,o.b),s.getVertexPosition(d,o.c),o.needsUpdate=!0,r(o,c,i,a))return!0}return!1}const Rr=/* @__PURE__ */ new E,zr=/* @__PURE__ */ new y,Br=/* @__PURE__ */ new u;var Vr=class extends h{get isMesh(){return!this.displayEdges}get isLineSegments(){return this.displayEdges}get isLine(){return this.displayEdges}getVertexPosition(...e){return p.prototype.getVertexPosition.call(this,...e)}constructor(e,t,n=10,r=0){super(),this.material=t,this.geometry=new x,this.name=`BVHRootHelper`,this.depth=n,this.displayParents=!1,this.bvh=e,this.displayEdges=!0,this._group=r}raycast(){}intersectsFrustum(e){return e.intersectsObject(this)}update(){let e=this.bvh;this.geometry.dispose(),this.visible=!1,e&&(this.geometry=this.getGeometry(e),this.visible=!0)}getGeometry(e){let t=this._group,n=null;if(t!==-1)n=this.getBVHBoundPositions(e,t);else{let t=e._roots.map((t,n)=>this.getBVHBoundPositions(e,n)),r=t.reduce((e,t)=>e+t.length,0);n=new Float32Array(r);let i=0;t.forEach(e=>{n.set(e,i),i+=e.length})}let r=this.getBVHBoundIndices(n),i=new x;return i.setIndex(new D(r,1,!1)),i.setAttribute(`position`,new D(n,3,!1)),i}getBVHBoundIndices(e){let t=e.length/24,n,r;r=this.displayEdges?new Uint8Array([0,4,1,5,2,6,3,7,0,2,1,3,4,6,5,7,0,1,2,3,4,5,6,7]):new Uint8Array([0,1,2,2,1,3,4,6,5,6,7,5,1,4,5,0,4,1,2,3,6,3,7,6,0,2,4,2,6,4,1,5,3,3,5,7]),n=e.length>65535?new Uint32Array(r.length*t):new Uint16Array(r.length*t);let i=r.length;for(let e=0;e<t;e++){let t=e*8,a=e*i;for(let e=0;e<i;e++)n[a+e]=t+r[e]}return n}getBVHBoundPositions(e,t=0,n=null){let r=this.depth-1,i=this.displayParents,a=0;e.traverse((e,t,n)=>{if(O(0,n,Rr),Rr.isEmpty())return!0;if(e>=r||t)return a++,!0;i&&a++},t);let o=0,s=new Float32Array(24*a);return e.traverse((e,t,a)=>{if(O(0,a,Rr),Rr.isEmpty())return!0;let c=e>=r||t;if(c||i){let{min:e,max:t}=Rr;for(let r=-1;r<=1;r+=2){let i=r<0?e.x:t.x;for(let r=-1;r<=1;r+=2){let a=r<0?e.y:t.y;for(let r=-1;r<=1;r+=2){let c=r<0?e.z:t.z;Br.set(i,a,c),n&&Br.applyMatrix4(n),Br.toArray(s,o),o+=3}}}return c}},t),s}},Hr=class e extends g{get color(){return this.edgeMaterial.color}get opacity(){return this.edgeMaterial.opacity}set opacity(e){this.edgeMaterial.opacity=e,this.meshMaterial.opacity=e}get objectIndex(){return console.warn(`BVHHelper: "objectIndex" has been renamed "instanceId".`),this.instanceId}set objectIndex(e){console.warn(`BVHHelper: "objectIndex" has been renamed "instanceId".`),this.instanceId=e}constructor(e=null,t=null,n=10){e instanceof Gn&&(n=t||10,t=e,e=null),typeof t==`number`&&(n=t,t=null),super(),this.name=`BVHHelper`,this.depth=n,this.mesh=e,this.bvh=t,this.displayParents=!1,this.displayEdges=!0,this.instanceId=0,this._roots=[];let r=new v({color:65416,transparent:!0,opacity:.3,depthWrite:!1}),i=new ae({color:65416,transparent:!0,opacity:.3,depthWrite:!1});i.color=r.color,this.edgeMaterial=r,this.meshMaterial=i,this.update()}update(){let e=this.mesh,t=this.instanceId,n=this.bvh||e.boundsTree||e.geometry&&e.geometry.boundsTree||null;if(e&&e.isBatchedMesh&&e.boundsTrees&&!n&&t>=0){let r=e._drawInfo[t];r&&(n=e.boundsTrees[r.geometryIndex]||n)}let r=n?n._roots.length:0;for(;this._roots.length>r;){let e=this._roots.pop();e.geometry.dispose(),this.remove(e)}for(let e=0;e<r;e++){let{depth:t,edgeMaterial:r,meshMaterial:i,displayParents:a,displayEdges:o}=this;if(e>=this._roots.length){let i=new Vr(n,r,t,e);this.add(i),this._roots.push(i)}let s=this._roots[e];s.bvh=n,s.depth=t,s.displayParents=a,s.displayEdges=o,s.material=o?r:i,s.update()}}updateMatrixWorld(...e){let t=this.mesh,n=this.parent,r=this.instanceId;t!==null&&(t.updateWorldMatrix(!0,!1),n?this.matrix.copy(n.matrixWorld).invert().multiply(t.matrixWorld):this.matrix.copy(t.matrixWorld),(t.isInstancedMesh||t.isBatchedMesh)&&r>=0&&(t.getMatrixAt(r,zr),this.matrix.multiply(zr)),this.matrix.decompose(this.position,this.quaternion,this.scale)),super.updateMatrixWorld(...e)}copy(e){this.depth=e.depth,this.mesh=e.mesh,this.bvh=e.bvh,this.opacity=e.opacity,this.color.copy(e.color)}clone(){return new e().copy(this)}dispose(){this.edgeMaterial.dispose(),this.meshMaterial.dispose();let e=this.children;for(let t=0,n=e.length;t<n;t++)e[t].geometry.dispose()}},Ur=class extends Hr{constructor(...e){console.warn(`MeshBVHHelper: Class has been deprecated. Use BVHHelper instead.`),super(...e)}};const Wr=/* @__PURE__ */ new E,Gr=/* @__PURE__ */ new E;function Kr(e){switch(typeof e){case`number`:return 8;case`string`:return e.length*2;case`boolean`:return 4;default:return 0}}function qr(e){return/(Uint|Int|Float)(8|16|32)Array/.test(e.constructor.name)}function Jr(e,t){let n={nodeCount:0,leafNodeCount:0,depth:{min:1/0,max:-1/0},primitives:{min:1/0,max:-1/0},splits:[0,0,0],surfaceAreaScore:0};return e.traverse((e,t,r,i,a)=>{let o=r[3]-r[0],s=r[4]-r[1],c=r[5]-r[2],l=2*(o*s+s*c+c*o);n.nodeCount++,t?(n.leafNodeCount++,n.depth.min=Math.min(e,n.depth.min),n.depth.max=Math.max(e,n.depth.max),n.primitives.min=Math.min(a,n.primitives.min),n.primitives.max=Math.max(a,n.primitives.max),n.surfaceAreaScore+=l*fe*a):(n.splits[i]++,n.surfaceAreaScore+=l*1)},t),n.primitives.min===1/0&&(n.primitives.min=0,n.primitives.max=0),n.depth.min===1/0&&(n.depth.min=0,n.depth.max=0),n}function Yr(e){return e._roots.map((t,n)=>Jr(e,n))}function Xr(e){let t=/* @__PURE__ */ new Set,n=[e],r=0;for(;n.length;){let e=n.pop();if(!t.has(e)){t.add(e);for(let t in e){if(!Object.hasOwn(e,t))continue;r+=Kr(t);let i=e[t];i&&(typeof i==`object`||typeof i==`function`)?qr(i)||nt()&&i instanceof SharedArrayBuffer||i instanceof ArrayBuffer?r+=i.byteLength:n.push(i):r+=Kr(i)}}}return r}function Zr(e){let t=[],n=/* @__PURE__ */ new Float32Array(6),r=!0;return e.traverse((i,a,o,s,c)=>{t[i]={depth:i,isLeaf:a,boundingData:o,offset:s,count:c},O(0,o,Wr);let l=t[i-1];if(a){e.writePrimitiveRangeBounds(s,c,n,0),Gr.min.set(n[0],n[1],n[2]),Gr.max.set(n[3],n[4],n[5]);let t=Wr.containsBox(Gr);console.assert(t,`Leaf bounds does not fully contain primitives.`),r&&=t}if(l){O(0,l.boundingData,Gr);let e=Gr.containsBox(Wr);console.assert(e,`Parent bounds does not fully contain child.`),r&&=e}}),r}function Qr(e){let t=[];return e.traverse((e,n,r,i,a)=>{let o={bounds:O(0,r,new E)};n?(o.count=a,o.offset=i):(o.left=null,o.right=null),t[e]=o;let s=t[e-1];s&&(s.left===null?s.left=o:s.right=o)}),t[0]}const $r={Mesh:p.prototype.raycast,Line:ie.prototype.raycast,LineSegments:T.prototype.raycast,LineLoop:te.prototype.raycast,Points:d.prototype.raycast,BatchedMesh:re.prototype.raycast},$=/* @__PURE__ */ new p,ei=[];function ti(e,t){if(this.isBatchedMesh)ni.call(this,e,t);else{let{geometry:n}=this;if(n.boundsTree)n.boundsTree.raycastObject3D(this,e,t);else{let n;if(this instanceof p)n=$r.Mesh;else if(this instanceof T)n=$r.LineSegments;else if(this instanceof te)n=$r.LineLoop;else if(this instanceof ie)n=$r.Line;else if(this instanceof d)n=$r.Points;else throw Error(`BVH: Fallback raycast function not found.`);n.call(this,e,t)}}}function ni(e,t){if(this.boundsTrees){let n=this.boundsTrees,r=this._drawInfo||this._instanceInfo,i=this._drawRanges||this._geometryInfo,a=this.matrixWorld;$.material=this.material,$.geometry=this.geometry;let o=$.geometry.boundsTree,c=$.geometry.drawRange;$.geometry.boundingSphere===null&&($.geometry.boundingSphere=new s);for(let o=0,s=r.length;o<s;o++){if(!this.getVisibleAt(o))continue;let s=r[o].geometryIndex;if($.geometry.boundsTree=n[s],this.getMatrixAt(o,$.matrixWorld).premultiply(a),!$.geometry.boundsTree){this.getBoundingBoxAt(s,$.geometry.boundingBox),this.getBoundingSphereAt(s,$.geometry.boundingSphere);let e=i[s];$.geometry.setDrawRange(e.start,e.count)}$.raycast(e,ei);for(let e=0,n=ei.length;e<n;e++){let n=ei[e];n.object=this,n.batchId=o,t.push(n)}ei.length=0}$.geometry.boundsTree=o,$.geometry.drawRange=c,$.material=null,$.geometry=null}else $r.BatchedMesh.call(this,e,t)}function ri(e={}){let{type:t=Gn}=e;return this.boundsTree=new t(this,e),this.boundsTree}function ii(){this.boundsTree=null}function ai(e=-1,t={}){t={...t,range:null};let n=this._drawRanges||this._geometryInfo,r=this._geometryCount;this.boundsTrees||=Array(r).fill(null);let i=this.boundsTrees;for(;i.length<r;)i.push(null);if(e<0){for(let e=0;e<r;e++)t.range=n[e],i[e]=new Gn(this.geometry,t);return i}return e<n.length&&(t.range=n[e],i[e]=new Gn(this.geometry,t)),i[e]||null}function oi(e=-1){e<0?this.boundsTrees.fill(null):e<this.boundsTrees.length&&(this.boundsTrees[e]=null)}function si(e){switch(e){case 1:return`R`;case 2:return`RG`;case 3:return`RGBA`;case 4:return`RGBA`}throw Error()}function ci(e){switch(e){case 1:return C;case 2:return f;case 3:return t;case 4:return t}}function li(t){switch(t){case 1:return e;case 2:return r;case 3:return oe;case 4:return oe}}var ui=class extends ee{constructor(){super(),this.minFilter=ce,this.magFilter=ce,this.generateMipmaps=!1,this.overrideItemSize=null,this._forcedType=null}updateFrom(e){let t=this.overrideItemSize,n=e.itemSize,r=e.count;if(t!==null){if(n*r%t!==0)throw Error(`VertexAttributeTexture: overrideItemSize must divide evenly into buffer length.`);e.itemSize=t,e.count=r*n/t}let o=e.itemSize,s=e.count,c=e.normalized,u=e.array.constructor,d=u.BYTES_PER_ELEMENT,f=this._forcedType,p=o;if(f===null)switch(u){case Float32Array:f=ne;break;case Uint8Array:case Uint16Array:case Uint32Array:f=i;break;case Int8Array:case Int16Array:case Int32Array:f=w}let h,g,_,v,y=si(o);switch(f){case ne:_=1,g=ci(o),c&&d===1?(v=u,y+=`8`,u===Uint8Array?h=l:(h=m,y+=`_SNORM`)):(v=Float32Array,y+=`32F`,h=ne);break;case w:y+=d*8+`I`,_=c?2**(u.BYTES_PER_ELEMENT*8-1):1,g=li(o),d===1?(v=Int8Array,h=m):d===2?(v=Int16Array,h=S):(v=Int32Array,h=w);break;case i:y+=d*8+`UI`,_=c?2**(u.BYTES_PER_ELEMENT*8-1):1,g=li(o),d===1?(v=Uint8Array,h=l):d===2?(v=Uint16Array,h=a):(v=Uint32Array,h=i)}p===3&&(g===1023||g===1033)&&(p=4);let b=Math.ceil(Math.sqrt(s))||1,x=p*b*b,C=new v(x),T=e.normalized;e.normalized=!1;for(let t=0;t<s;t++){let n=p*t;C[n]=e.getX(t)/_,o>=2&&(C[n+1]=e.getY(t)/_),o>=3&&(C[n+2]=e.getZ(t)/_,p===4&&(C[n+3]=1)),o>=4&&(C[n+3]=e.getW(t)/_)}e.normalized=T,this.internalFormat=y,this.format=g,this.type=h,this.image.width=b,this.image.height=b,this.image.data=C,this.needsUpdate=!0,this.dispose(),e.itemSize=n,e.count=r}},di=class extends ui{constructor(){super(),this._forcedType=i}},fi=class extends ui{constructor(){super(),this._forcedType=w}},pi=class extends ui{constructor(){super(),this._forcedType=ne}},mi=class{constructor(){this.index=new di,this.position=new pi,this.bvhBounds=new ee,this.bvhContents=new ee,this._cachedIndexAttr=null,this.index.overrideItemSize=3}updateFrom(e){let{geometry:t}=e;if(gi(e,this.bvhBounds,this.bvhContents),this.position.updateFrom(t.attributes.position),e.indirect){let n=e._indirectBuffer;if(this._cachedIndexAttr===null||this._cachedIndexAttr.count!==n.length){if(t.index)this._cachedIndexAttr=t.index.clone();else{let e=at(rt(t));this._cachedIndexAttr=new D(e,1,!1)}}hi(t,n,this._cachedIndexAttr),this.index.updateFrom(this._cachedIndexAttr)}else this.index.updateFrom(t.index)}dispose(){let{index:e,position:t,bvhBounds:n,bvhContents:r}=this;e&&e.dispose(),t&&t.dispose(),n&&n.dispose(),r&&r.dispose()}};function hi(e,t,n){let r=n.array,i=e.index?e.index.array:null;for(let e=0,n=t.length;e<n;e++){let n=3*e,a=3*t[e];for(let e=0;e<3;e++)r[n+e]=i?i[a+e]:a+e}}function gi(e,n,a){let o=e._roots;if(o.length!==1)throw Error(`MeshBVHUniformStruct: Multi-root BVHs not supported.`);let s=o[0],c=new Uint16Array(s),l=new Uint32Array(s),u=new Float32Array(s),d=s.byteLength/32,f=2*Math.ceil(Math.sqrt(d/2)),p=new Float32Array(4*f*f),m=Math.ceil(Math.sqrt(d)),h=new Uint32Array(2*m*m);for(let e=0;e<d;e++){let t=e*32/4,n=t*2,r=P(t);for(let t=0;t<3;t++)p[8*e+0+t]=u[r+0+t],p[8*e+4+t]=u[r+3+t];if(k(n,c)){let r=j(n,c),i=A(t,l),a=-65536|r;h[e*2+0]=a,h[e*2+1]=i}else{let n=l[t+6],r=be(t,l);h[e*2+0]=r,h[e*2+1]=n}}n.image.data=p,n.image.width=f,n.image.height=f,n.format=t,n.type=ne,n.internalFormat=`RGBA32F`,n.minFilter=ce,n.magFilter=ce,n.generateMipmaps=!1,n.needsUpdate=!0,n.dispose(),a.image.data=h,a.image.width=m,a.image.height=m,a.format=r,a.type=i,a.internalFormat=`RG32UI`,a.minFilter=ce,a.magFilter=ce,a.generateMipmaps=!1,a.needsUpdate=!0,a.dispose()}const _i=/*@__PURE__*/ new u,vi=/*@__PURE__*/ new u,yi=/*@__PURE__*/ new u,bi=/*@__PURE__*/ new le,xi=/*@__PURE__*/ new u,Si=/*@__PURE__*/ new u,Ci=/*@__PURE__*/ new le,wi=/*@__PURE__*/ new le,Ti=/*@__PURE__*/ new y,Ei=/*@__PURE__*/ new y;function Di(e,t){if(!e&&!t)return;let n=e.count===t.count,r=e.normalized===t.normalized,i=e.array.constructor===t.array.constructor,a=e.itemSize===t.itemSize;if(!n||!r||!i||!a)throw Error()}function Oi(e,t=null){let n=e.array.constructor,r=e.normalized,i=e.itemSize,a=t===null?e.count:t;return new D(new n(i*a),i,r)}function ki(e,t,n=0){if(e.isInterleavedBufferAttribute){let r=e.itemSize;for(let i=0,a=e.count;i<a;i++){let a=i+n;t.setX(a,e.getX(i)),r>=2&&t.setY(a,e.getY(i)),r>=3&&t.setZ(a,e.getZ(i)),r>=4&&t.setW(a,e.getW(i))}}else{let r=t.array,i=r.constructor,a=r.BYTES_PER_ELEMENT*e.itemSize*n;new i(r.buffer,a,e.array.length).set(e.array)}}function Ai(e,t,n){let r=e.elements,i=t.elements;for(let e=0,t=i.length;e<t;e++)r[e]+=i[e]*n}function ji(e,t,n){let r=e.skeleton,i=e.geometry,a=r.bones,o=r.boneInverses;Ci.fromBufferAttribute(i.attributes.skinIndex,t),wi.fromBufferAttribute(i.attributes.skinWeight,t),Ti.elements.fill(0);for(let e=0;e<4;e++){let t=wi.getComponent(e);if(t!==0){let n=Ci.getComponent(e);Ei.multiplyMatrices(a[n].matrixWorld,o[n]),Ai(Ti,Ei,t)}}return Ti.multiply(e.bindMatrix).premultiply(e.bindMatrixInverse),n.transformDirection(Ti),n}function Mi(e,t,n,r,i){xi.set(0,0,0);for(let a=0,o=e.length;a<o;a++){let o=t[a],s=e[a];o!==0&&(Si.fromBufferAttribute(s,r),n?xi.addScaledVector(Si,o):xi.addScaledVector(Si.sub(i),o))}i.add(xi)}function Ni(e,t={useGroups:!1,updateIndex:!1,skipAttributes:[]},n=new x){let r=e[0].index!==null,{useGroups:i=!1,updateIndex:a=!1,skipAttributes:o=[]}=t,s=new Set(Object.keys(e[0].attributes)),c={},l=0;n.clearGroups();for(let t=0;t<e.length;++t){let a=e[t],o=0;if(r!==(a.index!==null))throw Error(`StaticGeometryGenerator: All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`);for(let e in a.attributes){if(!s.has(e))throw Error(`StaticGeometryGenerator: All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`);c[e]===void 0&&(c[e]=[]),c[e].push(a.attributes[e]),o++}if(o!==s.size)throw Error(`StaticGeometryGenerator: Make sure all geometries have the same number of attributes.`);if(i){let e;if(r)e=a.index.count;else if(a.attributes.position!==void 0)e=a.attributes.position.count;else throw Error(`StaticGeometryGenerator: The geometry must have either an index or a position attribute`);n.addGroup(l,e,t),l+=e}}if(r){let t=!1;if(!n.index){let r=0;for(let t=0;t<e.length;++t)r+=e[t].index.count;n.setIndex(new D(new Uint32Array(r),1,!1)),t=!0}if(a||t){let t=n.index,r=0,i=0;for(let n=0;n<e.length;++n){let a=e[n],s=a.index;if(o[n]!==!0)for(let e=0;e<s.count;++e)t.setX(r,s.getX(e)+i),r++;i+=a.attributes.position.count}}}for(let e in c){let t=c[e];if(!(e in n.attributes)){let r=0;for(let e in t)r+=t[e].count;n.setAttribute(e,Oi(c[e][0],r))}let r=n.attributes[e],i=0;for(let e=0,n=t.length;e<n;e++){let n=t[e];o[e]!==!0&&ki(n,r,i),i+=n.count}}return n}function Pi(e,t){if(e===null||t===null)return e===t;if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function Fi(e){let{index:t,attributes:n}=e;if(t)for(let e=0,n=t.count;e<n;e+=3){let n=t.getX(e),r=t.getX(e+2);t.setX(e,r),t.setX(e+2,n)}else for(let e in n){let t=n[e],r=t.itemSize;for(let e=0,n=t.count;e<n;e+=3)for(let n=0;n<r;n++){let r=t.getComponent(e,n),i=t.getComponent(e+2,n);t.setComponent(e,n,i),t.setComponent(e+2,n,r)}}return e}var Ii=class{constructor(e){this.matrixWorld=new y,this.geometryHash=null,this.boneMatrices=null,this.primitiveCount=-1,this.mesh=e,this.update()}update(){let e=this.mesh,t=e.geometry,n=e.skeleton,r=(t.index?t.index.count:t.attributes.position.count)/3;if(this.matrixWorld.copy(e.matrixWorld),this.geometryHash=t.attributes.position.version,this.primitiveCount=r,n){n.boneTexture||n.computeBoneTexture(),n.update();let e=n.boneMatrices;!this.boneMatrices||this.boneMatrices.length!==e.length?this.boneMatrices=e.slice():this.boneMatrices.set(e)}else this.boneMatrices=null}didChange(){let e=this.mesh,t=e.geometry,n=(t.index?t.index.count:t.attributes.position.count)/3;return!(this.matrixWorld.equals(e.matrixWorld)&&this.geometryHash===t.attributes.position.version&&Pi(e.skeleton&&e.skeleton.boneMatrices||null,this.boneMatrices)&&this.primitiveCount===n)}},Li=class{constructor(e){Array.isArray(e)||(e=[e]);let t=[];e.forEach(e=>{e.traverseVisible(e=>{e.isMesh&&t.push(e)})}),this.meshes=t,this.useGroups=!0,this.applyWorldTransforms=!0,this.attributes=[`position`,`normal`,`color`,`tangent`,`uv`,`uv2`],this._intermediateGeometry=Array(t.length).fill().map(()=>new x),this._diffMap=/* @__PURE__ */ new WeakMap}getMaterials(){let e=[];return this.meshes.forEach(t=>{Array.isArray(t.material)?e.push(...t.material):e.push(t.material)}),e}generate(e=new x){let t=[],{meshes:n,useGroups:r,_intermediateGeometry:i,_diffMap:a}=this;for(let e=0,r=n.length;e<r;e++){let r=n[e],o=i[e],s=a.get(r);!s||s.didChange(r)?(this._convertToStaticGeometry(r,o),t.push(!1),s?s.update():a.set(r,new Ii(r))):t.push(!0)}if(i.length===0){e.setIndex(null);let t=e.attributes;for(let n in t)e.deleteAttribute(n);for(let t in this.attributes)e.setAttribute(this.attributes[t],new D(/* @__PURE__ */ new Float32Array,4,!1))}else Ni(i,{useGroups:r,skipAttributes:t},e);for(let t in e.attributes)e.attributes[t].needsUpdate=!0;return e}_convertToStaticGeometry(e,t=new x){let n=e.geometry,r=this.applyWorldTransforms,i=this.attributes.includes(`normal`),a=this.attributes.includes(`tangent`),o=n.attributes,s=t.attributes;!t.index&&n.index&&(t.index=n.index.clone()),s.position||t.setAttribute(`position`,Oi(o.position)),i&&!s.normal&&o.normal&&t.setAttribute(`normal`,Oi(o.normal)),a&&!s.tangent&&o.tangent&&t.setAttribute(`tangent`,Oi(o.tangent)),Di(n.index,t.index),Di(o.position,s.position),i&&Di(o.normal,s.normal),a&&Di(o.tangent,s.tangent);let c=o.position,l=i?o.normal:null,u=a?o.tangent:null,d=n.morphAttributes.position,f=n.morphAttributes.normal,p=n.morphAttributes.tangent,m=n.morphTargetsRelative,h=e.morphTargetInfluences,g=new b;g.getNormalMatrix(e.matrixWorld),n.index&&t.index.array.set(n.index.array);for(let t=0,n=o.position.count;t<n;t++)_i.fromBufferAttribute(c,t),l&&vi.fromBufferAttribute(l,t),u&&(bi.fromBufferAttribute(u,t),yi.fromBufferAttribute(u,t)),h&&(d&&Mi(d,h,m,t,_i),f&&Mi(f,h,m,t,vi),p&&Mi(p,h,m,t,yi)),e.isSkinnedMesh&&(e.applyBoneTransform(t,_i),l&&ji(e,t,vi),u&&ji(e,t,yi)),r&&_i.applyMatrix4(e.matrixWorld),s.position.setXYZ(t,_i.x,_i.y,_i.z),l&&(r&&vi.applyNormalMatrix(g),s.normal.setXYZ(t,vi.x,vi.y,vi.z)),u&&(r&&yi.transformDirection(e.matrixWorld),s.tangent.setXYZW(t,yi.x,yi.y,yi.z,bi.w));for(let e in this.attributes){let n=this.attributes[e];n!==`position`&&n!==`tangent`&&n!==`normal`&&n in o&&(s[n]||t.setAttribute(n,Oi(o[n])),Di(o[n],s[n]),ki(o[n],s[n]))}return e.matrixWorld.determinant()<0&&Fi(t),t}};const Ri=`

// A stack of uint32 indices can can store the indices for
// a perfectly balanced tree with a depth up to 31. Lower stack
// depth gets higher performance.
//
// However not all trees are balanced. Best value to set this to
// is the trees max depth.
#ifndef BVH_STACK_DEPTH
#define BVH_STACK_DEPTH 60
#endif

#ifndef INFINITY
#define INFINITY 1e20
#endif

// Utilities
uvec4 uTexelFetch1D( usampler2D tex, uint index ) {

	uint width = uint( textureSize( tex, 0 ).x );
	uvec2 uv;
	uv.x = index % width;
	uv.y = index / width;

	return texelFetch( tex, ivec2( uv ), 0 );

}

ivec4 iTexelFetch1D( isampler2D tex, uint index ) {

	uint width = uint( textureSize( tex, 0 ).x );
	uvec2 uv;
	uv.x = index % width;
	uv.y = index / width;

	return texelFetch( tex, ivec2( uv ), 0 );

}

vec4 texelFetch1D( sampler2D tex, uint index ) {

	uint width = uint( textureSize( tex, 0 ).x );
	uvec2 uv;
	uv.x = index % width;
	uv.y = index / width;

	return texelFetch( tex, ivec2( uv ), 0 );

}

vec4 textureSampleBarycoord( sampler2D tex, vec3 barycoord, uvec3 faceIndices ) {

	return
		barycoord.x * texelFetch1D( tex, faceIndices.x ) +
		barycoord.y * texelFetch1D( tex, faceIndices.y ) +
		barycoord.z * texelFetch1D( tex, faceIndices.z );

}

void ndcToCameraRay(
	vec2 coord, mat4 cameraWorld, mat4 invProjectionMatrix,
	out vec3 rayOrigin, out vec3 rayDirection
) {

	// get camera look direction and near plane for camera clipping
	vec4 lookDirection = cameraWorld * vec4( 0.0, 0.0, - 1.0, 0.0 );
	vec4 nearVector = invProjectionMatrix * vec4( 0.0, 0.0, - 1.0, 1.0 );
	float near = abs( nearVector.z / nearVector.w );

	// get the camera direction and position from camera matrices
	vec4 origin = cameraWorld * vec4( 0.0, 0.0, 0.0, 1.0 );
	vec4 direction = invProjectionMatrix * vec4( coord, 0.5, 1.0 );
	direction /= direction.w;
	direction = cameraWorld * direction - origin;

	// slide the origin along the ray until it sits at the near clip plane position
	origin.xyz += direction.xyz * near / dot( direction, lookDirection );

	rayOrigin = origin.xyz;
	rayDirection = direction.xyz;

}
`,zi=`

float dot2( vec3 v ) {

	return dot( v, v );

}

// implementation from https://www.shadertoy.com/view/ttfGWl, though method 2 has been removed
// and is now available at this fork: https://www.shadertoy.com/view/WlB3zW
vec3 closestPointToTriangle( vec3 p, vec3 v0, vec3 v1, vec3 v2, out vec3 barycoord ) {

    vec3 v10 = v1 - v0;
    vec3 v21 = v2 - v1;
    vec3 v02 = v0 - v2;

	vec3 p0 = p - v0;
	vec3 p1 = p - v1;
	vec3 p2 = p - v2;

    vec3 nor = cross( v10, v02 );

    // method 2, in barycentric space
    vec3  q = cross( nor, p0 );
    float d = 1.0 / dot2( nor );
    float u = d * dot( q, v02 );
    float v = d * dot( q, v10 );
    float w = 1.0 - u - v;

	if( u < 0.0 ) {

		w = clamp( dot( p2, v02 ) / dot2( v02 ), 0.0, 1.0 );
		u = 0.0;
		v = 1.0 - w;

	} else if( v < 0.0 ) {

		u = clamp( dot( p0, v10 ) / dot2( v10 ), 0.0, 1.0 );
		v = 0.0;
		w = 1.0 - u;

	} else if( w < 0.0 ) {

		v = clamp( dot( p1, v21 ) / dot2( v21 ), 0.0, 1.0 );
		w = 0.0;
		u = 1.0 - v;

	}

	// output the barycoord in v0, v1, v2 weight order
	barycoord = vec3( w, u, v );
    return u * v1 + v * v2 + w * v0;

}

float distanceToTriangles(
	// geometry info and triangle range
	sampler2D positionAttr, usampler2D indexAttr, uint offset, uint count,

	// point and cut off range
	vec3 point, float closestDistanceSquared,

	// outputs
	inout uvec4 faceIndices, inout vec3 faceNormal, inout vec3 barycoord, inout float side, inout vec3 outPoint
) {

	bool found = false;
	vec3 localBarycoord;
	for ( uint i = offset, l = offset + count; i < l; i ++ ) {

		uvec3 indices = uTexelFetch1D( indexAttr, i ).xyz;
		vec3 a = texelFetch1D( positionAttr, indices.x ).rgb;
		vec3 b = texelFetch1D( positionAttr, indices.y ).rgb;
		vec3 c = texelFetch1D( positionAttr, indices.z ).rgb;

		// get the closest point and barycoord
		vec3 closestPoint = closestPointToTriangle( point, a, b, c, localBarycoord );
		vec3 delta = point - closestPoint;
		float sqDist = dot2( delta );
		if ( sqDist < closestDistanceSquared ) {

			// set the output results
			closestDistanceSquared = sqDist;
			faceIndices = uvec4( indices.xyz, i );
			faceNormal = normalize( cross( a - b, b - c ) );
			barycoord = localBarycoord;
			outPoint = closestPoint;
			side = sign( dot( faceNormal, delta ) );

		}

	}

	return closestDistanceSquared;

}

float distanceSqToBounds( vec3 point, vec3 boundsMin, vec3 boundsMax ) {

	vec3 clampedPoint = clamp( point, boundsMin, boundsMax );
	vec3 delta = point - clampedPoint;
	return dot( delta, delta );

}

float distanceSqToBVHNodeBoundsPoint( vec3 point, sampler2D bvhBounds, uint currNodeIndex ) {

	uint cni2 = currNodeIndex * 2u;
	vec3 boundsMin = texelFetch1D( bvhBounds, cni2 ).xyz;
	vec3 boundsMax = texelFetch1D( bvhBounds, cni2 + 1u ).xyz;
	return distanceSqToBounds( point, boundsMin, boundsMax );

}

// use a macro to hide the fact that we need to expand the struct into separate fields
#define	bvhClosestPointToPoint(		bvh,		point, maxDistance, faceIndices, faceNormal, barycoord, side, outPoint	)	_bvhClosestPointToPoint(		bvh.position, bvh.index, bvh.bvhBounds, bvh.bvhContents,		point, maxDistance, faceIndices, faceNormal, barycoord, side, outPoint	)

float _bvhClosestPointToPoint(
	// bvh info
	sampler2D bvh_position, usampler2D bvh_index, sampler2D bvh_bvhBounds, usampler2D bvh_bvhContents,

	// point to check
	vec3 point, float maxDistance,

	// output variables
	inout uvec4 faceIndices, inout vec3 faceNormal, inout vec3 barycoord,
	inout float side, inout vec3 outPoint
 ) {

	// stack needs to be twice as long as the deepest tree we expect because
	// we push both the left and right child onto the stack every traversal
	int pointer = 0;
	uint stack[ BVH_STACK_DEPTH ];
	stack[ 0 ] = 0u;

	float closestDistanceSquared = maxDistance * maxDistance;
	bool found = false;
	while ( pointer > - 1 && pointer < BVH_STACK_DEPTH ) {

		uint currNodeIndex = stack[ pointer ];
		pointer --;

		// check if we intersect the current bounds
		float boundsHitDistance = distanceSqToBVHNodeBoundsPoint( point, bvh_bvhBounds, currNodeIndex );
		if ( boundsHitDistance > closestDistanceSquared ) {

			continue;

		}

		uvec2 boundsInfo = uTexelFetch1D( bvh_bvhContents, currNodeIndex ).xy;
		bool isLeaf = bool( boundsInfo.x & 0xffff0000u );
		if ( isLeaf ) {

			uint count = boundsInfo.x & 0x0000ffffu;
			uint offset = boundsInfo.y;
			closestDistanceSquared = distanceToTriangles(
				bvh_position, bvh_index, offset, count, point, closestDistanceSquared,

				// outputs
				faceIndices, faceNormal, barycoord, side, outPoint
			);

		} else {

			uint leftIndex = currNodeIndex + 1u;
			uint splitAxis = boundsInfo.x & 0x0000ffffu;
			uint rightIndex = currNodeIndex + boundsInfo.y;
			bool leftToRight = distanceSqToBVHNodeBoundsPoint( point, bvh_bvhBounds, leftIndex ) < distanceSqToBVHNodeBoundsPoint( point, bvh_bvhBounds, rightIndex );//rayDirection[ splitAxis ] >= 0.0;
			uint c1 = leftToRight ? leftIndex : rightIndex;
			uint c2 = leftToRight ? rightIndex : leftIndex;

			// set c2 in the stack so we traverse it later. We need to keep track of a pointer in
			// the stack while we traverse. The second pointer added is the one that will be
			// traversed first
			pointer ++;
			stack[ pointer ] = c2;
			pointer ++;
			stack[ pointer ] = c1;

		}

	}

	return sqrt( closestDistanceSquared );

}
`,Bi=`

#ifndef TRI_INTERSECT_EPSILON
#define TRI_INTERSECT_EPSILON 1e-5
#endif

// Raycasting
bool intersectsBounds( vec3 rayOrigin, vec3 rayDirection, vec3 boundsMin, vec3 boundsMax, out float dist ) {

	// https://www.reddit.com/r/opengl/comments/8ntzz5/fast_glsl_ray_box_intersection/
	// https://tavianator.com/2011/ray_box.html
	vec3 invDir = 1.0 / rayDirection;

	// find intersection distances for each plane
	vec3 tMinPlane = invDir * ( boundsMin - rayOrigin );
	vec3 tMaxPlane = invDir * ( boundsMax - rayOrigin );

	// get the min and max distances from each intersection
	vec3 tMinHit = min( tMaxPlane, tMinPlane );
	vec3 tMaxHit = max( tMaxPlane, tMinPlane );

	// get the furthest hit distance
	vec2 t = max( tMinHit.xx, tMinHit.yz );
	float t0 = max( t.x, t.y );

	// get the minimum hit distance
	t = min( tMaxHit.xx, tMaxHit.yz );
	float t1 = min( t.x, t.y );

	// set distance to 0.0 if the ray starts inside the box
	dist = max( t0, 0.0 );

	return t1 >= dist;

}

bool intersectsTriangle(
	vec3 rayOrigin, vec3 rayDirection, vec3 a, vec3 b, vec3 c,
	out vec3 barycoord, out vec3 norm, out float dist, out float side
) {

	// https://stackoverflow.com/questions/42740765/intersection-between-line-and-triangle-in-3d
	vec3 edge1 = b - a;
	vec3 edge2 = c - a;
	norm = cross( edge1, edge2 );

	float det = - dot( rayDirection, norm );
	float invdet = 1.0 / det;

	vec3 AO = rayOrigin - a;
	vec3 DAO = cross( AO, rayDirection );

	vec4 uvt;
	uvt.x = dot( edge2, DAO ) * invdet;
	uvt.y = - dot( edge1, DAO ) * invdet;
	uvt.z = dot( AO, norm ) * invdet;
	uvt.w = 1.0 - uvt.x - uvt.y;

	// set the hit information
	barycoord = uvt.wxy; // arranged in A, B, C order
	dist = uvt.z;
	side = sign( det );
	norm = side * normalize( norm );

	// add an epsilon to avoid misses between triangles
	uvt += vec4( TRI_INTERSECT_EPSILON );

	return all( greaterThanEqual( uvt, vec4( 0.0 ) ) );

}

bool intersectTriangles(
	// geometry info and triangle range
	sampler2D positionAttr, usampler2D indexAttr, uint offset, uint count,

	// ray
	vec3 rayOrigin, vec3 rayDirection,

	// outputs
	inout float minDistance, inout uvec4 faceIndices, inout vec3 faceNormal, inout vec3 barycoord,
	inout float side, inout float dist
) {

	bool found = false;
	vec3 localBarycoord, localNormal;
	float localDist, localSide;
	for ( uint i = offset, l = offset + count; i < l; i ++ ) {

		uvec3 indices = uTexelFetch1D( indexAttr, i ).xyz;
		vec3 a = texelFetch1D( positionAttr, indices.x ).rgb;
		vec3 b = texelFetch1D( positionAttr, indices.y ).rgb;
		vec3 c = texelFetch1D( positionAttr, indices.z ).rgb;

		if (
			intersectsTriangle( rayOrigin, rayDirection, a, b, c, localBarycoord, localNormal, localDist, localSide )
			&& localDist < minDistance
		) {

			found = true;
			minDistance = localDist;

			faceIndices = uvec4( indices.xyz, i );
			faceNormal = localNormal;

			side = localSide;
			barycoord = localBarycoord;
			dist = localDist;

		}

	}

	return found;

}

bool intersectsBVHNodeBounds( vec3 rayOrigin, vec3 rayDirection, sampler2D bvhBounds, uint currNodeIndex, out float dist ) {

	uint cni2 = currNodeIndex * 2u;
	vec3 boundsMin = texelFetch1D( bvhBounds, cni2 ).xyz;
	vec3 boundsMax = texelFetch1D( bvhBounds, cni2 + 1u ).xyz;
	return intersectsBounds( rayOrigin, rayDirection, boundsMin, boundsMax, dist );

}

// use a macro to hide the fact that we need to expand the struct into separate fields
#define	bvhIntersectFirstHit(		bvh,		rayOrigin, rayDirection, faceIndices, faceNormal, barycoord, side, dist	)	_bvhIntersectFirstHit(		bvh.position, bvh.index, bvh.bvhBounds, bvh.bvhContents,		rayOrigin, rayDirection, faceIndices, faceNormal, barycoord, side, dist	)

bool _bvhIntersectFirstHit(
	// bvh info
	sampler2D bvh_position, usampler2D bvh_index, sampler2D bvh_bvhBounds, usampler2D bvh_bvhContents,

	// ray
	vec3 rayOrigin, vec3 rayDirection,

	// output variables split into separate variables due to output precision
	inout uvec4 faceIndices, inout vec3 faceNormal, inout vec3 barycoord,
	inout float side, inout float dist
) {

	// stack needs to be twice as long as the deepest tree we expect because
	// we push both the left and right child onto the stack every traversal
	int pointer = 0;
	uint stack[ BVH_STACK_DEPTH ];
	stack[ 0 ] = 0u;

	float triangleDistance = INFINITY;
	bool found = false;
	while ( pointer > - 1 && pointer < BVH_STACK_DEPTH ) {

		uint currNodeIndex = stack[ pointer ];
		pointer --;

		// check if we intersect the current bounds
		float boundsHitDistance;
		if (
			! intersectsBVHNodeBounds( rayOrigin, rayDirection, bvh_bvhBounds, currNodeIndex, boundsHitDistance )
			|| boundsHitDistance > triangleDistance
		) {

			continue;

		}

		uvec2 boundsInfo = uTexelFetch1D( bvh_bvhContents, currNodeIndex ).xy;
		bool isLeaf = bool( boundsInfo.x & 0xffff0000u );

		if ( isLeaf ) {

			uint count = boundsInfo.x & 0x0000ffffu;
			uint offset = boundsInfo.y;

			found = intersectTriangles(
				bvh_position, bvh_index, offset, count,
				rayOrigin, rayDirection, triangleDistance,
				faceIndices, faceNormal, barycoord, side, dist
			) || found;

		} else {

			uint leftIndex = currNodeIndex + 1u;
			uint splitAxis = boundsInfo.x & 0x0000ffffu;
			uint rightIndex = currNodeIndex + boundsInfo.y;

			bool leftToRight = rayDirection[ splitAxis ] >= 0.0;
			uint c1 = leftToRight ? leftIndex : rightIndex;
			uint c2 = leftToRight ? rightIndex : leftIndex;

			// set c2 in the stack so we traverse it later. We need to keep track of a pointer in
			// the stack while we traverse. The second pointer added is the one that will be
			// traversed first
			pointer ++;
			stack[ pointer ] = c2;

			pointer ++;
			stack[ pointer ] = c1;

		}

	}

	return found;

}
`,Vi=`
struct BVH {

	usampler2D index;
	sampler2D position;

	sampler2D bvhBounds;
	usampler2D bvhContents;

};
`;var Hi=/* @__PURE__ */ de({bvh_distance_functions:()=>zi,bvh_ray_functions:()=>Bi,bvh_struct_definitions:()=>Vi,common_functions:()=>Ri}),Ui=/* @__PURE__ */ de({AVERAGE:()=>1,BVH:()=>tt,BVHHelper:()=>Hr,BVHShaderGLSL:()=>Hi,CENTER:()=>0,CONTAINED:()=>2,ExtendedTriangle:()=>U,FloatVertexAttributeTexture:()=>pi,GeometryBVH:()=>dt,INTERSECTED:()=>1,IntVertexAttributeTexture:()=>fi,LineBVH:()=>nr,LineLoopBVH:()=>tr,LineSegmentsBVH:()=>er,MeshBVH:()=>Gn,MeshBVHHelper:()=>Ur,MeshBVHUniformStruct:()=>mi,NOT_INTERSECTED:()=>0,ObjectBVH:()=>gr,OrientedBox:()=>W,PointsBVH:()=>lr,SAH:()=>2,SKIP_GENERATION:()=>he,STOP_TRAVERSAL:()=>3,SkinnedMeshBVH:()=>Ir,StaticGeometryGenerator:()=>Li,UIntVertexAttributeTexture:()=>di,VertexAttributeTexture:()=>ui,acceleratedRaycast:()=>ti,computeBatchedBoundsTree:()=>ai,computeBoundsTree:()=>ri,disposeBatchedBoundsTree:()=>oi,disposeBoundsTree:()=>ii,estimateMemoryInBytes:()=>Xr,generateIndirectBuffer:()=>ut,getBVHExtremes:()=>Yr,getJSONStructure:()=>Qr,getTriangleHitPointInfo:()=>Bt,shaderDistanceFunction:()=>Gi,shaderIntersectFunction:()=>Ki,shaderStructs:()=>Wi,validateBounds:()=>Zr});const Wi=Vi,Gi=zi,Ki=`
	${Ri}
	${Bi}
`;export{ti as n,Ui as t};