import{T as e,tt as t,x as n}from"./three-RC1FsVxE.js";import{t as r}from"./shader-patch-DEmUzkr6.js";var i=.0015;function a(r){return new n(new Float32Array(r*4),r,1,t,e)}function o(e,t,n=e=>e.visible){let r=e.image.data;t.forEach((e,t)=>{let{r:i,g:a,b:o}=e.material.color;r.set([i,a,o,+!!n(e)],t*4)}),e.needsUpdate=!0}var s={ink:.45,pixels:1,metres:3e-4},c=`diffuseColor.rgb = diffuseColor.rgb * (1.0 - vFeather.a) + vFeather.rgb;`,l=`if (vBorder.y > 0.0) {
        float borderSlope = max(fwidth(vBorder.x), 1e-6);
        float borderHalf = min(${s.pixels.toFixed(1)}, ${s.metres/i} / borderSlope);
        float borderCover = (1.0 - smoothstep(borderHalf - 0.5, borderHalf + 0.5, (1.0 - vBorder.x) / borderSlope)) * borderHalf;
        diffuseColor.rgb *= 1.0 - ${s.ink} * borderCover * vBorder.y / vBorder.x;
      }`;function u(e,t,n){let i={value:t},a=n?`varying vec2 vBorder;`:`centroid varying vec4 vFeather;`;r(e,n?`border-line`:`feather`,e=>{e.uniforms.featherPalette=i,e.vertexShader=`attribute vec4 _feather;
uniform highp sampler2D featherPalette;
${n?`uniform vec3 diffuse;`:``}
${a}
${e.vertexShader}`.replace(`#include <begin_vertex>`,`#include <begin_vertex>
vec4 featherA = texelFetch(featherPalette, ivec2(int(_feather.x + 0.5), 0), 0);
vec4 featherB = texelFetch(featherPalette, ivec2(int(_feather.z + 0.5), 0), 0);
${n?`float borderNear = (_feather.y + _feather.w) * (_feather.w > 0.0 ? 1.5 : 2.0);
bool borderA = _feather.y > 0.0 && featherA.a > 0.5 && distance(featherA.rgb, diffuse) > 0.004;
bool borderB = _feather.w > 0.0 && featherB.a > 0.5 && distance(featherB.rgb, diffuse) > 0.004;
vBorder = vec2(borderNear, borderA || borderB ? borderNear : 0.0);`:`float weightA = _feather.y * featherA.a;
float weightB = _feather.w * featherB.a;
vFeather = vec4(featherA.rgb * weightA + featherB.rgb * weightB, weightA + weightB);`}`),e.fragmentShader=`${a}
${e.fragmentShader}`.replace(`#include <color_fragment>`,`#include <color_fragment>
      ${n?l:c}`)}),e.needsUpdate=!0}export{o as i,u as n,a as r,i as t};