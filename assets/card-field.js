import{W as O,S as T,O as Y,P as B,I as V,a as p,D as U,b as I,V as X,c as j,d as W,e as G,M as _}from"./three.module.js";const N="[data-card]",Q=16,J=`
  precision highp float;

  attribute vec4  aRect;   // x, y, width, height in CSS pixels (document space)
  attribute float aHue;
  attribute float aSeed;
  attribute float aHover;

  varying vec2  vUv;
  varying vec2  vSize;
  varying vec2  vOrigin;
  varying float vHue;
  varying float vSeed;
  varying float vHover;

  void main(){
    // Plane spans -0.5..0.5, so scaling by the rect size and offsetting by its
    // centre lands the quad exactly on the card's box.
    vec2 centre = aRect.xy + aRect.zw * 0.5;
    vec2 dom = centre + position.xy * aRect.zw;

    // Flip V: world Y grows upward, DOM Y grows downward.
    vUv = vec2(uv.x, 1.0 - uv.y);
    vSize = aRect.zw;
    vOrigin = aRect.xy;
    vHue = aHue;
    vSeed = aSeed;
    vHover = aHover;

    gl_Position = projectionMatrix * modelViewMatrix * vec4(dom.x, -dom.y, 0.0, 1.0);
  }
`,K=`
  precision highp float;

  uniform float uTime;
  uniform vec2  uPointer;   // viewport-space pointer, CSS pixels
  uniform float uRadius;
  uniform float uDark;

  varying vec2  vUv;
  varying vec2  vSize;
  varying vec2  vOrigin;
  varying float vHue;
  varying float vSeed;
  varying float vHover;

  // -- value noise ----------------------------------------------------------
  vec2 hash2(vec2 p){
    p = vec2(dot(p, vec2(127.1, 311.7)), dot(p, vec2(269.5, 183.3)));
    return fract(sin(p) * 43758.5453) * 2.0 - 1.0;
  }

  float noise(vec2 p){
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(dot(hash2(i + vec2(0.0, 0.0)), f - vec2(0.0, 0.0)),
          dot(hash2(i + vec2(1.0, 0.0)), f - vec2(1.0, 0.0)), u.x),
      mix(dot(hash2(i + vec2(0.0, 1.0)), f - vec2(0.0, 1.0)),
          dot(hash2(i + vec2(1.0, 1.0)), f - vec2(1.0, 1.0)), u.x),
      u.y);
  }

  float fbm(vec2 p){
    float sum = 0.0, amp = 0.5;
    for (int i = 0; i < 5; i++){
      sum += amp * noise(p);
      p *= 2.02;
      amp *= 0.5;
    }
    return sum;
  }

  // Signed distance to a rounded box, so the shader honours the same corner
  // radius the CSS uses instead of painting a hard rectangle behind it.
  float roundedBox(vec2 p, vec2 halfSize, float r){
    vec2 q = abs(p) - halfSize + r;
    return min(max(q.x, q.y), 0.0) + length(max(q, 0.0)) - r;
  }

  // A cosine palette drifts out of the violet family as the phase offsets move,
  // which produced warm browns. This ramps between three fixed violets instead,
  // so data-hue can only shift the blue/magenta balance -- never the family.
  vec3 hueColor(float h, float t){
    vec3 deep = vec3(0.13, 0.09, 0.26);
    vec3 mid  = vec3(0.38, 0.24, 0.66);
    vec3 hot  = vec3(0.62, 0.46, 0.96);

    vec3 col = mix(deep, mid, smoothstep(0.0, 0.58, t));
    col = mix(col, hot, smoothstep(0.58, 1.0, t));

    col.r *= mix(0.82, 1.18, h);
    col.b *= mix(1.14, 0.90, h);
    return col;
  }

  void main(){
    vec2 px = (vUv - 0.5) * vSize;
    float d = roundedBox(px, vSize * 0.5, uRadius);

    // Antialiased mask, one pixel of feather.
    float mask = 1.0 - smoothstep(-1.0, 1.0, d);
    if (mask <= 0.001) discard;

    // Flow field, scaled so the pattern is the same physical size on every card
    // regardless of its aspect ratio.
    vec2 q = px / 240.0;
    float t = uTime * 0.06 + vSeed * 10.0;

    float warp = fbm(q * 1.6 + vec2(t, -t * 0.7));
    float field = fbm(q * 2.4 + warp * 1.4 + vec2(-t * 0.5, t * 0.3));

    float band = field * 0.5 + 0.5;

    vec3 col = hueColor(vHue, band + vSeed * 0.2);

    // Pointer glow, in the card's own coordinate space.
    vec2 localPointer = uPointer - vOrigin;
    float pd = distance(localPointer, vUv * vSize) / max(vSize.x, vSize.y);
    float glow = exp(-pd * pd * 9.0) * vHover;

    col += vec3(0.55, 0.42, 0.85) * glow * 0.30;

    // Edge light: brighten just inside the border so the card reads as a solid
    // object rather than a gradient blob.
    float edge = (1.0 - smoothstep(-2.5, 0.0, d)) * smoothstep(-14.0, -2.5, d);
    col += vec3(0.62, 0.52, 0.95) * edge * (0.18 + vHover * 0.45);

    float intensity = mix(0.50, 0.66, vHover);
    // Dark grounds need less light to read; light grounds need more presence.
    intensity *= mix(1.25, 1.0, uDark);

    gl_FragColor = vec4(col * intensity, mask * mix(0.82, 1.0, vHover));
  }
`;function $(){const b=document.getElementById("cards-gl"),i=[...document.querySelectorAll(N)];if(!b||i.length===0)return null;let n;try{n=new O({canvas:b,alpha:!0,antialias:!1})}catch{return null}if(!n.getContext())return null;n.setPixelRatio(Math.min(window.devicePixelRatio,2)),n.setClearAlpha(0);const S=new T,c=new Y(0,1,0,-1,-100,100),s=i.length,h=new B(1,1),a=new V;a.index=h.index,a.attributes.position=h.attributes.position,a.attributes.uv=h.attributes.uv,a.instanceCount=s;const u=new Float32Array(s*4),A=new Float32Array(s),z=new Float32Array(s),w=new Float32Array(s);i.forEach((t,o)=>{A[o]=Number.parseFloat(t.dataset.hue??"0")||0,z[o]=o*.37});const g=new p(u,4),y=new p(w,1);g.setUsage(U),y.setUsage(U),a.setAttribute("aRect",g),a.setAttribute("aHue",new p(A,1)),a.setAttribute("aSeed",new p(z,1)),a.setAttribute("aHover",y),a.boundingSphere=new I(new X,1e6);const f=new j({vertexShader:J,fragmentShader:K,transparent:!0,side:G,depthTest:!1,depthWrite:!1,uniforms:{uTime:{value:0},uPointer:{value:new W(-9999,-9999)},uRadius:{value:Q},uDark:{value:0}}}),H=new _(a,f);H.frustumCulled=!1,S.add(H);const r=i.map(()=>({x:0,y:0,w:0,h:0})),R=new Float32Array(s);function x(){const t=window.scrollX,o=window.scrollY;i.forEach((e,v)=>{const m=e.getBoundingClientRect();r[v].x=m.left+t,r[v].y=m.top+o,r[v].w=m.width,r[v].h=m.height})}function C(){const t=window.innerWidth,o=window.innerHeight;n.setSize(t,o,!1),c.left=0,c.right=t,c.top=0,c.bottom=-o,c.updateProjectionMatrix(),x()}const E=window.matchMedia("(prefers-color-scheme: dark)"),P=()=>{f.uniforms.uDark.value=E.matches?1:0};P();const F=new AbortController,{signal:l}=F;E.addEventListener("change",P,{signal:l}),i.forEach((t,o)=>{const e=()=>{R[o]=t.matches(":hover, :focus-within")?1:0};for(const v of["pointerenter","pointerleave","focusin","focusout"])t.addEventListener(v,e,{signal:l});e()}),window.addEventListener("pointermove",t=>{f.uniforms.uPointer.value.set(t.clientX,t.clientY)},{passive:!0,signal:l}),window.addEventListener("resize",C,{signal:l}),window.addEventListener("load",x,{signal:l});const D=new ResizeObserver(x);i.forEach(t=>D.observe(t)),C();const q=performance.now();let d=null;function M(){const t=window.scrollY,o=window.scrollX;for(let e=0;e<s;e++)u[e*4+0]=r[e].x-o,u[e*4+1]=r[e].y-t,u[e*4+2]=r[e].w,u[e*4+3]=r[e].h,w[e]+=(R[e]-w[e])*.12;g.needsUpdate=!0,y.needsUpdate=!0,f.uniforms.uTime.value=(performance.now()-q)/1e3,n.render(S,c)}function k(){d=requestAnimationFrame(k),M()}function L(){document.hidden?(cancelAnimationFrame(d),d=null):d===null&&k()}return document.addEventListener("visibilitychange",L,{signal:l}),L(),document.documentElement.classList.add("gl-ready"),{destroy(){F.abort(),d!==null&&cancelAnimationFrame(d),n.clear(),D.disconnect(),a.dispose(),h.dispose(),f.dispose(),n.dispose(),document.documentElement.classList.remove("gl-ready")}}}export{$ as mountCardField};
