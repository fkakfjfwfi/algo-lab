(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))o(s);new MutationObserver(s=>{for(const i of s)if(i.type==="childList")for(const l of i.addedNodes)l.tagName==="LINK"&&l.rel==="modulepreload"&&o(l)}).observe(document,{childList:!0,subtree:!0});function n(s){const i={};return s.integrity&&(i.integrity=s.integrity),s.referrerPolicy&&(i.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?i.credentials="include":s.crossOrigin==="anonymous"?i.credentials="omit":i.credentials="same-origin",i}function o(s){if(s.ep)return;s.ep=!0;const i=n(s);fetch(s.href,i)}})();let ye=[],Oe=null;function Je(t){ye=t}function Ze(t){const e=(t||"").replace(/^#/,"")||"/",[n,o]=e.split("?"),s=n.startsWith("/")?n:`/${n}`,i=new URLSearchParams(o||""),l=s.split("/").filter(Boolean);return{path:s,segments:l,query:i}}function et(t){const{path:e,segments:n,query:o}=Ze(t);for(const s of ye){const i=s.path.split("/").filter(Boolean);if(i.length!==n.length)continue;const l={};let d=!0;for(let a=0;a<i.length;a+=1)if(i[a].startsWith(":")){const p=n[a];try{l[i[a].slice(1)]=decodeURIComponent(p)}catch{l[i[a].slice(1)]=p}}else if(i[a]!==n[a]){d=!1;break}if(d)return{route:s,params:l,path:e,query:o}}return{route:ye.find(s=>s.path==="*")||null,params:{},path:e,query:o}}function Se(){const t=et(window.location.hash);t.route&&t.route.title&&(document.title=`${t.route.title} · 算法实验室`),Oe&&Oe(t)}function tt(t){Oe=t,window.addEventListener("hashchange",Se),Se()}const T={sun:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>',moon:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>',play:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>',pause:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M6 5h4v14H6zM14 5h4v14h-4z"/></svg>',prev:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M6 5h2v14H6zM19 5v14l-9-7z"/></svg>',next:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M16 5h2v14h-2zM5 5v14l9-7z"/></svg>',reset:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M3 12a9 9 0 1 0 3-6.7"/><path d="M3 4v5h5"/></svg>',flame:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M12 2s5 5.5 5 9a5 5 0 0 1-10 0c0-1.5.8-3 1.5-4C9.5 9 12 7 12 2z"/></svg>',arrow:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',copy:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V5a2 2 0 0 1 2-2h10"/></svg>',check:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>',book:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M4 19.5V5a2 2 0 0 1 2-2h9l5 5v11.5a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z"/><path d="M14 3v6h6"/></svg>',target:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4"/></svg>'};function _(t){return String(t).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function ze(t,e={},n=[]){const o=document.createElement(t);return Object.entries(e).forEach(([s,i])=>{s==="class"?o.className=i:s==="html"?o.innerHTML=i:s.startsWith("on")&&typeof i=="function"?o.addEventListener(s.slice(2).toLowerCase(),i):i!=null&&i!==!1&&o.setAttribute(s,i)}),(Array.isArray(n)?n:[n]).forEach(s=>{s&&o.appendChild(typeof s=="string"?document.createTextNode(s):s)}),o}function te(t,e="ok"){let n=document.getElementById("toast-box");n||(n=ze("div",{id:"toast-box"}),n.style.cssText="position:fixed;left:50%;bottom:28px;transform:translateX(-50%);z-index:200;display:flex;flex-direction:column;gap:8px;align-items:center;pointer-events:none",document.body.appendChild(n));const o=ze("div",{html:_(t)});o.style.cssText=`padding:10px 18px;border-radius:12px;font-size:13px;font-weight:600;backdrop-filter:blur(12px);box-shadow:0 12px 30px -12px rgba(0,0,0,.6);border:1px solid ${e==="bad"?"var(--rose)":"var(--line-strong)"};background:var(--panel-solid);color:${e==="bad"?"var(--rose)":"var(--text)"};transition:opacity .3s,transform .3s`,n.appendChild(o),setTimeout(()=>{o.style.opacity="0",o.style.transform="translateY(6px)",setTimeout(()=>o.remove(),320)},1900)}function Ne(t,e=92,n=8){const o=(e-n)/2,s=2*Math.PI*o,i=s*(1-Math.max(0,Math.min(1,t/100)));return`<svg width="${e}" height="${e}" viewBox="0 0 ${e} ${e}" style="transform:rotate(-90deg)">
    <circle cx="${e/2}" cy="${e/2}" r="${o}" fill="none" stroke="var(--line)" stroke-width="${n}"/>
    <circle cx="${e/2}" cy="${e/2}" r="${o}" fill="none" stroke="url(#ring-grad)" stroke-width="${n}"
      stroke-linecap="round" stroke-dasharray="${s}" stroke-dashoffset="${i}"
      style="transition:stroke-dashoffset .8s cubic-bezier(.22,.61,.36,1)"/>
    <defs><linearGradient id="ring-grad" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="var(--cyan)"/><stop offset="100%" stop-color="var(--violet)"/>
    </linearGradient></defs>
  </svg>`}const De="algolab.state.v1",qe=1440*60*1e3,Ve=()=>({version:1,settings:{theme:"dark",route:"sde",speed:1},chapters:{},wrong:[],days:[],xp:0});let U=null;function nt(t){try{const e=JSON.parse(t);return!e||typeof e!="object"?null:e}catch{return null}}function D(){if(U)return U;const t=Ve();let e=null;try{e=localStorage.getItem(De)}catch{e=null}const n=e?nt(e):null;return n?U={...t,...n,settings:{...t.settings,...n.settings||{}},chapters:n.chapters&&typeof n.chapters=="object"?n.chapters:{},wrong:Array.isArray(n.wrong)?n.wrong:[],days:Array.isArray(n.days)?n.days:[]}:U=t,U}function P(){if(U)try{localStorage.setItem(De,JSON.stringify(U))}catch{}}function se(){return D()}function ot(t){const e=D();e.settings.theme=t==="light"?"light":"dark",P()}function st(t){const e=D();e.settings.route=t==="exam"?"exam":"sde",P()}function it(t){const e=D();e.settings.speed=Number(t)||1,P()}function fe(t=new Date){const e=t.getFullYear(),n=String(t.getMonth()+1).padStart(2,"0"),o=String(t.getDate()).padStart(2,"0");return`${e}-${n}-${o}`}function rt(){const t=D(),e=fe();return t.days.includes(e)||(t.days.push(e),t.days=t.days.slice(-400),P()),be()}function be(){const t=D();if(!t.days.length)return 0;const e=new Set(t.days);let n=0;const o=new Date;if(!e.has(fe(o))&&(o.setTime(o.getTime()-qe),!e.has(fe(o))))return 0;for(;e.has(fe(o));)n+=1,o.setTime(o.getTime()-qe);return n}function ee(t){const e=D();return e.chapters[t]||(e.chapters[t]={visitedAt:null,answers:{},done:!1,lastAt:null}),e.chapters[t]}function lt(t){D();const e=ee(t);return e.visitedAt||(e.visitedAt=Date.now()),e.lastAt=Date.now(),P(),e}function at(t,e=!0){const n=ee(t);return n.done=e,P(),n}function dt(t){const e=ee(t);return e.answers={},e.done=!1,P(),e}function ct(t,e,n,o,s){const i=D(),l=ee(t),d=l.answers[o],a=s===n.answer;l.answers[o]={chosen:s,correct:a},l.lastAt=Date.now();const p=`${t}:${o}`;if(a){const r=i.wrong.find(c=>c.id===p);r&&(r.resolved=!0)}else{const r=i.wrong.find(m=>m.id===p),c={id:p,chapterId:t,chapterTitle:e,qi:o,stem:n.q,chosenText:n.options[s],answerText:n.options[n.answer],explain:n.explain,at:Date.now(),resolved:!1};r?Object.assign(r,c,{attempts:(r.attempts||1)+1}):i.wrong.unshift({...c,attempts:1}),i.wrong=i.wrong.slice(0,200)}return P(),{correct:a,already:!!d}}function $e(t){const e=ee(t),n=Object.values(e.answers||{}),o=n.length,s=n.filter(i=>i.correct).length;return{answered:o,right:s,wrong:o-s}}function me(t,e){const n=ee(t.id),o=Object.keys(n.answers||{}).length,s=e?Math.min(1,o/e):0;return n.done?1:Math.round(s*100)/100}function Ie(t){const e=D();let n=0,o=0,s=0,i=0;t.forEach(a=>{const p=e.chapters[a.id]||{answers:{},done:!1},r=Object.values(p.answers||{});n+=r.length,o+=r.filter(c=>c.correct).length,p.done&&(s+=1),i+=(a.quiz||[]).length});const l=t.length||1;return{progress:Math.round(t.reduce((a,p)=>a+me(p,(p.quiz||[]).length),0)/l*100),done:s,total:l,answered:n,right:o,accuracy:n?Math.round(o/n*100):0,quizTotal:i,streak:be(),wrongOpen:e.wrong.filter(a=>!a.resolved).length,xp:e.xp||0}}function pe({includeResolved:t=!1}={}){return D().wrong.filter(n=>t||!n.resolved)}function pt(t){const n=D().wrong.find(o=>o.id===t);n&&(n.resolved=!0),P()}function ut(t){const e=D();e.wrong=e.wrong.filter(n=>n.id!==t),P()}function ht(){const t=D();t.wrong=t.wrong.filter(e=>!e.resolved),P()}function ft(){const e=D().settings.theme;U=Ve(),U.settings.theme=e,P()}const B=1e3,le=520,mt="-apple-system, BlinkMacSystemFont, 'Segoe UI', 'PingFang SC', 'Microsoft YaHei', sans-serif",gt="ui-monospace, SFMono-Regular, 'JetBrains Mono', Consolas, monospace",je={dark:{bg:"#0a1220",dot:"rgba(148,163,184,0.10)",text:"#e7eefb",muted:"#71819a",line:"rgba(148,163,184,0.26)",panel:"rgba(30,41,59,0.6)",cyan:"#22d3ee",violet:"#a78bfa",green:"#34d399",amber:"#fbbf24",rose:"#fb7185",blue:"#60a5fa"},light:{bg:"#ffffff",dot:"rgba(15,23,42,0.07)",text:"#0e1729",muted:"#64748b",line:"rgba(15,23,42,0.18)",panel:"rgba(241,245,253,0.95)",cyan:"#0891b2",violet:"#7c3aed",green:"#059669",amber:"#b45309",rose:"#e11d48",blue:"#2563eb"}},ae=new Set;let we="dark";function bt(t){we=t==="light"?"light":"dark",ae.forEach(e=>e.draw())}function vt(t){const e=t.replace("#",""),n=e.length===3?e.split("").map(o=>o+o).join(""):e;return[parseInt(n.slice(0,2),16),parseInt(n.slice(2,4),16),parseInt(n.slice(4,6),16)]}function X(t,e){const[n,o,s]=vt(t);return`rgba(${n},${o},${s},${e})`}function A(t,e){return t?t==="transparent"||t==="none"||t.startsWith("#")||t.startsWith("rgb")?t:e[t]||e.text:e.text}function He(t,e){switch(t){case"active":return{fill:X(e.cyan,.16),stroke:e.cyan,text:e.text,glow:e.cyan};case"compare":return{fill:X(e.amber,.18),stroke:e.amber,text:e.text,glow:null};case"done":return{fill:X(e.green,.14),stroke:e.green,text:e.text,glow:null};case"found":return{fill:X(e.green,.34),stroke:e.green,text:e.text,glow:e.green};case"pivot":return{fill:X(e.violet,.2),stroke:e.violet,text:e.text,glow:null};case"new":return{fill:X(e.violet,.28),stroke:e.violet,text:e.text,glow:e.violet};case"range":return{fill:X(e.blue,.12),stroke:e.blue,text:e.text,glow:null};case"ghost":return{fill:"transparent",stroke:e.line,text:e.muted,glow:null,dashed:!0,alpha:.55};default:return{fill:e.panel,stroke:e.line,text:e.text,glow:null}}}function Z(t,e,n,o,s,i){const l=Math.min(i,o/2,s/2);t.beginPath(),t.moveTo(e+l,n),t.lineTo(e+o-l,n),t.quadraticCurveTo(e+o,n,e+o,n+l),t.lineTo(e+o,n+s-l),t.quadraticCurveTo(e+o,n+s,e+o-l,n+s),t.lineTo(e+l,n+s),t.quadraticCurveTo(e,n+s,e,n+s-l),t.lineTo(e,n+l),t.quadraticCurveTo(e,n,e+l,n),t.closePath()}function R(t,{size:e=14,bold:n=!1,mono:o=!1}={}){t.font=`${n?700:500} ${e}px ${o?gt:mt}`}function yt(t,e,n){const o=e.size||14;R(t,{size:o,bold:e.bold,mono:e.mono}),t.fillStyle=A(e.color,n),t.textAlign=e.align||"left",t.textBaseline=e.baseline||"middle",t.globalAlpha=e.alpha??1,t.fillText(e.text,e.x,e.y),t.globalAlpha=1}function Ot(t,e,n){const o=e.w||54,s=e.h||54,i=He(e.state,n),l=e.alpha??1;if(t.globalAlpha=l,i.glow&&(t.save(),t.shadowColor=X(i.glow,.65),t.shadowBlur=16,Z(t,e.x,e.y,o,s,e.radius??9),t.fillStyle=i.fill,t.fill(),t.restore()),Z(t,e.x,e.y,o,s,e.radius??9),t.fillStyle=e.fill?A(e.fill,n):i.fill,t.fill(),e.stroke!==!1&&(t.setLineDash(i.dashed?[5,4]:[]),t.strokeStyle=e.stroke?A(e.stroke,n):i.stroke,t.lineWidth=e.lineWidth||1.4,t.stroke(),t.setLineDash([])),e.label!==void 0){const d=e.sub!==void 0,a=e.y+s/2+(d?-7:0);R(t,{size:e.size||17,bold:!0,mono:!0}),t.fillStyle=A(e.textColor,n)||i.text,t.textAlign="center",t.textBaseline="middle",t.fillStyle=e.textColor?A(e.textColor,n):i.text,t.fillText(String(e.label),e.x+o/2,a),d&&(R(t,{size:9.5,bold:!1,mono:!0}),t.fillStyle=n.muted,t.fillText(String(e.sub),e.x+o/2,e.y+s/2+12))}e.note&&(R(t,{size:10.5,bold:!1,mono:!0}),t.fillStyle=e.noteColor?A(e.noteColor,n):n.muted,t.textAlign="center",t.fillText(e.note,e.x+o/2,e.y+s+13)),t.globalAlpha=1}function wt(t,e,n){const o=He(e.state,n),s=e.r||22;t.globalAlpha=e.alpha??1,o.glow&&(t.save(),t.shadowColor=X(o.glow,.6),t.shadowBlur=14,t.beginPath(),t.arc(e.cx,e.cy,s,0,Math.PI*2),t.fillStyle=o.fill,t.fill(),t.restore()),t.beginPath(),t.arc(e.cx,e.cy,s,0,Math.PI*2),t.fillStyle=e.fill?A(e.fill,n):o.fill,t.fill(),e.stroke!==!1&&(t.setLineDash(o.dashed?[4,3]:[]),t.strokeStyle=e.stroke?A(e.stroke,n):o.stroke,t.lineWidth=e.lineWidth||1.5,t.stroke(),t.setLineDash([])),R(t,{size:e.size||13,bold:!0,mono:!0}),t.fillStyle=e.textColor?A(e.textColor,n):o.text,t.textAlign="center",t.textBaseline="middle",t.fillText(String(e.label??""),e.cx,e.cy),t.globalAlpha=1}function xt(t,e,n){const o=A(e.color||"muted",n);if(t.strokeStyle=o,t.fillStyle=o,t.lineWidth=e.width||1.6,t.globalAlpha=e.alpha??1,e.dashed&&t.setLineDash([5,4]),t.beginPath(),t.moveTo(e.x1,e.y1),e.curve){const s=(e.x1+e.x2)/2,i=(e.y1+e.y2)/2+e.curve;t.quadraticCurveTo(s,i,e.x2,e.y2)}else t.lineTo(e.x2,e.y2);if(t.stroke(),t.setLineDash([]),e.head!==!1){const s=e.curve?Math.atan2(e.y2-((e.y1+e.y2)/2+e.curve),e.x2-(e.x1+e.x2)/2):Math.atan2(e.y2-e.y1,e.x2-e.x1),i=e.headSize||8;t.beginPath(),t.moveTo(e.x2,e.y2),t.lineTo(e.x2-i*Math.cos(s-.42),e.y2-i*Math.sin(s-.42)),t.lineTo(e.x2-i*Math.cos(s+.42),e.y2-i*Math.sin(s+.42)),t.closePath(),t.fill()}if(e.label){const s=(e.x1+e.x2)/2,i=(e.y1+e.y2)/2+(e.curve||0)*.5-9;R(t,{size:10.5,bold:!0,mono:!0});const l=t.measureText(e.label).width;Z(t,s-l/2-5,i-9,l+10,18,5),t.fillStyle=n.bg,t.fill(),t.fillStyle=A(e.labelColor||e.color||"muted",n),t.textAlign="center",t.textBaseline="middle",t.fillText(e.label,s,i)}t.globalAlpha=1}function $t(t,e,n){t.globalAlpha=e.alpha??1,Z(t,e.x,e.y,e.w,e.h,e.radius??10),e.fill&&(t.fillStyle=A(e.fill,n),t.fill()),e.color!=="none"&&(t.strokeStyle=A(e.color||"line",n),t.lineWidth=e.width||1.2,e.dashed&&t.setLineDash([5,4]),t.stroke(),t.setLineDash([])),t.globalAlpha=1}function kt(t,e,n){t.globalAlpha=e.alpha??1,t.strokeStyle=A(e.color||"line",n),t.lineWidth=e.width||1.2,e.dashed&&t.setLineDash([5,4]),t.beginPath(),t.moveTo(e.x1,e.y1),t.lineTo(e.x2,e.y2),t.stroke(),t.setLineDash([]),t.globalAlpha=1}function Lt(t,e,n){if(!e.d)return;t.globalAlpha=e.alpha??1;const o=new Path2D(e.d);e.fill&&(t.fillStyle=A(e.fill,n),t.fill(o)),t.strokeStyle=A(e.color||"cyan",n),t.lineWidth=e.width||2,e.dashed&&t.setLineDash([6,5]),t.stroke(o),t.setLineDash([]),t.globalAlpha=1}function St(t,e,n){t.globalAlpha=e.alpha??1,Z(t,e.x,e.y,e.w,e.h,e.radius??4),t.fillStyle=A(e.color||"cyan",n),t.fill(),e.label&&(R(t,{size:10.5,bold:!0,mono:!0}),t.fillStyle=e.labelColor?A(e.labelColor,n):n.text,t.textAlign="center",t.textBaseline="bottom",t.fillText(e.label,e.x+e.w/2,e.y+e.h-4)),t.globalAlpha=1}function zt(t,e,n){const o=e.size||11;R(t,{size:o,bold:!0,mono:!0});const s=String(e.text),i=t.measureText(s).width,l=7,d=e.h||19;let a=e.x;e.align==="center"&&(a-=i/2+l),e.align==="right"&&(a-=i+l*2);const p=A(e.color||"cyan",n);Z(t,a,e.y-d/2,i+l*2,d,5),t.fillStyle=X(n.bg==="#ffffff"?"#ffffff":n.bg,.92),t.fill(),t.strokeStyle=p,t.lineWidth=1,t.stroke(),t.fillStyle=p,t.textAlign="left",t.textBaseline="middle",t.fillText(s,a+l,e.y+.5)}function qt(t,e,n){const o=A(e.color||"cyan",n);t.globalAlpha=e.alpha??1,t.fillStyle=o,t.beginPath(),t.moveTo(e.x,e.y+5),t.lineTo(e.x-6,e.y-4),t.lineTo(e.x+6,e.y-4),t.closePath(),t.fill(),R(t,{size:10.5,bold:!0,mono:!0});const s=t.measureText(e.label).width;Z(t,e.x-s/2-5,e.y-22,s+10,16,5),t.fillStyle=X(n.bg==="#ffffff"?"#ffffff":n.bg,.94),t.fill(),t.strokeStyle=o,t.stroke(),t.fillStyle=o,t.textAlign="center",t.textBaseline="middle",t.fillText(e.label,e.x,e.y-13.5),t.globalAlpha=1}function jt(t,e,n){switch(e.t){case"text":yt(t,e,n);break;case"cell":Ot(t,e,n);break;case"circle":wt(t,e,n);break;case"arrow":xt(t,e,n);break;case"rect":$t(t,e,n);break;case"line":kt(t,e,n);break;case"path":Lt(t,e,n);break;case"bar":St(t,e,n);break;case"tag":zt(t,e,n);break;case"pointer":qt(t,e,n);break}}function Me(t,e,n,o=1){t.clearRect(0,0,B,le),t.fillStyle=n.bg,t.fillRect(0,0,B,le),t.fillStyle=n.dot;for(let s=24;s<B;s+=40)for(let i=24;i<le;i+=40)t.fillRect(s,i,1.6,1.6);!e||!Array.isArray(e.els)||(t.globalAlpha=o,e.els.forEach(s=>{s.alpha!==0&&jt(t,s,n)}),t.globalAlpha=1)}class Mt{constructor({canvas:e,frames:n=[],interval:o=1150,onUpdate:s=null}){this.canvas=e,this.ctx=e.getContext("2d"),this.frames=n,this.interval=o,this.speed=1,this.index=0,this.playing=!1,this.timer=null,this.onUpdate=s,this.prevFrame=null,this.prevStart=0,this.rafId=null,this.resize(),ae.add(this),this.draw(),this.emit()}resize(){const e=Math.min(2,window.devicePixelRatio||1);this.canvas.width=B*e,this.canvas.height=le*e,this.ctx.setTransform(e,0,0,e,0,0),this.dpr=e}get total(){return this.frames.length}get current(){return this.frames[this.index]}setFrames(e,{keepIndex:n=!1}={}){this.pause(),this.frames=Array.isArray(e)?e:[],n||(this.index=0),this.index>this.frames.length-1&&(this.index=Math.max(0,this.frames.length-1)),this.prevFrame=null,this.draw(),this.emit()}setSpeed(e){this.speed=e,this.playing&&(this.pause(),this.play())}play(){if(this.playing||this.frames.length<2)return;this.index>=this.frames.length-1&&(this.index=0,this.prevFrame=null,this.draw()),this.playing=!0,this.emit();const e=()=>{if(this.playing){if(this.index>=this.frames.length-1){this.pause();return}this.step(1),this.timer=setTimeout(e,this.interval/this.speed)}};this.timer=setTimeout(e,this.interval/this.speed)}pause(){this.playing=!1,this.timer&&clearTimeout(this.timer),this.timer=null,this.emit()}toggle(){this.playing?this.pause():this.play()}step(e){const n=Math.max(0,Math.min(this.frames.length-1,this.index+e));n!==this.index&&(this.prevFrame=this.current,this.prevStart=performance.now(),this.index=n,this.animate(),this.emit())}next(){this.pause(),this.step(1)}prev(){this.pause(),this.step(-1)}seek(e){const n=Math.max(0,Math.min(this.frames.length-1,e));n!==this.index&&(this.prevFrame=this.current,this.prevStart=performance.now(),this.index=n,this.animate(),this.emit())}reset(){this.pause(),this.index=0,this.prevFrame=null,this.draw(),this.emit()}animate(){this.rafId&&cancelAnimationFrame(this.rafId);const e=this.prevStart,n=this.prevFrame,o=150,s=i=>{const l=Math.min(1,(i-e)/o);this.draw(n?{from:n,alpha:1-l}:null),l<1?this.rafId=requestAnimationFrame(s):(this.rafId=null,this.prevFrame=null,this.draw())};this.rafId=requestAnimationFrame(s)}draw(e=null){const n=je[we];if(!this.ctx)return;const o=this.current;if(Me(this.ctx,o,n),e&&e.from&&Me(this.ctx,e.from,n,e.alpha),!o){const s=je[we];R(this.ctx,{size:14}),this.ctx.fillStyle=s.muted,this.ctx.textAlign="center",this.ctx.fillText("调整参数后生成动画帧",B/2,le/2)}}emit(){this.onUpdate&&this.onUpdate({index:this.index,total:this.frames.length,frame:this.current,playing:this.playing})}destroy(){this.pause(),this.rafId&&cancelAnimationFrame(this.rafId),ae.delete(this)}}function _t(t){return new Mt(t)}function Et(){[...ae].forEach(t=>t.destroy()),ae.clear()}function Pe(t){const e=t==="light"?"light":"dark";document.documentElement.dataset.theme=e;const n=document.querySelector('meta[name="theme-color"]');n&&n.setAttribute("content",e==="dark"?"#070b14":"#f5f7fb"),bt(e);const o=document.querySelector("[data-theme-toggle]");o&&(o.innerHTML=e==="dark"?T.sun:T.moon,o.setAttribute("aria-label",e==="dark"?"切换到浅色主题":"切换到深色主题"))}function At(){const e=se().settings.theme==="dark"?"light":"dark";ot(e),Pe(e)}function Tt(){const t=document.createElement("header");t.className="topbar",rt(),t.innerHTML=`
    <div class="container topbar-inner">
      <a class="logo" href="#/">
        <span class="logo-mark">
          <svg viewBox="0 0 24 24" fill="none" stroke="var(--cyan)" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M4 18 L9 6 L13 14 L20 4"/>
            <circle cx="20" cy="4" r="2" fill="var(--violet)" stroke="none"/>
          </svg>
        </span>
        <span class="logo-text">算法实验室<small>ALGO LAB</small></span>
      </a>
      <nav class="nav">
        <a href="#/" data-nav="home">学习路线</a>
        <a href="#/notebook" data-nav="notebook">错题本</a>
        <a href="#/about" data-nav="about">关于与资料</a>
      </nav>
      <div class="topbar-right">
        <span class="streak-chip" title="连续学习天数">${T.flame}<b>${be()}</b> 天</span>
        <button class="icon-btn" data-theme-toggle aria-label="切换主题"></button>
      </div>
    </div>
  `;const e=se();return Pe(e.settings.theme),t.querySelector("[data-theme-toggle]").addEventListener("click",At),t}function Ct(){const t=document.createElement("footer");return t.className="footer",t.innerHTML=`
    <div class="container footer-inner">
      <span>算法实验室 · 零基础 → 408 / 面试 · 所有进度保存在你的浏览器本地</span>
      <span>
        <a href="#/about">资料来源</a> ·
        <a href="https://github.com" target="_blank" rel="noopener noreferrer">GitHub</a>
      </span>
    </div>
  `,t}function Ft(t){document.querySelectorAll("[data-nav]").forEach(e=>{e.classList.toggle("active",e.dataset.nav===t)})}function Bt(){const t=document.querySelector(".streak-chip b");t&&(t.textContent=String(be()))}const S=(t,e,n={})=>({caption:t,els:e,...n}),y=(t,e,n,o={})=>({t:"text",x:t,y:e,text:String(n),size:o.size||14,color:o.color||"text",align:o.align||"left",bold:o.bold||!1,mono:o.mono||!1,baseline:o.baseline||"middle",alpha:o.alpha??1}),ne=(t,e,n,o={})=>({t:"cell",x:t,y:e,label:n,w:o.w||52,h:o.h||52,state:o.state||"idle",sub:o.sub,note:o.note,noteColor:o.noteColor,radius:o.radius,alpha:o.alpha??1,size:o.size}),de=(t,e,n,o={})=>({t:"circle",cx:t,cy:e,r:o.r||21,label:n,state:o.state||"idle",size:o.size||13,alpha:o.alpha??1,stroke:o.stroke}),ge=(t,e,n,o,s={})=>({t:"arrow",x1:t,y1:e,x2:n,y2:o,label:s.label,color:s.color||"muted",dashed:s.dashed||!1,curve:s.curve||0,width:s.width||1.6,head:s.head!==!1,alpha:s.alpha??1,headSize:s.headSize}),C=(t,e,n,o,s={})=>({t:"line",x1:t,y1:e,x2:n,y2:o,color:s.color||"line",width:s.width||1.2,dashed:s.dashed||!1,alpha:s.alpha??1}),Y=(t,e,n,o,s={})=>({t:"rect",x:t,y:e,w:n,h:o,color:s.color||"line",fill:s.fill,radius:s.radius??10,dashed:s.dashed||!1,width:s.width||1.2,alpha:s.alpha??1}),z=(t,e,n,o={})=>({t:"tag",x:t,y:e,text:n,color:o.color||"cyan",align:o.align||"left",size:o.size||10.5}),E=(t,e,n,o={})=>({t:"pointer",x:t,y:e,label:n,color:o.color||"cyan",alpha:o.alpha??1});function q(t,e){const n=[y(36,34,t,{size:16,bold:!0})];return e&&n.push(y(36,56,e,{size:11.5,color:"muted",mono:!0})),n}function H(t,e={}){const n=e.w||52,o=e.h||52,s=e.gap??10,i=t.length,l=i*n+(i-1)*s,d=e.x??(B-l)/2,a=e.y??200,p=[],r=typeof e.state=="function"?e.state:g=>e.states?.[g]||"idle",c=typeof e.sub=="function"?e.sub:g=>e.subs?.[g],m=typeof e.note=="function"?e.note:g=>e.notes?.[g],u=typeof e.label=="function"?e.label:g=>t[g];return t.forEach((g,v)=>{p.push(ne(d+v*(n+s),a,u(v),{w:n,h:o,state:r(v),sub:c(v),note:m(v),noteColor:e.noteColor,size:e.size}))}),e.indexLabels!==!1&&t.forEach((g,v)=>{p.push(y(d+v*(n+s)+n/2,a+o+(e.notes?30:15),v,{size:10,color:"muted",align:"center",mono:!0}))}),{els:p,startX:d,cellX:g=>d+g*(n+s),centerX:g=>d+g*(n+s)+n/2,width:l,w:n,h:o,gap:s,y:a,endX:d+l}}function J(t,e,n,o,s="cyan"){const i=[C(t,n,e,n,{color:s,width:1.6}),C(t,n-6,t,n,{color:s,width:1.6}),C(e,n-6,e,n,{color:s,width:1.6})];return o&&i.push(y((t+e)/2,n-14,o,{size:10.5,color:s,align:"center",mono:!0})),i}function Nt(t,e={}){const n=e.y0??120,o=e.dy??76,s=e.r||21;return t.map((l,d)=>{const a=Math.floor(Math.log2(d+1)),p=2**a-1,r=2**a,c=d-p,m=Math.max(46,300/r),u=B/2+(c-(r-1)/2)*m*1.7;return{v:l,i:d,depth:a,x:u,y:n+a*o,r:s}})}function Dt(t,e={}){const n=e.x0??120,o=e.x1??880,s=e.y0??110,i=e.dy??78,l=e.r||21,d=[],a=(c,m=0)=>{c&&(a(c.left,m+1),d.push({node:c,depth:m}),a(c.right,m+1))};a(t);const p=Math.max(1,d.length),r=new Map;return d.forEach((c,m)=>{const u=n+(m+.5)*(o-n)/p,f=s+c.depth*i;r.set(c.node,{x:u,y:f,depth:c.depth,v:c.node.v,r:l})}),{nodes:[...r.values()],map:r,list:d}}function Vt(t,e={}){const n=e.cw||50,o=e.ch||38,s=e.x??120,i=e.y??120,l=[],d=typeof e.state=="function"?e.state:(p,r)=>e.states?.[p]?.[r]||"idle";t.length,t[0]?.length,e.colHeaders&&e.colHeaders.forEach((p,r)=>{l.push(y(s+r*n+n/2,i-15,p,{size:10.5,color:"muted",align:"center",mono:!0}))}),e.rowHeaders&&e.rowHeaders.forEach((p,r)=>{l.push(y(s-12,i+r*o+o/2,p,{size:10.5,color:"muted",align:"right",mono:!0}))});const a={active:"rgba(34,211,238,0.18)",compare:"rgba(251,191,36,0.18)",done:"rgba(52,211,153,0.16)",pivot:"rgba(167,139,250,0.2)",found:"rgba(52,211,153,0.34)"};return t.forEach((p,r)=>{p.forEach((c,m)=>{const u=d(r,m);u&&u!=="idle"&&l.push(Y(s+m*n+1,i+r*o+1,n-2,o-2,{color:"none",fill:a[u]||"rgba(34,211,238,0.12)",radius:3})),l.push(Y(s+m*n,i+r*o,n,o,{color:"line",radius:3})),l.push(y(s+m*n+n/2,i+r*o+o/2,c??"",{size:e.size||12,color:"text",align:"center",mono:!0}))})}),l}const Xe={hello:{name:"Hello 算法",url:"https://www.hello-algo.com/",note:"开源免费教材，动画图解 + 多语言代码，零基础首选通读材料"},oi:{name:"OI Wiki",url:"https://oi-wiki.org/",note:"算法百科，查冷门算法、复杂度推导与实现细节"},visualgo:{name:"VisuAlgo（中文）",url:"https://visualgo.net/zh",note:"24 个可交互动画模块，排序 / 树 / 图都能亲手操作"},usfca:{name:"USF 数据结构可视化",url:"https://www.cs.usfca.edu/~galles/visualization/Algorithms.html",note:"David Galles 的单步动画集合，BST / AVL / 哈希对照学习"},leetcode150:{name:"LeetCode 面试经典 150",url:"https://leetcode.cn/studyplan/top-interview-150/",note:"面试考点覆盖最全的官方题单，按专题推进"},leetcode75:{name:"LeetCode 75",url:"https://leetcode.cn/studyplan/leetcode-75/",note:"精简版题单，时间紧时先刷这一套"},mit6006:{name:"MIT 6.006 算法导论（OCW）",url:"https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/",note:"英文公开课，视频 + 讲义 + 习题，适合想打严实基础的人"},zju:{name:"浙江大学《数据结构》MOOC",url:"https://www.icourse163.org/course/ZJU-93001",note:"陈越、何钦铭主讲，中文体系最完整的入门课，408 友好"},thu:{name:"清华邓俊辉《数据结构》",url:"https://next.xuetangx.com/course/THU08091000384/4231547",note:"学堂在线，树 / 图 / 复杂度讲解严谨，配套 C++ 教材"},pta:{name:"PTA 拼题 A",url:"https://pintia.cn/",note:"浙大数据结构课程的配套免费题目集，适合课后巩固"},algoPy:{name:"TheAlgorithms / Python",url:"https://github.com/TheAlgorithms/Python",note:"按主题分类的 Python 算法实现合集，查实现写法"},algoViz:{name:"Algorithm Visualizer",url:"https://github.com/algorithm-visualizer/algorithm-visualizer",note:"开源算法可视化平台，可参考它的动画组织方式"}};function Q(...t){return t.map(e=>Xe[e]).filter(Boolean)}const re=t=>t>=1e6?`${(t/1e6).toFixed(1)}M`:t>=1e4?`${Math.round(t/1e3)}k`:t>=1e3?`${(t/1e3).toFixed(1)}k`:String(Math.round(t)),_e=[{label:"O(1)",color:"green",fn:()=>1,caption:"O(1) 常数阶：不管 n 多大，只做固定次数的操作，比如取数组首元素。"},{label:"O(log n)",color:"cyan",fn:t=>Math.log2(t+1),caption:"O(log n) 对数阶：每一步把问题规模减半，n=64 时大约只需 6 次。"},{label:"O(n)",color:"blue",fn:t=>t,caption:"O(n) 线性阶：n 翻倍，操作次数也翻倍，比如遍历一遍数组。"},{label:"O(n log n)",color:"violet",fn:t=>t*Math.log2(t+1),caption:"O(n log n)：排序算法的主战场，比线性略贵，但完全可接受。"},{label:"O(n²)",color:"rose",fn:t=>t*t,caption:"O(n²) 平方阶：两层循环。n=64 已经要 4096 次，前面几条曲线几乎被压成一条直线。"}],Ee=(t,e)=>{const l=[C(130,430,870,430,{color:"line",width:1.5}),C(130,430,130,130,{color:"line",width:1.5}),y(870,454,"输入规模 n",{size:11.5,color:"muted",align:"right",mono:!0}),y(118,124,"操作次数",{size:11.5,color:"muted",mono:!0})];for(let d=0;d<=4;d+=1){const a=130+185*d;l.push(C(a,430,a,434,{color:"line"})),l.push(y(a,446,Math.round(t/4*d),{size:10,color:"muted",align:"center",mono:!0}));const p=430-300/4*d;l.push(C(126,p,130,p,{color:"line"})),l.push(y(120,p,re(e/4*d),{size:10,color:"muted",align:"right",mono:!0}))}return l},It={id:"ch00",slug:"complexity",num:0,title:"复杂度与算法分析",subtitle:"先学会衡量好坏，再开始学算法",level:1,minutes:55,tags:["零基础","408 必考","面试必问"],lead:"同一道题，有人写出跑 0.01 秒的程序，有人写出的版本要跑十分钟。区别不在手速，而在能不能估出「数据变大时，代价会怎么涨」。这一章把大 O、最好/最坏/平均、空间复杂度和刷题时的时间预算一次讲透，后面十章都会反复用到。",goals:["看到一个循环或递归，能直接写出时间复杂度","区分 O、Ω、Θ，理解「忽略常数与低阶项」为什么合理","说清最好、最坏、平均与均摊复杂度的差别","根据数据范围 n 反推题目可接受的复杂度"],blocks:[{type:"section",id:"s1",title:"为什么复杂度比「能跑通」更重要",html:`
<p>先看一个具体场景：在一亿个整数里找一个目标值。</p>
<ul>
  <li><strong>顺序查找</strong>：从头到尾逐个比较，最坏要比较 1 亿次。假设每秒一亿次比较，大约 1 秒。</li>
  <li><strong>哈希表</strong>：先花时间建表，之后平均 1 次比较就能命中，查询几乎瞬间完成。</li>
</ul>
<p>两者的差距不是「写法优雅」造成的，而是<em>操作次数随数据规模增长的方式</em>不同。复杂度分析就是把这个「增长方式」抽出来，用一个与机器无关的记号描述它。</p>
<h3>算法不只是「步骤」，还要满足三件事</h3>
<ul>
  <li><strong>有穷性</strong>：有限步之内结束，不能死循环。</li>
  <li><strong>正确性</strong>：对所有合法输入都给出正确结果，而不只是样例。</li>
  <li><strong>效率</strong>：在正确的前提下，时间与空间消耗可接受。</li>
</ul>
<div class="callout"><b>提示：</b>复杂度分析不关心「你用的是 i7 还是树莓派」。它只回答一个问题——当输入规模 n 翻倍、翻十倍时，工作量会怎么变。</div>
<p>很多人学算法时跳过这一步，直接背代码，结果题目一变就写不出来。真正稳定的能力是：<strong>先估复杂度，再决定用什么结构</strong>。比如看到 n 到 10<sup>5</sup>，就知道 O(n²) 大概率过不了，必须往 O(n log n) 或 O(n) 上想。</p>
`},{type:"lab",id:"growth"},{type:"section",id:"s2",title:"大 O 记号：只关心增长趋势",html:`
<p>大 O 的严格定义是：存在正常数 c 和 n₀，使得当 n &gt; n₀ 时，<code>f(n) ≤ c · g(n)</code>，就记作 <code>f(n) = O(g(n))</code>。翻译成人话：<strong>n 足够大以后，f 的增长不会超过 g 的某个常数倍</strong>。</p>
<p>因此下面这些写法全都成立，但只有最后一个才是我们想要的「最紧的上界」：</p>
<ul>
  <li><code>3n² + 5n + 7 = O(n³)</code> —— 成立，但太松，没有信息量。</li>
  <li><code>3n² + 5n + 7 = O(n²)</code> —— 正确，也是标准答案。</li>
  <li><code>3n² + 5n + 7 = O(n log n)</code> —— 不成立，因为 n² 增长更快。</li>
</ul>
<h3>三条化简规则</h3>
<ul>
  <li><strong>去掉常数系数</strong>：<code>O(3n)</code> 写成 <code>O(n)</code>，常数只影响机器上的快慢，不影响增长趋势。</li>
  <li><strong>只留最高阶</strong>：<code>O(n² + n + 100)</code> 写成 <code>O(n²)</code>，低阶项在大 n 面前可以忽略。</li>
  <li><strong>嵌套相乘、并列相加</strong>：两层嵌套循环是 <code>O(n·m)</code>；两段独立循环取较大者，<code>O(n) + O(n²) = O(n²)</code>。</li>
</ul>
<div class="table-wrap">
  <table>
    <thead><tr><th>复杂度</th><th>n = 10</th><th>n = 1,000</th><th>n = 1,000,000</th><th>典型来源</th></tr></thead>
    <tbody>
      <tr><td><code>O(1)</code></td><td>1</td><td>1</td><td>1</td><td>数组下标访问、哈希查找</td></tr>
      <tr><td><code>O(log n)</code></td><td>≈3</td><td>≈10</td><td>≈20</td><td>二分查找、平衡树高度</td></tr>
      <tr><td><code>O(n)</code></td><td>10</td><td>1,000</td><td>1,000,000</td><td>一次遍历、计数</td></tr>
      <tr><td><code>O(n log n)</code></td><td>≈33</td><td>≈10,000</td><td>≈2×10<sup>7</sup></td><td>归并/快速排序、堆排序</td></tr>
      <tr><td><code>O(n²)</code></td><td>100</td><td>1,000,000</td><td>10<sup>12</sup></td><td>双重循环、冒泡排序</td></tr>
      <tr><td><code>O(2ⁿ)</code></td><td>1,024</td><td>天文数字</td><td>不可计算</td><td>朴素递归求斐波那契、子集枚举</td></tr>
    </tbody>
  </table>
</div>
<div class="callout exam"><b>408 考法：</b>给一段循环或递归代码，问时间复杂度；或反过来，给出复杂度问哪个算法符合。递归式 <code>T(n) = 2T(n/2) + O(n)</code> 是归并排序，解得 <code>O(n log n)</code>，属于高频结论，建议直接记熟。</div>
<p>另外记住两个「方向相反」的符号：<strong>Ω</strong> 是下界（至少这么慢），<strong>Θ</strong> 是紧确界（上下界同阶）。平时说「这个算法是 O(n log n)」，规范写法其实是 Θ(n log n)，只是工程和面试里习惯用 O。</p>
`},{type:"lab",id:"loop"},{type:"section",id:"s3",title:"最好、最坏、平均与均摊",html:`
<p>同一段代码，不同输入的代价可能差很多。以顺序查找为例：</p>
<ul>
  <li><strong>最好情况</strong>：目标就在第一个位置，比较 1 次，<code>O(1)</code>。</li>
  <li><strong>最坏情况</strong>：目标在末尾或不存在，比较 n 次，<code>O(n)</code>。</li>
  <li><strong>平均情况</strong>：假设目标等概率出现在任意位置且一定存在，平均比较 <code>(n+1)/2</code> 次，仍是 <code>O(n)</code>。</li>
</ul>
<p>面试里问「复杂度是多少」，默认回答<strong>最坏情况</strong>，因为它才是性能保证。若答最好情况，等于没说。</p>
<h3>均摊分析：偶尔贵一次，但平摊下来便宜</h3>
<p>Python 的 <code>list.append</code> 看起来偶尔要扩容搬移整个数组，为什么说它是 O(1)？因为扩容按 2 倍增长：n 次 append 总共搬移约 2n 次，平摊到每次操作是常数。这就是<strong>均摊复杂度</strong>，也是动态数组、哈希表扩容、并查集路径压缩的分析方式。</p>
<h3>空间复杂度：别忘了递归栈</h3>
<p>空间复杂度只统计<strong>输入数据之外</strong>额外申请的辅助空间：</p>
<ul>
  <li>原地交换两个变量：<code>O(1)</code>。</li>
  <li>新建一个长度为 n 的数组：<code>O(n)</code>。</li>
  <li>递归深度为 n、每层只存常数个变量：<code>O(n)</code>，因为系统调用栈占空间。</li>
  <li>归并排序需要临时数组：<code>O(n)</code>；快速排序平均递归深度 <code>O(log n)</code>，最坏 <code>O(n)</code>。</li>
</ul>
<div class="callout warn"><b>易错：</b>「原地」不等于 O(1) 空间。快速排序是原地排序（不申请与 n 同阶的数组），但递归栈仍要 <code>O(log n)</code>。408 选择题常在这里挖坑。</div>
`},{type:"section",id:"s4",title:"怎么用复杂度反推解法：刷题时间预算",html:`
<p>竞赛和面试平台通常给 1 秒左右的时限，C++ 每秒大约能跑 10<sup>8</sup> 次简单操作，Python 约 10<sup>7</sup> 次。于是「数据范围」几乎直接告诉你该用什么复杂度的算法：</p>
<div class="table-wrap">
  <table>
    <thead><tr><th>n 的范围</th><th>可接受的复杂度</th><th>通常对应的解法</th></tr></thead>
    <tbody>
      <tr><td>n ≤ 10</td><td><code>O(n!)</code>、<code>O(2ⁿ)</code></td><td>全排列、子集枚举、朴素回溯</td></tr>
      <tr><td>n ≤ 20</td><td><code>O(2ⁿ)</code>、<code>O(n·2ⁿ)</code></td><td>状态压缩 DP</td></tr>
      <tr><td>n ≤ 500</td><td><code>O(n³)</code></td><td>区间 DP、Floyd</td></tr>
      <tr><td>n ≤ 5,000</td><td><code>O(n²)</code></td><td>双重循环、朴素 DP</td></tr>
      <tr><td>n ≤ 10<sup>5</sup> ~ 10<sup>6</sup></td><td><code>O(n log n)</code>、<code>O(n)</code></td><td>排序、二分、双指针、哈希、单调栈</td></tr>
      <tr><td>n ≥ 10<sup>8</sup></td><td><code>O(log n)</code>、<code>O(1)</code></td><td>数学公式、二分答案、矩阵快速幂</td></tr>
    </tbody>
  </table>
</div>
<p>养成一个习惯：读完题先看数据范围，在草稿上写下「目标复杂度」，再去想算法。这比一上来就想「用什么数据结构」高效得多。</p>
<h3>408 与面试的侧重点不同</h3>
<ul>
  <li><strong>408</strong>：偏重手算。给你代码段，数清楚基本语句执行多少次，写出 O 结果；也会考平均移动次数、比较次数这类具体量。</li>
  <li><strong>面试</strong>：偏重权衡。你需要在 O(n²) 的直观解基础上，说清瓶颈在哪、用什么结构降到 O(n log n)，并能分析空间代价。</li>
</ul>
<div class="callout"><b>本章小结：</b>复杂度是一种「预测能力」。你现在能做的最有价值的事，是看到任何一段代码都能在 10 秒内说出它的时间与空间量级。后面的每个数据结构，都会配一张复杂度表，请对照着记。</div>
`}],labs:{growth:{id:"growth",title:"增长曲线实验室",desc:"逐个加入常见复杂度，观察 n 变大时它们的差距是怎么被拉开的。",inputs:[{key:"maxN",label:"最大规模 n",type:"select",value:"64",options:[{value:"32",label:"32"},{value:"64",label:"64"},{value:"100",label:"100"}]}],build:({maxN:t})=>{const e=Number(t)||64,n=e*e,o=[],s=130,i=430,l=740,d=300;return o.push(S("先看坐标系：横轴是输入规模 n，纵轴是操作次数。下面每播放一步，就加入一条复杂度曲线。",[...q("增长曲线 · Growth Curves",`n 从 0 到 ${e}，纵轴上限 ${re(n)}`),...Ee(e,n)])),_e.forEach((a,p)=>{const r=[...q("增长曲线 · Growth Curves",`n 从 0 到 ${e}，纵轴上限 ${re(n)}`),...Ee(e,n)];let c="";const m=90;for(let u=0;u<=m;u+=1){const f=u/m*e,h=Math.min(a.fn(f),n),g=s+f/e*l,v=i-h/n*d;c+=`${u===0?"M":"L"}${g.toFixed(1)},${v.toFixed(1)} `}r.push({t:"path",d:c,color:a.color,width:p===4?3:2.2}),r.push(..._e.slice(0,p+1).map((u,f)=>[C(36+f%3*320,466+Math.floor(f/3)*26,52+f%3*320,466+Math.floor(f/3)*26,{color:u.color,width:u===a?3.4:2}),y(60+f%3*320,466+Math.floor(f/3)*26,`${u.label} ≈ ${re(u.fn(e))} 次`,{size:11,color:u===a?"text":"muted",mono:!0})]).flat()),p===4&&r.push(z(760,152,"n 翻倍 → 操作 ×4",{color:"rose",align:"center",size:11})),o.push(S(a.caption,r,{stats:{曲线:a.label,"n =":e,操作:re(a.fn(e))}}))}),o},code:`# 复杂度不是运行时间，而是操作次数的增长趋势
# 下面五个函数分别对应五条曲线

def constant(n):        # O(1)
    return 1

def logarithmic(n):     # O(log n)
    count = 0
    while n > 1:
        n = n // 2
        count += 1
    return count

def linear(n):          # O(n)
    return n

def linearithmic(n):    # O(n log n)
    count = 0
    for i in range(n):
        j = n
        while j > 1:
            j = j // 2
            count += 1
    return count

def quadratic(n):       # O(n²)
    count = 0
    for i in range(n):
        for j in range(n):
            count += 1
    return count`,note:"注意 O(n log n) 的写法：外层 n 次，内层每次把 j 减半，合起来约 n·log₂n 次。"},loop:{id:"loop",title:"数循环：从代码到复杂度",desc:"把双层循环的每一次执行画成网格，数清楚到底执行了多少次。",inputs:[{key:"n",label:"n",type:"number",value:6,min:3,max:9}],randomize:()=>({n:String(3+Math.floor(Math.random()*7))}),build:({n:t})=>{const e=Math.max(3,Math.min(9,Number(t)||6)),n=46,o=6,s=e*n+(e-1)*o,i=(B-s)/2+20,l=126,d=[];let a=0;const p=(c,m,u)=>{const f=[...q("数循环 · 执行次数网格","for i in range(n): for j in range(i): total += 1"),y(i-18,l-24,"j →",{size:10.5,color:"muted",align:"right",mono:!0}),y(i-18,l+10,"i ↓",{size:10.5,color:"muted",align:"right",mono:!0})];for(let h=0;h<e;h+=1)f.push(y(i+h*(n+o)+n/2,l-24,h,{size:10,color:"muted",align:"center",mono:!0}));for(let h=0;h<e;h+=1){f.push(y(i-40,l+h*(n+o)+23,`i=${h}`,{size:10,color:"muted",mono:!0,align:"right"}));for(let g=0;g<e;g+=1){const v=h<c||h===c&&g<m,w=h===c&&g===m,O=g>=h;f.push({t:"cell",x:i+g*(n+o),y:l+h*(n+o),w:n,h:n,label:O?"×":w?"+":v?"·":"",state:w?"active":O?"ghost":v?"done":"idle",size:15})}}return f.push(z(i+s+40,l+6,`阶段：${u}`,{color:"violet",size:11}),y(i+s+40,l+34,"执行次数",{size:10.5,color:"muted",mono:!0}),y(i+s+40,l+62,`${a}`,{size:26,color:"cyan",mono:!0,bold:!0})),f};d.push(S("网格的每一行代表外层 i 的一次取值。列 j 只有在 j < i 时才会执行，所以对角线及以上永远打 ×。",p(-1,-1,"准备"),{stats:{n:e}}));for(let c=0;c<e;c+=1){for(let m=0;m<c;m+=1)a+=1,d.push(S(`i = ${c}，j = ${m}：满足 j < i，执行 total += 1，累计 ${a} 次。`,p(c,m,`i=${c}, j=${m}`),{stats:{i:c,j:m,累计:a},codeLine:[3,4,5]}));d.push(S(`i = ${c} 这一行结束，内层共执行了 ${c} 次。换下一行。`,p(c,c,"换行"),{stats:{i:c,本行:c,累计:a},codeLine:[3]}))}const r=e*(e-1)/2;return d.push(S(`全部结束：1 + 2 + … + (n−1) = n(n−1)/2 = ${r} 次。去掉常系数 1/2 与低阶项，时间复杂度 O(n²)。`,[...p(e-1,e-1,"完成"),y(i,l+s+52,`1 + 2 + … + (${e}−1) = ${r} ≈ n²/2  →  O(n²)`,{size:15,color:"green",mono:!0,bold:!0})],{stats:{总次数:r,复杂度:"O(n²)"},codeLine:[1]})),d},code:`def count_pairs(n):
    total = 0
    for i in range(n):        # 执行 n 次
        for j in range(i):    # 执行 i 次 (i = 0..n-1)
            total += 1        # 共 0+1+...+(n-1) 次
    return total

# 总次数 = n(n-1)/2 = n²/2 - n/2
# 去掉常数因子和低阶项 → O(n²)`,note:"数循环的关键：内层循环的执行次数可能依赖外层变量。先写出求和式，再化简，不要凭感觉。"}},codes:[{name:"Python",lang:"py",code:`def max_value(nums):
    """一次遍历求最大值：时间 O(n)，空间 O(1)"""
    if not nums:
        raise ValueError("empty")
    best = nums[0]
    for x in nums[1:]:
        if x > best:
            best = x
    return best


def count_pairs(n):
    """两层循环：时间 O(n²)，空间 O(1)"""
    total = 0
    for i in range(n):
        for j in range(i):
            total += 1
    return total


def fib_naive(n):
    """朴素递归：时间 O(2^n)，空间 O(n)（递归栈）"""
    if n <= 1:
        return n
    return fib_naive(n - 1) + fib_naive(n - 2)


def has_duplicate(nums):
    """哈希表判重：时间 O(n)，空间 O(n)"""
    seen = set()
    for x in nums:
        if x in seen:
            return True
        seen.add(x)
    return False`},{name:"C 伪代码",lang:"c",code:`/* 408 风格：顺序表求最大值，时间 O(n)，空间 O(1) */
int MaxValue(int a[], int n) {
    int best = a[0];
    for (int i = 1; i < n; i++) {
        if (a[i] > best) best = a[i];
    }
    return best;
}

/* 两层循环，执行 n(n-1)/2 次，O(n²) */
int CountPairs(int n) {
    int total = 0;
    for (int i = 0; i < n; i++)
        for (int j = 0; j < i; j++)
            total++;
    return total;
}

/* 递归求斐波那契：调用次数呈指数增长，O(2^n) */
int Fib(int n) {
    if (n <= 1) return n;
    return Fib(n - 1) + Fib(n - 2);
}`}],complexity:{title:"本章常见量级速查",rows:[["单层循环遍历","O(n)","O(n)","O(1)","只用一个计数器"],["双层嵌套循环","O(n²)","O(n²)","O(1)","内层次数依赖外层时要求和"],["每次规模减半","O(log n)","O(log n)","O(1)","二分、位运算、快速幂"],["分治后合并 O(n)","O(n log n)","O(n log n)","O(n)","归并排序、快速排序平均"],["朴素递归斐波那契","O(2ⁿ)","O(2ⁿ)","O(n)","可用记忆化降为 O(n)"]]},exam:{points:["给代码段数基本语句执行次数，写出 O 结果（几乎每年选择题都有）。","递归式 T(n)=2T(n/2)+O(n) 对应归并排序，结果 O(n log n)。","顺序表插入平均移动 n/2 次，删除平均移动 (n−1)/2 次。","空间复杂度要把递归调用栈算进去；「原地」不等于 O(1)。","区分 O（上界）、Ω（下界）、Θ（紧确界），选择题会给反例让你判断。"],pitfalls:["把 O(3n) 写成 O(3n)，没有去掉常数。","嵌套循环直接相乘，忽略了内层实际执行次数（如 for j in range(i)）。","认为递归一定比循环慢；尾递归可改写成循环，复杂度不一定变差。"]},interview:{points:["写完代码主动报复杂度，并说明「瓶颈在哪一步」。","被问优化时，先指出当前复杂度，再说目标复杂度与对应数据结构。","区分平均与最坏：哈希表平均 O(1)，最坏 O(n)（大量冲突时）。","空间换时间是常见答法，但要能说出额外空间的具体量级。"],problems:[{name:"只出现一次的数字",diff:"简单",url:"https://leetcode.cn/problems/single-number/"},{name:"多数元素",diff:"简单",url:"https://leetcode.cn/problems/majority-element/"},{name:"移动零",diff:"简单",url:"https://leetcode.cn/problems/move-zeroes/"},{name:"找到所有数组中消失的数字",diff:"简单",url:"https://leetcode.cn/problems/find-all-numbers-disappeared-in-an-array/"}]},quiz:[{type:"concept",q:"下列复杂度中，当 n 增大时增长最快的是？",options:["O(n log n)","O(n²)","O(2ⁿ)","O(n!)"],answer:3,explain:"阶乘的增长快于指数。n=10 时 10! 已经是 362 万，而 2¹⁰ 只是 1024。常见增长速度排序：O(1) &lt; O(log n) &lt; O(n) &lt; O(n log n) &lt; O(n²) &lt; O(n³) &lt; O(2ⁿ) &lt; O(n!)。"},{type:"trace",q:"代码 for i in range(n): for j in range(n): count += 1 的时间复杂度是？",options:["O(n)","O(n log n)","O(n²)","O(2ⁿ)"],answer:2,explain:"外层执行 n 次，内层每次也执行 n 次，总次数 n×n = n²，因此是 O(n²)。"},{type:"trace",q:"代码 for i in range(n): j = 1; while j < n: j *= 2 的时间复杂度是？",options:["O(n)","O(n log n)","O(n²)","O(log n)"],answer:1,explain:"外层 n 次；内层 j 每次翻倍，从 1 到 n 只需约 log₂n 次。相乘得到 O(n log n)。这正是一层层「线性 × 对数」的典型形态。"},{type:"concept",q:"归并排序的递归式 T(n) = 2T(n/2) + O(n)，它的时间复杂度是？",options:["O(n)","O(n log n)","O(n²)","O(log n)"],answer:1,explain:"递归树每层合并总代价 O(n)，共 log n 层，因此总代价 O(n log n)。这是 408 与面试都高频的结论，建议直接记住。"},{type:"concept",q:"在长度为 n 的顺序表中顺序查找一个一定存在的元素，平均比较次数约为？",options:["1","n/2","(n+1)/2","n"],answer:2,explain:"目标等概率出现在第 1 到第 n 个位置，比较次数分别为 1..n，平均为 (1+2+…+n)/n = (n+1)/2。虽然仍是 O(n)，但具体次数要会算，408 常考。"},{type:"concept",q:"递归深度为 n、每层只使用常数个变量的递归函数，空间复杂度是？",options:["O(1)","O(log n)","O(n)","O(n²)"],answer:2,explain:"每层调用都要在系统调用栈上保存返回地址和局部变量，n 层递归就占 O(n) 空间。这是「递归不省空间」的典型例子。"},{type:"concept",q:"关于动态数组（如 Python list）的 append，正确的说法是？",options:["每次都是 O(n)","每次都是 O(1)","均摊 O(1)，个别扩容时 O(n)","均摊 O(log n)"],answer:2,explain:"扩容时确实要搬移全部元素，代价 O(n)；但容量按倍数增长，n 次 append 的总搬移量是 O(n)，平摊到每次是 O(1)。这就是均摊分析。"},{type:"concept",q:"n = 100,000，时限 1 秒，下面哪种复杂度最稳妥？",options:["O(n²)","O(n log n)","O(n³)","O(2ⁿ)"],answer:1,explain:"n=10⁵ 时 O(n²) 是 10¹⁰ 次操作，必然超时；O(n log n) 约 1.7×10⁶ 次，非常安全。看到 10⁵ 量级就应优先考虑排序、二分、双指针、哈希等 O(n log n) 或 O(n) 解法。"},{type:"concept",q:"下面关于大 O 记号的说法，正确的是？",options:["大 O 描述的是程序在具体机器上的运行秒数","大 O 保留常数系数才准确","大 O 描述 n 足够大时增长趋势的上界","两个 O(n) 的算法实际速度一定相同"],answer:2,explain:"大 O 是与机器无关的渐近上界，忽略常数与低阶项。两个同为 O(n) 的算法可以相差常数倍，实际速度不同，但增长趋势一致。"},{type:"code",q:`下面代码的返回值是多少（n = 5）？

 total = 0
 for i in range(n):
     total += i`,options:["5","10","15","25"],answer:1,explain:"i 取 0,1,2,3,4，累加结果为 10，也就是 n(n−1)/2 = 5×4/2 = 10。这正是理解 O(n²) 计数循环的基础。"}],resources:Q("hello","oi","visualgo","mit6006","zju")},Ht=/[\s,，、]+/;function N(t,e=9){const n=String(t).split(Ht).filter(Boolean).map(Number).filter(o=>Number.isFinite(o));if(!n.length)throw new Error("至少输入一个数字");return n.slice(0,e).map(o=>Math.round(o))}function ve(t,e={}){return H(t,{y:e.y??200,w:54,h:54,gap:10,indexLabels:!0,states:e.states,notes:e.notes,label:n=>t[n]===""||t[n]===null?"":t[n]})}const Pt={id:"ch01",slug:"array",num:1,title:"数组与双指针",subtitle:"连续内存、随机访问，以及把 O(n²) 压成 O(n) 的两种套路",level:1,minutes:70,tags:["408 线性表","面试高频","双指针"],lead:"数组是最简单也最容易低估的结构：它的强项是 O(1) 随机访问，弱项是中间插入删除要整体搬移。围绕这个特点，工程师发明了对撞指针、快慢指针和滑动窗口——这三种套路能解决面试中大量「数组 / 字符串」题，也是理解后续链表、栈、哈希的起点。",goals:["用地址公式解释数组为什么能 O(1) 随机访问","手算顺序表插入 / 删除的搬移次数与平均复杂度","看到「有序数组 + 找一对数」能立刻想到对撞指针","写出滑动窗口模板，并说清 left 为什么只会右移"],blocks:[{type:"section",id:"s1",title:"数组的物理结构：连续内存带来的红利与代价",html:`
<p>数组在内存里是一段<strong>连续</strong>的空间。若首地址是 <code>base</code>，每个元素占 <code>w</code> 字节，那么第 i 个元素的地址是：</p>
<p style="text-align:center"><code>addr(i) = base + i × w</code></p>
<p>这个公式只做一次乘法和一次加法，与 i 无关，所以<strong>按下标访问是 O(1)</strong>。哈希表、堆、并查集都建立在「能瞬间定位第 i 个格子」这个能力上。</p>
<h3>代价一：中间插入 / 删除要搬移</h3>
<p>在下标 i 处插入一个元素，必须把 i 及其后的所有元素整体右移一格；删除则要左移。设表长为 n：</p>
<div class="table-wrap">
  <table>
    <thead><tr><th>操作</th><th>搬移元素个数</th><th>平均搬移次数</th><th>时间复杂度</th></tr></thead>
    <tbody>
      <tr><td>在下标 i 插入</td><td>n − i</td><td>n/2</td><td><code>O(n)</code></td></tr>
      <tr><td>删除下标 i</td><td>n − i − 1</td><td>(n−1)/2</td><td><code>O(n)</code></td></tr>
      <tr><td>按值查找（无序）</td><td>—</td><td>(n+1)/2 次比较</td><td><code>O(n)</code></td></tr>
      <tr><td>按下标访问 / 修改</td><td>0</td><td>0</td><td><code>O(1)</code></td></tr>
    </tbody>
  </table>
</div>
<div class="callout exam"><b>408 必背：</b>顺序表插入平均移动 <code>n/2</code> 次，删除平均移动 <code>(n−1)/2</code> 次。这里的「平均」默认每个位置等概率。注意插入位置有 n+1 个可选，删除位置只有 n 个。</div>
<h3>代价二：扩容时需要整体搬迁</h3>
<p>静态数组容量固定，动态数组（Python list、C++ vector）满了就申请一块更大的空间、把旧数据复制过去。因为采用<strong>成倍扩容</strong>，n 次追加的总搬移是 O(n)，均摊下来每次是 O(1)——但单次扩容仍是 O(n)。</p>
<p>正因为连续内存有「中间改动贵」的问题，链表才被发明出来：用指针把分散的节点串起来，插入删除变成 O(1)，代价是失去随机访问。下一章会详细对比。</p>
`},{type:"lab",id:"shift"},{type:"section",id:"s2",title:"双指针之一：对撞指针",html:`
<p>看一道题：<strong>有序数组</strong>中找两个数，使它们的和等于 target。</p>
<p>暴力做法是枚举所有数对，O(n²)。但「有序」这个条件还没用上。设两个指针分别指向头和尾：</p>
<ul>
  <li>若 <code>nums[lo] + nums[hi] == target</code>，找到答案。</li>
  <li>若和<strong>小于</strong> target：由于数组有序，<code>nums[lo]</code> 与任何更小的数相加只会更小，所以 <code>lo</code> 可以安全右移。</li>
  <li>若和<strong>大于</strong> target：同理 <code>hi</code> 可以安全左移。</li>
</ul>
<p>每次移动都排除掉一整行或一整列候选，最多移动 n 次，复杂度 <code>O(n)</code>，额外空间 <code>O(1)</code>。</p>
<div class="callout"><b>双指针的本质：</b>用「单调性」换取「排除」。能排除，才敢一次跳过一大片；如果数组无序，这个排除就不成立，必须先排序（O(n log n)）或改用哈希（O(n) 空间）。</div>
<h3>另一类：快慢指针</h3>
<p>两个指针同向移动但速度不同，常用来：</p>
<ul>
  <li><strong>原地删除</strong>：慢指针写、快指针读，把保留的元素依次写到前面，空间 O(1)。</li>
  <li><strong>找中点 / 判环</strong>：链表章节的主力工具，快指针一次两步，慢指针一步。</li>
</ul>
<p>面试里「移动零」「删除有序数组中的重复项」「移除元素」都是快慢指针的直接应用，模板几乎一样：<code>if 保留条件: nums[slow] = nums[fast]; slow += 1</code>。</p>
`},{type:"lab",id:"twosum"},{type:"section",id:"s3",title:"双指针之二：滑动窗口",html:`
<p>当题目要求「<strong>连续子数组 / 子串</strong>满足某条件」时，暴力枚举左右端点仍是 O(n²)。滑动窗口把「枚举所有区间」改成「维护一个区间」：右端负责扩张，左端负责收缩，两端都只向右走，所以总共 O(n)。</p>
<p>以「最长无重复字符子串」为例，维护窗口 <code>[left, right]</code> 与一个集合 <code>seen</code>：</p>
<ol>
  <li>右端加入字符 <code>ch</code>；若 <code>ch</code> 已在窗口内，说明窗口不合法了。</li>
  <li>不断从左边吐出字符，直到 <code>ch</code> 不再重复。</li>
  <li>此时窗口合法，用 <code>right − left + 1</code> 更新答案。</li>
</ol>
<p>正确性的关键：<strong>left 永远不会回退</strong>。因为若区间 [l, r] 有重复，那么任何包含它的更大区间也有重复，左端只可能继续右移。</p>
<div class="callout warn"><b>常见错误：</b>只在 <code>if</code> 里移一次左指针。重复字符可能在窗口里出现多次，必须用 <code>while</code> 收缩到合法为止。另一种写法是记录字符最后出现的位置，直接把 left 跳到 <code>last[ch] + 1</code>（注意不能回退）。</div>
<h3>什么时候想到滑动窗口</h3>
<ul>
  <li>题目出现「连续子数组 / 子串」。</li>
  <li>要求「最长 / 最短 / 恰好」满足某条件。</li>
  <li>窗口扩张时条件单调变差，收缩时单调变好（这样才能用 while 修）。</li>
</ul>
<p>如果数组包含负数、导致窗口和不具备单调性，滑动窗口就会失效，需要换前缀和 + 哈希。</p>
`},{type:"lab",id:"window"},{type:"section",id:"s4",title:"408 视角：顺序表的高频考法",html:`
<p>408 把数组叫「顺序表」，重点不在刷题技巧，而在<strong>手写基本操作 + 算复杂度</strong>。以下四个模板建议能默写：</p>
<h3>1. 插入与删除</h3>
<p>注意边界：插入位置合法范围是 <code>1 ≤ i ≤ length+1</code>（教材多用 1 起始），删除是 <code>1 ≤ i ≤ length</code>。循环方向不能错——插入从后往前，删除从前往后，否则会覆盖数据。</p>
<h3>2. 原地删除所有值为 x 的元素</h3>
<p>用「计数器 k」记录不等于 x 的个数：遍历一次，遇到不等于 x 的就写到 <code>a[k++]</code>。时间 O(n)，空间 O(1)。这是快慢指针的 408 版本。</p>
<h3>3. 合并两个有序顺序表</h3>
<p>从后往前填充结果数组，可以避免额外空间与元素搬移；若允许 O(n) 辅助空间，则双指针从前往后归并即可。这是归并排序的雏形。</p>
<h3>4. 循环左移 / 右移 k 位</h3>
<p>经典三次翻转法：整体翻转、前 k 个翻转、后 n−k 个翻转，时间 O(n)，空间 O(1)。也可以用辅助数组 O(n) 空间直接定位，但 408 更爱考原地版本。</p>
<div class="callout exam"><b>答题规范：</b>408 算法题按步骤给分。先写清「思路 + 复杂度」，再写代码，最后补上边界处理（空表、越界、只有一个元素）。只写代码不写思路，容易丢一半分。</div>
`}],labs:{shift:{id:"shift",title:"插入 / 删除：看清搬移过程",desc:"在指定下标插入或删除元素，观察哪些格子被移动、一共搬了几次。",inputs:[{key:"nums",label:"数组",type:"text",value:"5, 2, 8, 1, 9",wide:!0},{key:"index",label:"下标 i",type:"number",value:2,min:0,max:9},{key:"value",label:"插入值",type:"number",value:7},{key:"mode",label:"操作",type:"select",value:"insert",options:[{value:"insert",label:"插入"},{value:"delete",label:"删除"}]}],build:({nums:t,index:e,value:n,mode:o})=>{const s=N(t),i=s.length,l=o==="insert";let d=Math.max(0,Math.min(l?i:i-1,Number(e)));const a=[];let p=0;const r=new Array(l?i+1:i).fill("idle"),c=[...s];l&&c.push("");const m=(u={},f,h,g)=>{const v=[...r];Object.entries(u).forEach(([k,L])=>{v[Number(k)]=L});const w=ve(c,{states:v}),O=[...q(l?"顺序表插入":"顺序表删除",`长度 n = ${i}，操作下标 i = ${d}`),...w.els,E(w.centerX(d),w.y-12,"i",{color:"violet"}),z(w.startX,w.y-62,l?`插入 ${n}`:`删除 arr[${d}]`,{color:l?"cyan":"rose"})];return O.push(y(w.startX,w.y+w.h+58,`搬移次数：${p}`,{size:13,color:"amber",mono:!0}),y(w.startX,w.y+w.h+82,l?"插入：下标 i 及其后面的元素整体右移":"删除：下标 i 后面的元素整体左移",{size:11.5,color:"muted"})),S(f,O,{stats:h,codeLine:g})};if(r[d]="pivot",a.push(m({},l?`要在下标 ${d} 插入 ${n}：先把第 ${d} 到第 ${i-1} 个元素整体右移一位，腾出位置。`:`要删除下标 ${d} 的元素：把第 ${d+1} 到第 ${i-1} 个元素整体左移一位，覆盖它。`,{长度:i,搬移:0},[2,3])),l){for(let u=i-1;u>=d;u-=1)c[u+1]=c[u],c[u]="",p+=1,r.fill("idle"),r[u+1]="done",r[u]="active",a.push(m({},`把 arr[${u}] = ${c[u+1]} 右移到下标 ${u+1}，已搬移 ${p} 次。`,{长度:i,搬移:p},[2,3]));c[d]=Number(n),r.fill("idle"),r[d]="new",a.push(m({},`空位腾好了，把 ${n} 写入下标 ${d}。长度变为 ${i+1}。`,{长度:i+1,搬移:p},[4,5])),a.push(m({},`完成。本次插入共搬移 ${p} 次，最坏（插在头部）搬移 n 次，所以插入是 O(n)。`,{长度:i+1,搬移:p,复杂度:"O(n)"},[1]))}else{r[d]="compare";for(let u=d+1;u<i;u+=1)c[u-1]=c[u],c[u]="",p+=1,r.fill("idle"),r[u-1]="done",r[u]="active",a.push(m({},`把 arr[${u}] = ${c[u-1]} 左移到下标 ${u-1}，覆盖前一个位置，已搬移 ${p} 次。`,{长度:i,搬移:p},[2,3]));r.fill("idle"),r[i-1]="ghost",a.push(m({},`末尾多出一个空位，长度变为 ${i-1}。删除完成。`,{长度:i-1,搬移:p},[4])),a.push(m({},`本次删除共搬移 ${p} 次；删头部最坏搬移 n−1 次，因此删除同样是 O(n)。`,{长度:i-1,搬移:p,复杂度:"O(n)"},[1]))}return a},code:`def insert_at(nums, i, value):
    n = len(nums)
    nums.append(0)                 # 末尾腾一个位置
    for k in range(n, i, -1):      # 从后往前，避免覆盖
        nums[k] = nums[k - 1]      # 右移一位
    nums[i] = value
    return nums


def delete_at(nums, i):
    n = len(nums)
    for k in range(i + 1, n):      # 从前往后，避免覆盖
        nums[k - 1] = nums[k]      # 左移一位
    nums.pop()                     # 长度减一
    return nums`,note:"循环方向由「不能覆盖还没搬的数据」决定：插入必须从后往前，删除必须从前往后。"},twosum:{id:"twosum",title:"对撞指针：有序数组两数之和",desc:"输入会自动排序。观察 lo / hi 如何根据当前和与 target 的大小关系移动。",inputs:[{key:"nums",label:"数组（自动排序）",type:"text",value:"1, 3, 4, 7, 9, 11",wide:!0},{key:"target",label:"target",type:"number",value:13}],randomize:()=>{const t=Array.from({length:7},()=>1+Math.floor(Math.random()*14)),e=t[Math.floor(Math.random()*t.length)],n=t[Math.floor(Math.random()*t.length)];return{nums:t.join(", "),target:String(e+n)}},build:({nums:t,target:e})=>{const n=N(t,12).sort((c,m)=>c-m),o=Number(e);if(!Number.isFinite(o))throw new Error("target 必须是数字");const s=n.length,i=[];let l=0,d=s-1,a=0;const p=(c,m,u={})=>{const f=ve(n,{states:c}),h=[...q("对撞指针 · 两数之和",`target = ${o}，数组已升序`),...f.els,J(f.cellX(l),f.cellX(d)+f.w,f.y+f.h+42,`候选区间 [${l}, ${d}]`,"blue")];return l<s&&h.push(E(f.centerX(l),f.y-12,`lo=${l}`,{color:"cyan"})),d>=0&&h.push(E(f.centerX(d),f.y-12,`hi=${d}`,{color:"violet"})),h.push(y(f.startX,f.y+f.h+100,`比较次数：${a}`,{size:12.5,color:"amber",mono:!0}),y(f.startX,f.y+f.h+124,"每次移动都排除一整行 / 一整列候选，因此总移动不超过 n 次",{size:11.5,color:"muted"})),S(m,h,{stats:{lo:l,hi:d,比较:a,...u.stats||{}},codeLine:u.codeLine})};i.push(p(ue(s,{0:"active",[s-1]:"pivot"}),`初始：lo 指向最小值，hi 指向最大值。若两数之和等于 ${o}，这就是唯一可能同时包含它们的区间。`,{codeLine:[2]}));let r=!1;for(;l<d;){const c=n[l]+n[d];a+=1;const m=ue(s,{[l]:"active",[d]:"pivot"});if(c===o){i.push(p({...m,[l]:"found",[d]:"found"},`arr[${l}] + arr[${d}] = ${n[l]} + ${n[d]} = ${c} = target，找到答案，返回下标 [${l}, ${d}]。`,{codeLine:[4,5],stats:{和:c}})),r=!0;break}c<o?(i.push(p({...m,[d]:"idle"},`arr[${l}] + arr[${d}] = ${c} < ${o}。最小值加最大值都偏小，说明 arr[lo] 与任何数组合都不可能达标，lo 右移。`,{codeLine:[6,7],stats:{和:c}})),l+=1):(i.push(p({...m,[l]:"idle"},`arr[${l}] + arr[${d}] = ${c} > ${o}。最大值加最小值都偏大，说明 arr[hi] 与任何数组合都不可能达标，hi 左移。`,{codeLine:[8,9],stats:{和:c}})),d-=1)}return r?i.push(p(ue(s,{[l]:"found",[d]:"found"}),"整个过程只移动了不到 n 步：O(n) 时间、O(1) 额外空间。若数组无序，需先排序，总代价 O(n log n)。",{codeLine:[1],stats:{结果:`[${l}, ${d}]`}})):i.push(p(ue(s,l<s?{[l]:"compare"}:{}),`lo 与 hi 相遇仍未找到和等于 ${o} 的两个数，返回空结果。总共只比较了 ${a} 次，时间复杂度 O(n)。`,{codeLine:[10],stats:{结果:"无解"}})),i},code:`def two_sum_sorted(nums, target):
    lo, hi = 0, len(nums) - 1
    while lo < hi:
        s = nums[lo] + nums[hi]
        if s == target:
            return [lo, hi]
        if s < target:
            lo += 1          # 和太小，左端右移
        else:
            hi -= 1          # 和太大，右端左移
    return []`,note:"对撞指针要求数据有序。若题目给的是无序数组且要求返回原下标，通常改用哈希表一次遍历。"},window:{id:"window",title:"滑动窗口：最长无重复子串",desc:"观察右端如何扩张、左端如何在出现重复时收缩，窗口长度如何更新答案。",inputs:[{key:"text",label:"字符串",type:"text",value:"abcabcbb",wide:!0}],randomize:()=>{const t="abcde";let e="";for(let n=0;n<8;n+=1)e+=t[Math.floor(Math.random()*t.length)];return{text:e}},build:({text:t})=>{const e=String(t||"").slice(0,12);if(!e.length)throw new Error("请输入字符串");const n=e.split(""),o=n.length,s=[],i=new Map;let l=0,d=0,a=[0,0];const p=(r,c={})=>{const m=n.map((h,g)=>g<l||g>c.right?"ghost":g===c.right?"active":"done");c.dup!==void 0&&(m[c.dup]="compare");const u=ve(n,{states:m}),f=[...q("滑动窗口 · 最长无重复子串",`s = "${e}"`),...u.els];return c.right<o&&(f.push(J(u.cellX(l),u.cellX(c.right)+u.w,u.y+u.h+42,`窗口 [${l}, ${c.right}]`,"cyan")),f.push(E(u.centerX(l),u.y-12,"left",{color:"cyan"})),f.push(E(u.centerX(c.right),u.y-12,"right",{color:"violet"}))),f.push(z(u.startX,u.y+u.h+82,`窗口内：${n.slice(l,(c.right??-1)+1).join("")||"空"}`,{color:"cyan",size:11}),y(u.startX,u.y+u.h+112,`最长长度：${d}`,{size:13,color:"green",mono:!0,bold:!0}),y(u.startX+150,u.y+u.h+112,"长度公式：right − left + 1",{size:11.5,color:"muted",mono:!0})),S(r,f,{stats:{left:l,right:c.right??"-",最长:d},codeLine:c.codeLine})};s.push(p("初始：left = right = 0，窗口为空，seen 为空集合。",{right:-1,codeLine:[2,3]}));for(let r=0;r<o;r+=1){const c=n[r];if(i.has(c)){const u=i.get(c);for(s.push(p(`准备纳入 "${c}"，但它已经在下标 ${u} 出现过，窗口不合法，需要从左边收缩。`,{right:r,dup:u,codeLine:[5,6]}));l<=u;)i.delete(n[l]),l+=1,s.push(p(`从左边移除 "${n[l-1]}"，left 右移到 ${l}。left 只会前进，不会回退。`,{right:r,codeLine:[6,7]}))}i.set(c,r);const m=r-l+1;m>d&&(d=m,a=[l,r]),s.push(p(`把 "${c}" 加入窗口，当前长度 ${m}（${l}..${r}），${m>=d?"刷新最长记录。":"未超过历史最长。"}`,{right:r,codeLine:[8,9]}))}return s.push(p(`扫描结束，最长无重复子串长度为 ${d}，对应区间 [${a[0]}, ${a[1]}] = "${e.slice(a[0],a[1]+1)}"。right 走 n 步、left 也最多走 n 步，总计 O(n)。`,{right:o-1,codeLine:[10]})),s},code:`def longest_unique(s):
    seen = set()          # 窗口内的字符
    left = 0
    best = 0
    for right, ch in enumerate(s):
        while ch in seen:         # 出现重复，收缩左端
            seen.remove(s[left])
            left += 1
        seen.add(ch)              # 纳入右端字符
        best = max(best, right - left + 1)
    return best`,note:"left 和 right 都只单调右移，各走 n 步，所以总复杂度 O(n)，不是 O(n²)。这是滑动窗口能成立的核心。"}},codes:[{name:"Python",lang:"py",code:`def move_zeroes(nums):
    """快慢指针原地移动零：时间 O(n)，空间 O(1)"""
    slow = 0
    for fast in range(len(nums)):
        if nums[fast] != 0:
            nums[slow], nums[fast] = nums[fast], nums[slow]
            slow += 1
    return nums


def two_sum_sorted(nums, target):
    """有序数组两数之和：对撞指针 O(n)"""
    lo, hi = 0, len(nums) - 1
    while lo < hi:
        s = nums[lo] + nums[hi]
        if s == target:
            return [lo, hi]
        if s < target:
            lo += 1
        else:
            hi -= 1
    return []


def longest_unique(s):
    """最长无重复子串：滑动窗口 O(n)"""
    seen = set()
    left = 0
    best = 0
    for right, ch in enumerate(s):
        while ch in seen:
            seen.remove(s[left])
            left += 1
        seen.add(ch)
        best = max(best, right - left + 1)
    return best


def remove_element(nums, val):
    """原地删除所有 val，返回新长度：快慢指针 O(n) / O(1)"""
    slow = 0
    for fast in range(len(nums)):
        if nums[fast] != val:
            nums[slow] = nums[fast]
            slow += 1
    return slow`},{name:"C 伪代码",lang:"c",code:`/* 408 风格：顺序表插入，1 <= i <= length+1 */
bool ListInsert(SqList *L, int i, int e) {
    if (i < 1 || i > L->length + 1) return false;
    if (L->length >= MaxSize) return false;
    for (int j = L->length; j >= i; j--)   /* 从后往前右移 */
        L->data[j] = L->data[j - 1];
    L->data[i - 1] = e;
    L->length++;
    return true;
}

/* 408 风格：删除下标 i 的元素，并用 e 带回 */
bool ListDelete(SqList *L, int i, int *e) {
    if (i < 1 || i > L->length) return false;
    *e = L->data[i - 1];
    for (int j = i; j < L->length; j++)    /* 从前往后左移 */
        L->data[j - 1] = L->data[j];
    L->length--;
    return true;
}

/* 快慢指针：原地删除所有值为 x 的元素 */
int RemoveAll(SqList *L, int x) {
    int k = 0;
    for (int i = 0; i < L->length; i++)
        if (L->data[i] != x)
            L->data[k++] = L->data[i];
    L->length = k;
    return k;
}`}],complexity:{title:"数组 / 顺序表操作复杂度",rows:[["按下标访问 a[i]","O(1)","O(1)","O(1)","地址公式直接定位"],["在尾部追加","O(1) 均摊","O(n) 扩容时","O(1)","成倍扩容使均摊为常数"],["在下标 i 插入","O(n)","O(n)","O(1)","平均移动 n/2 次"],["删除下标 i","O(n)","O(n)","O(1)","平均移动 (n−1)/2 次"],["无序查找","O(n)","O(n)","O(1)","平均比较 (n+1)/2 次"],["有序数组二分查找","O(log n)","O(log n)","O(1)","下一专题详细讲"]]},exam:{points:["顺序表插入 / 删除的循环方向与边界条件，常考代码填空。","平均移动次数：插入 n/2，删除 (n−1)/2，要会推导。","合并两个有序顺序表、原地删除、循环移位是算法设计题常客。","顺序表与链表的对比表（存储、访问、插入删除、空间）几乎年年出现。","注意数组下标从 0 开始，408 教材顺序表位序从 1 开始，读题时转换清楚。"],pitfalls:["插入时从前往后搬，导致数据被覆盖。","忘记检查表满 / 表空与下标越界。","把「按值查找」的平均比较次数写成 n/2（应为 (n+1)/2）。"]},interview:{points:["「有序」是双指针的信号；「连续子串」是滑动窗口的信号。","滑动窗口要能解释 left 的单调性，这是正确性证明的核心。","能写 O(1) 空间版本时优先写，面试官常追问「不申请新数组怎么做」。","Python 里注意 list 切片会复制，O(n) 空间；原地交换才是 O(1)。"],problems:[{name:"两数之和 II - 输入有序数组",diff:"中等",url:"https://leetcode.cn/problems/two-sum-ii-input-array-is-sorted/"},{name:"移动零",diff:"简单",url:"https://leetcode.cn/problems/move-zeroes/"},{name:"长度最小的子数组",diff:"中等",url:"https://leetcode.cn/problems/minimum-size-subarray-sum/"},{name:"无重复字符的最长子串",diff:"中等",url:"https://leetcode.cn/problems/longest-substring-without-repeating-characters/"},{name:"找到字符串中所有字母异位词",diff:"中等",url:"https://leetcode.cn/problems/find-all-anagrams-in-a-string/"}]},quiz:[{type:"concept",q:"数组能 O(1) 随机访问的根本原因是？",options:["数组元素有序","元素在内存中连续存放，可用地址公式直接计算","数组长度固定","CPU 缓存命中率高"],answer:1,explain:"连续存放使得第 i 个元素的地址 = base + i × 元素大小，一次乘加即可定位。有序、长度固定都不是必要条件。"},{type:"trace",q:"长度为 10 的顺序表，在下标 0 处插入一个元素，需要搬移多少个元素？",options:["0","9","10","11"],answer:2,explain:"在下标 0 插入，原来的 10 个元素全部要右移一位，共搬移 10 个。插入位置从 0 到 n 共 n+1 种，最坏搬移 n 次。"},{type:"trace",q:"长度为 10 的顺序表，删除下标 9 的元素，需要搬移多少个元素？",options:["0","1","9","10"],answer:0,explain:"删除最后一个元素后面没有元素需要左移，搬移 0 次。删除下标 i 搬移 n−i−1 个，i=9 时为 0。"},{type:"concept",q:"顺序表删除操作的平均移动次数是？",options:["n/2","(n−1)/2","(n+1)/2","n"],answer:1,explain:"删除位置有 n 种，删除第 i 个（从 1 数）需移动 n−i 个，总和为 n(n−1)/2，平均为 (n−1)/2。"},{type:"concept",q:"有序数组两数之和使用对撞指针，时间复杂度是？",options:["O(log n)","O(n)","O(n log n)","O(n²)"],answer:1,explain:"lo 只右移、hi 只左移，最多共移动 n 次，每次 O(1)，因此 O(n)。若数组无序，需要先排序，总代价 O(n log n)。"},{type:"trace",q:"有序数组 [1,3,4,7,9,11]，target = 13，第一步应该？",options:["lo 右移","hi 左移","同时移动","直接返回"],answer:0,explain:"arr[0] + arr[5] = 1 + 11 = 12 < 13，当前和偏小。最小值加最大值都不够，说明 arr[lo] 与任何更小的数组合都不可能达标，因此 lo 右移。"},{type:"concept",q:"滑动窗口求最长无重复子串时，left 指针为什么可以只右移不回退？",options:["因为字符串有序","因为包含重复字符的更大区间仍然不合法","因为 left 记录的是最大值","因为哈希表会自动去重"],answer:1,explain:"若区间 [l, r] 内有重复字符，那么任何包含它的更大区间也一定有重复。因此左端没必要回退，只可能继续右移，这保证了总复杂度 O(n)。"},{type:"code",q:`下面代码中 slow 指针的最终值（nums = [0,1,0,3,12]）是？

 slow = 0
 for fast in range(len(nums)):
     if nums[fast] != 0:
         nums[slow], nums[fast] = nums[fast], nums[slow]
         slow += 1`,options:["2","3","5","0"],answer:1,explain:"非零元素有 1、3、12 三个，每遇到一个 slow 加一，最终 slow = 3。此时数组变为 [1,3,12,0,0]，slow 恰好等于非零元素个数。"},{type:"concept",q:"什么情况下滑动窗口会失效？",options:["数组元素全为正数","数组包含负数，导致窗口和不具备单调性","字符串只含小写字母","数组长度小于 10"],answer:1,explain:"滑动窗口依赖「扩张使条件单调变差、收缩使条件单调变好」。含负数时，窗口和不再单调，右移可能变小，就需要前缀和 + 哈希等其它方法。"},{type:"trace",q:'字符串 "abcabcbb" 的最长无重复子串长度是？',options:["2","3","4","8"],answer:1,explain:'最长的是 "abc"，长度为 3。窗口扫到第二个 a 时需要收缩到 b，之后 c、b 重复继续收缩，最终答案 3。'}],resources:Q("hello","visualgo","leetcode150","zju","pta")};function ue(t,e){const n=new Array(t).fill("idle");return Object.entries(e).forEach(([o,s])=>{n[Number(o)]=s}),n}function he(t,e,n={}){const l=t.length,d=l*60+(l-1)*46,a=n.x??(B-d)/2,p=n.y??210,r=[],c=u=>a+u*106+60/2,m=u=>a+u*106+60;return n.head!==void 0&&n.head>=0&&r.push(E(c(n.head),p-14,"head",{color:"cyan"})),t.forEach((u,f)=>{const h=a+f*106,g=n.states?.[f]||"idle";r.push(ne(h,p,u,{w:60,h:44,state:g,size:15})),r.push(C(h+60-17,p,h+60-17,p+44,{color:"line"})),r.push(y(h+60-8.5,p+44/2,"•",{size:16,color:"muted",align:"center"}))}),e.forEach((u,f)=>{const h=m(f)+2,g=p+44/2;if(u<0||u>=l){r.push(y(h+22,g,"null",{size:11,color:"muted",mono:!0})),r.push(ge(h,g,h+15,g,{color:"line",width:1.2}));return}const v=c(u),w=p+44/2,O=u>f?u===f+1?0:-46:52;r.push(ge(h,g,v+(u>f?-4:4),w,{color:u<f?"amber":"line",width:1.5,curve:O,dashed:n.dashedLinks?.includes(f)}))}),n.labels&&Object.entries(n.labels).forEach(([u,f])=>{f.index>=0&&f.index<l&&r.push(E(c(f.index),p-40,f.text,{color:f.color||u}))}),{els:r,startX:a,y:p,w:60,h:44,gap:46,centerX:c,endX:a+d}}const Xt={id:"ch02",slug:"linked-list",num:2,title:"链表",subtitle:"用指针换取插入删除的自由，以及三件套 / 快慢指针两大基本功",level:2,minutes:75,tags:["408 线性表","面试高频","指针"],lead:"链表把「相邻」从物理位置变成了指针关系：节点可以散落在内存各处，插入删除只需改几个指针，但按下标访问必须从头走。它是理解树、图、LRU 缓存、内存分配的地基，也是 408 算法大题出现频率最高的结构。",goals:["说清头指针、头结点、首元结点的区别，能画出带头结点的空表","手写单链表反转，并解释 prev / cur / next 三件套为什么不会断链","用快慢指针找中点、判环、求入环点，能写出结论与推导","比较顺序表与链表，在具体场景里选对结构"],blocks:[{type:"section",id:"s1",title:"节点 + 指针：链表的物理结构",html:`
<p>单链表的每个节点由两部分组成：<strong>数据域</strong>存值，<strong>指针域</strong>存下一个节点的地址。逻辑上相邻的节点在内存里可以相隔很远，靠指针串起来。</p>
<ul>
  <li><strong>头指针</strong>：指向第一个节点的指针，是访问整条链表的唯一入口，必须有。</li>
  <li><strong>头结点</strong>：一个不存有效数据的附加节点，它的 next 指向首元结点。可有可无。</li>
  <li><strong>首元结点</strong>：真正存第一个元素的节点。</li>
</ul>
<div class="callout"><b>带头结点的好处：</b>插入 / 删除第一个位置时不需要特判头指针，代码统一成「找到前驱、改指针」。408 的算法题大多默认带头结点，答题时先说明你的假设。</div>
<h3>代价与收益</h3>
<div class="table-wrap">
  <table>
    <thead><tr><th>操作</th><th>顺序表</th><th>单链表</th><th>说明</th></tr></thead>
    <tbody>
      <tr><td>按下标访问</td><td><code>O(1)</code></td><td><code>O(n)</code></td><td>链表必须从头走</td></tr>
      <tr><td>按值查找</td><td><code>O(n)</code></td><td><code>O(n)</code></td><td>都要遍历，链表常数更大</td></tr>
      <tr><td>已知前驱插入</td><td><code>O(n)</code></td><td><code>O(1)</code></td><td>链表只改两个指针</td></tr>
      <tr><td>已知节点删除</td><td><code>O(n)</code></td><td><code>O(1)</code>（给前驱）</td><td>只给当前节点时可用「偷梁换柱」</td></tr>
      <tr><td>额外空间</td><td>可能有预留空闲区</td><td>每节点多一个指针</td><td>链表更灵活，但有指针开销</td></tr>
    </tbody>
  </table>
</div>
<p>注意「已知前驱」这个前提。如果只告诉你「删除值为 x 的节点」，还是要先 O(n) 找到它。面试里说「链表删除是 O(1)」时，要补上前提，否则容易被追问。</p>
<h3>建表的两种写法</h3>
<p><strong>头插法</strong>：每次把新节点插在头结点之后，建出来的链表与输入顺序<em>相反</em>。常用于「逆序」需求，也是反转链表的一种实现。<strong>尾插法</strong>：维护一个尾指针，按输入顺序追加，需要多一个 tail 指针。</p>
<p>408 常考「头插法建表后输出什么」，本质就是问你是否知道它会倒序。</p>
`},{type:"lab",id:"reverse"},{type:"section",id:"s2",title:"反转链表：三件套为什么有效",html:`
<p>反转的核心动作只有一句：<code>cur.next = prev</code>。但在改之前，必须先记住 <code>cur.next</code> 原来指向谁，否则后半条链就丢了。</p>
<pre style="background:var(--panel-hover);border:1px solid var(--line);border-radius:10px;padding:12px 14px;overflow:auto"><code>prev = None
cur = head
while cur:
    nxt = cur.next     # 1. 先保存后继
    cur.next = prev    # 2. 掉头
    prev = cur         # 3. prev 前进
    cur = nxt          # 4. cur 前进
return prev</code></pre>
<p>四步顺序不能交换：先改指针再保存后继，就会断链。</p>
<h3>循环不变式</h3>
<p>每一轮开始时，<code>prev</code> 指向「已经反转好的那一段」的头，<code>cur</code> 指向「尚未处理」的那一段的头。循环结束时 <code>cur</code> 为空，<code>prev</code> 就是新链表的头。</p>
<div class="callout warn"><b>边界：</b>空链表返回 None；只有一个节点时循环体执行一次后 prev 指向它，也正确。这两个情况不需要特判，但要在答题时说明「代码天然覆盖空表」。</div>
<h3>递归写法</h3>
<p>递归到最后一个节点，把它作为新头返回，然后在回溯时让 <code>head.next.next = head</code>、<code>head.next = None</code>。代码短，但空间是 <code>O(n)</code> 的递归栈；面试若要求 O(1) 空间，必须写迭代版。</p>
`},{type:"lab",id:"cycle"},{type:"section",id:"s3",title:"快慢指针：找中点、判环、求入环点",html:`
<p>两个指针同时从头出发，慢的一次走一步，快的一次走两步。这个简单设定能解决三类问题。</p>
<h3>1. 找中点</h3>
<p>快指针走到末尾时，慢指针恰好在中点。若节点数为偶数，慢指针停在「后半段的第一个」或「前半段的最后一个」，取决于快指针的终止条件，写代码时要明确自己要哪一个。</p>
<h3>2. 判断是否有环</h3>
<p>如果有环，快指针一定会在环里追上慢指针；如果无环，快指针先到达 null。复杂度 <code>O(n)</code> 时间、<code>O(1)</code> 空间——比用哈希集合记录访问过的节点更省空间。</p>
<h3>3. 求入环点（结论 + 推导）</h3>
<p>设头到入环点距离为 <code>a</code>，入环点到相遇点距离为 <code>b</code>，环长为 <code>L</code>。相遇时：</p>
<ul>
  <li>慢指针走了 <code>a + b</code>；</li>
  <li>快指针走了 <code>a + b + kL</code>（多绕了 k 圈）；</li>
  <li>快指针速度是慢的两倍，所以 <code>2(a + b) = a + b + kL</code>，化简得 <code>a = kL − b</code>。</li>
</ul>
<p>这意味着：<strong>从 head 出发走 a 步，与从相遇点出发绕环走 (kL−b) 步，会同时到达入环点</strong>。于是让一个指针回到 head，两个指针都每次走一步，再次相遇的位置就是入环点。</p>
<div class="callout exam"><b>408 考法：</b>除了判环，还会问「链表是否有环、环长、入环点」三连。答题时把上面的推导写出来，比只写代码得分高。</div>
<h3>其它快慢指针应用</h3>
<ul>
  <li>找倒数第 k 个节点：快指针先走 k 步，再一起走。</li>
  <li>删除倒数第 k 个：找到前驱后改指针，注意 k 等于表长时删的是头结点后的首元结点。</li>
  <li>判断回文链表：找中点 + 反转后半段 + 比较。</li>
</ul>
`},{type:"section",id:"s4",title:"408 链表算法题模板",html:`
<p>408 的链表大题通常要求「就地」完成，空间 O(1)，并且要写清思路。下面五个模板覆盖了绝大多数考法。</p>
<h3>1. 删除所有值为 x 的节点（带头结点）</h3>
<p>用 <code>p</code> 遍历、<code>pre</code> 记录前驱：若 <code>p->data == x</code>，则 <code>pre->next = p->next</code> 并释放 p；否则 <code>pre = p</code>。最后 <code>p</code> 前进。时间 O(n)。</p>
<h3>2. 头插法逆置</h3>
<p>摘下头结点，依次把原链表节点头插到它后面，最终得到逆序链表。比三指针反转更「408 风格」，空间 O(1)。</p>
<h3>3. 合并两个升序链表</h3>
<p>用尾指针 <code>tail</code> 串接较小的节点，最后把剩余段直接接上。时间 O(m+n)，空间 O(1)。这是归并排序链表版的基础。</p>
<h3>4. 找两个链表的公共节点</h3>
<p>先求长度差 d，长链表先走 d 步，再同步前进，第一个相同的节点就是公共起点。不要用「值相等」判断，要比指针。</p>
<h3>5. 删除有序表中的重复元素</h3>
<p>因为有序，重复元素一定相邻。一个指针遍历，遇到与上一个不同的就保留。时间 O(n)。</p>
<div class="callout exam"><b>答题结构：</b>① 说明链表是否带头结点；② 写思路与指针含义；③ 写代码；④ 写时间 / 空间复杂度；⑤ 处理空表与单节点。按这五步写，基本能拿满。</div>
`}],labs:{reverse:{id:"reverse",title:"单链表反转：三指针逐步掉头",desc:"观察 prev / cur / next 如何移动，以及每条 next 指针在哪一刻被改写。",inputs:[{key:"nums",label:"节点值",type:"text",value:"1, 2, 3, 4, 5",wide:!0}],randomize:()=>({nums:Array.from({length:5},()=>1+Math.floor(Math.random()*9)).join(", ")}),build:({nums:t})=>{const e=N(t,7),n=e.length,o=e.map((p,r)=>r<n-1?r+1:-1),s=[];let i=-1,l=0,d=0;const a=(p,r={})=>{const c=he(e,o,{head:r.head??0,labels:{prev:{index:i,text:"prev",color:"green"},cur:{index:l,text:"cur",color:"cyan"},next:{index:r.next,text:"next",color:"violet"}},states:e.map((m,u)=>u===l?"active":u===i?"done":"idle")});return S(p,[...q("反转单链表","金色箭头表示已经掉头的指针"),...c.els,y(36,330,"关键：先保存 cur.next，再改 cur.next，否则后半段会丢失。",{size:12,color:"muted"}),y(36,358,`已处理 ${d} 个节点`,{size:12,color:"amber",mono:!0})],{stats:{prev:i<0?"null":e[i],cur:l<0?"null":e[l]},codeLine:r.codeLine})};for(s.push(a("初始状态：prev = null，cur 指向头结点。准备开始逐节点掉头。",{codeLine:[2,3]}));l>=0;){const p=o[l];s.push(a(`先保存 next = ${p<0?"null":e[p]}，避免改指针后丢失后半段。`,{next:p,codeLine:[5]})),o[l]=i,d+=1,s.push(a(`cur.next 改为指向 prev（${i<0?"null":e[i]}），当前节点完成掉头。`,{next:p,codeLine:[6]})),i=l,l=p,s.push(a("prev 与 cur 同时前进一步，进入下一轮。",{codeLine:[7,8]}))}return s.push(a("cur 变成 null，循环结束。prev 指向原链表的尾结点，它就是新链表的头。",{head:i,codeLine:[9]})),s},code:`def reverse_list(head):
    prev = None
    cur = head
    while cur:
        nxt = cur.next      # 1. 保存后继，防止断链
        cur.next = prev     # 2. 掉头
        prev = cur          # 3. prev 前进
        cur = nxt           # 4. cur 前进
    return prev             # prev 就是新头`,note:"四行的顺序是死规定：保存后继 → 掉头 → 移动 prev → 移动 cur。任何一步提前都会出错。"},cycle:{id:"cycle",title:"快慢指针：判环与找入环点",desc:"指定尾节点回指的位置，观察 slow 与 fast 如何相遇；相遇后再用两个指针找入环点。",inputs:[{key:"nums",label:"节点值",type:"text",value:"3, 1, 4, 1, 5",wide:!0},{key:"entry",label:"尾节点指向下标（-1 = 无环）",type:"number",value:1,min:-1,max:6}],build:({nums:t,entry:e})=>{const n=N(t,7),o=n.length;let s=Number(e);Number.isFinite(s)||(s=-1),s>=o&&(s=o-1),s<-1&&(s=-1);const i=n.map((m,u)=>u<o-1?u+1:s),l=[];let d=0,a=0,p=0,r=-1;const c=(m,u={})=>{const f=he(n,i,{labels:{slow:{index:d,text:"slow",color:"cyan"},fast:{index:a,text:"fast",color:"violet"}},states:n.map((g,v)=>v===d&&v===a?"compare":v===d?"active":v===a?"pivot":"idle"),dashedLinks:s>=0?[o-1]:[]}),h=[...q("快慢指针 · "+(s>=0?`有环（尾 → 下标 ${s}）`:"无环"),"slow 每次 1 步，fast 每次 2 步"),...f.els,y(36,336,u.note||"每轮先比较，再移动。",{size:12.5,color:u.noteColor||"muted"}),y(36,364,`轮次 ${p}`,{size:12,color:"amber",mono:!0})];return r>=0&&(h.push(Y(f.centerX(r)-34,f.y-62,68,148,{color:"green",dashed:!0,radius:12,alpha:.9})),h.push(z(f.centerX(r),f.y+104,"相遇点",{color:"green",align:"center"}))),S(m,h,{stats:{slow:d>=0?n[d]:"null",fast:a>=0?n[a]:"null",轮次:p},codeLine:u.codeLine})};l.push(c(s>=0?`尾节点指回下标 ${s}，形成环。两个指针都从头出发。`:"尾节点指向 null，没有环。看看快指针如何先到达终点。",{codeLine:[2,3]}));for(let m=0;m<16;m+=1){if(a<0||i[a]<0){l.push(c("fast 走到 null（或它的 next 是 null），说明链表无环，结束。",{codeLine:[4],note:"无环时 fast 一定先到达终点。"}));break}if(d=i[d],a=i[i[a]],p+=1,d===a){r=d,l.push(c(`第 ${p} 轮后 slow 与 fast 在下标 ${d} 相遇，确认有环。`,{codeLine:[4,5],note:"相遇只说明有环，还不一定是入环点。",noteColor:"green"}));break}l.push(c(`第 ${p} 轮：slow 到 ${n[d]}，fast 到 ${n[a]}，尚未相遇，继续。`,{codeLine:[4,5]}))}if(r>=0){let m=0,u=r;l.push(S("结论：让 p1 回到 head，p2 留在相遇点，两者都每次走 1 步，再次相遇处就是入环点。",[...q("找入环点","依据 a = kL − b 的推导"),...he(n,i,{labels:{p1:{index:m,text:"p1",color:"cyan"},p2:{index:u,text:"p2",color:"violet"}},dashedLinks:[o-1]}).els,y(36,336,"p1 从 head 出发，p2 从相遇点出发。",{size:12.5,color:"muted"})],{codeLine:[7,8],stats:{p1:n[m],p2:n[u]}}));for(let f=0;f<12;f+=1)if(m=i[m],u=i[u],m===u){l.push(S(`p1 与 p2 在下标 ${m} 再次相遇，这里就是入环点。`,[...q("找入环点","依据 a = kL − b 的推导"),...he(n,i,{labels:{p1:{index:m,text:"入环点",color:"green"},p2:{index:u,text:"p2",color:"violet"}},states:n.map((h,g)=>g===m?"found":"idle"),dashedLinks:[o-1]}).els],{codeLine:[9],stats:{入环点:m}}));break}}return l},code:`def detect_cycle(head):
    slow = fast = head
    while fast and fast.next:
        slow = slow.next          # 每次 1 步
        fast = fast.next.next     # 每次 2 步
        if slow is fast:          # 相遇 → 有环
            p1, p2 = head, slow
            while p1 is not p2:   # 同速前进找入环点
                p1 = p1.next
                p2 = p2.next
            return p1             # 入环点
    return None                   # 无环`,note:"「先比较再移动」和「先移动再比较」都可以，但初始位置要一致；本动画从同一节点出发，所以先移动再比较。"}},codes:[{name:"Python",lang:"py",code:`class ListNode:
    def __init__(self, val=0, nxt=None):
        self.val = val
        self.next = nxt


def build_by_tail(values):
    """尾插法建表：保持输入顺序，O(n)"""
    dummy = ListNode()
    tail = dummy
    for v in values:
        tail.next = ListNode(v)
        tail = tail.next
    return dummy.next


def reverse_list(head):
    """迭代反转：时间 O(n)，空间 O(1)"""
    prev, cur = None, head
    while cur:
        nxt = cur.next
        cur.next = prev
        prev, cur = cur, nxt
    return prev


def middle_node(head):
    """快慢指针找中点（偶数个时返回后一个）"""
    slow = fast = head
    while fast and fast.next:
        slow = slow.next
        fast = fast.next.next
    return slow


def merge_two(a, b):
    """合并两个升序链表：时间 O(m+n)，空间 O(1)"""
    dummy = ListNode()
    tail = dummy
    while a and b:
        if a.val <= b.val:
            tail.next, a = a, a.next
        else:
            tail.next, b = b, b.next
        tail = tail.next
    tail.next = a or b
    return dummy.next


def has_cycle(head):
    slow = fast = head
    while fast and fast.next:
        slow = slow.next
        fast = fast.next.next
        if slow is fast:
            return True
    return False`},{name:"C 伪代码",lang:"c",code:`/* 408 风格：带头结点的单链表 */
typedef struct LNode {
    int data;
    struct LNode *next;
} LNode, *LinkList;

/* 头插法建表：输入顺序与链表顺序相反 */
void CreateListHead(LinkList L, int a[], int n) {
    for (int i = 0; i < n; i++) {
        LNode *s = (LNode *)malloc(sizeof(LNode));
        s->data = a[i];
        s->next = L->next;
        L->next = s;
    }
}

/* 就地逆置：把原节点依次头插到头结点之后 */
void ReverseList(LinkList L) {
    LNode *p = L->next, *q;
    L->next = NULL;
    while (p != NULL) {
        q = p->next;       /* 保存后继 */
        p->next = L->next; /* 头插 */
        L->next = p;
        p = q;
    }
}

/* 删除所有值为 x 的节点，pre 为前驱 */
void DeleteX(LinkList L, int x) {
    LNode *pre = L, *p = L->next;
    while (p != NULL) {
        if (p->data == x) {
            pre->next = p->next;
            free(p);
            p = pre->next;
        } else {
            pre = p;
            p = p->next;
        }
    }
}`}],complexity:{title:"单链表操作复杂度",rows:[["按下标 / 按值查找","O(n)","O(n)","O(1)","必须从头遍历"],["已知前驱插入","O(1)","O(1)","O(1)","只改两个指针"],["已知前驱删除","O(1)","O(1)","O(1)","只改一个指针"],["头插 / 尾插建表","O(n)","O(n)","O(1)","尾插需维护 tail"],["反转链表（迭代）","O(n)","O(n)","O(1)","三指针"],["快慢指针判环","O(n)","O(n)","O(1)","Floyd 算法"]]},exam:{points:["头插法建表得到逆序，尾插法保持顺序，年年考。","就地逆置、删除指定值、合并有序链表、找公共节点是算法设计题高频。","快慢指针判环与找入环点的推导要会写。","带头结点与不带头结点的代码差异，答题前先声明假设。","顺序表 vs 链表的对比（访问、插入删除、空间、缓存友好度）。"],pitfalls:["改指针前忘记保存后继，导致断链。","删除节点后忘记 free / 更新前驱。","把「已知前驱 O(1)」说成「链表删除一定 O(1)」。","双链表删除时忘记同时改前驱的 next 和后继的 prev。"]},interview:{points:["反转、合并、判环是链表三件套，必须能白板手写。","dummy 哨兵节点能消除头结点特判，写完主动提一句。","提到 O(1) 空间时要确保真的没申请额外容器。","复杂链表题先画图，再写代码，能显著降低出错率。"],problems:[{name:"反转链表",diff:"简单",url:"https://leetcode.cn/problems/reverse-linked-list/"},{name:"环形链表",diff:"简单",url:"https://leetcode.cn/problems/linked-list-cycle/"},{name:"环形链表 II",diff:"中等",url:"https://leetcode.cn/problems/linked-list-cycle-ii/"},{name:"合并两个有序链表",diff:"简单",url:"https://leetcode.cn/problems/merge-two-sorted-lists/"},{name:"删除链表的倒数第 N 个结点",diff:"中等",url:"https://leetcode.cn/problems/remove-nth-node-from-end-of-list/"}]},quiz:[{type:"concept",q:"带头结点的单链表为空时，头结点的 next 指向？",options:["头结点自己","null","首元结点","尾结点"],answer:1,explain:"空表的判定是 head->next == NULL。头结点始终存在，但不存有效数据，所以空表时它的 next 为空。"},{type:"trace",q:"用头插法依次插入 1、2、3，最终链表从头到尾是？",options:["1 → 2 → 3","3 → 2 → 1","2 → 1 → 3","3 → 1 → 2"],answer:1,explain:"头插法每次把新节点插在最前面，后插入的会在更前面，所以结果是 3 → 2 → 1，与输入顺序相反。"},{type:"code",q:"反转链表时，为什么必须先执行 nxt = cur.next？",options:["为了加快速度","因为改完 cur.next 后就找不到原来的后继了","为了让 prev 前进","避免死循环"],answer:1,explain:"cur.next = prev 会覆盖原来的后继指针，如果之前没保存，后半条链就再也访问不到，造成断链。"},{type:"trace",q:"链表 1→2→3→4→5，slow 每次 1 步、fast 每次 2 步，slow 最终停在哪里？",options:["2","3","4","5"],answer:1,explain:"fast 依次经过 3、5，此时 fast.next 为空，循环结束，slow 在 3，即中间节点。"},{type:"concept",q:"判断链表有环，快慢指针相比哈希集合的优势是？",options:["时间更快","空间 O(1)","能直接求出环长","不需要遍历"],answer:1,explain:"两者都是 O(n) 时间；哈希集合需要 O(n) 额外空间记录访问过的节点，而快慢指针只用两个指针，空间 O(1)。"},{type:"concept",q:"快慢指针相遇后，如何求入环点？",options:["相遇点就是入环点","一个指针回到 head，两者同速前进，再次相遇处","fast 再走一圈","无法求出"],answer:1,explain:"由 2(a+b) = a+b+kL 得 a = kL−b。一个指针从 head 走 a 步，另一个从相遇点走 kL−b 步，都会到达入环点，因此同速前进再次相遇处即入环点。"},{type:"concept",q:"单链表在「已知前驱节点」的情况下插入一个节点，时间复杂度是？",options:["O(1)","O(log n)","O(n)","O(n²)"],answer:0,explain:"只需修改前驱的 next 和新节点的 next 两个指针，与链表长度无关，所以是 O(1)。但找这个前驱本身通常是 O(n)。"},{type:"trace",q:"链表 1→2→3，删除值为 2 的节点后，1 的 next 指向？",options:["null","2","3","1"],answer:2,explain:"删除节点 2 就是让 1 的 next 指向 2 的 next，即节点 3，然后把节点 2 释放。"},{type:"concept",q:"与顺序表相比，链表最大的劣势是？",options:["插入删除慢","不能随机访问，且指针有额外空间开销","不能存储字符串","长度不能变化"],answer:1,explain:"链表访问第 i 个元素必须从头走，O(n)；每个节点还要额外存指针。插入删除快、长度灵活是它的优势。"},{type:"concept",q:"找链表倒数第 k 个节点，快慢指针的正确做法是？",options:["快指针先走 k 步，再一起走","慢指针先走 k 步","两个指针都先走 k 步","快指针走 k 步后停止"],answer:0,explain:"快指针先走 k 步，然后快慢同时走。快指针到 null 时，慢指针正好在倒数第 k 个位置。"}],resources:Q("hello","visualgo","usfca","leetcode150","zju")},Qt=/[\s,，、]+/,Rt={id:"ch03",slug:"stack-queue",num:3,title:"栈与队列",subtitle:"一个后进先出，一个先进先出，却是无数算法的骨架",level:2,minutes:65,tags:["408 必考","面试高频","单调栈"],lead:"栈和队列本身很简单，难的是「什么时候该用它们」。括号匹配、表达式求值、函数调用、撤销、BFS、滑动窗口最大值、单调栈——这些看起来毫无关系的场景，背后都是同一个受限的线性表。这一章把两种结构的实现、循环队列的判空判满、以及单调栈模板一次讲清。",goals:["写出顺序栈 / 链栈的 push、pop、top，并说明复杂度","推导循环队列的队空、队满条件与元素个数公式","用栈解决括号匹配，并说明为什么必须用栈","掌握单调栈模板，能求「下一个更大元素」"],blocks:[{type:"section",id:"s1",title:"栈：只允许在一端操作",html:`
<p>栈是<strong>后进先出</strong>（LIFO）的线性表，只允许在栈顶插入和删除。用数组实现时，栈底固定在 0，栈顶指针 <code>top</code> 指向当前栈顶元素：</p>
<ul>
  <li><strong>入栈</strong>：<code>top += 1; data[top] = x</code>，先判栈满。</li>
  <li><strong>出栈</strong>：<code>x = data[top]; top -= 1</code>，先判栈空。</li>
  <li>时间复杂度均为 <code>O(1)</code>，空间 <code>O(n)</code>。</li>
</ul>
<div class="callout warn"><b>408 细节：</b>教材里 top 有两种约定——指向栈顶元素，或指向栈顶的下一个空位。读题时先看初始化是 <code>top = -1</code> 还是 <code>top = 0</code>，两种写法的入栈 / 出栈语句不同，选择题经常靠这个挖坑。</div>
<h3>为什么括号匹配必须用栈</h3>
<p>括号是「最近未匹配」优先：遇到右括号时，要配对的是<em>离它最近</em>的那个左括号。这与栈的后进先出一一对应。用队列会先弹出最早的左括号，显然错误。</p>
<h3>栈的其它经典用途</h3>
<ul>
  <li><strong>表达式求值</strong>：中缀转后缀（调度场算法），再用栈计算后缀表达式。</li>
  <li><strong>函数调用</strong>：每层调用压入一个栈帧，保存返回地址与局部变量；递归深度过大就会栈溢出。</li>
  <li><strong>撤销 / 后退</strong>：浏览器历史、编辑器的 undo 栈。</li>
  <li><strong>DFS</strong>：把递归改成显式栈，就是非递归的深度优先遍历。</li>
</ul>
`},{type:"lab",id:"bracket"},{type:"section",id:"s2",title:"队列与循环队列：408 的判空判满",html:`
<p>队列是<strong>先进先出</strong>（FIFO）的线性表，一端进（队尾 rear）、一端出（队头 front）。用普通数组实现时，随着出队，front 不断后移，前面会留下无法利用的空洞，这就是<strong>假溢出</strong>。解决办法是把数组看成环，让下标取模回绕。</p>
<h3>循环队列的三个公式</h3>
<p>约定：<code>front</code> 指向队头元素，<code>rear</code> 指向队尾元素的<em>下一个</em>位置，数组容量为 <code>MaxSize</code>。为了区分队空与队满，<strong>牺牲一个存储单元</strong>：</p>
<div class="table-wrap">
  <table>
    <thead><tr><th>状态</th><th>条件</th><th>元素个数</th></tr></thead>
    <tbody>
      <tr><td>队空</td><td><code>front == rear</code></td><td>0</td></tr>
      <tr><td>队满</td><td><code>(rear + 1) % MaxSize == front</code></td><td>MaxSize − 1</td></tr>
      <tr><td>元素个数</td><td>—</td><td><code>(rear − front + MaxSize) % MaxSize</code></td></tr>
      <tr><td>入队</td><td>队未满</td><td><code>data[rear] = x; rear = (rear + 1) % MaxSize</code></td></tr>
      <tr><td>出队</td><td>队非空</td><td><code>x = data[front]; front = (front + 1) % MaxSize</code></td></tr>
    </tbody>
  </table>
</div>
<p>如果不牺牲单元，也可以用<strong>计数器 size</strong> 或<strong>标志位 tag</strong> 区分空与满：<code>size == 0</code> 为空，<code>size == MaxSize</code> 为满。408 两种写法都考过，看到题目给了哪个变量就按哪个来。</p>
<div class="callout exam"><b>必背：</b>元素个数公式 <code>(rear − front + MaxSize) % MaxSize</code>。选择题经常给 front、rear 与 MaxSize 让你算元素个数，或者判断队满。</div>
<h3>队列的经典用途</h3>
<ul>
  <li><strong>BFS</strong>：按层扩展，保证无权图最短路。</li>
  <li><strong>滑动窗口最大值</strong>：单调队列，O(n)。</li>
  <li><strong>任务调度 / 缓冲区</strong>：生产者消费者、打印队列。</li>
</ul>
`},{type:"lab",id:"queue"},{type:"section",id:"s3",title:"单调栈：用栈维护「下一个更大」",html:`
<p>问题：给数组，求每个元素右边第一个比它大的数。暴力 O(n²)。单调栈能做到 O(n)。</p>
<p>做法：维护一个<strong>从栈底到栈顶单调递减</strong>的栈，存下标。遍历每个元素 x：</p>
<ul>
  <li>只要栈顶元素小于 x，说明 x 就是栈顶元素的「下一个更大元素」，弹出并记录答案。</li>
  <li>然后把 x 入栈。</li>
</ul>
<p>每个元素最多入栈一次、出栈一次，所以总复杂度 <code>O(n)</code>。栈里存的是「还没找到答案的元素」，天然保持了「越靠右、越小」的顺序。</p>
<h3>什么时候用单调栈</h3>
<ul>
  <li>下一个更大 / 更小元素、每日温度、接雨水、柱状图中最大矩形。</li>
  <li>关键是判断「弹出时机」：求下一个更大用递减栈，求下一个更小用递增栈。</li>
</ul>
<div class="callout"><b>记忆法：</b>「新人比栈顶强，栈顶就出局」。求更大时，新元素大于栈顶就弹出；求更小时，新元素小于栈顶就弹出。</div>
<h3>用两个栈实现队列</h3>
<p>入队压入 in 栈；出队时若 out 栈为空，就把 in 栈全部倒入 out 栈，再弹出。每个元素最多被倒一次，均摊 O(1)。这是面试高频的「结构转换」题，考的是你对两种结构顺序关系的理解。</p>
`},{type:"section",id:"s4",title:"408 考点与易错点",html:`
<h3>必须会手算的题型</h3>
<ul>
  <li><strong>入栈 / 出栈序列合法性</strong>：给入栈顺序 1..n，判断某个输出序列是否可能。用模拟法：按输出序列依次匹配，不匹配就继续入栈，栈顶匹配则弹出。</li>
  <li><strong>循环队列元素个数</strong>：套公式 <code>(rear − front + MaxSize) % MaxSize</code>。</li>
  <li><strong>中缀转后缀</strong>：运算符优先级 + 栈；遇到右括号弹出到左括号。</li>
  <li><strong>后缀表达式求值</strong>：遇数字入栈，遇运算符弹出两个数计算后压回。</li>
</ul>
<h3>易错清单</h3>
<ul>
  <li>栈空时仍执行 pop，或栈满时仍 push。</li>
  <li>循环队列判满条件写成 <code>rear == front</code>，与队空混淆。</li>
  <li>误以为「栈只能顺序存储」；栈也可以用链表实现（链栈），插入删除都在表头。</li>
  <li>把队列的「假溢出」当成真正的空间不足。</li>
</ul>
<div class="callout exam"><b>答题技巧：</b>序列合法性题不要凭感觉，直接在草稿纸上模拟栈的变化。每次只做两个选择：继续入栈，或弹出栈顶。模拟到输出序列结束且栈空，就合法。</div>
`}],labs:{bracket:{id:"bracket",title:"括号匹配：栈的最近匹配",desc:"逐字符扫描，左括号入栈，右括号与栈顶比对。看栈如何保证「最近未匹配优先」。",inputs:[{key:"expr",label:"括号串",type:"text",value:"{[()()]}",wide:!0}],randomize:()=>{const t=["()","[]","{}","([)]","{[()]}","((()))","([{}])","(()"];return{expr:t[Math.floor(Math.random()*t.length)]}},build:({expr:t})=>{const e=String(t||"").slice(0,14);if(!e.length)throw new Error("请输入括号串");const n=e.split(""),o={")":"(","]":"[","}":"{"},s=[],i=[];let l=!0;const d=Math.min(46,(B-160)/n.length),a=(B-(n.length*(d+4)-4))/2,p=400,r=440,c=(m,u,f={})=>{const h=[...q("括号匹配 · 栈",`扫描位置 ${u<0?"未开始":u}，栈内元素从下到上`)];return n.forEach((g,v)=>{h.push(ne(a+v*(d+4),130,g,{w:d,h:46,state:v===u?f.bad?"compare":"active":v<u?"done":"idle",size:17})),h.push(y(a+v*(d+4)+d/2,190,v,{size:9.5,color:"muted",align:"center",mono:!0}))}),h.push(y(200,264,"栈底",{size:10.5,color:"muted",mono:!0,align:"right"})),h.push(y(200,420,"栈顶方向 ↑",{size:10.5,color:"muted",mono:!0,align:"right"})),h.push(C(210,250,210,450,{color:"line",dashed:!0})),s.forEach((g,v)=>{h.push(ne(p,r-(v+1)*50,g,{w:86,h:44,state:f.topIndex===v?"compare":"done",size:18}))}),s.length||h.push(y(p+43,r-25,"空栈",{size:12,color:"muted",align:"center"})),h.push(z(680,130,l?"当前状态：继续扫描":"当前状态：匹配失败",{color:l?"cyan":"rose",size:11}),y(680,170,`栈深：${s.length}`,{size:12.5,color:"amber",mono:!0}),y(680,198,"规则：左括号入栈；",{size:11.5,color:"muted"}),y(680,218,"右括号必须与栈顶配对。",{size:11.5,color:"muted"})),S(m,h,{stats:{位置:u<0?"-":u,栈深:s.length},codeLine:f.codeLine})};i.push(c("开始：栈为空，从左到右扫描每个字符。",-1,{codeLine:[2,3]}));for(let m=0;m<n.length&&l;m+=1){const u=n[m];if(o[u]===void 0)s.push(u),i.push(c(`遇到左括号 "${u}"，压入栈顶。`,m,{codeLine:[4,5]}));else{const f=s[s.length-1];!s.length||f!==o[u]?(l=!1,i.push(c(`遇到右括号 "${u}"，期望栈顶是 "${o[u]}"，实际是 ${s.length?`"${f}"`:"空栈"}，匹配失败。`,m,{bad:!0,codeLine:[6,7],topIndex:s.length-1}))):(i.push(c(`遇到右括号 "${u}"，与栈顶 "${f}" 配对成功，弹出栈顶。`,m,{codeLine:[8,9],topIndex:s.length-1})),s.pop())}}return l&&(s.length===0?i.push(c("扫描结束且栈为空：所有括号都正确配对，返回 true。",n.length-1,{codeLine:[10]})):i.push(c(`扫描结束但栈里还剩 ${s.length} 个左括号没有配对，返回 false。`,n.length-1,{bad:!0,codeLine:[10]}))),i},code:`def is_valid(s):
    pairs = {')': '(', ']': '[', '}': '{'}
    stack = []
    for ch in s:
        if ch in '([{':
            stack.append(ch)           # 左括号入栈
        else:
            if not stack or stack[-1] != pairs[ch]:
                return False           # 栈空或配对失败
            stack.pop()                # 配对成功，弹出
    return len(stack) == 0             # 左括号必须全部配对`,note:"用队列会先弹出最早的左括号，违反「最近匹配」；用栈才能保证右括号只和最近的左括号配对。"},queue:{id:"queue",title:"循环队列：判空、判满与回绕",desc:"正数表示入队，减号表示出队。观察 front / rear 如何在环上回绕，以及队空队满的判定。",inputs:[{key:"cap",label:"数组容量 MaxSize",type:"number",value:6,min:3,max:8},{key:"ops",label:"操作序列（数字=入队，- =出队）",type:"text",value:"1, 2, 3, - , 4, 5, - , 6, 7",wide:!0}],build:({cap:t,ops:e})=>{const n=Math.max(3,Math.min(8,Number(t)||6)),o=String(e).split(Qt).filter(Boolean);if(!o.length)throw new Error("请输入操作序列");if(o.length>14)throw new Error("操作不要超过 14 个");const s=new Array(n).fill(null);let i=0,l=0;const d=[],a={x:500,y:274},p=152,r=52,c=u=>{const f=-Math.PI/2+u*2*Math.PI/n;return{x:a.x+p*Math.cos(f)-r/2,y:a.y+p*Math.sin(f)-r/2}},m=(u,f=-1,h={})=>{const g=[...q("循环队列",`容量 ${n}，最多存 ${n-1} 个元素（牺牲一个单元区分空满）`)];g.push({t:"circle",cx:a.x,cy:a.y,r:p+34,stroke:"line",fill:"transparent",label:"",size:1}),g.push(y(a.x,a.y-34,"元素个数",{size:10.5,color:"muted",align:"center"})),g.push(y(a.x,a.y-4,`${(l-i+n)%n}`,{size:30,color:"cyan",align:"center",mono:!0,bold:!0})),g.push(y(a.x,a.y+28,`(rear − front + ${n}) % ${n}`,{size:11,color:"muted",align:"center",mono:!0}));for(let O=0;O<n;O+=1){const k=c(O),L=s[O],$=O===i,j=O===l;g.push(ne(k.x,k.y,L===null?"":L,{w:r,h:r,state:O===f?h.bad?"compare":"active":L!==null?"done":"idle",size:17})),g.push(y(k.x+r/2,k.y+r+18,O,{size:9.5,color:"muted",align:"center",mono:!0})),$&&g.push(z(k.x+r/2,k.y-14,"front",{color:"cyan",align:"center",size:10})),j&&g.push(z(k.x+r/2,k.y+r+40,"rear",{color:"violet",align:"center",size:10}))}const v=i===l,w=(l+1)%n===i;return g.push(z(60,110,v?"队空：front == rear":w?"队满：(rear+1) % m == front":"状态：可读可写",{color:v||w?"amber":"green",size:11}),y(60,148,`front = ${i}`,{size:12,color:"cyan",mono:!0}),y(60,172,`rear = ${l}`,{size:12,color:"violet",mono:!0})),S(u,g,{stats:{front:i,rear:l,个数:(l-i+n)%n,操作:h.op||"-"},codeLine:h.codeLine})};return d.push(m("初始：front == rear == 0，队空。注意队满时也会 front == rear，所以要牺牲一个单元。",-1,{codeLine:[4,5]})),o.forEach(u=>{if(u==="-"||u==="−")if(i===l)d.push(m("出队失败：front == rear，队空。",i,{bad:!0,op:"出队",codeLine:[11,12]}));else{const f=s[i];s[i]=null;const h=i;i=(i+1)%n,d.push(m(`出队：取出 data[${h}] = ${f}，front 后移并取模回绕到 ${i}。`,h,{op:`出队 ${f}`,codeLine:[13,14,15]}))}else{const f=Number(u);if(!Number.isFinite(f))return;if((l+1)%n===i)d.push(m(`入队 ${f} 失败：队满，(rear+1) % m == front。容量 m 只能存 m−1 个元素。`,l,{bad:!0,op:"入队",codeLine:[6,7]}));else{const h=l;s[l]=f,l=(l+1)%n,d.push(m(`入队 ${f}：写入 data[${h}]，rear 后移并回绕到 ${l}。`,h,{op:`入队 ${f}`,codeLine:[8,9]}))}}}),d.push(m(`操作结束：共 ${(l-i+n)%n} 个元素。元素个数 = (rear − front + m) % m。`,-1,{codeLine:[16]})),d},code:`class CircularQueue:
    def __init__(self, m):
        self.m = m
        self.data = [None] * m
        self.front = 0        # 队头元素
        self.rear = 0         # 队尾的下一个空位

    def enqueue(self, x):
        if (self.rear + 1) % self.m == self.front:
            return False                    # 队满
        self.data[self.rear] = x
        self.rear = (self.rear + 1) % self.m
        return True

    def dequeue(self):
        if self.front == self.rear:
            return None                     # 队空
        x = self.data[self.front]
        self.data[self.front] = None
        self.front = (self.front + 1) % self.m
        return x

    def size(self):
        return (self.rear - self.front + self.m) % self.m`,note:"牺牲一个单元后，容量为 m 的数组最多存 m−1 个元素。如果不牺牲单元，就要额外维护 size 或 tag。"}},codes:[{name:"Python",lang:"py",code:`def is_valid(s):
    """括号匹配：时间 O(n)，空间 O(n)"""
    pairs = {')': '(', ']': '[', '}': '{'}
    stack = []
    for ch in s:
        if ch in '([{':
            stack.append(ch)
        else:
            if not stack or stack[-1] != pairs[ch]:
                return False
            stack.pop()
    return not stack


def next_greater(nums):
    """下一个更大元素：单调栈 O(n)"""
    n = len(nums)
    res = [-1] * n
    stack = []                     # 存下标，栈内从底到顶递减
    for i, x in enumerate(nums):
        while stack and nums[stack[-1]] < x:
            res[stack.pop()] = x
        stack.append(i)
    return res


class MyQueue:
    """用两个栈实现队列，均摊 O(1)"""
    def __init__(self):
        self.in_stack = []
        self.out_stack = []

    def push(self, x):
        self.in_stack.append(x)

    def pop(self):
        if not self.out_stack:
            while self.in_stack:
                self.out_stack.append(self.in_stack.pop())
        return self.out_stack.pop()

    def peek(self):
        if not self.out_stack:
            while self.in_stack:
                self.out_stack.append(self.in_stack.pop())
        return self.out_stack[-1]`},{name:"C 伪代码",lang:"c",code:`/* 顺序栈：top 指向栈顶元素，初始为 -1 */
typedef struct {
    int data[MaxSize];
    int top;
} SqStack;

bool Push(SqStack *S, int x) {
    if (S->top == MaxSize - 1) return false;   /* 栈满 */
    S->data[++S->top] = x;
    return true;
}

bool Pop(SqStack *S, int *x) {
    if (S->top == -1) return false;            /* 栈空 */
    *x = S->data[S->top--];
    return true;
}

/* 循环队列：牺牲一个单元 */
typedef struct {
    int data[MaxSize];
    int front, rear;
} SqQueue;

bool EnQueue(SqQueue *Q, int x) {
    if ((Q->rear + 1) % MaxSize == Q->front) return false;
    Q->data[Q->rear] = x;
    Q->rear = (Q->rear + 1) % MaxSize;
    return true;
}

bool DeQueue(SqQueue *Q, int *x) {
    if (Q->front == Q->rear) return false;
    *x = Q->data[Q->front];
    Q->front = (Q->front + 1) % MaxSize;
    return true;
}

int QueueLength(SqQueue Q) {
    return (Q.rear - Q.front + MaxSize) % MaxSize;
}`}],complexity:{title:"栈 / 队列操作复杂度",rows:[["顺序栈 push / pop","O(1)","O(1)","O(1)","只改 top"],["链栈 push / pop","O(1)","O(1)","O(1)","在表头操作"],["循环队列入队 / 出队","O(1)","O(1)","O(1)","下标取模回绕"],["括号匹配","O(n)","O(n)","O(n)","栈深最多 n"],["下一个更大元素（单调栈）","O(n)","O(n)","O(n)","每元素进出栈各一次"],["两个栈实现队列","均摊 O(1)","O(n) 单次倒栈","O(n)","每个元素最多倒一次"]]},exam:{points:["循环队列判空、判满、元素个数三个公式，几乎每年都考。","入栈 / 出栈序列合法性判断，必须会模拟。","中缀转后缀、后缀表达式求值的手工计算。","栈与队列在树的遍历、图的 BFS / DFS 中的作用。","共享栈、链栈的边界条件与 top 约定。"],pitfalls:["把队满条件写成 front == rear。","忘记「牺牲一个单元」，导致容量算错。","括号匹配遇到右括号时未先判空栈。","中缀转后缀时把括号也输出到结果里。"]},interview:{points:["单调栈是面试高频，模板要能默写并解释均摊 O(n)。","「用两个栈实现队列」「用两个队列实现栈」是结构转换经典题。","最小栈：辅助栈同步记录当前最小值，O(1) 取 min。","提到栈时补一句「递归本质上就是系统栈」，能体现理解深度。"],problems:[{name:"有效的括号",diff:"简单",url:"https://leetcode.cn/problems/valid-parentheses/"},{name:"每日温度",diff:"中等",url:"https://leetcode.cn/problems/daily-temperatures/"},{name:"用栈实现队列",diff:"简单",url:"https://leetcode.cn/problems/implement-queue-using-stacks/"},{name:"最小栈",diff:"中等",url:"https://leetcode.cn/problems/min-stack/"},{name:"滑动窗口最大值",diff:"困难",url:"https://leetcode.cn/problems/sliding-window-maximum/"}]},quiz:[{type:"concept",q:"栈的操作特点是？",options:["先进先出","后进先出","随机存取","双端进出"],answer:1,explain:"栈只允许在栈顶插入和删除，最后压入的元素最先弹出，即 LIFO（后进先出）。"},{type:"trace",q:"依次入栈 1、2、3，再连续出栈两次，得到的序列是？",options:["1, 2","2, 3","3, 2","3, 1"],answer:2,explain:"入栈后栈顶是 3，第一次出栈得 3，第二次得 2。栈的输出顺序与输入顺序相反。"},{type:"concept",q:"循环队列中，判断队满的条件（牺牲一个单元）是？",options:["front == rear","(rear + 1) % MaxSize == front","rear == MaxSize","front == 0"],answer:1,explain:"front == rear 是队空。为了区分，队满时 rear 的下一个位置就是 front，即 (rear + 1) % MaxSize == front。"},{type:"trace",q:"循环队列 MaxSize = 8，front = 5，rear = 2，当前元素个数是？",options:["3","5","6","7"],answer:1,explain:"(rear − front + MaxSize) % MaxSize = (2 − 5 + 8) % 8 = 5，共 5 个元素。"},{type:"concept",q:"括号匹配必须使用栈，而不是队列，原因是？",options:["栈更快","右括号需要与最近的未匹配左括号配对","队列不能存字符","栈可以随机访问"],answer:1,explain:"括号匹配遵循「最近未匹配优先」，正好对应栈的后进先出。队列会先弹出最早的左括号，顺序错误。"},{type:"trace",q:'括号串 "([)]" 的匹配结果是？',options:["合法",'不合法，因为 "(" 与 "]" 交叉',"合法但有多余括号","无法判断"],answer:1,explain:'扫描到 ")" 时，栈顶是 "["，与期望的 "(" 不符，立即判定不合法。这是典型的交叉错误。'},{type:"concept",q:"单调栈求「下一个更大元素」的时间复杂度是？",options:["O(n)","O(n log n)","O(n²)","O(log n)"],answer:0,explain:"每个元素最多入栈一次、出栈一次，总操作次数不超过 2n，因此是 O(n)。"},{type:"concept",q:"用两个栈实现队列，出队操作的单次最坏复杂度是？",options:["O(1)","O(log n)","O(n)","O(n²)"],answer:2,explain:"当 out 栈为空时，需要把 in 栈的 n 个元素全部倒入，单次 O(n)；但每个元素最多倒一次，所以均摊 O(1)。"},{type:"concept",q:"递归调用之所以可能「栈溢出」，是因为？",options:["递归函数写得太长","每层调用都要占用系统调用栈空间","递归不能用循环实现","栈是先进先出的"],answer:1,explain:"每层递归都会压入一个栈帧保存返回地址与局部变量，递归深度过大时栈空间耗尽，就是栈溢出。"},{type:"code",q:`下面代码执行后，队列中的元素（从队头到队尾）是？

 q = deque()
 for x in [1, 2, 3]:
     q.append(x)
 q.popleft()
 q.append(4)`,options:["1, 2, 3, 4","2, 3, 4","2, 3","3, 4"],answer:1,explain:"依次入队 1、2、3；popleft 弹出队头 1；再入队 4，队列变为 2、3、4。队列是先进先出，所以新元素只能排在队尾。"}],resources:Q("hello","visualgo","usfca","leetcode150","zju")},Gt={id:"ch04",slug:"hash",num:4,title:"哈希表",subtitle:"用空间换时间，把查找从 O(n) 压到平均 O(1)",level:2,minutes:65,tags:["408 查找","面试高频","O(1)"],lead:"哈希表的想法很直接：不比较，直接算。用一个哈希函数把键映射到数组下标，理想情况下一次就能定位。难点全在「冲突」——不同的键算出了同一个位置。这一章讲清哈希函数、拉链法与开放定址、装填因子、平均查找长度，以及面试里最常见的「用哈希把 O(n²) 降成 O(n)」。",goals:["写出除留余数法哈希函数，解释表长为什么常取质数","说清拉链法与线性探测的区别、优缺点","手算成功 / 失败平均查找长度 ASL","在题目里识别「可以用哈希换时间」的信号"],blocks:[{type:"section",id:"s1",title:"哈希函数与冲突：把键变成下标",html:`
<p>哈希表用一个函数 <code>h(key)</code> 把键映射到 <code>[0, m−1]</code> 的槽位，理想情况下查找、插入、删除都是 <code>O(1)</code>。但不同键可能映射到同一槽位，这叫<strong>冲突</strong>。冲突无法彻底避免，只能设计得让它尽量少、并准备好处理办法。</p>
<h3>常见哈希函数</h3>
<ul>
  <li><strong>除留余数法</strong>：<code>h(k) = k % m</code>。最常用。表长 m 通常取<em>质数</em>，且不要让 m 含有小质因子（如 2、3），否则规律性强的键会集中冲突。</li>
  <li><strong>直接定址法</strong>：<code>h(k) = a·k + b</code>。无冲突，但要求键的范围不大，否则浪费空间。</li>
  <li><strong>平方取中法</strong>：把键平方后取中间几位，分布更均匀。</li>
  <li><strong>数字分析法</strong>：分析键的各位分布，选分布均匀的几位作为地址。</li>
</ul>
<h3>装填因子 α</h3>
<p><code>α = 表中记录数 n / 表长 m</code>。α 越大，冲突越多，查找越慢；α 越小，空间浪费越多。工程上通常把 α 控制在 0.75 以下，超过就扩容并<strong>重新哈希</strong>（rehash）。</p>
<div class="callout"><b>关键认知：</b>哈希表的 O(1) 是<strong>平均</strong>复杂度，不是最坏。最坏情况下所有键都冲突，退化成链表，查找 O(n)。面试说「哈希表 O(1)」时，补一句「平均」更严谨。</div>
<h3>两种冲突处理</h3>
<div class="table-wrap">
  <table>
    <thead><tr><th>方式</th><th>做法</th><th>优点</th><th>缺点</th></tr></thead>
    <tbody>
      <tr><td>拉链法</td><td>每个槽位挂一条链表 / 红黑树</td><td>删除简单，α 可以大于 1，冲突多也不崩</td><td>有指针开销，缓存不友好</td></tr>
      <tr><td>开放定址（线性探测）</td><td>冲突了就往后找空位</td><td>无指针，空间紧凑，缓存友好</td><td>容易「堆积」，删除要打标记，α 必须小于 1</td></tr>
      <tr><td>开放定址（平方探测）</td><td>按 1²、−1²、2²、−2²… 跳</td><td>减轻堆积</td><td>不一定能探测到所有槽位</td></tr>
    </tbody>
  </table>
</div>
<p>Java 的 HashMap 在链表长度超过 8 且表长足够时会把链表转成红黑树，把最坏情况从 O(n) 降到 O(log n)，这是「拉链法 + 树化」的工程优化。</p>
`},{type:"lab",id:"chain"},{type:"section",id:"s2",title:"平均查找长度 ASL：408 必考的计算",html:`
<p>ASL（Average Search Length）是查找过程中<strong>平均比较次数</strong>，分成功与失败两种。408 几乎每年都有一道哈希表 ASL 的小题。</p>
<h3>拉链法</h3>
<p>成功 ASL = 每个元素在它所在链中的位置之和 ÷ 元素个数。例如表长 7，插入后三条链长度分别为 3、2、1：</p>
<p style="text-align:center"><code>ASL成功 = (1+2+3 + 1+2 + 1) / 6 = 10/6 ≈ 1.67</code></p>
<p>注意：链表中第 1 个节点的查找长度是 1，第 2 个是 2，依此类推。所以「头插法」会让后插入的元素更靠前、查找更短，但计算时按最终结构算，不看插入顺序。</p>
<h3>线性探测</h3>
<p>记录每个关键字实际存放的位置，成功 ASL 按「从哈希地址开始探测了几次」计算；失败 ASL 则从每个可能的哈希地址出发，数到第一个空位为止，再对表长求平均。</p>
<div class="table-wrap">
  <table>
    <thead><tr><th>下标</th><th>0</th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th><th>6</th></tr></thead>
    <tbody>
      <tr><td>关键字</td><td>7</td><td>14</td><td></td><td>21</td><td>28</td><td></td><td>35</td></tr>
      <tr><td>探测次数</td><td>1</td><td>1</td><td>—</td><td>2</td><td>3</td><td>—</td><td>3</td></tr>
    </tbody>
  </table>
</div>
<p>若 <code>h(k)=k%7</code>，则成功 ASL = (1+1+2+3+3)/5 = 2。失败 ASL 要从 0..6 每个地址出发数到空位：地址 0 探 1 次到 1 空？不，1 有元素…依次类推，最后除以 7。计算时不要漏掉「空位本身也算一次比较」。</p>
<div class="callout exam"><b>408 技巧：</b>先画出最终的哈希表结构，再逐个元素数「第几次比较找到」。失败 ASL 的分子是「从每个哈希地址出发，到遇到空位为止的探测次数之和」，分母是表长（不是元素个数）。</div>
<h3>查找效率小结</h3>
<ul>
  <li>哈希表查找效率取决于<strong>哈希函数、冲突处理方法、装填因子</strong>，与元素总数 n 没有直接的线性关系。</li>
  <li>拉链法 α 可以大于 1；开放定址法必须 α &lt; 1。</li>
  <li>哈希表不适合范围查询与有序遍历——它只擅长「精确命中」。</li>
</ul>
`},{type:"section",id:"s3",title:"工程用法：哈希表真正解决的问题",html:`
<p>面试里哈希表很少单独考实现，更多是作为<strong>「把查找变成 O(1)」的工具</strong>出现。看到下面这些信号，就应该想到哈希：</p>
<ul>
  <li>需要判断「某个值是否出现过」→ 集合。</li>
  <li>需要记录「某个值出现了几次」→ 计数映射。</li>
  <li>需要找「与当前值配对的另一个值」→ 边遍历边存，查 complement。</li>
  <li>需要按 key 快速取 value（缓存、索引）→ 字典。</li>
</ul>
<h3>经典：两数之和</h3>
<p>暴力枚举所有数对是 O(n²)。换一个角度：遍历到 <code>x</code> 时，只需要知道 <code>target − x</code> 之前有没有出现过。用哈希表存「值 → 下标」，一次遍历即可，O(n) 时间、O(n) 空间。</p>
<h3>Python 里的哈希结构</h3>
<ul>
  <li><code>dict</code>：键值映射，平均 O(1) 增删改查，保持插入顺序。</li>
  <li><code>set</code>：只有键的哈希表，用于去重与存在性判断。</li>
  <li><code>collections.Counter</code>：计数器，统计频次。</li>
  <li><code>collections.defaultdict</code>：带默认值的字典，避免 KeyError。</li>
</ul>
<div class="callout warn"><b>注意：</b>可变对象（list、dict）不能作为 dict 的键，因为哈希值会变。键必须是可哈希的（int、str、tuple 等）。</div>
<h3>什么时候不该用哈希</h3>
<p>如果题目要求 O(1) 额外空间，或者需要有序输出、范围查询，哈希就不合适。此时考虑排序 + 双指针、原地标记、位运算等方案。</p>
`},{type:"lab",id:"twosum"},{type:"section",id:"s4",title:"408 考点与答题模板",html:`
<h3>高频考法</h3>
<ul>
  <li>给定关键字序列、表长与哈希函数，画出拉链法 / 线性探测后的表。</li>
  <li>计算成功 ASL 与失败 ASL。</li>
  <li>判断装填因子、表长选择对冲突的影响。</li>
  <li>比较哈希查找与折半查找、二叉排序树查找的适用场景。</li>
</ul>
<h3>易错点</h3>
<ul>
  <li>把失败 ASL 的分母写成元素个数（应为表长）。</li>
  <li>线性探测删除元素时直接置空，导致后续查找断链；正确做法是打「删除标记」。这正是开放定址法删除麻烦的原因。</li>
  <li>认为哈希表查找一定是 O(1)，忽略最坏情况。</li>
  <li>表长取偶数或 3 的倍数，导致分布不均（除留余数法常取质数）。</li>
</ul>
<div class="callout exam"><b>答题步骤：</b>① 写出哈希函数；② 逐個计算地址并处理冲突；③ 画表；④ 按定义数比较次数；⑤ 求平均。每一步都写清楚，过程分很值钱。</div>
<h3>与其它查找结构的对比</h3>
<div class="table-wrap">
  <table>
    <thead><tr><th>结构</th><th>查找</th><th>插入删除</th><th>有序性</th><th>适用</th></tr></thead>
    <tbody>
      <tr><td>顺序表</td><td>O(n)</td><td>O(n)</td><td>可有序</td><td>小数据、简单场景</td></tr>
      <tr><td>有序表 + 二分</td><td>O(log n)</td><td>O(n)</td><td>有序</td><td>静态数据、范围查询</td></tr>
      <tr><td>二叉排序树（平衡）</td><td>O(log n)</td><td>O(log n)</td><td>有序</td><td>动态数据、范围查询</td></tr>
      <tr><td>哈希表</td><td>平均 O(1)</td><td>平均 O(1)</td><td>无序</td><td>精确查找、去重、计数</td></tr>
    </tbody>
  </table>
</div>
`}],labs:{chain:{id:"chain",title:"拉链法：哈希映射与冲突",desc:"键对表长取模得到槽位，冲突的键挂到同一条链上。观察每个键的落点与查找长度。",inputs:[{key:"keys",label:"关键字序列",type:"text",value:"12, 25, 37, 18, 29, 41",wide:!0},{key:"size",label:"表长 m",type:"number",value:7,min:3,max:8}],randomize:()=>({keys:Array.from({length:7},()=>10+Math.floor(Math.random()*40)).join(", "),size:String(5+Math.floor(Math.random()*3))}),build:({keys:t,size:e})=>{const n=N(t,8),o=Math.max(3,Math.min(8,Number(e)||7)),s=Array.from({length:o},()=>[]),i=[],l=86,d=48,a=250;let p=0,r=0;const c=(m,u=-1,f={})=>{const h=[...q("拉链法哈希表",`h(k) = k % ${o}，冲突的键挂到同一槽位的链表上`),y(a-18,66,"下标",{size:10,color:"muted",align:"right",mono:!0}),y(a+70,66,"链",{size:10,color:"muted",mono:!0})];s.forEach((v,w)=>{const O=l+w*d;h.push(Y(a,O,64,38,{color:w===u?"cyan":"line",fill:w===u?"rgba(34,211,238,0.12)":void 0,radius:6})),h.push(y(a+32,O+19,w,{size:13,color:w===u?"cyan":"text",align:"center",mono:!0})),v.length?h.push(ge(a+66,O+19,a+82,O+19,{color:"line",width:1.2})):h.push(y(a+90,O+19,"null",{size:10.5,color:"muted",mono:!0})),v.forEach((k,L)=>{const $=a+86+L*62;h.push(ne($,O,k,{w:54,h:38,state:f.newNode&&f.newNode.bucket===w&&f.newNode.pos===L?"new":"done",size:13})),L<v.length-1&&h.push(ge($+56,O+19,$+60,O+19,{color:"line",head:!1}))})});const g=(r/o).toFixed(2);return h.push(z(700,96,`已插入 ${r} 个`,{color:"cyan",size:11}),y(700,132,"装填因子 α = n/m",{size:11,color:"muted",mono:!0}),y(700,158,`α = ${r}/${o} = ${g}`,{size:13,color:"violet",mono:!0}),y(700,196,"成功 ASL",{size:11,color:"muted",mono:!0}),y(700,224,r?(p/r).toFixed(2):"—",{size:24,color:"green",mono:!0,bold:!0}),y(700,258,"= Σ链中位置 / n",{size:10.5,color:"muted",mono:!0})),S(m,h,{stats:{表长:o,已插入:r,α:g},codeLine:f.codeLine})};return i.push(c(`初始：${o} 个槽位都为空。准备依次插入关键字，每个键先算 h(k) = k % m。`,-1,{codeLine:[1,2]})),n.forEach(m=>{const u=(m%o+o)%o;i.push(c(`计算 h(${m}) = ${m} % ${o} = ${u}，定位到下标 ${u} 的槽位。`,u,{codeLine:[3,4]}));const f=s[u].length;s[u].push(m),r+=1,p+=f+1,i.push(c(f===0?`下标 ${u} 为空，${m} 直接挂上，查找长度 1。`:`下标 ${u} 已有 ${f} 个元素，发生冲突。${m} 追加到链尾，它的查找长度是 ${f+1}。`,u,{newNode:{bucket:u,pos:f},codeLine:[5,6]}))}),i.push(c(`插入完成。成功 ASL = 所有元素查找长度之和 ÷ 元素个数 = ${p}/${r} ≈ ${(p/r).toFixed(2)}。冲突越多，ASL 越大。`,-1,{codeLine:[7]})),i},code:`def build_hash_table(keys, m):
    table = [[] for _ in range(m)]   # 每个槽位一条链
    for k in keys:
        idx = k % m                  # 除留余数法
        table[idx].append(k)         # 冲突则追加到链尾
    return table

# 成功 ASL = Σ(每个元素在链中的位置) / 元素个数
# 装填因子 α = n / m；α 越大，冲突越多
# 表长 m 常取质数，让键分布更均匀`,note:"把新元素插到链头还是链尾会影响查找长度。工程上常用头插（O(1)），但 408 计算 ASL 时以题目给定的最终结构为准。"},twosum:{id:"twosum",title:"两数之和：用哈希把 O(n²) 降到 O(n)",desc:"边遍历边把「值 → 下标」放进哈希表，每次先查 complement 是否已经出现。",inputs:[{key:"nums",label:"数组",type:"text",value:"2, 7, 11, 15, 3, 6",wide:!0},{key:"target",label:"target",type:"number",value:9}],randomize:()=>{const t=Array.from({length:6},()=>1+Math.floor(Math.random()*12)),e=Math.floor(Math.random()*t.length);let n=Math.floor(Math.random()*t.length);return n===e&&(n=(n+1)%t.length),{nums:t.join(", "),target:String(t[e]+t[n])}},build:({nums:t,target:e})=>{const n=N(t,9),o=Number(e);if(!Number.isFinite(o))throw new Error("target 必须是数字");const s=new Map,i=[];let l=null;const d=(a,p,r={})=>{const c=n.map((f,h)=>h===p?"active":s.has(n[h])?"done":"idle");r.pair&&(c[r.pair[0]]="found",c[r.pair[1]]="found");const m=H(n,{y:150,states:c,w:52,h:52}),u=[...q("两数之和 · 哈希表",`target = ${o}，需要找 x + y = target`),...m.els];return p>=0&&p<n.length&&u.push(E(m.centerX(p),m.y-12,`i=${p}`,{color:"cyan"})),u.push(z(60,300,"哈希表（值 → 下标）",{color:"violet",size:11}),y(60,330,s.size?"":"（空）",{size:11,color:"muted",mono:!0})),[...s.entries()].slice(0,7).forEach(([f,h],g)=>{u.push(Y(60+g%4*150,348+Math.floor(g/4)*44,132,34,{color:"line",radius:6}),y(72+g%4*150,365+Math.floor(g/4)*44,`${f} → ${h}`,{size:12,color:"text",mono:!0}))}),p>=0&&p<n.length&&u.push(y(660,330,`当前 x = ${n[p]}`,{size:12,color:"cyan",mono:!0}),y(660,356,`需要 complement = ${o-n[p]}`,{size:12,color:"amber",mono:!0}),y(660,382,s.has(o-n[p])?`已存在，下标 ${s.get(o-n[p])}`:"不在表中，继续",{size:11.5,color:s.has(o-n[p])?"green":"muted",mono:!0})),S(a,u,{stats:{已存:s.size,当前:p>=0?n[p]:"-"},codeLine:r.codeLine})};i.push(d("准备一个空哈希表。遍历数组，每个元素先查 complement 是否出现过，再把自己放进去。",-1,{codeLine:[2,3]}));for(let a=0;a<n.length;a+=1){const p=o-n[a];if(i.push(d(`i = ${a}，x = ${n[a]}，检查 complement = ${o} − ${n[a]} = ${p} 是否在哈希表中。`,a,{codeLine:[4,5]})),s.has(p)){l=[s.get(p),a],i.push(d(`哈希表中存在 ${p}（下标 ${s.get(p)}），找到答案：[${s.get(p)}, ${a}]。整个过程只遍历一次。`,a,{pair:l,codeLine:[6,7]}));break}s.set(n[a],a),i.push(d(`没有找到 ${p}，把当前值 ${n[a]} → 下标 ${a} 存入哈希表，供后面的元素查询。`,a,{codeLine:[8,9]}))}return l?i.push(d(`答案 [${l[0]}, ${l[1]}]，对应值 ${n[l[0]]} + ${n[l[1]]} = ${o}。空间换时间，把暴力 O(n²) 降为 O(n)。`,l[1],{pair:l,codeLine:[7]})):i.push(d("遍历结束仍未找到两个数之和等于 target，返回空结果。时间复杂度 O(n)，空间 O(n)。",-1,{codeLine:[10]})),i},code:`def two_sum(nums, target):
    seen = {}                      # 值 -> 下标
    for i, x in enumerate(nums):
        need = target - x
        if need in seen:           # 先查，避免自己配自己
            return [seen[need], i]
        seen[x] = i                # 再存
    return []

# 时间 O(n)，空间 O(n)
# 暴力双循环是 O(n²)，哈希表用空间换时间`,note:"必须先查再存，否则当 target = 2x 时会把同一个元素用两次。这是本题最常见的边界错误。"}},codes:[{name:"Python",lang:"py",code:`def char_count(s):
    """计数：O(n) 时间 / O(k) 空间，k 为不同字符数"""
    cnt = {}
    for ch in s:
        cnt[ch] = cnt.get(ch, 0) + 1
    return cnt


def two_sum(nums, target):
    """两数之和：哈希表一次遍历 O(n)"""
    seen = {}
    for i, x in enumerate(nums):
        if target - x in seen:
            return [seen[target - x], i]
        seen[x] = i
    return []


def first_unique_char(s):
    """第一个不重复字符：两次遍历 + 哈希"""
    cnt = {}
    for ch in s:
        cnt[ch] = cnt.get(ch, 0) + 1
    for i, ch in enumerate(s):
        if cnt[ch] == 1:
            return i
    return -1


def group_anagrams(words):
    """字母异位词分组：排序后的字符串作为键"""
    groups = {}
    for w in words:
        key = ''.join(sorted(w))
        groups.setdefault(key, []).append(w)
    return list(groups.values())


class ChainHash:
    """拉链法哈希表：表长取质数"""
    def __init__(self, m=7):
        self.m = m
        self.table = [[] for _ in range(m)]

    def insert(self, key):
        self.table[key % self.m].append(key)

    def contains(self, key):
        return key in self.table[key % self.m]`},{name:"C 伪代码",lang:"c",code:`/* 408 风格：拉链法哈希表 */
#define M 13                      /* 表长取质数 */

typedef struct Node {
    int key;
    struct Node *next;
} Node;

typedef struct {
    Node *head[M];
} HashTable;

int Hash(int key) {
    return key % M;
}

void Insert(HashTable *H, int key) {
    int idx = Hash(key);
    Node *p = (Node *)malloc(sizeof(Node));
    p->key = key;
    p->next = H->head[idx];       /* 头插到链上 */
    H->head[idx] = p;
}

Node *Search(HashTable *H, int key) {
    int idx = Hash(key);
    for (Node *p = H->head[idx]; p != NULL; p = p->next)
        if (p->key == key) return p;
    return NULL;
}

/* 线性探测：冲突则看下一个位置 */
int ProbeInsert(int table[], int m, int key) {
    int idx = key % m;
    while (table[idx] != EMPTY)
        idx = (idx + 1) % m;
    table[idx] = key;
    return idx;
}`}],complexity:{title:"哈希表操作复杂度",rows:[["查找","O(1)","O(n)","O(n)","最坏退化为链表"],["插入","O(1)","O(n)","O(n)","扩容 rehash 时 O(n)"],["删除","O(1)","O(n)","O(n)","开放定址法删除需打标记"],["拉链法建表","O(n)","O(n)","O(n)","含 n 个节点与 m 个桶"],["开放定址探测","O(1/(1−α))","O(n)","O(m)","α 接近 1 时急剧变慢"]]},exam:{points:["除留余数法的表长通常取质数；装填因子 α = n/m。","拉链法成功 ASL 的计算：Σ 每个元素在链中的位置 / n。","线性探测的探测序列、成功与失败 ASL 计算。","开放定址法删除需要标记，不能直接置空。","哈希表与折半查找、二叉排序树的适用场景对比。"],pitfalls:["失败 ASL 的分母写成元素个数（应为表长）。","线性探测时取模写错，越界没有回绕。","把哈希查找当成严格 O(1)，忽略冲突与最坏情况。","认为拉链法的 α 必须小于 1。"]},interview:{points:["说清哈希表平均 O(1) 的前提与最坏 O(n) 的原因。","两数之和、字母异位词、最长连续序列都是哈希的典型应用。","能和排序 + 双指针方案做取舍：空间换时间 vs 时间换空间。","了解 HashMap 的扩容、负载因子与树化，能加分。"],problems:[{name:"两数之和",diff:"简单",url:"https://leetcode.cn/problems/two-sum/"},{name:"字母异位词分组",diff:"中等",url:"https://leetcode.cn/problems/group-anagrams/"},{name:"最长连续序列",diff:"中等",url:"https://leetcode.cn/problems/longest-consecutive-sequence/"},{name:"前 K 个高频元素",diff:"中等",url:"https://leetcode.cn/problems/top-k-frequent-elements/"},{name:"和为 K 的子数组",diff:"中等",url:"https://leetcode.cn/problems/subarray-sum-equals-k/"}]},quiz:[{type:"concept",q:"除留余数法 h(k) = k % m 中，表长 m 通常取？",options:["偶数","2 的幂","质数","任意整数都可以"],answer:2,explain:"取质数能让键的分布更均匀，减少规律性冲突。若取 2 的幂，键的低位规律会直接反映到地址上。"},{type:"concept",q:"装填因子 α 的定义是？",options:["表长 / 元素个数","元素个数 / 表长","冲突次数 / 表长","链的最大长度"],answer:1,explain:"α = n / m，即已存记录数与表长之比，衡量表的拥挤程度。α 越大冲突越多。"},{type:"concept",q:"拉链法与开放定址法相比，最主要的优势是？",options:["空间更省","删除简单，且装填因子可以大于 1","查找一定更快","不需要哈希函数"],answer:1,explain:"拉链法删除只需摘链；开放定址法删除要打标记，且 α 必须小于 1。拉链法的代价是有指针开销。"},{type:"trace",q:"表长 7，h(k)=k%7，依次插入 12、25、37，拉链法下 12、25、37 分别落在哪些下标？",options:["5、4、2","5、5、2","2、4、5","5、4、3"],answer:0,explain:"12%7=5，25%7=4，37%7=2。三者落在不同槽位，没有冲突。"},{type:"trace",q:"拉链法某槽位的链为 37 → 12 → 5，查找 5 需要比较几次？",options:["1","2","3","4"],answer:2,explain:"从链头开始比较：37（第 1 次）、12（第 2 次）、5（第 3 次），所以查找长度是 3。"},{type:"concept",q:"开放定址法删除元素时，为什么不能直接把槽位置空？",options:["会浪费空间","会破坏后续元素的查找路径","会导致哈希函数失效","因为置空不是 O(1)"],answer:1,explain:"线性探测依靠连续的非空槽位寻找目标，直接置空会让后面的元素「看起来不存在」，查找提前失败。正确做法是打删除标记。"},{type:"concept",q:"哈希表查找的最坏时间复杂度是？",options:["O(1)","O(log n)","O(n)","O(n²)"],answer:2,explain:"所有键都冲突到同一个槽位时，拉链法退化成链表，查找需要 O(n)。平均情况才是 O(1)。"},{type:"code",q:"两数之和哈希解法中，为什么必须先查 complement 再存当前值？",options:["为了节省空间","避免同一个元素被使用两次","因为哈希表不能重复插入","为了让代码更短"],answer:1,explain:"若 target = 2x，先存再查会把当前元素自己当成配对元素。先查后存能保证两个下标不同。"},{type:"concept",q:"下面哪种需求最适合用哈希表？",options:["按分数区间查询学生","判断某个单词是否出现过","按字典序输出所有单词","找第 k 小的数"],answer:1,explain:"哈希表擅长精确命中与存在性判断。范围查询、有序输出需要有序结构；第 k 小通常用堆或快速选择。"},{type:"concept",q:"哈希表扩容（rehash）时，单次操作的时间复杂度是？",options:["O(1)","O(log n)","O(n)","O(n²)"],answer:2,explain:"扩容需要重新计算所有元素的位置并搬迁，单次 O(n)；但按倍数扩容后，n 次插入的总代价是 O(n)，均摊 O(1)。"}],resources:Q("hello","visualgo","usfca","leetcode150","algoPy")},Kt={id:"ch05",slug:"sorting",num:5,title:"排序",subtitle:"从 O(n²) 到 O(n log n)：比较、交换、分治的三条主线",level:3,minutes:90,tags:["408 必考","面试高频","分治"],lead:"排序是算法课里最「值得动手」的一章：同一组数据，不同算法的比较次数、交换次数、稳定性、空间开销都不一样。408 会考「一趟排序后的结果」「哪种排序稳定」「比较次数是多少」，面试会让你手写快排并解释最坏情况。这一章用三个动画把冒泡、快排分区、归并合并拆开看清楚。",goals:["说出八大排序的时间 / 空间 / 稳定性，并解释原因","手写冒泡、插入、选择排序，识别它们的优化点","独立写出快速排序的 partition，并说明最坏 O(n²) 的触发条件","写出归并排序的 merge，理解它为什么稳定、为什么需要 O(n) 空间"],blocks:[{type:"section",id:"s1",title:"O(n²) 三兄弟：冒泡、插入、选择",html:`
<p>这三种排序都把数组分成「已排序区」和「未排序区」，区别在于如何扩大已排序区：</p>
<ul>
  <li><strong>冒泡排序</strong>：相邻比较，逆序就交换。每一趟把当前最大值「冒」到末尾。可以加一个「本趟是否发生交换」的标记，若没有交换说明已经有序，提前结束。</li>
  <li><strong>插入排序</strong>：把当前元素插入到前面已排序区的正确位置，像整理扑克牌。数据越接近有序，插入排序越快，最好情况 O(n)。</li>
  <li><strong>选择排序</strong>：每一趟从未排序区选出最小值，与未排序区第一个位置交换。交换次数最少（最多 n−1 次），但比较次数固定为 n(n−1)/2。</li>
</ul>
<div class="table-wrap">
  <table>
    <thead><tr><th>算法</th><th>最好</th><th>平均</th><th>最坏</th><th>空间</th><th>稳定</th><th>特点</th></tr></thead>
    <tbody>
      <tr><td>冒泡</td><td>O(n)</td><td>O(n²)</td><td>O(n²)</td><td>O(1)</td><td>稳定</td><td>可提前终止</td></tr>
      <tr><td>插入</td><td>O(n)</td><td>O(n²)</td><td>O(n²)</td><td>O(1)</td><td>稳定</td><td>近乎有序时极快</td></tr>
      <tr><td>选择</td><td>O(n²)</td><td>O(n²)</td><td>O(n²)</td><td>O(1)</td><td>不稳定</td><td>交换次数最少</td></tr>
    </tbody>
  </table>
</div>
<h3>稳定性是什么意思</h3>
<p>若两个元素的值相等，排序前后它们的相对顺序不变，这个算法就是<strong>稳定</strong>的。例如按成绩排序后，同分学生仍保持原来的名单顺序。稳定性的实际价值在于「多关键字排序」：先按次要关键字排，再按主要关键字排，稳定算法能保留上一次的顺序。</p>
<div class="callout warn"><b>选择排序为什么不稳定：</b>它把最小值与未排序区第一个元素交换，可能把前面相等元素的相对顺序打乱。例如 [2a, 2b, 1]，第一趟把 1 与 2a 交换，得到 [1, 2b, 2a]，2a 与 2b 的顺序反了。</div>
<h3>插入排序的工程价值</h3>
<p>虽然平均 O(n²)，但插入排序常数小、对近乎有序的数据接近 O(n)，所以很多标准库在小区间（如长度 &lt; 16）会退化成插入排序。Python 的 Timsort 就是「归并 + 插入」的混合算法。</p>
`},{type:"lab",id:"bubble"},{type:"section",id:"s2",title:"快速排序：分区是全部的灵魂",html:`
<p>快排的流程只有两步：<strong>选一个基准 pivot，把数组分成「小于等于 pivot」和「大于 pivot」两部分</strong>，然后对两部分递归。真正的难点是「原地分区」。</p>
<h3>Lomuto 分区（最直观）</h3>
<p>取最后一个元素为 pivot，维护一个边界 <code>i</code>，表示「小于等于 pivot 的区域」的末尾：</p>
<pre style="background:var(--panel-hover);border:1px solid var(--line);border-radius:10px;padding:12px 14px;overflow:auto"><code>i = lo - 1
for j in range(lo, hi):
    if arr[j] &lt;= pivot:
        i += 1
        swap(arr[i], arr[j])
swap(arr[i + 1], arr[hi])
return i + 1</code></pre>
<p>扫描结束后，<code>i+1</code> 就是 pivot 的最终位置：它左边的都不大于它，右边的都大于它。这个位置一旦确定，就不会再变。</p>
<h3>复杂度与最坏情况</h3>
<ul>
  <li><strong>平均</strong>：每次大致平分，递归深度 log n，每层扫描 O(n)，总 O(n log n)。</li>
  <li><strong>最坏</strong>：数组已经有序或全部相等，且固定取首 / 尾为 pivot，每次只分出一个元素，退化成 O(n²)。</li>
  <li><strong>空间</strong>：递归栈平均 O(log n)，最坏 O(n)。</li>
  <li><strong>稳定性</strong>：不稳定，分区时的长距离交换会打乱相等元素。</li>
</ul>
<div class="callout"><b>工程优化：</b>① 随机选 pivot 或三数取中，避免有序数据退化；② 小区间改用插入排序；③ 三路分区（&lt;、=、&gt;）处理大量重复元素。C++ 的 std::sort 就是「快排 + 插入 + 堆排序」的混合。</div>
<h3>为什么快排通常比归并快</h3>
<p>两者都是 O(n log n)，但快排是原地排序、常数小、内存访问连续，缓存友好；归并需要额外数组与复制。代价是快排最坏 O(n²) 且不稳定。</p>
`},{type:"lab",id:"quick"},{type:"section",id:"s3",title:"归并排序：稳定、可外排，但要点空间",html:`
<p>归并排序是分治的教科书案例：把数组从中间切开，分别排序，再把两个有序数组合并成一个有序数组。合并两个有序数组只需要 O(n) 时间，递归深度 log n，所以总复杂度 O(n log n)。</p>
<h3>合并的正确性</h3>
<p>两个子数组都有序，每次取两边头部较小的那个放入结果，剩下的元素一定不小于已放入的。当一边取完，把另一边剩余部分直接接上即可。因为每次都是「小于等于时取左边」，相等元素的相对顺序得以保留，所以归并排序是<strong>稳定</strong>的。</p>
<h3>代价</h3>
<ul>
  <li><strong>空间</strong>：需要一个与 n 同阶的临时数组，O(n)。这是它相比快排最大的劣势。</li>
  <li><strong>数据移动</strong>：每层都要复制回原数组，常数比快排大。</li>
  <li><strong>优势</strong>：稳定；最坏也是 O(n log n)，没有退化风险；天然适合<strong>外部排序</strong>（数据在磁盘上，分块读入内存归并）。</li>
</ul>
<h3>408 常考：归并趟数</h3>
<p>对 n 个元素做二路归并，需要 <code>⌈log₂n⌉</code> 趟。例如 n=8 需要 3 趟，n=9 需要 4 趟。每趟 O(n)，总 O(n log n)。</p>
<div class="callout exam"><b>外部排序：</b>408 会考「多路归并」与「败者树」。k 路归并时，每选出一个最小元素需要比较 k−1 次；用败者树可以降到 log₂k 次。归并趟数约为 ⌈log_k(归并段数)⌉。</div>
<h3>归并 vs 快排怎么选</h3>
<ul>
  <li>需要稳定、或数据在链表 / 磁盘上 → 归并。</li>
  <li>内存排序、追求常数与缓存友好 → 快排。</li>
  <li>需要最坏情况保证 → 堆排序或归并。</li>
</ul>
`},{type:"lab",id:"merge"},{type:"section",id:"s4",title:"八大排序总表与 408 答题要点",html:`
<div class="table-wrap">
  <table>
    <thead><tr><th>算法</th><th>平均</th><th>最坏</th><th>空间</th><th>稳定</th><th>适用场景</th></tr></thead>
    <tbody>
      <tr><td>直接插入</td><td>O(n²)</td><td>O(n²)</td><td>O(1)</td><td>稳定</td><td>n 小、近乎有序</td></tr>
      <tr><td>折半插入</td><td>O(n²)</td><td>O(n²)</td><td>O(1)</td><td>稳定</td><td>减少比较次数，移动不变</td></tr>
      <tr><td>希尔排序</td><td>约 O(n^1.3)</td><td>O(n²)</td><td>O(1)</td><td>不稳定</td><td>中等规模、原地</td></tr>
      <tr><td>冒泡</td><td>O(n²)</td><td>O(n²)</td><td>O(1)</td><td>稳定</td><td>教学、可提前终止</td></tr>
      <tr><td>快速</td><td>O(n log n)</td><td>O(n²)</td><td>O(log n)</td><td>不稳定</td><td>通用内存排序</td></tr>
      <tr><td>简单选择</td><td>O(n²)</td><td>O(n²)</td><td>O(1)</td><td>不稳定</td><td>交换次数敏感</td></tr>
      <tr><td>堆排序</td><td>O(n log n)</td><td>O(n log n)</td><td>O(1)</td><td>不稳定</td><td>最坏情况保证、Top-K</td></tr>
      <tr><td>归并</td><td>O(n log n)</td><td>O(n log n)</td><td>O(n)</td><td>稳定</td><td>稳定排序、外部排序</td></tr>
      <tr><td>基数排序</td><td>O(d(n+r))</td><td>O(d(n+r))</td><td>O(n+r)</td><td>稳定</td><td>整数 / 定长字符串</td></tr>
    </tbody>
  </table>
</div>
<h3>408 常见问法</h3>
<ul>
  <li><strong>「第 k 趟排序后的结果」</strong>：要能识别是哪种排序。冒泡 / 选择每一趟确定一个最值；插入每一趟扩大有序区；快排每一趟确定 pivot 的最终位置。</li>
  <li><strong>「比较次数与初始序列无关的是」</strong>：简单选择排序（固定 n(n−1)/2）与折半插入排序（比较次数与初始序列关系小）。</li>
  <li><strong>「稳定性判断」</strong>：不稳定的是快排、选择、希尔、堆；稳定的是插入、冒泡、归并、基数。</li>
  <li><strong>「元素基本有序时最快」</strong>：插入排序 O(n)；此时快排反而可能退化。</li>
</ul>
<div class="callout exam"><b>记忆口诀：</b>「快选希堆不稳定」——快速、选择、希尔、堆排序不稳定，其余稳定。归并和基数稳定，但有额外空间。</div>
<h3>面试怎么答</h3>
<p>被问「你了解哪些排序」时，不要背表。按「场景 → 选择 → 代价」组织：数据量小用插入；需要稳定用归并；追求通用性能用快排；要求最坏保证用堆排；整数范围小用计数 / 基数。能说出取舍，比背复杂度更有说服力。</p>
`}],labs:{bubble:{id:"bubble",title:"冒泡排序：相邻比较与提前终止",desc:"每一趟把当前最大值冒到末尾。观察已排序区如何扩大，以及一趟无交换时为什么可以停。",inputs:[{key:"nums",label:"数组",type:"text",value:"5, 1, 4, 2, 8, 3",wide:!0}],randomize:()=>({nums:Array.from({length:6},()=>1+Math.floor(Math.random()*9)).join(", ")}),build:({nums:t})=>{const e=N(t,8),n=e.length,o=[];let s=0,i=0,l=n;const d=(a,p={})=>{const r=e.map((u,f)=>p.j!==void 0&&p.j>=0&&(f===p.j||f===p.j+1)?p.swap?"compare":"active":f>=l?"done":"idle"),c=H(e,{y:200,states:r,w:54,h:54}),m=[...q("冒泡排序","每趟把当前最大值冒到右端"),...c.els];return p.j!==void 0&&p.j>=0&&m.push(E(c.centerX(p.j),c.y-12,"j",{color:"cyan"})),p.j!==void 0&&p.j+1<n&&m.push(E(c.centerX(p.j+1),c.y-44,"j+1",{color:"violet"})),l<n&&m.push(J(c.cellX(l),c.endX,c.y+c.h+40,"已排序区","green")),m.push(y(c.startX,c.y+c.h+92,`比较 ${s} 次 · 交换 ${i} 次`,{size:12.5,color:"amber",mono:!0}),y(c.startX,c.y+c.h+116,p.note||"相邻两个比较，逆序才交换",{size:11.5,color:"muted"})),S(a,m,{stats:{趟:p.pass??"-",比较:s,交换:i},codeLine:p.codeLine})};o.push(d("初始数组。每一趟从左到右比较相邻元素，逆序就交换，一趟结束最大值会停在未排序区末尾。",{codeLine:[1,2]}));for(let a=0;a<n-1;a+=1){let p=!1;for(let r=0;r<n-1-a;r+=1)s+=1,o.push(d(`第 ${a+1} 趟：比较 arr[${r}] = ${e[r]} 与 arr[${r+1}] = ${e[r+1]}。`,{j:r,pass:a+1,codeLine:[4]})),e[r]>e[r+1]&&([e[r],e[r+1]]=[e[r+1],e[r]],i+=1,p=!0,o.push(d(`${e[r+1]} > ${e[r]}，逆序，交换后变成 ${e[r]}, ${e[r+1]}。`,{j:r,pass:a+1,swap:!0,codeLine:[5,6]})));if(l=n-1-a,o.push(d(`第 ${a+1} 趟结束：${e[l]} 已归位，已排序区从下标 ${l} 开始。`,{j:-1,pass:a+1,codeLine:[2]})),!p){o.push(d("本趟没有发生任何交换，说明数组已经有序，可以提前结束。最好情况 O(n)。",{j:-1,pass:a+1,codeLine:[8],note:"提前终止优化：swapped == False 就 break"})),l=0;break}}return o.push(d(`排序完成：${e.join(", ")}。共比较 ${s} 次、交换 ${i} 次。平均与最坏 O(n²)，空间 O(1)，稳定。`,{j:-1,codeLine:[9]})),o},code:`def bubble_sort(nums):
    n = len(nums)
    for i in range(n - 1):
        swapped = False
        for j in range(n - 1 - i):     # 末尾 i 个已排好
            if nums[j] > nums[j + 1]:
                nums[j], nums[j + 1] = nums[j + 1], nums[j]
                swapped = True
        if not swapped:                # 本趟无交换 → 已有序
            break
    return nums`,note:"冒泡是稳定排序：只有严格大于才交换，相等元素不会改变相对顺序。加 swapped 标记后，最好情况降为 O(n)。"},quick:{id:"quick",title:"快速排序：一趟分区",desc:"取末尾为 pivot，用边界 i 把数组分成两段。看 pivot 如何落到最终位置。",inputs:[{key:"nums",label:"数组",type:"text",value:"7, 3, 9, 2, 6, 1, 8",wide:!0}],randomize:()=>({nums:Array.from({length:7},()=>1+Math.floor(Math.random()*12)).join(", ")}),build:({nums:t})=>{const e=N(t,8),n=e.length,o=[],s=e[n-1];let i=-1,l=0,d=0,a=-1;const p=(r,c,m={})=>{const u=e.map((g,v)=>{if(v===n-1)return"pivot";if(v===c)return m.bad?"compare":"active";if(a>=0){if(v<a)return"done";if(v>a)return"range"}return v<=i?"done":"idle"}),f=H(e,{y:200,states:u,w:54,h:54}),h=[...q("快速排序 · Lomuto 分区",`pivot = ${s}（末尾元素），i 是「≤ pivot 区」的右边界`),...f.els];return i>=0&&h.push(J(f.cellX(0),f.cellX(i)+f.w,f.y+f.h+40,`≤ pivot（i=${i}）`,"green")),i+1<n-1&&h.push(J(f.cellX(i+1),f.cellX(n-2)+f.w,f.y+f.h+78,"> pivot / 未扫描","blue")),c>=0&&c<n&&h.push(E(f.centerX(c),f.y-12,`j=${c}`,{color:"cyan"})),i>=0&&h.push(E(f.centerX(i),f.y-44,`i=${i}`,{color:"green"})),h.push(y(f.startX,f.y+f.h+130,`比较 ${l} 次 · 交换 ${d} 次`,{size:12.5,color:"amber",mono:!0}),y(f.startX,f.y+f.h+154,m.note||"arr[j] ≤ pivot 时，i 先右移，再交换 arr[i] 与 arr[j]",{size:11.5,color:"muted"})),S(r,h,{stats:{pivot:s,i,j:c>=0?c:"-",比较:l},codeLine:m.codeLine})};o.push(p(`初始：pivot = ${s}，i = −1，j 从 0 开始扫描。i 表示「小于等于 pivot 的区域」的最后一个下标。`,-1,{codeLine:[1,2,3]}));for(let r=0;r<n-1;r+=1)l+=1,o.push(p(`j = ${r}：比较 arr[${r}] = ${e[r]} 与 pivot = ${s}。`,r,{bad:e[r]>s,codeLine:[4],note:e[r]<=s?"不大于 pivot，需要把它放进左侧区域":"大于 pivot，留在右侧，j 继续前进"})),e[r]<=s&&(i+=1,i!==r?([e[i],e[r]]=[e[r],e[i]],d+=1,o.push(p(`arr[${r}] ≤ pivot：i 右移到 ${i}，交换 arr[${i}] 与 arr[${r}]，把较小值换到左侧。`,r,{codeLine:[5,6]}))):o.push(p(`arr[${r}] ≤ pivot：i 右移到 ${i}，恰好等于 j，不需要交换。`,r,{codeLine:[5]})));return[e[i+1],e[n-1]]=[e[n-1],e[i+1]],d+=1,a=i+1,o.push(p(`扫描结束，把 pivot 与 arr[${i+1}] 交换。pivot 落到下标 ${i+1}，左边都不大于它，右边都大于它。`,-1,{codeLine:[7,8]})),o.push(p(`分区完成，返回 ${i+1}。接下来对 [0, ${i}] 与 [${i+2}, ${n-1}] 递归执行同样的分区。平均 O(n log n)，最坏 O(n²)。`,-1,{codeLine:[9],note:"pivot 的位置一旦确定，就不会再移动"})),o},code:`def partition(nums, lo, hi):
    pivot = nums[hi]        # 取末尾为基准
    i = lo - 1              # ≤ pivot 区域的右边界
    for j in range(lo, hi):
        if nums[j] <= pivot:
            i += 1
            nums[i], nums[j] = nums[j], nums[i]
    nums[i + 1], nums[hi] = nums[hi], nums[i + 1]
    return i + 1            # pivot 的最终位置


def quick_sort(nums, lo=0, hi=None):
    if hi is None:
        hi = len(nums) - 1
    if lo >= hi:
        return nums
    p = partition(nums, lo, hi)
    quick_sort(nums, lo, p - 1)
    quick_sort(nums, p + 1, hi)
    return nums`,note:"Lomuto 分区在数组已有序且固定取末尾为 pivot 时退化为 O(n²)。随机选 pivot 或三数取中可以避免。"},merge:{id:"merge",title:"归并排序：合并两个有序段",desc:"左右两段各自有序，用 i / j 双指针每次取较小者，写入结果数组。",inputs:[{key:"nums",label:"数组（自动分成两段并各自排序）",type:"text",value:"4, 7, 9, 1, 3, 8",wide:!0}],randomize:()=>({nums:Array.from({length:8},()=>1+Math.floor(Math.random()*15)).join(", ")}),build:({nums:t})=>{const e=N(t,10),n=Math.ceil(e.length/2),o=e.slice(0,n).sort((c,m)=>c-m),s=e.slice(n).sort((c,m)=>c-m),i=[],l=[];let d=0,a=0,p=0;const r=(c,m={})=>{const u=H(o,{x:(B-Math.max(o.length*64,300))/2,y:120,w:56,h:48,states:o.map((w,O)=>O===d?"active":O<d?"done":"idle")}),f=H(s,{x:(B-Math.max(s.length*64,300))/2,y:214,w:56,h:48,states:s.map((w,O)=>O===a?"active":O<a?"done":"idle")}),h=Math.max(o.length+s.length,1),g=H(Array.from({length:o.length+s.length},(w,O)=>O<l.length?l[O]:""),{x:(B-(h*64-8))/2,y:352,w:56,h:48,states:Array.from({length:o.length+s.length},(w,O)=>O<l.length?O===l.length-1&&m.writing?"new":"done":"ghost")}),v=[...q("归并排序 · merge","两个有序段合并为一个有序段，O(n)"),y(60,96,"左段",{size:11,color:"cyan",mono:!0}),...u.els,y(60,190,"右段",{size:11,color:"violet",mono:!0}),...f.els,y(60,328,"结果",{size:11,color:"green",mono:!0}),...g.els];return d<o.length&&v.push(E(u.centerX(d),u.y-12,`i=${d}`,{color:"cyan"})),a<s.length&&v.push(E(f.centerX(a),f.y-12,`j=${a}`,{color:"violet"})),v.push(y(60,470,`比较 ${p} 次 · 已合并 ${l.length} 个`,{size:12,color:"amber",mono:!0}),y(60,494,m.note||"每次比较两段头部，取较小者写入结果",{size:11.5,color:"muted"})),S(c,v,{stats:{i:d,j:a,已合并:l.length},codeLine:m.codeLine})};for(i.push(r(`把数组切成两段并分别排好：左段 [${o.join(", ")}]，右段 [${s.join(", ")}]。现在合并它们。`,{codeLine:[1,2,3]}));d<o.length&&a<s.length;){p+=1;const c=o[d]<=s[a];i.push(r(`比较 ${o[d]} 与 ${s[a]}：${c?`${o[d]} 更小（相等也取左边，保证稳定）`:`${s[a]} 更小`}。`,{codeLine:[4,5],note:c?"≤ 时优先取左段，这是稳定性的来源":"取右段头部"})),l.push(c?o[d]:s[a]),c?d+=1:a+=1,i.push(r(`把 ${l[l.length-1]} 写入结果数组。`,{writing:!0,codeLine:[6]}))}for(;d<o.length;)l.push(o[d]),d+=1,i.push(r(`右段已取完，把左段剩余的 ${l[l.length-1]} 直接接到结果末尾。`,{writing:!0,codeLine:[7]}));for(;a<s.length;)l.push(s[a]),a+=1,i.push(r(`左段已取完，把右段剩余的 ${l[l.length-1]} 直接接到结果末尾。`,{writing:!0,codeLine:[7]}));return i.push(r(`合并完成：[${l.join(", ")}]。合并一次 O(n)，递归 log n 层，总 O(n log n)；需要 O(n) 临时空间，稳定。`,{codeLine:[8]})),i},code:`def merge(left, right):
    result = []
    i = j = 0
    while i < len(left) and j < len(right):
        if left[i] <= right[j]:       # 相等取左，保证稳定
            result.append(left[i])
            i += 1
        else:
            result.append(right[j])
            j += 1
    result.extend(left[i:])           # 接上剩余部分
    result.extend(right[j:])
    return result


def merge_sort(nums):
    if len(nums) <= 1:
        return nums
    mid = len(nums) // 2
    left = merge_sort(nums[:mid])
    right = merge_sort(nums[mid:])
    return merge(left, right)`,note:"合并两个有序数组时，相等元素取左边，才能保持原相对顺序。若取右边，归并排序就不稳定了。"}},codes:[{name:"Python",lang:"py",code:`def insertion_sort(nums):
    """插入排序：最好 O(n)，平均/最坏 O(n²)，稳定"""
    for i in range(1, len(nums)):
        key = nums[i]
        j = i - 1
        while j >= 0 and nums[j] > key:
            nums[j + 1] = nums[j]
            j -= 1
        nums[j + 1] = key
    return nums


def selection_sort(nums):
    """选择排序：比较次数固定 n(n-1)/2，不稳定"""
    n = len(nums)
    for i in range(n - 1):
        min_idx = i
        for j in range(i + 1, n):
            if nums[j] < nums[min_idx]:
                min_idx = j
        nums[i], nums[min_idx] = nums[min_idx], nums[i]
    return nums


def quick_sort(nums, lo=0, hi=None):
    if hi is None:
        hi = len(nums) - 1
    if lo >= hi:
        return nums
    p = partition(nums, lo, hi)
    quick_sort(nums, lo, p - 1)
    quick_sort(nums, p + 1, hi)
    return nums


def merge_sort(nums):
    if len(nums) <= 1:
        return nums
    mid = len(nums) // 2
    return merge(merge_sort(nums[:mid]), merge_sort(nums[mid:]))


def heap_sort(nums):
    """堆排序：最坏也是 O(n log n)，不稳定，O(1) 空间"""
    import heapq
    h = nums[:]
    heapq.heapify(h)
    return [heapq.heappop(h) for _ in range(len(h))]`},{name:"C 伪代码",lang:"c",code:`/* 408 风格：直接插入排序 */
void InsertSort(int a[], int n) {
    int i, j, key;
    for (i = 1; i < n; i++) {
        key = a[i];
        for (j = i - 1; j >= 0 && a[j] > key; j--)
            a[j + 1] = a[j];      /* 后移 */
        a[j + 1] = key;
    }
}

/* 快速排序：Lomuto 分区 */
int Partition(int a[], int lo, int hi) {
    int pivot = a[hi];
    int i = lo - 1;
    for (int j = lo; j < hi; j++) {
        if (a[j] <= pivot) {
            i++;
            int t = a[i]; a[i] = a[j]; a[j] = t;
        }
    }
    int t = a[i + 1]; a[i + 1] = a[hi]; a[hi] = t;
    return i + 1;
}

void QuickSort(int a[], int lo, int hi) {
    if (lo >= hi) return;
    int p = Partition(a, lo, hi);
    QuickSort(a, lo, p - 1);
    QuickSort(a, p + 1, hi);
}

/* 归并：合并两段有序区间 */
void Merge(int a[], int tmp[], int lo, int mid, int hi) {
    int i = lo, j = mid + 1, k = lo;
    while (i <= mid && j <= hi)
        tmp[k++] = (a[i] <= a[j]) ? a[i++] : a[j++];
    while (i <= mid) tmp[k++] = a[i++];
    while (j <= hi)  tmp[k++] = a[j++];
    for (i = lo; i <= hi; i++) a[i] = tmp[i];
}`}],complexity:{title:"常见排序算法对照",rows:[["插入排序","O(n²)","O(n²)","O(1)","稳定，近乎有序时 O(n)"],["冒泡排序","O(n²)","O(n²)","O(1)","稳定，可提前终止"],["选择排序","O(n²)","O(n²)","O(1)","不稳定，比较次数固定"],["快速排序","O(n log n)","O(n²)","O(log n)","不稳定，最坏退化"],["归并排序","O(n log n)","O(n log n)","O(n)","稳定，可外部排序"],["堆排序","O(n log n)","O(n log n)","O(1)","不稳定，最坏有保证"]]},exam:{points:["给出一趟排序结果，判断是哪种排序算法。","稳定性判断：「快选希堆不稳定」。","比较次数与初始序列无关：简单选择排序。","元素基本有序时最快：直接插入排序。","归并趟数 ⌈log₂n⌉；外部排序多路归并与败者树。"],pitfalls:["把快排的最坏 O(n²) 说成 O(n log n)。","认为归并排序空间是 O(1)。","混淆「一趟」与「一次比较」，尤其在选择排序里。","以为稳定排序一定更快；稳定性与速度无关。"]},interview:{points:["快排 partition 必须能白板手写，边界 lo <= hi 要想清楚。","被问「为什么快排最坏 O(n²)」时，举已排序数组 + 固定 pivot 的例子。","能说出 Timsort、std::sort 的混合策略会加分。","Top-K 用堆或快速选择，不必全排序。"],problems:[{name:"数组中的第 K 个最大元素",diff:"中等",url:"https://leetcode.cn/problems/kth-largest-element-in-an-array/"},{name:"颜色分类",diff:"中等",url:"https://leetcode.cn/problems/sort-colors/"},{name:"合并区间",diff:"中等",url:"https://leetcode.cn/problems/merge-intervals/"},{name:"最大数",diff:"中等",url:"https://leetcode.cn/problems/largest-number/"},{name:"排序数组",diff:"中等",url:"https://leetcode.cn/problems/sort-an-array/"}]},quiz:[{type:"concept",q:"下列排序算法中，哪一个是稳定的？",options:["快速排序","选择排序","归并排序","堆排序"],answer:2,explain:"归并排序在合并时相等元素取左边，保持原顺序，因此稳定。快排、选择、堆排都不稳定。"},{type:"concept",q:"元素基本有序时，哪种排序最快？",options:["快速排序","直接插入排序","选择排序","归并排序"],answer:1,explain:"插入排序在近乎有序时，每个元素几乎不需要移动，接近 O(n)。此时固定取末尾为 pivot 的快排反而可能退化。"},{type:"trace",q:"冒泡排序第一趟结束后，数组 [5,1,4,2,8] 变成？",options:["1,4,2,5,8","1,5,4,2,8","1,2,4,5,8","1,4,5,2,8"],answer:0,explain:"依次比较交换：5/1→1,5,4,2,8；5/4→1,4,5,2,8；5/2→1,4,2,5,8；5/8 不换。结果为 1,4,2,5,8。"},{type:"concept",q:"快速排序最坏 O(n²) 的典型触发条件是？",options:["数据完全随机","每次 pivot 都取到最小或最大值","数据量很小","存在重复元素"],answer:1,explain:"若每次分区只能分出一个元素（pivot 总是最值），递归深度变为 n，总代价 O(n²)。已排序数组 + 固定取首/尾就是典型场景。"},{type:"concept",q:"归并排序的空间复杂度是？",options:["O(1)","O(log n)","O(n)","O(n log n)"],answer:2,explain:"合并时需要与原数组同阶的临时数组，因此是 O(n)。递归栈是 O(log n)，但被 O(n) 主导。"},{type:"concept",q:"比较次数与初始序列无关的排序算法是？",options:["冒泡排序","快速排序","简单选择排序","插入排序"],answer:2,explain:"简单选择排序无论数据如何，都要从未排序区找最小值，比较次数固定为 n(n−1)/2。"},{type:"trace",q:"对 9 个元素做二路归并，需要多少趟？",options:["2","3","4","9"],answer:2,explain:"归并趟数为 ⌈log₂9⌉ = 4。2 趟只能覆盖 4 路，3 趟覆盖 8 路，9 个元素需要 4 趟。"},{type:"code",q:"快速排序中 swap(arr[i+1], arr[hi]) 的作用是？",options:["随机化 pivot","把 pivot 放到最终位置","交换两个相等的元素","恢复数组顺序"],answer:1,explain:"扫描结束后，i+1 是第一个大于 pivot 的位置，把 pivot 与它交换，pivot 左侧都不大于它、右侧都大于它，位置确定。"},{type:"concept",q:"堆排序相比快速排序的最大优势是？",options:["更快","稳定","最坏也是 O(n log n)","空间更小"],answer:2,explain:"堆排序的最好、平均、最坏都是 O(n log n)，没有退化风险；快排最坏 O(n²)。两者空间都是 O(1)（不计递归栈）。"},{type:"concept",q:"若要求排序稳定且数据在磁盘上分块存放，应优先选？",options:["快速排序","堆排序","归并排序","选择排序"],answer:2,explain:"归并排序稳定，且天然适合外部排序：分块读入内存排序后，多路归并写回磁盘。"}],resources:Q("hello","visualgo","usfca","mit6006","zju")},Ut={id:"ch06",slug:"binary-search",num:6,title:"二分查找",subtitle:"每次排除一半，但写对边界比背模板更难",level:3,minutes:60,tags:["408 查找","面试高频","O(log n)"],lead:"二分查找的思想只有一句话：每次比较中间元素，排除一半候选。但真正写代码时，mid 加一减一、循环条件是 < 还是 <=、区间是闭还是开，任何一个细节错了都会死循环或漏答案。这一章用两个动画把「标准二分」和「找第一个满足条件的位置」彻底拆开，并补上 408 的判定树与 ASL。",goals:["写出不会死循环的标准二分，并说清循环不变式","区分「找目标值」与「找第一个 ≥ target 的位置」两种模板","解释为什么 mid 要写 lo + (hi − lo) // 2","画出折半查找判定树，计算成功 / 失败 ASL"],blocks:[{type:"section",id:"s1",title:"标准二分：区间、mid、终止条件",html:`
<p>二分查找有两个前提：<strong>数据有序</strong>，且支持<strong>随机访问</strong>（数组可以，链表不行，因为找中点要 O(n)）。</p>
<p>下面是最常用的一种写法，区间取闭区间 <code>[lo, hi]</code>：</p>
<pre style="background:var(--panel-hover);border:1px solid var(--line);border-radius:10px;padding:12px 14px;overflow:auto"><code>lo, hi = 0, len(nums) - 1
while lo &lt;= hi:
    mid = lo + (hi - lo) // 2
    if nums[mid] == target:
        return mid
    if nums[mid] &lt; target:
        lo = mid + 1
    else:
        hi = mid - 1
return -1</code></pre>
<h3>三个必须想清楚的点</h3>
<ul>
  <li><strong>循环条件为什么是 lo &lt;= hi</strong>：区间是闭的，lo == hi 时还有一个元素没检查，必须再进一次循环。</li>
  <li><strong>为什么是 mid ± 1</strong>：mid 已经比较过，不可能是答案，所以新区间要排除它。写成 lo = mid 会在只剩两个元素时死循环。</li>
  <li><strong>为什么 mid 不写 (lo + hi) // 2</strong>：在 C / Java 中 lo + hi 可能溢出 int。Python 没有溢出问题，但养成 <code>lo + (hi − lo) // 2</code> 的习惯更稳妥。</li>
</ul>
<div class="callout"><b>循环不变式：</b>每一轮开始时，若目标存在，它一定在闭区间 [lo, hi] 内。循环结束时区间为空，说明目标不存在。</div>
<h3>复杂度</h3>
<p>每次区间长度减半，最多 <code>⌈log₂(n+1)⌉</code> 次比较，时间 <code>O(log n)</code>，空间 <code>O(1)</code>。n = 10⁶ 时最多约 20 次比较，这就是二分可怕的地方。</p>
<h3>二分的本质不是「有序」</h3>
<p>更准确地说，二分要求数据具有<strong>单调性 / 二段性</strong>：存在一个分界点，使得分界点一侧全部满足条件、另一侧全部不满足。有序只是最常见的单调性。理解这一点，才能做「二分答案」类题目。</p>
`},{type:"lab",id:"search"},{type:"section",id:"s2",title:"lower_bound：找第一个满足条件的位置",html:`
<p>标准二分只回答「在不在、在哪」。但很多题问的是：「第一个大于等于 target 的位置」「最后一个小于等于 target 的位置」「最小的可行解」。这时需要另一种模板。</p>
<h3>模板：找第一个 ≥ target 的下标</h3>
<pre style="background:var(--panel-hover);border:1px solid var(--line);border-radius:10px;padding:12px 14px;overflow:auto"><code>lo, hi = 0, len(nums)          # 区间 [lo, hi)
while lo &lt; hi:
    mid = (lo + hi) // 2
    if nums[mid] &gt;= target:
        hi = mid              # mid 可能是答案，保留
    else:
        lo = mid + 1
return lo                     # 第一个 ≥ target 的位置，可能等于 n</code></pre>
<p>注意这里用的是<strong>左闭右开</strong>区间：<code>hi</code> 一开始是 <code>n</code>，表示「没有答案」的哨兵位置。循环结束时 <code>lo == hi</code>，它就是答案。</p>
<h3>两种模板的对应关系</h3>
<div class="table-wrap">
  <table>
    <thead><tr><th>需求</th><th>判断条件</th><th>更新</th><th>返回</th></tr></thead>
    <tbody>
      <tr><td>第一个 ≥ target</td><td><code>nums[mid] >= target</code></td><td><code>hi = mid</code> / <code>lo = mid + 1</code></td><td><code>lo</code></td></tr>
      <tr><td>第一个 &gt; target</td><td><code>nums[mid] > target</code></td><td><code>hi = mid</code> / <code>lo = mid + 1</code></td><td><code>lo</code></td></tr>
      <tr><td>最后一个 ≤ target</td><td>反向思考：等价于「第一个 &gt; target」再减一</td><td>—</td><td><code>lo − 1</code></td></tr>
    </tbody>
  </table>
</div>
<div class="callout warn"><b>边界：</b><code>lower_bound</code> 可能返回 n（所有元素都小于 target）。调用方必须判断 <code>lo == n</code>，否则会越界。这是面试里最常见的扣分点。</div>
<h3>二分答案</h3>
<p>当题目要求「最小化最大值」「最大化最小值」时，可以二分答案 x，写一个 <code>check(x)</code> 判断是否可行，把最优化问题转成判定问题。前提是可行性关于 x 单调：x 越大越容易满足（或越难），才具备二段性。</p>
<p>典型题：「分割数组的最大值」「爱吃香蕉的珂珂」「在 D 天内送达包裹的能力」。这类题的难点不在二分，而在写出正确的 <code>check</code>。</p>
`},{type:"lab",id:"lower"},{type:"section",id:"s3",title:"408 视角：判定树与 ASL",html:`
<p>折半查找的过程可以画成一棵<strong>判定树</strong>：每个节点是一次比较，左子树是「小于」，右子树是「大于」。树的高度决定最大比较次数。</p>
<h3>性质</h3>
<ul>
  <li>n 个节点的判定树高度为 <code>⌈log₂(n+1)⌉</code>（或写成 <code>⌊log₂n⌋ + 1</code>）。</li>
  <li>最多比较次数 = 树高。</li>
  <li>成功 ASL = Σ(每个节点的层数) / n。</li>
  <li>失败 ASL 要补上外部失败节点，按「从根走到空指针的比较次数」计算。</li>
</ul>
<h3>例子：n = 11</h3>
<p>判定树前四层节点数分别为 1、2、4、4（最后一层不满）：</p>
<p style="text-align:center"><code>ASL成功 = (1×1 + 2×2 + 3×4 + 4×4) / 11 = 33/11 = 3</code></p>
<p>最大比较次数为 4，所以失败时最多也比较 4 次。</p>
<div class="callout exam"><b>408 常考：</b>「对长度为 n 的有序表进行折半查找，最多比较次数是多少」——答案 <code>⌈log₂(n+1)⌉</code>。n=1000 时约 10 次。还会让你画出判定树并求 ASL，注意是按「层数」算，不是按节点编号。</div>
<h3>折半查找 vs 二叉排序树</h3>
<div class="table-wrap">
  <table>
    <thead><tr><th></th><th>折半查找</th><th>二叉排序树</th></tr></thead>
    <tbody>
      <tr><td>存储</td><td>顺序表（数组）</td><td>链式存储</td></tr>
      <tr><td>插入删除</td><td>O(n)</td><td>O(log n)（平衡时）</td></tr>
      <tr><td>查找</td><td>O(log n)</td><td>平均 O(log n)，最坏 O(n)</td></tr>
      <tr><td>适用</td><td>静态数据</td><td>动态数据</td></tr>
    </tbody>
  </table>
</div>
<p>一句话：数据不动就二分，数据频繁增删就用平衡树或哈希。</p>
`},{type:"section",id:"s4",title:"常见错误与调试方法",html:`
<h3>五类死循环 / 漏解</h3>
<ul>
  <li><code>while lo &lt; hi</code> 却写 <code>hi = mid − 1</code>，导致区间收缩过头，漏掉答案。</li>
  <li><code>while lo &lt;= hi</code> 却写 <code>lo = mid</code>，只剩两个元素时 mid 一直等于 lo，死循环。</li>
  <li>区间是左闭右开，却返回 <code>lo − 1</code> 或初始化成 <code>n − 1</code>。</li>
  <li>有重复元素时，标准二分找到的「某一个」不一定是第一个 / 最后一个。</li>
  <li>二分答案时 <code>check</code> 写错，或上下界没有覆盖全部可能。</li>
</ul>
<h3>手推三步法</h3>
<ol>
  <li>用长度 0、1、2 的数组各手推一遍，检查是否越界、是否死循环。</li>
  <li>写出循环不变式，确认每次收缩都没有排除掉可能的答案。</li>
  <li>确认返回值的语义（下标？插入位置？是否存在？）。</li>
</ol>
<div class="callout"><b>实用建议：</b>面试时先写标准二分，再根据题目改成 lower_bound。不要一上来就追求「万能模板」，先把语义说清楚，比套模板更不容易错。</div>
<h3>Python 内置工具</h3>
<p><code>bisect_left(a, x)</code> 返回第一个 ≥ x 的位置，<code>bisect_right(a, x)</code> 返回第一个 &gt; x 的位置。手写时对不上，可以用它做对照测试。</p>
`}],labs:{search:{id:"search",title:"标准二分：区间如何对半收缩",desc:"观察 lo / hi / mid 的移动，以及每一轮排除了多少候选。",inputs:[{key:"nums",label:"有序数组（自动排序）",type:"text",value:"1, 3, 5, 7, 9, 11, 13, 15",wide:!0},{key:"target",label:"target",type:"number",value:7}],randomize:()=>{const t=Array.from({length:8},()=>1+Math.floor(Math.random()*20)).sort((e,n)=>e-n);return{nums:t.join(", "),target:String(t[Math.floor(Math.random()*t.length)])}},build:({nums:t,target:e})=>{const n=N(t,12).sort((c,m)=>c-m),o=Number(e);if(!Number.isFinite(o))throw new Error("target 必须是数字");const s=n.length,i=[];let l=0,d=s-1,a=0,p=-1;const r=(c,m,u={})=>{const f=n.map((v,w)=>w===m?u.found?"found":"compare":w<l||w>d?"ghost":"range"),h=H(n,{y:200,states:f,w:52,h:52}),g=[...q("标准二分查找",`target = ${o}，闭区间 [lo, hi]`),...h.els];return d>=l&&(g.push(J(h.cellX(l),h.cellX(d)+h.w,h.y+h.h+42,`候选 [${l}, ${d}]`,"blue")),g.push(E(h.centerX(l),h.y-12,`lo=${l}`,{color:"cyan"})),g.push(E(h.centerX(d),h.y-44,`hi=${d}`,{color:"violet"}))),m>=0&&m<s&&g.push(E(h.centerX(m),h.y+h.h+92,`mid=${m}`,{color:"amber"})),g.push(y(h.startX,h.y+h.h+140,`比较次数：${a}`,{size:12.5,color:"amber",mono:!0}),y(h.startX,h.y+h.h+164,"每轮排除一半，最多 ⌈log₂(n+1)⌉ 次比较",{size:11.5,color:"muted"})),S(c,g,{stats:{lo:l,hi:d,mid:m>=0?n[m]:"-",比较:a},codeLine:u.codeLine})};for(i.push(r(`初始：lo = 0，hi = ${s-1}，候选区间覆盖整个数组。`,-1,{codeLine:[1,2]}));l<=d;){const c=l+Math.floor((d-l)/2);if(a+=1,i.push(r(`取中点 mid = ${c}，arr[${c}] = ${n[c]}，与 target = ${o} 比较。`,c,{codeLine:[4,5]})),n[c]===o){p=c,i.push(r(`arr[${c}] == target，找到目标，返回下标 ${c}。`,c,{found:!0,codeLine:[6,7]}));break}n[c]<o?(i.push(r(`arr[${c}] = ${n[c]} < ${o}，目标只可能在右半边，lo = mid + 1 = ${c+1}。`,c,{codeLine:[8,9]})),l=c+1):(i.push(r(`arr[${c}] = ${n[c]} > ${o}，目标只可能在左半边，hi = mid − 1 = ${c-1}。`,c,{codeLine:[10,11]})),d=c-1)}return p<0?i.push(r(`lo > hi，候选区间为空，说明 ${o} 不存在，返回 −1。`,-1,{codeLine:[12]})):i.push(r(`回顾：${s} 个元素只用了 ${a} 次比较。二分的时间复杂度 O(log n)，空间 O(1)。`,p,{found:!0,codeLine:[6]})),i},code:`def binary_search(nums, target):
    lo, hi = 0, len(nums) - 1
    while lo <= hi:                 # 闭区间，lo == hi 仍要检查
        mid = lo + (hi - lo) // 2   # 防止整数溢出
        if nums[mid] == target:
            return mid
        if nums[mid] < target:
            lo = mid + 1            # 排除 mid
        else:
            hi = mid - 1            # 排除 mid
    return -1`,note:"闭区间 [lo, hi] 配 while lo <= hi、mid ± 1，是配套的，不能混用。混用就会出现死循环或漏解。"},lower:{id:"lower",title:"lower_bound：第一个 ≥ target 的位置",desc:"与标准二分不同，找到一个候选后不能立刻返回，要继续压缩右边界，直到区间为空。",inputs:[{key:"nums",label:"有序数组（可含重复）",type:"text",value:"1, 3, 3, 5, 7, 7, 9",wide:!0},{key:"target",label:"target",type:"number",value:6}],randomize:()=>({nums:Array.from({length:7},()=>1+Math.floor(Math.random()*8)).sort((e,n)=>e-n).join(", "),target:String(1+Math.floor(Math.random()*8))}),build:({nums:t,target:e})=>{const n=N(t,12).sort((r,c)=>r-c),o=Number(e);if(!Number.isFinite(o))throw new Error("target 必须是数字");const s=n.length,i=[];let l=0,d=s,a=-1;const p=(r,c,m={})=>{const u=n.map((g,v)=>v===c?m.found?"found":"compare":v>=l&&v<d?"range":v===a?"found":"ghost"),f=H(n,{y:200,states:u,w:52,h:52}),h=[...q("lower_bound",`找第一个 ≥ ${o} 的位置，区间 [lo, hi)`),...f.els];return l<d&&(h.push(E(f.centerX(l),f.y-12,`lo=${l}`,{color:"cyan"})),h.push(E(f.centerX(Math.min(d,s-1)),f.y-44,`hi=${d}`,{color:"violet"}))),c>=0&&c<s&&h.push(E(f.centerX(c),f.y+f.h+92,`mid=${c}`,{color:"amber"})),a>=0&&h.push(J(f.cellX(a),f.cellX(a)+f.w,f.y+f.h+42,"当前答案","green")),h.push(y(f.startX,f.y+f.h+140,`候选答案 ans = ${a<0?"未找到":a}`,{size:12.5,color:"amber",mono:!0}),y(f.startX,f.y+f.h+164,"条件 nums[mid] ≥ target 成立时，mid 可能是答案，保留并继续向左找",{size:11.5,color:"muted"})),S(r,h,{stats:{lo:l,hi:d,ans:a<0?"-":a},codeLine:m.codeLine})};for(i.push(p(`初始：lo = 0，hi = ${s}（哨兵位置），ans 未定。区间左闭右开。`,-1,{codeLine:[1,2]}));l<d;){const r=Math.floor((l+d)/2),c=n[r]>=o;i.push(p(`mid = ${r}，arr[${r}] = ${n[r]}，判断是否 ≥ ${o}：${c?"成立":"不成立"}。`,r,{codeLine:[3,4]})),c?(a=r,d=r,i.push(p(`成立，说明答案不可能在 mid 右边，hi = mid = ${r}，并记录 ans = ${r}。`,r,{codeLine:[5]}))):(l=r+1,i.push(p(`不成立，答案一定在 mid 右边，lo = mid + 1 = ${r+1}。`,r,{codeLine:[6,7]})))}return i.push(p(`lo == hi == ${l}，区间为空。${l===s?"所有元素都小于 target，返回 n（表示插入到末尾）。":`第一个 ≥ ${o} 的位置是 ${l}，arr[${l}] = ${n[l]}。`}`,-1,{codeLine:[8]})),i},code:`def lower_bound(nums, target):
    lo, hi = 0, len(nums)        # 左闭右开 [lo, hi)
    while lo < hi:
        mid = (lo + hi) // 2
        if nums[mid] >= target:
            hi = mid             # mid 可能是答案，不能排除
        else:
            lo = mid + 1
    return lo                    # 可能等于 len(nums)

# 变体：第一个 > target → 把 >= 改成 >
# 最后一个 <= target → lower_bound(> target) - 1`,note:"与标准二分最大的区别：找到 mid 满足条件后不返回，而是收缩右边界，继续找更靠左的答案。"}},codes:[{name:"Python",lang:"py",code:`from bisect import bisect_left, bisect_right


def binary_search(nums, target):
    """标准二分：返回任一匹配下标，找不到返回 -1"""
    lo, hi = 0, len(nums) - 1
    while lo <= hi:
        mid = lo + (hi - lo) // 2
        if nums[mid] == target:
            return mid
        if nums[mid] < target:
            lo = mid + 1
        else:
            hi = mid - 1
    return -1


def lower_bound(nums, target):
    """第一个 >= target 的位置，可能等于 len(nums)"""
    lo, hi = 0, len(nums)
    while lo < hi:
        mid = (lo + hi) // 2
        if nums[mid] >= target:
            hi = mid
        else:
            lo = mid + 1
    return lo


def search_range(nums, target):
    """在排序数组中查找目标值的左右边界"""
    left = bisect_left(nums, target)
    if left == len(nums) or nums[left] != target:
        return [-1, -1]
    right = bisect_right(nums, target) - 1
    return [left, right]


def guess_number(n, pick):
    """二分答案：猜数字"""
    lo, hi = 1, n
    while lo <= hi:
        mid = (lo + hi) // 2
        if mid == pick:
            return mid
        if mid < pick:
            lo = mid + 1
        else:
            hi = mid - 1
    return -1`},{name:"C 伪代码",lang:"c",code:`/* 408 风格：折半查找，返回下标，失败返回 -1 */
int BinarySearch(int a[], int n, int key) {
    int lo = 0, hi = n - 1, mid;
    while (lo <= hi) {
        mid = lo + (hi - lo) / 2;      /* 防溢出 */
        if (a[mid] == key) return mid;
        else if (a[mid] < key) lo = mid + 1;
        else hi = mid - 1;
    }
    return -1;
}

/* lower_bound：第一个 >= key 的位置 */
int LowerBound(int a[], int n, int key) {
    int lo = 0, hi = n;                /* [lo, hi) */
    while (lo < hi) {
        int mid = (lo + hi) / 2;
        if (a[mid] >= key) hi = mid;
        else lo = mid + 1;
    }
    return lo;                         /* 可能等于 n */
}

/* 最多比较次数：ceil(log2(n+1)) */
/* n = 1000 时最多 10 次 */`}],complexity:{title:"查找算法对比",rows:[["折半查找（数组）","O(log n)","O(log n)","O(1)","要求有序 + 随机访问"],["顺序查找","O(n)","O(n)","O(1)","无要求"],["二叉排序树查找","O(log n)","O(n)","O(1)","可能退化成链"],["哈希查找","O(1)","O(n)","O(n)","平均常数，最坏线性"],["lower_bound","O(log n)","O(log n)","O(1)","第一个满足条件的位置"]]},exam:{points:["折半查找最多比较次数 ⌈log₂(n+1)⌉。","判定树的构造与成功 / 失败 ASL 计算。","折半查找只适用于顺序存储的有序表，链表不行。","二分查找与二叉排序树在动态插入删除场景下的取舍。","有序表插入元素后仍保持有序，最少比较次数与移动次数。"],pitfalls:["把 while lo < hi 与 hi = mid − 1 混用导致漏解。","mid 写成 (lo + hi) / 2 在 C 中溢出。","认为二分一定要求「严格递增」，其实有重复值也可以（只是返回值语义不同）。","lower_bound 返回 n 时忘记判越界。"]},interview:{points:["写二分先说明区间定义（闭 / 左闭右开）与返回值语义。","能用 lower_bound 解决「第一个 / 最后一个」类问题。","二分答案题要能写出单调的 check 函数。","主动用长度 0、1、2 的测试用例验证边界。"],problems:[{name:"二分查找",diff:"简单",url:"https://leetcode.cn/problems/binary-search/"},{name:"在排序数组中查找元素的第一个和最后一个位置",diff:"中等",url:"https://leetcode.cn/problems/find-first-and-last-position-of-element-in-sorted-array/"},{name:"搜索旋转排序数组",diff:"中等",url:"https://leetcode.cn/problems/search-in-rotated-sorted-array/"},{name:"寻找旋转排序数组中的最小值",diff:"中等",url:"https://leetcode.cn/problems/find-minimum-in-rotated-sorted-array/"},{name:"爱吃香蕉的珂珂",diff:"中等",url:"https://leetcode.cn/problems/koko-eating-bananas/"}]},quiz:[{type:"concept",q:"二分查找要求数据满足的两个条件是？",options:["有序 + 链式存储","有序 + 支持随机访问","无序 + 支持随机访问","元素互不相同 + 有序"],answer:1,explain:"二分需要快速定位中点（随机访问）并依靠单调性排除一半候选（有序）。链表找中点是 O(n)，不适合二分。"},{type:"trace",q:"对长度 1000 的有序表折半查找，最多比较多少次？",options:["10","100","500","1000"],answer:0,explain:"最多比较次数为 ⌈log₂(1000+1)⌉ = 10。2⁹ = 512，2¹⁰ = 1024，所以需要 10 次。"},{type:"code",q:"闭区间二分中，循环条件写成 while lo <= hi，那么更新应该是？",options:["lo = mid, hi = mid","lo = mid + 1, hi = mid - 1","lo = mid - 1, hi = mid + 1","lo = mid + 1, hi = mid"],answer:1,explain:"mid 已经比较过，必须排除。闭区间配 mid ± 1，否则只剩两个元素时会死循环。"},{type:"concept",q:"mid = lo + (hi − lo) // 2 相比 (lo + hi) // 2 的好处是？",options:["更快","避免 lo + hi 整数溢出","结果更精确","支持负数"],answer:1,explain:"在 C / Java 中 lo + hi 可能超出 int 范围导致负数。减法形式先算差值，不会溢出。Python 无此问题，但习惯更通用。"},{type:"concept",q:"lower_bound 返回值的含义是？",options:["第一个等于 target 的下标","第一个大于等于 target 的下标","最后一个等于 target 的下标","target 出现的次数"],answer:1,explain:"lower_bound 返回第一个 ≥ target 的位置；若所有元素都小于 target，返回 n（越界哨兵）。"},{type:"trace",q:"数组 [1,3,3,5,7,7,9]，lower_bound(6) 返回？",options:["3","4","5","7"],answer:1,explain:"第一个 ≥ 6 的元素是 7，位于下标 4。注意不是第一个 7 的左边，而是第一个满足条件的下标。"},{type:"concept",q:"n = 11 的折半查找判定树，成功 ASL 是？",options:["2","2.5","3","3.5"],answer:2,explain:"四层节点数为 1、2、4、4，ASL = (1×1 + 2×2 + 3×4 + 4×4)/11 = 33/11 = 3。"},{type:"concept",q:"二分答案适用的问题通常具有什么特征？",options:["答案是字符串","可行性关于答案单调","数据无序","必须用递归"],answer:1,explain:"只有「答案 x 越大越容易满足（或越难满足）」这种单调性，才能二分。否则无法通过一次判定排除一半。"},{type:"concept",q:"折半查找与二叉排序树查找相比，主要劣势是？",options:["查找更慢","插入删除需要 O(n)","不能处理重复元素","空间更大"],answer:1,explain:"折半查找依赖有序数组，插入删除要搬移元素，O(n)；二叉排序树插入删除 O(log n)（平衡时），适合动态数据。"},{type:"trace",q:"数组 [1,2,3,4,5]，查找 5，标准闭区间二分第一次 mid 是？",options:["1","2","3","4"],answer:1,explain:"lo=0，hi=4，mid = 0 + (4−0)//2 = 2，对应值 3。所以第一次比较的是 3。"}],resources:Q("hello","visualgo","oi","leetcode150","zju")},Wt={id:"ch07",slug:"recursion",num:7,title:"递归与分治",subtitle:"把大问题交给同一种小问题，再用栈把它们收回来",level:3,minutes:70,tags:["408 算法设计","面试高频","分治"],lead:"递归不是「函数自己调用自己」这么简单，它是一种把问题规模缩小的建模方式。写对递归只需要三件事：终止条件、递推关系、状态回退。写快递归则需要看清调用树，避免重复计算。这一章用斐波那契调用树和汉诺塔，把「递归的执行过程」和「分治的拆分过程」分别可视化。",goals:["写出递归的三要素，并能把递归展开成调用树","分析递归的时间复杂度与空间复杂度（含调用栈）","理解分治的「分、治、合」三步，能写出快速幂","说清递归的重复计算问题，用记忆化消除它"],blocks:[{type:"section",id:"s1",title:"递归的三要素与调用栈",html:`
<p>任何正确的递归都必须回答三个问题：</p>
<ol>
  <li><strong>终止条件</strong>：什么时候不再递归，直接返回。少了它就会无限递归、栈溢出。</li>
  <li><strong>递推关系</strong>：大问题如何由更小的问题组合而成。例如 <code>fib(n) = fib(n−1) + fib(n−2)</code>。</li>
  <li><strong>状态回退</strong>：回溯类递归在返回前要撤销本层的修改，保证兄弟分支看到的是干净状态。</li>
</ol>
<h3>调用栈里发生了什么</h3>
<p>每次调用都会压入一个<strong>栈帧</strong>，保存参数、局部变量、返回地址。函数返回时栈帧弹出，把结果交还给上一层。所以递归的空间复杂度至少是 <code>O(递归深度)</code>。</p>
<div class="callout warn"><b>栈溢出：</b>Python 默认递归深度约 1000，超过就抛 RecursionError。DFS 很深的图、退化成链的树都可能触发；可以改成显式栈迭代，或调整递归深度限制（不推荐在生产环境这么做）。</div>
<h3>递归不一定慢，但重复递归一定慢</h3>
<p>朴素斐波那契递归的调用次数呈指数增长，因为 <code>fib(n−2)</code> 会被重复计算很多次。加上记忆化（缓存已算过的结果）后，每个状态只算一次，复杂度降为 <code>O(n)</code>。这正是动态规划的前身。</p>
<div class="table-wrap">
  <table>
    <thead><tr><th>版本</th><th>时间</th><th>空间</th><th>说明</th></tr></thead>
    <tbody>
      <tr><td>朴素递归</td><td>O(2ⁿ)</td><td>O(n)</td><td>大量重复子问题</td></tr>
      <tr><td>记忆化递归</td><td>O(n)</td><td>O(n)</td><td>自顶向下 + 缓存</td></tr>
      <tr><td>递推（迭代）</td><td>O(n)</td><td>O(1)</td><td>自底向上，只存前两项</td></tr>
    </tbody>
  </table>
</div>
`},{type:"lab",id:"fib"},{type:"section",id:"s2",title:"分治：分、治、合",html:`
<p>分治是递归的一种「结构性」用法，三步走：</p>
<ol>
  <li><strong>分（Divide）</strong>：把原问题拆成若干规模更小的子问题。</li>
  <li><strong>治（Conquer）</strong>：递归求解子问题；足够小时直接求解。</li>
  <li><strong>合（Combine）</strong>：把子问题的解合并成原问题的解。</li>
</ol>
<p>归并排序和快速排序都是分治：归并的「合」是 merge，快排的「分」是 partition。二分查找也是分治的退化形式——只递归一个子问题，所以复杂度是 log 而不是 n log n。</p>
<h3>分治的复杂度直觉</h3>
<p>若每次把问题分成 <code>a</code> 个规模为 <code>n/b</code> 的子问题，合并代价为 <code>O(n^d)</code>，则：</p>
<ul>
  <li><code>a = b^d</code>：总代价 <code>O(n^d log n)</code>（归并排序：a=2，b=2，d=1）。</li>
  <li><code>a &lt; b^d</code>：总代价由合并主导，<code>O(n^d)</code>。</li>
  <li><code>a &gt; b^d</code>：总代价由叶子主导，<code>O(n^(log_b a))</code>。</li>
</ul>
<p>这是主定理的简化版，足够解释常见分治算法。408 不要求证明，但面试可能问到。</p>
<h3>快速幂：分治的极简范例</h3>
<p>计算 <code>xⁿ</code> 时，若 n 为偶数，<code>xⁿ = (x^(n/2))²</code>；若 n 为奇数，<code>xⁿ = x · x^(n−1)</code>。每次规模减半，时间从 O(n) 降到 <code>O(log n)</code>。</p>
<div class="callout"><b>汉诺塔：</b>把 n 个盘从 A 移到 C，借助 B，可以拆成「n−1 个盘 A→B」「最大盘 A→C」「n−1 个盘 B→C」。移动次数满足 T(n)=2T(n−1)+1，解得 2ⁿ−1。它是理解递归拆分最直观的例子。</div>
`},{type:"lab",id:"hanoi"},{type:"section",id:"s3",title:"递归的四个坑",html:`
<h3>1. 重复计算</h3>
<p>斐波那契是典型。判断方法：画出调用树，看是否有相同参数的节点重复出现。有就加缓存（记忆化），或改成自底向上的递推。</p>
<h3>2. 递归深度过大</h3>
<p>深度为 n 的递归占 O(n) 栈空间。链表过长、图退化成链时会栈溢出。解决方式：改成显式栈迭代，或用 BFS。</p>
<h3>3. 状态没有回退</h3>
<p>回溯（排列、组合、N 皇后）中，进入分支前修改状态，返回后必须恢复。漏掉恢复会导致后续分支拿到脏数据，结果全错。</p>
<h3>4. 终止条件写错</h3>
<p>边界差一（如 <code>n &lt;= 1</code> 写成 <code>n &lt; 1</code>）、空输入未处理，都会导致无限递归或错误结果。写完先用最小输入手推一遍。</p>
<div class="callout exam"><b>408 考法：</b>给递归函数写执行结果、求调用次数、把递归改写成非递归。改写时用栈模拟系统调用栈：压入参数与「当前进行到哪一步」的标志。</div>
<h3>递归 vs 迭代怎么选</h3>
<ul>
  <li>问题天然递归（树、图、分治、回溯）→ 递归，代码清晰。</li>
  <li>深度可能很大、或性能敏感 → 迭代。</li>
  <li>有重复子问题 → 记忆化递归或 DP。</li>
</ul>
`},{type:"section",id:"s4",title:"面试与 408 的表达方式",html:`
<h3>面试答题结构</h3>
<ol>
  <li>先说递推关系与终止条件（这一步能体现你是否真的理解）。</li>
  <li>再写代码，注意边界。</li>
  <li>最后分析复杂度：时间看调用树节点数，空间看最大递归深度。</li>
</ol>
<h3>常见追问</h3>
<ul>
  <li>「会不会栈溢出？」——回答最大深度与输入规模的关系。</li>
  <li>「怎么优化？」——记忆化、改迭代、剪枝。</li>
  <li>「为什么这里有重复计算？」——画出调用树，指出相同参数的节点。</li>
</ul>
<div class="callout"><b>408 提醒：</b>递归题一定要写终止条件，并且说明「递归深度为 n，空间复杂度 O(n)」。很多同学只写时间 O(n)，漏掉栈空间，会被扣分。</div>
<h3>把递归改写成非递归</h3>
<p>以二叉树中序遍历为例：用显式栈保存「还没访问完的祖先」，一路向左压栈，弹出时访问并转向右子树。核心是把「系统帮你保存的返回地址」换成你自己维护的栈。</p>
`}],labs:{fib:{id:"fib",title:"递归调用树：fib(n) 到底算了多少次",desc:"一步步展开调用与返回，数清重复子问题的规模。",inputs:[{key:"n",label:"n",type:"number",value:4,min:2,max:6}],build:({n:t})=>{const e=Math.max(2,Math.min(6,Number(t)||4));let n=0;const o=$=>{const j={id:n++,k:$,children:[]};return $>1&&(j.children=[o($-1),o($-2)]),j},s=o(e);let i=0;const l=$=>{$.children.length?$.children.forEach(l):i+=1};l(s);const d=90,a=910,p=i>1?(a-d)/(i-1):0;let r=0;const c=($,j)=>{$.depth=j,$.y=96+j*64,$.children.length?($.children.forEach(V=>c(V,j+1)),$.x=($.children[0].x+$.children[1].x)/2):($.x=i===1?(d+a)/2:d+r*p,r+=1)};c(s,0);const m=[],u=$=>{m.push($),$.children.forEach(u)};u(s);const f=[],h=new Map,g=new Set,v=new Set;let w=0,O=0;const k=($,j,V={})=>{const b=[...q("fib(n) 调用树","同一个 fib(2) 会被重复调用多次，这就是指数复杂度的来源")];return m.forEach(x=>{const M=x===j?"compare":v.has(x.id)?"active":g.has(x.id)?"done":"idle";b.push(de(x.x,x.y,`f(${x.k})`,{r:Math.max(17,22-x.depth),state:M,size:10.5})),h.has(x.id)&&b.push(y(x.x,x.y+30,`= ${h.get(x.id)}`,{size:10,color:"green",align:"center",mono:!0})),x.children.forEach(F=>{b.push(C(x.x,x.y+20,F.x,F.y-20,{color:v.has(x.id)&&v.has(F.id)?"cyan":"line",width:1.2}))})}),b.push(z(40,486,`调用次数 ${w}`,{color:"amber",size:11}),z(180,486,`最大深度 ${O}`,{color:"violet",size:11}),z(330,486,V.label||"蓝色 = 正在执行",{color:"muted",size:11})),S($,b,{stats:{调用:w,深度:O},codeLine:V.codeLine})},L=$=>{w+=1,v.add($.id),O=Math.max(O,$.depth+1),f.push(k(`调用 fib(${$.k})，进入新的一层。参数入栈，等待子问题的结果。`,$,{codeLine:$.k<=1?[2,3]:[5]}));let j;if($.k<=1)return j=$.k,v.delete($.id),h.set($.id,j),g.add($.id),f.push(k(`命中终止条件：fib(${$.k}) 直接返回 ${j}。`,$,{codeLine:[3]})),j;const V=L($.children[0]),b=L($.children[1]);return j=V+b,v.delete($.id),h.set($.id,j),g.add($.id),f.push(k(`fib(${$.k}) = fib(${$.k-1}) + fib(${$.k-2}) = ${V} + ${b} = ${j}，返回上一层。`,$,{codeLine:[6]})),j};return f.push(k(`准备计算 fib(${e})。调用树会先一路向左，再回溯计算右子树。`,null,{codeLine:[1]})),L(s),f.push(k(`计算完成，fib(${e}) = ${h.get(s.id)}。总共发生了 ${w} 次调用，其中大量 fib(2)、fib(1) 被重复计算。加记忆化后每个状态只算一次，复杂度降为 O(n)。`,s,{codeLine:[1],label:"绿色 = 已返回"})),f},code:`def fib(n):
    if n <= 1:              # 终止条件
        return n
    return fib(n - 1) + fib(n - 2)   # 递推关系

# 调用树中 fib(2) 会被重复调用多次
# 时间 O(2^n)，空间 O(n)（递归栈）

def fib_memo(n, memo=None):
    if memo is None:
        memo = {}
    if n <= 1:
        return n
    if n in memo:           # 命中缓存
        return memo[n]
    memo[n] = fib_memo(n - 1, memo) + fib_memo(n - 2, memo)
    return memo[n]`,note:"递归的空间复杂度取决于最大深度，不是调用总次数。fib(n) 的树有指数个节点，但深度只有 n。"},hanoi:{id:"hanoi",title:"汉诺塔：分治的拆分过程",desc:"n 个盘从 A 移到 C，借助 B。观察每次递归如何把「n−1 个盘」整体搬运。",inputs:[{key:"n",label:"盘数 n",type:"number",value:3,min:2,max:4}],build:({n:t})=>{const e=Math.max(2,Math.min(4,Number(t)||3)),n={A:[],B:[],C:[]};for(let c=e;c>=1;c-=1)n.A.push(c);const o=[];let s=0;const i={A:220,B:500,C:780},l=420,d=26,a=176,p=(c,m={})=>{const u=[...q("汉诺塔",`目标：把 ${e} 个盘从 A 移到 C，每次只能移一个且大盘不能压小盘`)];return["A","B","C"].forEach(f=>{const h=i[f];u.push(C(h,160,h,l,{color:"line",width:3})),u.push(C(h-110,l,h+110,l,{color:"line",width:4})),u.push(y(h,l+24,f,{size:14,color:m.from===f||m.to===f?"cyan":"muted",align:"center",mono:!0,bold:!0})),n[f].forEach((g,v)=>{const w=44+g/e*(a-44),O=l-(v+1)*d,k=m.disk===g;u.push(Y(h-w/2,O,w,d-4,{color:k?"cyan":"line",fill:k?"rgba(34,211,238,0.18)":f==="A"?"rgba(34,211,238,0.06)":f==="B"?"rgba(167,139,250,0.07)":"rgba(52,211,153,0.07)",radius:7})),u.push(y(h,O+(d-4)/2,g,{size:11,color:"text",align:"center",mono:!0,bold:!0}))})}),u.push(z(40,486,`移动次数 ${s}`,{color:"amber",size:11}),z(190,486,`理论最少 ${2**e-1} 次`,{color:"violet",size:11}),y(400,486,m.note||"递归：先移 n−1 个到辅助柱，再移最大盘，最后移回 n−1 个",{size:11,color:"muted"})),S(c,u,{stats:{盘数:e,移动:s},codeLine:m.codeLine})};o.push(p(`初始：${e} 个盘都在 A 上，从上到下由小到大。要把它们整体搬到 C。`,{codeLine:[1],note:"注意：最底下的盘最大，必须先把它上面的 n−1 个盘全部移走"}));const r=(c,m,u,f)=>{if(c===0)return;r(c-1,m,f,u);const h=n[m].pop();n[u].push(h),s+=1,o.push(p(`第 ${s} 步：把盘 ${h} 从 ${m} 移到 ${u}。`,{from:m,to:u,disk:h,codeLine:[5,6],note:c===1?"只剩一个盘，直接移动":`移完最大的盘 ${c} 后，还要把 ${c-1} 个盘从 ${f} 移到 ${u}`})),r(c-1,f,u,m)};return r(e,"A","C","B"),o.push(p(`完成！共移动 ${s} 次，恰好等于 2^${e} − 1 = ${2**e-1}。递推式 T(n)=2T(n−1)+1，解得 T(n)=2ⁿ−1。`,{codeLine:[7],note:"移动次数呈指数增长：n=64 时约 1.8×10^19 次，这就是传说中「世界末日」的由来"})),o},code:`def hanoi(n, from_peg, to_peg, via_peg):
    if n == 0:                     # 终止条件
        return
    hanoi(n - 1, from_peg, via_peg, to_peg)  # 1. n-1 个移到辅助柱
    print(f"move disk {n}: {from_peg} -> {to_peg}")  # 2. 最大盘直接移
    hanoi(n - 1, via_peg, to_peg, from_peg)  # 3. n-1 个移到目标柱

# T(n) = 2T(n-1) + 1, T(0) = 0
# 解得 T(n) = 2^n - 1
# 空间 O(n)：递归深度为 n`,note:"汉诺塔的每一步都只移动一个盘，但整体思路是「把 n−1 个盘当成一个整体」。这正是分治的思维。"}},codes:[{name:"Python",lang:"py",code:`def factorial(n):
    """阶乘：时间 O(n)，空间 O(n)（递归栈）"""
    if n <= 1:
        return 1
    return n * factorial(n - 1)


def fib_memo(n, memo=None):
    """记忆化斐波那契：时间 O(n)，空间 O(n)"""
    if memo is None:
        memo = {}
    if n <= 1:
        return n
    if n in memo:
        return memo[n]
    memo[n] = fib_memo(n - 1, memo) + fib_memo(n - 2, memo)
    return memo[n]


def power(x, n):
    """快速幂：分治，时间 O(log n)"""
    if n == 0:
        return 1
    if n < 0:
        return 1 / power(x, -n)
    half = power(x, n // 2)
    if n % 2 == 0:
        return half * half
    return half * half * x


def merge_sort(nums):
    """分治排序：分 → 递归 → 合"""
    if len(nums) <= 1:
        return nums
    mid = len(nums) // 2
    left = merge_sort(nums[:mid])
    right = merge_sort(nums[mid:])
    return merge(left, right)


def generate_parentheses(n):
    """回溯：进入分支时加括号，返回时撤销"""
    res = []

    def dfs(path, open_cnt, close_cnt):
        if len(path) == 2 * n:
            res.append(path)
            return
        if open_cnt < n:
            dfs(path + "(", open_cnt + 1, close_cnt)
        if close_cnt < open_cnt:
            dfs(path + ")", open_cnt, close_cnt + 1)

    dfs("", 0, 0)
    return res`},{name:"C 伪代码",lang:"c",code:`/* 408 风格：递归求阶乘 */
int Factorial(int n) {
    if (n <= 1) return 1;          /* 终止条件 */
    return n * Factorial(n - 1);   /* 递推 */
}

/* 汉诺塔 */
void Hanoi(int n, char from, char to, char via) {
    if (n == 0) return;
    Hanoi(n - 1, from, via, to);
    printf("move %d: %c -> %c\\n", n, from, to);
    Hanoi(n - 1, via, to, from);
}

/* 快速幂：x^n */
long long FastPow(long long x, int n) {
    if (n == 0) return 1;
    long long half = FastPow(x, n / 2);
    if (n % 2 == 0) return half * half;
    return half * half * x;
}

/* 递归求二叉树高度 */
int TreeHeight(BiTree T) {
    if (T == NULL) return 0;
    int lh = TreeHeight(T->lchild);
    int rh = TreeHeight(T->rchild);
    return (lh > rh ? lh : rh) + 1;
}`}],complexity:{title:"常见递归 / 分治复杂度",rows:[["阶乘递归","O(n)","O(n)","O(n)","单链调用"],["朴素斐波那契","O(2ⁿ)","O(2ⁿ)","O(n)","重复子问题"],["记忆化斐波那契","O(n)","O(n)","O(n)","每个状态一次"],["快速幂","O(log n)","O(log n)","O(log n)","递归深度 log n"],["汉诺塔","O(2ⁿ)","O(2ⁿ)","O(n)","移动 2ⁿ−1 次"],["归并排序","O(n log n)","O(n log n)","O(n)","递归深度 log n"]]},exam:{points:["给递归函数，求调用次数、输出结果或时间复杂度。","把递归改写为非递归（用栈模拟）。","汉诺塔移动次数 2ⁿ−1 与递推式。","递归算法的空间复杂度要算调用栈。","树、图的递归遍历是 408 算法大题的基础。"],pitfalls:["漏写终止条件或边界差一。","只算时间不算递归栈空间。","回溯时忘记恢复状态。","认为递归一定比迭代慢（对分治问题不一定）。"]},interview:{points:["先说递推关系与终止条件，再写代码。","能画出调用树，解释重复计算与剪枝。","回溯题强调「选择 → 递归 → 撤销选择」三步。","分析复杂度时区分「调用次数」与「递归深度」。"],problems:[{name:"Pow(x, n)",diff:"中等",url:"https://leetcode.cn/problems/powx-n/"},{name:"括号生成",diff:"中等",url:"https://leetcode.cn/problems/generate-parentheses/"},{name:"全排列",diff:"中等",url:"https://leetcode.cn/problems/permutations/"},{name:"子集",diff:"中等",url:"https://leetcode.cn/problems/subsets/"},{name:"合并 K 个升序链表",diff:"困难",url:"https://leetcode.cn/problems/merge-k-sorted-lists/"}]},quiz:[{type:"concept",q:"递归函数必须包含的要素是？",options:["循环","终止条件与递推关系","全局变量","数组"],answer:1,explain:"递归必须有终止条件（否则无限递归）和递推关系（否则无法把大问题分解为小问题）。"},{type:"concept",q:"朴素递归斐波那契的时间复杂度是？",options:["O(n)","O(n log n)","O(2ⁿ)","O(n²)"],answer:2,explain:"调用树呈指数增长，fib(n−2) 被大量重复计算，总调用次数约为 O(2ⁿ)。加记忆化后降为 O(n)。"},{type:"concept",q:"递归算法的空间复杂度通常至少是？",options:["O(1)","O(log n)","O(递归深度)","O(调用总次数)"],answer:2,explain:"每层调用占一个栈帧，最大同时存在的栈帧数等于递归深度，因此空间至少 O(深度)。"},{type:"trace",q:"汉诺塔 n 个盘最少需要移动多少次？",options:["n","n²","2ⁿ − 1","n!"],answer:2,explain:"递推式 T(n)=2T(n−1)+1，T(1)=1，解得 T(n)=2ⁿ−1。n=3 时是 7 次。"},{type:"concept",q:"分治算法的三个步骤是？",options:["排序、查找、输出","分、治、合","入栈、出栈、访问","比较、交换、移动"],answer:1,explain:"分（拆分子问题）、治（递归求解）、合（合并结果）。归并排序的「合」是 merge，快排的「分」是 partition。"},{type:"concept",q:"快速幂把 xⁿ 的复杂度从 O(n) 降到 O(log n)，依赖的关键性质是？",options:["xⁿ = x + x^(n−1)","xⁿ = (x^(n/2))²","xⁿ = x · n","xⁿ = nˣ"],answer:1,explain:"每次把指数减半，先算 x^(n/2) 再平方，规模减半所以是 O(log n)。奇数时多乘一个 x。"},{type:"concept",q:"回溯算法中，递归返回前必须做什么？",options:["清空所有变量","撤销本层对状态的修改","重新排序","输出结果"],answer:1,explain:"回溯是「选择 → 递归 → 撤销选择」。若不撤销，兄弟分支会看到被污染的状态，导致结果错误。"},{type:"trace",q:"fib(4) 的朴素递归中，fib(2) 被调用了多少次？",options:["1","2","3","4"],answer:1,explain:"fib(4) → fib(3)+fib(2)；fib(3) → fib(2)+fib(1)。所以 fib(2) 一共出现 2 次（一次在 fib(4) 右子树，一次在 fib(3) 左子树）。"},{type:"concept",q:"递归深度过大导致栈溢出，最直接的解决办法是？",options:["增加全局变量","改成显式栈迭代或改用 BFS","把递归函数改名","减少参数"],answer:1,explain:"栈溢出源于调用栈帧过多。用显式栈模拟递归，或改用 BFS，可以把空间从递归深度转移到堆上的容器。"},{type:"concept",q:"归并排序的递归式 T(n)=2T(n/2)+O(n)，空间复杂度是？",options:["O(1)","O(log n)","O(n)","O(n log n)"],answer:2,explain:"合并需要 O(n) 的临时数组，递归栈是 O(log n)，两者取大，总空间 O(n)。"},{type:"code",q:`下面函数调用 f(3) 的返回值是？

 def f(n):
     if n <= 1:
         return 1
     return n * f(n - 1)`,options:["3","6","9","1"],answer:1,explain:"f(3) = 3 × f(2) = 3 × 2 × f(1) = 3 × 2 × 1 = 6，即 3 的阶乘。递归在 n ≤ 1 时终止。"}],resources:Q("hello","visualgo","mit6006","zju","oi")};function Yt(t){return t.map((e,n)=>({v:e,i:n,left:2*n+1<t.length?2*n+1:-1,right:2*n+2<t.length?2*n+2:-1,parent:n===0?-1:Math.floor((n-1)/2)}))}function Ae(t,e={}){const n=Nt(t,{y0:e.y0??105,dy:e.dy??72,r:e.r||20}),o=[];return n.forEach(s=>{const i=2*s.i+1,l=2*s.i+2;[i,l].forEach(d=>{d<n.length&&o.push(C(s.x,s.y+20,n[d].x,n[d].y-20,{color:e.edgeColor||"line",width:1.3}))})}),n.forEach(s=>{o.push(de(s.x,s.y,s.v,{r:e.r||20,state:e.stateOf?e.stateOf(s.i):"idle",size:12})),e.indexLabels&&o.push(y(s.x,s.y+32,s.i,{size:9,color:"muted",align:"center",mono:!0}))}),{els:o,nodes:n}}const Jt={id:"ch08",slug:"tree",num:8,title:"树与二叉树",subtitle:"层次结构、四种遍历，以及搜索树与堆两种秩序",level:4,minutes:95,tags:["408 必考","面试高频","递归"],lead:"树是算法里最重要的非线性结构：文件系统、DOM、数据库索引、编译器语法树都是树。二叉树又是树里最常考的一种。这一章先把「节点数、高度、完全二叉树编号」这些性质算清楚，再用动画走完前中后层四种遍历，最后落到二叉排序树与堆这两种「有秩序的树」。",goals:["用 n₀ = n₂ + 1 等性质做节点数计算","写出前 / 中 / 后 / 层序遍历，并说出各自用途","由「前序 + 中序」或「后序 + 中序」还原二叉树","手写 BST 插入 / 查找 / 删除，理解退化问题","说清堆的上浮下沉、建堆 O(n) 与堆排序流程"],blocks:[{type:"section",id:"s1",title:"树与二叉树的基本性质",html:`
<p>二叉树每个节点最多两个孩子，且左右孩子有顺序之分。几个必须记住的结论：</p>
<ul>
  <li>叶子节点数 <code>n₀</code> 与度为 2 的节点数 <code>n₂</code> 满足 <code>n₀ = n₂ + 1</code>。推导：节点总数 <code>n = n₀ + n₁ + n₂</code>，边数 <code>n − 1 = n₁ + 2n₂</code>，联立即得。</li>
  <li>第 i 层最多 <code>2^(i−1)</code> 个节点；高度为 h 的二叉树最多 <code>2^h − 1</code> 个节点。</li>
  <li>n 个节点的完全二叉树高度为 <code>⌊log₂n⌋ + 1</code>（或 <code>⌈log₂(n+1)⌉</code>）。</li>
  <li>完全二叉树按层编号（从 1 开始）：节点 i 的左孩子是 <code>2i</code>，右孩子是 <code>2i+1</code>，父节点是 <code>⌊i/2⌋</code>。</li>
  <li>n 个节点的二叉树有 <code>C(2n, n)/(n+1)</code> 种形态（卡特兰数），408 偶尔考小 n 的计数。</li>
</ul>
<div class="callout exam"><b>高频计算：</b>「一棵二叉树有 10 个度为 2 的节点，问叶子有多少个」——直接 <code>n₀ = n₂ + 1 = 11</code>。「有 n 个节点的完全二叉树，最后一个非叶节点编号是 ⌊n/2⌋」也是常考结论。</div>
<h3>存储方式</h3>
<ul>
  <li><strong>顺序存储</strong>：用数组按下标存，适合完全二叉树；普通二叉树会浪费大量空位。</li>
  <li><strong>链式存储</strong>：每个节点存 <code>left</code>、<code>right</code>（二叉链表），或再加 <code>parent</code>（三叉链表）。</li>
</ul>
<div class="table-wrap">
  <table>
    <thead><tr><th>概念</th><th>定义</th><th>408 常考</th></tr></thead>
    <tbody>
      <tr><td>满二叉树</td><td>每层都满，高度 h 有 2^h−1 个节点</td><td>叶子只在最后一层</td></tr>
      <tr><td>完全二叉树</td><td>除最后一层外全满，最后一层从左到右连续</td><td>可用数组存，编号关系成立</td></tr>
      <tr><td>二叉排序树</td><td>左子树 &lt; 根 &lt; 右子树</td><td>中序遍历有序</td></tr>
      <tr><td>平衡二叉树</td><td>左右子树高度差 ≤ 1</td><td>AVL 旋转，查找 O(log n)</td></tr>
      <tr><td>堆</td><td>完全二叉树 + 堆序（父 ≤ 子或父 ≥ 子）</td><td>数组存储，优先队列</td></tr>
    </tbody>
  </table>
</div>
`},{type:"section",id:"s2",title:"四种遍历：前、中、后、层",html:`
<p>遍历的本质是决定「什么时候访问根节点」：</p>
<ul>
  <li><strong>前序</strong>：根 → 左 → 右。用于复制树、序列化、打印目录结构。</li>
  <li><strong>中序</strong>：左 → 根 → 右。对二叉排序树来说，中序结果一定是升序。</li>
  <li><strong>后序</strong>：左 → 右 → 根。用于释放内存、计算子树信息（如高度、路径和）。</li>
  <li><strong>层序</strong>：用队列逐层访问，用于 BFS、按层打印、求最小深度。</li>
</ul>
<p>前三种的递归写法只差三行代码的顺序；层序需要队列：出队一个节点，访问它，再把左右孩子入队。</p>
<h3>由遍历序列还原二叉树</h3>
<ul>
  <li><strong>前序 + 中序</strong>：前序第一个是根，在中序里找到它，左边是左子树、右边是右子树，递归。</li>
  <li><strong>后序 + 中序</strong>：后序最后一个是根，同理。</li>
  <li><strong>前序 + 后序</strong>：<em>不能</em>唯一确定，因为无法区分只有一个孩子时它是左还是右。</li>
</ul>
<div class="callout exam"><b>408 必考：</b>给出两个序列还原树，或判断哪些序列组合可以唯一确定。记住「中序必须有」，因为只有中序能划分左右子树。</div>
<h3>非递归遍历</h3>
<p>前序用栈：弹出节点即访问，先把右孩子压栈、再压左孩子（这样左先出）。中序用栈：一路向左压栈，弹出访问后再转向右子树。后序最麻烦，可以按「根右左」遍历再反转，或用双栈。</p>
`},{type:"lab",id:"traversal"},{type:"section",id:"s3",title:"二叉排序树：插入、查找、删除",html:`
<p>BST 的规则：左子树所有节点小于根，右子树所有节点大于根。因此查找时每次可以排除一半（如果树平衡），中序遍历得到升序序列。</p>
<h3>插入</h3>
<p>从根开始比较：小于当前节点走左，大于走右，直到空位置挂上新节点。插入的节点一定成为叶子。</p>
<h3>删除（三种情况）</h3>
<ul>
  <li><strong>叶子</strong>：直接删。</li>
  <li><strong>只有一个孩子</strong>：用孩子替代它。</li>
  <li><strong>有两个孩子</strong>：用它<em>中序前驱</em>（左子树最大值）或<em>中序后继</em>（右子树最小值）替换它的值，再删除那个前驱 / 后继（它最多只有一个孩子）。</li>
</ul>
<h3>退化问题</h3>
<p>若按升序插入 1、2、3、4、5，BST 会退化成一条右斜链，查找变成 O(n)。平衡二叉树（AVL、红黑树）通过旋转维持高度 O(log n)，这就是数据库索引选择 B+ 树、Java 选择红黑树的原因。</p>
<div class="table-wrap">
  <table>
    <thead><tr><th>操作</th><th>平均</th><th>最坏</th><th>说明</th></tr></thead>
    <tbody>
      <tr><td>查找</td><td>O(log n)</td><td>O(n)</td><td>退化成链</td></tr>
      <tr><td>插入</td><td>O(log n)</td><td>O(n)</td><td>先查找再挂叶子</td></tr>
      <tr><td>删除</td><td>O(log n)</td><td>O(n)</td><td>找前驱 / 后继</td></tr>
    </tbody>
  </table>
</div>
<div class="callout"><b>面试点：</b>「BST 查找为什么是 O(log n)」要补一句「平衡时」。如果面试官追问最坏情况，就举有序插入退化的例子，并提到 AVL / 红黑树。</div>
`},{type:"lab",id:"bst"},{type:"section",id:"s4",title:"堆：完全二叉树 + 堆序",html:`
<p>堆是一棵<strong>完全二叉树</strong>，并且每个节点都满足「父 ≤ 子」（小根堆）或「父 ≥ 子」（大根堆）。因为是完全二叉树，堆可以直接用数组存，父子下标关系就是 <code>2i+1</code>、<code>2i+2</code>、<code>(i−1)/2</code>。</p>
<h3>上浮与下沉</h3>
<ul>
  <li><strong>上浮（sift-up）</strong>：插入新元素时放到数组末尾，然后不断与父节点比较，若违反堆序就交换，直到根。O(log n)。</li>
  <li><strong>下沉（sift-down）</strong>：取出堆顶后，把末尾元素放到堆顶，然后与较小的孩子比较并交换，直到叶子。O(log n)。</li>
</ul>
<h3>建堆为什么是 O(n)</h3>
<p>从最后一个非叶节点开始，依次向前对每个节点下沉。看起来是 O(n log n)，但大部分节点都在底层、下沉距离很短。精确求和后总代价是 <code>O(n)</code>。这是 408 与面试都爱考的「反直觉」结论。</p>
<h3>堆排序</h3>
<ol>
  <li>建大根堆：O(n)。</li>
  <li>重复 n−1 次：把堆顶（最大值）与末尾交换，堆大小减一，对新堆顶下沉。每次 O(log n)。</li>
  <li>总时间 O(n log n)，空间 O(1)，不稳定。</li>
</ol>
<div class="callout exam"><b>408 常考：</b>给一个数组，判断它是不是堆；画出插入 / 删除后的堆；建堆的比较次数；堆排序每一趟的结果。注意「大根堆」用于升序排序，「小根堆」用于降序。</div>
<h3>优先队列</h3>
<p>堆是实现优先队列的标准结构：插入 O(log n)，取最值 O(1)，弹出 O(log n)。Python 的 <code>heapq</code> 是小根堆；要大根堆可以存负数。</p>
`},{type:"lab",id:"heap"},{type:"section",id:"s5",title:"408 考点汇总与易错",html:`
<h3>必背结论</h3>
<ul>
  <li><code>n₀ = n₂ + 1</code>；完全二叉树高度 <code>⌊log₂n⌋ + 1</code>。</li>
  <li>完全二叉树编号：左 <code>2i</code>、右 <code>2i+1</code>、父 <code>⌊i/2⌋</code>（1 起始）。</li>
  <li>中序遍历 BST 得到升序序列。</li>
  <li>前序 + 中序 / 后序 + 中序可唯一还原；前序 + 后序不行。</li>
  <li>堆建堆 O(n)，插入 / 删除 O(log n)，堆排序 O(n log n)。</li>
  <li>n 个节点的二叉树高度最小为 <code>⌈log₂(n+1)⌉</code>，最大为 n。</li>
</ul>
<h3>易错点</h3>
<ul>
  <li>把「满二叉树」与「完全二叉树」混为一谈。</li>
  <li>计算节点数时忘记 <code>n₀ = n₂ + 1</code> 的推导条件。</li>
  <li>层序遍历用栈（应该用队列）。</li>
  <li>堆删除时把末尾元素放到堆顶后忘记下沉。</li>
  <li>BST 删除有两个孩子的节点时，直接删除导致结构断裂。</li>
</ul>
<div class="callout exam"><b>答题技巧：</b>树的计算题先画图。把节点数、边数、度数写成方程，绝大多数题都能解。遍历题先标出根，再划左右子树，不要凭感觉写序列。</div>
`}],labs:{traversal:{id:"traversal",title:"四种遍历：访问顺序如何产生",desc:"切换前序 / 中序 / 后序 / 层序，观察每个节点被访问的时机与最终序列。",inputs:[{key:"order",label:"遍历方式",type:"select",value:"pre",options:[{value:"pre",label:"前序 根左右"},{value:"in",label:"中序 左根右"},{value:"post",label:"后序 左右根"},{value:"level",label:"层序 BFS"}]}],build:({order:t})=>{const e=[8,4,12,2,6,10,14],n=Yt(e),o=[];if(t==="pre"){const p=r=>{r<0||r>=e.length||(o.push(r),p(n[r].left),p(n[r].right))};p(0)}else if(t==="in"){const p=r=>{r<0||r>=e.length||(p(n[r].left),o.push(r),p(n[r].right))};p(0)}else if(t==="post"){const p=r=>{r<0||r>=e.length||(p(n[r].left),p(n[r].right),o.push(r))};p(0)}else{const p=[0];for(;p.length;){const r=p.shift();o.push(r),n[r].left>=0&&p.push(n[r].left),n[r].right>=0&&p.push(n[r].right)}}const s={pre:"前序遍历",in:"中序遍历",post:"后序遍历",level:"层序遍历"},i=[],l=new Set;let d=-1;const a=(p,r)=>{const c=Ae(e,{stateOf:h=>h===r?"compare":l.has(h)?"done":"idle",indexLabels:!0,y0:100,dy:70}),m=o.filter(h=>l.has(h)).map(h=>e[h]),u=H(Array.from({length:7},(h,g)=>g<m.length?m[g]:""),{y:372,w:50,h:44,gap:8,states:Array.from({length:7},(h,g)=>g<m.length?g===m.length-1?"active":"done":"ghost"),indexLabels:!1}),f=[...q(`${s[t]}`,t==="level"?"用队列逐层访问":"递归：决定根在三步中的位置"),...c.els,y(60,344,"访问序列",{size:11,color:"muted",mono:!0}),...u.els];return d>=0&&f.push(z(760,100,`上一个：${e[d]}`,{color:"green",size:11})),S(p,f,{stats:{已访问:m.length,当前:r>=0?e[r]:"-"}})};return i.push(a(`准备${s[t]}。${t==="pre"?"根最先访问。":t==="in"?"左子树全部访问完才访问根。":t==="post"?"两个子树都访问完才访问根。":"用队列按层推进。"}`,-1)),o.forEach((p,r)=>{l.add(p),d=p,i.push(a(`第 ${r+1} 步：访问 ${e[p]}${t==="level"?"（出队并访问，左右孩子入队）":""}。`,p))}),i.push(a(`遍历完成，序列为 [${o.map(p=>e[p]).join(", ")}]。${t==="in"?"中序结果恰好升序，因为这是一棵 BST。":""}`,-1)),i},code:`def preorder(root):
    if not root:
        return
    visit(root)          # 根
    preorder(root.left)  # 左
    preorder(root.right) # 右


def inorder(root):
    if not root:
        return
    inorder(root.left)
    visit(root)          # 根在中间
    inorder(root.right)


def postorder(root):
    if not root:
        return
    postorder(root.left)
    postorder(root.right)
    visit(root)          # 根在最后


def level_order(root):
    from collections import deque
    q = deque([root] if root else [])
    while q:
        node = q.popleft()
        visit(node)
        if node.left: q.append(node.left)
        if node.right: q.append(node.right)`,note:"前中后序只差「visit(root)」放在哪一行。层序必须用队列，用栈会变成深度优先。"},bst:{id:"bst",title:"二叉排序树：插入与查找路径",desc:"依次插入节点，观察每次比较如何决定向左还是向右，以及树的形态如何变化。",inputs:[{key:"nums",label:"插入序列",type:"text",value:"50, 30, 70, 20, 40, 60, 80",wide:!0}],randomize:()=>({nums:[40,20,60,10,30,50,70].sort(()=>Math.random()-.5).join(", ")}),build:({nums:t})=>{const e=N(t,8),n={v:e[0],left:null,right:null},o=[];let s=1,i=0;const l=a=>a?1+Math.max(l(a.left),l(a.right)):0,d=(a,p={})=>{const{map:r}=Dt(n,{y0:110,dy:74,r:20}),c=[...q("二叉排序树","左子树 < 根 < 右子树，中序遍历得到升序")],m=u=>{if(!u)return;const f=r.get(u);[u.left,u.right].forEach(h=>{if(!h)return;const g=r.get(h);c.push(C(f.x,f.y+20,g.x,g.y-20,{color:"line",width:1.3}))}),m(u.left),m(u.right)};return m(n),[...r.entries()].forEach(([u,f])=>{const h=p.current===u,g=p.newNode===u;c.push(de(f.x,f.y,u.v,{r:20,state:g?"new":h?"compare":p.path?.includes(u)?"active":"idle",size:11.5}))}),c.push(z(40,486,`节点数 ${s}`,{color:"cyan",size:11}),z(160,486,`高度 ${l(n)}`,{color:"violet",size:11}),z(280,486,`比较 ${i} 次`,{color:"amber",size:11}),y(420,486,p.note||"小于当前节点走左，大于走右",{size:11,color:"muted"})),S(a,c,{stats:{节点:s,高度:l(n),比较:i}})};o.push(S("初始：只把第一个元素作为根节点。",[...q("二叉排序树","左子树 < 根 < 右子树，中序遍历得到升序"),de(B/2,190,n.v,{r:21,state:"new",size:12}),z(40,486,"节点数 1",{color:"cyan",size:11})],{stats:{节点:1,高度:1}}));for(let a=1;a<e.length;a+=1){const p=e[a];let r=n;const c=[];for(;;)if(i+=1,c.push(r),o.push(d(`插入 ${p}：与 ${r.v} 比较，${p<r.v?"更小，走左子树":"更大，走右子树"}。`,{current:r,path:[...c],note:`比较 ${p} 与 ${r.v}`})),p<r.v){if(!r.left){r.left={v:p,left:null,right:null};const m=r.left;s+=1,o.push(d(`左孩子为空，把 ${p} 挂在这里，成为新的叶子节点。`,{newNode:m,path:[...c]}));break}r=r.left}else if(p>r.v){if(!r.right){r.right={v:p,left:null,right:null};const m=r.right;s+=1,o.push(d(`右孩子为空，把 ${p} 挂在这里，成为新的叶子节点。`,{newNode:m,path:[...c]}));break}r=r.right}else{o.push(d(`${p} 已存在，BST 通常不插入重复值，跳过。`,{current:r,path:[...c]}));break}}return o.push(d(`插入完成。当前高度 ${l(n)}，平均查找长度约为 O(log n)；若插入序列有序，树会退化成链，查找变为 O(n)。`,{note:"平衡树（AVL / 红黑树）通过旋转避免退化"})),o},code:`class TreeNode:
    def __init__(self, v):
        self.v = v
        self.left = None
        self.right = None


def insert(root, v):
    if root is None:
        return TreeNode(v)
    if v < root.v:
        root.left = insert(root.left, v)
    elif v > root.v:
        root.right = insert(root.right, v)
    return root                 # 重复值不插入


def search(root, v):
    while root:
        if v == root.v:
            return True
        root = root.left if v < root.v else root.right
    return False`,note:"插入的节点一定成为叶子。BST 的查找路径与插入路径完全一致，比较次数就是路径长度。"},heap:{id:"heap",title:"小根堆：插入与上浮",desc:"依次插入元素，新元素放在数组末尾，然后与父节点比较、上浮到正确位置。",inputs:[{key:"nums",label:"插入序列",type:"text",value:"5, 3, 8, 1, 9, 2, 7",wide:!0}],randomize:()=>({nums:Array.from({length:7},()=>1+Math.floor(Math.random()*20)).join(", ")}),build:({nums:t})=>{const e=N(t,10),n=[],o=[];let s=0;const i=(l,d={})=>{const a=Ae(n,{stateOf:c=>c===d.current?"compare":d.swap?.includes(c)?"active":d.newIndex===c?"new":"idle",y0:96,dy:66,r:19,indexLabels:!0}),p=H(n,{y:372,w:46,h:40,gap:6,states:n.map((c,m)=>m===d.current?"compare":d.swap?.includes(m)?"active":d.newIndex===m?"new":"idle"),indexLabels:!1}),r=[...q("小根堆 · sift-up","完全二叉树 + 父节点不大于子节点"),...a.els,y(60,344,"数组存储",{size:11,color:"muted",mono:!0}),...p.els,z(40,486,`元素 ${n.length}`,{color:"cyan",size:11}),z(160,486,`比较 ${s} 次`,{color:"amber",size:11}),y(300,486,d.note||"父 = (i−1)//2，左 = 2i+1，右 = 2i+2",{size:11,color:"muted"})];return S(l,r,{stats:{大小:n.length,比较:s}})};return o.push(S("准备一个空堆。依次插入元素，每次插入后都通过上浮恢复堆序。",[...q("小根堆 · sift-up","完全二叉树 + 父节点不大于子节点"),y(60,300,"空堆",{size:14,color:"muted",align:"center"})],{stats:{大小:0}})),e.forEach(l=>{n.push(l);let d=n.length-1;for(o.push(i(`插入 ${l}：先放到数组末尾（下标 ${d}），此时可能违反堆序。`,{newIndex:d,note:`${l} 暂时放在末尾`}));d>0;){const a=Math.floor((d-1)/2);if(s+=1,o.push(i(`比较 ${n[d]} 与父节点 ${n[a]}（下标 ${a}）。`,{current:d,swap:[d,a],note:n[d]<n[a]?"子小于父，违反小根堆，需要交换":"子不小于父，堆序满足，停止"})),n[d]>=n[a])break;[n[d],n[a]]=[n[a],n[d]],o.push(i(`交换 ${n[a]} 与 ${n[d]}，${l} 上浮到下标 ${a}。`,{current:a,swap:[d,a]})),d=a}o.push(i(`插入 ${l} 完成，堆序恢复。`,{newIndex:d}))}),o.push(i(`全部插入完成。数组 [${n.join(", ")}] 满足：每个父节点都 ≤ 它的孩子。堆顶 ${n[0]} 就是最小值。`,{note:"取最小值 O(1)，插入/删除 O(log n)"})),o},code:`def heap_push(heap, x):
    heap.append(x)
    i = len(heap) - 1
    while i > 0:
        parent = (i - 1) // 2
        if heap[i] >= heap[parent]:
            break
        heap[i], heap[parent] = heap[parent], heap[i]
        i = parent


def heap_pop(heap):
    top = heap[0]
    last = heap.pop()
    if heap:
        heap[0] = last
        i = 0
        n = len(heap)
        while True:
            left, right = 2 * i + 1, 2 * i + 2
            small = i
            if left < n and heap[left] < heap[small]:
                small = left
            if right < n and heap[right] < heap[small]:
                small = right
            if small == i:
                break
            heap[i], heap[small] = heap[small], heap[i]
            i = small
    return top`,note:"上浮只看父节点，下沉要比较左右孩子中较小的那个。两者都是沿一条路径走，O(log n)。"}},codes:[{name:"Python",lang:"py",code:`class TreeNode:
    def __init__(self, val=0, left=None, right=None):
        self.val = val
        self.left = left
        self.right = right


def inorder(root, out=None):
    """中序遍历：BST 上得到升序"""
    if out is None:
        out = []
    if not root:
        return out
    inorder(root.left, out)
    out.append(root.val)
    inorder(root.right, out)
    return out


def level_order(root):
    """层序遍历：队列"""
    from collections import deque
    if not root:
        return []
    res, q = [], deque([root])
    while q:
        node = q.popleft()
        res.append(node.val)
        if node.left:
            q.append(node.left)
        if node.right:
            q.append(node.right)
    return res


def tree_height(root):
    if not root:
        return 0
    return 1 + max(tree_height(root.left), tree_height(root.right))


def is_balanced(root):
    """判断平衡二叉树：返回 (是否平衡, 高度)"""
    def check(node):
        if not node:
            return True, 0
        lb, lh = check(node.left)
        rb, rh = check(node.right)
        return lb and rb and abs(lh - rh) <= 1, 1 + max(lh, rh)

    return check(root)[0]


def build_from_pre_in(pre, ino):
    """由前序 + 中序还原二叉树"""
    if not pre:
        return None
    root_val = pre[0]
    idx = ino.index(root_val)
    root = TreeNode(root_val)
    root.left = build_from_pre_in(pre[1:idx + 1], ino[:idx])
    root.right = build_from_pre_in(pre[idx + 1:], ino[idx + 1:])
    return root`},{name:"C 伪代码",lang:"c",code:`/* 408 风格：二叉链表 */
typedef struct BiTNode {
    int data;
    struct BiTNode *lchild, *rchild;
} BiTNode, *BiTree;

/* 中序遍历（递归） */
void InOrder(BiTree T) {
    if (T == NULL) return;
    InOrder(T->lchild);
    visit(T);
    InOrder(T->rchild);
}

/* 中序遍历（非递归，用栈） */
void InOrder2(BiTree T) {
    InitStack(S);
    BiTree p = T;
    while (p != NULL || !IsEmpty(S)) {
        if (p != NULL) {
            Push(S, p);
            p = p->lchild;          /* 一路向左 */
        } else {
            Pop(S, p);
            visit(p);
            p = p->rchild;          /* 转向右子树 */
        }
    }
}

/* 求二叉树高度 */
int Height(BiTree T) {
    if (T == NULL) return 0;
    int l = Height(T->lchild);
    int r = Height(T->rchild);
    return (l > r ? l : r) + 1;
}

/* 层序遍历：用队列 */
void LevelOrder(BiTree T) {
    InitQueue(Q);
    if (T) EnQueue(Q, T);
    while (!IsEmpty(Q)) {
        DeQueue(Q, T);
        visit(T);
        if (T->lchild) EnQueue(Q, T->lchild);
        if (T->rchild) EnQueue(Q, T->rchild);
    }
}`}],complexity:{title:"二叉树相关操作复杂度",rows:[["前 / 中 / 后序遍历","O(n)","O(n)","O(h)","h 为树高，递归栈"],["层序遍历","O(n)","O(n)","O(w)","w 为最大宽度"],["BST 查找（平衡）","O(log n)","O(n)","O(1)","最坏退化成链"],["BST 插入 / 删除","O(log n)","O(n)","O(1)","平衡时对数"],["堆插入 / 删除","O(log n)","O(log n)","O(1)","沿一条路径上浮 / 下沉"],["建堆","O(n)","O(n)","O(1)","自底向下沉"],["堆排序","O(n log n)","O(n log n)","O(1)","不稳定"]]},exam:{points:["n₀ = n₂ + 1，完全二叉树高度与编号关系。","前序 + 中序 / 后序 + 中序还原二叉树。","BST 的插入、删除（三种情况）与中序有序性。","堆的判定、插入上浮、删除下沉、建堆 O(n)。","树 / 森林与二叉树的转换、哈夫曼树与带权路径长度。"],pitfalls:["把满二叉树当成完全二叉树。","层序遍历错用栈。","BST 删除两个孩子的节点时直接删，不找前驱 / 后继。","堆排序时混淆大根堆与升序的关系（升序用大根堆）。"]},interview:{points:["递归遍历是基础，非递归中序要能写。","树的高度、直径、最近公共祖先、层序按层输出是高频题。","BST 题优先利用「中序有序」这一性质。","堆用于 Top-K、合并 K 个链表、数据流中位数。"],problems:[{name:"二叉树的中序遍历",diff:"简单",url:"https://leetcode.cn/problems/binary-tree-inorder-traversal/"},{name:"二叉树的层序遍历",diff:"中等",url:"https://leetcode.cn/problems/binary-tree-level-order-traversal/"},{name:"验证二叉搜索树",diff:"中等",url:"https://leetcode.cn/problems/validate-binary-search-tree/"},{name:"二叉树的最近公共祖先",diff:"中等",url:"https://leetcode.cn/problems/lowest-common-ancestor-of-a-binary-tree/"},{name:"数组中的第 K 个最大元素",diff:"中等",url:"https://leetcode.cn/problems/kth-largest-element-in-an-array/"}]},quiz:[{type:"concept",q:"一棵二叉树有 10 个度为 2 的节点，叶子节点有多少个？",options:["9","10","11","12"],answer:2,explain:"由 n₀ = n₂ + 1 得叶子数 = 10 + 1 = 11。这个结论与度为 1 的节点数无关。"},{type:"concept",q:"完全二叉树有 n 个节点，高度是？",options:["n/2","⌊log₂n⌋ + 1","⌈log₂n⌉","n"],answer:1,explain:"完全二叉树高度为 ⌊log₂n⌋ + 1，也等于 ⌈log₂(n+1)⌉。例如 n=7 时高度 3。"},{type:"concept",q:"二叉排序树的中序遍历结果一定是？",options:["降序","升序","与插入顺序一致","随机"],answer:1,explain:"BST 满足左 < 根 < 右，中序按「左根右」访问，因此得到严格升序（无重复值时）。"},{type:"concept",q:"由哪两组遍历序列可以唯一确定一棵二叉树？",options:["前序 + 后序","前序 + 中序","层序 + 后序","前序 + 层序"],answer:1,explain:"中序能划分左右子树，所以「前序 + 中序」或「后序 + 中序」可以唯一还原。前序 + 后序无法区分只有一个孩子时的左右。"},{type:"concept",q:"层序遍历应该使用什么数据结构？",options:["栈","队列","堆","哈希表"],answer:1,explain:"层序需要先进先出，用队列。用栈会变成深度优先，得到前序或后序的变体。"},{type:"concept",q:"向小根堆插入元素后，恢复堆序的操作是？",options:["下沉","上浮","旋转","重新建堆"],answer:1,explain:"新元素放在数组末尾，然后不断与父节点比较并交换，即上浮（sift-up），最多 log n 次。"},{type:"concept",q:"建堆的时间复杂度是？",options:["O(n)","O(n log n)","O(log n)","O(n²)"],answer:0,explain:"从最后一个非叶节点开始下沉，大部分节点在底层、下沉距离短，求和后总代价为 O(n)。这是反直觉但重要的结论。"},{type:"trace",q:"小根堆数组 [1,3,2,9,5,8]，插入 0 后数组形态是？",options:["[0,3,1,9,5,8,2]","[0,1,2,3,5,8,9]","[0,2,1,9,5,8,3]","[1,0,2,9,5,8,3]"],answer:0,explain:"0 放在末尾（下标 6），与父节点 2（下标 2）交换，再与父节点 1（下标 0）交换，最终数组为 [0,3,1,9,5,8,2]。"},{type:"concept",q:"BST 删除一个有两个孩子的节点，通常的做法是？",options:["直接删除整棵子树","用它中序前驱或后继的值替换，再删除前驱/后继","把左孩子接到父节点","把树重新建一遍"],answer:1,explain:"中序前驱是左子树最大值、后继是右子树最小值，它们最多只有一个孩子，替换后转化为简单删除。"},{type:"concept",q:"堆排序（升序）应该使用？",options:["小根堆","大根堆","任意堆","不需要堆"],answer:1,explain:"升序排序用大根堆：每次把堆顶最大值换到末尾，再对剩余部分下沉，最终得到升序数组。"},{type:"code",q:`对下面二叉树执行中序遍历，输出序列是？

      4
     / \\
    2   6
   / \\
  1   3`,options:["4 2 1 3 6","1 2 3 4 6","1 3 2 6 4","4 2 6 1 3"],answer:1,explain:"中序是「左 → 根 → 右」：先访问左子树得到 1、2、3，再访问根 4，最后访问右子树 6，序列为 1 2 3 4 6。"}],resources:Q("hello","visualgo","usfca","zju","oi")},I=[{id:"A",x:120,y:175},{id:"B",x:270,y:105},{id:"C",x:270,y:280},{id:"D",x:420,y:190},{id:"E",x:565,y:105},{id:"F",x:565,y:290},{id:"G",x:690,y:190}],xe=[["A","B",4],["A","C",2],["B","C",1],["B","D",5],["C","D",8],["C","E",10],["D","E",2],["D","F",6],["E","F",3],["E","G",4],["F","G",2]];function Te(t={}){const e=[],n=new Map(I.map(s=>[s.id,s])),o=t.highlightEdges||[];return xe.forEach(([s,i,l])=>{const d=n.get(s),a=n.get(i),p=a.x-d.x,r=a.y-d.y,c=Math.hypot(p,r)||1,m=o.some(([u,f])=>u===s&&f===i||u===i&&f===s);e.push(C(d.x+p/c*22,d.y+r/c*22,a.x-p/c*22,a.y-r/c*22,{color:m?"amber":"line",width:m?3:1.5})),t.weights!==!1&&e.push(y((d.x+a.x)/2,(d.y+a.y)/2-9,l,{size:11,color:m?"amber":"muted",align:"center",mono:!0}))}),I.forEach(s=>{const i=t.stateOf?t.stateOf(s.id):"idle";e.push(de(s.x,s.y,s.id,{r:22,state:i,size:14})),t.labels?.[s.id]&&e.push(y(s.x,s.y-36,t.labels[s.id],{size:10,color:"cyan",align:"center",mono:!0}))}),{els:e,pos:n}}const Zt={id:"ch09",slug:"graph",num:9,title:"图",subtitle:"点与边的关系网：遍历、最短路、拓扑排序",level:5,minutes:95,tags:["408 必考","面试高频","BFS / DFS"],lead:"图是现实世界最通用的建模方式：社交关系、路线规划、依赖关系、状态转移，都是图。图难在「选择」——用矩阵还是邻接表、BFS 还是 DFS、Dijkstra 还是 Floyd。这一章用动画把 BFS / DFS 的扩展顺序和 Dijkstra 的松弛过程走一遍，帮你把手算题变成直觉。",goals:["根据稀疏 / 稠密选择邻接表或邻接矩阵，并算出空间","手写 BFS 与 DFS，说明它们分别适合什么问题","手工模拟 Dijkstra，写出每轮的 dist 与 prev","判断有向图是否有环，写出拓扑排序序列"],blocks:[{type:"section",id:"s1",title:"图的存储：矩阵与邻接表",html:`
<p>图由顶点集合 V 与边集合 E 组成。按边是否有方向分有向图 / 无向图，按边是否有权重分带权图 / 无权图。</p>
<h3>两种存储方式</h3>
<div class="table-wrap">
  <table>
    <thead><tr><th></th><th>邻接矩阵</th><th>邻接表</th></tr></thead>
    <tbody>
      <tr><td>空间</td><td><code>O(V²)</code></td><td><code>O(V + E)</code></td></tr>
      <tr><td>判断边 (u,v) 是否存在</td><td><code>O(1)</code></td><td><code>O(deg(u))</code></td></tr>
      <tr><td>遍历某点所有邻居</td><td><code>O(V)</code></td><td><code>O(deg(u))</code></td></tr>
      <tr><td>适用</td><td>稠密图</td><td>稀疏图</td></tr>
      <tr><td>无向图存储</td><td>对称矩阵，可压缩</td><td>每条边存两次</td></tr>
    </tbody>
  </table>
</div>
<p>无向图有 <code>Σdeg(v) = 2E</code>；有向图有 <code>Σ入度 = Σ出度 = E</code>。这两个公式在 408 选择题里经常用来反推边数。</p>
<h3>其它概念</h3>
<ul>
  <li><strong>连通图</strong>：任意两点都有路径。n 个顶点的连通图至少 n−1 条边（树），最多 <code>n(n−1)/2</code> 条边（完全图）。</li>
  <li><strong>强连通图</strong>：有向图中任意两点互相可达。</li>
  <li><strong>生成树</strong>：连通图的极小连通子图，含 n 个顶点、n−1 条边。</li>
  <li><strong>稠密图</strong>用 Prim（O(V²)），<strong>稀疏图</strong>用 Kruskal（O(E log E)）。</li>
</ul>
<div class="callout"><b>选型直觉：</b>V 是几万、E 也是几万，邻接矩阵就爆内存了，必须用邻接表；V 只有几百且边很多，矩阵更简单、判断边更快。</div>
`},{type:"section",id:"s2",title:"BFS 与 DFS：两种扩展顺序",html:`
<p>两种遍历都要记录「访问过」的集合，避免重复访问与死循环。区别在于用队列还是栈：</p>
<ul>
  <li><strong>BFS</strong>：用队列。先访问起点，把它所有邻居入队，再依次处理。效果是<em>一层一层</em>向外扩散。</li>
  <li><strong>DFS</strong>：用栈（或递归）。沿一条路走到黑，走不动再回退。效果是<em>一条路深入到底</em>。</li>
</ul>
<h3>复杂度</h3>
<p>邻接表：每个顶点访问一次、每条边检查两次，<code>O(V + E)</code>。邻接矩阵：每个顶点都要扫描一整行，<code>O(V²)</code>。</p>
<h3>什么时候用哪个</h3>
<div class="table-wrap">
  <table>
    <thead><tr><th>问题</th><th>选择</th><th>原因</th></tr></thead>
    <tbody>
      <tr><td>无权图最短路径</td><td>BFS</td><td>按层扩展，第一次到达即最短</td></tr>
      <tr><td>连通分量 / 岛屿数量</td><td>DFS 或 BFS</td><td>把能到达的点标记完</td></tr>
      <tr><td>拓扑排序</td><td>DFS / Kahn</td><td>后序逆序或入度为零</td></tr>
      <tr><td>判断二分图</td><td>BFS 染色</td><td>层数奇偶即颜色</td></tr>
      <tr><td>路径存在性</td><td>DFS</td><td>不关心最短</td></tr>
    </tbody>
  </table>
</div>
<div class="callout warn"><b>易错：</b>BFS 的「访问标记」要在<strong>入队时</strong>就打，不能等出队才打，否则同一个点可能被重复入队，复杂度退化。DFS 递归版要注意递归深度。</div>
<h3>连通分量</h3>
<p>对每个未访问的顶点启动一次 BFS / DFS，能标记到的所有点构成一个连通分量。外层循环的次数就是连通分量个数。这是「岛屿数量」「省份数量」的核心。</p>
`},{type:"lab",id:"traverse"},{type:"section",id:"s3",title:"Dijkstra：贪心地确定最短路",html:`
<p>Dijkstra 解决<strong>非负权</strong>单源最短路。维护一个 <code>dist</code> 数组，初始时起点为 0、其余为 ∞，每轮：</p>
<ol>
  <li>从未确定的顶点中，选出 <code>dist</code> 最小的 u，标记为已确定。</li>
  <li>用 u 去「松弛」它的邻居 v：若 <code>dist[u] + w(u,v) &lt; dist[v]</code>，就更新 <code>dist[v]</code> 与 <code>prev[v]</code>。</li>
</ol>
<p>正确性依赖一个事实：所有边权非负，所以当前 dist 最小的点不可能再被其它路径变得更短。若存在负权边，这个前提被破坏，必须用 Bellman-Ford 或 SPFA。</p>
<h3>复杂度</h3>
<ul>
  <li>朴素实现（每次线性找最小）：<code>O(V²)</code>，适合稠密图。</li>
  <li>优先队列优化：<code>O((V+E) log V)</code>，适合稀疏图。</li>
  <li>空间：<code>O(V + E)</code>（dist、prev、邻接表）。</li>
</ul>
<h3>408 手算模板</h3>
<p>画一张表：每列是一个顶点，每行是一轮。写清楚「已确定集合 S」「每轮选出的 u」「松弛后各点 dist」。最后按 prev 反向追溯路径。不要跳步，过程分比结果更值钱。</p>
<div class="callout exam"><b>常考对比：</b>Dijkstra 不能处理负权；Floyd 可以处理负权但不能有负环，时间 O(V³)，求所有点对；Bellman-Ford 可判负环，O(VE)。</div>
<h3>为什么不能有负权</h3>
<p>反例：A→B 权 2，A→C 权 5，C→B 权 −4。第一轮会确定 B（dist=2），但实际 A→C→B = 1 更短。说明「当前最小」不再安全。</p>
`},{type:"lab",id:"dijkstra"},{type:"section",id:"s4",title:"拓扑排序与最小生成树",html:`
<h3>拓扑排序（AOV 网）</h3>
<p>有向无环图（DAG）的拓扑序列满足：每条边 u→v 中，u 都排在 v 前面。两种做法：</p>
<ul>
  <li><strong>Kahn 算法</strong>：统计入度，把入度为 0 的点入队；出队一个点就把它加入结果，并让所有邻居入度减一；新的 0 入度点继续入队。若最后结果不足 V 个，说明有环。</li>
  <li><strong>DFS</strong>：后序遍历，把节点加入结果头部（或最后反转）。若 DFS 遇到正在访问的节点，说明有环。</li>
</ul>
<p>复杂度都是 <code>O(V + E)</code>。408 常考：给一个有向图，写出所有可能的拓扑序列，或判断某个序列是否合法。</p>
<h3>最小生成树（MST）</h3>
<div class="table-wrap">
  <table>
    <thead><tr><th>算法</th><th>思路</th><th>复杂度</th><th>适用</th></tr></thead>
    <tbody>
      <tr><td>Prim</td><td>从一个点开始，每次加入连接「已选集合」与「未选集合」的最小边</td><td>O(V²)</td><td>稠密图</td></tr>
      <tr><td>Kruskal</td><td>所有边排序，依次加入不构成环的边（并查集判环）</td><td>O(E log E)</td><td>稀疏图</td></tr>
    </tbody>
  </table>
</div>
<p>两者都是贪心，结果的总权值相同（可能有多棵不同的 MST）。「不能构成环」是关键约束。</p>
<div class="callout exam"><b>408 高频：</b>给图让手算 Prim / Kruskal 的选边顺序；判断拓扑序列是否合法；判断关键路径（AOE 网）的最早 / 最晚开始时间。这些都在选择题里反复出现。</div>
<h3>关键路径（AOE）</h3>
<p>顶点的最早开始时间 <code>ve</code> 按拓扑序正推，最晚开始时间 <code>vl</code> 按逆拓扑序反推。边的最早开始 <code>e = ve(u)</code>，最晚开始 <code>l = vl(v) − w</code>，<code>e == l</code> 的活动就是关键活动，连起来就是关键路径。缩短关键活动才能缩短总工期。</p>
`},{type:"section",id:"s5",title:"408 考点与面试问法",html:`
<h3>408 必背</h3>
<ul>
  <li>无向图 <code>Σdeg = 2E</code>；有向图入度和 = 出度和 = E。</li>
  <li>n 个顶点的连通图至少 n−1 条边；完全无向图 <code>n(n−1)/2</code> 条边。</li>
  <li>邻接矩阵空间 O(V²)，邻接表 O(V+E)。</li>
  <li>BFS / DFS 邻接表 O(V+E)，矩阵 O(V²)。</li>
  <li>Dijkstra 不能负权；Floyd O(V³) 可负权不可负环。</li>
  <li>拓扑排序 O(V+E)，结果不唯一。</li>
  <li>Prim O(V²) 稠密；Kruskal O(E log E) 稀疏。</li>
</ul>
<h3>易错</h3>
<ul>
  <li>BFS 出队才标记访问，导致重复入队。</li>
  <li>把 Dijkstra 用在有负权的图上。</li>
  <li>拓扑排序结果不足 V 个却认为正常（实际有环）。</li>
  <li>把「连通」与「强连通」混淆。</li>
  <li>Kruskal 选边时忘记用并查集判环。</li>
</ul>
<h3>面试问法</h3>
<ul>
  <li>「岛屿数量」→ DFS / BFS 连通分量。</li>
  <li>「课程表」→ 拓扑排序判环。</li>
  <li>「网络延迟时间」→ Dijkstra。</li>
  <li>「单词接龙」→ BFS 最短转换序列。</li>
  <li>「最小基因变化」→ BFS + 状态去重。</li>
</ul>
<div class="callout"><b>表达建议：</b>面试写图算法时，先说「图怎么存」（邻接表），再说「访问标记放在哪」，最后说复杂度。这三点说清楚，代码基本不会出大错。</div>
`}],labs:{traverse:{id:"traverse",title:"BFS / DFS：扩展顺序对照",desc:"切换算法与起点，观察队列 / 栈的内容变化，以及节点被访问的先后顺序。",inputs:[{key:"alg",label:"算法",type:"select",value:"bfs",options:[{value:"bfs",label:"BFS 队列"},{value:"dfs",label:"DFS 栈"}]},{key:"start",label:"起点",type:"select",value:"A",options:["A","B","C","D","E","F","G"]}],build:({alg:t,start:e})=>{const n=I.some(r=>r.id===e)?e:"A",o=new Map(I.map(r=>[r.id,[]]));xe.forEach(([r,c])=>{o.get(r).push(c),o.get(c).push(r)}),o.forEach(r=>r.sort());const s=[],i=new Set,l=[],d=[],a={},p=(r,c,m={})=>{const u=Te({weights:!1,stateOf:h=>h===c?"compare":i.has(h)?"done":d.includes(h)?"active":"idle",labels:a}),f=[...q(t==="bfs"?"BFS 广度优先":"DFS 深度优先",t==="bfs"?"队列：一层一层向外扩散":"栈：一条路走到黑"),...u.els,z(40,400,t==="bfs"?"队列（左出右进）":"栈（右进右出）",{color:"violet",size:11}),y(40,430,d.length?d.join("  "):"（空）",{size:13,color:"text",mono:!0}),z(40,466,`访问顺序：${l.length?l.join(" → "):"—"}`,{color:"green",size:11})];return S(r,f,{stats:{容器:d.length,已访问:i.size},codeLine:m.codeLine})};if(t==="bfs"){for(i.add(n),d.push(n),s.push(p(`BFS 从 ${n} 开始：先访问起点，并立即标记为已访问，然后入队。`,n,{codeLine:[2,3,4]}));d.length;){const r=d.shift();l.push(r),a[r]=`第 ${l.length} 个`,s.push(p(`出队 ${r}，访问它。接下来把 ${r} 所有未访问的邻居入队。`,r,{codeLine:[5,6]})),o.get(r).forEach(c=>{i.has(c)||(i.add(c),d.push(c),s.push(p(`邻居 ${c} 未访问：标记并入队。入队时就标记，避免重复入队。`,c,{codeLine:[7,8]})))})}s.push(p(`队列为空，BFS 结束。访问顺序：${l.join(" → ")}。每个点只入队一次，复杂度 O(V+E)。`,"",{codeLine:[9]}))}else{for(d.push(n),s.push(p(`DFS 从 ${n} 开始：把起点压栈。`,n,{codeLine:[2,3]}));d.length;){const r=d.pop();if(i.has(r)){s.push(p(`弹出 ${r}，它已被访问过，跳过。`,r,{codeLine:[5,6]}));continue}i.add(r),l.push(r),a[r]=`第 ${l.length} 个`,s.push(p(`弹出 ${r}，访问它。然后把未访问的邻居压栈（为了按字母顺序访问，逆序压栈）。`,r,{codeLine:[7,8]})),[...o.get(r).filter(m=>!i.has(m))].reverse().forEach(m=>{d.push(m),s.push(p(`把邻居 ${m} 压栈。下一次会先弹出栈顶元素。`,m,{codeLine:[9]}))})}s.push(p(`栈为空，DFS 结束。访问顺序：${l.join(" → ")}。复杂度 O(V+E)。`,"",{codeLine:[10]}))}return s},code:`def bfs(graph, start):
    visited = {start}
    q = deque([start])
    order = []
    while q:
        u = q.popleft()
        order.append(u)
        for v in graph[u]:
            if v not in visited:
                visited.add(v)     # 入队时就标记
                q.append(v)
    return order


def dfs(graph, start):
    visited = set()
    stack = [start]
    order = []
    while stack:
        u = stack.pop()
        if u in visited:
            continue
        visited.add(u)
        order.append(u)
        for v in reversed(graph[u]):
            if v not in visited:
                stack.append(v)
    return order`,note:"BFS 的访问标记必须在入队时完成；DFS 用迭代时，出栈后要再判一次是否访问过。"},dijkstra:{id:"dijkstra",title:"Dijkstra：逐轮松弛",desc:"每轮选出 dist 最小的未确定节点，松弛它的邻居。观察 dist 与 prev 如何更新。",inputs:[{key:"start",label:"起点",type:"select",value:"A",options:["A","B","C","D","E","F","G"]}],build:({start:t})=>{const e=I.some(r=>r.id===t)?t:"A",n=new Map(I.map(r=>[r.id,[]]));xe.forEach(([r,c,m])=>{n.get(r).push([c,m]),n.get(c).push([r,m])}),n.forEach(r=>r.sort((c,m)=>c[0].localeCompare(m[0])));const o=Object.fromEntries(I.map(r=>[r.id,1/0])),s=Object.fromEntries(I.map(r=>[r.id,null])),i=new Set;o[e]=0;const l=[];let d=0;const a=(r,c,m={})=>{const u=Te({stateOf:v=>v===c?"compare":i.has(v)?"done":o[v]<1/0?"active":"idle",highlightEdges:m.edges||[],labels:Object.fromEntries(I.map(v=>[v.id,o[v.id]===1/0?"∞":String(o[v.id])]))}),f=730,h=92,g=[...q("Dijkstra 最短路",`起点 ${e}，每轮确定一个 dist 最小的点`),...u.els,z(f,h-12,"dist / prev",{color:"cyan",size:10.5})];return I.forEach((v,w)=>{const O=h+14+w*30,k=i.has(v.id);g.push(Y(f,O,250,26,{color:k?"green":v.id===c?"cyan":"line",fill:k?"rgba(52,211,153,0.1)":v.id===c?"rgba(34,211,238,0.1)":void 0,radius:5}),y(f+12,O+13,v.id,{size:12,color:"text",mono:!0,bold:!0}),y(f+50,O+13,o[v.id]===1/0?"∞":o[v.id],{size:12,color:o[v.id]===1/0?"muted":"cyan",mono:!0}),y(f+110,O+13,s[v.id]?`prev=${s[v.id]}`:"—",{size:10.5,color:"muted",mono:!0}),y(f+196,O+13,k?"已确定":"候选",{size:9.5,color:k?"green":"muted",mono:!0}))}),g.push(z(40,486,`已确定 ${i.size}/${I.length}`,{color:"green",size:11}),z(200,486,`松弛 ${d} 次`,{color:"amber",size:11}),y(360,486,m.note||"红色边：本轮正在尝试松弛",{size:11,color:"muted"})),S(r,g,{stats:{已确定:i.size,松弛:d}})};l.push(a(`初始化：dist[${e}] = 0，其余为 ∞。已确定集合为空。`,null,{note:"dist 表示从起点到该点的当前最短估计"}));for(let r=0;r<I.length;r+=1){let c=null,m=1/0;if(I.forEach(u=>{!i.has(u.id)&&o[u.id]<m&&(m=o[u.id],c=u.id)}),c===null){l.push(a("剩下的点 dist 都是 ∞，说明从起点不可达，结束。",null));break}l.push(a(`选出未确定点中 dist 最小的 ${c}（dist = ${o[c]}），它的最短路就此确定。`,c,{note:"非负权保证：之后不可能有更短的路径到达它"})),i.add(c);for(const[u,f]of n.get(c)){if(i.has(u))continue;const h=o[c]+f;l.push(a(`尝试松弛 ${c} → ${u}：dist[${c}] + ${f} = ${h}，当前 dist[${u}] = ${o[u]===1/0?"∞":o[u]}。`,c,{edges:[[c,u]],note:h<o[u]?"更短，更新 dist 与 prev":"不更短，保持不变"})),h<o[u]&&(o[u]=h,s[u]=c,d+=1,l.push(a(`更新 dist[${u}] = ${h}，prev[${u}] = ${c}。`,c,{edges:[[c,u]]})))}}const p=I.map(r=>{if(o[r.id]===1/0)return`${r.id}: 不可达`;const c=[];let m=r.id;for(;m;)c.unshift(m),m=s[m];return`${r.id}: ${o[r.id]}（${c.join("→")}）`});return l.push(a(`全部确定完成。最短路结果：${p.join("；")}。时间复杂度 O(V²)（朴素实现）。`,null,{note:"若图有负权边，Dijkstra 不再正确"})),l},code:`import heapq


def dijkstra(graph, start):
    dist = {u: float('inf') for u in graph}
    prev = {u: None for u in graph}
    dist[start] = 0
    pq = [(0, start)]              # (距离, 节点)

    while pq:
        d, u = heapq.heappop(pq)
        if d > dist[u]:
            continue               # 过期条目，跳过
        for v, w in graph[u]:
            nd = d + w
            if nd < dist[v]:       # 松弛
                dist[v] = nd
                prev[v] = u
                heapq.heappush(pq, (nd, v))
    return dist, prev

# 朴素实现 O(V²)：每轮线性找最小
# 优先队列 O((V+E) log V)
# 不能处理负权边 → 用 Bellman-Ford / SPFA`,note:"关键动作叫「松弛」：若经过 u 到 v 更短，就更新 v 的距离与前驱。所有边权非负时，Dijkstra 才正确。"}},codes:[{name:"Python",lang:"py",code:`from collections import deque
import heapq


def build_adj(edges, n, directed=False):
    """邻接表：O(V+E)"""
    g = [[] for _ in range(n)]
    for u, v, w in edges:
        g[u].append((v, w))
        if not directed:
            g[v].append((u, w))
    return g


def bfs_shortest(g, s, t):
    """无权图最短路：BFS，第一次到达即最短"""
    dist = [-1] * len(g)
    dist[s] = 0
    q = deque([s])
    while q:
        u = q.popleft()
        if u == t:
            return dist[u]
        for v, _ in g[u]:
            if dist[v] == -1:
                dist[v] = dist[u] + 1
                q.append(v)
    return -1


def topo_sort(n, edges):
    """Kahn 拓扑排序，返回序列；有环则长度不足 n"""
    g = [[] for _ in range(n)]
    indeg = [0] * n
    for u, v in edges:
        g[u].append(v)
        indeg[v] += 1
    q = deque(i for i in range(n) if indeg[i] == 0)
    order = []
    while q:
        u = q.popleft()
        order.append(u)
        for v in g[u]:
            indeg[v] -= 1
            if indeg[v] == 0:
                q.append(v)
    return order if len(order) == n else []


def kruskal(n, edges):
    """最小生成树：边排序 + 并查集判环"""
    parent = list(range(n))

    def find(x):
        while parent[x] != x:
            parent[x] = parent[parent[x]]
            x = parent[x]
        return x

    total = 0
    used = 0
    for w, u, v in sorted((w, u, v) for u, v, w in edges):
        ru, rv = find(u), find(v)
        if ru != rv:
            parent[ru] = rv
            total += w
            used += 1
            if used == n - 1:
                break
    return total if used == n - 1 else -1`},{name:"C 伪代码",lang:"c",code:`/* 408 风格：邻接矩阵 + BFS */
#define MaxV 100
typedef struct {
    int edge[MaxV][MaxV];
    int vexnum, arcnum;
} MGraph;

void BFS(MGraph G, int v, bool visited[]) {
    int Q[MaxV], front = 0, rear = 0;
    visit(v);
    visited[v] = true;
    Q[rear++] = v;                  /* 入队时标记 */
    while (front != rear) {
        int u = Q[front++];
        for (int w = 0; w < G.vexnum; w++) {
            if (G.edge[u][w] && !visited[w]) {
                visit(w);
                visited[w] = true;
                Q[rear++] = w;
            }
        }
    }
}

/* Dijkstra 朴素实现 O(V^2) */
void Dijkstra(MGraph G, int s, int dist[], int path[]) {
    bool done[MaxV] = {false};
    for (int i = 0; i < G.vexnum; i++) {
        dist[i] = G.edge[s][i];
        path[i] = (dist[i] < INF) ? s : -1;
    }
    dist[s] = 0;
    done[s] = true;
    for (int k = 1; k < G.vexnum; k++) {
        int u = -1, best = INF;
        for (int i = 0; i < G.vexnum; i++)
            if (!done[i] && dist[i] < best) { best = dist[i]; u = i; }
        if (u == -1) break;
        done[u] = true;
        for (int v = 0; v < G.vexnum; v++)
            if (!done[v] && dist[u] + G.edge[u][v] < dist[v]) {
                dist[v] = dist[u] + G.edge[u][v];
                path[v] = u;
            }
    }
}`}],complexity:{title:"图算法复杂度",rows:[["BFS / DFS（邻接表）","O(V+E)","O(V+E)","O(V)","需 visited 数组"],["BFS / DFS（邻接矩阵）","O(V²)","O(V²)","O(V)","每点扫一行"],["Dijkstra（朴素）","O(V²)","O(V²)","O(V)","适合稠密图"],["Dijkstra（优先队列）","O((V+E) log V)","O((V+E) log V)","O(V+E)","适合稀疏图"],["Floyd","O(V³)","O(V³)","O(V²)","可负权，不可负环"],["拓扑排序","O(V+E)","O(V+E)","O(V)","结果可能不唯一"],["Kruskal","O(E log E)","O(E log E)","O(V)","并查集判环"]]},exam:{points:["邻接矩阵与邻接表的空间、适用场景、度计算。","BFS / DFS 的访问序列与复杂度。","Dijkstra 每轮的 dist / prev / 已确定集合。","拓扑排序序列是否合法、是否有环。","Prim / Kruskal 选边顺序与最小生成树权值。","关键路径的 ve / vl 计算。"],pitfalls:["BFS 标记时机错误导致重复入队。","Dijkstra 用在有负权的图上。","把拓扑排序结果不唯一当成错误。","混淆连通图与强连通图。"]},interview:{points:["图题先问清楚是有向 / 无向、是否带权、是否可能有环。","网格题本质是图：上下左右是边，用 BFS / DFS + visited。","拓扑排序是「依赖关系」类问题的标准解法。","Dijkstra 用优先队列，Bellman-Ford 可判负环。"],problems:[{name:"岛屿数量",diff:"中等",url:"https://leetcode.cn/problems/number-of-islands/"},{name:"课程表",diff:"中等",url:"https://leetcode.cn/problems/course-schedule/"},{name:"课程表 II",diff:"中等",url:"https://leetcode.cn/problems/course-schedule-ii/"},{name:"网络延迟时间",diff:"中等",url:"https://leetcode.cn/problems/network-delay-time/"},{name:"单词接龙",diff:"困难",url:"https://leetcode.cn/problems/word-ladder/"}]},quiz:[{type:"concept",q:"n 个顶点的无向连通图至少有多少条边？",options:["n","n−1","n(n−1)/2","2n"],answer:1,explain:"连通图的极小连通子图是生成树，有 n−1 条边。少于 n−1 条一定不连通。"},{type:"concept",q:"稀疏图更适合用哪种存储方式？",options:["邻接矩阵","邻接表","完全二叉树","哈希表"],answer:1,explain:"邻接表空间 O(V+E)，稀疏图 E 远小于 V²，能省大量空间；邻接矩阵固定 O(V²)。"},{type:"concept",q:"BFS 使用什么数据结构？",options:["栈","队列","堆","并查集"],answer:1,explain:"BFS 按层扩展，需要先进先出，用队列。DFS 用栈或递归。"},{type:"concept",q:"Dijkstra 算法不能处理哪种图？",options:["有向图","无向图","带负权边的图","稠密图"],answer:2,explain:"Dijkstra 依赖「当前 dist 最小的点已确定」这一性质，负权边会破坏它。负权图要用 Bellman-Ford / SPFA。"},{type:"concept",q:"拓扑排序的结果？",options:["唯一","可能不唯一","一定按字典序","与入度无关"],answer:1,explain:"同一层有多个入度为 0 的节点时，选择顺序不同会得到不同的合法拓扑序列。"},{type:"concept",q:"判断有向图是否有环，可以用？",options:["BFS 染色","拓扑排序后检查节点数","Prim 算法","Floyd 算法"],answer:1,explain:"Kahn 拓扑排序若最终结果少于 V 个节点，说明剩下的节点互相依赖，存在环。"},{type:"concept",q:"Kruskal 算法适合什么图？",options:["稠密图","稀疏图","有负权的图","有环的图"],answer:1,explain:"Kruskal 复杂度 O(E log E)，边少时更快。稠密图用 Prim 的 O(V²) 更合适。"},{type:"trace",q:"无向图有 10 条边，所有顶点度数之和是？",options:["10","15","20","25"],answer:2,explain:"无向图中每条边贡献 2 个度，Σdeg = 2E = 20。"},{type:"concept",q:"BFS 能求无权图最短路，是因为？",options:["它用栈","按层扩展，第一次到达即最短","它会排序","它用并查集"],answer:1,explain:"BFS 按距离起点的层数扩展，第一次访问某个点时走的就是最少边数路径。"},{type:"concept",q:"Dijkstra 朴素实现的时间复杂度是？",options:["O(V)","O(V+E)","O(V²)","O(V³)"],answer:2,explain:"每轮线性扫描找最小 dist，共 V 轮，每轮 O(V)，总计 O(V²)。用优先队列可优化到 O((V+E) log V)。"},{type:"code",q:"有向图边为 A→B、A→C、B→D、C→E。从 A 出发做 BFS，可能的访问顺序是？",options:["A B C D E","A B D C E","A D B C E","A E C B D"],answer:0,explain:"BFS 按层扩展：第 1 层 A，第 2 层 B、C，第 3 层 D、E。A B C D E 是合法顺序；同层顺序取决于邻居入队顺序。"}],resources:Q("hello","visualgo","oi","mit6006","zju")},en={id:"ch10",slug:"dp",num:10,title:"动态规划",subtitle:"把重复的子问题存起来：状态、转移、边界、顺序",level:5,minutes:100,tags:["面试高频","408 算法设计","状态转移"],lead:"动态规划是面试的分水岭，也是 408 算法设计题的拔高内容。它不神秘：先写递归，发现大量重复子问题，就把结果存进表里；再把「自顶向下」改成「自底向上」。难点在于定义状态和写对转移方程。这一章用爬楼梯和 0-1 背包两张表，把「填表」的过程完整走一遍。",goals:["识别一个问题是否具备重叠子问题与最优子结构","用「状态定义 + 转移方程 + 边界 + 遍历顺序」四步法设计 DP","手写爬楼梯、0-1 背包、LIS 的状态与转移","解释 0-1 背包一维数组为什么必须倒序遍历"],blocks:[{type:"section",id:"s1",title:"从递归到 DP：四步法",html:`
<p>以爬楼梯为例：每次可以爬 1 阶或 2 阶，问爬到第 n 阶有多少种方法。设 <code>f(n)</code> 为方案数。最后一步要么从 n−1 跨 1 阶，要么从 n−2 跨 2 阶，所以：</p>
<p style="text-align:center"><code>f(n) = f(n−1) + f(n−2)</code>，<code>f(1) = 1</code>，<code>f(2) = 2</code></p>
<p>这已经是完整的递推关系。朴素递归会重复计算 <code>f(n−2)</code>，复杂度 O(2ⁿ)；把结果存进数组，复杂度降为 O(n)。</p>
<h3>DP 的四个要素</h3>
<ol>
  <li><strong>状态定义</strong>：<code>dp[i]</code> 表示什么。必须无歧义，例如「爬到第 i 阶的方案数」。</li>
  <li><strong>转移方程</strong>：<code>dp[i]</code> 如何由更小的状态得到。</li>
  <li><strong>边界条件</strong>：最小的几个状态，直接给出答案。</li>
  <li><strong>遍历顺序</strong>：保证计算 <code>dp[i]</code> 时，依赖的状态已经算好。</li>
</ol>
<h3>两个前提</h3>
<ul>
  <li><strong>重叠子问题</strong>：递归树中同一个状态被反复求解。没有重叠就不需要 DP，直接分治即可。</li>
  <li><strong>最优子结构</strong>：大问题的最优解由子问题的最优解构成。若子问题的最优解无法组合出大问题的最优解，DP 不成立。</li>
</ul>
<div class="callout"><b>和贪心的区别：</b>贪心每步选局部最优，不回头；DP 会保留所有子问题的结果，全局比较。能用贪心做的题通常也能 DP，但 DP 更慢、更稳。</div>
<h3>自顶向下 vs 自底向上</h3>
<div class="table-wrap">
  <table>
    <thead><tr><th>方式</th><th>写法</th><th>优点</th><th>缺点</th></tr></thead>
    <tbody>
      <tr><td>记忆化递归</td><td>递归 + 缓存</td><td>只算需要的状态，直观</td><td>递归栈开销，可能栈溢出</td></tr>
      <tr><td>递推</td><td>循环填表</td><td>无递归、常数小、可滚动数组</td><td>需要想清楚遍历顺序</td></tr>
    </tbody>
  </table>
</div>
`},{type:"lab",id:"stairs"},{type:"section",id:"s2",title:"0-1 背包：最经典的二维 DP",html:`
<p>有 n 件物品，第 i 件重 <code>w[i]</code>、价值 <code>v[i]</code>，背包容量 C。每件物品只能选或不选，求最大价值。</p>
<h3>状态与转移</h3>
<p>定义 <code>dp[i][c]</code>：考虑前 i 件物品、容量为 c 时的最大价值。</p>
<ul>
  <li><strong>不选第 i 件</strong>：<code>dp[i−1][c]</code>。</li>
  <li><strong>选第 i 件</strong>（前提 <code>c ≥ w[i]</code>）：<code>dp[i−1][c−w[i]] + v[i]</code>。</li>
  <li>两者取最大：<code>dp[i][c] = max(dp[i−1][c], dp[i−1][c−w[i]] + v[i])</code>。</li>
</ul>
<p>边界：<code>dp[0][c] = 0</code>（没有物品时价值为 0）。答案是 <code>dp[n][C]</code>。</p>
<p>时间复杂度 <code>O(nC)</code>，空间 <code>O(nC)</code>，可以滚动成一维 <code>O(C)</code>。</p>
<h3>一维优化：为什么必须倒序</h3>
<p>一维写法：<code>dp[c] = max(dp[c], dp[c−w[i]] + v[i])</code>。如果 <code>c</code> 从 0 正序遍历，<code>dp[c−w[i]]</code> 可能已经在本轮被更新过，相当于同一件物品被选了多次——那就变成了<strong>完全背包</strong>。倒序遍历保证 <code>dp[c−w[i]]</code> 还是上一轮的值，才是 0-1 背包。</p>
<div class="callout exam"><b>408 / 面试高频：</b>「0-1 背包一维数组为什么倒序」是经典追问。答案就是「防止同一物品被重复选取」。完全背包则正序，因为允许重复选。</div>
<h3>回溯选了哪些物品</h3>
<p>从 <code>dp[n][C]</code> 出发：若 <code>dp[i][c] != dp[i−1][c]</code>，说明第 i 件被选了，记录后令 <code>c -= w[i]</code>，再令 <code>i -= 1</code>。这就是动画最后一步做的回溯。</p>
<h3>背包家族</h3>
<ul>
  <li><strong>0-1 背包</strong>：每件最多一次，倒序。</li>
  <li><strong>完全背包</strong>：每件无限次，正序。</li>
  <li><strong>多重背包</strong>：每件有限次，可二进制拆分。</li>
  <li><strong>分组背包</strong>：每组最多选一个。</li>
</ul>
`},{type:"lab",id:"knapsack"},{type:"section",id:"s3",title:"线性 DP、区间 DP 与状态设计",html:`
<h3>线性 DP</h3>
<p>状态沿一个维度线性推进，例如最长递增子序列 LIS：</p>
<ul>
  <li>定义 <code>dp[i]</code> 为「以 nums[i] 结尾的最长递增子序列长度」。</li>
  <li>转移：<code>dp[i] = max(dp[j]) + 1</code>，其中 <code>j &lt; i</code> 且 <code>nums[j] &lt; nums[i]</code>。</li>
  <li>答案：<code>max(dp)</code>。时间 O(n²)，用二分 + 贪心可优化到 O(n log n)。</li>
</ul>
<p>编辑距离：<code>dp[i][j]</code> 表示 word1 前 i 个字符变成 word2 前 j 个字符的最少操作数，转移考虑插入、删除、替换三种操作，时间 O(mn)。</p>
<h3>区间 DP</h3>
<p>状态是区间 <code>[l, r]</code>，按区间长度从小到大枚举。典型题：最长回文子序列、戳气球、矩阵链乘。转移通常在「最后一次操作」处枚举分割点 k。</p>
<h3>状态设计的三条经验</h3>
<ol>
  <li><strong>问什么就定义什么</strong>，但有时需要加一维「以 i 结尾」「是否持有」「是否被选」。</li>
  <li><strong>状态要能唯一描述一个阶段</strong>，且后续决策只依赖状态，不依赖怎么走到这里（无后效性）。</li>
  <li><strong>先写暴力递归，再观察参数</strong>。递归函数有几个可变参数，状态通常就有几维。</li>
</ol>
<div class="callout warn"><b>无后效性：</b>如果当前状态无法概括历史信息，后续决策会依赖「怎么走到这里」，说明状态定义不完整。例如股票问题里，必须记录「是否持有股票」，否则无法决定能否卖出。</div>
<h3>408 视角</h3>
<p>408 数据结构大纲不直接考 DP，但算法设计题可能出现「求最优值」的场景（如最短路径、最优合并）。答题时写出状态定义与转移方程，即使代码没写完也能拿大部分分。</p>
`},{type:"section",id:"s4",title:"刷题路线与面试表达",html:`
<h3>按类型刷，不要按题号刷</h3>
<ol>
  <li><strong>入门</strong>：爬楼梯、斐波那契、打家劫舍、最大子数组和。</li>
  <li><strong>线性</strong>：LIS、编辑距离、最长公共子序列。</li>
  <li><strong>背包</strong>：0-1、完全、分割等和子集、零钱兑换。</li>
  <li><strong>区间</strong>：最长回文子序列、戳气球。</li>
  <li><strong>树形</strong>：打家劫舍 III、二叉树最大路径和。</li>
  <li><strong>状态压缩</strong>：旅行商、状压入门题。</li>
</ol>
<h3>面试表达模板</h3>
<ol>
  <li>「我用 dp[i] 表示……」（状态定义）</li>
  <li>「转移有两种情况……取最大 / 最小 / 求和」（转移方程）</li>
  <li>「边界是……」（初始化）</li>
  <li>「按 i 从小到大遍历，因为 dp[i] 依赖 dp[i−1]」（顺序）</li>
  <li>「时间 O(...)，空间 O(...)，可以用滚动数组优化到 O(...)」（复杂度）</li>
</ol>
<div class="callout"><b>卡住时：</b>先写暴力递归，画出递归树，看有哪些重复状态；把「函数参数」作为状态维度，把「返回值」作为 dp 值。这是最可靠的设计方法，比背题型有用。</div>
<h3>常见错误</h3>
<ul>
  <li>状态定义有歧义，导致转移写不出来。</li>
  <li>边界没有初始化，数组越界或结果偏小。</li>
  <li>遍历顺序错误，用到了还没算的状态。</li>
  <li>0-1 背包一维写成正序，变成完全背包。</li>
  <li>求方案数时忘记取模。</li>
</ul>
`}],labs:{stairs:{id:"stairs",title:"爬楼梯：从递归到填表",desc:"dp[i] 只依赖前两项。观察表格如何从左到右填满，以及重复计算如何被消除。",inputs:[{key:"n",label:"台阶数 n",type:"number",value:8,min:2,max:12}],build:({n:t})=>{const e=Math.max(2,Math.min(12,Number(t)||8)),n=new Array(e+1).fill(0);n[1]=1,n[2]=2;const o=[];let s=2;const i=(d,a={})=>{const p=Array.from({length:e+1},(m,u)=>u===0?0:u<=s?n[u]:""),r=H(p,{y:220,w:54,h:54,gap:8,states:p.map((m,u)=>u===a.current?"active":u===a.a||u===a.b?"compare":u<=s?"done":"ghost"),indexLabels:!0}),c=[...q("爬楼梯 · 一维 DP","dp[i] = dp[i−1] + dp[i−2]，每次可以走 1 阶或 2 阶"),...r.els,y(r.startX,r.y+r.h+62,"dp[i] 表示爬到第 i 阶的方案数",{size:11.5,color:"muted"}),y(r.startX,r.y+r.h+92,a.note||"边界：dp[1] = 1，dp[2] = 2",{size:12,color:"amber",mono:!0})];return a.current&&c.push(Y(r.cellX(a.current)-3,r.y-3,r.w+6,r.h+6,{color:"cyan",radius:11,dashed:!0}),z(r.centerX(a.current),r.y-40,`dp[${a.current}] = ${n[a.current]}`,{color:"cyan",align:"center"})),S(d,c,{stats:{i:a.current??"-",方案数:a.current?n[a.current]:"-"},codeLine:a.codeLine})},l=Array.from({length:e+1},(d,a)=>a<=2?n[a]:"");o.push(S("先确定边界：dp[1] = 1（走 1 阶），dp[2] = 2（1+1 或 2）。",[...q("爬楼梯 · 一维 DP","dp[i] = dp[i−1] + dp[i−2]"),...H(l,{y:220,w:54,h:54,gap:8,states:l.map((d,a)=>a<=2?"done":"ghost")}).els,y(120,320,"dp[1] = 1，dp[2] = 2",{size:12,color:"amber",mono:!0})],{stats:{n:e,已填:2},codeLine:[2,3]}));for(let d=3;d<=e;d+=1)n[d]=n[d-1]+n[d-2],s=d,o.push(i(`计算 dp[${d}]：它等于 dp[${d-1}] + dp[${d-2}] = ${n[d-1]} + ${n[d-2]} = ${n[d]}。`,{current:d,a:d-1,b:d-2,codeLine:[5],note:"只用到前两项，不需要保存整张表 → 可以滚动成两个变量"}));return o.push(i(`填表完成，dp[${e}] = ${n[e]}。时间 O(n)，空间 O(n)；滚动数组可优化到 O(1)。`,{current:e,codeLine:[6],note:"若用朴素递归，同样的问题会被重复计算成 O(2^n)"})),o},code:`def climb_stairs(n):
    if n <= 2:
        return n
    dp = [0] * (n + 1)
    dp[1], dp[2] = 1, 2
    for i in range(3, n + 1):
        dp[i] = dp[i - 1] + dp[i - 2]
    return dp[n]


def climb_stairs_opt(n):
    """滚动变量：空间 O(1)"""
    if n <= 2:
        return n
    a, b = 1, 2          # dp[1], dp[2]
    for _ in range(3, n + 1):
        a, b = b, a + b
    return b`,note:"状态定义决定了转移方程。这里 dp[i] 是「到达第 i 阶的方案数」，不是「迈出第 i 步的方案数」。"},knapsack:{id:"knapsack",title:"0-1 背包：二维表格逐格填充",desc:"每格比较「不选」与「选」两种方案，填充完整张表，再回溯出选了哪些物品。",inputs:[{key:"weights",label:"重量",type:"text",value:"2, 3, 4, 5",wide:!0},{key:"values",label:"价值",type:"text",value:"3, 4, 5, 8",wide:!0},{key:"cap",label:"容量 C",type:"number",value:8,min:2,max:8}],build:({weights:t,values:e,cap:n})=>{const o=N(t,4),s=N(e,4),i=Math.min(o.length,s.length),l=Math.max(2,Math.min(8,Number(n)||8)),d=Array.from({length:i+1},()=>new Array(l+1).fill(0)),a=[];let p=0;const r=()=>d.map(h=>h.map(g=>g)),c=(h,g={})=>{const v=d.map(O=>O.map(()=>"idle"));g.sources&&g.sources.forEach(([O,k])=>{v[O][k]="compare"}),g.current&&(v[g.current[0]][g.current[1]]="active"),g.path&&g.path.forEach(([O,k])=>{v[O][k]="found"});const w=[...q("0-1 背包",`容量 ${l}，物品 ${i} 件；dp[i][c] = 前 i 件在容量 c 下的最大价值`),...Vt(r(),{x:150,y:96,cw:54,ch:38,colHeaders:Array.from({length:l+1},(O,k)=>k),rowHeaders:Array.from({length:i+1},(O,k)=>k===0?"∅":`w${k}=${o[k-1]}`),states:v,size:11.5}),z(700,110,`当前最大值 ${p}`,{color:"green",size:11}),y(700,146,g.note||"dp[i][c] = max(不选, 选)",{size:11.5,color:"muted",mono:!0}),y(700,176,g.formula||"",{size:11,color:"amber",mono:!0})];return g.selected?.length&&w.push(z(700,212,"已选物品",{color:"cyan",size:10.5}),y(700,240,g.selected.join("  "),{size:11.5,color:"text",mono:!0})),w.push(y(150,470,`物品：重量 [${o.join(", ")}]  价值 [${s.join(", ")}]`,{size:11,color:"muted",mono:!0})),S(h,w,{stats:{i:g.current?g.current[0]:"-",c:g.current?g.current[1]:"-",最大值:p},codeLine:g.codeLine})};a.push(c("第 0 行表示「没有物品」，所有容量下价值都是 0。从第 1 件物品开始逐行填充。",{note:"每一格只依赖「上一行同列」与「上一行左侧某列」",codeLine:[1,2]}));for(let h=1;h<=i;h+=1)for(let g=0;g<=l;g+=1){const v=d[h-1][g];if(o[h-1]<=g){const w=d[h-1][g-o[h-1]]+s[h-1];d[h][g]=Math.max(v,w),p=Math.max(p,d[h][g]),a.push(c(`物品 ${h}（w=${o[h-1]}, v=${s[h-1]}），容量 ${g}：不选 = ${v}，选 = dp[${h-1}][${g-o[h-1]}] + ${s[h-1]} = ${w}，取较大者 ${d[h][g]}。`,{sources:[[h-1,g],[h-1,g-o[h-1]]],current:[h,g],formula:`dp[${h}][${g}] = max(${v}, ${w}) = ${d[h][g]}`,codeLine:[5,6]}))}else d[h][g]=v,p=Math.max(p,d[h][g]),a.push(c(`物品 ${h} 重 ${o[h-1]} > 容量 ${g}，装不下，只能不选：dp[${h}][${g}] = ${v}。`,{sources:[[h-1,g]],current:[h,g],formula:`dp[${h}][${g}] = dp[${h-1}][${g}] = ${v}`,codeLine:[3,4]}))}a.push(c(`表格填完，答案是 dp[${i}][${l}] = ${d[i][l]}。时间 O(nC) = O(${i}×${l})，空间 O(nC)。`,{current:[i,l],note:"注意：这里求的是「最大价值」，不是方案数",codeLine:[8]}));const m=[],u=[];let f=l;for(let h=i;h>=1&&(u.push([h,f]),!(d[h][f]!==d[h-1][f]&&(m.push(`物品${h}(w${o[h-1]},v${s[h-1]})`),a.push(c(`回溯：dp[${h}][${f}] = ${d[h][f]} ≠ dp[${h-1}][${f}] = ${d[h-1][f]}，说明物品 ${h} 被选中，容量减去 ${o[h-1]} 变为 ${f-o[h-1]}。`,{current:[h,f],path:[...u],selected:[...m],note:"回溯是判断「选没选」的标准方法",codeLine:[10,11,12]})),f-=o[h-1],f<0)));h-=1);return a.push(c(`回溯完成：选中 ${m.length?m.join("、"):"无"}，总价值 ${d[i][l]}。`,{path:u,selected:m,note:"一维优化时容量必须倒序遍历，否则同一物品会被重复选",codeLine:[13]})),a},code:`def knapsack_2d(weights, values, capacity):
    n = len(weights)
    dp = [[0] * (capacity + 1) for _ in range(n + 1)]
    for i in range(1, n + 1):
        wi, vi = weights[i - 1], values[i - 1]
        for c in range(capacity + 1):
            if wi > c:
                dp[i][c] = dp[i - 1][c]        # 装不下
            else:
                dp[i][c] = max(dp[i - 1][c],   # 不选
                               dp[i - 1][c - wi] + vi)  # 选
    return dp[n][capacity]


def knapsack_1d(weights, values, capacity):
    dp = [0] * (capacity + 1)
    for wi, vi in zip(weights, values):
        for c in range(capacity, wi - 1, -1):   # 必须倒序
            dp[c] = max(dp[c], dp[c - wi] + vi)
    return dp[capacity]`,note:"二维转一维时，内层容量必须从大到小。正序会让 dp[c−w] 用到本轮刚更新的值，等于物品可重复选。"}},codes:[{name:"Python",lang:"py",code:`def climb_stairs(n):
    """爬楼梯：dp[i] = dp[i-1] + dp[i-2]"""
    if n <= 2:
        return n
    a, b = 1, 2
    for _ in range(3, n + 1):
        a, b = b, a + b
    return b


def rob(nums):
    """打家劫舍：不能偷相邻"""
    prev, cur = 0, 0
    for x in nums:
        prev, cur = cur, max(cur, prev + x)
    return cur


def length_of_lis(nums):
    """最长递增子序列：O(n²) 版本"""
    if not nums:
        return 0
    dp = [1] * len(nums)
    for i in range(1, len(nums)):
        for j in range(i):
            if nums[j] < nums[i]:
                dp[i] = max(dp[i], dp[j] + 1)
    return max(dp)


def lcs(a, b):
    """最长公共子序列"""
    m, n = len(a), len(b)
    dp = [[0] * (n + 1) for _ in range(m + 1)]
    for i in range(1, m + 1):
        for j in range(1, n + 1):
            if a[i - 1] == b[j - 1]:
                dp[i][j] = dp[i - 1][j - 1] + 1
            else:
                dp[i][j] = max(dp[i - 1][j], dp[i][j - 1])
    return dp[m][n]


def edit_distance(a, b):
    """编辑距离：插入 / 删除 / 替换"""
    m, n = len(a), len(b)
    dp = [[0] * (n + 1) for _ in range(m + 1)]
    for i in range(m + 1):
        dp[i][0] = i
    for j in range(n + 1):
        dp[0][j] = j
    for i in range(1, m + 1):
        for j in range(1, n + 1):
            if a[i - 1] == b[j - 1]:
                dp[i][j] = dp[i - 1][j - 1]
            else:
                dp[i][j] = 1 + min(dp[i - 1][j], dp[i][j - 1], dp[i - 1][j - 1])
    return dp[m][n]`},{name:"C 伪代码",lang:"c",code:`/* 408 风格：斐波那契（滚动变量） */
int Fib(int n) {
    if (n <= 1) return n;
    int a = 0, b = 1, c;
    for (int i = 2; i <= n; i++) {
        c = a + b;
        a = b;
        b = c;
    }
    return b;
}

/* 0-1 背包：二维表 */
int Knapsack(int w[], int v[], int n, int C) {
    int dp[n + 1][C + 1];
    for (int c = 0; c <= C; c++) dp[0][c] = 0;
    for (int i = 1; i <= n; i++) {
        for (int c = 0; c <= C; c++) {
            dp[i][c] = dp[i - 1][c];              /* 不选 */
            if (w[i - 1] <= c) {
                int take = dp[i - 1][c - w[i - 1]] + v[i - 1];
                if (take > dp[i][c]) dp[i][c] = take;
            }
        }
    }
    return dp[n][C];
}

/* 一维滚动：容量必须倒序 */
int Knapsack1D(int w[], int v[], int n, int C) {
    int dp[C + 1];
    for (int c = 0; c <= C; c++) dp[c] = 0;
    for (int i = 0; i < n; i++)
        for (int c = C; c >= w[i]; c--)
            if (dp[c - w[i]] + v[i] > dp[c])
                dp[c] = dp[c - w[i]] + v[i];
    return dp[C];
}`}],complexity:{title:"常见 DP 状态与复杂度",rows:[["爬楼梯 / 斐波那契","O(n)","O(n)","O(1)","滚动两个变量"],["0-1 背包（二维）","O(nC)","O(nC)","O(nC)","可滚动到 O(C)"],["0-1 背包（一维）","O(nC)","O(nC)","O(C)","容量必须倒序"],["最长递增子序列","O(n²)","O(n²)","O(n)","贪心 + 二分可 O(n log n)"],["最长公共子序列","O(mn)","O(mn)","O(mn)","可滚动到 O(n)"],["编辑距离","O(mn)","O(mn)","O(mn)","三种操作取最小"],["区间 DP","O(n²)~O(n³)","O(n³)","O(n²)","按区间长度枚举"]]},exam:{points:["状态定义、转移方程、边界、遍历顺序四步法。","0-1 背包二维表与一维滚动数组的写法。","为什么一维背包容量要倒序。","LIS、LCS、编辑距离的转移方程。","408 算法设计题中「最优值」问题可用 DP 拿步骤分。"],pitfalls:["状态定义模糊，导致转移缺项。","边界未初始化（dp[0]、第 0 行、第 0 列）。","遍历顺序错误，用到未计算的状态。","0-1 背包一维写成正序。","求方案数时忘记取模或重复计数。"]},interview:{points:["先说状态定义，再说转移，最后说复杂度与优化。","卡住时回到暴力递归，把参数变成状态维度。","能用滚动数组优化空间，是加分项。","面试高频：爬楼梯、打家劫舍、LIS、LCS、编辑距离、背包。"],problems:[{name:"爬楼梯",diff:"简单",url:"https://leetcode.cn/problems/climbing-stairs/"},{name:"打家劫舍",diff:"中等",url:"https://leetcode.cn/problems/house-robber/"},{name:"最长递增子序列",diff:"中等",url:"https://leetcode.cn/problems/longest-increasing-subsequence/"},{name:"最长公共子序列",diff:"中等",url:"https://leetcode.cn/problems/longest-common-subsequence/"},{name:"零钱兑换",diff:"中等",url:"https://leetcode.cn/problems/coin-change/"},{name:"分割等和子集",diff:"中等",url:"https://leetcode.cn/problems/partition-equal-subset-sum/"}]},quiz:[{type:"concept",q:"动态规划适用的两个核心前提是？",options:["数据有序 + 可随机访问","重叠子问题 + 最优子结构","贪心选择 + 无后效性","递归 + 分治"],answer:1,explain:"重叠子问题保证「存表」有意义，最优子结构保证「由子问题最优解组合出大问题最优解」。两者缺一，DP 不成立。"},{type:"trace",q:"爬楼梯 n = 5，dp[1]=1、dp[2]=2，dp[5] 是多少？",options:["5","8","13","21"],answer:1,explain:"dp[3]=3，dp[4]=5，dp[5]=8。序列 1,2,3,5,8 正是斐波那契的位移。"},{type:"concept",q:"0-1 背包一维数组为什么容量要倒序遍历？",options:["为了更快","防止同一物品被重复选取","为了让数组有序","避免整数溢出"],answer:1,explain:"正序时 dp[c−w] 可能已经在本轮更新，相当于同一物品被选多次。倒序保证用到的是上一轮的值。"},{type:"concept",q:"0-1 背包二维 DP 的时间复杂度是？",options:["O(n)","O(C)","O(nC)","O(n²C)"],answer:2,explain:"共 n 行、C+1 列，每格 O(1) 计算，总时间 O(nC)。"},{type:"concept",q:"DAG 上求最长路径可以用？",options:["Dijkstra","拓扑排序 + DP","Kruskal","Floyd"],answer:1,explain:"按拓扑序递推，保证前驱的状态已算好，时间复杂度 O(V+E)。这是 DAG 上 DP 的标准做法。"},{type:"concept",q:"LIS 的 dp[i] 定义是？",options:["前 i 个元素的最长递增子序列长度","以 nums[i] 结尾的最长递增子序列长度","nums[i] 之前比它小的元素个数","整个数组的 LIS 长度"],answer:1,explain:"必须定义为「以 i 结尾」，才能写出 dp[i] = max(dp[j]) + 1 的转移。若定义为「前 i 个」，转移无法保证递增性质。"},{type:"concept",q:"记忆化递归与递推的关系是？",options:["完全无关","记忆化是自顶向下，递推是自底向上，本质相同","递推一定更快","记忆化不能处理背包"],answer:1,explain:"两者都保存子问题结果，只是计算方向不同。记忆化只算需要的状态，递推需要按顺序填满所有状态。"},{type:"trace",q:"dp[i][c] 表示前 i 件物品容量 c 的最大价值，dp[i][c] 可能依赖哪些格子？",options:["dp[i-1][c] 和 dp[i-1][c-w]","dp[i][c-1] 和 dp[i-1][c]","dp[i-1][c+1]","只有 dp[i][c-1]"],answer:0,explain:"不选第 i 件看 dp[i−1][c]；选第 i 件看 dp[i−1][c−w[i]] + v[i]。两者都在上一行，所以可以滚动成一维。"},{type:"concept",q:"完全背包与 0-1 背包的一维写法区别是？",options:["完全背包容量正序，0-1 背包倒序","完全背包倒序，0-1 背包正序","没有区别","完全背包不能一维"],answer:0,explain:"完全背包允许同一物品多次选取，正序让本轮更新过的值继续参与，正好实现「可重复」；0-1 背包必须倒序避免重复。"},{type:"concept",q:"DP 的「无后效性」是指？",options:["状态只与当前有关，后续决策不依赖怎么走到这里","每个状态只算一次","不能有循环","必须用二维数组"],answer:0,explain:"无后效性要求状态能完整概括历史信息。如果后续决策依赖「路径怎么来的」，说明状态维度不足，需要补充信息。"},{type:"code",q:`下面代码执行后 dp[4] 的值是？

 dp = [0] * 5
 dp[1] = 1
 for i in range(2, 5):
     dp[i] = dp[i - 1] + i`,options:["4","6","10","15"],answer:2,explain:"dp[2] = dp[1] + 2 = 3；dp[3] = 3 + 3 = 6；dp[4] = 6 + 4 = 10。注意循环范围是 2 到 4。"}],resources:Q("hello","oi","leetcode150","leetcode75","mit6006")},oe=[It,Pt,Xt,Rt,Gt,Kt,Ut,Wt,Jt,Zt,en],Qe=new Map(oe.map(t=>[t.id,t])),tn=new Map(oe.map(t=>[t.slug,t])),nn={sde:{key:"sde",name:"求职面试",sub:"高频考点优先",desc:"按面试出现频率排序：数组、哈希、链表、栈队列先打底，再上树、图与动态规划。适合准备实习 / 校招。",ids:["ch00","ch01","ch04","ch05","ch06","ch02","ch03","ch07","ch08","ch09","ch10"]},exam:{key:"exam",name:"408 考研",sub:"严格按大纲",desc:"按 408 数据结构大纲推进：线性表 → 栈队列 → 树 → 图 → 查找 → 排序。递归分治与 DP 标注为选学，用于算法设计题拔高。",ids:["ch00","ch01","ch02","ch03","ch08","ch09","ch06","ch04","ch05","ch07","ch10"],optional:["ch07","ch10"]}};function ke(t){return nn[t==="exam"?"exam":"sde"]}function Re(t){return ke(t).ids.map(n=>Qe.get(n)).filter(Boolean)}function on(t,e){const n=Re(e),o=n.findIndex(s=>s.id===t);return{prev:o>0?n[o-1]:null,next:o>=0&&o<n.length-1?n[o+1]:null}}const sn=t=>`<span class="level-dots" title="难度 ${t}/5">${[1,2,3,4,5].map(e=>`<i class="${e<=t?"on":""}"></i>`).join("")}</span>`;function Ge(t){const e=se(),n=e.settings.route||"sde",o=ke(n),s=Ie(oe),i=Re(n),l=i.find(a=>me(a,(a.quiz||[]).length)<1),d=l?`#/ch/${l.slug}`:`#/ch/${i[0].slug}`;t.innerHTML=`
    <div class="page-enter">
      <section class="hero">
        <div class="hero-eyebrow"><span class="dot"></span> 零基础 · 可交互 · 双路线</div>
        <h1>把算法<span class="grad">真正看懂</span>，<br>而不是把代码背下来。</h1>
        <p class="hero-sub">
          11 个专题、25 个可单步的 Canvas 动画、110+ 道带解析的自测。
          每个结论都标清楚 408 考法、面试问法、复杂度与权威出处，进度只存在你自己的浏览器里。
        </p>
        <div class="hero-actions">
          <a class="btn" href="${d}">${l?`继续学习：${_(l.title)}`:"开始复习"}${T.arrow}</a>
          <a class="btn btn-ghost" href="#/ch/${i[0].slug}">从第 0 章开始</a>
        </div>
        <div class="hero-meta">
          <span>${T.book} ${oe.length} 个专题</span>
          <span>${T.target} ${s.quizTotal} 道自测</span>
          <span>${T.flame} 连续 ${s.streak} 天</span>
          <span>本地存储 · 无需注册</span>
        </div>
      </section>

      <div class="stat-grid">
        <div class="stat-card" style="display:flex;align-items:center;gap:12px">
          <div style="flex:none">${Ne(s.progress,68,7)}</div>
          <div>
            <div class="stat-label">总进度</div>
            <div class="stat-value">${s.progress}<small>%</small></div>
            <div class="stat-note">${s.done} / ${s.total} 章已完成</div>
          </div>
        </div>
        <div class="stat-card">
          <div class="stat-label">已答题</div>
          <div class="stat-value">${s.answered}<small>/ ${s.quizTotal}</small></div>
          <div class="stat-note">答对 ${s.right} 题</div>
        </div>
        <div class="stat-card">
          <div class="stat-label">正确率</div>
          <div class="stat-value">${s.accuracy}<small>%</small></div>
          <div class="stat-note">按已作答计算</div>
        </div>
        <div class="stat-card">
          <div class="stat-label">错题待复习</div>
          <div class="stat-value">${s.wrongOpen}<small>题</small></div>
          <div class="stat-note"><a href="#/notebook">打开错题本 →</a></div>
        </div>
      </div>

      <div class="route-head">
        <div>
          <h2 class="section-title" style="margin:0">学习路线</h2>
          <p class="muted" style="font-size:13px;margin-top:6px;max-width:560px">${o.desc}</p>
        </div>
        <div class="tabs" role="tablist">
          <button class="tab ${n==="sde"?"active":""}" data-route="sde">求职面试 <span class="tab-sub">高频优先</span></button>
          <button class="tab ${n==="exam"?"active":""}" data-route="exam">408 考研 <span class="tab-sub">大纲顺序</span></button>
        </div>
      </div>

      <div class="route">
        ${i.map((a,p)=>{const r=e.chapters[a.id]||{answers:{}},c=Object.keys(r.answers||{}).length,m=(a.quiz||[]).length,u=me(a,m),f=$e(a.id),h=(o.optional||[]).includes(a.id);return`
              <div class="route-item ${u>=1?"done":p===0||c>0?"current":""}">
                <div class="route-node"><span>${String(p).padStart(2,"0")}</span></div>
                <a class="chapter-card" href="#/ch/${a.slug}">
                  <div class="cc-top">
                    <span class="cc-title">${_(a.title)}</span>
                    ${a.tags.slice(0,2).map(v=>`<span class="badge">${_(v)}</span>`).join("")}
                    ${h?'<span class="badge amber">选学</span>':""}
                    <span class="spacer" style="flex:1"></span>
                    ${sn(a.level)}
                  </div>
                  <div class="cc-sub">第 ${String(p).padStart(2,"0")} 站 · ${a.subtitle}</div>
                  <div class="cc-desc">${_(a.lead).slice(0,96)}…</div>
                  <div class="cc-foot">
                    <span>约 ${a.minutes} 分钟</span>
                    <span>${(a.quiz||[]).length} 题自测</span>
                    ${c?`<span>已答 ${c} · 对 ${f.right}</span>`:"<span>未开始</span>"}
                    <span class="spacer" style="flex:1"></span>
                    <span class="cc-progress"><i style="width:${Math.round(u*100)}%"></i></span>
                    <span>${Math.round(u*100)}%</span>
                  </div>
                </a>
              </div>
            `}).join("")}
      </div>

      <div class="reach-tip card" style="margin-top:34px;padding:18px 20px;display:flex;gap:14px;align-items:flex-start;flex-wrap:wrap">
        <div style="flex:1;min-width:240px">
          <h3 style="font-size:15px">怎么用这个站最有效？</h3>
          <p class="muted" style="font-size:13px;margin-top:6px">
            每章按「读一段 → 拖动动画 → 自己改输入 → 做自测」的节奏走。动画不要只看，先猜下一步会发生什么，再点「下一步」验证。
            做错的题会自动进入错题本，隔天回来重做一遍。
          </p>
        </div>
        <a class="btn btn-ghost" href="#/about">查看资料来源与使用方法</a>
      </div>
    </div>
  `,t.querySelectorAll("[data-route]").forEach(a=>{a.addEventListener("click",()=>{st(a.dataset.route),Ge(t)})})}const rn=new Set(["def","return","if","elif","else","for","while","in","not","and","or","None","True","False","class","import","from","as","break","continue","pass","lambda","yield","with","try","except","raise","is","global","nonlocal","del","assert","async","await"]),ln=new Set(["len","range","print","min","max","sum","sorted","list","dict","set","int","str","float","bool","enumerate","zip","abs","any","all","hash","ord","chr","append","pop","self","heapq","defaultdict","deque","inf"]),an=new Set(["int","void","char","float","double","long","short","unsigned","signed","struct","typedef","return","if","else","for","while","do","switch","case","default","break","continue","const","static","sizeof","NULL","true","false","bool","include","define"]),dn=new Set(["malloc","free","printf","scanf","memset","memcpy","strlen","swap"]),cn=/(\/\/[^\n]*|#[^\n]*)|("""[\s\S]*?"""|'''[\s\S]*?'''|"(?:[^"\\\n]|\\.)*"|'(?:[^'\\\n]|\\.)*')|(\b\d+(?:\.\d+)?\b)|([A-Za-z_]\w*)/g;function ie(t){return t.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;")}function Ke(t,e="py"){const n=e==="py",o=n?rn:an,s=n?ln:dn;let i="",l=0;for(const d of t.matchAll(cn)){const[a]=d,p=d.index;p>l&&(i+=ie(t.slice(l,p)));const r=t.slice(p+a.length);d[1]?i+=`<span class="cm">${ie(a)}</span>`:d[2]?i+=`<span class="st">${ie(a)}</span>`:d[3]?i+=`<span class="num">${a}</span>`:d[4]&&(o.has(a)?i+=`<span class="kw">${a}</span>`:s.has(a)?i+=`<span class="fn">${a}</span>`:/^\s*\(/.test(r)?i+=`<span class="fn">${a}</span>`:i+=ie(a)),l=p+a.length}return l<t.length&&(i+=ie(t.slice(l))),i||"&nbsp;"}function pn(t,e="py"){return t.split(`
`).map(n=>Ke(n,e)).join(`
`)}const Ce=t=>String(t).padStart(2,"0");function un(t,e,n){const o={};e.inputs?.forEach(b=>{o[b.key]=b.value});const s=document.createElement("section");s.className="lab card",s.id=`lab-${e.id}`;const i=(e.inputs||[]).map(b=>{if(b.type==="select"){const F=(b.options||[]).map(W=>{const ce=typeof W=="object"?W.value:W,Ye=typeof W=="object"?W.label:W;return`<option value="${ce}" ${String(o[b.key])===String(ce)?"selected":""}>${Ye}</option>`});return`<div class="field"><label for="in-${e.id}-${b.key}">${b.label}</label>
          <select id="in-${e.id}-${b.key}" data-key="${b.key}">${F.join("")}</select></div>`}const x=b.type==="number"?"number":"text";return`<div class="${b.wide?"field wide":"field"}"><label for="in-${e.id}-${b.key}">${b.label}</label>
        <input id="in-${e.id}-${b.key}" data-key="${b.key}" type="${x}" value="${o[b.key]}" ${b.min!==void 0?`min="${b.min}"`:""} ${b.max!==void 0?`max="${b.max}"`:""} ${b.step?`step="${b.step}"`:""} spellcheck="false"></div>`}).join("");s.innerHTML=`
    <div class="lab-head">
      <div class="lab-head-main">
        <div class="lab-kicker">LAB ${Ce(n)}</div>
        <h3>${e.title}</h3>
        <p>${e.desc||""}</p>
      </div>
      <div class="lab-inputs">
        ${i}
        ${e.randomize?'<button class="ctrl" data-random title="随机生成一组数据">随机</button>':""}
      </div>
    </div>
    <div class="lab-body">
      <div class="stage-wrap">
        <div class="stage">
          <canvas aria-label="${e.title} 动画画布"></canvas>
          <div class="stage-badge">CANVAS · 1000×520</div>
        </div>
        <div class="stage-caption"><span class="cap-idx">01</span><span class="cap-text">准备中…</span></div>
        <div class="stage-stats"></div>
        <div class="controls">
          <button class="ctrl primary" data-act="play" aria-label="播放">${T.play}<span>播放</span></button>
          <button class="ctrl" data-act="prev" aria-label="上一步">${T.prev}</button>
          <button class="ctrl" data-act="next" aria-label="下一步">${T.next}</button>
          <button class="ctrl" data-act="reset" aria-label="重置">${T.reset}</button>
          <div class="scrub">
            <input type="range" min="0" max="10" value="0" step="1" aria-label="帧进度">
            <span class="ticks">0 / 0</span>
          </div>
          <select class="speed-select" aria-label="播放速度">
            <option value="0.5">0.5×</option>
            <option value="1" selected>1×</option>
            <option value="1.5">1.5×</option>
            <option value="2">2×</option>
          </select>
        </div>
      </div>
      <aside class="lab-side">
        <div class="side-tabs"><button class="side-tab active">Python · 对照代码</button></div>
        <div class="code-scroll"><pre class="code-block"></pre></div>
        <div class="lab-note">${e.note||"动画与右侧代码同步：执行到哪一行，对应代码就会高亮。"}</div>
      </aside>
    </div>
  `,t.appendChild(s);const l=s.querySelector("canvas"),d=s.querySelector(".code-block"),a=s.querySelector(".stage-caption .cap-text"),p=s.querySelector(".cap-idx"),r=s.querySelector(".stage-stats"),c=s.querySelector(".scrub input"),m=s.querySelector(".ticks"),u=s.querySelector('[data-act="play"]'),f=(e.code||"").split(`
`).map((b,x)=>{const M=document.createElement("div");return M.className="code-line",M.dataset.line=x+1,M.innerHTML=`<span class="ln">${x+1}</span><span class="src">${Ke(b,"py")}</span>`,M});d.append(...f);const h=s.querySelector(".speed-select"),g=se().settings.speed||1;h.value=String(g);let v=[],w=[];function O(b){const x=Array.isArray(b)?b:b?[b]:[];w.forEach(M=>{const F=d.querySelector(`[data-line="${M}"]`);F&&F.classList.remove("hi")}),w=x,x.forEach(M=>{const F=d.querySelector(`[data-line="${M}"]`);F&&F.classList.add("hi")})}function k({index:b,total:x,frame:M,playing:F}){M&&(a.textContent=M.caption||"",p.textContent=Ce(b+1),r.innerHTML=Object.entries(M.stats||{}).map(([W,ce])=>`<span class="stat-pill">${W} <b>${ce}</b></span>`).join(""),O(M.codeLine)),c.max=String(Math.max(0,x-1)),c.value=String(b),m.textContent=`${b+1} / ${x}`,u.innerHTML=F?`${T.pause}<span>暂停</span>`:`${T.play}<span>播放</span>`}const L=_t({canvas:l,frames:[],interval:1050,onUpdate:k});L.setSpeed(Number(g)||1);function $({keepIndex:b=!1}={}){try{const x=e.build({...o});if(v=Array.isArray(x)?x:x.frames||[],!v.length)throw new Error("没有生成动画帧");L.setFrames(v,{keepIndex:b})}catch(x){v=[{caption:`参数无法解析：${x.message}`,els:[{t:"text",x:500,y:240,text:"请输入合法参数后重试",size:18,color:"rose",align:"center",bold:!0},{t:"text",x:500,y:272,text:"例如：5, 2, 9, 1, 7",size:12,color:"muted",align:"center"}]}],L.setFrames(v,{keepIndex:!1})}}let j=null;s.querySelectorAll("[data-key]").forEach(b=>{const x=()=>{const{key:M}=b.dataset;o[M]=b.value,clearTimeout(j),j=setTimeout(()=>$(),260)};b.addEventListener("input",x),b.addEventListener("change",x)});const V=s.querySelector("[data-random]");return V&&V.addEventListener("click",()=>{const b=e.randomize(o);Object.assign(o,b),s.querySelectorAll("[data-key]").forEach(x=>{o[x.dataset.key]!==void 0&&(x.value=o[x.dataset.key])}),$()}),s.querySelector('[data-act="play"]').addEventListener("click",()=>L.toggle()),s.querySelector('[data-act="prev"]').addEventListener("click",()=>L.prev()),s.querySelector('[data-act="next"]').addEventListener("click",()=>L.next()),s.querySelector('[data-act="reset"]').addEventListener("click",()=>L.reset()),c.addEventListener("input",()=>{L.pause(),L.seek(Number(c.value))}),h.addEventListener("change",()=>{L.setSpeed(Number(h.value)),it(h.value)}),$(),{el:s,player:L,destroy:()=>{clearTimeout(j),L.destroy()}}}const hn={concept:"概念",trace:"推演",code:"代码"};function fn(t,e,{onChange:n}={}){const o=e.quiz||[],s=document.createElement("div");s.className="quiz",s.innerHTML=`
    <div class="quiz-bar">
      <div><span class="score" data-score>0</span><span class="mono muted"> / ${o.length}</span>
        <div class="stat-note" data-acc>尚未作答</div>
      </div>
      <div class="spacer"></div>
      <button class="btn btn-ghost btn-sm" data-reset>重做本章自测</button>
    </div>
    <div class="q-list"></div>
  `,t.appendChild(s);const i=s.querySelector(".q-list"),l=s.querySelector("[data-score]"),d=s.querySelector("[data-acc]");function a(){const{right:r,answered:c}=$e(e.id);l.textContent=String(r),c?d.textContent=`已答 ${c} 题 · 正确率 ${Math.round(r/c*100)}%`:d.textContent="尚未作答"}function p(){i.innerHTML="";const c=se().chapters[e.id]||{answers:{}};o.forEach((m,u)=>{const f=c.answers?.[u],h=document.createElement("div");h.className="q-card",h.innerHTML=`
        <div class="q-head">
          <span class="q-num">Q${u+1}</span>
          <div class="q-stem">${m.q}</div>
          <span class="badge">${hn[m.type]||"概念"}</span>
        </div>
        <div class="q-options">
          ${m.options.map((O,k)=>`<button class="opt" data-oi="${k}"><span class="key">${"ABCD"[k]}</span><span>${O}</span></button>`).join("")}
        </div>
        <div class="q-explain"><b>解析：</b>${m.explain}</div>
      `,i.appendChild(h);const g=[...h.querySelectorAll(".opt")],v=h.querySelector(".q-explain"),w=O=>{g.forEach((k,L)=>{k.disabled=!0,L===m.answer?k.classList.add("correct"):L===O&&k.classList.add("wrong")}),v.classList.add("show"),O!==m.answer&&v.classList.add("bad")};f&&(w(f.chosen),a()),g.forEach(O=>{O.addEventListener("click",()=>{if(O.disabled)return;const k=Number(O.dataset.oi),{correct:L}=ct(e.id,e.title,m,u,k);w(k),L?v.classList.remove("bad"):v.classList.add("bad"),a(),n&&n()})})}),a()}return s.querySelector("[data-reset]").addEventListener("click",()=>{dt(e.id),p(),n&&n()}),p(),{refresh:p}}const Fe=t=>String(t).padStart(2,"0");function mn(t,e,n){lt(e.id);const o=e.quiz||[],{prev:s,next:i}=on(e.id,n);let l=0;const d=[],a=e.blocks.map(b=>{if(b.type==="section")return l+=1,d.push({id:b.id,label:b.title,kind:"section"}),`<section class="content-section" id="${b.id}" data-toc="${b.id}">
          <h2><span class="num">${Fe(l)}</span>${b.title}</h2>
          <div class="prose">${b.html}</div>
        </section>`;const x=e.labs[b.id];return d.push({id:`lab-${b.id}`,label:`实验 · ${x?.title||"交互动画"}`,kind:"lab"}),`<div class="content-section" id="lab-${b.id}" data-toc="lab-${b.id}" style="padding-top:26px">
        <div id="lab-host-${b.id}"></div>
      </div>`}).join(""),p=(e.codes||[]).map((b,x)=>`<button class="code-lang-btn ${x===0?"active":""}" data-lang="${x}">${_(b.name)}</button>`).join(""),r=e.complexity&&e.complexity.rows?.length?`<section class="content-section" id="complexity" data-toc="complexity">
          <h2><span class="num">CP</span>复杂度速查</h2>
          <div class="prose"><p>${e.complexity.title||""}下表按常见操作列出平均 / 最坏时间与额外空间，建议对照动画自己推一遍。</p></div>
          <div class="table-wrap">
            <table>
              <thead><tr><th>操作</th><th>平均</th><th>最坏</th><th>额外空间</th><th>说明</th></tr></thead>
              <tbody>
                ${e.complexity.rows.map(b=>`<tr><td>${b[0]}</td><td><code>${b[1]}</code></td><td><code>${b[2]}</code></td><td><code>${b[3]}</code></td><td>${b[4]||""}</td></tr>`).join("")}
              </tbody>
            </table>
          </div>
        </section>`:"",c=`
    <section class="content-section" id="exam" data-toc="exam">
      <h2><span class="num">408</span>考点与易错</h2>
      <div class="grid-2">
        <div class="info-panel exam">
          <h4><span class="badge violet">408 考点</span> 必须拿下</h4>
          <ul>${(e.exam?.points||[]).map(b=>`<li>${b}</li>`).join("")}</ul>
        </div>
        <div class="info-panel">
          <h4><span class="badge rose">易错</span> 出题人常挖的坑</h4>
          <ul>${(e.exam?.pitfalls||[]).map(b=>`<li>${b}</li>`).join("")}</ul>
        </div>
      </div>
    </section>
  `,m=`
    <section class="content-section" id="interview" data-toc="interview">
      <h2><span class="num">JOB</span>面试怎么问</h2>
      <div class="grid-2">
        <div class="info-panel job">
          <h4><span class="badge cyan">面试</span> 答题要点</h4>
          <ul>${(e.interview?.points||[]).map(b=>`<li>${b}</li>`).join("")}</ul>
        </div>
        <div class="info-panel">
          <h4>推荐题目</h4>
          <div class="problem-list">
            ${(e.interview?.problems||[]).map(b=>`<a class="problem" href="${b.url}" target="_blank" rel="noopener noreferrer">
                  <span class="p-name">${_(b.name)}</span>
                  <span class="p-diff ${b.diff}">${b.diff}</span>
                  <span class="p-arrow">↗</span>
                </a>`).join("")}
          </div>
        </div>
      </div>
    </section>
  `,u=`
    <section class="content-section" id="resources" data-toc="resources">
      <h2><span class="num">REF</span>延伸阅读（均已核验可访问）</h2>
      <div class="res-list">
        ${(e.resources||[]).map(b=>`<a class="res-item" href="${b.url}" target="_blank" rel="noopener noreferrer">
              <div class="r-name">${_(b.name)} ${T.arrow}</div>
              <div class="r-note">${_(b.note)}</div>
              <div class="r-url">${_(b.url)}</div>
            </a>`).join("")}
      </div>
    </section>
  `;t.innerHTML=`
    <div class="page-enter chapter-layout">
      <aside class="toc">
        <div class="toc-title">本章导览</div>
        ${d.map(b=>`<a href="#${b.id}" data-toc-link="${b.id}" class="${b.kind==="lab"?"toc-lab":""}">${b.kind==="lab"?"▸ ":""}${_(b.label)}</a>`).join("")}
        <div class="toc-divider"></div>
        <a href="#codes" data-toc-link="codes">完整代码</a>
        <a href="#complexity" data-toc-link="complexity">复杂度速查</a>
        <a href="#exam" data-toc-link="exam">408 考点</a>
        <a href="#interview" data-toc-link="interview">面试怎么问</a>
        <a href="#quiz" data-toc-link="quiz">本章自测</a>
        <a href="#resources" data-toc-link="resources">延伸阅读</a>
      </aside>

      <div>
        <header class="chapter-head">
          <div class="crumb"><a href="#/">首页</a> <span>/</span> <span>第 ${Fe(e.num)} 章</span></div>
          <h1>${_(e.title)}</h1>
          <div class="muted" style="margin-top:6px;font-size:14px">${_(e.subtitle)}</div>
          <p class="lead">${e.lead}</p>
          <div class="chapter-tags">
            ${e.tags.map(b=>`<span class="badge cyan">${_(b)}</span>`).join("")}
            <span class="badge">难度 ${"●".repeat(e.level)}${"○".repeat(5-e.level)}</span>
            <span class="badge">约 ${e.minutes} 分钟</span>
            <span class="badge">${o.length} 题自测</span>
          </div>
          <div class="goal-box">
            <h4>学完你应该能</h4>
            <ul>${e.goals.map(b=>`<li>${b}</li>`).join("")}</ul>
          </div>
        </header>

        ${a}

        <section class="content-section" id="codes" data-toc="codes">
          <h2><span class="num">CODE</span>完整实现（Python + C 伪代码）</h2>
          <div class="prose"><p>动画演示用的是 Python 版本，便于对照；C 伪代码贴近 408 答题规范，考试时按这个风格写即可。</p></div>
          <div class="code-card">
            <div class="code-card-head">
              <div class="dots"><i></i><i></i><i></i></div>
              ${p}
              <button class="btn btn-ghost btn-sm copy-btn" data-copy>${T.copy}<span>复制</span></button>
            </div>
            <pre data-code-body></pre>
          </div>
        </section>

        ${r}
        ${c}
        ${m}

        <section class="content-section" id="quiz" data-toc="quiz">
          <h2><span class="num">QUIZ</span>本章自测</h2>
          <div class="prose"><p>选完立即判分并给出解析；答错的题会自动进入<a href="#/notebook">错题本</a>，之后可以反复重做。</p></div>
          <div id="quiz-host"></div>
        </section>

        <section class="content-section" id="progress-panel">
          <div id="progress-card"></div>
        </section>

        ${u}

        <nav class="chapter-nav">
          ${s?`<a class="chnav" href="#/ch/${s.slug}"><span class="dir">← 上一章</span><span class="nm">${_(s.title)}</span></a>`:'<span class="chnav disabled"><span class="dir">← 上一章</span><span class="nm">已经是第一章</span></span>'}
          ${i?`<a class="chnav next" href="#/ch/${i.slug}"><span class="dir">下一章 →</span><span class="nm">${_(i.title)}</span></a>`:'<span class="chnav next disabled"><span class="dir">下一章 →</span><span class="nm">已经是最后一章</span></span>'}
        </nav>
      </div>
    </div>
  `;const f=t.querySelector("[data-code-body]"),h=[...t.querySelectorAll("[data-lang]")];let g=0;const v=()=>{const b=e.codes[g];f.innerHTML=pn(b.code,b.lang),h.forEach(x=>x.classList.toggle("active",Number(x.dataset.lang)===g))};h.forEach(b=>b.addEventListener("click",()=>{g=Number(b.dataset.lang),v()})),e.codes?.length&&v(),t.querySelector("[data-copy]")?.addEventListener("click",async()=>{const b=e.codes[g]?.code||"";try{await navigator.clipboard.writeText(b),te("代码已复制")}catch{te("浏览器拒绝了复制权限","bad")}}),e.blocks.filter(b=>b.type==="lab").forEach((b,x)=>{const M=t.querySelector(`#lab-host-${b.id}`);M&&e.labs[b.id]&&un(M,e.labs[b.id],x+1)});const w=t.querySelector("#quiz-host"),O=t.querySelector("#progress-card");function k(){const b=ee(e.id),x=$e(e.id),M=Math.round(me(e,o.length)*100);O.innerHTML=`
      <div class="info-panel" style="display:flex;gap:18px;align-items:center;flex-wrap:wrap">
        <div style="flex:none">${Ne(M,64,7)}</div>
        <div style="flex:1;min-width:200px">
          <h4 style="margin:0 0 4px">本章完成度 ${M}%</h4>
          <p class="muted" style="font-size:13px">已答 ${x.answered} / ${o.length} 题，答对 ${x.right} 题。${b.done?"你已标记本章完成。":"读完全部小节并做完自测后，可以标记完成。"}</p>
        </div>
        <button class="btn ${b.done?"btn-ghost":""}" data-done ${b.done?"disabled":""}>
          ${b.done?`${T.check} 已完成`:"标记本章完成"}
        </button>
      </div>
    `,O.querySelector("[data-done]")?.addEventListener("click",()=>{at(e.id,!0),te("已标记本章完成，继续保持"),k()})}k(),fn(w,e,{onChange:k});const L=[...t.querySelectorAll("[data-toc-link]")],$=L.map(b=>({link:b,node:document.getElementById(b.dataset.tocLink)})).filter(b=>b.node);let j=null;const V=()=>{j||(j=requestAnimationFrame(()=>{j=null;let b=$[0];$.forEach(x=>{x.node.getBoundingClientRect().top<130&&(b=x)}),L.forEach(x=>x.classList.toggle("active",x===b?.link))}))};return window.addEventListener("scroll",V,{passive:!0}),V(),L.forEach(b=>{b.addEventListener("click",x=>{x.preventDefault();const M=document.getElementById(b.dataset.tocLink);if(!M)return;const F=M.getBoundingClientRect().top+window.scrollY-78;window.scrollTo({top:F,behavior:"smooth"}),history.replaceState(null,"",`#/ch/${e.slug}`)})}),()=>{window.removeEventListener("scroll",V),j&&cancelAnimationFrame(j)}}function Be(t){return t.innerHTML=`
    <div class="page-enter empty-state">
      <div class="big">404</div>
      <p>没有找到这个页面或章节。</p>
      <p style="margin-top:14px"><a class="btn" href="#/">回到学习路线</a></p>
    </div>
  `,()=>{}}function gn(t){let e=!1;function n(){const o=pe({includeResolved:e}),s=pe().length,i=pe({includeResolved:!0}).filter(l=>l.resolved).length;t.innerHTML=`
      <div class="page-enter">
        <div class="notebook-head">
          <div>
            <h1 style="font-size:30px">错题本</h1>
            <p class="muted" style="font-size:13.5px;margin-top:6px">
              答错的题会自动收进来。重做正确后会自动标记为已掌握，也可以手动管理。
            </p>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap">
            <button class="btn btn-ghost btn-sm" data-toggle>${e?"只看待复习":"显示已掌握"}</button>
            <button class="btn btn-ghost btn-sm" data-clear>清理已掌握</button>
          </div>
        </div>

        <div class="stat-grid" style="margin-top:0;margin-bottom:22px">
          <div class="stat-card"><div class="stat-label">待复习</div><div class="stat-value">${s}<small>题</small></div><div class="stat-note">建议隔天重做</div></div>
          <div class="stat-card"><div class="stat-label">已掌握</div><div class="stat-value">${i}<small>题</small></div><div class="stat-note">重做正确或手动标记</div></div>
          <div class="stat-card"><div class="stat-label">覆盖章节</div><div class="stat-value">${new Set(pe({includeResolved:!0}).map(l=>l.chapterId)).size}<small>章</small></div><div class="stat-note">回到对应章节复习</div></div>
          <div class="stat-card"><div class="stat-label">建议</div><div class="stat-value" style="font-size:15px;line-height:1.5;margin-top:10px">先看解析<br>再重做动画</div><div class="stat-note">理解 &gt; 记忆</div></div>
        </div>

        ${o.length?o.map(l=>`<div class="wrong-item">
                    <div class="wrong-meta">
                      <span class="badge cyan">${_(l.chapterTitle)}</span>
                      <span class="badge">Q${l.qi+1}</span>
                      ${l.attempts>1?`<span class="badge rose">错 ${l.attempts} 次</span>`:""}
                      <span>${new Date(l.at).toLocaleDateString("zh-CN")}</span>
                      ${l.resolved?'<span class="badge green">已掌握</span>':""}
                      <span style="flex:1"></span>
                      <a href="#/ch/${bn(l.chapterId)}" class="badge cyan" style="text-decoration:none">回到章节 →</a>
                    </div>
                    <div class="wrong-stem">${_(l.stem).replace(/\n/g,"<br>")}</div>
                    <div class="wrong-answer">你的答案：<span class="bad">${_(l.chosenText)}</span></div>
                    <div class="wrong-answer">正确答案：<span class="good">${_(l.answerText)}</span></div>
                    <div class="q-explain show" style="margin-top:10px">${l.explain}</div>
                    <div class="wrong-actions">
                      ${l.resolved?"":`<button class="btn btn-ghost btn-sm" data-resolve="${l.id}">标记已掌握</button>`}
                      <button class="btn btn-ghost btn-sm" data-remove="${l.id}">删除</button>
                    </div>
                  </div>`).join(""):`<div class="empty-state">
                <div class="big">◎</div>
                <p>${e?"错题本还是空的。":"没有待复习的错题，去章节里做几道自测吧。"}</p>
                <p style="margin-top:16px"><a class="btn" href="#/">回到学习路线</a></p>
              </div>`}
      </div>
    `,t.querySelector("[data-toggle]")?.addEventListener("click",()=>{e=!e,n()}),t.querySelector("[data-clear]")?.addEventListener("click",()=>{ht(),te("已清理已掌握的错题"),n()}),t.querySelectorAll("[data-resolve]").forEach(l=>{l.addEventListener("click",()=>{pt(l.dataset.resolve),te("已标记掌握"),n()})}),t.querySelectorAll("[data-remove]").forEach(l=>{l.addEventListener("click",()=>{ut(l.dataset.remove),n()})})}return n(),()=>{}}function bn(t){return Qe.get(t)?.slug||"complexity"}function Ue(t){const e=Ie(oe),n=Object.values(Xe);return t.innerHTML=`
    <div class="page-enter">
      <h1 style="font-size:30px">关于算法实验室</h1>
      <p class="muted" style="max-width:720px;margin-top:10px;font-size:14px">
        这是一个为「零基础 → 求职 / 408」准备的自学站。所有动画、题目、解析都由本站编写，
        用原生 JavaScript 与 Canvas 实现，构建后是纯静态文件，可以长期托管在 GitHub Pages。
      </p>

      <div class="about-grid" style="margin-top:26px">
        <div class="about-card card">
          <h3>怎么学最有效</h3>
          <ul>
            <li><strong>先猜后点</strong>：看动画前先猜下一步，再点「下一步」验证，比被动观看记得牢。</li>
            <li><strong>改输入</strong>：把数组换成你自己的数据，观察边界情况（空数组、重复值、已有序）。</li>
            <li><strong>对照代码</strong>：动画右侧有同步高亮的 Python 代码，看完动画再自己默写一遍。</li>
            <li><strong>做题</strong>：每章自测必须做完；做错的题进错题本，隔天重做。</li>
            <li><strong>双路线</strong>：准备面试就按「求职面试」顺序，准备 408 就按「408 考研」顺序，内容是同一套，只是先后不同。</li>
          </ul>
        </div>
        <div class="about-card card">
          <h3>内容与来源</h3>
          <p>站点内容参考了公开教材、课程与题单，并经过核对；具体出处均列在每章末尾与下方清单。章节覆盖：</p>
          <ul style="columns:2;font-size:13px">
            ${oe.map(o=>`<li>${_(o.title)}</li>`).join("")}
          </ul>
          <p style="margin-top:10px">题目链接指向 LeetCode 中文站原题，不复制题面，尊重版权；解析为本站原创。</p>
        </div>
      </div>

      <h2 class="section-title" style="margin-top:34px">权威资料清单</h2>
      <div class="res-list">
        ${n.map(o=>`<a class="res-item" href="${o.url}" target="_blank" rel="noopener noreferrer">
              <div class="r-name">${_(o.name)} ↗</div>
              <div class="r-note">${_(o.note)}</div>
              <div class="r-url">${_(o.url)}</div>
            </a>`).join("")}
      </div>

      <h2 class="section-title" style="margin-top:34px">技术实现</h2>
      <div class="about-grid">
        <div class="about-card card">
          <h3>为什么不是纯静态网页</h3>
          <p>
            页面本身是静态的，但交互全部由 JavaScript 驱动：每个实验室都用「关键帧 + 声明式场景」生成动画，
            支持播放 / 暂停 / 单步 / 调速 / 拖拽进度；用户修改输入后会实时重新计算并重放。
            自测、错题本、连续打卡、学习进度都通过 localStorage 持久化，换设备不会同步，但也不需要账号。
          </p>
          <div class="stack-list">
            <span class="badge cyan">Vite</span>
            <span class="badge cyan">原生 ES Modules</span>
            <span class="badge violet">Canvas 2D</span>
            <span class="badge violet">CSS 变量双主题</span>
            <span class="badge green">localStorage</span>
            <span class="badge green">Hash Router</span>
          </div>
        </div>
        <div class="about-card card">
          <h3>部署到 GitHub Pages</h3>
          <p>项目已内置 GitHub Actions 工作流，推送到 main 分支即自动构建发布：</p>
          <div class="code-card" style="margin-top:10px">
            <div class="code-card-head"><div class="dots"><i></i><i></i><i></i></div><span class="mono" style="font-size:11.5px;color:var(--muted)">终端</span></div>
            <pre style="max-height:none">git init
git add .
git commit -m "feat: 算法实验室"
git branch -M main
git remote add origin https://github.com/&lt;你的用户名&gt;/&lt;仓库名&gt;.git
git push -u origin main</pre>
          </div>
          <p style="margin-top:10px">然后在仓库 Settings → Pages 中把 Source 设为 <code>GitHub Actions</code>。几分钟后访问
            <code>https://&lt;用户名&gt;.github.io/&lt;仓库名&gt;/</code> 即可。</p>
          <p style="margin-top:8px">本地开发：<code>npm install</code> → <code>npm run dev</code>；构建：<code>npm run build</code>。</p>
        </div>
      </div>

      <h2 class="section-title" style="margin-top:34px">你的数据</h2>
      <div class="about-card card">
        <p>当前学习数据：总进度 ${e.progress}%，已答 ${e.answered} 题，正确率 ${e.accuracy}%，连续学习 ${e.streak} 天。</p>
        <p style="margin-top:8px">所有数据只保存在当前浏览器的 localStorage 中，清理浏览器数据或换设备会丢失。不会上传到任何服务器。</p>
        <div style="margin-top:14px"><button class="btn btn-ghost btn-sm" data-reset>清空全部学习数据</button></div>
      </div>

      <p class="muted" style="font-size:12px;margin-top:26px">
        本站用于个人学习，算法思想属于公共知识；外部链接与题目版权归各自作者与平台所有。若发现内容错误，欢迎在仓库提 issue。
      </p>
    </div>
  `,t.querySelector("[data-reset]")?.addEventListener("click",()=>{window.confirm("确定清空全部学习数据？此操作不可撤销。")&&(ft(),te("已清空学习数据"),Ue(t))}),()=>{}}const We=document.getElementById("app");We.innerHTML="";const Le=document.createElement("main");Le.className="main";const K=document.createElement("div");K.className="container";Le.appendChild(K);We.append(Tt(),Le,Ct());Je([{path:"/",page:"home",title:"学习路线"},{path:"/ch/:slug",page:"chapter"},{path:"/notebook",page:"notebook",title:"错题本"},{path:"/about",page:"about",title:"关于与资料"},{path:"*",page:"notFound",title:"页面不存在"}]);let G=null;function vn(t){const{route:e,params:n,path:o}=t;if(G){try{G()}catch{}G=null}Et(),K.innerHTML="",window.scrollTo({top:0,behavior:"instant"}),Ft(o.startsWith("/ch")||o==="/"?"home":o==="/notebook"?"notebook":o==="/about"?"about":""),Bt();const s=se().settings.route||"sde";switch(e?.page){case"home":G=Ge(K)||null;break;case"chapter":{const i=tn.get(n.slug);if(!i){G=Be(K);break}document.title=`第 ${i.num} 章 ${i.title} · 算法实验室`,G=mn(K,i,ke(s).key)||null;break}case"notebook":G=gn(K)||null;break;case"about":G=Ue(K)||null;break;default:G=Be(K)}}tt(vn);
