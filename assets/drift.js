import{m as Se}from"./sound.js";const q=Object.freeze([Object.freeze({x:60,y:0,nx:1,ny:0,cue:"Straight"}),Object.freeze({x:150,y:0,nx:1,ny:0,cue:"Right"}),Object.freeze({x:185,y:100,nx:0,ny:1,cue:"Right"}),Object.freeze({x:120,y:175,nx:-1,ny:0,cue:"Straight"}),Object.freeze({x:0,y:175,nx:-1,ny:0,cue:"Right"}),Object.freeze({x:-50,y:80,nx:0,ny:-1,cue:"Left"}),Object.freeze({x:-120,y:20,nx:-1,ny:0,cue:"Straight"}),Object.freeze({x:-240,y:20,nx:-1,ny:0,cue:"Finish"})]),Z=Object.freeze({wide:Object.freeze({halfWidth:14,gold:1800,silver:2160}),needle:Object.freeze({halfWidth:5,gold:1650,silver:1860})});function Q(){return{ticks:0,x:0,y:0,h:0,a:0,v:0,next:0,splits:[],recoveries:0,outcome:"live"}}function V(e){return((e+180)%360+360)%360-180}function Me(e,t){const s=Number(t.right)-Number(t.left),n=V(e.h+s*(t.slide?4:2)),o=V(e.a+V(n-e.a)/(t.slide?10:3)),r=Math.min(Math.max(e.v+(t.slide?-1:1),0),50),a=o*Math.PI/180;return{x:e.x+r/100*Math.cos(a),y:e.y+r/100*Math.sin(a),h:n,a:o,v:r}}function we(e,t,s,n){const o=e.x-s.x,r=e.y-s.y,a=t.x-s.x,c=t.y-s.y,u=o*s.nx+r*s.ny,f=a*s.nx+c*s.ny;if(!(u<0&&f>=0))return!1;const v=-u/(f-u),k=o+v*(a-o),O=r+v*(c-r);return Math.abs(-s.ny*k+s.nx*O)<=n}function ke(e,t){return(e.x-t.x)*t.nx+(e.y-t.y)*t.ny<0?{x:t.x,y:t.y}:{x:t.x-12*t.nx,y:t.y-12*t.ny}}function se(e,t){return e===q.length?"finish":t===7200?"timeout":"live"}function Ee(e,t,s){if(e.outcome!=="live")return e;const n=e.ticks+1;if(t.recover){const c=e.next===0?{x:0,y:0}:q[e.next-1],u=q[e.next],f=V(Math.atan2(u.y-c.y,u.x-c.x)*180/Math.PI);return{...e,ticks:n,x:c.x,y:c.y,h:f,a:f,v:0,recoveries:e.recoveries+1,outcome:se(e.next,n)}}const o=Me(e,t),r=we(e,o,q[e.next],s.halfWidth),a=r?e.next+1:e.next;return{...e,ticks:n,x:o.x,y:o.y,h:o.h,a:o.a,v:o.v,splits:r?[...e.splits,n]:e.splits,next:a,outcome:se(a,n)}}const Te=3e5,Pe=8,Oe=7200,xe=8,Ae=[4e5,4e5,1800];function Ce(e){if(!Array.isArray(e)||e.length!==3)return!1;for(let t=0;t<3;t+=1){const s=e[t];if(!Number.isSafeInteger(s)||Math.abs(s)>Ae[t])return!1}return!0}function Re(e){if(typeof e!="string"||e.length>Te)return null;let t;try{t=JSON.parse(e)}catch{return null}if(t===null||typeof t!="object"||Array.isArray(t))return null;const{ticks:s,splits:n,poses:o}=t;if(!Number.isSafeInteger(s)||s<Pe||s>Oe||!Array.isArray(n)||n.length!==xe)return null;let r=0;for(const c of n){if(!Number.isSafeInteger(c)||c<=0||c<=r)return null;r=c}if(r!==s||!Array.isArray(o)||o.length!==s+1)return null;const a=o[0];if(!Array.isArray(a)||a.length!==3||a[0]!==0||a[1]!==0||a[2]!==0)return null;for(const c of o)if(!Ce(c))return null;return{ticks:s,splits:n.slice(),poses:o.map(c=>[c[0],c[1],c[2]])}}function F(e){const t=Math.round(1e3*e/60),s=Math.floor(t/6e4),n=Math.floor(t/1e3)%60,o=t%1e3;return`${s}:${String(n).padStart(2,"0")}.${String(o).padStart(3,"0")}`}function Ie(e,t){return Math.round(1e3*(e-t)/60)}function ne(e,t){const s=Z[t];return e<=s.gold?"gold":e<=s.silver?"silver":"bronze"}function ie(e){const t=(s,n)=>{const o=Math.round(s*n);return o===0?0:o};return[t(e.x,100),t(e.y,100),t(e.h,10)]}function Ne(e,t){if(e==null||!Array.isArray(e.poses))return null;const s=e.poses[t];return!Array.isArray(s)||s.length!==3?null:{x:s[0]/100,y:s[1]/100,h:s[2]/10}}function De(e,t){const s=e[0]/100-t[0]/100,n=e[1]/100-t[1]/100;return Math.sqrt(s*s+n*n)<=.55}const oe=44,_e=64,ze=120,ve=600,He=125,Le=2,je="#342747",Ke="rgba(4, 5, 10, 0.35)",re="rgba(255, 180, 84, 0.22)",We="rgba(255, 180, 84, 0.1)",X="#04050a",le="rgba(4, 5, 10, 0.45)",ae="#eef1f8",qe="#04050a",Ue="#ff5c7a",U="#ffb454",ce="#5eead4",$e="rgba(238, 241, 248, 0.25)",ue="rgba(238, 241, 248, 0.45)",J="rgba(238, 241, 248, 0.75)",Fe="#eef1f8",Be=[4,4],fe=[6,6],de=20,he=90,Ye=20261219;function Ge(e,t,s){const n=Number(e),o=Number(t);if(!Number.isFinite(n)||!Number.isFinite(o)||n<=0||o<=0)return null;const r=n<ve?ze:_e,a=n,c=o-oe-r;if(a<=0||c<=0)return null;const u=Number.isFinite(s)&&Number(s)>0?Math.min(Number(s),Le):1;return{width:n,height:o,dpr:u,hudHeight:oe,controlsHeight:r,fieldWidth:a,fieldHeight:c,canvasWidth:a*u,canvasHeight:c*u,scale:Math.min(a,c)/He,centreX:a/2,centreY:c/2}}function Xe(){let e=Ye>>>0;const t=()=>{e=e+1831565813>>>0;let n=e;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296},s=[];for(let n=0;n<26;n+=1){const o=-260+t()*460,r=-30+t()*230,a=[[o,r]];let c=o,u=r;const f=2+Math.floor(t()*3);for(let v=0;v<f;v+=1)c+=(t()-.5)*26,u+=(t()-.5)*20,a.push([c,u]);s.push(a)}return s}const Je=Xe(),ee=[[2.4,0],[1.5,-1.05],[-1.7,-1.05],[-2.1,-.55],[-2.1,.55],[-1.7,1.05],[1.5,1.05]],Qe=[[1.15,-.62],[.25,-.78],[.25,.78],[1.15,.62]],Ve=[[-2.05,-.5],[-2.05,.5],[-1.45,.5],[-1.45,-.5]];function $(e,t,s,n,o,r){const a=o*Math.PI/180,c=Math.cos(a),u=Math.sin(a);e.beginPath(),t.forEach(([f,v],k)=>{const O=s+(f*c-v*u)*r,w=n+(f*u+v*c)*r;k===0?e.moveTo(O,w):e.lineTo(O,w)}),e.closePath()}function pe(e,t,s){if(s==null)return;const n=t.run,{centreX:o,centreY:r,scale:a,fieldWidth:c,fieldHeight:u}=s,f=l=>o+(l-n.x)*a,v=l=>r+(l-n.y)*a,k=Math.max(3,a),O=u<120,w=t.phase==="running",E=(l,m,b,M)=>{e.fillStyle=M,e.beginPath(),e.arc(l,m,b,0,Math.PI*2),e.fill()},I=(l,m,b,M)=>{e.fillStyle=Fe,e.font=O?"bold 10px system-ui":"bold 12px system-ui",e.textAlign="center",e.fillText(l,m,b,M)};e.fillStyle=je,e.fillRect(0,0,c,u),e.strokeStyle=Ke,e.lineWidth=1;for(const l of Je)e.beginPath(),l.forEach(([m,b],M)=>{M===0?e.moveTo(f(m),v(b)):e.lineTo(f(m),v(b))}),e.stroke();if(E(f(110),v(120),45*a,re),e.fillStyle=We,e.beginPath(),e.ellipse(f(110),v(120)+58*a,45*a,18*a,0,0,Math.PI*2),e.fill(),t.phase==="idle"){const l=r+Math.min(16,r/2);e.strokeStyle=X,e.lineWidth=2;for(const m of[-1,1])e.beginPath(),e.moveTo(o,r+m*k),e.lineTo(f(45),r+m*k),e.stroke();e.fillStyle=le,e.beginPath(),e.ellipse(o,l,22,6,0,0,Math.PI*2),e.fill(),e.fillStyle="rgba(238, 241, 248, 0.18)",$(e,ee,o,l,n.h,k),e.fill()}const y=(Z[t.params.course]??Z.wide).halfWidth;q.forEach((l,m)=>{const b=f(l.x),M=v(l.y),A=-l.ny,C=l.nx,R={x:f(l.x+A*y),y:v(l.y+C*y)},p={x:f(l.x-A*y),y:v(l.y-C*y)};if(m===5&&n.next>=4){e.fillStyle=X;for(const g of[R,p])e.fillRect(g.x,M-14,1,14),$(e,[[0,0],[9,3],[0,6]],g.x,M-14,0,1),e.fill()}if(m===7&&n.next>=6){const g=y*a/6;for(let h=-6;h<6;h++)e.fillStyle=h%2?X:J,e.fillRect(b,M+h*g,5,g)}if(m<n.next){const g=F(n.splits[m]),h=M-17;b>30&&b<c-30&&h>=10&&h<u-20&&(e.fillStyle=X,e.fillRect(b-30,h-9,60,13),I(g,b,h+1,56));const z=n.ticks-n.splits[m];if(!t.reducedMotion&&z>=0&&z<de){const H=z/de*(Math.PI/2);for(const K of[R,p])e.save(),e.translate(K.x,K.y),e.rotate(H),e.fillStyle=U,e.beginPath(),e.moveTo(-4,0),e.lineTo(4,0),e.lineTo(0,-8),e.closePath(),e.fill(),e.restore()}}else if(m<=n.next+1){const g=m===n.next;if(e.strokeStyle=g?U:J,e.setLineDash(Be),e.lineWidth=2,e.beginPath(),e.moveTo(R.x,R.y),e.lineTo(p.x,p.y),e.stroke(),e.setLineDash([]),!g)return;e.fillStyle=U;for(const h of[R,p]){const z=b-h.x,H=M-h.y,K=Math.hypot(z,H)||1,W=z/K,Y=H/K;e.beginPath(),e.moveTo(h.x-Y*4,h.y+W*4),e.lineTo(h.x+Y*4,h.y-W*4),e.lineTo(h.x+W*8,h.y+Y*8),e.closePath(),e.fill()}}});const d=q[n.next];if(w&&(d?.cue==="Left"||d?.cue==="Right")){e.save(),e.translate(f(d.x),v(d.y)),e.transform(d.nx,d.ny,-d.ny,d.nx,0,0);const l=d.cue==="Right"?1:-1;e.strokeStyle=U,e.beginPath(),e.moveTo(-16,0),e.lineTo(0,0),e.lineTo(0,l*15),e.stroke(),e.fillStyle=U,$(e,[[-5,10],[0,16],[5,10]],0,0,0,l),e.fill(),e.restore()}if(t.params.ghost&&t.best!==null&&n.ticks<=t.best.ticks){const l=Ne(t.best,n.ticks);if(l!==null){const m=Math.max(0,n.ticks-(he-1));e.strokeStyle=ce,e.setLineDash(fe),e.lineWidth=2,e.beginPath();let b=!1,M=null;for(let R=m;R<=n.ticks;R+=1){const p=t.best.poses[R];if(!Array.isArray(p)||p.length!==3){b=!1,M=null;continue}M!==null&&!De(M,p)&&(b=!1);const g=p[0]/100,h=p[1]/100;b?e.lineTo(f(g),v(h)):(e.moveTo(f(g),v(h)),b=!0),M=p}e.stroke(),e.setLineDash([]);const A=f(l.x),C=v(l.y);e.strokeStyle=ce,e.setLineDash(fe),$(e,ee,A,C,l.h,k),e.stroke(),e.setLineDash([])}}const x=t.wake;if(!t.reducedMotion&&Array.isArray(x)&&x.length>=2){const l=x.slice(-he),m=l[l.length-1][0]-l[0][0],b=l[l.length-1][1]-l[0][1],M=Math.hypot(m,b)||1,A=-b/M*.8,C=m/M*.8;e.strokeStyle=$e,e.lineWidth=2;for(const R of[1,-1])e.beginPath(),l.forEach(([p,g],h)=>{const z=f(p+A*R),H=v(g+C*R);!h||Math.hypot(p-l[h-1][0],g-l[h-1][1])>.55?e.moveTo(z,H):e.lineTo(z,H)}),e.stroke()}e.fillStyle=le,e.beginPath(),e.ellipse(o,r+3,14,6,0,0,Math.PI*2),e.fill(),e.fillStyle=ae,$(e,ee,o,r,n.h,k),e.fill(),e.fillStyle=qe,$(e,Qe,o,r,n.h,k),e.fill(),e.fillStyle=Ue,$(e,Ve,o,r,n.h,k),e.fill();const T=n.a*Math.PI/180;if(e.strokeStyle=J,e.lineWidth=2,e.beginPath(),e.moveTo(o+Math.cos(T)*6,r+Math.sin(T)*6),e.lineTo(o+Math.cos(T)*16,r+Math.sin(T)*16),e.stroke(),!t.reducedMotion&&t.phase==="running"&&n.v>=25){e.fillStyle=ue;for(let l=0;l<6;l+=1){const m=(n.ticks*7+l*13)%17/17,b=3+l*1.6,M=(m-.5)*3,A=n.x-Math.cos(T)*b-Math.sin(T)*M,C=n.y-Math.sin(T)*b+Math.cos(T)*M;e.beginPath(),e.arc(f(A),v(C),2,0,Math.PI*2),e.fill()}}const L=O?68:100,j=Math.min(62,u-6);e.fillStyle="rgba(4,5,10,.65)",e.fillRect(3,3,L,j);const _=l=>Math.max(0,Math.min(1,l)),N=l=>9+_((l+240)/425)*(L-20),D=l=>10+_(l/175)*(j-14);e.strokeStyle=ue,e.lineWidth=1,e.beginPath(),e.moveTo(N(0),D(0));for(const l of q)e.lineTo(N(l.x),D(l.y));e.stroke();for(const l of q)E(N(l.x),D(l.y),2,J);if(E(N(n.x),D(n.y),2,ae),d){E(N(d.x),D(d.y),3,U),I(String(n.next+1),N(d.x)+8,D(d.y)+3,8);const l=ke(n,d),m=l.x-n.x,b=l.y-n.y,M=Math.hypot(m,b);if(I(Math.round(M)+" m",O?L+26:26,O?13:j+18,42),w&&(Math.abs(m*a)>o||Math.abs(b*a)>r)){const A=b>0&&u>=55?24:9,C=Math.min((o-10)/Math.abs(m),(r-A)/Math.abs(b));e.fillStyle=U,$(e,[[6,0],[-6,5],[-3,0],[-6,-5]],o+m*C,r+b*C,Math.atan2(b,m)*180/Math.PI,1),e.fill()}w&&u<55&&n.next===2?(I("Hold slide · point south",c*.79,12,c*.39),I("· release",c*.79,25,68)):w&&I(n.next===2?"Hold slide · point south · release":"Steer",O?c*.68:o,u-4,O?c*.57:240)}if(t.phase==="countdown")for(let l=0;l<3;l++)E(o+(l-1)*20,Math.min(26,r/2),O?4:8,l*30<=t.countdown?U:re)}const Ze=`
@media (max-width: 600px) and (min-height: 560px) {
  arcade-game[name="drift"] { aspect-ratio: auto; height: min(112vw, 50svh); }
}
/* Leave room for the cabinet's score panel below the finished game. */
arcade-game[name="drift"]:has(.drift-results:not([hidden])) {
  max-height: max(198px, 100svh - 310px);
}
.drift-view {
  /* Keep the canvas backing width out of the demo grid's intrinsic sizing. */
  contain: inline-size;
  position: relative;
  display: flex;
  flex-direction: column;
  width: 100%;
  height: 100%;
  min-height: 0;
  overflow: hidden;
  background: #04050a;
  color: #eef1f8;
  font: 600 14px/1.25 system-ui;
}
.drift-view * { box-sizing: border-box; }
.drift-hud {
  flex: 0 0 44px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 0 12px;
  font-variant-numeric: tabular-nums;
}
.drift-clock, .drift-split { flex: 1; }
.drift-hud .drift-split { text-align: right; color: #5eead4; }
.drift-stage { position: relative; flex: 1 1 auto; min-height: 0; }
.drift-canvas { display: block; }
.drift-bottom {
  flex: 0 0 auto;
  display: grid;
  grid-template-areas: "pads-left utilities pads-right";
  grid-template-columns: auto 1fr auto;
  align-items: center;
  gap: 8px;
  padding: 8px;
}
.drift-view.drift-narrow .drift-bottom {
  grid-template-areas: "utilities utilities" "pads-left pads-right";
  grid-template-columns: 1fr 1fr;
}
.drift-pads-left { grid-area: pads-left; }
.drift-utilities { grid-area: utilities; }
.drift-pads-right { grid-area: pads-right; }
.drift-pads { display: flex; gap: 8px; }
.drift-utilities {
  display: flex;
  align-items: center;
  gap: 8px;
  font-variant-numeric: tabular-nums;
}
.drift-view button {
  appearance: none;
  -webkit-appearance: none;
  min-width: 48px;
  min-height: 48px;
  padding: 4px 8px;
  border: 1px solid rgba(238, 241, 248, 0.35);
  border-radius: 10px;
  background: #342747;
  color: #eef1f8;
  font: inherit;
  line-height: 1.1;
  cursor: pointer;
}
.drift-view button:focus-visible {
  outline: 2px solid #5eead4;
  outline-offset: 2px;
}
.drift-narrow { font-size: 12px; }
.drift-narrow .drift-utilities { justify-content: space-between; gap: 2px; }
.drift-pads-right { justify-content: end; }
.drift-start {
  position: absolute;
  right: 4%;
  top: 50%;
  transform: translateY(-50%);
  display: flex;
  align-items: center;
  gap: 4px;
}
.drift-view .drift-start, .drift-results button {
  background: #ffb454;
  color: #04050a;
}
.drift-start svg { background: #342747; border-radius: 5px; }
.drift-results {
  position: absolute;
  z-index: 1;
  inset: 0;
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  align-content: center;
  gap: 8px;
  padding: 8px;
  text-align: center;
  background: radial-gradient(ellipse at top, #342747, #04050a 85%);
  font-variant-numeric: tabular-nums;
}
.drift-view [hidden] { display: none; }
.drift-results p { margin: 0; }
.drift-results button { min-width: 96px; }
.drift-result-splits {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 6px 2px;
  padding: 8px 0;
  max-width: 400px;
  border-block: 1px solid #eef1f838;
}
.drift-result-splits span::before {
  content: attr(data-gate);
  color: #5eead4;
  margin-right: 4px;
  font-size: .8em;
}
.drift-result-medal { color: #ffb454; text-transform: uppercase; }
.drift-result-splits, .drift-result-session { width: 100%; }
.drift-live {
  position: absolute;
  width: 1px;
  height: 1px;
  margin: -1px;
  padding: 0;
  overflow: hidden;
  clip-path: inset(50%);
  border: 0;
}
`;function et(e){const t=document.createElement("div");t.className="drift-view",t.innerHTML=`
    <style>${Ze}</style>
    <div class="drift-hud">
      <span class="drift-clock">0:00.000</span>
      <span class="drift-gates">0/8</span>
      <span class="drift-split"></span>
    </div>
    <div class="drift-stage">
      <canvas class="drift-canvas"></canvas>
      <button type="button" class="drift-start" data-action="start" aria-label="Start">
        <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" focusable="false">
          <path d="M6 13 A6 6 0 0 1 18 13 Z" fill="#ffb454"></path>
          <rect x="2" y="6" width="2" height="12" fill="#ff5c7a"></rect>
          <rect x="20" y="6" width="2" height="12" fill="#ff5c7a"></rect>
          <path d="M4 18 C 9 14, 15 14, 20 18" stroke="#eef1f8" stroke-width="1.6" fill="none"></path>
          <path d="M4 21 C 9 17, 15 17, 20 21" stroke="#eef1f8" stroke-width="1.6" fill="none"></path>
        </svg>
        <span>Start</span>
      </button>
    </div>
    <div class="drift-results" hidden>
      <p class="drift-result-time"></p>
      <p class="drift-result-medal"></p>
      <p class="drift-result-best"></p>
      <p class="drift-result-splits"></p>
      <p class="drift-result-session" hidden>Session only</p>
      <button type="button" data-action="start">Retry</button>
    </div>
    <div class="drift-bottom">
      <div class="drift-pads drift-pads-left">
        <button type="button" data-action="left" aria-label="Steer left">Left</button>
        <button type="button" data-action="right" aria-label="Steer right">Right</button>
      </div>
      <div class="drift-utilities">
        <span class="drift-speed">0 km/h</span>
        <span class="drift-recoveries">Recoveries 0</span>
        <button type="button" data-action="recover" aria-label="Recover">Recover</button>
        <button type="button" data-action="pause" aria-label="Pause">Pause</button>
      </div>
      <div class="drift-pads drift-pads-right">
        <button type="button" data-action="slide" aria-label="Slide">Slide</button>
      </div>
    </div>
    <div class="drift-live" aria-live="polite"></div>
  `;const s=t.querySelector("canvas"),n=t.querySelector(".drift-clock"),o=t.querySelector(".drift-gates"),r=t.querySelector(".drift-split"),a=t.querySelector(".drift-speed"),c=t.querySelector(".drift-recoveries"),u=t.querySelector("[data-action=pause]"),f=t.querySelector(".drift-bottom"),v=t.querySelector(".drift-hud"),k=t.querySelector(".drift-start"),O=t.querySelector(".drift-results"),w=t.querySelector(".drift-result-time"),E=t.querySelector(".drift-result-medal"),I=t.querySelector(".drift-result-best"),i=t.querySelector(".drift-result-splits"),y=t.querySelector(".drift-result-session"),d=t.querySelector(".drift-live");let x=null;try{x=s.getContext("2d")}catch{x=null}let T=null,L=null,j=null,_=!1;function N(){try{return typeof window.matchMedia=="function"&&window.matchMedia("(prefers-reduced-motion: reduce)").matches===!0}catch{return!1}}function D(){return{phase:"idle",run:Q(),best:null,sessionOnly:!1,params:{course:"wide",ghost:!0,sound:!1},reducedMotion:N(),wake:[]}}function l(p,g){if(g===null||p.splits.length===0||g.splits.length<p.splits.length)return"";const h=Ie(p.splits[p.splits.length-1],g.splits[p.splits.length-1]);return h===0?"0 ms":`${h>0?"+":""}${h} ms`}function m(p){L=p;const g=p.run;n.textContent=F(g.ticks),o.textContent=`${g.next}/${q.length}`,r.textContent=l(g,p.best),a.textContent=`${Math.round(2.16*g.v)} km/h`,c.textContent=`Recoveries ${g.recoveries}`;const h=p.phase==="paused";if(p.phase!==j&&(u.textContent=h?"Resume":"Pause",u.setAttribute("aria-label",u.textContent)),k.hidden=p.phase!=="idle",O.hidden=p.phase!=="results",v.hidden=f.hidden=!O.hidden,p.phase==="results"&&j!=="results"){w.textContent="Time "+F(g.ticks),E.textContent=g.outcome==="finish"?ne(g.ticks,p.params.course):"DNF",I.textContent="Best "+(p.best===null?"—":F(p.best.ticks)),i.replaceChildren(...g.splits.map((H,K)=>{const W=document.createElement("span");return W.dataset.gate=String(K+1),W.textContent=F(H),W})),y.hidden=!(p.sessionOnly&&p.best!==null);const z=g.outcome==="finish"?`Finished in ${F(g.ticks)}, ${ne(g.ticks,p.params.course)}. ${I.textContent}.`:`Time up — no finish. ${I.textContent}.`;d.textContent="",d.textContent=z}j=p.phase,x!==null&&T!==null&&pe(x,p,T)}function b(p,g){if(_)return;const h=Ge(p,g,window.devicePixelRatio);h!==null&&(T=h,t.classList.toggle("drift-narrow",p<ve),k.style.top=h.fieldHeight>=145?"20%":"50%",s.style.width=`${h.fieldWidth}px`,s.style.height=`${h.fieldHeight}px`,s.width=Math.max(1,Math.round(h.canvasWidth)),s.height=Math.max(1,Math.round(h.canvasHeight)),x!==null&&(x.setTransform(h.dpr,0,0,h.dpr,0,0),pe(x,L??D(),T)))}function M(){_||(_=!0,A?.disconnect(),L=null,T=null,t.parentElement!==null&&t.parentElement.removeChild(t))}e.appendChild(t);const A=typeof ResizeObserver>"u"?null:new ResizeObserver(()=>{b(t.clientWidth,t.clientHeight)});A?.observe(t);const C=Number(e.clientWidth)||0,R=Number(e.clientHeight)||0;return C>0&&R>0&&b(C,R),{root:t,canvas:s,resize:b,render:m,dispose:M}}const tt=Object.freeze(["left","right","slide"]),nt=Object.freeze({ArrowLeft:"left",KeyA:"left",ArrowRight:"right",KeyD:"right",Space:"slide"}),ye="KeyC",st=Object.freeze({Enter:"start",KeyR:"restart",KeyP:"pause"}),it=Object.freeze(["start","restart","pause"]);function ot(e){return typeof e=="object"&&e!==null&&typeof e.closest=="function"&&e.closest("button")!==null}function rt(e,t){if(typeof e.setPointerCapture=="function")try{e.setPointerCapture(t)}catch{}}function ge(e,t){if(typeof e.releasePointerCapture=="function")try{e.releasePointerCapture(t)}catch{}}function lt(e,t,s=e){const n=new Set,o=new Map;let r=!1,a=!1;const c=[];function u(i,y,d){i.addEventListener(y,d),c.push([i,y,d])}function f(i,y){const d=o.get(y.pointerId);d===void 0||d.pad!==i||(o.delete(y.pointerId),ge(i,y.pointerId))}function v(){const i=Array.from(o.entries());o.clear(),n.clear(),r=!1;for(const[y,d]of i)ge(d.pad,y)}function k(i){const y=i.code,d=nt[y],x=st[y];if(!(d===void 0&&x===void 0&&y!==ye)&&!(i.repeat||i.ctrlKey||i.metaKey||i.altKey||i.shiftKey)&&!((y==="Enter"||y==="Space")&&ot(i.target))){if(x!==void 0){i.preventDefault(),t(x);return}if(y===ye){r=!0,i.preventDefault();return}n.add(y),i.preventDefault()}}function O(i){n.delete(i.code)}const w=[];for(const i of e.querySelectorAll("[data-action]")){const y=i.getAttribute("data-action");tt.includes(y)?(w.push([i,i.style.touchAction]),i.style.touchAction="none",u(i,"pointerdown",d=>{s.focus({preventScroll:!0}),o.has(d.pointerId)||(o.set(d.pointerId,{pad:i,control:y}),rt(i,d.pointerId)),d.preventDefault()}),u(i,"pointerup",d=>f(i,d)),u(i,"pointercancel",d=>f(i,d)),u(i,"lostpointercapture",d=>f(i,d))):y==="recover"?u(i,"click",()=>{r=!0}):it.includes(y)&&u(i,"click",()=>t(y))}u(s,"keydown",k),u(s,"keyup",O),u(s,"focusout",i=>{s.contains(i.relatedTarget)||v()}),u(window,"blur",()=>v()),s.tabIndex<0&&(s.tabIndex=0),s.focus({preventScroll:!0});function E(){const i=new Set;for(const d of o.values())i.add(d.control);const y=r;return r=!1,{left:n.has("ArrowLeft")||n.has("KeyA")||i.has("left"),right:n.has("ArrowRight")||n.has("KeyD")||i.has("right"),slide:n.has("Space")||i.has("slide"),recover:y}}function I(){if(!a){a=!0,v();for(const[i,y,d]of c)i.removeEventListener(y,d);c.length=0;for(const[i,y]of w)i.style.touchAction=y;w.length=0}}return{sample:E,clear:v,dispose:I}}function at(e,t){const s=Se(e,"drift",t.sound);let n=!1;return{tick(o,r,a){if(o.outcome==="live"){if(r.outcome==="finish"){s.stop(),s.play("gate",8);return}if(r.outcome==="timeout"){s.stop();return}s.drive(r.v,a.slide&&!a.recover),r.recoveries>o.recoveries?s.play("recovery"):r.next>o.next&&s.play("gate",r.next)}},setEnabled(o){s.setEnabled(o)},stop(){s.stop()},dispose(){n||(n=!0,s.dispose())}}}const ct="arcade:drift:v1:";function be(e){const t={ticks:e.ticks,splits:e.splits.slice(),poses:e.poses.map(s=>[s[0],s[1],s[2]])};for(const s of t.poses)Object.freeze(s);return Object.freeze(t.splits),Object.freeze(t.poses),Object.freeze(t)}function ut(){const e=new Map;function t(s,n=null){const o=ct+s;let r=e.get(s),a;try{const c=window.localStorage,u=Re(c.getItem(o));u&&(!r||u.ticks<=r.record.ticks)&&(r={record:be(u),sessionOnly:!1},e.set(s,r)),a=c}catch{}if(n&&(!r||n.ticks<r.record.ticks)&&(r={record:be(n),sessionOnly:!0},e.set(s,r),a))try{a.setItem(o,JSON.stringify(r.record)),r.sessionOnly=!1}catch{}return{best:r?.record??null,sessionOnly:r?.sessionOnly??!1}}return{read:s=>t(s),save:t}}const bt={id:"drift",title:"Dusk Drift",tags:["racing","canvas"],blurb:"I slide through eight gates on the salt flats and chase my best ghost.",params:{course:{type:"select",label:"Course",options:["wide","needle"],default:"wide"},ghost:{type:"boolean",label:"Ghost",default:!0},sound:{type:"boolean",label:"Sound",default:!1}}},te=90,me=1e3,ft=100,dt=7200,ht=60;function pt(e){const t=e??{};return{course:t.course==="needle"?"needle":"wide",ghost:!!(t.ghost??!0),sound:!!t.sound}}function yt(){try{return typeof window.matchMedia=="function"&&window.matchMedia("(prefers-reduced-motion: reduce)").matches===!0}catch{return!1}}function mt({container:e,params:t,element:s}){const n=pt(t),o=ut(),r=et(e),a=at(s,n),c=s.contains(r.root)?s:r.root,u=lt(r.root,Y,c);let f="idle",v=!1,k=!1,O="idle",w=0,E=!1,I=!1,i=Q(),y=null,d=!1,x=[],T=[],L=te,j=0,_=0,N=null,D=null;function l(S,P){s.dispatchEvent(new CustomEvent(S,{detail:P,bubbles:!0,composed:!0}))}function m(){return v||k}function b(){return!m()&&(f==="countdown"||f==="running")}function M(){return m()&&(f==="countdown"||f==="running")?"paused":f}function A(S){return E||S!==w}function C(){const S=M();S!==O&&(O=S,l("game-state",{state:S}))}function R(){if(E||D!==null||!b())return;const S=w,P=requestAnimationFrame(B=>{D===P&&!A(S)&&W(B)});D=P}function p(){D!==null&&(cancelAnimationFrame(D),D=null)}function g(){if(E)return;m()&&(f==="countdown"||f==="running")&&(p(),a.stop(),u.clear(),_=0,N=null);const S=w;C(),!A(S)&&(h(),R())}function h(){E||r.render({phase:M(),run:i,best:f==="idle"?null:y,sessionOnly:d,params:{course:n.course,ghost:n.ghost,sound:n.sound},reducedMotion:yt(),wake:T,countdown:j})}function z(){if(E||f!=="idle"&&f!=="results")return;c.focus({preventScroll:!0}),w+=1,I=!1,f="countdown",i=Q(),x=[ie(i)],T=[],L=te,j=0,_=0,N=null;const S=o.read(n.course);y=S.best,d=S.sessionOnly,u.clear(),g()}function H(){E||(w+=1,k=!1,I=!1,f="idle",i=Q(),x=[],T=[],L=te,j=0,_=0,N=null,p(),a.stop(),u.clear(),g())}function K(){if(I)return;I=!0;const S=w;i.outcome==="finish"&&o.save(n.course,{ticks:i.ticks,splits:i.splits,poses:x});const P=o.read(n.course);y=P.best,d=P.sessionOnly,f="results",c.contains(document.activeElement)&&c.focus({preventScroll:!0}),!A(S)&&(C(),!A(S)&&l("game-result",{name:"drift",mode:n.course,stats:{time:i.outcome==="finish"?F(i.ticks):"DNF",medal:i.outcome==="finish"?ne(i.ticks,n.course):null,recoveries:i.recoveries},best:y===null?null:F(y.ticks)}))}function W(S){if(D=null,E)return;const P=w;for(N===null&&(N=S),_+=Math.min(Math.max(S-N,0),ft)*ht,N=S;_>=me&&b();){if(_-=me,f==="countdown"){if(L-=1,j+=1,L===0&&(f="running",C(),A(P)))return;continue}const B=u.sample(),G=i;if(i=Ee(i,B,Z[n.course]),i.outcome==="live"&&i.ticks>=dt&&(i={...i,outcome:"timeout"}),x.push(ie(i)),T.length===90&&T.shift(),T.push([i.x,i.y]),a.tick(G,i,B),i.outcome!=="live"){K();break}}A(P)||(h(),R())}function Y(S){E||(S==="start"?z():S==="restart"?H():S==="pause"&&(f==="countdown"||f==="running")&&(k=!k,g()))}return h(),{resize(S,P){r.resize(S,P)},pause(){v=!0,g()},resume(){v=!1,g()},restart:H,setParams(S){if(E)return;const P=S??{},B=P.course!==void 0&&P.course!==n.course;if(P.course!==void 0&&(n.course=P.course==="needle"?"needle":"wide"),P.ghost!==void 0&&(n.ghost=!!P.ghost),P.sound!==void 0&&(n.sound=!!P.sound),a.setEnabled(n.sound),B){H();const G=o.read(n.course);y=G.best,d=G.sessionOnly;return}h()},dispose(){E||(w+=1,E=!0,p(),u.dispose(),a.dispose(),r.dispose())}}}export{mt as create,bt as meta};
