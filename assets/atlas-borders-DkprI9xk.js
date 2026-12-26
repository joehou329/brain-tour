import{t as e}from"./shader-patch-DEmUzkr6.js";import{t}from"./vertex-codes-BgbnEAjk.js";import{t as n}from"./visual-field-WDbvNO8D.js";var r=e=>e>0&&e<32&&[1,2,4,8,16].filter(t=>e&t).length<=3,i={core:.75,casing:1.75,light:.9,dark:.012},a=`uniform highp sampler2D bordersCodes;
uniform int bordersWidth;
uniform bool bordersReady;
uniform float bordersMix;
varying vec4 vBorders;`,o=`vBorders = vec4(0.0);
if (bordersMix > 0.5 && bordersReady) {
  int bordersBits = int(texelFetch(bordersCodes, ivec2(gl_VertexID % bordersWidth, gl_VertexID / bordersWidth), 0).r * 255.0 + 0.5);
  vec4 bordersIn = vec4(notEqual(ivec4(bordersBits) & ivec4(2, 4, 8, 16), ivec4(0)));
  vBorders = bordersIn / (dot(bordersIn, vec4(1.0)) + float(bordersBits & 1));
}`,s=`
        if (bordersMix > 0.5) {
          vec4 bordersSlopes = fwidth(vBorders);
          float bordersShare[5] = float[5](vBorders.x, vBorders.y, vBorders.z, vBorders.w,
            1.0 - dot(vBorders, vec4(1.0)));
          float bordersSlope[5] = float[5](bordersSlopes.x, bordersSlopes.y, bordersSlopes.z,
            bordersSlopes.w, fwidth(dot(vBorders, vec4(1.0))));
          int bordersFirst = 0;
          int bordersSecond = 1;
          if (bordersShare[1] > bordersShare[0]) {
            bordersFirst = 1;
            bordersSecond = 0;
          }
          for (int i = 2; i < 5; i++) {
            if (bordersShare[i] > bordersShare[bordersFirst]) {
              bordersSecond = bordersFirst;
              bordersFirst = i;
            } else if (bordersShare[i] > bordersShare[bordersSecond]) {
              bordersSecond = i;
            }
          }
          float bordersPixels = (bordersShare[bordersFirst] - bordersShare[bordersSecond])
            / max(bordersSlope[bordersFirst] + bordersSlope[bordersSecond], 1e-6);
          float bordersCore = 1.0 - smoothstep(${i.core-.5}, ${i.core+.5}, bordersPixels);
          float bordersCased = 1.0 - smoothstep(${i.casing-.5}, ${i.casing+.5}, bordersPixels);
          vec3 bordersLuma = vec3(0.2126, 0.7152, 0.0722);
          float bordersLight = min(dot(reflectedLight.directDiffuse + reflectedLight.indirectDiffuse,
            bordersLuma) / max(dot(material.diffuseColor, bordersLuma), 1e-3), 1.0);
          vec3 bordersInk = mix(vec3(${i.dark}), vec3(${i.light}) * bordersLight, bordersCore);
          gl_FragColor.rgb = mix(gl_FragColor.rgb, bordersInk, bordersCased);
        }`;function c(t){let n={bordersMix:{value:0},bordersCodes:{value:null},bordersWidth:{value:1},bordersReady:{value:!1}};t.userData.borders=n,e(t,`borders`,e=>{Object.assign(e.uniforms,n),e.vertexShader=`${a}\n${e.vertexShader}`.replace(`#include <begin_vertex>`,`#include <begin_vertex>\n${o}`),e.fragmentShader=`varying vec4 vBorders;\nuniform float bordersMix;\n${e.fragmentShader}`.replace(`#include <tonemapping_fragment>`,`${s}\n#include <tonemapping_fragment>`)}),t.needsUpdate=!0}function l(e,n,i,a,o){let s=n.subarray(0,n.length/2),c=n.subarray(n.length/2);if(n.length%2||!s.every(r))throw Error(`The ${o} borders on ${a} hold a byte no vertex can.`);let l=new Set(i.map(({id:e})=>e)),u=0;for(let e of i.filter(e=>e.atlas===a))for(let t of new Set(c.subarray(u,u+=e.vertex_count)))if(!l.has(`${o}:${e.hemisphere}:${t-1}`))throw Error(`The ${o} borders on ${a} name no ${o} region ${t-1}.`);let d=t(e,s,i,a,`${o} borders`,e=>{let t=e.borders;return t?{codes:t.bordersCodes,width:t.bordersWidth,ready:t.bordersReady}:null});for(let[e,t]of d){let n=t+e.geometry.getAttribute(`position`).count,r={overlay:o,classes:s.subarray(t,n),labels:c.subarray(t,n)};e.userData.borderNames=r}}function u(e,t){let r=e.object,i=r?.userData.borderNames;if(!r||!e.face||!i)return null;let a=n(r,e.point,e.face);if(!a)return null;let o=[e.face.a,e.face.b,e.face.c],s=[0,0,0,0,0],c=e=>[1,2,4,8,16].filter(t=>e&t).length;o.forEach((e,t)=>{let n=i.classes[e];for(let e=0;e<5;e++)n&1<<e&&(s[e]+=a.getComponent(t)/c(n))});let l=e=>o.filter(t=>i.classes[t]===1<<e),u=s.indexOf(Math.max(...s));for(let e=0;e<5;e++)s[e]===s[u]&&!l(u).length&&l(e).length&&(u=e);let[d]=l(u).sort((e,t)=>a.getComponent(o.indexOf(t))-a.getComponent(o.indexOf(e)));if(d===void 0)throw Error(`No corner holds border class ${u} alone here.`);let f=t.get(r.userData.region_id).hemisphere,p=`${i.overlay}:${f}:${i.labels[d]-1}`,m=t.get(p);if(!m)throw Error(`Unknown region: ${p}`);return m}export{c as addAtlasBorders,l as attachBorders,u as bordersRegionAt,r as isBorderByte};