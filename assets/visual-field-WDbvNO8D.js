import{J as e,K as t,T as n,U as r,b as i,bt as a,h as o,ht as s,m as c,q as l,rt as u}from"./three-RC1FsVxE.js";import{r as d,t as f}from"./display-DvVnmA4j.js";import{n as p,o as m,t as h}from"./explode-Blo94ixm.js";import"./constants-CvwuSlB1.js";var g=.159;function _(e){if(e<3.75){let t=(e/3.75)**2;return(1+t*(3.5156229+t*(3.0899424+t*(1.2067492+t*(.2659732+t*(.0360768+t*.0045813))))))*Math.exp(-e)}let t=3.75/e;return(.39894228+t*(.01328592+t*(.00225319+t*(-.00157565+t*(.00916281+t*(-.02057706+t*(.02635537+t*(-.01647633+t*.00392377))))))))/Math.sqrt(e)}function v(e,t,n){if(!(n>0)||!(t>=0))throw RangeError(`A pRF needs a width above 0 and the dot a radius of at least 0.`);let r=Math.max(0,e-6*n),i=Math.min(t,e+6*n);if(r>=i)return 0;let a=(i-r)/24,o=0;for(let t=0;t<=24;t+=1){let i=r+t*a,s=t===0||t===24?1:t%2?4:2;o+=s*i*Math.exp(-((i-e)**2)/(2*n*n))*_(i*e/(n*n))}let s=t*t/(2*n*n);return o*a/(3*n*n)/-Math.expm1(-s)}function y(e){let{areas:t,hemispheres:n}=e;if(JSON.stringify(t)!==JSON.stringify({V1:1,V2:2,V3:3}))throw Error(`The retinotopy sidecar must code V1, V2 and V3 as 1, 2 and 3.`);let r=e=>{let t=n?.[e];if(!t)throw Error(`The retinotopy sidecar has no ${e} hemisphere.`);let r=t.x.length;if([t.y,t.area,t.mm2].some(e=>e.length!==r))throw Error(`The ${e} hemisphere's retinotopy arrays differ in length.`);if(t.area.some(e=>e<1||e>3))throw Error(`The ${e} hemisphere lists a vertex outside V1–V3.`);return{x:Float64Array.from(t.x),y:Float64Array.from(t.y),area:Uint8Array.from(t.area),mm2:Float32Array.from(t.mm2)}};return{left:r(`left`),right:r(`right`)}}function b(e,t){let n=e.visual_areas;if(!n)throw Error(`The retinotopy sidecar names no visual areas.`);let r=Object.entries(n.codes).sort(([,e],[,t])=>e-t).map(([e])=>e);if(JSON.stringify(r)!==JSON.stringify(t))throw Error(`The retinotopy sidecar codes other visual areas than the manifest names.`);let i=(e,t)=>{if(e.length!==3||!e.every(Number.isFinite))throw Error(`${t} is not a point.`);return[e[0],e[1],e[2]]};return[`left`,`right`].flatMap(e=>t.map(t=>{let r=n.hemispheres[e]?.[t];if(!r)throw Error(`The ${e} ${t} has no anchor.`);if(!(r.mm2>0))throw Error(`The ${e} ${t} has no area.`);return{name:t,hemisphere:e,mm2:r.mm2,pial:i(r.pial,`The ${e} ${t}’s pial anchor`),white:i(r.white,`The ${e} ${t}’s white anchor`)}})).sort((e,t)=>t.mm2-e.mm2)}var x=()=>globalThis.matchMedia?.(`(max-width: 640px), (max-height: 480px) and (orientation: landscape)`).matches??!1,S=()=>globalThis.matchMedia?.(`(pointer: coarse)`).matches??!1,C=()=>x()&&S();function w(e=``){let t=e.toLowerCase();return!t||/\bapple\b/.test(t)?!0:!(/\bnvidia\b|\bgeforce\b|\bquadro\b|\brtx\b|\bgtx\b/.test(t)||/\bradeon\s+rx\b|\bradeon\s+pro\b/.test(t)||/\bintel\s+arc\b/.test(t))}function T(e=``){return/\bapple\b/i.test(e)}function E(e){let t=e?.getExtension(`WEBGL_debug_renderer_info`);return!e||!t?``:String(e.getParameter(t.UNMASKED_RENDERER_WEBGL)??``)}function D(){if(typeof document>`u`)return!1;let e=document.createElement(`canvas`),t=e.getContext(`webgl2`,{powerPreference:`high-performance`})??e.getContext(`webgl`,{powerPreference:`high-performance`}),n=w(E(t));return t?.getExtension(`WEBGL_lose_context`)?.loseContext(),n}function O(e=!1){let t=globalThis.devicePixelRatio??1,n=C()?1:S()||e?1.5:2;return Math.min(t,n)}var k=[[59,76,192],[68,90,204],[77,104,215],[87,117,225],[98,130,234],[108,142,241],[119,154,247],[130,165,251],[141,176,254],[152,185,255],[163,194,255],[174,201,253],[184,208,249],[194,213,244],[204,217,238],[213,219,230],[221,221,221],[229,216,209],[236,211,197],[241,204,185],[245,196,173],[247,187,160],[247,177,148],[247,166,135],[244,154,123],[241,141,111],[236,127,99],[229,112,88],[222,96,77],[213,80,66],[203,62,56],[192,40,47],[180,4,38]];function A(e){let t=e?._SULC;return t?Math.ceil(Math.max(-t[0],t[1])):null}var j=-3e38,M=Array.from({length:2},(e,t)=>t);function N(){let e={userMapOverScan:{value:!1},userMapBase:{value:new a},userMapTop:{value:1},userMapPrevious:{value:null},userMapBlend:{value:1},userMapMoving:{value:0},userMapOverlap:{value:!1},userMapOverlapMap:{value:new a},userMapOverlapBoth:{value:new a}};for(let t of M)Object.assign(e,{[`userMapOn${t}`]:{value:!1},[`userMapThreshold${t}`]:{value:0},[`userMapMax${t}`]:{value:1},[`userMapOpacity${t}`]:{value:1},[`userMapRamp${t}`]:{value:new Float32Array(12)},[`userMapVolume${t}`]:{value:null},[`worldToUserMap${t}`]:{value:new r},[`userMapShape${t}`]:{value:new a}});return e}function P(e,t){if(!M.includes(t))throw RangeError(`There is no map slot ${t}.`);return{on:e[`userMapOn${t}`],threshold:e[`userMapThreshold${t}`],max:e[`userMapMax${t}`],opacity:e[`userMapOpacity${t}`],ramp:e[`userMapRamp${t}`],volume:e[`userMapVolume${t}`],worldToMap:e[`worldToUserMap${t}`],shape:e[`userMapShape${t}`]}}function F(e,t){e.userMapOverlap.value=t!==null,t&&(e.userMapOverlapMap.value.set(...t.map).divideScalar(255),e.userMapOverlapBoth.value.set(...t.both).divideScalar(255))}function I(e){let t={value:!1};return e.userData.userMapPainted=t,t}function L(e,t,n){let r=P(e,t);if(r.on.value=n!==null,!n)return;r.threshold.value=n.threshold,r.max.value=n.max,r.opacity.value=n.opacity;let{positive:i,negative:a}=f[n.colours];[...i,...a].forEach((e,t)=>r.ramp.value.set(e,t*3))}function ee(t,r,a,o,s=!1){let c=P(t,r),[l,d,f]=a.shape;if(o.length!==2*l*d*f)throw Error(`The map volume does not fill its grid.`);let p=new i(o,l,d,f);p.format=u,p.type=n,p.internalFormat=`RG32F`,p.minFilter=e,p.magFilter=e,p.unpackAlignment=1,p.needsUpdate=!0,s?(R(t),t.userMapPrevious.value=c.volume.value,t.userMapMoving.value=r):(t.userMapMoving.value===r&&R(t),c.volume.value?.dispose()),c.volume.value=p,c.shape.value.set(l,d,f);let[m,h,g]=a.origin,_=a.spacing;c.worldToMap.value.set(1e3/_,0,0,-m/_,0,0,-1e3/_,-h/_,0,1e3/_,0,-g/_,0,0,0,1)}function R(e){e.userMapPrevious.value?.dispose(),e.userMapPrevious.value=null,e.userMapBlend.value=1}function te(e,t){let n=P(e,t);e.userMapMoving.value===t&&R(e),n.volume.value?.dispose(),n.volume.value=null,n.on.value=!1}var z=`
uniform bool userMapOverScan;
uniform bool userMapOverlap;
uniform vec3 userMapOverlapMap;
uniform vec3 userMapOverlapBoth;
uniform bool userMapPainted;
uniform int userMapTop;
bool userMapGreys() {
  return !(userMapOverlap && userMapPainted);
}
vec4 userMapColourOn(float value, float threshold, float top, float opacity, vec3 ramp[4]) {
  if (userMapOverlap) {
    if (!(value > threshold)) return vec4(0.0);
    return vec4(userMapPainted ? userMapOverlapBoth : userMapOverlapMap, opacity);
  }
  float magnitude = abs(value);
  if (!(magnitude > threshold) || value < ${j.toExponential()} * 0.5) return vec4(0.0);
  float share = min(1.0, (magnitude - threshold) / (top - threshold));
  vec3 colour = value > 0.0 ? mix(ramp[0], ramp[1], share) : mix(ramp[2], ramp[3], share);
  return vec4(colour, opacity);
}
${M.map(e=>`uniform bool userMapOn${e};
uniform float userMapThreshold${e};
uniform float userMapMax${e};
uniform float userMapOpacity${e};
uniform vec3 userMapRamp${e}[4];
vec4 userMapColour${e}(float value) {
  return userMapColourOn(
    value, userMapThreshold${e}, userMapMax${e}, userMapOpacity${e}, userMapRamp${e});
}`).join(`
`)}
`,B=`
uniform highp sampler3D userMapPrevious;
uniform float userMapBlend;
uniform int userMapMoving;
vec2 userMapPair(highp sampler3D volume, ivec3 base, vec3 f) {
  vec2 c000 = texelFetch(volume, base, 0).rg;
  vec2 c100 = texelFetch(volume, base + ivec3(1, 0, 0), 0).rg;
  vec2 c010 = texelFetch(volume, base + ivec3(0, 1, 0), 0).rg;
  vec2 c110 = texelFetch(volume, base + ivec3(1, 1, 0), 0).rg;
  vec2 c001 = texelFetch(volume, base + ivec3(0, 0, 1), 0).rg;
  vec2 c101 = texelFetch(volume, base + ivec3(1, 0, 1), 0).rg;
  vec2 c011 = texelFetch(volume, base + ivec3(0, 1, 1), 0).rg;
  vec2 c111 = texelFetch(volume, base + ivec3(1, 1, 1), 0).rg;
  return mix(
    mix(mix(c000, c100, f.x), mix(c010, c110, f.x), f.y),
    mix(mix(c001, c101, f.x), mix(c011, c111, f.x), f.y),
    f.z);
}
${M.map(e=>`uniform highp sampler3D userMapVolume${e};
uniform mat4 worldToUserMap${e};
uniform vec3 userMapShape${e};
float userMapAt${e}(vec3 world) {
  vec3 voxel = (worldToUserMap${e} * vec4(world, 1.0)).xyz;
  if (any(lessThan(voxel, vec3(0.0))) || any(greaterThan(voxel, userMapShape${e} - 1.0))) {
    return ${j.toExponential()};
  }
  ivec3 base = min(ivec3(floor(voxel)), ivec3(userMapShape${e}) - 2);
  vec3 f = voxel - vec3(base);
  vec2 m = userMapPair(userMapVolume${e}, base, f);
  if (userMapBlend < 1.0 && userMapMoving == ${e}) {
    m = mix(userMapPair(userMapPrevious, base, f), m, userMapBlend);
  }
  return m.y >= 0.5 ? m.x / m.y : ${j.toExponential()};
}`).join(`
`)}
`,V=`vec3(0.2126, 0.7152, 0.0722)`,H=M.map(e=>`userMapOn${e}`).join(` || `);function U(e,t=e=>`sRGBTransferEOTF(vec4(${e}, 1.0)).rgb`){return`
        {
          vec4 userMapUnder = userMapTop == 1 ? userMapMapped0 : userMapMapped1;
          vec4 userMapOver = userMapTop == 1 ? userMapMapped1 : userMapMapped0;
          if (userMapUnder.a > 0.0) ${e} = mix(${e}, ${t(`userMapUnder.rgb`)}, userMapUnder.a);
          if (userMapOver.a > 0.0) ${e} = mix(${e}, ${t(`userMapOver.rgb`)}, userMapOver.a);
        }`}var W=`
        if (userMapOverScan) {
          float userMapShade = 1.0;
          #ifdef SCAN_SHADE
          userMapShade = scanShade;
          #endif
          ${U(`gl_FragColor.rgb`,e=>`sRGBTransferEOTF(vec4(${e}, 1.0)).rgb * userMapShade`)}
        }
        #include <tonemapping_fragment>`;function ne(e,t){let n=e.onBeforeCompile,r=e.customProgramCacheKey(),i=I(e);e.onBeforeCompile=(r,a)=>{n.call(e,r,a),Object.assign(r.uniforms,t,{userMapPainted:i}),r.fragmentShader=`${z}${B}${r.fragmentShader}`.replace(`#include <opaque_fragment>`,`
        if (${H}) {
          ${M.map(e=>`vec4 userMapMapped${e} =
            userMapOn${e} ? userMapColour${e}(userMapAt${e}(sourceWorld)) : vec4(0.0);`).join(`
`)}
          if (userMapGreys()) outgoingLight = vec3(dot(outgoingLight, ${V}));
          ${U(`outgoingLight`)}
        }
        #include <opaque_fragment>
      `)},e.customProgramCacheKey=()=>`${r}-user-map-v7`}function G(e,t){let n=e.onBeforeCompile,r=e.customProgramCacheKey(),i=I(e);e.onBeforeCompile=(r,a)=>{n.call(e,r,a),Object.assign(r.uniforms,t,{explodeShift:m(e),userMapPainted:i}),r.vertexShader=`${p}varying vec3 userMapWorld;\n${r.vertexShader}`.replace(`#include <begin_vertex>`,`#include <begin_vertex>
      userMapWorld = ${h};`),r.fragmentShader=`varying vec3 userMapWorld;
${z}${B}${r.fragmentShader}`.replace(`#include <color_fragment>`,`#include <color_fragment>
        ${M.map(e=>`vec4 userMapMapped${e} = vec4(0.0);`).join(`
`)}
        if (${H}) {
          ${M.map(e=>`if (userMapOn${e}) userMapMapped${e} = userMapColour${e}(userMapAt${e}(userMapWorld));`).join(`
`)}
          if (userMapGreys()) diffuseColor.rgb = vec3(dot(diffuseColor.rgb, ${V}));
          ${U(`diffuseColor.rgb`)}
        }`).replace(`#include <tonemapping_fragment>`,W)},e.customProgramCacheKey=()=>`${r}-user-map-surface-v7`}var K={outside:.045,areas:[.6,.27,.11],extrapolated:.65,line:.85,border:1},re=new Set([`fornix`,`fimbria`,`alveus`,`anterior commissure`,`optic tract`,`optic chiasm`,`stria terminalis`,`mammillothalamic tract`,`superior cerebellar peduncle`,`superior cerebellar peduncle (brachium conjunctivum)`,`inferior cerebellar peduncle`,`lateral olfactory stria`,`stria medullaris of thalamus`,`supraoptic dicussation`,`medial corticohypothalamic tract`,`inferior thalamic peduncle`,`mammillary peduncle`,`lenticular fasciculus`,`thalamic fasciculus`,`fasciculus retroflexus (habenuno-interpeduncular tract)`,`habenular commissure`]);function q(e,t){let n=e.tissue?t[e.tissue]:void 0;if(n)return n;if(e.kind===`non-region`)return t.unlabelled;if(e.kind===`cortex`)return t.cortex;let r=e.source_name??``;if(/(?:^|[-_\s])(?:ventricles?|vent|CSF)(?:$|[-_\s])/i.test(r))return t.fluid;if(r===`WM-hypointensities`||/white|^CC_|callosum/i.test(r))return t.white;let i=r.replace(/^(Left|Right)-/,``).replaceAll(`_`,` `).toLowerCase();return re.has(i)?t.white:t.gray}function ie(e,t,n){return ae(n.set(q(e,t)))}function ae(e){let{r:t,g:n,b:r}=e;return e.setScalar(.2126*t+.7152*n+.0722*r)}var oe={floor:.3,knee:.45},se=(e,t,n)=>{let r=Math.cbrt(.4122214708*e+.5363325363*t+.0514459929*n),i=Math.cbrt(.2119034982*e+.6806995451*t+.1073969566*n),a=Math.cbrt(.0883024619*e+.2817188376*t+.6299787005*n);return[.2104542553*r+.793617785*i-.0040720468*a,1.9779984951*r-2.428592205*i+.4505937099*a,.0259040371*r+.7827717662*i-.808675766*a]},J=(e,t,n)=>{let r=(e+.3963377774*t+.2158037573*n)**3,i=(e-.1055613458*t-.0638541728*n)**3,a=(e-.0894841775*t-1.291485548*n)**3;return[4.0767416621*r-3.3077115913*i+.2309699292*a,-1.2684380046*r+2.6097574011*i-.3413193965*a,-.0041960863*r-.7034186147*i+1.707614701*a]};function ce(e){let[t,n,r]=se(e.r,e.g,e.b),{floor:i,knee:a}=oe;if(t>=a)return e;let o=i+t/a*(a-i),s=e=>e.every(e=>e>=-1e-6&&e<=1+1e-6),[c,l]=[0,1];if(s(J(o,n,r)))c=1;else for(let e=0;e<16;e++){let e=(c+l)/2;s(J(o,n*e,r*e))?c=e:l=e}let u=J(o,n*c,r*c);return e.setRGB(...u.map(e=>Math.min(1,Math.max(0,e))))}function Y(e,t){let n=e?.[t];return n?[n[0],n[1]-n[0]]:[0,1]}var le=`
      if (sulcMix > 0.0) {
        float sulcAt = clamp(0.5 + 0.5 * vSulcalDepth / sulcExtent, 0.0, 1.0) * ${k.length-1}.0;
        int sulcLow = min(int(sulcAt), ${k.length-2});
        vec3 sulcSrgb = mix(sulcRamp[sulcLow], sulcRamp[sulcLow + 1], sulcAt - float(sulcLow));
        diffuseColor.rgb = mix(diffuseColor.rgb, sRGBTransferEOTF(vec4(sulcSrgb, 1.0)).rgb, sulcMix);
      }`,ue=new Float32Array(k.flat().map(e=>e/255)),X={network:1,territory:2,thickness:4,network17:8,sulc:16,circuit:32,visual:64,userMap:128},de=new WeakMap;function fe(e){de.get(e)?.()}function pe(e,t,n,r,i){let a=()=>(t.networkMix?.value?X.network:0)|(t.territoryMix?.value?X.territory:0)|(t.thicknessMix?.value?X.thickness:0)|(t.network17Mix?.value?X.network17:0)|(t.sulcMix?.value?X.sulc:0)|(n?.circuitMapMix.value?X.circuit:0)|(r?.visualMix.value?X.visual:0)|(t.userMapReady[0].value&&i.userMapOn0.value||t.userMapReady[1].value&&i.userMapOn1.value?X.userMap:0),o=e.defines;o.PLANUM_LAYERS=a();let s=()=>{let t=a();t!==o.PLANUM_LAYERS&&(o.PLANUM_LAYERS=t,e.needsUpdate=!0)};de.set(e,s),e.onBeforeRender=s}var me=e=>`vec3 tone = ${e} ? vec3(1.0) : foldTone;
      reflectedLight.directDiffuse *= 1.0 - foldStrength.x * fold * tone;
      reflectedLight.indirectDiffuse *= 1.0 - foldStrength.y * fold * tone;
      reflectedLight.directSpecular *= 1.0 - foldStrength.z * fold;
      reflectedLight.indirectSpecular *= 1.0 - foldStrength.y * fold;`,he=(e,t)=>({foldStrength:{value:[e.direct_strength,e.indirect_strength,e.specular_strength??0]},foldTone:t});function ge({foldTone:e},{folds:t},n){e&&e.value.fromArray(n&&t.tissue_tone||[1,1,1])}function _e(e,{folds:t,intensity:n,field_ranges:r},i,o,s,c,l,u,d,f){let p=e=>`centroid varying vec4 ${e};`,m=A(r),h={value:n.surface_strength},g={value:0},_={value:0},v={value:0},y={value:0},b={value:0},x={thicknessCodes:{value:null},thicknessWidth:{value:1},thicknessReady:{value:!1}},S={network17Codes:{value:null},network17Width:{value:1},network17Ready:{value:!1}},C={circuitMapCodes:{value:null},circuitMapWidth:{value:1},circuitMapReady:{value:!1}},w={value:new a(1,1,1)},T={tissueVariation:h,foldTone:w,networkMix:i?g:null,territoryMix:o?_:null,thicknessMix:s?v:null,thickness:s?x:null,network17Mix:c?y:null,network17:c?S:null,sulcMix:m===null?null:b,userMapReady:[{value:!1},{value:!1}],circuitMap:l?C:null};Object.assign(e.userData,T),f&&pe(e,T,l,u,d);let E=I(e);e.onBeforeCompile=e=>{e.uniforms.tissueVariation=h,i&&(e.uniforms.networkMix=g,e.uniforms.networkPalette={value:i}),o&&(e.uniforms.territoryMix=_,e.uniforms.territoryPalette={value:o}),s&&(e.uniforms.thicknessMix=v,e.uniforms.thicknessPalette=s,Object.assign(e.uniforms,x)),c&&(e.uniforms.network17Mix=y,e.uniforms.network17Palette={value:c},Object.assign(e.uniforms,S)),l&&Object.assign(e.uniforms,l,C),m!==null&&(e.uniforms.sulcMix=b,e.uniforms.sulcExtent={value:m},e.uniforms.sulcRamp={value:ue}),u&&(Object.assign(e.uniforms,u),e.uniforms.visualXDecode={value:Y(r,`_FIELD_X`)},e.uniforms.visualYDecode={value:Y(r,`_FIELD_Y`)},e.uniforms.visualSigmaDecode={value:Y(r,`_PRF_SIGMA`)}),Object.assign(e.uniforms,d),T.userMapReady.forEach((t,n)=>e.uniforms[`userMapReady${n}`]=t),e.uniforms.userMapPainted=E,e.uniforms.sulcDecode={value:Y(r,`_SULC`)},e.uniforms.opennessDecode={value:Y(r,`_OPENNESS`)},e.uniforms.t1Decode={value:Y(r,`_T1`)},e.uniforms.t1Range={value:[n.low,n.high]},e.uniforms.opennessRange={value:[t.openness_low,t.openness_high]},e.uniforms.foldRange={value:[t.low,t.high]},Object.assign(e.uniforms,he(t,w));let a=e.defines?.PLANUM_LAYERS,f=e=>typeof a!=`number`||(a&e)!==0,D=i&&f(X.network),O=o&&f(X.territory),A=s&&f(X.thickness),j=c&&f(X.network17),M=l&&f(X.circuit),N=m!==null&&f(X.sulc),P=u&&f(X.visual),F=f(X.userMap),I=`(${[`false`,...P?[`visualMix > 0.5`]:[],...M?[`circuitMapMix > 0.5`]:[],...F?[`userMapDrawn0`,`userMapDrawn1`]:[]].join(` || `)})`,L=A||j||M;e.vertexShader=`attribute float _sulc;
attribute float _openness;
attribute float _t1;
uniform vec2 sulcDecode;
uniform vec2 opennessDecode;
uniform vec2 t1Decode;
varying float vOpenness;
varying float vT1;
varying float vSulcalDepth;
${F?Oe:``}
${D?`attribute float _network;\nuniform highp sampler2D networkPalette;\n${p(`vNetworkColor`)}`:``}
${O?`attribute float _territory;\nuniform highp sampler2D territoryPalette;\n${p(`vTerritoryColor`)}`:``}
${L?p(`vCodeColor`):``}
${A?`uniform highp sampler2D thicknessPalette;
uniform highp sampler2D thicknessCodes;
uniform int thicknessWidth;
uniform bool thicknessReady;`:``}
${j?be:``}
${M?Se:``}
${P?Te(u.visualAreaClass.value.length):``}
${e.vertexShader}`.replace(`#include <begin_vertex>`,`#include <begin_vertex>
vSulcalDepth = _sulc * sulcDecode.y + sulcDecode.x;
vOpenness = _openness * opennessDecode.y + opennessDecode.x;
vT1 = _t1 * t1Decode.y + t1Decode.x;
${F?ke:``}
${D?`vNetworkColor = texelFetch(networkPalette, ivec2(int(_network + 0.5), 0), 0);`:``}
${O?`vTerritoryColor = texelFetch(territoryPalette, ivec2(int(_territory + 0.5), 0), 0);`:``}
${L?`vCodeColor = vec4(0.0);`:``}
${A?ye:``}
${j?xe:``}
${M?Ce:``}
${P?Ee:``}`),e.fragmentShader=`varying float vSulcalDepth;
varying float vOpenness;
varying float vT1;
uniform vec2 opennessRange;
uniform vec2 t1Range;
uniform float tissueVariation;
uniform vec2 foldRange;
uniform vec3 foldStrength;
uniform vec3 foldTone;
${F?Ae:``}
${D?`${p(`vNetworkColor`)}\nuniform float networkMix;`:``}
${O?`${p(`vTerritoryColor`)}\nuniform float territoryMix;`:``}
${L?p(`vCodeColor`):``}
${A?`uniform float thicknessMix;`:``}
${j?`uniform float network17Mix;`:``}
${M?`uniform float circuitMapMix;
uniform vec3 circuitMapBase;`:``}
${N?`uniform float sulcMix;\nuniform float sulcExtent;\nuniform vec3 sulcRamp[${k.length}];`:``}
${P?De:``}
${e.fragmentShader}`.replace(`#include <color_fragment>`,`#include <color_fragment>
      ${D?`
      // The fourth channel is zero off the networked surface, so the medial
      // wall keeps its region colour however far this is turned up.
      diffuseColor.rgb = mix(
        diffuseColor.rgb, vNetworkColor.rgb, networkMix * vNetworkColor.a);`:``}
      ${O?`
      // As for networks: a vertex outside every territory keeps its region colour.
      diffuseColor.rgb = mix(
        diffuseColor.rgb, vTerritoryColor.rgb, territoryMix * vTerritoryColor.a);`:``}
      ${A?`
      // A vertex not measured, or whose thickness has not loaded (byte 0), keeps its tissue colour.
      diffuseColor.rgb = mix(
        diffuseColor.rgb, vCodeColor.rgb, thicknessMix * vCodeColor.a);`:``}
      ${j?`
      // As for the seven networks: a vertex in none, or whose bytes have not loaded, keeps its colour.
      diffuseColor.rgb = mix(
        diffuseColor.rgb, vCodeColor.rgb, network17Mix * vCodeColor.a);`:``}
      ${N?le:``}
      ${P?Le:``}
      ${M?we:``}
      ${F?je:``}
      float intensity = clamp((vT1 - t1Range.x) / (t1Range.y - t1Range.x), 0.0, 1.0);
      diffuseColor.rgb *= 1.0 + tissueVariation * (2.0 * intensity - 1.0);
      ${F?Me:``}`).replace(`#include <lights_fragment_end>`,`#include <lights_fragment_end>
      float depth = smoothstep(foldRange.x, foldRange.y, vSulcalDepth);
      float shut = 1.0 - smoothstep(opennessRange.x, opennessRange.y, vOpenness);
      float fold = mix(shut, depth, 0.25);
      ${me(I)}`),F&&(e.fragmentShader=e.fragmentShader.replace(`#include <tonemapping_fragment>`,W))},e.customProgramCacheKey=()=>`source-tissue-relief-v8${i?`-network`:``}${o?`-territory`:``}${s?`-thickness`:``}${c?`-network17`:``}${l?`-circuit-map`:``}${m===null?``:`-sulc`}${u?`-visual`:``}`}function ve(e,{folds:t,field_ranges:n}){let r={value:new a(1,1,1)};e.userData.foldTone=r,e.onBeforeCompile=e=>{e.uniforms.opennessDecode={value:Y(n,`_OPENNESS`)},e.uniforms.opennessRange={value:[t.openness_low,t.openness_high]},Object.assign(e.uniforms,he(t,r)),e.vertexShader=`attribute float _openness;
uniform vec2 opennessDecode;
varying float vOpenness;
${e.vertexShader}`.replace(`#include <begin_vertex>`,`#include <begin_vertex>
vOpenness = _openness * opennessDecode.y + opennessDecode.x;`),e.fragmentShader=`varying float vOpenness;
uniform vec2 opennessRange;
uniform vec3 foldStrength;
uniform vec3 foldTone;
${e.fragmentShader}`.replace(`#include <lights_fragment_end>`,`#include <lights_fragment_end>
      float fold = 1.0 - smoothstep(opennessRange.x, opennessRange.y, vOpenness);
      ${me(`(${H})`)}`)},e.customProgramCacheKey=()=>`structure-openness-v2`}var ye=`float thicknessCode = thicknessReady
  ? texelFetch(thicknessCodes, ivec2(gl_VertexID % thicknessWidth, gl_VertexID / thicknessWidth), 0).r * 255.0
  : 0.0;
vCodeColor = texelFetch(thicknessPalette, ivec2(int(thicknessCode + 0.5), 0), 0);`,be=`uniform highp sampler2D network17Palette;
uniform highp sampler2D network17Codes;
uniform int network17Width;
uniform bool network17Ready;
uniform float network17Mix;`,xe=`if (network17Mix > 0.5) {
  float network17Code = network17Ready
    ? texelFetch(network17Codes, ivec2(gl_VertexID % network17Width, gl_VertexID / network17Width), 0).r * 255.0
    : 0.0;
  vCodeColor = texelFetch(network17Palette, ivec2(int(network17Code + 0.5), 0), 0);
}`,Se=`uniform highp sampler2D circuitMapPalette;
uniform highp sampler2D circuitMapCodes;
uniform int circuitMapWidth;
uniform bool circuitMapReady;
uniform float circuitMapMix;
uniform int circuitMapPart;`,Ce=`if (circuitMapMix > 0.5) {
  int mapCode = circuitMapReady
    ? int(texelFetch(circuitMapCodes, ivec2(gl_VertexID % circuitMapWidth, gl_VertexID / circuitMapWidth), 0).r * 255.0 + 0.5)
    : 0;
  vec4 mapColor = mapCode > 0 && (circuitMapPart == 0 || circuitMapPart == mapCode)
    ? texelFetch(circuitMapPalette, ivec2(mapCode, 0), 0)
    : vec4(0.0);
  vCodeColor = vec4(mapColor.rgb * mapColor.a, mapColor.a);
}`,we=`
      if (circuitMapMix > 0.5) {
        diffuseColor.rgb = vCodeColor.a > 0.0
          ? mix(circuitMapBase, vCodeColor.rgb / vCodeColor.a, vCodeColor.a)
          : circuitMapBase;
      }`,Z=`_visual_field`,Q=`_visual_codes`,Te=e=>`attribute vec3 ${Z};
attribute vec2 ${Q};
uniform vec2 visualXDecode;
uniform vec2 visualYDecode;
uniform vec2 visualSigmaDecode;
uniform float visualAreaClass[${e}];
varying vec3 vVisualField;
varying vec2 vVisualArea;
varying vec4 vVisualAreaClass;`,Ee=`float visualIn = step(0.5, ${Q}.x);
vVisualField = visualIn * vec3(
  ${Z}.x * visualXDecode.y + visualXDecode.x,
  ${Z}.y * visualYDecode.y + visualYDecode.x,
  ${Z}.z * visualSigmaDecode.y + visualSigmaDecode.x);
vVisualArea = vec2(visualIn * ${Q}.x, visualIn);
int visualBorderClass = int(visualAreaClass[int(${Q}.y + 0.5)] + 0.5);
vVisualAreaClass = vec4(equal(ivec4(visualBorderClass), ivec4(1, 2, 3, 4)));`,De=`varying vec3 vVisualField;
varying vec2 vVisualArea;
varying vec4 vVisualAreaClass;
uniform float visualAreasMix;
uniform float visualMix;
uniform vec3 visualProbe;
uniform float visualMeasured;

// exp(-x) I0(x), x >= 0 (Abramowitz & Stegun 9.8.1–9.8.2).
float visualI0e(float x) {
  if (x < 3.75) {
    float y = x * x / 14.0625;
    return (1.0 + y * (3.5156229 + y * (3.0899424 + y * (1.2067492 + y * (0.2659732 + y * (0.0360768
      + y * 0.0045813)))))) * exp(-x);
  }
  float y = 3.75 / x;
  return (0.39894228 + y * (0.01328592 + y * (0.00225319 + y * (-0.00157565 + y * (0.00916281
    + y * (-0.02057706 + y * (0.02635537 + y * (-0.01647633 + y * 0.00392377)))))))) / sqrt(x);
}

// The share of a unit-volume Gaussian pRF inside the dot, as predictedResponse (core/learning/visual-field.ts) computes it.
float visualCovered(float d, float r, float s) {
  float a = max(0.0, d - 6.0 * s);
  float b = min(r, d + 6.0 * s);
  if (a >= b) return 0.0;
  float h = (b - a) / 24.0;
  float total = 0.0;
  for (int i = 0; i <= 24; i++) {
    float rho = a + float(i) * h;
    float weight = i == 0 || i == 24 ? 1.0 : (i % 2 == 1 ? 4.0 : 2.0);
    total += weight * rho * exp(-(rho - d) * (rho - d) / (2.0 * s * s)) * visualI0e(rho * d / (s * s));
  }
  return total * h / (3.0 * s * s);
}`,Oe=`attribute vec4 _user_map;
attribute vec4 _user_map_previous;
uniform float userMapBlend;
uniform int userMapMoving;
varying vec4 vUserMap;`,ke=`vUserMap = _user_map;
if (userMapBlend < 1.0) {
  vec4 moved = mix(_user_map_previous, _user_map, userMapBlend);
  if (userMapMoving == 0) vUserMap.xy = moved.xy;
  else vUserMap.zw = moved.zw;
}`,Ae=`varying vec4 vUserMap;
uniform bool userMapReady0;
uniform bool userMapReady1;
uniform vec3 userMapBase;
${z}`,je=`
      bool userMapDrawn0 = userMapOn0 && userMapReady0;
      bool userMapDrawn1 = userMapOn1 && userMapReady1;
      if ((userMapDrawn0 || userMapDrawn1) && userMapGreys()) diffuseColor.rgb = userMapBase;`,Me=`
      vec4 userMapMapped0 = userMapDrawn0 && vUserMap.y >= 0.5
        ? userMapColour0(vUserMap.x / vUserMap.y) : vec4(0.0);
      vec4 userMapMapped1 = userMapDrawn1 && vUserMap.w >= 0.5
        ? userMapColour1(vUserMap.z / vUserMap.w) : vec4(0.0);
      ${U(`diffuseColor.rgb`)}`,[Ne,Pe,Fe]=K.areas.map(e=>e.toFixed(3)),Ie=e=>`vec3(${e.map(e=>e.toFixed(1)).join(`, `)})`,Le=`
      if (visualMix > 0.5) {
        vec3 tone = vec3(${K.outside.toFixed(3)});
        float share = vVisualArea.y;
        // A derivative is undefined beside a branch its neighbour skips, so each is taken before it.
        vec3 field = vVisualField / max(share, 1e-3);
        float eccentricity = length(field.xy);
        float eccentricityStep = fwidth(eccentricity);
        float s = max(field.z, 1e-3);
        float q = visualProbe.z * visualProbe.z / (2.0 * s * s);
        float centred = q < 1e-3 ? q * (1.0 - 0.5 * q) : 1.0 - exp(-q);
        float response = visualProbe.z >= 0.0
          ? visualCovered(distance(field.xy, visualProbe.xy), visualProbe.z, s) / centred : 0.0;
        float responseStep = fwidth(response);
        if (share >= 0.5) {
          float area = floor(vVisualArea.x / share + 0.5);
          tone = vec3(area < 1.5 ? ${Ne} : area < 2.5 ? ${Pe} : ${Fe});
          if (eccentricity > visualMeasured) tone *= ${K.extrapolated.toFixed(3)};
          float line = 1.0 - smoothstep(0.0, 1.5 * eccentricityStep, abs(eccentricity - visualMeasured));
          tone = mix(tone, vec3(${K.line.toFixed(3)}), 0.7 * line);
        }
        if (visualAreasMix > 0.5) {
          float classes[5] = float[5](vVisualAreaClass.x, vVisualAreaClass.y, vVisualAreaClass.z,
            vVisualAreaClass.w, 1.0 - dot(vVisualAreaClass, vec4(1.0)));
          float first = 0.0;
          float second = 0.0;
          for (int i = 0; i < 5; i++) {
            if (classes[i] > first) {
              second = first;
              first = classes[i];
            } else if (classes[i] > second) {
              second = classes[i];
            }
          }
          float gap = first - second;
          float border = 1.0 - smoothstep(0.0, max(fwidth(gap), 1e-6), gap);
          tone = mix(tone, vec3(${K.border.toFixed(3)}), border);
        }
        if (share >= 0.5 && visualProbe.z >= 0.0) {
          float drawn = smoothstep(${g} - responseStep,
            ${g} + responseStep, response);
          float share = clamp((response - ${g}) / ${(1-g).toFixed(3)}, 0.0, 1.0);
          vec3 hot = mix(${Ie(d[0])}, ${Ie(d[1])}, share);
          tone = mix(tone, sRGBTransferEOTF(vec4(hot, 1.0)).rgb, drawn);
        }
        diffuseColor.rgb = tone;
      }`;function Re(e,n,r,i=null,a=N(),o={network:null,territory:null,thickness:null,network17:null,circuitMap:null}){let s=new t,{defines:c}=s;l.prototype.copy.call(s,e.material),s.defines=c,s.roughness=r.tissue.roughness,s.ior=r.tissue.ior,s.specularIntensity=r.tissue.specular_intensity;let u=n.kind===`cortex`||n.kind===`non-region`,d=t=>{let r=e.geometry.getAttribute(t);if(!r||r.itemSize!==1||r.count!==e.geometry.attributes.position.count)throw s.dispose(),Error(`Missing source shading attribute ${t}: ${n.id}`)};if(u){for(let e of[`_sulc`,`_openness`,`_t1`])d(e);if(i){for(let[t,r]of[[Z,3],[Q,2]])if(e.geometry.getAttribute(t)?.itemSize!==r)throw s.dispose(),Error(`Missing visual-field attribute ${t}: ${n.id}`)}let t=(t,n)=>n&&e.geometry.getAttribute(t)?n:null;_e(s,r,t(`_network`,o.network),t(`_territory`,o.territory),o.thickness,o.network17,o.circuitMap,i,a,x()||S())}else e.geometry.getAttribute(`_openness`)&&(d(`_openness`),ve(s,r)),G(s,a);return s}function ze(e,t){Ve(e,[`_field_x`,`_field_y`,`_prf_sigma`],Z,t),Ve(e,[`_visual_area`,`_wang_area`],Q,t)}function Be(e){return e instanceof o&&e.getX===o.prototype.getX&&(!e.normalized||e.array instanceof Uint8Array||e.array instanceof Uint16Array)}function Ve(e,t,n,r){let i=t.map(t=>{let n=e.getAttribute(t);if(n?.itemSize!==1)throw Error(`Missing visual-field attribute ${t}: ${r}`);return n}),{array:a,normalized:s,count:c}=i[0];if(i.some(e=>e.array.constructor!==a.constructor||e.normalized!==s||e.count!==c))throw Error(`Visual-field attributes ${t.join(`, `)} differ in type: ${r}`);let l=a.constructor,u=new o(new l(c*t.length),t.length,s),d=u.array;i.forEach((e,n)=>{if(Be(e)){let r=e.array;for(let e=0,i=n;e<c;e+=1,i+=t.length)d[i]=r[e]}else for(let t=0;t<c;t+=1)u.setComponent(t,n,e.getX(t))});for(let n of t)e.deleteAttribute(n);e.setAttribute(n,u)}function He(e,t,n){let r=n.appearance.field_ranges,[i,o]=Y(r,`_FIELD_X`),[s,l]=Y(r,`_FIELD_Y`),[u,d]=Y(r,`_PRF_SIGMA`),f=new c,p=new a;for(let n of t){let{geometry:t}=n,r=t.getAttribute(Q);if(!r)continue;let a=t.getAttribute(Z),c=t.getAttribute(`position`);n.updateWorldMatrix(!0,!1);for(let t=0;t<r.count;t+=1){if(r.getX(t)<.5)continue;let m=a.getZ(t)*d+u,h=Math.hypot(a.getX(t)*o+i-e.x,a.getY(t)*l+s-e.y);h>e.radius+6*m||v(h,e.radius,m)<.159||f.expandByPoint(p.fromBufferAttribute(c,t).applyMatrix4(n.matrixWorld))}}return f.isEmpty()?null:f}function Ue(e,t,n,r){let i=n.appearance.field_ranges,[a,o]=Y(i,`_FIELD_X`),[s,c]=Y(i,`_FIELD_Y`),l=n.retinotopy.measured_eccentricity_deg,u=null;for(let n of t.meshes){let t=r.get(n.userData.region_id);if(t.kind!==`cortex`||t.hemisphere!==e)continue;let{geometry:i}=n,d=i.getAttribute(Q),f=i.getAttribute(Z),p=0;for(let e=0;e<d.count;e+=1){let t=Math.hypot(f.getX(e)*o+a,f.getY(e)*c+s);d.getX(e)===1&&t<=l&&(p+=1)}p>(u?.count??0)&&(u={id:t.id,count:p})}if(!u)throw Error(`No ${e} region holds predicted V1.`);return u.id}function We(e,t,n){let r=e.object,i=r?.geometry?.getAttribute(Q);if(!r||!e.face||!i)return null;let a=$(r,e.point,e.face);if(!a)return null;let{a:o,b:s,c}=e.face,l=[o,s,c],u=l.map((e,t)=>i.getX(e)>=.5?a.getComponent(t):0),d=u[0]+u[1]+u[2];if(d<.5)return null;let f=t.appearance.field_ranges,p=r.geometry.getAttribute(Z),m=n.get(r.userData.region_id),h=(e,t)=>{let[n,r]=Y(f,e),i=t===0&&p.normalized&&p.array instanceof Uint16Array?r/131070:0,a=e=>{let a=p.getComponent(e,t)*r+n;return(m.hemisphere===`right`?a>0:a<0)&&Math.abs(a)<=i?0:a};return l.reduce((e,t,n)=>e+u[n]*a(t),0)/d},g=Math.round(l.reduce((e,t,n)=>e+u[n]*i.getX(t),0)/d),_=t.retinotopy.areas.find(e=>e.code===g)?.name;if(!_)throw Error(`Visual-area code ${g} is not published.`);return{x:h(`_FIELD_X`,0),y:h(`_FIELD_Y`,1),sigma:h(`_PRF_SIGMA`,2),area:_,hemisphere:m.hemisphere}}function $(e,t,{a:n,b:r,c:i}){let o=e.geometry.getAttribute(`position`);return s.getBarycoord(e.worldToLocal(t.clone()),new a().fromBufferAttribute(o,n),new a().fromBufferAttribute(o,r),new a().fromBufferAttribute(o,i),new a)}function Ge(e,t,n){let r=e.object,i=r?.geometry?.getAttribute(Q);if(!r||!e.face||!i)return null;let a=$(r,e.point,e.face);if(!a)return null;let o=new Map,{a:s,b:c,c:l}=e.face;[s,c,l].forEach((e,t)=>{let n=Math.round(i.getY(e));o.set(n,(o.get(n)??0)+a.getComponent(t))});let[u]=[...o].reduce((e,t)=>t[1]>e[1]?t:e);if(u===0)return null;let d=t.retinotopy.visual_areas.areas.find(e=>e.code===u)?.name;if(!d)throw Error(`Named visual-area code ${u} is not published.`);return{name:d,hemisphere:n.get(r.userData.region_id).hemisphere}}function Ke(e,t){let n=Array.from({length:t},()=>new Set);for(let t of e){let e=t.geometry.getAttribute(Q);if(!e)throw Error(`No named visual areas on ${t.userData.region_id}.`);let r=t.geometry.getIndex(),i=t=>Math.round(e.getY(r?r.getX(t):t));for(let t=0;t<(r?r.count:e.count);t+=3){let[e,r,a]=[i(t),i(t+1),i(t+2)];for(let[t,i]of[[e,r],[r,a],[a,e]])t&&i&&t!==i&&(n[t].add(i),n[i].add(t))}}let r=new Float32Array(t),i=[...n.keys()].slice(1).sort((e,t)=>n[t].size-n[e].size||e-t);for(let e of i){let t=new Set([...n[e]].map(e=>r[e])),i=[1,2,3,4].find(e=>!t.has(e));if(i===void 0)throw Error(`Named visual area ${e} meets areas of all four border classes.`);r[e]=i}return r}function qe(e,t,n){let r=t.visualAreaClass.value;e&&!r.some(e=>e>0)&&r.set(Ke(n,r.length)),t.visualAreasMix.value=+!!e}export{C as A,ee as C,T as D,E,b as M,y as N,S as O,F as S,D as T,G as _,He as a,R as b,Re as c,ae as d,fe as f,ne as g,q as h,Ge as i,O as j,w as k,Y as l,ce as m,ze as n,We as o,ge as p,qe as r,Ue as s,$ as t,ie as u,te as v,A as w,L as x,N as y};