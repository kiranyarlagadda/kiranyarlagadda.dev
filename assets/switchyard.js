import{m as je}from"./sound.js";const Fe=Object.freeze({dusk:Object.freeze({ms:2e3,slack:2,letters:"ACBCABCA"}),midnight:Object.freeze({ms:1450,slack:1,letters:"CBACABBCACBA"}),dawn:Object.freeze({ms:1100,slack:0,letters:"CABBCACBABCCABAC"})}),Le=Object.freeze({A:1,B:2,C:3}),Te=Object.freeze([1,5,7,9,11,13,15,17]);function G(e){const s=Fe[e],i=s.letters.split("").map((a,c)=>{const f=Le[a],O=e==="dusk"?Te[c]:1+2*c,A=O+f+1+s.slack;return Object.freeze({id:c+1,dest:f,release:O,due:A})});let r=0;for(const a of i)a.due>r&&(r=a.due);return Object.freeze({ms:s.ms,tickets:Object.freeze(i),limit:r+6})}function ve(e){return{mode:e,tick:0,blocks:[null,null,null,null],outMask:0,launched:0,pending:!1,score:0,streak:0,delivered:0,late:0,wrong:0,jam:0,outcome:null}}function De(e,s){const i=G(e.mode).tickets[e.launched];return i!==void 0&&i.release<=s+1}function Pe(e,s){if(e.outcome!==null)return e;if(s==="dispatch")return De(e,e.tick)?{...e,pending:!e.pending}:e;let i=0;if(s==="A")i=1;else if(s==="B")i=2;else if(s==="C")i=4;else return e;return{...e,outMask:e.outMask^i}}function Ne(e){const s=e.blocks,i=[null,null,null,null],r=[];for(let a=0;a<4;a+=1){const c=s[a];if(c===null)continue;if(a>0&&(e.outMask&1<<a-1)!==0){r.push([a,c]);continue}const f=(a+1)%4;i[s[f]===null?f:a]=c}return{blocks:i,exits:r}}function Ie(e,s,i){const r=G(e.mode).tickets[i-1];if(s!==r.dest){e.wrong+=1,e.streak=0,e.score=Math.max(0,e.score-75);return}e.delivered+=1;const a=r.due-e.tick;a<0?(e.late+=1,e.streak=0,e.score+=Math.max(10,60+10*a)):(e.score+=100+5*a+10*Math.min(5,e.streak),e.streak+=1)}function _e(e){if(!e.pending||e.blocks[0]!==null)return;const s=G(e.mode).tickets[e.launched];s===void 0||s.release>e.tick||(e.blocks[0]=e.launched+1,e.launched+=1,e.pending=!1)}function Re(e){e.jam=e.blocks.every(i=>i!==null)?e.jam+1:0;const s=G(e.mode);return e.wrong>=2?e.outcome="misroutes":e.jam>=3?e.outcome="deadlock":e.delivered+e.wrong===s.tickets.length?e.outcome="clear":e.tick>=s.limit&&(e.outcome="timeout"),e}function He(e){if(e.outcome!==null)return e;const s={...e,tick:e.tick+1},i=Ne(e);s.blocks=i.blocks;for(const[r,a]of i.exits)Ie(s,r,a);return _e(s),Re(s)}const Ke="http://www.w3.org/2000/svg",$=["Gate","A","B","C"],Se=[null,"A","B","C"],Ge={1:"circle",2:"triangle",3:"square"},Ue=560,Ce=548,qe=180,We=Object.freeze({misroutes:"Two tickets left at the wrong station.",deadlock:"The yard jammed solid.",clear:"Every ticket reached its station before dawn.",timeout:"Dawn arrived with tickets still running."});function Oe({outcome:e,wrong:s,late:i}){if(e!=="clear"||!s&&!i)return We[e]??"";const r=[];return s&&r.push("1 misroute"),i&&r.push(`${i} late ${i===1?"delivery":"deliveries"}`),`Shift cleared with ${r.join(" and ")}.`}const y={x:180,y:140},J=39,ce=[{x:45,y:140},{x:180,y:44},{x:315,y:140},{x:180,y:236}];let Ve=0;const Xe=`
.sw-root {
  --sw-ink: #101827;
  --sw-rail: #718399;
  --sw-label: #FFF2CF;
  --sw-path: #FFBB52;
  --sw-delivered: #71E3CA;
  --sw-danger: #FF776E;
  display: flex;
  flex-direction: column;
  gap: 6px;
  flex: 1;
  min-height: 0;
  box-sizing: border-box;
  border-radius: 12px;
  background: var(--sw-ink);
  color: var(--sw-label);
  font-family: system-ui, "Segoe UI", sans-serif;
}
.sw-root *,
.sw-root *::before,
.sw-root *::after {
  box-sizing: border-box;
}
.sw-strip {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 4px;
  padding: 4px 8px;
  background: #182436;
  border: 1px solid var(--sw-rail);
  border-radius: 8px;
}
.sw-stat {
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
}
.sw-stat-label {
  font-size: 11px;
  letter-spacing: 0.02em;
  text-transform: uppercase;
  color: var(--sw-rail);
}
.sw-stat-value {
  font-size: 18px;
  font-weight: 700;
  font-variant-numeric: tabular-nums;
}
.sw-lamp-row {
  display: flex;
  align-items: center;
  gap: 3px;
}
.sw-lamp {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  border: 1px solid var(--sw-rail);
  background: transparent;
}
.sw-lamp[data-lamp="error"][data-lit="true"],
.sw-lamp[data-lamp="jam"][data-lit="true"] {
  background: var(--sw-danger);
  border-color: var(--sw-danger);
}
.sw-lamp[data-lamp="sound"][data-lit="true"] {
  background: var(--sw-delivered);
  border-color: var(--sw-delivered);
}
.sw-main {
  display: flex;
  flex: 1;
  min-height: 0;
  gap: 6px;
}
.sw-root[data-compact="true"] {
  gap: 4px;
}
.sw-root[data-compact="true"] .sw-main {
  flex-direction: column;
  gap: 4px;
}
.sw-board {
  display: block;
  flex: 1 1 0;
  width: 100%;
  height: 100%;
  min-height: 0;
  min-width: 0;
}
.sw-side {
  display: flex;
  flex: 0 0 178px;
  justify-content: center;
  flex-direction: column;
  gap: 8px;
}
.sw-root[data-compact="true"] .sw-side {
  flex: none;
  gap: 4px;
}
.sw-tickets {
  display: flex;
  gap: 8px;
  margin: 0;
  padding: 0;
  list-style: none;
}
.sw-tickets[data-layout="column"] {
  flex-direction: column;
}
.sw-tickets[data-layout="row"] {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 4px;
}
.sw-tickets[data-layout="row"] .sw-ticket {
  justify-content: center;
  flex-wrap: wrap;
  gap: 2px;
  padding: 4px 2px;
}
.sw-tickets[data-layout="row"] .sw-ticket-fields {
  width: 100%;
  text-align: center;
}
.sw-root[data-compact="true"] .sw-tickets[data-layout="row"] .sw-ticket {
  padding: 2px;
}
.sw-ticket {
  display: flex;
  align-items: center;
  gap: 8px;
  min-height: 44px;
  padding: 4px 6px;
  border: 1px solid var(--sw-rail);
  border-radius: 8px;
  background: rgba(255, 242, 207, 0.06);
}
.sw-ticket-id {
  min-width: 20px;
  font-weight: 700;
  text-align: center;
}
.sw-ticket-fields {
  display: flex;
  flex-direction: column;
  gap: 2px;
  font-size: 12px;
}
.sw-ticket-field-label {
  color: var(--sw-rail);
}
.sw-shape {
  flex: 0 0 auto;
  width: 18px;
  height: 18px;
}
.sw-hint {
  margin: 0;
  min-height: 42px;
  padding: 4px 6px;
  border-left: 3px solid var(--sw-path);
  font-size: 13px;
  line-height: 1.3;
}
.sw-results {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 8px;
  border: 1px solid var(--sw-rail);
  border-radius: 8px;
  background: rgba(255, 242, 207, 0.06);
}
.sw-tickets[hidden],
.sw-results[hidden] {
  display: none;
}
.sw-results-title {
  margin: 0;
  font-size: 13px;
  font-weight: 700;
  line-height: 1.3;
  color: var(--sw-danger);
}
.sw-root[data-outcome="clear"] .sw-results-title {
  color: var(--sw-delivered);
}
.sw-results-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 6px;
  margin: 0;
  padding: 0;
}
.sw-result {
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 60px;
}
.sw-result-label {
  font-size: 11px;
  letter-spacing: 0.02em;
  text-transform: uppercase;
  color: var(--sw-rail);
}
.sw-result-value {
  font-size: 16px;
  font-weight: 700;
  font-variant-numeric: tabular-nums;
  color: var(--sw-label);
}
.sw-root[data-compact="true"] .sw-results-grid {
  grid-template-columns: repeat(3, 1fr);
}
.sw-controls {
  display: grid;
  grid-template-columns: 1.4fr repeat(4, 1fr);
  gap: 6px;
}
.sw-root[data-compact="true"] .sw-controls {
  grid-template-columns: repeat(6, 1fr);
  gap: 4px;
}
.sw-root[data-compact="true"] .sw-btn { grid-column: span 2; }
.sw-root[data-compact="true"] .sw-btn:nth-child(-n+2) { grid-column: span 3; }
.sw-btn-primary[aria-pressed="true"] {
  background: var(--sw-delivered);
  border-color: var(--sw-delivered);
  box-shadow: inset 0 0 0 3px var(--sw-ink);
}
.sw-punched {
  margin-left: auto;
  color: #101827;
  background: #71E3CA;
  padding: 6px 8px;
  border-radius: 4px;
  font-size: 12px;
  white-space: nowrap;
}
.sw-punched::before {
  content: "";
  display: inline-block;
  width: 9px;
  height: 9px;
  border-radius: 50%;
  margin-right: 6px;
  background: #101827;
}
.sw-btn {
  min-height: 44px;
  min-width: 44px;
  padding: 6px 2px;
  border: 1px solid var(--sw-rail);
  border-radius: 8px;
  background: var(--sw-rail);
  color: var(--sw-ink);
  font: inherit;
  font-weight: 700;
  cursor: pointer;
}
.sw-btn-primary {
  background: var(--sw-path);
  border-color: var(--sw-path);
}
.sw-btn:focus-visible {
  outline: 3px solid var(--sw-path);
  outline-offset: 2px;
}
/* A control the current phase cannot act on is dimmed and out of order. */
.sw-root button:disabled {
  opacity: 0.45;
  cursor: default;
}
.sw-route {
  fill: none;
  stroke: var(--sw-rail);
  stroke-width: 2.5;
  stroke-dasharray: 2 6;
  stroke-linecap: round;
}
.sw-route[data-selected="true"] {
  stroke: var(--sw-path);
  stroke-dasharray: none;
}
.sw-arrowhead {
  fill: var(--sw-rail);
}
.sw-stopbar {
  display: none;
  stroke: var(--sw-danger);
  stroke-width: 5;
  stroke-linecap: round;
}
.sw-socket[data-blocked="true"] .sw-stopbar {
  display: block;
}
.sw-socket-ring {
  fill: rgba(113, 131, 153, 0.12);
  stroke: #D6AD67;
  stroke-width: 3;
}
.sw-socket[data-active="true"] .sw-socket-ring {
  fill: rgba(255, 187, 82, 0.14);
  stroke: var(--sw-path);
}
.sw-block-label {
  fill: var(--sw-label);
  font-size: 15px;
  font-weight: 700;
}
.sw-point-label {
  fill: var(--sw-label);
  font-weight: 700;
  font-size: 15px;
  letter-spacing: 0.02em;
}
.sw-engine-shape {
  fill: var(--sw-label);
  stroke: var(--sw-ink);
  stroke-width: 2;
}
.sw-engine-id {
  fill: var(--sw-ink);
  font-size: 16px;
  font-weight: 700;
}
.sw-clock-face {
  fill: none;
  stroke: var(--sw-rail);
  stroke-width: 2;
}
.sw-clock-hand {
  stroke: var(--sw-path);
  stroke-width: 2.5;
  stroke-linecap: round;
}
.sw-clock-readout {
  fill: var(--sw-label);
  font-size: 15px;
  font-weight: 700;
}
`;function g(e,s,i){const r=document.createElementNS(Ke,e);if(s)for(const[a,c]of Object.entries(s))r.setAttribute(a,String(c));return i!==void 0&&(r.textContent=String(i)),r}function h(e,s,i){const r=document.createElement(e);return s&&(r.className=s),i!==void 0&&(r.textContent=String(i)),r}function Ae(e,s){const i=s.x-e.x,r=s.y-e.y,a=Math.hypot(i,r)||1;return{x:i/a,y:r/a}}function Ze(e){const s=g("svg",{class:"sw-shape",viewBox:"0 0 20 20",role:"img"});return s.setAttribute("aria-label",`Destination ${$[e]}`),e===1?s.append(g("circle",{class:"sw-engine-shape",cx:10,cy:10,r:8})):e===2?s.append(g("path",{class:"sw-engine-shape",d:"M 10 2 L 18 17 L 2 17 Z"})):s.append(g("rect",{class:"sw-engine-shape",x:3,y:3,width:14,height:14})),s}function Ye(e){const s=h("li","sw-ticket");s.dataset.ticket=String(e.id),s.append(h("span","sw-ticket-id",String(e.id))),s.append(Ze(e.dest));const i=h("span","sw-ticket-fields");for(const[r,a]of[["Release",e.release],["Due",e.due]]){const c=h("span","sw-ticket-field");c.append(h("span","sw-ticket-field-label",`${r} `));const f=h("span","sw-ticket-value",String(a));f.dataset.field=r.toLowerCase(),c.append(f),i.append(c)}return s.append(i),s}function Je(e,s){const i=g("g",{class:"sw-engine"});i.setAttribute("data-engine",String(e)),i.setAttribute("data-shape",Ge[s]),i.append(g("rect",{x:-31,y:-12,width:62,height:24,rx:7,fill:"var(--sw-path)"}));for(const a of[-27,-19])i.append(g("rect",{class:"sw-engine-window",x:a,y:-6,width:6,height:10,rx:1,fill:"var(--sw-ink)"}));const r=g("g",{transform:"translate(19 0) scale(.82)"});return i.append(r),s===1?r.append(g("circle",{class:"sw-engine-shape",r:10})):s===2?r.append(g("path",{class:"sw-engine-shape",d:"M 0 -11 L 10 7 L -10 7 Z"})):r.append(g("rect",{class:"sw-engine-shape",x:-9,y:-9,width:18,height:18})),i.append(g("text",{class:"sw-engine-id",x:-2,y:6,"text-anchor":"middle"},String(e))),i}function Ee(e){let s=null;return e.blocks.forEach((i,r)=>{i!==null&&(s===null||i<s.id)&&(s={id:i,index:r})}),s}function Qe(e,s=e){const i=s.style.minHeight,r=e.style.height,a=`sw-arrow-${Ve+=1}`,c=h("div","sw-root");c.dataset.phase="idle",c.dataset.compact="false";const f=document.createElement("style");f.textContent=Xe,c.append(f);const O=h("div","sw-strip"),A={};for(const[o,u]of[["tick","Tick"],["score","Score"],["streak","Streak"]]){const l=h("div","sw-stat");l.append(h("span","sw-stat-label",u));const w=h("span","sw-stat-value","0");w.dataset.stat=o,l.append(w),O.append(l),A[o]=w}const M={};for(const[o,u]of[["error",2],["jam",3],["sound",1]]){const l=h("div","sw-lamp-row"),w=[];for(let t=0;t<u;t+=1){const n=h("span","sw-lamp");n.dataset.lamp=o,n.dataset.lit="false",n.setAttribute("aria-hidden","true"),l.append(n),w.push(n)}O.append(l),M[o]=w}const E=g("svg",{viewBox:"0 0 360 280",class:"sw-board","aria-hidden":"true"}),D=g("defs"),Q=g("marker",{id:a,viewBox:"0 0 10 10",refX:9,refY:5,markerWidth:7,markerHeight:7,orient:"auto"});Q.append(g("path",{class:"sw-arrowhead",d:"M 0 0 L 10 5 L 0 10 z"})),D.append(Q),E.append(D);const ee=g("g",{class:"sw-routes"}),U=[];for(let o=0;o<4;o+=1){const u=ce[o],l=ce[(o+1)%4],w=Ae(u,l),t={x:u.x+w.x*J,y:u.y+w.y*J},n={x:l.x-w.x*(J+14),y:l.y-w.y*(J+14)},d=g("path",{class:"sw-route",d:`M ${t.x} ${t.y} L ${n.x} ${n.y}`,"marker-end":`url(#${a})`});d.setAttribute("data-route",String(o)),d.setAttribute("data-selected","false"),ee.append(d),U.push(d)}E.append(ee);const te=g("g",{class:"sw-sockets"}),ne=[],b=[];for(let o=0;o<4;o+=1){const u=ce[o],l=g("g",{class:"sw-socket"});l.setAttribute("data-block",String(o)),l.setAttribute("data-blocked","false"),l.setAttribute("data-active","false"),l.append(g("circle",{class:"sw-socket-ring",cx:u.x,cy:u.y,r:J}));const w=Ae(u,ce[(o+1)%4]),t={x:u.x+w.x*J,y:u.y+w.y*J},n={x:-w.y,y:w.x};if(l.append(g("line",{class:"sw-stopbar",x1:t.x-n.x*13,y1:t.y-n.y*13,x2:t.x+n.x*13,y2:t.y+n.y*13})),l.append(g("text",{class:"sw-block-label",x:u.x,y:u.y-17,"text-anchor":"middle"},$[o])),Se[o]){const d=g("text",{class:"sw-point-label",x:u.x,y:u.y+29,"text-anchor":"middle"},"LOOP");d.setAttribute("data-point",Se[o]),l.append(d),b[o]=d}te.append(l),ne.push(l)}E.append(te);const P=g("g",{class:"sw-engines"});E.append(P);const q=g("g",{class:"sw-clock"});q.append(g("circle",{class:"sw-clock-face",cx:y.x,cy:y.y,r:43}));const k=g("text",{class:"sw-clock-readout",x:y.x,y:y.y+5,"text-anchor":"middle"});k.setAttribute("data-clock","readout");const v=g("tspan",{x:y.x,y:y.y-2}),W=g("tspan",{x:y.x,y:y.y+15,"font-size":13});k.append(v,W),q.append(k),E.append(q);let S=null;function N(){return S===null&&(S=g("line",{class:"sw-clock-hand",x1:y.x,y1:y.y,x2:y.x,y2:y.y-34}),S.setAttribute("data-clock","sweep"),q.append(S)),S}function B(){S!==null&&(S.remove(),S=null)}const z=h("div","sw-main");z.append(E);const I=h("div","sw-side"),j=h("ol","sw-tickets");j.dataset.tickets="",j.dataset.layout="column";const V=h("p","sw-hint");V.dataset.hint="";const _=h("section","sw-results");_.dataset.results="",_.hidden=!0;const F=h("p","sw-results-title");F.dataset.result="outcome";const de=h("div","sw-results-grid"),L={};for(const[o,u]of[["score","Score"],["delivered","Delivered"],["late","Late"],["wrong","Wrong"],["unfinished","Unfinished"],["best","Record"]]){const l=h("div","sw-result");l.append(h("span","sw-result-label",u));const w=h("span","sw-result-value","0");w.dataset.result=o,l.append(w),de.append(l),L[o]=w}_.append(F,de),I.append(j,V,_),z.append(I);const X=h("span","sw-punched");X.dataset.punched="",c.append(X,O,z);const ae=h("div","sw-controls"),T=h("button","sw-btn sw-btn-primary","Dispatch");T.type="button",T.dataset.action="dispatch",T.setAttribute("aria-label","Dispatch");const R=h("button","sw-btn","Pause");R.type="button",R.dataset.action="pause",ae.append(T,R);const se=new Map;for(const[o,u]of[["A",1],["B",2],["C",3]]){const l=h("button","sw-btn",`Flip ${o}`);l.type="button",l.dataset.action=o,l.dataset.block=String(u),l.setAttribute("aria-label",`Flip ${o}, point LOOP`),se.set(o,l),ae.append(l)}c.append(ae);const Z=new Map;let le,oe,Y=!1;function ie(){const o=s.clientWidth||0;Y=o<Ue,c.dataset.compact=String(Y),j.dataset.layout=Y?"row":"column",s.style.minHeight=Y?Ce+2+"px":i,e.style.height=(Y?Ce:Math.floor(o*2/3))+"px"}function fe(){return typeof window.matchMedia!="function"?!1:window.matchMedia("(prefers-reduced-motion: reduce)").matches}function we(o,u){for(let m=1;m<=3;m++){if(o.blocks[m]===null)continue;const C=u.tickets[o.blocks[m]-1];if(C.dest!==m&&o.outMask&1<<m-1)return`Leave ${$[m]} on LOOP for ${$[C.dest]}`}const l=Ee(o),w=o.blocks[0],t=l===null?u.tickets[o.launched]:w&&u.tickets[w-1];if(o.blocks[1]===null&&t&&t.dest!==1&&o.outMask&1)return`Leave A on LOOP for ${$[t.dest]}`;if(l===null)return t?o.pending?`Ticket ${t.id} armed for ${$[t.dest]}`:t.release>o.tick+1?`Next release · tick ${t.release}`:`Dispatch ticket ${t.id} for ${$[t.dest]}`:"";const n=u.tickets[l.id-1];if(n.dest===l.index&&!(o.outMask&1<<l.index-1))return`Flip ${$[l.index]} to OUT for ticket ${l.id}`;const d=(n.dest-l.index+4)%4,p=[$[l.index]];let H=!1;for(let m=1;m<=d;m+=1){const C=(l.index+m)%4;p.push($[C]),o.blocks[C]!==null&&(H=!0)}const K=o.tick+d+1,re=`${p.join("→")}→exit`;if(H)return`${re} · ≥ tick ${K}`;const x=K>n.due?` · ${K-n.due} late`:"";return`${re} · earliest tick ${K}${x}`}function me(o,u,l){const w=new Map;o.blocks.forEach((n,d)=>{n!==null&&w.set(n,d)});for(const[n,d]of Z)w.has(n)||(d.remove(),Z.delete(n));const t=l?"none":`transform ${qe}ms ease`;for(const[n,d]of w){let p=Z.get(n);p===void 0&&(p=Je(n,u.tickets[n-1].dest),P.append(p),Z.set(n,p));const H=ce[d];p.setAttribute("style",`transform: translate(${H.x}px, ${H.y}px); transition: ${t};`)}}function ge(o,u,l,w,t){const n=G(o.mode),d=fe();c.dataset.phase=String(u),A.tick.textContent=`${o.tick}/${n.limit}`,A.score.textContent=String(o.score),A.streak.textContent=String(o.streak),M.error.forEach((x,m)=>{x.dataset.lit=String(o.wrong>m)}),M.jam.forEach((x,m)=>{x.dataset.lit=String(o.jam>m)}),M.sound[0].dataset.lit=String(!!w),(le!==o.mode||oe!==o.launched)&&(le=o.mode,oe=o.launched,j.replaceChildren(...n.tickets.slice(oe,oe+3).map(Ye)));const p=Ee(o);ne.forEach((x,m)=>{const C=o.blocks[m];C===null?x.removeAttribute("data-id"):x.setAttribute("data-id",String(C));const Be=m>0&&(o.outMask&1<<m-1)!==0,ze=C!==null&&!Be&&o.blocks[(m+1)%4]!==null;if(x.setAttribute("data-blocked",String(ze)),x.setAttribute("data-active",String(p!==null&&p.index===m)),b[m]!==void 0){const ke=(o.outMask&1<<m-1)!==0?"OUT":"LOOP";b[m].textContent=ke;const he=se.get($[m]);if(he!==void 0){const ye=`Flip ${$[m]}, point ${ke}`;he.getAttribute("aria-label")!==ye&&he.setAttribute("aria-label",ye)}}});const H=new Set;if(p!==null){const m=(n.tickets[p.id-1].dest-p.index+4)%4;for(let C=1;C<=m;C+=1)H.add(((p.index+C)%4+3)%4)}U.forEach((x,m)=>{x.setAttribute("data-selected",String(H.has(m)))}),me(o,n,d);const K=u==="results";V.hidden=K,j.hidden=K,V.textContent=K?"":we(o,n),T.getAttribute("aria-pressed")!==String(o.pending)&&(T.setAttribute("aria-pressed",String(o.pending)),T.textContent=o.pending?"Dispatch · armed":"Dispatch"),X.hidden=o.delivered===0,X.textContent=`${o.delivered} delivered`;const re=u==="results"&&t!==null&&t!==void 0;if(_.hidden=!re,c.dataset.outcome=re?String(t.stats.outcome):"",re){const x=t.stats;F.textContent=Oe(x),L.score.textContent=String(x.score),L.delivered.textContent=String(x.delivered),L.late.textContent=String(x.late),L.wrong.textContent=String(x.wrong),L.unfinished.textContent=String(x.unfinished),L.best.textContent=t.best===null?"—":String(t.best)}if(K)B(),v.textContent="0.0s",W.textContent="";else if(d)B(),v.textContent=`${(l/1e3).toFixed(1)}s`,W.textContent=" remaining";else{v.textContent="",W.textContent="";const x=N(),m=Math.min(1,Math.max(0,1-l/n.ms));x.setAttribute("transform",`rotate(${m*360} ${y.x} ${y.y})`)}}ie(),e.append(c);let ue=!1;function pe(){ue||(ue=!0,c.remove(),s.style.minHeight=i,e.style.height=r)}return{root:c,render:ge,resize:ie,dispose:pe}}const be=Object.freeze({name:"switchyard",title:"Switchyard",blurb:"Flip the points, dispatch tiny night trains and keep one block clear until dawn.",tags:Object.freeze(["strategy","puzzle"]),params:Object.freeze({mode:Object.freeze({type:"select",label:"Shift",options:Object.freeze(["dusk","midnight","dawn"]),default:"dusk"}),sound:Object.freeze({type:"boolean",label:"Sound",default:!1})})}),et=250,Me="arcade:switchyard:best:",tt=["A","B","C"],nt=`
/* A tall minimum height must not force the demo grid wider via 3:2. */
arcade-game:has(> .switchyard-mount) {
  aspect-ratio: auto;
  min-width: 0;
}
.switchyard-mount {
  display: flex;
  flex-direction: column;
  gap: 6px;
  box-sizing: border-box;
  padding: 8px;
  font: 600 14px/1.2 system-ui, sans-serif;
  border-radius: 12px;
  background: #101827;
}
.switchyard-bar {
  display: flex;
  align-items: center;
  gap: 6px;
  border-radius: 8px;
  background: #101827;
}
.switchyard-start {
  min-height: 44px;
  min-width: 44px;
  padding: 6px 12px;
  border: 1px solid #FFBB52;
  border-radius: 8px;
  background: #FFBB52;
  color: #101827;
  font: inherit;
  font-weight: 700;
  cursor: pointer;
}
.switchyard-start:focus-visible {
  outline: 3px solid #FFF2CF;
  outline-offset: 2px;
}
.switchyard-sound {
  min-height: 44px;
  min-width: 44px;
  padding: 6px 12px;
  border: 1px solid #718399;
  border-radius: 8px;
  background: #101827;
  color: #FFF2CF;
  font: inherit;
  font-weight: 700;
  cursor: pointer;
}
.switchyard-sound[aria-pressed="true"] {
  border-color: #71E3CA;
  color: #71E3CA;
}
.switchyard-sound:focus-visible {
  outline: 3px solid #FFBB52;
  outline-offset: 2px;
}
.switchyard-live {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(100%);
}
`;function $e(e){const s=be.params;return{mode:s.mode.options.includes(e.mode)?e.mode:s.mode.default,sound:e.sound===void 0?s.sound.default:!!e.sound}}function xe(e){try{const s=window.localStorage.getItem(Me+e);if(s==null)return null;const i=String(s).trim();if(i==="")return null;const r=Number(i);return!Number.isFinite(r)||!Number.isInteger(r)||r<0?null:r}catch{return null}}function st(e,s){try{window.localStorage.setItem(Me+e,String(s))}catch{}}function it({container:e,params:s={},element:i}={}){const r=i??e;let a=$e(s),c=ve(a.mode),f="idle",O=!1,A=!1,M=0,E=null,D=null,Q=0;const ee=new Map;function U(t,n){const d=ee.get(t)??null;return n!==null&&(d===null||n>d)&&ee.set(t,n),ee.get(t)??null}U(a.mode,xe(a.mode));let te=!1,ne=null,b=!1,P=a.sound,q=a.sound;const k=je(r,be.name,P),v=document.createElement("div");v.className="switchyard-mount";const W=document.createElement("style");W.textContent=nt;const S=document.createElement("div");S.className="switchyard-bar";const N=document.createElement("button");N.type="button",N.className="switchyard-start",N.dataset.action="start",N.textContent="Start";const B=document.createElement("button");B.type="button",B.className="switchyard-sound",B.dataset.action="sound",B.setAttribute("aria-pressed",String(P)),B.textContent="Sound",S.append(N,B);const z=document.createElement("p");z.className="switchyard-live",z.setAttribute("aria-live","polite"),v.append(W,S),e.append(v);const I=Qe(v,e);S.append(I.root.querySelector("[data-punched]")),v.append(z);const j=I.root.querySelector('[data-action="pause"]'),V=["dispatch","A","B","C"].map(t=>I.root.querySelector(`[data-action="${t}"]`)).filter(t=>t!==null);function _(t,n){r.dispatchEvent(new CustomEvent(t,{detail:n,bubbles:!0,composed:!0}))}function F(){if(b)return;const t=Math.max(0,G(a.mode).ms-M);I.render(c,f,t,P,ne)}function de(){B.setAttribute("aria-pressed",String(P))}function L(t,n){P=t,k.setEnabled(t),n&&t&&k.unlock(),de()}function X(){L(!P,!0),F()}function ae(t,n){for(let d=1;d<=3;d+=1){const p=t.blocks[d];p!==null&&(t.outMask&1<<d-1)!==0&&(G(a.mode).tickets[p-1].dest===d?k.play(tt[d-1]):(k.play("wrong"),z.textContent=`Ticket ${p} left at the wrong station.`))}n.launched>t.launched&&k.play("click"),n.jam>t.jam&&k.play("jam")}function T(){const t=f==="running",n=f==="paused";N.hidden=t||n,N.textContent=f==="results"?"Retry":"Start";const d=r.ownerDocument.activeElement;for(const p of V)p.disabled=!t;d!==null&&V.includes(d)&&d.disabled&&r.focus(),j!==null&&(j.disabled=!(t||n),j.textContent=A?"Resume":"Pause")}function R(t){if(b)return;const n=t!==f;f=t,t==="running"?Z():le(),t==="paused"&&k.stop(),T(),F(),n&&_("game-state",{state:t})}function se(){b||f==="idle"||f==="results"||R(A||O?"paused":"running")}function Z(){if(b||f!=="running"||D!==null)return;const t=Q;D=requestAnimationFrame(n=>oe(n,t))}function le(){Q+=1,D!==null&&(cancelAnimationFrame(D),D=null),E=null}function oe(t,n){if(b||n!==Q||f!=="running")return;D=null,E!==null&&(M+=Math.min(et,Math.max(0,t-E))),E=t;const d=G(a.mode).ms;for(;M>=d&&c.outcome===null;){M-=d;const p=c;c=He(c),ae(p,c)}if(c.outcome!==null){Y();return}F(),Z()}function Y(){if(b||te)return;te=!0;const t=G(a.mode),n=xe(a.mode);let d=U(a.mode,n);c.outcome==="clear"&&(d=U(a.mode,c.score),(n===null||d>n)&&st(a.mode,d));const p=Object.freeze({name:be.name,mode:a.mode,stats:Object.freeze({outcome:c.outcome,tick:c.tick,score:c.score,delivered:c.delivered,late:c.late,wrong:c.wrong,unfinished:t.tickets.length-c.delivered-c.wrong}),best:d});ne=p,z.textContent=`${Oe(p.stats)} Score ${p.stats.score}. Delivered ${p.stats.delivered}. Late ${p.stats.late}. Wrong ${p.stats.wrong}. Unfinished ${p.stats.unfinished}.`,R("results"),_("game-result",p)}function ie(){A=!1,M=0,E=null,c=ve(a.mode),U(a.mode,xe(a.mode)),te=!1,ne=null,z.textContent="",k.stop()}function fe(){b||(ie(),R(O?"paused":"running"))}function we(){b||(ie(),R("idle"))}function me(){b||f!=="running"&&f!=="paused"||(A=!A,se())}function ge(t){if(b||f!=="running")return;const n=c;c=Pe(c,t),(t==="A"||t==="B"||t==="C")&&c.outMask!==n.outMask&&k.play("click"),F()}function ue(t){if(t.repeat||t.ctrlKey||t.metaKey||t.altKey||t.shiftKey)return null;const n=t.target;if(n!==null&&typeof n.closest=="function"&&n.closest("button")!==null&&(t.key==="Enter"||t.key===" "))return null;switch(t.key){case"Enter":return f==="idle"||f==="results"?"start":null;case" ":return f==="running"?"dispatch":null;case"1":return f==="running"?"A":null;case"2":return f==="running"?"B":null;case"3":return f==="running"?"C":null;case"p":case"P":return f==="running"||f==="paused"?"pause":null;default:return null}}function pe(t){if(t==="start"){fe();return}if(t==="pause"){me();return}if(t==="sound"){X();return}ge(t)}function o(t){const n=t.target.closest("button[data-action]");n!==null&&(pe(n.dataset.action),r.focus())}function u(t){if(b||t.defaultPrevented)return;const n=document.activeElement;if(n!==null&&!r.contains(n))return;if(t.key==="m"||t.key==="M"){if(t.repeat||t.ctrlKey||t.metaKey||t.altKey||t.shiftKey)return;t.preventDefault(),X();return}const d=ue(t);d!==null&&(t.preventDefault(),pe(d))}function l(){b||(I.resize(),F())}v.addEventListener("click",o),r.addEventListener("keydown",u);const w=typeof ResizeObserver=="function"?new ResizeObserver(l):null;return w?.observe(e),T(),l(),_("game-state",{state:"idle"}),{resize:l,pause(){b||(O=!0,se())},resume(){b||(O=!1,se())},restart:we,setParams(t){if(b)return;const n=$e({...a,...t}),d=n.mode!==a.mode,p=n.sound!==q;if(a=n,p&&(q=n.sound,L(n.sound,!1)),d){ie(),R("idle");return}F()},dispose(){b||(b=!0,le(),w?.disconnect(),v.removeEventListener("click",o),r.removeEventListener("keydown",u),I.dispose(),k.dispose(),v.remove())}}}export{it as create,be as meta};
