import{m as Oe}from"./sound.js";const $e=Object.freeze({dusk:Object.freeze({ms:2e3,slack:2,letters:"ACBCABCA"}),midnight:Object.freeze({ms:1450,slack:1,letters:"CBACABBCACBA"}),dawn:Object.freeze({ms:1100,slack:0,letters:"CABBCACBABCCABAC"})}),ze=Object.freeze({A:1,B:2,C:3}),Be=Object.freeze([1,5,7,9,11,13,15,17]);function _(e){const n=$e[e],o=n.letters.split("").map((r,c)=>{const p=ze[r],$=e==="dusk"?Be[c]:1+2*c,A=$+p+1+n.slack;return Object.freeze({id:c+1,dest:p,release:$,due:A})});let a=0;for(const r of o)r.due>a&&(a=r.due);return Object.freeze({ms:n.ms,tickets:Object.freeze(o),limit:a+6})}function xe(e){return{mode:e,tick:0,blocks:[null,null,null,null],outMask:0,launched:0,pending:!1,score:0,streak:0,delivered:0,late:0,wrong:0,jam:0,outcome:null}}function je(e,n){const o=_(e.mode).tickets[e.launched];return o!==void 0&&o.release<=n+1}function Fe(e,n){if(e.outcome!==null)return e;if(n==="dispatch")return je(e,e.tick)?{...e,pending:!e.pending}:e;let o=0;if(n==="A")o=1;else if(n==="B")o=2;else if(n==="C")o=4;else return e;return{...e,outMask:e.outMask^o}}function Le(e){const n=e.blocks,o=[null,null,null,null],a=[];for(let r=0;r<4;r+=1){const c=n[r];if(c===null)continue;if(r>0&&(e.outMask&1<<r-1)!==0){a.push([r,c]);continue}const p=(r+1)%4;o[n[p]===null?p:r]=c}return{blocks:o,exits:a}}function Te(e,n,o){const a=_(e.mode).tickets[o-1];if(n!==a.dest){e.wrong+=1,e.streak=0,e.score=Math.max(0,e.score-75);return}e.delivered+=1;const r=a.due-e.tick;r<0?(e.late+=1,e.streak=0,e.score+=Math.max(10,60+10*r)):(e.score+=100+5*r+10*Math.min(5,e.streak),e.streak+=1)}function Ne(e){if(!e.pending||e.blocks[0]!==null)return;const n=_(e.mode).tickets[e.launched];n===void 0||n.release>e.tick||(e.blocks[0]=e.launched+1,e.launched+=1,e.pending=!1)}function Pe(e){e.jam=e.blocks.every(o=>o!==null)?e.jam+1:0;const n=_(e.mode);return e.wrong>=2?e.outcome="misroutes":e.jam>=3?e.outcome="deadlock":e.delivered+e.wrong===n.tickets.length?e.outcome="clear":e.tick>=n.limit&&(e.outcome="timeout"),e}function De(e){if(e.outcome!==null)return e;const n={...e,tick:e.tick+1},o=Le(e);n.blocks=o.blocks;for(const[a,r]of o.exits)Te(n,a,r);return Ne(n),Pe(n)}const Ie="http://www.w3.org/2000/svg",I=["Gate","A","B","C"],be=[null,"A","B","C"],_e={1:"circle",2:"triangle",3:"square"},Re=560,ke=596,He=180,Ke=Object.freeze({misroutes:"Two tickets left at the wrong station.",deadlock:"The yard jammed solid.",clear:"Every ticket reached its station before dawn.",timeout:"Dawn arrived with tickets still running."});function Ce({outcome:e,wrong:n,late:o}){if(e!=="clear"||!n&&!o)return Ke[e]??"";const a=[];return n&&a.push("1 misroute"),o&&a.push(`${o} late ${o===1?"delivery":"deliveries"}`),`Shift cleared with ${a.join(" and ")}.`}const y={x:180,y:140},X=39,ce=[{x:45,y:140},{x:180,y:44},{x:315,y:140},{x:180,y:236}];let Ge=0;const Ue=`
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
.sw-root[data-compact="true"] .sw-main {
  flex-direction: column;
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
`;function m(e,n,o){const a=document.createElementNS(Ie,e);if(n)for(const[r,c]of Object.entries(n))a.setAttribute(r,String(c));return o!==void 0&&(a.textContent=String(o)),a}function h(e,n,o){const a=document.createElement(e);return n&&(a.className=n),o!==void 0&&(a.textContent=String(o)),a}function ye(e,n){const o=n.x-e.x,a=n.y-e.y,r=Math.hypot(o,a)||1;return{x:o/r,y:a/r}}function We(e){const n=m("svg",{class:"sw-shape",viewBox:"0 0 20 20","aria-hidden":"true"});return e===1?n.append(m("circle",{class:"sw-engine-shape",cx:10,cy:10,r:8})):e===2?n.append(m("path",{class:"sw-engine-shape",d:"M 10 2 L 18 17 L 2 17 Z"})):n.append(m("rect",{class:"sw-engine-shape",x:3,y:3,width:14,height:14})),n}function qe(e){const n=h("li","sw-ticket");n.dataset.ticket=String(e.id),n.append(h("span","sw-ticket-id",String(e.id))),n.append(We(e.dest));const o=h("span","sw-ticket-fields");for(const[a,r]of[["Release",e.release],["Due",e.due]]){const c=h("span","sw-ticket-field");c.append(h("span","sw-ticket-field-label",`${a} `));const p=h("span","sw-ticket-value",String(r));p.dataset.field=a.toLowerCase(),c.append(p),o.append(c)}return n.append(o),n}function Ve(e,n){const o=m("g",{class:"sw-engine"});o.setAttribute("data-engine",String(e)),o.setAttribute("data-shape",_e[n]),o.append(m("rect",{x:-31,y:-12,width:62,height:24,rx:7,fill:"var(--sw-path)"}));for(const r of[-27,-19])o.append(m("rect",{class:"sw-engine-window",x:r,y:-6,width:6,height:10,rx:1,fill:"var(--sw-ink)"}));const a=m("g",{transform:"translate(19 0) scale(.82)"});return o.append(a),n===1?a.append(m("circle",{class:"sw-engine-shape",r:10})):n===2?a.append(m("path",{class:"sw-engine-shape",d:"M 0 -11 L 10 7 L -10 7 Z"})):a.append(m("rect",{class:"sw-engine-shape",x:-9,y:-9,width:18,height:18})),o.append(m("text",{class:"sw-engine-id",x:-2,y:6,"text-anchor":"middle"},String(e))),o}function ve(e){let n=null;return e.blocks.forEach((o,a)=>{o!==null&&(n===null||o<n.id)&&(n={id:o,index:a})}),n}function Xe(e,n=e){const o=n.style.minHeight,a=e.style.height,r=`sw-arrow-${Ge+=1}`,c=h("div","sw-root");c.dataset.phase="idle",c.dataset.compact="false";const p=document.createElement("style");p.textContent=Ue,c.append(p);const $=h("div","sw-strip"),A={};for(const[i,u]of[["tick","Tick"],["score","Score"],["streak","Streak"]]){const l=h("div","sw-stat");l.append(h("span","sw-stat-label",u));const f=h("span","sw-stat-value","0");f.dataset.stat=i,l.append(f),$.append(l),A[i]=f}const z={};for(const[i,u]of[["error",2],["jam",3],["sound",1]]){const l=h("div","sw-lamp-row"),f=[];for(let t=0;t<u;t+=1){const s=h("span","sw-lamp");s.dataset.lamp=i,s.dataset.lit="false",s.setAttribute("aria-hidden","true"),l.append(s),f.push(s)}$.append(l),z[i]=f}const E=m("svg",{viewBox:"0 0 360 280",class:"sw-board","aria-hidden":"true"}),F=m("defs"),Z=m("marker",{id:r,viewBox:"0 0 10 10",refX:9,refY:5,markerWidth:7,markerHeight:7,orient:"auto"});Z.append(m("path",{class:"sw-arrowhead",d:"M 0 0 L 10 5 L 0 10 z"})),F.append(Z),E.append(F);const Y=m("g",{class:"sw-routes"}),G=[];for(let i=0;i<4;i+=1){const u=ce[i],l=ce[(i+1)%4],f=ye(u,l),t={x:u.x+f.x*X,y:u.y+f.y*X},s={x:l.x-f.x*(X+14),y:l.y-f.y*(X+14)},d=m("path",{class:"sw-route",d:`M ${t.x} ${t.y} L ${s.x} ${s.y}`,"marker-end":`url(#${r})`});d.setAttribute("data-route",String(i)),d.setAttribute("data-selected","false"),Y.append(d),G.push(d)}E.append(Y);const J=m("g",{class:"sw-sockets"}),Q=[],b=[];for(let i=0;i<4;i+=1){const u=ce[i],l=m("g",{class:"sw-socket"});l.setAttribute("data-block",String(i)),l.setAttribute("data-blocked","false"),l.setAttribute("data-active","false"),l.append(m("circle",{class:"sw-socket-ring",cx:u.x,cy:u.y,r:X}));const f=ye(u,ce[(i+1)%4]),t={x:u.x+f.x*X,y:u.y+f.y*X},s={x:-f.y,y:f.x};if(l.append(m("line",{class:"sw-stopbar",x1:t.x-s.x*13,y1:t.y-s.y*13,x2:t.x+s.x*13,y2:t.y+s.y*13})),l.append(m("text",{class:"sw-block-label",x:u.x,y:u.y-17,"text-anchor":"middle"},I[i])),be[i]){const d=m("text",{class:"sw-point-label",x:u.x,y:u.y+29,"text-anchor":"middle"},"LOOP");d.setAttribute("data-point",be[i]),l.append(d),b[i]=d}J.append(l),Q.push(l)}E.append(J);const L=m("g",{class:"sw-engines"});E.append(L);const U=m("g",{class:"sw-clock"});U.append(m("circle",{class:"sw-clock-face",cx:y.x,cy:y.y,r:43}));const k=m("text",{class:"sw-clock-readout",x:y.x,y:y.y+5,"text-anchor":"middle"});k.setAttribute("data-clock","readout");const M=m("tspan",{x:y.x,y:y.y-2}),ee=m("tspan",{x:y.x,y:y.y+15,"font-size":13});k.append(M,ee),U.append(k),E.append(U);let v=null;function T(){return v===null&&(v=m("line",{class:"sw-clock-hand",x1:y.x,y1:y.y,x2:y.x,y2:y.y-34}),v.setAttribute("data-clock","sweep"),U.append(v)),v}function N(){v!==null&&(v.remove(),v=null)}const B=h("div","sw-main");B.append(E);const R=h("div","sw-side"),P=h("ol","sw-tickets");P.dataset.tickets="",P.dataset.layout="column";const H=h("p","sw-hint");H.dataset.hint="";const O=h("section","sw-results");O.dataset.results="",O.hidden=!0;const re=h("p","sw-results-title");re.dataset.result="outcome";const ae=h("div","sw-results-grid"),j={};for(const[i,u]of[["score","Score"],["delivered","Delivered"],["late","Late"],["wrong","Wrong"],["unfinished","Unfinished"],["best","Record"]]){const l=h("div","sw-result");l.append(h("span","sw-result-label",u));const f=h("span","sw-result-value","0");f.dataset.result=i,l.append(f),ae.append(l),j[i]=f}O.append(re,ae),R.append(P,H,O),B.append(R);const te=h("span","sw-punched");te.dataset.punched="",c.append(te,$,B);const ne=h("div","sw-controls"),S=h("button","sw-btn sw-btn-primary","Dispatch");S.type="button",S.dataset.action="dispatch",S.setAttribute("aria-label","Dispatch");const W=h("button","sw-btn","Pause");W.type="button",W.dataset.action="pause",ne.append(S,W);for(const[i,u]of[["A",1],["B",2],["C",3]]){const l=h("button","sw-btn",`Flip ${i}`);l.type="button",l.dataset.action=i,l.dataset.block=String(u),ne.append(l)}c.append(ne);const q=new Map;let le,se,V=!1;function ie(){const i=n.clientWidth||0;V=i<Re,c.dataset.compact=String(V),P.dataset.layout=V?"row":"column",n.style.minHeight=V?ke+2+"px":o,e.style.height=(V?ke:Math.floor(i*2/3))+"px"}function pe(){return typeof window.matchMedia!="function"?!1:window.matchMedia("(prefers-reduced-motion: reduce)").matches}function fe(i,u){for(let g=1;g<=3;g++){if(i.blocks[g]===null)continue;const C=u.tickets[i.blocks[g]-1];if(C.dest!==g&&i.outMask&1<<g-1)return`Leave ${I[g]} on LOOP for ${I[C.dest]}`}const l=ve(i),f=i.blocks[0],t=l===null?u.tickets[i.launched]:f&&u.tickets[f-1];if(i.blocks[1]===null&&t&&t.dest!==1&&i.outMask&1)return`Leave A on LOOP for ${I[t.dest]}`;if(l===null)return t?i.pending?`Ticket ${t.id} armed for ${I[t.dest]}`:t.release>i.tick+1?`Next release · tick ${t.release}`:`Dispatch ticket ${t.id} for ${I[t.dest]}`:"";const s=u.tickets[l.id-1];if(s.dest===l.index&&!(i.outMask&1<<l.index-1))return`Flip ${I[l.index]} to OUT for ticket ${l.id}`;const d=(s.dest-l.index+4)%4,w=[I[l.index]];let D=!1;for(let g=1;g<=d;g+=1){const C=(l.index+g)%4;w.push(I[C]),i.blocks[C]!==null&&(D=!0)}const K=i.tick+d+1,oe=`${w.join("→")}→exit`;if(D)return`${oe} · ≥ tick ${K}`;const x=K>s.due?` · ${K-s.due} late`:"";return`${oe} · earliest tick ${K}${x}`}function we(i,u,l){const f=new Map;i.blocks.forEach((s,d)=>{s!==null&&f.set(s,d)});for(const[s,d]of q)f.has(s)||(d.remove(),q.delete(s));const t=l?"none":`transform ${He}ms ease`;for(const[s,d]of f){let w=q.get(s);w===void 0&&(w=Ve(s,u.tickets[s-1].dest),L.append(w),q.set(s,w));const D=ce[d];w.setAttribute("style",`transform: translate(${D.x}px, ${D.y}px); transition: ${t};`)}}function me(i,u,l,f,t){const s=_(i.mode),d=pe();c.dataset.phase=String(u),A.tick.textContent=`${i.tick}/${s.limit}`,A.score.textContent=String(i.score),A.streak.textContent=String(i.streak),z.error.forEach((x,g)=>{x.dataset.lit=String(i.wrong>g)}),z.jam.forEach((x,g)=>{x.dataset.lit=String(i.jam>g)}),z.sound[0].dataset.lit=String(!!f),(le!==i.mode||se!==i.launched)&&(le=i.mode,se=i.launched,P.replaceChildren(...s.tickets.slice(se,se+3).map(qe)));const w=ve(i);Q.forEach((x,g)=>{const C=i.blocks[g];C===null?x.removeAttribute("data-id"):x.setAttribute("data-id",String(C));const Ee=g>0&&(i.outMask&1<<g-1)!==0,Me=C!==null&&!Ee&&i.blocks[(g+1)%4]!==null;x.setAttribute("data-blocked",String(Me)),x.setAttribute("data-active",String(w!==null&&w.index===g)),b[g]!==void 0&&(b[g].textContent=(i.outMask&1<<g-1)!==0?"OUT":"LOOP")});const D=new Set;if(w!==null){const g=(s.tickets[w.id-1].dest-w.index+4)%4;for(let C=1;C<=g;C+=1)D.add(((w.index+C)%4+3)%4)}G.forEach((x,g)=>{x.setAttribute("data-selected",String(D.has(g)))}),we(i,s,d);const K=u==="results";H.hidden=K,P.hidden=K,H.textContent=K?"":fe(i,s),S.getAttribute("aria-pressed")!==String(i.pending)&&(S.setAttribute("aria-pressed",String(i.pending)),S.textContent=i.pending?"Dispatch · armed":"Dispatch"),te.hidden=i.delivered===0,te.textContent=`${i.delivered} delivered`;const oe=u==="results"&&t!==null&&t!==void 0;if(O.hidden=!oe,c.dataset.outcome=oe?String(t.stats.outcome):"",oe){const x=t.stats;re.textContent=Ce(x),j.score.textContent=String(x.score),j.delivered.textContent=String(x.delivered),j.late.textContent=String(x.late),j.wrong.textContent=String(x.wrong),j.unfinished.textContent=String(x.unfinished),j.best.textContent=t.best===null?"—":String(t.best)}if(d)N(),M.textContent=`${(l/1e3).toFixed(1)}s`,ee.textContent=" remaining";else{M.textContent="",ee.textContent="";const x=T(),g=Math.min(1,Math.max(0,1-l/s.ms));x.setAttribute("transform",`rotate(${g*360} ${y.x} ${y.y})`)}}ie(),e.append(c);let de=!1;function ue(){de||(de=!0,c.remove(),n.style.minHeight=o,e.style.height=a)}return{root:c,render:me,resize:ie,dispose:ue}}const he=Object.freeze({name:"switchyard",title:"Switchyard",blurb:"Flip the points, dispatch tiny night trains and keep one block clear until dawn.",tags:Object.freeze(["strategy","puzzle"]),params:Object.freeze({mode:Object.freeze({type:"select",label:"Shift",options:Object.freeze(["dusk","midnight","dawn"]),default:"dusk"}),sound:Object.freeze({type:"boolean",label:"Sound",default:!1})})}),Ze=250,Ae="arcade:switchyard:best:",Ye=["A","B","C"],Je=`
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
`;function Se(e){const n=he.params;return{mode:n.mode.options.includes(e.mode)?e.mode:n.mode.default,sound:e.sound===void 0?n.sound.default:!!e.sound}}function ge(e){try{const n=window.localStorage.getItem(Ae+e);if(n==null)return null;const o=String(n).trim();if(o==="")return null;const a=Number(o);return!Number.isFinite(a)||!Number.isInteger(a)||a<0?null:a}catch{return null}}function Qe(e,n){try{window.localStorage.setItem(Ae+e,String(n))}catch{}}function tt({container:e,params:n={},element:o}={}){const a=o??e;let r=Se(n),c=xe(r.mode),p="idle",$=!1,A=!1,z=0,E=null,F=null,Z=0;const Y=new Map;function G(t,s){const d=Y.get(t)??null;return s!==null&&(d===null||s>d)&&Y.set(t,s),Y.get(t)??null}G(r.mode,ge(r.mode));let J=!1,Q=null,b=!1,L=r.sound,U=r.sound;const k=Oe(a,he.name,L),M=document.createElement("div");M.className="switchyard-mount";const ee=document.createElement("style");ee.textContent=Je;const v=document.createElement("div");v.className="switchyard-bar";const T=document.createElement("button");T.type="button",T.className="switchyard-start",T.dataset.action="start",T.textContent="Start";const N=document.createElement("button");N.type="button",N.className="switchyard-sound",N.dataset.action="sound",N.setAttribute("aria-pressed",String(L)),N.textContent="Sound",v.append(T,N);const B=document.createElement("p");B.className="switchyard-live",B.setAttribute("aria-live","polite"),M.append(ee,v),e.append(M);const R=Xe(M,e);v.append(R.root.querySelector("[data-punched]")),M.append(B);const P=R.root.querySelector('[data-action="pause"]');function H(t,s){a.dispatchEvent(new CustomEvent(t,{detail:s,bubbles:!0,composed:!0}))}function O(){if(b)return;const t=Math.max(0,_(r.mode).ms-z);R.render(c,p,t,L,Q)}function re(){N.setAttribute("aria-pressed",String(L))}function ae(t,s){L=t,k.setEnabled(t),s&&t&&k.unlock(),re()}function j(){ae(!L,!0),O()}function te(t,s){for(let d=1;d<=3;d+=1){const w=t.blocks[d];w!==null&&(t.outMask&1<<d-1)!==0&&(_(r.mode).tickets[w-1].dest===d?k.play(Ye[d-1]):(k.play("wrong"),B.textContent=`Ticket ${w} left at the wrong station.`))}s.launched>t.launched&&k.play("click"),s.jam>t.jam&&k.play("jam")}function ne(){T.hidden=p==="running"||p==="paused",T.textContent=p==="results"?"Retry":"Start",P!==null&&(P.textContent=A?"Resume":"Pause")}function S(t){if(b)return;const s=t!==p;p=t,t==="running"?q():le(),t==="paused"&&k.stop(),ne(),O(),s&&H("game-state",{state:t})}function W(){b||p==="idle"||p==="results"||S(A||$?"paused":"running")}function q(){if(b||p!=="running"||F!==null)return;const t=Z;F=requestAnimationFrame(s=>se(s,t))}function le(){Z+=1,F!==null&&(cancelAnimationFrame(F),F=null),E=null}function se(t,s){if(b||s!==Z||p!=="running")return;F=null,E!==null&&(z+=Math.min(Ze,Math.max(0,t-E))),E=t;const d=_(r.mode).ms;for(;z>=d&&c.outcome===null;){z-=d;const w=c;c=De(c),te(w,c)}if(c.outcome!==null){V();return}O(),q()}function V(){if(b||J)return;J=!0;const t=_(r.mode),s=ge(r.mode);let d=G(r.mode,s);c.outcome==="clear"&&(d=G(r.mode,c.score),(s===null||d>s)&&Qe(r.mode,d));const w=Object.freeze({name:he.name,mode:r.mode,stats:Object.freeze({outcome:c.outcome,tick:c.tick,score:c.score,delivered:c.delivered,late:c.late,wrong:c.wrong,unfinished:t.tickets.length-c.delivered-c.wrong}),best:d});Q=w,B.textContent=`${Ce(w.stats)} Score ${w.stats.score}. Delivered ${w.stats.delivered}. Late ${w.stats.late}. Wrong ${w.stats.wrong}. Unfinished ${w.stats.unfinished}.`,S("results"),H("game-result",w)}function ie(){A=!1,z=0,E=null,c=xe(r.mode),G(r.mode,ge(r.mode)),J=!1,Q=null,B.textContent="",k.stop()}function pe(){b||(ie(),S($?"paused":"running"))}function fe(){b||(ie(),S("idle"))}function we(){b||p!=="running"&&p!=="paused"||(A=!A,W())}function me(t){if(b||p!=="running")return;const s=c;c=Fe(c,t),(t==="A"||t==="B"||t==="C")&&c.outMask!==s.outMask&&k.play("click"),O()}function de(t){if(t.repeat||t.ctrlKey||t.metaKey||t.altKey||t.shiftKey)return null;const s=t.target;if(s!==null&&typeof s.closest=="function"&&s.closest("button")!==null&&(t.key==="Enter"||t.key===" "))return null;switch(t.key){case"Enter":return p==="idle"||p==="results"?"start":null;case" ":return p==="running"?"dispatch":null;case"1":return p==="running"?"A":null;case"2":return p==="running"?"B":null;case"3":return p==="running"?"C":null;case"p":case"P":return p==="running"||p==="paused"?"pause":null;default:return null}}function ue(t){if(t==="start"){pe();return}if(t==="pause"){we();return}if(t==="sound"){j();return}me(t)}function i(t){const s=t.target.closest("button[data-action]");s!==null&&(ue(s.dataset.action),a.focus())}function u(t){if(b||t.defaultPrevented)return;const s=document.activeElement;if(s!==null&&!a.contains(s))return;if(t.key==="m"||t.key==="M"){if(t.repeat||t.ctrlKey||t.metaKey||t.altKey||t.shiftKey)return;t.preventDefault(),j();return}const d=de(t);d!==null&&(t.preventDefault(),ue(d))}function l(){b||(R.resize(),O())}M.addEventListener("click",i),a.addEventListener("keydown",u);const f=typeof ResizeObserver=="function"?new ResizeObserver(l):null;return f?.observe(e),ne(),l(),H("game-state",{state:"idle"}),{resize:l,pause(){b||($=!0,W())},resume(){b||($=!1,W())},restart:fe,setParams(t){if(b)return;const s=Se({...r,...t}),d=s.mode!==r.mode,w=s.sound!==U;if(r=s,w&&(U=s.sound,ae(s.sound,!1)),d){ie(),S("idle");return}O()},dispose(){b||(b=!0,le(),f?.disconnect(),M.removeEventListener("click",i),a.removeEventListener("keydown",u),R.dispose(),k.dispose(),M.remove())}}}export{tt as create,he as meta};
