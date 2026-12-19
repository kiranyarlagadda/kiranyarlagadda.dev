import{m as je}from"./sound.js";const Fe=Object.freeze({dusk:Object.freeze({ms:2e3,slack:2,letters:"ACBCABCA"}),midnight:Object.freeze({ms:1450,slack:1,letters:"CBACABBCACBA"}),dawn:Object.freeze({ms:1100,slack:0,letters:"CABBCACBABCCABAC"})}),Le=Object.freeze({A:1,B:2,C:3}),Te=Object.freeze([1,5,7,9,11,13,15,17]);function _(e){const n=Fe[e],r=n.letters.split("").map((a,d)=>{const f=Le[a],B=e==="dusk"?Te[d]:1+2*d,A=B+f+1+n.slack;return Object.freeze({id:d+1,dest:f,release:B,due:A})});let l=0;for(const a of r)a.due>l&&(l=a.due);return Object.freeze({ms:n.ms,tickets:Object.freeze(r),limit:l+6})}function ve(e){return{mode:e,tick:0,blocks:[null,null,null,null],outMask:0,launched:0,pending:!1,score:0,streak:0,delivered:0,late:0,wrong:0,jam:0,outcome:null}}function Pe(e,n){const r=_(e.mode).tickets[e.launched];return r!==void 0&&r.release<=n+1}function De(e,n){if(e.outcome!==null)return e;if(n==="dispatch")return Pe(e,e.tick)?{...e,pending:!e.pending}:e;let r=0;if(n==="A")r=1;else if(n==="B")r=2;else if(n==="C")r=4;else return e;return{...e,outMask:e.outMask^r}}function Ne(e){const n=e.blocks,r=[null,null,null,null],l=[];for(let a=0;a<4;a+=1){const d=n[a];if(d===null)continue;if(a>0&&(e.outMask&1<<a-1)!==0){l.push([a,d]);continue}const f=(a+1)%4;r[n[f]===null?f:a]=d}return{blocks:r,exits:l}}function Ie(e,n,r){const l=_(e.mode).tickets[r-1];if(n!==l.dest){e.wrong+=1,e.streak=0,e.score=Math.max(0,e.score-75);return}e.delivered+=1;const a=l.due-e.tick;a<0?(e.late+=1,e.streak=0,e.score+=Math.max(10,60+10*a)):(e.score+=100+5*a+10*Math.min(5,e.streak),e.streak+=1)}function _e(e){if(!e.pending||e.blocks[0]!==null)return;const n=_(e.mode).tickets[e.launched];n===void 0||n.release>e.tick||(e.blocks[0]=e.launched+1,e.launched+=1,e.pending=!1)}function Re(e){e.jam=e.blocks.every(r=>r!==null)?e.jam+1:0;const n=_(e.mode);return e.wrong>=2?e.outcome="misroutes":e.jam>=3?e.outcome="deadlock":e.delivered+e.wrong===n.tickets.length?e.outcome="clear":e.tick>=n.limit&&(e.outcome="timeout"),e}function He(e){if(e.outcome!==null)return e;const n={...e,tick:e.tick+1},r=Ne(e);n.blocks=r.blocks;for(const[l,a]of r.exits)Ie(n,l,a);return _e(n),Re(n)}const Ke="http://www.w3.org/2000/svg",M=["Gate","A","B","C"],Se=[null,"A","B","C"],Ge={1:"circle",2:"triangle",3:"square"},Ue=560,Ce=548,We=180,qe=Object.freeze({misroutes:"Two tickets left at the wrong station.",deadlock:"The yard jammed solid.",clear:"Every ticket reached its station before dawn.",timeout:"Dawn arrived with tickets still running."});function Oe({outcome:e,wrong:n,late:r}){if(e!=="clear"||!n&&!r)return qe[e]??"";const l=[];return n&&l.push("1 misroute"),r&&l.push(`${r} late ${r===1?"delivery":"deliveries"}`),`Shift cleared with ${l.join(" and ")}.`}const y={x:180,y:140},X=39,ce=[{x:45,y:140},{x:180,y:44},{x:315,y:140},{x:180,y:236}];let Ve=0;const Xe=`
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
`;function m(e,n,r){const l=document.createElementNS(Ke,e);if(n)for(const[a,d]of Object.entries(n))l.setAttribute(a,String(d));return r!==void 0&&(l.textContent=String(r)),l}function g(e,n,r){const l=document.createElement(e);return n&&(l.className=n),r!==void 0&&(l.textContent=String(r)),l}function Ae(e,n){const r=n.x-e.x,l=n.y-e.y,a=Math.hypot(r,l)||1;return{x:r/a,y:l/a}}function Ze(e){const n=m("svg",{class:"sw-shape",viewBox:"0 0 20 20",role:"img"});return n.setAttribute("aria-label",`Destination ${M[e]}`),e===1?n.append(m("circle",{class:"sw-engine-shape",cx:10,cy:10,r:8})):e===2?n.append(m("path",{class:"sw-engine-shape",d:"M 10 2 L 18 17 L 2 17 Z"})):n.append(m("rect",{class:"sw-engine-shape",x:3,y:3,width:14,height:14})),n}function Ye(e){const n=g("li","sw-ticket");n.dataset.ticket=String(e.id),n.append(g("span","sw-ticket-id",String(e.id))),n.append(Ze(e.dest));const r=g("span","sw-ticket-fields");for(const[l,a]of[["Release",e.release],["Due",e.due]]){const d=g("span","sw-ticket-field");d.append(g("span","sw-ticket-field-label",`${l} `));const f=g("span","sw-ticket-value",String(a));f.dataset.field=l.toLowerCase(),d.append(f),r.append(d)}return n.append(r),n}function Je(e,n){const r=m("g",{class:"sw-engine"});r.setAttribute("data-engine",String(e)),r.setAttribute("data-shape",Ge[n]),r.append(m("rect",{x:-31,y:-12,width:62,height:24,rx:7,fill:"var(--sw-path)"}));for(const a of[-27,-19])r.append(m("rect",{class:"sw-engine-window",x:a,y:-6,width:6,height:10,rx:1,fill:"var(--sw-ink)"}));const l=m("g",{transform:"translate(19 0) scale(.82)"});return r.append(l),n===1?l.append(m("circle",{class:"sw-engine-shape",r:10})):n===2?l.append(m("path",{class:"sw-engine-shape",d:"M 0 -11 L 10 7 L -10 7 Z"})):l.append(m("rect",{class:"sw-engine-shape",x:-9,y:-9,width:18,height:18})),r.append(m("text",{class:"sw-engine-id",x:-2,y:6,"text-anchor":"middle"},String(e))),r}function Ee(e){let n=null;return e.blocks.forEach((r,l)=>{r!==null&&(n===null||r<n.id)&&(n={id:r,index:l})}),n}function Qe(e,n=e){const r=n.style.minHeight,l=e.style.height,a=`sw-arrow-${Ve+=1}`,d=g("div","sw-root");d.dataset.phase="idle",d.dataset.compact="false";const f=document.createElement("style");f.textContent=Xe,d.append(f);const B=g("div","sw-strip"),A={};for(const[s,p]of[["tick","Tick"],["score","Score"],["streak","Streak"]]){const c=g("div","sw-stat");c.append(g("span","sw-stat-label",p));const t=g("span","sw-stat-value","0");t.dataset.stat=s,c.append(t),B.append(c),A[s]=t}const z={};for(const[s,p]of[["error",2],["jam",3],["sound",1]]){const c=g("div","sw-lamp-row"),t=[];for(let i=0;i<p;i+=1){const o=g("span","sw-lamp");o.dataset.lamp=s,o.dataset.lit="false",o.setAttribute("aria-hidden","true"),c.append(o),t.push(o)}B.append(c),z[s]=t}const E=m("svg",{viewBox:"0 0 360 280",class:"sw-board","aria-hidden":"true"}),L=m("defs"),Z=m("marker",{id:a,viewBox:"0 0 10 10",refX:9,refY:5,markerWidth:7,markerHeight:7,orient:"auto"});Z.append(m("path",{class:"sw-arrowhead",d:"M 0 0 L 10 5 L 0 10 z"})),L.append(Z),E.append(L);const Y=m("g",{class:"sw-routes"}),U=[];for(let s=0;s<4;s+=1){const p=ce[s],c=ce[(s+1)%4],t=Ae(p,c),i={x:p.x+t.x*X,y:p.y+t.y*X},o={x:c.x-t.x*(X+14),y:c.y-t.y*(X+14)},u=m("path",{class:"sw-route",d:`M ${i.x} ${i.y} L ${o.x} ${o.y}`,"marker-end":`url(#${a})`});u.setAttribute("data-route",String(s)),u.setAttribute("data-selected","false"),Y.append(u),U.push(u)}E.append(Y);const J=m("g",{class:"sw-sockets"}),Q=[],x=[];for(let s=0;s<4;s+=1){const p=ce[s],c=m("g",{class:"sw-socket"});c.setAttribute("data-block",String(s)),c.setAttribute("data-blocked","false"),c.setAttribute("data-active","false"),c.append(m("circle",{class:"sw-socket-ring",cx:p.x,cy:p.y,r:X}));const t=Ae(p,ce[(s+1)%4]),i={x:p.x+t.x*X,y:p.y+t.y*X},o={x:-t.y,y:t.x};if(c.append(m("line",{class:"sw-stopbar",x1:i.x-o.x*13,y1:i.y-o.y*13,x2:i.x+o.x*13,y2:i.y+o.y*13})),c.append(m("text",{class:"sw-block-label",x:p.x,y:p.y-17,"text-anchor":"middle"},M[s])),Se[s]){const u=m("text",{class:"sw-point-label",x:p.x,y:p.y+29,"text-anchor":"middle"},"LOOP");u.setAttribute("data-point",Se[s]),c.append(u),x[s]=u}J.append(c),Q.push(c)}E.append(J);const T=m("g",{class:"sw-engines"});E.append(T);const W=m("g",{class:"sw-clock"});W.append(m("circle",{class:"sw-clock-face",cx:y.x,cy:y.y,r:43}));const k=m("text",{class:"sw-clock-readout",x:y.x,y:y.y+5,"text-anchor":"middle"});k.setAttribute("data-clock","readout");const $=m("tspan",{x:y.x,y:y.y-2}),ee=m("tspan",{x:y.x,y:y.y+15,"font-size":13});k.append($,ee),W.append(k),E.append(W);let v=null;function P(){return v===null&&(v=m("line",{class:"sw-clock-hand",x1:y.x,y1:y.y,x2:y.x,y2:y.y-34}),v.setAttribute("data-clock","sweep"),W.append(v)),v}function D(){v!==null&&(v.remove(),v=null)}const j=g("div","sw-main");j.append(E);const R=g("div","sw-side"),N=g("ol","sw-tickets");N.dataset.tickets="",N.dataset.layout="column";const H=g("p","sw-hint");H.dataset.hint="";const O=g("section","sw-results");O.dataset.results="",O.hidden=!0;const oe=g("p","sw-results-title");oe.dataset.result="outcome";const re=g("div","sw-results-grid"),F={};for(const[s,p]of[["score","Score"],["delivered","Delivered"],["late","Late"],["wrong","Wrong"],["unfinished","Unfinished"],["best","Record"]]){const c=g("div","sw-result");c.append(g("span","sw-result-label",p));const t=g("span","sw-result-value","0");t.dataset.result=s,c.append(t),re.append(c),F[s]=t}O.append(oe,re),R.append(N,H,O),j.append(R);const te=g("span","sw-punched");te.dataset.punched="",d.append(te,B,j);const ne=g("div","sw-controls"),S=g("button","sw-btn sw-btn-primary","Dispatch");S.type="button",S.dataset.action="dispatch",S.setAttribute("aria-label","Dispatch");const q=g("button","sw-btn","Pause");q.type="button",q.dataset.action="pause",ne.append(S,q);const ae=new Map;for(const[s,p]of[["A",1],["B",2],["C",3]]){const c=g("button","sw-btn",`Flip ${s}`);c.type="button",c.dataset.action=s,c.dataset.block=String(p),c.setAttribute("aria-label",`Flip ${s}, point LOOP`),ae.set(s,c),ne.append(c)}d.append(ne);const V=new Map;let de,se,I=!1;function ue(){const s=n.clientWidth||0;I=s<Ue,d.dataset.compact=String(I),N.dataset.layout=I?"row":"column",n.style.minHeight=I?Ce+2+"px":r,e.style.height=(I?Ce:Math.floor(s*2/3))+"px"}function fe(){return typeof window.matchMedia!="function"?!1:window.matchMedia("(prefers-reduced-motion: reduce)").matches}function we(s,p){for(let w=1;w<=3;w++){if(s.blocks[w]===null)continue;const C=p.tickets[s.blocks[w]-1];if(C.dest!==w&&s.outMask&1<<w-1)return`Leave ${M[w]} on LOOP for ${M[C.dest]}`}const c=Ee(s),t=s.blocks[0],i=c===null?p.tickets[s.launched]:t&&p.tickets[t-1];if(s.blocks[1]===null&&i&&i.dest!==1&&s.outMask&1)return`Leave A on LOOP for ${M[i.dest]}`;if(c===null)return i?s.pending?`Ticket ${i.id} armed for ${M[i.dest]}`:i.release>s.tick+1?`Next release · tick ${i.release}`:`Dispatch ticket ${i.id} for ${M[i.dest]}`:"";const o=p.tickets[c.id-1];if(o.dest===c.index&&!(s.outMask&1<<c.index-1))return`Flip ${M[c.index]} to OUT for ticket ${c.id}`;const u=(o.dest-c.index+4)%4,b=[M[c.index]];let K=!1;for(let w=1;w<=u;w+=1){const C=(c.index+w)%4;b.push(M[C]),s.blocks[C]!==null&&(K=!0)}const G=s.tick+u+1,ie=`${b.join("→")}→exit`;if(K)return`${ie} · ≥ tick ${G}`;const h=G>o.due?` · ${G-o.due} late`:"";return`${ie} · earliest tick ${G}${h}`}function me(s,p,c){const t=new Map;s.blocks.forEach((o,u)=>{o!==null&&t.set(o,u)});for(const[o,u]of V)t.has(o)||(u.remove(),V.delete(o));const i=c?"none":`transform ${We}ms ease`;for(const[o,u]of t){let b=V.get(o);b===void 0&&(b=Je(o,p.tickets[o-1].dest),T.append(b),V.set(o,b));const K=ce[u];b.setAttribute("style",`transform: translate(${K.x}px, ${K.y}px); transition: ${i};`)}}function ge(s,p,c,t,i){const o=_(s.mode),u=fe();d.dataset.phase=String(p),A.tick.textContent=`${s.tick}/${o.limit}`,A.score.textContent=String(s.score),A.streak.textContent=String(s.streak),z.error.forEach((h,w)=>{h.dataset.lit=String(s.wrong>w)}),z.jam.forEach((h,w)=>{h.dataset.lit=String(s.jam>w)}),z.sound[0].dataset.lit=String(!!t),(de!==s.mode||se!==s.launched)&&(de=s.mode,se=s.launched,N.replaceChildren(...o.tickets.slice(se,se+3).map(Ye)));const b=Ee(s);Q.forEach((h,w)=>{const C=s.blocks[w];C===null?h.removeAttribute("data-id"):h.setAttribute("data-id",String(C));const Be=w>0&&(s.outMask&1<<w-1)!==0,ze=C!==null&&!Be&&s.blocks[(w+1)%4]!==null;if(h.setAttribute("data-blocked",String(ze)),h.setAttribute("data-active",String(b!==null&&b.index===w)),x[w]!==void 0){const ke=(s.outMask&1<<w-1)!==0?"OUT":"LOOP";x[w].textContent=ke;const he=ae.get(M[w]);if(he!==void 0){const ye=`Flip ${M[w]}, point ${ke}`;he.getAttribute("aria-label")!==ye&&he.setAttribute("aria-label",ye)}}});const K=new Set;if(b!==null){const w=(o.tickets[b.id-1].dest-b.index+4)%4;for(let C=1;C<=w;C+=1)K.add(((b.index+C)%4+3)%4)}U.forEach((h,w)=>{h.setAttribute("data-selected",String(K.has(w)))}),me(s,o,u);const G=p==="results";H.hidden=G,N.hidden=G,H.textContent=G?"":we(s,o),S.getAttribute("aria-pressed")!==String(s.pending)&&(S.setAttribute("aria-pressed",String(s.pending)),S.textContent=s.pending?"Dispatch · armed":"Dispatch"),te.hidden=s.delivered===0,te.textContent=`${s.delivered} delivered`;const ie=p==="results"&&i!==null&&i!==void 0;if(O.hidden=!ie,d.dataset.outcome=ie?String(i.stats.outcome):"",ie){const h=i.stats;oe.textContent=Oe(h),F.score.textContent=String(h.score),F.delivered.textContent=String(h.delivered),F.late.textContent=String(h.late),F.wrong.textContent=String(h.wrong),F.unfinished.textContent=String(h.unfinished),F.best.textContent=i.best===null?"—":String(i.best)}if(u)D(),$.textContent=`${(c/1e3).toFixed(1)}s`,ee.textContent=" remaining";else{$.textContent="",ee.textContent="";const h=P(),w=Math.min(1,Math.max(0,1-c/o.ms));h.setAttribute("transform",`rotate(${w*360} ${y.x} ${y.y})`)}}ue(),e.append(d);let le=!1;function pe(){le||(le=!0,d.remove(),n.style.minHeight=r,e.style.height=l)}return{root:d,render:ge,resize:ue,dispose:pe}}const be=Object.freeze({name:"switchyard",title:"Switchyard",blurb:"Flip the points, dispatch tiny night trains and keep one block clear until dawn.",tags:Object.freeze(["strategy","puzzle"]),params:Object.freeze({mode:Object.freeze({type:"select",label:"Shift",options:Object.freeze(["dusk","midnight","dawn"]),default:"dusk"}),sound:Object.freeze({type:"boolean",label:"Sound",default:!1})})}),et=250,Me="arcade:switchyard:best:",tt=["A","B","C"],nt=`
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
`;function $e(e){const n=be.params;return{mode:n.mode.options.includes(e.mode)?e.mode:n.mode.default,sound:e.sound===void 0?n.sound.default:!!e.sound}}function xe(e){try{const n=window.localStorage.getItem(Me+e);if(n==null)return null;const r=String(n).trim();if(r==="")return null;const l=Number(r);return!Number.isFinite(l)||!Number.isInteger(l)||l<0?null:l}catch{return null}}function st(e,n){try{window.localStorage.setItem(Me+e,String(n))}catch{}}function ot({container:e,params:n={},element:r}={}){const l=r??e;let a=$e(n),d=ve(a.mode),f="idle",B=!1,A=!1,z=0,E=null,L=null,Z=0;const Y=new Map;function U(t,i){const o=Y.get(t)??null;return i!==null&&(o===null||i>o)&&Y.set(t,i),Y.get(t)??null}U(a.mode,xe(a.mode));let J=!1,Q=null,x=!1,T=a.sound,W=a.sound;const k=je(l,be.name,T),$=document.createElement("div");$.className="switchyard-mount";const ee=document.createElement("style");ee.textContent=nt;const v=document.createElement("div");v.className="switchyard-bar";const P=document.createElement("button");P.type="button",P.className="switchyard-start",P.dataset.action="start",P.textContent="Start";const D=document.createElement("button");D.type="button",D.className="switchyard-sound",D.dataset.action="sound",D.setAttribute("aria-pressed",String(T)),D.textContent="Sound",v.append(P,D);const j=document.createElement("p");j.className="switchyard-live",j.setAttribute("aria-live","polite"),$.append(ee,v),e.append($);const R=Qe($,e);v.append(R.root.querySelector("[data-punched]")),$.append(j);const N=R.root.querySelector('[data-action="pause"]');function H(t,i){l.dispatchEvent(new CustomEvent(t,{detail:i,bubbles:!0,composed:!0}))}function O(){if(x)return;const t=Math.max(0,_(a.mode).ms-z);R.render(d,f,t,T,Q)}function oe(){D.setAttribute("aria-pressed",String(T))}function re(t,i){T=t,k.setEnabled(t),i&&t&&k.unlock(),oe()}function F(){re(!T,!0),O()}function te(t,i){for(let o=1;o<=3;o+=1){const u=t.blocks[o];u!==null&&(t.outMask&1<<o-1)!==0&&(_(a.mode).tickets[u-1].dest===o?k.play(tt[o-1]):(k.play("wrong"),j.textContent=`Ticket ${u} left at the wrong station.`))}i.launched>t.launched&&k.play("click"),i.jam>t.jam&&k.play("jam")}function ne(){P.hidden=f==="running"||f==="paused",P.textContent=f==="results"?"Retry":"Start",N!==null&&(N.textContent=A?"Resume":"Pause")}function S(t){if(x)return;const i=t!==f;f=t,t==="running"?ae():V(),t==="paused"&&k.stop(),ne(),O(),i&&H("game-state",{state:t})}function q(){x||f==="idle"||f==="results"||S(A||B?"paused":"running")}function ae(){if(x||f!=="running"||L!==null)return;const t=Z;L=requestAnimationFrame(i=>de(i,t))}function V(){Z+=1,L!==null&&(cancelAnimationFrame(L),L=null),E=null}function de(t,i){if(x||i!==Z||f!=="running")return;L=null,E!==null&&(z+=Math.min(et,Math.max(0,t-E))),E=t;const o=_(a.mode).ms;for(;z>=o&&d.outcome===null;){z-=o;const u=d;d=He(d),te(u,d)}if(d.outcome!==null){se();return}O(),ae()}function se(){if(x||J)return;J=!0;const t=_(a.mode),i=xe(a.mode);let o=U(a.mode,i);d.outcome==="clear"&&(o=U(a.mode,d.score),(i===null||o>i)&&st(a.mode,o));const u=Object.freeze({name:be.name,mode:a.mode,stats:Object.freeze({outcome:d.outcome,tick:d.tick,score:d.score,delivered:d.delivered,late:d.late,wrong:d.wrong,unfinished:t.tickets.length-d.delivered-d.wrong}),best:o});Q=u,j.textContent=`${Oe(u.stats)} Score ${u.stats.score}. Delivered ${u.stats.delivered}. Late ${u.stats.late}. Wrong ${u.stats.wrong}. Unfinished ${u.stats.unfinished}.`,S("results"),H("game-result",u)}function I(){A=!1,z=0,E=null,d=ve(a.mode),U(a.mode,xe(a.mode)),J=!1,Q=null,j.textContent="",k.stop()}function ue(){x||(I(),S(B?"paused":"running"))}function fe(){x||(I(),S("idle"))}function we(){x||f!=="running"&&f!=="paused"||(A=!A,q())}function me(t){if(x||f!=="running")return;const i=d;d=De(d,t),(t==="A"||t==="B"||t==="C")&&d.outMask!==i.outMask&&k.play("click"),O()}function ge(t){if(t.repeat||t.ctrlKey||t.metaKey||t.altKey||t.shiftKey)return null;const i=t.target;if(i!==null&&typeof i.closest=="function"&&i.closest("button")!==null&&(t.key==="Enter"||t.key===" "))return null;switch(t.key){case"Enter":return f==="idle"||f==="results"?"start":null;case" ":return f==="running"?"dispatch":null;case"1":return f==="running"?"A":null;case"2":return f==="running"?"B":null;case"3":return f==="running"?"C":null;case"p":case"P":return f==="running"||f==="paused"?"pause":null;default:return null}}function le(t){if(t==="start"){ue();return}if(t==="pause"){we();return}if(t==="sound"){F();return}me(t)}function pe(t){const i=t.target.closest("button[data-action]");i!==null&&(le(i.dataset.action),l.focus())}function s(t){if(x||t.defaultPrevented)return;const i=document.activeElement;if(i!==null&&!l.contains(i))return;if(t.key==="m"||t.key==="M"){if(t.repeat||t.ctrlKey||t.metaKey||t.altKey||t.shiftKey)return;t.preventDefault(),F();return}const o=ge(t);o!==null&&(t.preventDefault(),le(o))}function p(){x||(R.resize(),O())}$.addEventListener("click",pe),l.addEventListener("keydown",s);const c=typeof ResizeObserver=="function"?new ResizeObserver(p):null;return c?.observe(e),ne(),p(),H("game-state",{state:"idle"}),{resize:p,pause(){x||(B=!0,q())},resume(){x||(B=!1,q())},restart:fe,setParams(t){if(x)return;const i=$e({...a,...t}),o=i.mode!==a.mode,u=i.sound!==W;if(a=i,u&&(W=i.sound,re(i.sound,!1)),o){I(),S("idle");return}O()},dispose(){x||(x=!0,V(),c?.disconnect(),$.removeEventListener("click",pe),l.removeEventListener("keydown",s),R.dispose(),k.dispose(),$.remove())}}}export{ot as create,be as meta};
