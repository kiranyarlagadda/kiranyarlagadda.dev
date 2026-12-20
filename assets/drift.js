import{m as ve}from"./sound.js";const q=Object.freeze([Object.freeze({x:60,y:0,nx:1,ny:0,cue:"Straight"}),Object.freeze({x:150,y:0,nx:1,ny:0,cue:"Right"}),Object.freeze({x:185,y:100,nx:0,ny:1,cue:"Right"}),Object.freeze({x:120,y:175,nx:-1,ny:0,cue:"Straight"}),Object.freeze({x:0,y:175,nx:-1,ny:0,cue:"Right"}),Object.freeze({x:-50,y:80,nx:0,ny:-1,cue:"Left"}),Object.freeze({x:-120,y:20,nx:-1,ny:0,cue:"Straight"}),Object.freeze({x:-240,y:20,nx:-1,ny:0,cue:"Finish"})]),Z=Object.freeze({wide:Object.freeze({halfWidth:14,gold:1800,silver:2160}),needle:Object.freeze({halfWidth:5,gold:1650,silver:1860})});function Q(){return{ticks:0,x:0,y:0,h:0,a:0,v:0,next:0,splits:[],recoveries:0,outcome:"live"}}function V(e){return((e+180)%360+360)%360-180}function Me(e,t){const s=Number(t.right)-Number(t.left),n=V(e.h+s*(t.slide?4:2)),o=V(e.a+V(n-e.a)/(t.slide?10:3)),i=Math.min(Math.max(e.v+(t.slide?-1:1),0),50),c=o*Math.PI/180;return{x:e.x+i/100*Math.cos(c),y:e.y+i/100*Math.sin(c),h:n,a:o,v:i}}function we(e,t,s,n){const o=e.x-s.x,i=e.y-s.y,c=t.x-s.x,u=t.y-s.y,y=o*s.nx+i*s.ny,f=c*s.nx+u*s.ny;if(!(y<0&&f>=0))return!1;const b=-y/(f-y),P=o+b*(c-o),A=i+b*(u-i);return Math.abs(-s.ny*P+s.nx*A)<=n}function ke(e,t){return(e.x-t.x)*t.nx+(e.y-t.y)*t.ny<0?{x:t.x,y:t.y}:{x:t.x-12*t.nx,y:t.y-12*t.ny}}function se(e,t){return e===q.length?"finish":t===7200?"timeout":"live"}function Ee(e,t,s){if(e.outcome!=="live")return e;const n=e.ticks+1;if(t.recover){const u=e.next===0?{x:0,y:0}:q[e.next-1],y=q[e.next],f=V(Math.atan2(y.y-u.y,y.x-u.x)*180/Math.PI);return{...e,ticks:n,x:u.x,y:u.y,h:f,a:f,v:0,recoveries:e.recoveries+1,outcome:se(e.next,n)}}const o=Me(e,t),i=we(e,o,q[e.next],s.halfWidth),c=i?e.next+1:e.next;return{...e,ticks:n,x:o.x,y:o.y,h:o.h,a:o.a,v:o.v,splits:i?[...e.splits,n]:e.splits,next:c,outcome:se(c,n)}}const Pe=3e5,Te=8,Oe=7200,xe=8,Ae=[4e5,4e5,1800];function Ce(e){if(!Array.isArray(e)||e.length!==3)return!1;for(let t=0;t<3;t+=1){const s=e[t];if(!Number.isSafeInteger(s)||Math.abs(s)>Ae[t])return!1}return!0}function Re(e){if(typeof e!="string"||e.length>Pe)return null;let t;try{t=JSON.parse(e)}catch{return null}if(t===null||typeof t!="object"||Array.isArray(t))return null;const{ticks:s,splits:n,poses:o}=t;if(!Number.isSafeInteger(s)||s<Te||s>Oe||!Array.isArray(n)||n.length!==xe)return null;let i=0;for(const u of n){if(!Number.isSafeInteger(u)||u<=0||u<=i)return null;i=u}if(i!==s||!Array.isArray(o)||o.length!==s+1)return null;const c=o[0];if(!Array.isArray(c)||c.length!==3||c[0]!==0||c[1]!==0||c[2]!==0)return null;for(const u of o)if(!Ce(u))return null;return{ticks:s,splits:n.slice(),poses:o.map(u=>[u[0],u[1],u[2]])}}function F(e){const t=Math.round(1e3*e/60),s=Math.floor(t/6e4),n=Math.floor(t/1e3)%60,o=t%1e3;return`${s}:${String(n).padStart(2,"0")}.${String(o).padStart(3,"0")}`}function Ie(e,t){return Math.round(1e3*(e-t)/60)}function ne(e,t){const s=Z[t];return e<=s.gold?"gold":e<=s.silver?"silver":"bronze"}function ie(e){const t=(s,n)=>{const o=Math.round(s*n);return o===0?0:o};return[t(e.x,100),t(e.y,100),t(e.h,10)]}function Ne(e,t){if(e==null||!Array.isArray(e.poses))return null;const s=e.poses[t];return!Array.isArray(s)||s.length!==3?null:{x:s[0]/100,y:s[1]/100,h:s[2]/10}}function De(e,t){const s=e[0]/100-t[0]/100,n=e[1]/100-t[1]/100;return Math.sqrt(s*s+n*n)<=.55}const oe=44,_e=64,ze=120,Se=600,He=125,Le=2,je="#342747",Ke="rgba(4, 5, 10, 0.35)",re="rgba(255, 180, 84, 0.22)",We="rgba(255, 180, 84, 0.1)",X="#04050a",le="rgba(4, 5, 10, 0.45)",ae="#eef1f8",qe="#04050a",Ue="#ff5c7a",U="#ffb454",ce="#5eead4",$e="rgba(238, 241, 248, 0.25)",ue="rgba(238, 241, 248, 0.45)",J="rgba(238, 241, 248, 0.75)",Fe="#eef1f8",Be=[4,4],fe=[6,6],de=20,he=90,Ye=20261219;function Ge(e,t,s){const n=Number(e),o=Number(t);if(!Number.isFinite(n)||!Number.isFinite(o)||n<=0||o<=0)return null;const i=n<Se?ze:_e,c=n,u=o-oe-i;if(c<=0||u<=0)return null;const y=Number.isFinite(s)&&Number(s)>0?Math.min(Number(s),Le):1;return{width:n,height:o,dpr:y,hudHeight:oe,controlsHeight:i,fieldWidth:c,fieldHeight:u,canvasWidth:c*y,canvasHeight:u*y,scale:Math.min(c,u)/He,centreX:c/2,centreY:u/2}}function Xe(){let e=Ye>>>0;const t=()=>{e=e+1831565813>>>0;let n=e;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296},s=[];for(let n=0;n<26;n+=1){const o=-260+t()*460,i=-30+t()*230,c=[[o,i]];let u=o,y=i;const f=2+Math.floor(t()*3);for(let b=0;b<f;b+=1)u+=(t()-.5)*26,y+=(t()-.5)*20,c.push([u,y]);s.push(c)}return s}const Je=Xe(),ee=[[2.4,0],[1.5,-1.05],[-1.7,-1.05],[-2.1,-.55],[-2.1,.55],[-1.7,1.05],[1.5,1.05]],Qe=[[1.15,-.62],[.25,-.78],[.25,.78],[1.15,.62]],Ve=[[-2.05,-.5],[-2.05,.5],[-1.45,.5],[-1.45,-.5]];function $(e,t,s,n,o,i){const c=o*Math.PI/180,u=Math.cos(c),y=Math.sin(c);e.beginPath(),t.forEach(([f,b],P)=>{const A=s+(f*u-b*y)*i,T=n+(f*y+b*u)*i;P===0?e.moveTo(A,T):e.lineTo(A,T)}),e.closePath()}function pe(e,t,s){if(s==null)return;const n=t.run,{centreX:o,centreY:i,scale:c,fieldWidth:u,fieldHeight:y}=s,f=l=>o+(l-n.x)*c,b=l=>i+(l-n.y)*c,P=Math.max(3,c),A=y<120,T=t.phase==="running",O=(l,S,m,w)=>{e.fillStyle=w,e.beginPath(),e.arc(l,S,m,0,Math.PI*2),e.fill()},N=(l,S,m,w)=>{e.fillStyle=Fe,e.font=A?"bold 10px system-ui":"bold 12px system-ui",e.textAlign="center",e.fillText(l,S,m,w)};e.fillStyle=je,e.fillRect(0,0,u,y),e.strokeStyle=Ke,e.lineWidth=1;for(const l of Je)e.beginPath(),l.forEach(([S,m],w)=>{w===0?e.moveTo(f(S),b(m)):e.lineTo(f(S),b(m))}),e.stroke();if(O(f(110),b(120),45*c,re),e.fillStyle=We,e.beginPath(),e.ellipse(f(110),b(120)+58*c,45*c,18*c,0,0,Math.PI*2),e.fill(),t.phase==="idle"){const l=i+Math.min(16,i/2);e.strokeStyle=X,e.lineWidth=2;for(const S of[-1,1])e.beginPath(),e.moveTo(o,i+S*P),e.lineTo(f(45),i+S*P),e.stroke();e.fillStyle=le,e.beginPath(),e.ellipse(o,l,22,6,0,0,Math.PI*2),e.fill(),e.fillStyle="rgba(238, 241, 248, 0.18)",$(e,ee,o,l,n.h,P),e.fill()}const D=(Z[t.params.course]??Z.wide).halfWidth;q.forEach((l,S)=>{const m=f(l.x),w=b(l.y),C=-l.ny,R=l.nx,I={x:f(l.x+C*D),y:b(l.y+R*D)},h={x:f(l.x-C*D),y:b(l.y-R*D)};if(S===5&&n.next>=4){e.fillStyle=X;for(const g of[I,h])e.fillRect(g.x,w-14,1,14),$(e,[[0,0],[9,3],[0,6]],g.x,w-14,0,1),e.fill()}if(S===7&&n.next>=6){const g=D*c/6;for(let d=-6;d<6;d++)e.fillStyle=d%2?X:J,e.fillRect(m,w+d*g,5,g)}if(S<n.next){const g=F(n.splits[S]),d=w-17;m>30&&m<u-30&&d>=10&&d<y-20&&(e.fillStyle=X,e.fillRect(m-30,d-9,60,13),N(g,m,d+1,56));const L=n.ticks-n.splits[S];if(!t.reducedMotion&&L>=0&&L<de){const j=L/de*(Math.PI/2);for(const K of[I,h])e.save(),e.translate(K.x,K.y),e.rotate(j),e.fillStyle=U,e.beginPath(),e.moveTo(-4,0),e.lineTo(4,0),e.lineTo(0,-8),e.closePath(),e.fill(),e.restore()}}else if(S<=n.next+1){const g=S===n.next;if(e.strokeStyle=g?U:J,e.setLineDash(Be),e.lineWidth=2,e.beginPath(),e.moveTo(I.x,I.y),e.lineTo(h.x,h.y),e.stroke(),e.setLineDash([]),!g)return;e.fillStyle=U;for(const d of[I,h]){const L=m-d.x,j=w-d.y,K=Math.hypot(L,j)||1,W=L/K,Y=j/K;e.beginPath(),e.moveTo(d.x-Y*4,d.y+W*4),e.lineTo(d.x+Y*4,d.y-W*4),e.lineTo(d.x+W*8,d.y+Y*8),e.closePath(),e.fill()}}});const k=q[n.next];if(T&&(k?.cue==="Left"||k?.cue==="Right")){e.save(),e.translate(f(k.x),b(k.y)),e.transform(k.nx,k.ny,-k.ny,k.nx,0,0);const l=k.cue==="Right"?1:-1;e.strokeStyle=U,e.beginPath(),e.moveTo(-16,0),e.lineTo(0,0),e.lineTo(0,l*15),e.stroke(),e.fillStyle=U,$(e,[[-5,10],[0,16],[5,10]],0,0,0,l),e.fill(),e.restore()}if(t.params.ghost&&t.best!==null&&n.ticks<=t.best.ticks){const l=Ne(t.best,n.ticks);if(l!==null){const S=Math.max(0,n.ticks-(he-1));e.strokeStyle=ce,e.setLineDash(fe),e.lineWidth=2,e.beginPath();let m=!1,w=null;for(let I=S;I<=n.ticks;I+=1){const h=t.best.poses[I];if(!Array.isArray(h)||h.length!==3){m=!1,w=null;continue}w!==null&&!De(w,h)&&(m=!1);const g=h[0]/100,d=h[1]/100;m?e.lineTo(f(g),b(d)):(e.moveTo(f(g),b(d)),m=!0),w=h}e.stroke(),e.setLineDash([]);const C=f(l.x),R=b(l.y);e.strokeStyle=ce,e.setLineDash(fe),$(e,ee,C,R,l.h,P),e.stroke(),e.setLineDash([])}}const r=t.wake;if(!t.reducedMotion&&Array.isArray(r)&&r.length>=2){const l=r.slice(-he),S=l[l.length-1][0]-l[0][0],m=l[l.length-1][1]-l[0][1],w=Math.hypot(S,m)||1,C=-m/w*.8,R=S/w*.8;e.strokeStyle=$e,e.lineWidth=2;for(const I of[1,-1])e.beginPath(),l.forEach(([h,g],d)=>{const L=f(h+C*I),j=b(g+R*I);!d||Math.hypot(h-l[d-1][0],g-l[d-1][1])>.55?e.moveTo(L,j):e.lineTo(L,j)}),e.stroke()}e.fillStyle=le,e.beginPath(),e.ellipse(o,i+3,14,6,0,0,Math.PI*2),e.fill(),e.fillStyle=ae,$(e,ee,o,i,n.h,P),e.fill(),e.fillStyle=qe,$(e,Qe,o,i,n.h,P),e.fill(),e.fillStyle=Ue,$(e,Ve,o,i,n.h,P),e.fill();const a=n.a*Math.PI/180;if(e.strokeStyle=J,e.lineWidth=2,e.beginPath(),e.moveTo(o+Math.cos(a)*6,i+Math.sin(a)*6),e.lineTo(o+Math.cos(a)*16,i+Math.sin(a)*16),e.stroke(),!t.reducedMotion&&t.phase==="running"&&n.v>=25){e.fillStyle=ue;for(let l=0;l<6;l+=1){const S=(n.ticks*7+l*13)%17/17,m=3+l*1.6,w=(S-.5)*3,C=n.x-Math.cos(a)*m-Math.sin(a)*w,R=n.y-Math.sin(a)*m+Math.cos(a)*w;e.beginPath(),e.arc(f(C),b(R),2,0,Math.PI*2),e.fill()}}const p=A?68:100,E=Math.min(62,y-6);e.fillStyle="rgba(4,5,10,.65)",e.fillRect(3,3,p,E);const _=l=>Math.max(0,Math.min(1,l)),z=l=>9+_((l+240)/425)*(p-20),H=l=>10+_(l/175)*(E-14);e.strokeStyle=ue,e.lineWidth=1,e.beginPath(),e.moveTo(z(0),H(0));for(const l of q)e.lineTo(z(l.x),H(l.y));e.stroke();for(const l of q)O(z(l.x),H(l.y),2,J);if(O(z(n.x),H(n.y),2,ae),k){O(z(k.x),H(k.y),3,U),N(String(n.next+1),z(k.x)+8,H(k.y)+3,8);const l=ke(n,k),S=l.x-n.x,m=l.y-n.y,w=Math.hypot(S,m);if(N(Math.round(w)+" m",A?p+26:26,A?13:E+18,42),T&&(Math.abs(S*c)>o||Math.abs(m*c)>i)){const C=m>0&&y>=55?24:9,R=Math.min((o-10)/Math.abs(S),(i-C)/Math.abs(m));e.fillStyle=U,$(e,[[6,0],[-6,5],[-3,0],[-6,-5]],o+S*R,i+m*R,Math.atan2(m,S)*180/Math.PI,1),e.fill()}T&&y<55&&n.next===2?(N("Hold slide · point south",u*.79,12,u*.39),N("· release",u*.79,25,68)):T&&N(n.next===2?"Hold slide · point south · release":"Steer",A?u*.68:o,y-4,A?u*.57:240)}if(t.phase==="countdown")for(let l=0;l<3;l++)O(o+(l-1)*20,Math.min(26,i/2),A?4:8,l*30<=t.countdown?U:re)}const Ze=`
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
  `;const s=t.querySelector("canvas"),n=t.querySelector(".drift-clock"),o=t.querySelector(".drift-gates"),i=t.querySelector(".drift-split"),c=t.querySelector(".drift-speed"),u=t.querySelector(".drift-recoveries"),y=t.querySelector("[data-action=pause]"),f=t.querySelector(".drift-bottom"),b=t.querySelector(".drift-hud"),P=t.querySelector(".drift-start"),A=t.querySelector(".drift-results"),T=t.querySelector(".drift-result-time"),O=t.querySelector(".drift-result-medal"),N=t.querySelector(".drift-result-best"),v=t.querySelector(".drift-result-splits"),D=t.querySelector(".drift-result-session"),k=t.querySelector(".drift-live");let r=null;try{r=s.getContext("2d")}catch{r=null}let a=null,p=null,E=null,_=!1;function z(){try{return typeof window.matchMedia=="function"&&window.matchMedia("(prefers-reduced-motion: reduce)").matches===!0}catch{return!1}}function H(){return{phase:"idle",run:Q(),best:null,sessionOnly:!1,params:{course:"wide",ghost:!0,sound:!1},reducedMotion:z(),wake:[]}}function l(h,g){if(g===null||h.splits.length===0||g.splits.length<h.splits.length)return"";const d=Ie(h.splits[h.splits.length-1],g.splits[h.splits.length-1]);return d===0?"0 ms":`${d>0?"+":""}${d} ms`}function S(h){p=h;const g=h.run;n.textContent=F(g.ticks),o.textContent=`${g.next}/${q.length}`,i.textContent=l(g,h.best),c.textContent=`${Math.round(2.16*g.v)} km/h`,u.textContent=`Recoveries ${g.recoveries}`;const d=h.phase==="paused";if(h.phase!==E&&(y.textContent=d?"Resume":"Pause",y.setAttribute("aria-label",y.textContent)),P.hidden=h.phase!=="idle",A.hidden=h.phase!=="results",b.hidden=f.hidden=!A.hidden,h.phase==="results"&&E!=="results"){T.textContent="Time "+F(g.ticks),O.textContent=g.outcome==="finish"?ne(g.ticks,h.params.course):"DNF",N.textContent="Best "+(h.best===null?"—":F(h.best.ticks)),v.replaceChildren(...g.splits.map((j,K)=>{const W=document.createElement("span");return W.dataset.gate=String(K+1),W.textContent=F(j),W})),D.hidden=!(h.sessionOnly&&h.best!==null);const L=g.outcome==="finish"?`Finished in ${F(g.ticks)}, ${ne(g.ticks,h.params.course)}. ${N.textContent}.`:`Time up — no finish. ${N.textContent}.`;k.textContent="",k.textContent=L}E=h.phase,r!==null&&a!==null&&pe(r,h,a)}function m(h,g){if(_)return;const d=Ge(h,g,window.devicePixelRatio);d!==null&&(a=d,t.classList.toggle("drift-narrow",h<Se),P.style.top=d.fieldHeight>=145?"20%":"50%",s.style.width=`${d.fieldWidth}px`,s.style.height=`${d.fieldHeight}px`,s.width=Math.max(1,Math.round(d.canvasWidth)),s.height=Math.max(1,Math.round(d.canvasHeight)),r!==null&&(r.setTransform(d.dpr,0,0,d.dpr,0,0),pe(r,p??H(),a)))}function w(){_||(_=!0,C?.disconnect(),p=null,a=null,t.parentElement!==null&&t.parentElement.removeChild(t))}e.appendChild(t);const C=typeof ResizeObserver>"u"?null:new ResizeObserver(()=>{m(t.clientWidth,t.clientHeight)});C?.observe(t);const R=Number(e.clientWidth)||0,I=Number(e.clientHeight)||0;return R>0&&I>0&&m(R,I),{root:t,canvas:s,resize:m,render:S,dispose:w}}const tt=Object.freeze(["left","right","slide"]),nt=Object.freeze({ArrowLeft:"left",KeyA:"left",ArrowRight:"right",KeyD:"right",Space:"slide"}),ye="KeyC",st=Object.freeze({Enter:"start",KeyR:"restart",KeyP:"pause"}),it=Object.freeze(["start","restart","pause"]);function ot(e){return typeof e=="object"&&e!==null&&typeof e.closest=="function"&&e.closest("button")!==null}function rt(e,t){if(typeof e.setPointerCapture=="function")try{e.setPointerCapture(t)}catch{}}function ge(e,t){if(typeof e.releasePointerCapture=="function")try{e.releasePointerCapture(t)}catch{}}function lt(e,t,s=e){const n=new Set,o=new Map,i=new Map,c=new Map;let u=!1,y=!1;const f=[];function b(r,a,p){r.addEventListener(a,p),f.push([r,a,p])}function P(r,a){const p=o.get(a.pointerId);p===void 0||p.pad!==r||(o.delete(a.pointerId),ge(r,a.pointerId))}function A(r,a,p){let E=i.get(r);E===void 0&&(E={control:a,codes:new Set},i.set(r,E)),E.codes.add(p)}function T(){const r=Array.from(o.entries());o.clear(),n.clear(),i.clear(),u=!1;for(const[a,p]of r)ge(p.pad,a)}function O(r){const a=r.code,p=nt[a],E=st[a];if(!(p===void 0&&E===void 0&&a!==ye)&&!(r.repeat||r.ctrlKey||r.metaKey||r.altKey||r.shiftKey)){if(a==="Enter"||a==="Space"){const _=c.get(r.target);if(_!==void 0){A(r.target,_,a);return}if(ot(r.target))return}if(E!==void 0){r.preventDefault(),t(E);return}if(a===ye){u=!0,r.preventDefault();return}n.add(a),r.preventDefault()}}function N(r){n.delete(r.code);for(const[a,p]of i)p.codes.delete(r.code)&&p.codes.size===0&&i.delete(a)}const v=[];for(const r of e.querySelectorAll("[data-action]")){const a=r.getAttribute("data-action");tt.includes(a)?(v.push([r,r.style.touchAction]),c.set(r,a),r.style.touchAction="none",b(r,"pointerdown",p=>{s.focus({preventScroll:!0}),o.has(p.pointerId)||(o.set(p.pointerId,{pad:r,control:a}),rt(r,p.pointerId)),p.preventDefault()}),b(r,"pointerup",p=>P(r,p)),b(r,"pointercancel",p=>P(r,p)),b(r,"lostpointercapture",p=>P(r,p))):a==="recover"?b(r,"click",()=>{u=!0}):it.includes(a)&&b(r,"click",()=>t(a))}b(s,"keydown",O),b(s,"keyup",N),b(s,"focusout",r=>{s.contains(r.relatedTarget)||T()}),b(window,"blur",()=>T()),s.tabIndex<0&&(s.tabIndex=0),s.focus({preventScroll:!0});function D(){const r=new Set;for(const E of o.values())r.add(E.control);const a=new Set;for(const E of i.values())a.add(E.control);const p=u;return u=!1,{left:n.has("ArrowLeft")||n.has("KeyA")||r.has("left")||a.has("left"),right:n.has("ArrowRight")||n.has("KeyD")||r.has("right")||a.has("right"),slide:n.has("Space")||r.has("slide")||a.has("slide"),recover:p}}function k(){if(!y){y=!0,T();for(const[r,a,p]of f)r.removeEventListener(a,p);f.length=0;for(const[r,a]of v)r.style.touchAction=a;v.length=0}}return{sample:D,clear:T,dispose:k}}function at(e,t){const s=ve(e,"drift",t.sound);let n=!1;return{tick(o,i,c){if(o.outcome==="live"){if(i.outcome==="finish"){s.stop(),s.play("gate",8);return}if(i.outcome==="timeout"){s.stop();return}s.drive(i.v,c.slide&&!c.recover),i.recoveries>o.recoveries?s.play("recovery"):i.next>o.next&&s.play("gate",i.next)}},setEnabled(o){s.setEnabled(o)},stop(){s.stop()},dispose(){n||(n=!0,s.dispose())}}}const ct="arcade:drift:v1:";function be(e){const t={ticks:e.ticks,splits:e.splits.slice(),poses:e.poses.map(s=>[s[0],s[1],s[2]])};for(const s of t.poses)Object.freeze(s);return Object.freeze(t.splits),Object.freeze(t.poses),Object.freeze(t)}function ut(){const e=new Map;function t(s,n=null){const o=ct+s;let i=e.get(s),c;try{const u=window.localStorage,y=Re(u.getItem(o));y&&(!i||y.ticks<=i.record.ticks)&&(i={record:be(y),sessionOnly:!1},e.set(s,i)),c=u}catch{}if(n&&(!i||n.ticks<i.record.ticks)&&(i={record:be(n),sessionOnly:!0},e.set(s,i),c))try{c.setItem(o,JSON.stringify(i.record)),i.sessionOnly=!1}catch{}return{best:i?.record??null,sessionOnly:i?.sessionOnly??!1}}return{read:s=>t(s),save:t}}const bt={id:"drift",title:"Dusk Drift",tags:["racing","canvas"],blurb:"I slide through eight gates on the salt flats and chase my best ghost.",params:{course:{type:"select",label:"Course",options:["wide","needle"],default:"wide"},ghost:{type:"boolean",label:"Ghost",default:!0},sound:{type:"boolean",label:"Sound",default:!1}}},te=90,me=1e3,ft=100,dt=7200,ht=60;function pt(e){const t=e??{};return{course:t.course==="needle"?"needle":"wide",ghost:!!(t.ghost??!0),sound:!!t.sound}}function yt(){try{return typeof window.matchMedia=="function"&&window.matchMedia("(prefers-reduced-motion: reduce)").matches===!0}catch{return!1}}function mt({container:e,params:t,element:s}){const n=pt(t),o=ut(),i=et(e),c=at(s,n),u=s.contains(i.root)?s:i.root,y=lt(i.root,Y,u);let f="idle",b=!1,P=!1,A="idle",T=0,O=!1,N=!1,v=Q(),D=null,k=!1,r=[],a=[],p=te,E=0,_=0,z=null,H=null;function l(M,x){s.dispatchEvent(new CustomEvent(M,{detail:x,bubbles:!0,composed:!0}))}function S(){return b||P}function m(){return!S()&&(f==="countdown"||f==="running")}function w(){return S()&&(f==="countdown"||f==="running")?"paused":f}function C(M){return O||M!==T}function R(){const M=w();M!==A&&(A=M,l("game-state",{state:M}))}function I(){if(O||H!==null||!m())return;const M=T,x=requestAnimationFrame(B=>{H===x&&!C(M)&&W(B)});H=x}function h(){H!==null&&(cancelAnimationFrame(H),H=null)}function g(){if(O)return;S()&&(f==="countdown"||f==="running")&&(h(),c.stop(),y.clear(),_=0,z=null);const M=T;R(),!C(M)&&(d(),I())}function d(){O||i.render({phase:w(),run:v,best:f==="idle"?null:D,sessionOnly:k,params:{course:n.course,ghost:n.ghost,sound:n.sound},reducedMotion:yt(),wake:a,countdown:E})}function L(){if(O||f!=="idle"&&f!=="results")return;u.focus({preventScroll:!0}),T+=1,N=!1,f="countdown",v=Q(),r=[ie(v)],a=[],p=te,E=0,_=0,z=null;const M=o.read(n.course);D=M.best,k=M.sessionOnly,y.clear(),g()}function j(){O||(T+=1,P=!1,N=!1,f="idle",v=Q(),r=[],a=[],p=te,E=0,_=0,z=null,h(),c.stop(),y.clear(),g())}function K(){if(N)return;N=!0;const M=T;v.outcome==="finish"&&o.save(n.course,{ticks:v.ticks,splits:v.splits,poses:r});const x=o.read(n.course);D=x.best,k=x.sessionOnly,f="results",u.contains(document.activeElement)&&u.focus({preventScroll:!0}),!C(M)&&(R(),!C(M)&&l("game-result",{name:"drift",mode:n.course,stats:{time:v.outcome==="finish"?F(v.ticks):"DNF",medal:v.outcome==="finish"?ne(v.ticks,n.course):null,recoveries:v.recoveries},best:D===null?null:F(D.ticks)}))}function W(M){if(H=null,O)return;const x=T;for(z===null&&(z=M),_+=Math.min(Math.max(M-z,0),ft)*ht,z=M;_>=me&&m();){if(_-=me,f==="countdown"){if(p-=1,E+=1,p===0&&(f="running",R(),C(x)))return;continue}const B=y.sample(),G=v;if(v=Ee(v,B,Z[n.course]),v.outcome==="live"&&v.ticks>=dt&&(v={...v,outcome:"timeout"}),r.push(ie(v)),a.length===90&&a.shift(),a.push([v.x,v.y]),c.tick(G,v,B),v.outcome!=="live"){K();break}}C(x)||(d(),I())}function Y(M){O||(M==="start"?L():M==="restart"?j():M==="pause"&&(f==="countdown"||f==="running")&&(P=!P,g()))}return d(),{resize(M,x){i.resize(M,x)},pause(){b=!0,g()},resume(){b=!1,g()},restart:j,setParams(M){if(O)return;const x=M??{},B=x.course!==void 0&&x.course!==n.course;if(x.course!==void 0&&(n.course=x.course==="needle"?"needle":"wide"),x.ghost!==void 0&&(n.ghost=!!x.ghost),x.sound!==void 0&&(n.sound=!!x.sound),c.setEnabled(n.sound),B){j();const G=o.read(n.course);D=G.best,k=G.sessionOnly;return}d()},dispose(){O||(T+=1,O=!0,h(),y.dispose(),c.dispose(),i.dispose())}}}export{mt as create,bt as meta};
