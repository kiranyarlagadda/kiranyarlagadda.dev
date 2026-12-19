import{m as Ie}from"./sound.js";function Pe(t){if(t!==null&&typeof t=="object"){for(const o of Object.values(t))Pe(o);Object.freeze(t)}return t}const ze=Pe([[32,3,1,["42","53","46","48","14","76","28"]],[29,2,-1,["32","25","08","63","44","57","78"]],[26,2,1,["52","64","88","13","34","26","47"]]]);function O(t){return ze[t-1]}function ie(t){return t>=7?["crown",180]:t>=5?["eel",100]:t>=3?["fan",50]:t===2?["pearl",20]:null}function Ke(t,o,s){return O(t)[3].indexOf(String(o)+String(s))}function Ue(t,o){if(t.phase!=="wet"||o.tick!==t.tick+1)return[];const s=[],{dive:a}=o;o.y>=2&&o.tick%O(a)[1]===0&&s.push("pulse");const i=o.taken&~t.taken,c=O(a)[3];for(let f=0;f<c.length;f+=1)if(i&1<<f){const x=ie(Number(c[f][1]));x&&s.push(x[0])}return o.phase==="lost"?s.push("loss"):(o.phase==="receipt"||o.phase==="complete")&&s.push("bank"),s}function Be(t,o){const s=Ie(t,"undertow",o.sound);let a=!1;return{transition(i,c){for(const f of Ue(i,c))s.play(f)},setEnabled(i){s.setEnabled(i)},unlock(){s.unlock()},stop(){s.stop()},dispose(){a||(a=!0,s.dispose())}}}const xe={ArrowUp:"U",KeyW:"U",ArrowDown:"D",KeyS:"D",ArrowLeft:"L",KeyA:"L",ArrowRight:"R",KeyD:"R"},Oe=[{dir:"U",label:"Up"},{dir:"D",label:"Down"},{dir:"L",label:"Left"},{dir:"R",label:"Right"}],_e=`
.undertow-pad {
  display: flex;
  gap: 8px;
  touch-action: none;
}
.undertow-pad .undertow-key {
  flex: 1 1 0;
  padding: 0;
  min-width: 44px;
  min-height: 44px;
  font: inherit;
  font-size: 12px;
  font-weight: 700;
  color: #eef1f8;
  background: #102940;
  border: 2px solid #5eead4;
  border-radius: 8px;
  cursor: pointer;
}
.undertow-pad .undertow-key:active {
  background: #04050a;
  border-color: #ffb454;
}
.undertow-pad .undertow-key:focus-visible {
  outline: 2px solid #ffb454;
  outline-offset: 2px;
}
`;let V=null,he=0;function We(t,o,s){const a=new Map;let i=null;const c=new Map,f=[];let x=!1;o.classList.add("undertow-pad"),he+=1,V||(V=document.createElement("style"),V.textContent=_e,document.head.append(V));for(const{dir:r,label:h}of Oe){const C=document.createElement("button");C.type="button",C.className="undertow-key",C.dataset.dir=r,C.setAttribute("aria-label",h),C.textContent=h,o.append(C),f.push(C)}const P=(r,h)=>{typeof h.setPointerCapture=="function"&&(h.setPointerCapture(r),c.set(r,h))},g=r=>{const h=c.get(r);c.delete(r),h&&typeof h.releasePointerCapture=="function"&&h.releasePointerCapture(r)},A=(r,h)=>{if(!a.has(r)){if(h==="D"&&s.pressDown()===!0){a.clear(),a.set(r,"D"),i=null;return}s.canSwim()&&(a.set(r,h),i={id:r,dir:h})}},k=r=>{a.delete(r)},y=r=>{a.delete(r),i&&i.id===r&&(i=null)},v=r=>{if(r.target!==t||r.ctrlKey||r.altKey||r.shiftKey||r.metaKey)return;const h=xe[r.code];h&&(r.preventDefault(),!r.repeat&&A(r.code,h))},M=r=>{xe[r.code]&&k(r.code)},D=()=>S(),N=r=>{const h=r.target instanceof Element?r.target.closest("button"):null;return h?h.dataset.dir:void 0},z=r=>{const h=N(r);h&&(t.focus(),r.preventDefault(),A(r.pointerId,h),a.has(r.pointerId)&&P(r.pointerId,r.target.closest("button")))},$=r=>{N(r)&&(k(r.pointerId),g(r.pointerId))},_=r=>{N(r)&&(y(r.pointerId),g(r.pointerId))},L=r=>{c.delete(r.pointerId),a.has(r.pointerId)&&y(r.pointerId)},b=r=>{const h=N(r);!h||r.detail!==0||(A("pad-key",h),k("pad-key"))};t.addEventListener("keydown",v),t.addEventListener("keyup",M),t.addEventListener("blur",D),o.addEventListener("pointerdown",z),o.addEventListener("pointerup",$),o.addEventListener("pointercancel",_),o.addEventListener("lostpointercapture",L),o.addEventListener("click",b);const K=()=>{const r=i;if(i=null,r)return r.dir;let h=".";for(const C of a.values())h=C;return h},S=()=>{a.clear(),i=null;for(const r of[...c.keys()])g(r)};return{take:K,clear:S,dispose:()=>{if(!x){x=!0,t.removeEventListener("keydown",v),t.removeEventListener("keyup",M),t.removeEventListener("blur",D),o.removeEventListener("pointerdown",z),o.removeEventListener("pointerup",$),o.removeEventListener("pointercancel",_),o.removeEventListener("lostpointercapture",L),o.removeEventListener("click",b),S();for(const r of f)r.remove();o.classList.remove("undertow-pad"),he-=1,he<=0&&V&&(V.remove(),V=null)}}}}const Fe={D:[0,1],U:[0,-1],L:[-1,0],R:[1,0],".":[0,0]};function me(t,o,s){return Math.min(s,Math.max(o,t))}function ke(t,o){const[,s,a]=O(t),i=Math.floor(o/s),c=a*(Math.floor(i/2)%2===1?-1:1);return{inTicks:s-o%s,upper:c,deep:-c}}function De(t,o,s,a,i){const[c,f]=Fe[i],{inTicks:x,upper:P,deep:g}=ke(t,o),A=me(s+c,0,8),k=me(a+f,A===4?0:1,8),y=x===1&&k>=2,v=y?k>=5?g:P:0;return{swimX:A,swimY:k,x:me(A+v,0,8),y:k,pushed:y}}function Te(){return{phase:"deck",dive:1,x:4,y:0,tick:0,air:32,taken:0,bank:0,landed:0,returns:0,lastAward:0}}function ye(t,o){const s=O(t)[3];let a=0,i=0;for(let f=0;f<s.length;f+=1)o&1<<f&&(a+=1,i+=ie(Number(s[f][1]))[1]);const c=5*a*(a-1);return{n:a,base:i,pairs:c,subtotal:i+c}}function Ye(t){const o=Ke(t.dive,t.x,t.y);if(o<0)return t;const s=1<<o;if(t.taken&s)return t;const a=t.taken|s,{n:i}=ye(t.dive,a),c=i>=3?Math.max(0,t.air-3):t.air;return{...t,taken:a,air:c}}function He(t){if(t.phase!=="deck"&&t.phase!=="receipt")return t;const o=t.phase==="receipt"?t.dive+1:t.dive;return{...t,phase:"wet",dive:o,x:4,y:0,tick:0,air:O(o)[0],taken:0,lastAward:0}}function je(t){if(t.phase!=="wet"||t.x!==4||t.y!==0||t.tick<1)return t;const{n:o,subtotal:s}=ye(t.dive,t.taken),a=s+(o?2*t.air:0);return{...t,phase:t.dive===3?"complete":"receipt",bank:t.bank+a,landed:t.landed+o,returns:t.returns+1,lastAward:a}}function Xe(t,o){if(t.phase!=="wet")return t;const s=De(t.dive,t.tick,t.x,t.y,t.tick===0?"D":o);let a={...t,tick:t.tick+1,air:t.air-1,x:s.x,y:s.y};return a.y===0?je(a):(a=Ye(a),a.air===0?{...a,phase:"lost"}:a)}const be="#04050a",ce="#102940",re="#eef1f8",I="#5eead4",G="#ffb454",de="#ff5c7a",le=90,Ae=90,$e=480,Ve=48,Ze=`
.undertow-view {
  position:absolute;
  inset:0;
  display:grid;
  grid-template-areas:'chart controls' 'chart pad';
  grid-template-columns:auto minmax(0,1fr);
  grid-template-rows:1fr 48px;
  align-items:center;
  gap:8px 16px;
  padding:10px;
  color:${re};
  background:${be};
  font:600 14px/1.25 system-ui,sans-serif;
  font-variant-numeric:tabular-nums;
}
.undertow-chart {grid-area:chart}
.undertow-controls {
  grid-area:controls;
  display:grid;
  gap:12px;
}
.undertow-title {
  display:flex;
  align-items:center;
  gap:6px;
  color:${I};
  letter-spacing:.12em;
  text-transform:uppercase;
}
.undertow-instruments {
  display:grid;
  grid-template-columns:1fr 1fr;
  align-items:center;
  gap:8px 0;
}
.undertow-view p {margin:0}
.undertow-bank,.undertow-cargo {color:${G}}
.undertow-marker {color:${de}}
.undertow-hatch,.undertow-result,.undertow-pulse,.undertow-marker {
  grid-column:1/-1;
}
.undertow-instruments p:empty {display:none}
.undertow-hatch {
  background:${ce};
  color:${I};
  padding:4px;
}
.undertow-hatch.undertow-hatching {
  color:${de};
  background:repeating-linear-gradient(45deg,#ff5c7a33 0 6px,transparent 6px 12px);
}
.undertow-tank {display:flex;gap:2px}
.undertow-tank span {flex:1;height:7px;border:1px solid ${I}}
.undertow-tank .undertow-filled {background:${I}}
.undertow-pad {grid-area:pad;height:48px}
.undertow-view.undertow-narrow {
  grid-template-areas:'chart controls' 'pad pad';
  gap:0 7px;
  padding:0 4px;
  font-size:11px;
  line-height:13px;
}
.undertow-narrow .undertow-controls {
  grid-template-columns:1fr auto;
  align-items:center;
  gap:4px 0;
}
.undertow-narrow .undertow-title {font-size:10px;letter-spacing:0;gap:2px}
.undertow-narrow .undertow-control {padding:0 3px}
.undertow-narrow .undertow-actions {grid-area:1/2}
.undertow-narrow .undertow-instruments {grid-area:2/1/3/3}
.undertow-narrow .undertow-title:has(~ .undertow-actions .undertow-replay:not([hidden])) {display:none}
.undertow-tiny .undertow-title {font-size:9px}
.undertow-tiny .undertow-controls {font-size:10px;line-height:11px;gap:1px}
.undertow-narrow .undertow-instruments {gap:1px 0}
.undertow-tiny .undertow-instruments {row-gap:0}
.undertow-narrow .undertow-hatch {padding:1px 3px}
.undertow-narrow .undertow-marker {display:none}
.undertow-narrow .undertow-actions {gap:4px}
.undertow-live {
  position:absolute;
  width:1px;
  height:1px;
  overflow:hidden;
  clip:rect(0 0 0 0);
  white-space:nowrap;
}
`;let Z=null,we=0;function qe(t,o,s){if(!(t>0)||!(o>0))return null;const a=t<$e?Ve:0,i=a?Math.min(o-a,t*.52):Math.min(o-20,t*.58,t-240),c=9*Math.floor(i/9),f=Math.min(s>0?s:1,2);return{side:c,cell:c/9,dpr:f,width:c*f,height:c*f}}function Le(t){const o=ye(t.dive,t.taken),s=t.phase==="wet",a=t.phase==="receipt"||t.phase==="complete";return{phase:t.phase,dive:t.dive,air:t.air,bank:t.bank,n:o.n,cargo:o.subtotal,base:o.base,pairs:o.pairs,remaining:O(t.dive)[3].length-o.n,drain:o.n>=2,minUp:t.y,forecast:s?ke(t.dive,t.tick):null,warning:s&&t.air<=t.y+4,forfeit:t.phase==="lost",receipt:a?{base:o.base,pairs:o.pairs,oxygen:o.n?2*t.air:0,award:t.lastAward,bank:t.bank}:null}}function Me(t){return t<0?"←":"→"}function Ge(t){const o=document.createElement("div");o.className="undertow-view";const s=document.createElement("canvas");s.className="undertow-chart",s.setAttribute("role","img"),s.setAttribute("aria-label","Undertow chart");const a=document.createElement("div");a.className="undertow-controls";const i=document.createElement("div");i.className="undertow-instruments";const c=e=>{const u=document.createElement("p");return u.className=e,i.append(u),u},f=c("undertow-dive"),x=c("undertow-bank"),P=c("undertow-cargo"),g=c("undertow-remaining"),A=c("undertow-marker"),k=c("undertow-air"),y=document.createElement("div");y.className="undertow-tank";const v=[];for(let e=0;e<8;e+=1){const u=document.createElement("span");y.append(u),v.push(u)}const M=c("undertow-pulse"),D=document.createElement("div");D.className="undertow-hatch";const N=c("undertow-result");i.append(f,x,P,g,A,k,y,M,D,N);const z=document.createElement("div");z.className="undertow-pad";const $=document.createElement("div");$.className="undertow-live",$.setAttribute("aria-live","polite"),o.append(s,a,z,$);const _=document.createElement("div");_.className="undertow-title",_.innerHTML=`<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
    <path d="M1 4h7m8 0h7M4 17C-1 23 17 24 21 16"/>
    <path stroke="${re}" d="M6 14v-3a6 6 0 0 1 12 0v3Z"/>
    <path fill="${G}" stroke="none" d="m12 14 1 3 3 1-3 1-1 3-1-3-3-1 3-1Z"/>
  </svg><span></span>`,a.append(_,i),t.append(o),we+=1,Z||(Z=document.createElement("style"),Z.textContent=Ze,document.head.append(Z));let L=null,b=null,K=0,S=null,m=null,r=!1;const h=()=>typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches,C=e=>{const u=document.createElement("p");u.textContent=e,$.replaceChildren(u)},se=(e,u)=>{const n=O(e.dive)[3],l=[];for(let E=0;E<n.length;E+=1)u&1<<E&&l.push(n[E]);return`Caught ${l.join(", ")}`},ae=(e,u)=>{if(e.phase==="lost")return"Cargo forfeited";if(!u.receipt)return"";const n=u.receipt;return`Base ${n.base} · Pairs ${n.pairs} · Oxygen ${n.oxygen} · Bank ${n.bank}`},p=(e,u,n,l,E)=>{const d=E*.28;if(e.beginPath(),u==="pearl"){e.arc(n,l,d,0,Math.PI*2),e.fill();return}if(u==="fan"){e.moveTo(n-d,l+d*.8),e.arc(n,l+d*.8,d*1.2,Math.PI,0),e.closePath(),e.fill(),e.strokeStyle=be,e.lineWidth=1,e.beginPath(),e.moveTo(n,l+d*.8),e.lineTo(n-d*.7,l-d*.5),e.moveTo(n,l+d*.8),e.lineTo(n+d*.7,l-d*.5),e.stroke();return}if(u==="eel"){e.moveTo(n-d,l-d*.5),e.lineTo(n-d*.3,l+d*.5),e.lineTo(n+d*.3,l-d*.5),e.lineTo(n+d,l+d*.5),e.strokeStyle=G,e.lineWidth=2.5,e.stroke();return}e.moveTo(n-d,l+d*.6),e.lineTo(n-d,l-d*.2),e.lineTo(n-d*.5,l+d*.2),e.lineTo(n,l-d*.7),e.lineTo(n+d*.5,l+d*.2),e.lineTo(n+d,l-d*.2),e.lineTo(n+d,l+d*.6),e.closePath(),e.fill()},T=(e,u,n,l,E)=>{e.strokeStyle=I,e.globalAlpha=.8,e.setLineDash([6,6]),e.beginPath(),e.moveTo(u,l),e.lineTo(n-u,l),e.stroke(),e.setLineDash([]);const d=E>=0?n-u:u,F=E>=0?d-9:d+9;e.fillStyle=I,e.beginPath(),e.moveTo(d,l),e.lineTo(F,l-5),e.lineTo(F,l+5),e.closePath(),e.fill(),e.globalAlpha=1},W=e=>{if(!m)return{x:b.x,y:b.y};const u=e-m.start;if(u>=le+Ae){const l=m.to;return m=null,l}const n=(l,E,d)=>({x:l.x+(E.x-l.x)*d,y:l.y+(E.y-l.y)*d});return u<le?n(m.from,m.swim,u/le):m.pushed?n(m.swim,m.to,(u-le)/Ae):m.swim},te=()=>{if(r||L===null||b===null)return;const e=s.getContext("2d");if(!e)return;const{side:u,cell:n,dpr:l}=L,E=Le(b),d=performance.now(),F=h();e.setTransform(l,0,0,l,0,0),e.fillStyle=be,e.fillRect(0,0,u,u);for(let w=1;w<=8;w+=1)e.globalAlpha=.5+.06*w,e.fillStyle=ce,e.fillRect(0,w*n,u,n);e.globalAlpha=1,e.fillStyle=ce,e.fillRect(0,n*.7,u,n*.3),e.fillStyle=I,e.fillRect(4*n,n*.7,n,n*.3),e.globalAlpha=.4,e.lineWidth=1,e.strokeStyle=re,e.setLineDash([2,5]),e.beginPath(),e.moveTo(u/2,n),e.lineTo(u/2,u),e.stroke(),e.setLineDash([]),e.globalAlpha=1;const R=E.forecast||E.phase==="deck"&&ke(1,0);if(R){T(e,n,u,2.8*n,R.upper),T(e,n,u,5.8*n,R.deep),e.strokeStyle=I,e.lineWidth=1;for(let w=0;w<R.inTicks;w++){const U=(R.upper>0?8.25:.75)*n;e.strokeRect(U,(2.48+w*.24)*n,n*.14,n*.14)}}const J=O(b.dive)[3];for(let w=0;w<J.length;w+=1){const U=(Number(J[w][0])+.5)*n,B=(Number(J[w][1])+.5)*n;if(b.taken&1<<w){e.globalAlpha=.25,e.strokeStyle=re,e.lineWidth=1,e.strokeRect(U-n*.3,B-n*.3,n*.6,n*.6),e.globalAlpha=1;continue}const X=ie(Number(J[w][1]))[0];if(e.globalAlpha=F?.9:.55+.45*(.5+.5*Math.sin(d/260+w*1.7)),e.fillStyle=G,p(e,X,U,B,n),e.globalAlpha=1,E.drain&&E.phase==="wet"){e.fillStyle=de,e.font="bold "+Math.max(8,n*.25)+"px system-ui",e.textAlign="center";const H=B+n*("36".includes(J[w][1])?.73:-.34);e.fillText("−3 AIR",Math.max(14,Math.min(u-14,U)),H)}}F&&(m=null);const pe=W(d),Q=(pe.x+.5)*n,ee=(pe.y+.5)*n;if(!F){m!==null&&(e.globalAlpha=.3,e.strokeStyle=I,e.setLineDash([3,4]),e.beginPath(),e.moveTo((m.from.x+.5)*n,(m.from.y+.5)*n),e.lineTo((m.swim.x+.5)*n,(m.swim.y+.5)*n),e.lineTo(Q,ee),e.stroke(),e.setLineDash([]),e.globalAlpha=1),e.globalAlpha=.35,e.fillStyle=I;for(let w=0;w<3;w+=1){const U=(d/900+w*.33)%1;e.beginPath(),e.arc(Q+(w-1)*n*.18,ee-U*n*1.2,n*.06,0,Math.PI*2),e.fill()}e.globalAlpha=1}const Y=n*.32;if(e.fillStyle=re,e.beginPath(),e.arc(Q,ee-Y*.15,Y,Math.PI,0),e.closePath(),e.fill(),e.fillRect(Q-Y,ee-Y*.15,Y*2,Y*.7),e.fillStyle=G,e.beginPath(),e.arc(Q+Y*.9,ee,Y*.28,0,Math.PI*2),e.fill(),E.n){const w=!!E.receipt,U=w?n*.7:n*.24,B=w?n*.22:Q+(pe.x>7.8?-.59:.36)*n,X=w?n*.1:ee-n*.4,H=w?U*Math.min(E.n,5):U,ne=n*.8;e.fillStyle=ce,e.fillRect(B,X,H,ne),e.lineWidth=1,e.strokeStyle=w?G:I,e.strokeRect(B,X,H,ne);let fe=0;J.forEach((Ee,Ne)=>{if(b.taken&1<<Ne){if(e.fillStyle=G,w){const j=H/E.n;p(e,ie(+Ee[1])[0],B+(fe+.5)*j,X+ne/2,j)}else{const j=ne/Math.max(3,E.n),Se=X+ne-(fe+.5)*j;j>=9?p(e,ie(+Ee[1])[0],B+H/2,Se,j):e.fillRect(B,Se-j*.35,H,j*.7)}fe++}}),!w&&E.n>=3&&(e.fillStyle=de,e.fillRect(B-1,X,H+2,2))}};return{pad:z,controls:a,render:(e,u,n=!1)=>{if(r)return;const l=Le(e);if(typeof u=="string"&&["D","U","L","R","."].includes(u)&&b!==null&&b.phase==="wet"&&e.phase==="wet"&&!h()){const R=De(b.dive,b.tick,b.x,b.y,u);m={from:{x:b.x,y:b.y},swim:{x:R.swimX,y:R.swimY},to:{x:R.x,y:R.y},pushed:R.pushed,start:performance.now()}}else(typeof u=="string"||n||e!==b)&&(m=null);e.phase==="deck"&&$.replaceChildren(),e.taken===0&&(K=0);const d=e.taken&~K;d!==0&&(K|=d,C(se(e,d))),S!==null&&S!==e.phase&&(e.phase==="receipt"||e.phase==="complete"||e.phase==="lost")&&C(ae(e,l)),S=e.phase,b=e,_.lastChild.textContent=n?"Paused":l.receipt?"Landed":l.forfeit?"Air lost":"Undertow",f.textContent=`Dive ${e.dive} of 3`,x.textContent=`Bank ${e.bank}`,P.textContent=`Cargo ${l.cargo}`,g.textContent=`${l.remaining} left`,A.textContent=l.drain&&l.forecast?"−3 AIR":"",k.textContent=`Air ${e.air}`;const F=Math.ceil(8*e.air/O(e.dive)[0]);for(let R=0;R<v.length;R+=1)v[R].classList.toggle("undertow-filled",R<F);M.textContent=l.forecast===null?"":`Pulse ${l.forecast.inTicks} · upper ${Me(l.forecast.upper)} · deep ${Me(l.forecast.deep)}`,D.textContent=`MIN UP ${l.minUp}${l.warning?" · RETURN":""}`,D.classList.toggle("undertow-hatching",l.warning),N.textContent=l.phase==="deck"?"Hold ↓ to dive. Bring lights back through the slit.":ae(e,l),te()},draw:te,resize:(e,u,n)=>{if(r)return;const l=qe(e,u,n);l!==null&&(L=l,o.classList.toggle("undertow-narrow",e<$e),o.classList.toggle("undertow-tiny",e<320),s.width=l.width,s.height=l.height,s.style.width=`${l.side}px`,s.style.height=`${l.side}px`,te())},dispose:()=>{r||(r=!0,m=null,b=null,o.remove(),we-=1,we<=0&&Z&&(Z.remove(),Z=null))}}}const Re=600,Je=100;function Qe({read:t,clear:o,publish:s,paint:a}){let i=Te(),c=!1,f=!1,x=0,P=0,g=0,A=null,k=!1;const y=()=>i.phase==="wet"?c||f?"paused":"running":i.phase==="deck"||i.phase==="receipt"?"idle":"results",v=()=>{A!==null&&cancelAnimationFrame(A),A=null},M=()=>{if(k||A!==null||i.phase!=="wet"||c||f)return;const S=g;A=requestAnimationFrame(()=>{if(S!==g||(A=null,i.phase!=="wet"))return;const m=performance.now();if(x+=Math.min(Math.max(m-P,0),Je),P=m,x>=Re){x-=Re;const r=i,h=i.tick===0?"D":t();if(i=Xe(i,h),i.phase!=="wet"&&o(),s(r,i,y(),h),S!==g)return}a&&i.phase==="wet"&&a(x),M()})},D=()=>{k||(i.phase==="wet"&&!c&&!f&&(P=performance.now()),M())};return{getState:()=>i,frozen:()=>c||f,status:y,pressDown:()=>{if(k||c||i.phase==="wet"||i.phase==="lost"||i.phase==="complete")return!1;const S=i;return g+=1,v(),f=!1,x=0,i=He(i),o(),s(S,i,y()),D(),!0},canSwim:()=>!k&&i.phase==="wet"&&!c&&!f,pause:()=>{if(k||c)return;const S=y();c=!0,g++,v(),o();const m=y();m!==S&&s(i,i,m)},resume:()=>{if(k||!c)return;const S=y();c=!1;const m=y();m!==S&&s(i,i,m),D()},togglePause:()=>{if(k)return;const S=y();if(i.phase!=="wet")return;f=!f,f&&(g++,v(),o());const m=y();m!==S&&s(i,i,m),f||D()},restart:()=>{if(k)return;const S=i;g+=1,v(),f=!1,x=0,i=Te(),o(),s(S,i,y())},dispose:()=>{k||(k=!0,g+=1,v())}}}const ot={title:"Undertow",blurb:"I dive for living lights and gamble my last breath on one more catch.",tags:["survival","canvas"],params:{sound:{type:"boolean",label:"Sound",default:!1}}},Ce="arcade.undertow.best.v1";let oe=0;const et=`
.undertow-actions {
  display: flex;
  align-items: center;
  gap: 8px;
}
.undertow-control {
  font: inherit;
  font-weight: 700;
  color: #eef1f8;
  background: #102940;
  border: 2px solid #5eead4;
  border-radius: 8px;
  padding: 0 6px;
  min-height: 44px;
  min-width: 44px;
  cursor: pointer;
}
.undertow-control:active {
  background: #04050a;
  border-color: #ffb454;
}
.undertow-control:focus-visible {
  outline: 2px solid #ffb454;
  outline-offset: 2px;
}
.undertow-speaker[aria-pressed='true'] {
  color: #ffb454;
  border-color: #ffb454;
}
`;let q=null,ge=0;function rt({container:t,params:o,element:s}){const a=Ge(t),i=Be(s,o);let c=!1,f=o.sound===!0,x=null,P=!1,g=!1;const A=()=>{try{const p=Number(globalThis.localStorage.getItem(Ce));return Number.isFinite(p)?Math.max(oe,p):oe}catch{return oe}},k=p=>{oe=Math.max(oe,p);try{globalThis.localStorage.setItem(Ce,String(p))}catch{}};ge+=1,q||(q=document.createElement("style"),q.textContent=et,document.head.append(q));const y=document.createElement("div");y.className="undertow-actions";const v=document.createElement("button");v.type="button",v.className="undertow-control undertow-speaker",v.setAttribute("aria-label","Sound"),v.textContent="Sound";const M=document.createElement("button");M.type="button",M.className="undertow-control undertow-replay",M.textContent="Replay",M.hidden=!0,y.append(v,M),a.controls.append(y);const D=()=>{s.setAttribute("data-sound",f?"true":"false"),v.setAttribute("aria-pressed",f?"true":"false")};D();const N=p=>{f=p,i.setEnabled(p&&!g),D()},z=()=>{if(g)return;const p=!f;N(p),p&&i.unlock()},$=()=>{if(!(c||g===L.frozen())){g=L.frozen(),g&&i.stop(),i.setEnabled(f&&!g),v.disabled=M.disabled=g;for(const p of a.pad.children)p.disabled=g}},L=Qe({read:()=>b.take(),clear:()=>b.clear(),publish:(p,T,W,te)=>{if(!c&&($(),a.render(T,te,W==="paused"),i.transition(p,T),M.hidden=!(T.phase==="lost"||T.phase==="complete"),W!==x&&(x=W,s.dispatchEvent(new CustomEvent("game-state",{detail:{state:W},bubbles:!0,composed:!0}))),W==="results"&&!P)){P=!0;const ve=Number.isFinite(T.bank)&&T.bank>=0?T.bank:0,ue=Math.max(A(),ve);k(ue),s.dispatchEvent(new CustomEvent("game-result",{detail:{name:"undertow",mode:"expedition",stats:{score:T.bank,landed:T.landed,returns:T.returns,outcome:T.phase},best:ue},bubbles:!0,composed:!0}))}},paint:()=>{c||a.draw()}}),b=We(s,a.pad,{pressDown:()=>L.pressDown(),canSwim:()=>L.canSwim()}),K=()=>{c||(P=!1,i.stop(),L.restart())},S=p=>{c||(z(),p.detail>0&&s.focus({preventScroll:!0}))},m=()=>{c||K()};v.addEventListener("click",S),M.addEventListener("click",m);const r=p=>{if(!(c||p.repeat||p.ctrlKey||p.altKey||p.shiftKey||p.metaKey)&&!(p.target instanceof Element&&p.target.closest("button"))){if(p.code==="KeyP"||p.code==="Pause")L.togglePause();else if(p.code==="KeyM")z();else if(p.code==="Enter"||p.code==="NumpadEnter"){const{phase:T}=L.getState();!g&&(T==="lost"||T==="complete")&&K()}}};s.addEventListener("keydown",r);const h=typeof ResizeObserver=="function"?new ResizeObserver(p=>{if(c)return;const{width:T,height:W}=p[p.length-1].contentRect;a.resize(T,W,globalThis.devicePixelRatio??1)}):null;h&&h.observe(t);const C=(p,T)=>{c||a.resize(p,T,globalThis.devicePixelRatio??1)},se=t.getBoundingClientRect();C(se.width,se.height);const ae=()=>{c||(c=!0,s.removeEventListener("keydown",r),v.removeEventListener("click",S),M.removeEventListener("click",m),h&&h.disconnect(),L.dispose(),b.dispose(),a.dispose(),i.dispose(),ge-=1,ge<=0&&q&&(q.remove(),q=null))};return a.render(L.getState()),x="idle",s.dispatchEvent(new CustomEvent("game-state",{detail:{state:"idle"},bubbles:!0,composed:!0})),{resize:C,pause(){L.pause(),$()},resume(){L.resume(),$()},restart:K,setParams:p=>{c||N(!!(p&&p.sound))},dispose:ae}}export{rt as create,ot as meta};
