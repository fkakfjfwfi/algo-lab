const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./templates-Bl0IrhPu.js","./templates-D9mBJfKP.js","./lc-slugs-CPY8yoYV.js","./problems-D5oLw5A-.js","./problems-WXwogb65.js"])))=>i.map(i=>d[i]);
(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))o(i);new MutationObserver(i=>{for(const r of i)if(r.type==="childList")for(const l of r.addedNodes)l.tagName==="LINK"&&l.rel==="modulepreload"&&o(l)}).observe(document,{childList:!0,subtree:!0});function t(i){const r={};return i.integrity&&(r.integrity=i.integrity),i.referrerPolicy&&(r.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?r.credentials="include":i.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function o(i){if(i.ep)return;i.ep=!0;const r=t(i);fetch(i.href,r)}})();const zt="modulepreload",Mt=function(n,e){return new URL(n,e).href},Qe={},qe=function(e,t,o){let i=Promise.resolve();if(t&&t.length>0){let p=function(s){return Promise.all(s.map(c=>Promise.resolve(c).then(h=>({status:"fulfilled",value:h}),h=>({status:"rejected",reason:h}))))};const l=document.getElementsByTagName("link"),d=document.querySelector("meta[property=csp-nonce]"),a=d?.nonce||d?.getAttribute("nonce");i=p(t.map(s=>{if(s=Mt(s,o),s in Qe)return;Qe[s]=!0;const c=s.endsWith(".css"),h=c?'[rel="stylesheet"]':"";if(o)for(let m=l.length-1;m>=0;m--){const f=l[m];if(f.href===s&&(!c||f.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${s}"]${h}`))return;const u=document.createElement("link");if(u.rel=c?"stylesheet":zt,c||(u.as="script"),u.crossOrigin="",u.href=s,a&&u.setAttribute("nonce",a),document.head.appendChild(u),c)return new Promise((m,f)=>{u.addEventListener("load",m),u.addEventListener("error",()=>f(new Error(`Unable to preload CSS for ${s}`)))})}))}function r(l){const d=new Event("vite:preloadError",{cancelable:!0});if(d.payload=l,window.dispatchEvent(d),!d.defaultPrevented)throw l}return i.then(l=>{for(const d of l||[])d.status==="rejected"&&r(d.reason);return e().catch(r)})};let Ce=[],Ne=null;function qt(n){Ce=n}function _t(n){const e=(n||"").replace(/^#/,"")||"/",[t,o]=e.split("?"),i=t.startsWith("/")?t:`/${t}`,r=new URLSearchParams(o||""),l=i.split("/").filter(Boolean);return{path:i,segments:l,query:r}}function Bt(n){const{path:e,segments:t,query:o}=_t(n);for(const i of Ce){const r=i.path.split("/").filter(Boolean);if(r.length!==t.length)continue;const l={};let d=!0;for(let a=0;a<r.length;a+=1)if(r[a].startsWith(":")){const p=t[a];try{l[r[a].slice(1)]=decodeURIComponent(p)}catch{l[r[a].slice(1)]=p}}else if(r[a]!==t[a]){d=!1;break}if(d)return{route:i,params:l,path:e,query:o}}return{route:Ce.find(i=>i.path==="*")||null,params:{},path:e,query:o}}function Ue(){const n=Bt(window.location.hash);n.route&&n.route.title&&(document.title=`${n.route.title} · 算法实验室`),Ne&&Ne(n)}function Et(n){Ne=n,window.addEventListener("hashchange",Ue),Ue()}const V={sun:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>',moon:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>',play:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>',pause:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M6 5h4v14H6zM14 5h4v14h-4z"/></svg>',prev:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M6 5h2v14H6zM19 5v14l-9-7z"/></svg>',next:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M16 5h2v14h-2zM5 5v14l9-7z"/></svg>',reset:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M3 12a9 9 0 1 0 3-6.7"/><path d="M3 4v5h5"/></svg>',flame:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M12 2s5 5.5 5 9a5 5 0 0 1-10 0c0-1.5.8-3 1.5-4C9.5 9 12 7 12 2z"/></svg>',arrow:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',copy:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V5a2 2 0 0 1 2-2h10"/></svg>',check:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>',book:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M4 19.5V5a2 2 0 0 1 2-2h9l5 5v11.5a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z"/><path d="M14 3v6h6"/></svg>',target:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4"/></svg>'};function E(n){return String(n).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function We(n,e={},t=[]){const o=document.createElement(n);return Object.entries(e).forEach(([i,r])=>{i==="class"?o.className=r:i==="html"?o.innerHTML=r:i.startsWith("on")&&typeof r=="function"?o.addEventListener(i.slice(2).toLowerCase(),r):r!=null&&r!==!1&&o.setAttribute(i,r)}),(Array.isArray(t)?t:[t]).forEach(i=>{i&&o.appendChild(typeof i=="string"?document.createTextNode(i):i)}),o}function re(n,e="ok"){let t=document.getElementById("toast-box");t||(t=We("div",{id:"toast-box"}),t.style.cssText="position:fixed;left:50%;bottom:28px;transform:translateX(-50%);z-index:200;display:flex;flex-direction:column;gap:8px;align-items:center;pointer-events:none",document.body.appendChild(t));const o=We("div",{html:E(n)});o.style.cssText=`padding:10px 18px;border-radius:12px;font-size:13px;font-weight:600;backdrop-filter:blur(12px);box-shadow:0 12px 30px -12px rgba(0,0,0,.6);border:1px solid ${e==="bad"?"var(--rose)":"var(--line-strong)"};background:var(--panel-solid);color:${e==="bad"?"var(--rose)":"var(--text)"};transition:opacity .3s,transform .3s`,t.appendChild(o),setTimeout(()=>{o.style.opacity="0",o.style.transform="translateY(6px)",setTimeout(()=>o.remove(),320)},1900)}function ut(n,e=92,t=8){const o=(e-t)/2,i=2*Math.PI*o,r=i*(1-Math.max(0,Math.min(1,n/100)));return`<svg width="${e}" height="${e}" viewBox="0 0 ${e} ${e}" style="transform:rotate(-90deg)">
    <circle cx="${e/2}" cy="${e/2}" r="${o}" fill="none" stroke="var(--line)" stroke-width="${t}"/>
    <circle cx="${e/2}" cy="${e/2}" r="${o}" fill="none" stroke="url(#ring-grad)" stroke-width="${t}"
      stroke-linecap="round" stroke-dasharray="${i}" stroke-dashoffset="${r}"
      style="transition:stroke-dashoffset .8s cubic-bezier(.22,.61,.36,1)"/>
    <defs><linearGradient id="ring-grad" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="var(--cyan)"/><stop offset="100%" stop-color="var(--violet)"/>
    </linearGradient></defs>
  </svg>`}const ht="algolab.state.v1",Ge=1440*60*1e3,mt=()=>({version:1,settings:{theme:"dark",route:"sde",speed:1},chapters:{},wrong:[],days:[],xp:0});let te=null;function At(n){return JSON.parse(JSON.stringify(n))}function Tt(n){try{const e=JSON.parse(n);return!e||typeof e!="object"?null:e}catch{return null}}function K(){if(te)return te;const n=mt();let e=null;try{e=localStorage.getItem(ht)}catch{e=null}const t=e?Tt(e):null;return t?te={...n,...t,settings:{...n.settings,...t.settings||{}},chapters:t.chapters&&typeof t.chapters=="object"?t.chapters:{},wrong:Array.isArray(t.wrong)?t.wrong:[],days:Array.isArray(t.days)?t.days:[]}:te=n,te}function W(){if(te)try{localStorage.setItem(ht,JSON.stringify(te))}catch{}}function me(){return K()}function ft(n){const e=K();e.settings.theme=n==="light"?"light":"dark",W()}function Ct(n){const e=K();e.settings.route=n==="exam"?"exam":"sde",W()}function Nt(n){const e=K();e.settings.speed=Number(n)||1,W()}function ze(n=new Date){const e=n.getFullYear(),t=String(n.getMonth()+1).padStart(2,"0"),o=String(n.getDate()).padStart(2,"0");return`${e}-${t}-${o}`}function Pt(){const n=K(),e=ze();return n.days.includes(e)||(n.days.push(e),n.days=n.days.slice(-400),W()),Be()}function Be(){const n=K();if(!n.days.length)return 0;const e=new Set(n.days);let t=0;const o=new Date;if(!e.has(ze(o))&&(o.setTime(o.getTime()-Ge),!e.has(ze(o))))return 0;for(;e.has(ze(o));)t+=1,o.setTime(o.getTime()-Ge);return t}function pe(n){const e=K();return e.chapters[n]||(e.chapters[n]={visitedAt:null,answers:{},done:!1,lastAt:null}),e.chapters[n]}function Ft(n){K();const e=pe(n);return e.visitedAt||(e.visitedAt=Date.now()),e.lastAt=Date.now(),W(),e}function Dt(n,e=!0){const t=pe(n);return t.done=e,W(),t}function It(n){const e=pe(n);return e.answers={},e.done=!1,W(),e}function Vt(n,e,t,o,i){const r=K(),l=pe(n),d=l.answers[o],a=i===t.answer;l.answers[o]={chosen:i,correct:a},l.lastAt=Date.now();const p=`${n}:${o}`;if(a){const s=r.wrong.find(c=>c.id===p);s&&(s.resolved=!0)}else{const s=r.wrong.find(h=>h.id===p),c={id:p,chapterId:n,chapterTitle:e,qi:o,stem:t.q,chosenText:t.options[i],answerText:t.options[t.answer],explain:t.explain,at:Date.now(),resolved:!1};s?Object.assign(s,c,{attempts:(s.attempts||1)+1}):r.wrong.unshift({...c,attempts:1}),r.wrong=r.wrong.slice(0,200)}return W(),{correct:a,already:!!d}}function Ke(n){const e=pe(n),t=Object.values(e.answers||{}),o=t.length,i=t.filter(r=>r.correct).length;return{answered:o,right:i,wrong:o-i}}function _e(n,e){const t=pe(n.id),o=Object.keys(t.answers||{}).length,i=e?Math.min(1,o/e):0;return t.done?1:Math.round(i*100)/100}function gt(n){const e=K();let t=0,o=0,i=0,r=0;n.forEach(a=>{const p=e.chapters[a.id]||{answers:{},done:!1},s=Object.values(p.answers||{});t+=s.length,o+=s.filter(c=>c.correct).length,p.done&&(i+=1),r+=(a.quiz||[]).length});const l=n.length||1;return{progress:Math.round(n.reduce((a,p)=>a+_e(p,(p.quiz||[]).length),0)/l*100),done:i,total:l,answered:t,right:o,accuracy:t?Math.round(o/t*100):0,quizTotal:r,streak:Be(),wrongOpen:e.wrong.filter(a=>!a.resolved).length,xp:e.xp||0}}function ke({includeResolved:n=!1}={}){return K().wrong.filter(t=>n||!t.resolved)}function Kt(n){const t=K().wrong.find(o=>o.id===n);t&&(t.resolved=!0),W()}function Xt(n){const e=K();e.wrong=e.wrong.filter(t=>t.id!==n),W()}function Ht(){const n=K();n.wrong=n.wrong.filter(e=>!e.resolved),W()}function Rt(){const e=K().settings.theme;te=mt(),te.settings.theme=e,W()}function Qt(){return At(K())}const H=1e3,ye=520,Ut="-apple-system, BlinkMacSystemFont, 'Segoe UI', 'PingFang SC', 'Microsoft YaHei', sans-serif",Wt="ui-monospace, SFMono-Regular, 'JetBrains Mono', Consolas, monospace",Je={dark:{bg:"#0a1220",dot:"rgba(148,163,184,0.10)",text:"#e7eefb",muted:"#71819a",line:"rgba(148,163,184,0.26)",panel:"rgba(30,41,59,0.6)",cyan:"#22d3ee",violet:"#a78bfa",green:"#34d399",amber:"#fbbf24",rose:"#fb7185",blue:"#60a5fa"},light:{bg:"#ffffff",dot:"rgba(15,23,42,0.07)",text:"#0e1729",muted:"#64748b",line:"rgba(15,23,42,0.18)",panel:"rgba(241,245,253,0.95)",cyan:"#0891b2",violet:"#7c3aed",green:"#059669",amber:"#b45309",rose:"#e11d48",blue:"#2563eb"}},Oe=new Set;let Pe="dark";function Gt(n){Pe=n==="light"?"light":"dark",Oe.forEach(e=>e.draw())}function Jt(n){const e=n.replace("#",""),t=e.length===3?e.split("").map(o=>o+o).join(""):e;return[parseInt(t.slice(0,2),16),parseInt(t.slice(2,4),16),parseInt(t.slice(4,6),16)]}function Y(n,e){const[t,o,i]=Jt(n);return`rgba(${t},${o},${i},${e})`}function I(n,e){return n?n==="transparent"||n==="none"||n.startsWith("#")||n.startsWith("rgb")?n:e[n]||e.text:e.text}function bt(n,e){switch(n){case"active":return{fill:Y(e.cyan,.16),stroke:e.cyan,text:e.text,glow:e.cyan};case"compare":return{fill:Y(e.amber,.18),stroke:e.amber,text:e.text,glow:null};case"done":return{fill:Y(e.green,.14),stroke:e.green,text:e.text,glow:null};case"found":return{fill:Y(e.green,.34),stroke:e.green,text:e.text,glow:e.green};case"pivot":return{fill:Y(e.violet,.2),stroke:e.violet,text:e.text,glow:null};case"new":return{fill:Y(e.violet,.28),stroke:e.violet,text:e.text,glow:e.violet};case"range":return{fill:Y(e.blue,.12),stroke:e.blue,text:e.text,glow:null};case"ghost":return{fill:"transparent",stroke:e.line,text:e.muted,glow:null,dashed:!0,alpha:.55};default:return{fill:e.panel,stroke:e.line,text:e.text,glow:null}}}function ce(n,e,t,o,i,r){const l=Math.min(r,o/2,i/2);n.beginPath(),n.moveTo(e+l,t),n.lineTo(e+o-l,t),n.quadraticCurveTo(e+o,t,e+o,t+l),n.lineTo(e+o,t+i-l),n.quadraticCurveTo(e+o,t+i,e+o-l,t+i),n.lineTo(e+l,t+i),n.quadraticCurveTo(e,t+i,e,t+i-l),n.lineTo(e,t+l),n.quadraticCurveTo(e,t,e+l,t),n.closePath()}function ee(n,{size:e=14,bold:t=!1,mono:o=!1}={}){n.font=`${t?700:500} ${e}px ${o?Wt:Ut}`}function Yt(n,e,t){const o=e.size||14;ee(n,{size:o,bold:e.bold,mono:e.mono}),n.fillStyle=I(e.color,t),n.textAlign=e.align||"left",n.textBaseline=e.baseline||"middle",n.globalAlpha=e.alpha??1,n.fillText(e.text,e.x,e.y),n.globalAlpha=1}function Zt(n,e,t){const o=e.w||54,i=e.h||54,r=bt(e.state,t),l=e.alpha??1;if(n.globalAlpha=l,r.glow&&(n.save(),n.shadowColor=Y(r.glow,.65),n.shadowBlur=16,ce(n,e.x,e.y,o,i,e.radius??9),n.fillStyle=r.fill,n.fill(),n.restore()),ce(n,e.x,e.y,o,i,e.radius??9),n.fillStyle=e.fill?I(e.fill,t):r.fill,n.fill(),e.stroke!==!1&&(n.setLineDash(r.dashed?[5,4]:[]),n.strokeStyle=e.stroke?I(e.stroke,t):r.stroke,n.lineWidth=e.lineWidth||1.4,n.stroke(),n.setLineDash([])),e.label!==void 0){const d=e.sub!==void 0,a=e.y+i/2+(d?-7:0);ee(n,{size:e.size||17,bold:!0,mono:!0}),n.fillStyle=I(e.textColor,t)||r.text,n.textAlign="center",n.textBaseline="middle",n.fillStyle=e.textColor?I(e.textColor,t):r.text,n.fillText(String(e.label),e.x+o/2,a),d&&(ee(n,{size:9.5,bold:!1,mono:!0}),n.fillStyle=t.muted,n.fillText(String(e.sub),e.x+o/2,e.y+i/2+12))}e.note&&(ee(n,{size:10.5,bold:!1,mono:!0}),n.fillStyle=e.noteColor?I(e.noteColor,t):t.muted,n.textAlign="center",n.fillText(e.note,e.x+o/2,e.y+i+13)),n.globalAlpha=1}function en(n,e,t){const o=bt(e.state,t),i=e.r||22;n.globalAlpha=e.alpha??1,o.glow&&(n.save(),n.shadowColor=Y(o.glow,.6),n.shadowBlur=14,n.beginPath(),n.arc(e.cx,e.cy,i,0,Math.PI*2),n.fillStyle=o.fill,n.fill(),n.restore()),n.beginPath(),n.arc(e.cx,e.cy,i,0,Math.PI*2),n.fillStyle=e.fill?I(e.fill,t):o.fill,n.fill(),e.stroke!==!1&&(n.setLineDash(o.dashed?[4,3]:[]),n.strokeStyle=e.stroke?I(e.stroke,t):o.stroke,n.lineWidth=e.lineWidth||1.5,n.stroke(),n.setLineDash([])),ee(n,{size:e.size||13,bold:!0,mono:!0}),n.fillStyle=e.textColor?I(e.textColor,t):o.text,n.textAlign="center",n.textBaseline="middle",n.fillText(String(e.label??""),e.cx,e.cy),n.globalAlpha=1}function tn(n,e,t){const o=I(e.color||"muted",t);if(n.strokeStyle=o,n.fillStyle=o,n.lineWidth=e.width||1.6,n.globalAlpha=e.alpha??1,e.dashed&&n.setLineDash([5,4]),n.beginPath(),n.moveTo(e.x1,e.y1),e.curve){const i=(e.x1+e.x2)/2,r=(e.y1+e.y2)/2+e.curve;n.quadraticCurveTo(i,r,e.x2,e.y2)}else n.lineTo(e.x2,e.y2);if(n.stroke(),n.setLineDash([]),e.head!==!1){const i=e.curve?Math.atan2(e.y2-((e.y1+e.y2)/2+e.curve),e.x2-(e.x1+e.x2)/2):Math.atan2(e.y2-e.y1,e.x2-e.x1),r=e.headSize||8;n.beginPath(),n.moveTo(e.x2,e.y2),n.lineTo(e.x2-r*Math.cos(i-.42),e.y2-r*Math.sin(i-.42)),n.lineTo(e.x2-r*Math.cos(i+.42),e.y2-r*Math.sin(i+.42)),n.closePath(),n.fill()}if(e.label){const i=(e.x1+e.x2)/2,r=(e.y1+e.y2)/2+(e.curve||0)*.5-9;ee(n,{size:10.5,bold:!0,mono:!0});const l=n.measureText(e.label).width;ce(n,i-l/2-5,r-9,l+10,18,5),n.fillStyle=t.bg,n.fill(),n.fillStyle=I(e.labelColor||e.color||"muted",t),n.textAlign="center",n.textBaseline="middle",n.fillText(e.label,i,r)}n.globalAlpha=1}function nn(n,e,t){n.globalAlpha=e.alpha??1,ce(n,e.x,e.y,e.w,e.h,e.radius??10),e.fill&&(n.fillStyle=I(e.fill,t),n.fill()),e.color!=="none"&&(n.strokeStyle=I(e.color||"line",t),n.lineWidth=e.width||1.2,e.dashed&&n.setLineDash([5,4]),n.stroke(),n.setLineDash([])),n.globalAlpha=1}function on(n,e,t){n.globalAlpha=e.alpha??1,n.strokeStyle=I(e.color||"line",t),n.lineWidth=e.width||1.2,e.dashed&&n.setLineDash([5,4]),n.beginPath(),n.moveTo(e.x1,e.y1),n.lineTo(e.x2,e.y2),n.stroke(),n.setLineDash([]),n.globalAlpha=1}function sn(n,e,t){if(!e.d)return;n.globalAlpha=e.alpha??1;const o=new Path2D(e.d);e.fill&&(n.fillStyle=I(e.fill,t),n.fill(o)),n.strokeStyle=I(e.color||"cyan",t),n.lineWidth=e.width||2,e.dashed&&n.setLineDash([6,5]),n.stroke(o),n.setLineDash([]),n.globalAlpha=1}function ln(n,e,t){n.globalAlpha=e.alpha??1,ce(n,e.x,e.y,e.w,e.h,e.radius??4),n.fillStyle=I(e.color||"cyan",t),n.fill(),e.label&&(ee(n,{size:10.5,bold:!0,mono:!0}),n.fillStyle=e.labelColor?I(e.labelColor,t):t.text,n.textAlign="center",n.textBaseline="bottom",n.fillText(e.label,e.x+e.w/2,e.y+e.h-4)),n.globalAlpha=1}function rn(n,e,t){const o=e.size||11;ee(n,{size:o,bold:!0,mono:!0});const i=String(e.text),r=n.measureText(i).width,l=7,d=e.h||19;let a=e.x;e.align==="center"&&(a-=r/2+l),e.align==="right"&&(a-=r+l*2);const p=I(e.color||"cyan",t);ce(n,a,e.y-d/2,r+l*2,d,5),n.fillStyle=Y(t.bg==="#ffffff"?"#ffffff":t.bg,.92),n.fill(),n.strokeStyle=p,n.lineWidth=1,n.stroke(),n.fillStyle=p,n.textAlign="left",n.textBaseline="middle",n.fillText(i,a+l,e.y+.5)}function an(n,e,t){const o=I(e.color||"cyan",t);n.globalAlpha=e.alpha??1,n.fillStyle=o,n.beginPath(),n.moveTo(e.x,e.y+5),n.lineTo(e.x-6,e.y-4),n.lineTo(e.x+6,e.y-4),n.closePath(),n.fill(),ee(n,{size:10.5,bold:!0,mono:!0});const i=n.measureText(e.label).width;ce(n,e.x-i/2-5,e.y-22,i+10,16,5),n.fillStyle=Y(t.bg==="#ffffff"?"#ffffff":t.bg,.94),n.fill(),n.strokeStyle=o,n.stroke(),n.fillStyle=o,n.textAlign="center",n.textBaseline="middle",n.fillText(e.label,e.x,e.y-13.5),n.globalAlpha=1}function dn(n,e,t){switch(e.t){case"text":Yt(n,e,t);break;case"cell":Zt(n,e,t);break;case"circle":en(n,e,t);break;case"arrow":tn(n,e,t);break;case"rect":nn(n,e,t);break;case"line":on(n,e,t);break;case"path":sn(n,e,t);break;case"bar":ln(n,e,t);break;case"tag":rn(n,e,t);break;case"pointer":an(n,e,t);break}}function Ye(n,e,t,o=1){n.clearRect(0,0,H,ye),n.fillStyle=t.bg,n.fillRect(0,0,H,ye),n.fillStyle=t.dot;for(let i=24;i<H;i+=40)for(let r=24;r<ye;r+=40)n.fillRect(i,r,1.6,1.6);!e||!Array.isArray(e.els)||(n.globalAlpha=o,e.els.forEach(i=>{i.alpha!==0&&dn(n,i,t)}),n.globalAlpha=1)}class cn{constructor({canvas:e,frames:t=[],interval:o=1150,onUpdate:i=null}){this.canvas=e,this.ctx=e.getContext("2d"),this.frames=t,this.interval=o,this.speed=1,this.index=0,this.playing=!1,this.timer=null,this.onUpdate=i,this.prevFrame=null,this.prevStart=0,this.rafId=null,this.resize(),Oe.add(this),this.draw(),this.emit()}resize(){const e=Math.min(2,window.devicePixelRatio||1);this.canvas.width=H*e,this.canvas.height=ye*e,this.ctx.setTransform(e,0,0,e,0,0),this.dpr=e}get total(){return this.frames.length}get current(){return this.frames[this.index]}setFrames(e,{keepIndex:t=!1}={}){this.pause(),this.frames=Array.isArray(e)?e:[],t||(this.index=0),this.index>this.frames.length-1&&(this.index=Math.max(0,this.frames.length-1)),this.prevFrame=null,this.draw(),this.emit()}setSpeed(e){this.speed=e,this.playing&&(this.pause(),this.play())}play(){if(this.playing||this.frames.length<2)return;this.index>=this.frames.length-1&&(this.index=0,this.prevFrame=null,this.draw()),this.playing=!0,this.emit();const e=()=>{if(this.playing){if(this.index>=this.frames.length-1){this.pause();return}this.step(1),this.timer=setTimeout(e,this.interval/this.speed)}};this.timer=setTimeout(e,this.interval/this.speed)}pause(){this.playing=!1,this.timer&&clearTimeout(this.timer),this.timer=null,this.emit()}toggle(){this.playing?this.pause():this.play()}step(e){const t=Math.max(0,Math.min(this.frames.length-1,this.index+e));t!==this.index&&(this.prevFrame=this.current,this.prevStart=performance.now(),this.index=t,this.animate(),this.emit())}next(){this.pause(),this.step(1)}prev(){this.pause(),this.step(-1)}seek(e){const t=Math.max(0,Math.min(this.frames.length-1,e));t!==this.index&&(this.prevFrame=this.current,this.prevStart=performance.now(),this.index=t,this.animate(),this.emit())}reset(){this.pause(),this.index=0,this.prevFrame=null,this.draw(),this.emit()}animate(){this.rafId&&cancelAnimationFrame(this.rafId);const e=this.prevStart,t=this.prevFrame,o=150,i=r=>{const l=Math.min(1,(r-e)/o);this.draw(t?{from:t,alpha:1-l}:null),l<1?this.rafId=requestAnimationFrame(i):(this.rafId=null,this.prevFrame=null,this.draw())};this.rafId=requestAnimationFrame(i)}draw(e=null){const t=Je[Pe];if(!this.ctx)return;const o=this.current;if(Ye(this.ctx,o,t),e&&e.from&&Ye(this.ctx,e.from,t,e.alpha),!o){const i=Je[Pe];ee(this.ctx,{size:14}),this.ctx.fillStyle=i.muted,this.ctx.textAlign="center",this.ctx.fillText("调整参数后生成动画帧",H/2,ye/2)}}emit(){this.onUpdate&&this.onUpdate({index:this.index,total:this.frames.length,frame:this.current,playing:this.playing})}destroy(){this.pause(),this.rafId&&cancelAnimationFrame(this.rafId),Oe.delete(this)}}function pn(n){return new cn(n)}function un(){[...Oe].forEach(n=>n.destroy()),Oe.clear()}function vt(n,e=document){const t=n==="light"?"light":"dark";document.documentElement.dataset.theme=t;const o=document.querySelector('meta[name="theme-color"]');o&&o.setAttribute("content",t==="dark"?"#070b14":"#f5f7fb"),Gt(t);const i=e.querySelector("[data-theme-toggle]");i&&(i.innerHTML=t==="dark"?V.sun:V.moon,i.setAttribute("aria-label",t==="dark"?"切换到浅色主题":"切换到深色主题"))}function hn(){const e=me().settings.theme==="dark"?"light":"dark";ft(e),vt(e)}function mn(){const n=document.createElement("header");n.className="topbar",Pt(),n.innerHTML=`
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
      <button class="icon-btn nav-toggle" data-nav-toggle aria-label="打开导航菜单" aria-expanded="false" aria-controls="site-nav">
        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg>
      </button>
      <nav class="nav" id="site-nav" aria-label="主导航">
        <a href="#/" data-nav="home">学习路线</a>
        <a href="#/templates" data-nav="templates">手撕模板</a>
        <a href="#/problems" data-nav="problems">题单</a>
        <a href="#/notebook" data-nav="notebook">错题本</a>
        <a href="#/about" data-nav="about">关于</a>
      </nav>
      <div class="topbar-right">
        <button class="search-trigger" data-search-open aria-label="搜索全站（快捷键 Ctrl+K）">
          <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="6"/><path d="M20 20l-4.2-4.2"/></svg>
          <span class="search-trigger-text">搜索</span>
          <kbd>Ctrl K</kbd>
        </button>
        <span class="streak-chip" title="连续学习天数">${V.flame}<b>${Be()}</b> 天</span>
        <button class="icon-btn" data-theme-toggle aria-label="切换主题"></button>
      </div>
    </div>
  `;const e=me();vt(e.settings.theme,n),n.querySelector("[data-theme-toggle]").addEventListener("click",hn);const t=n.querySelector("[data-nav-toggle]"),o=n.querySelector("#site-nav"),i=()=>{o.classList.remove("open"),t.setAttribute("aria-expanded","false"),t.setAttribute("aria-label","打开导航菜单")};return t.addEventListener("click",()=>{const r=o.classList.toggle("open");t.setAttribute("aria-expanded",String(r)),t.setAttribute("aria-label",r?"关闭导航菜单":"打开导航菜单")}),o.querySelectorAll("a").forEach(r=>r.addEventListener("click",i)),document.addEventListener("click",r=>{o.classList.contains("open")&&(r.target.closest("#site-nav")||r.target.closest("[data-nav-toggle]")||i())}),n.querySelector("[data-search-open]").addEventListener("click",()=>{window.dispatchEvent(new CustomEvent("algolab:open-search"))}),n}function fn(){const n=document.createElement("footer");return n.className="footer",n.innerHTML=`
    <div class="container footer-inner">
      <span>算法实验室 · 零基础 → 408 / 面试 · 所有进度保存在你的浏览器本地</span>
      <span>
        <a href="#/about">资料来源</a> ·
        <a href="https://github.com" target="_blank" rel="noopener noreferrer">GitHub</a>
      </span>
    </div>
  `,n}function gn(n){document.querySelectorAll("[data-nav]").forEach(e=>{e.classList.toggle("active",e.dataset.nav===n)})}function bn(){const n=document.querySelector(".streak-chip b");n&&(n.textContent=String(Be()))}const z=(n,e,t={})=>({caption:n,els:e,...t}),v=(n,e,t,o={})=>({t:"text",x:n,y:e,text:String(t),size:o.size||14,color:o.color||"text",align:o.align||"left",bold:o.bold||!1,mono:o.mono||!1,baseline:o.baseline||"middle",alpha:o.alpha??1}),he=(n,e,t,o={})=>({t:"cell",x:n,y:e,label:t,w:o.w||52,h:o.h||52,state:o.state||"idle",sub:o.sub,note:o.note,noteColor:o.noteColor,radius:o.radius,alpha:o.alpha??1,size:o.size}),$e=(n,e,t,o={})=>({t:"circle",cx:n,cy:e,r:o.r||21,label:t,state:o.state||"idle",size:o.size||13,alpha:o.alpha??1,stroke:o.stroke}),le=(n,e,t,o,i={})=>({t:"arrow",x1:n,y1:e,x2:t,y2:o,label:i.label,color:i.color||"muted",dashed:i.dashed||!1,curve:i.curve||0,width:i.width||1.6,head:i.head!==!1,alpha:i.alpha??1,headSize:i.headSize}),N=(n,e,t,o,i={})=>({t:"line",x1:n,y1:e,x2:t,y2:o,color:i.color||"line",width:i.width||1.2,dashed:i.dashed||!1,alpha:i.alpha??1}),Z=(n,e,t,o,i={})=>({t:"rect",x:n,y:e,w:t,h:o,color:i.color||"line",fill:i.fill,radius:i.radius??10,dashed:i.dashed||!1,width:i.width||1.2,alpha:i.alpha??1}),j=(n,e,t,o={})=>({t:"tag",x:n,y:e,text:t,color:o.color||"cyan",align:o.align||"left",size:o.size||10.5}),T=(n,e,t,o={})=>({t:"pointer",x:n,y:e,label:t,color:o.color||"cyan",alpha:o.alpha??1});function q(n,e){const t=[v(36,34,n,{size:16,bold:!0})];return e&&t.push(v(36,56,e,{size:11.5,color:"muted",mono:!0})),t}function D(n,e={}){const t=e.w||52,o=e.h||52,i=e.gap??10,r=n.length,l=r*t+(r-1)*i,d=e.x??(H-l)/2,a=e.y??200,p=[],s=typeof e.state=="function"?e.state:g=>e.states?.[g]||"idle",c=typeof e.sub=="function"?e.sub:g=>e.subs?.[g],h=typeof e.note=="function"?e.note:g=>e.notes?.[g],u=typeof e.label=="function"?e.label:g=>n[g];return n.forEach((g,b)=>{p.push(he(d+b*(t+i),a,u(b),{w:t,h:o,state:s(b),sub:c(b),note:h(b),noteColor:e.noteColor,size:e.size}))}),e.indexLabels!==!1&&n.forEach((g,b)=>{p.push(v(d+b*(t+i)+t/2,a+o+(e.notes?30:15),b,{size:10,color:"muted",align:"center",mono:!0}))}),{els:p,startX:d,cellX:g=>d+g*(t+i),centerX:g=>d+g*(t+i)+t/2,width:l,w:t,h:o,gap:i,y:a,endX:d+l}}function oe(n,e,t,o,i="cyan"){const r=[N(n,t,e,t,{color:i,width:1.6}),N(n,t-6,n,t,{color:i,width:1.6}),N(e,t-6,e,t,{color:i,width:1.6})];return o&&r.push(v((n+e)/2,t-14,o,{size:10.5,color:i,align:"center",mono:!0})),r}function vn(n,e={}){const t=e.y0??120,o=e.dy??76,i=e.r||21;return n.map((l,d)=>{const a=Math.floor(Math.log2(d+1)),p=2**a-1,s=2**a,c=d-p,h=Math.max(46,300/s),u=H/2+(c-(s-1)/2)*h*1.7;return{v:l,i:d,depth:a,x:u,y:t+a*o,r:i}})}function yn(n,e={}){const t=e.x0??120,o=e.x1??880,i=e.y0??110,r=e.dy??78,l=e.r||21,d=[],a=(c,h=0)=>{c&&(a(c.left,h+1),d.push({node:c,depth:h}),a(c.right,h+1))};a(n);const p=Math.max(1,d.length),s=new Map;return d.forEach((c,h)=>{const u=t+(h+.5)*(o-t)/p,m=i+c.depth*r;s.set(c.node,{x:u,y:m,depth:c.depth,v:c.node.v,r:l})}),{nodes:[...s.values()],map:s,list:d}}function wn(n,e={}){const t=e.cw||50,o=e.ch||38,i=e.x??120,r=e.y??120,l=[],d=typeof e.state=="function"?e.state:(p,s)=>e.states?.[p]?.[s]||"idle";n.length,n[0]?.length,e.colHeaders&&e.colHeaders.forEach((p,s)=>{l.push(v(i+s*t+t/2,r-15,p,{size:10.5,color:"muted",align:"center",mono:!0}))}),e.rowHeaders&&e.rowHeaders.forEach((p,s)=>{l.push(v(i-12,r+s*o+o/2,p,{size:10.5,color:"muted",align:"right",mono:!0}))});const a={active:"rgba(34,211,238,0.18)",compare:"rgba(251,191,36,0.18)",done:"rgba(52,211,153,0.16)",pivot:"rgba(167,139,250,0.2)",found:"rgba(52,211,153,0.34)"};return n.forEach((p,s)=>{p.forEach((c,h)=>{const u=d(s,h);u&&u!=="idle"&&l.push(Z(i+h*t+1,r+s*o+1,t-2,o-2,{color:"none",fill:a[u]||"rgba(34,211,238,0.12)",radius:3})),l.push(Z(i+h*t,r+s*o,t,o,{color:"line",radius:3})),l.push(v(i+h*t+t/2,r+s*o+o/2,c??"",{size:e.size||12,color:"text",align:"center",mono:!0}))})}),l}const yt={hello:{name:"Hello 算法",url:"https://www.hello-algo.com/",note:"开源免费教材，动画图解 + 多语言代码，零基础首选通读材料"},oi:{name:"OI Wiki",url:"https://oi-wiki.org/",note:"算法百科，查冷门算法、复杂度推导与实现细节"},visualgo:{name:"VisuAlgo（中文）",url:"https://visualgo.net/zh",note:"24 个可交互动画模块，排序 / 树 / 图都能亲手操作"},usfca:{name:"USF 数据结构可视化",url:"https://www.cs.usfca.edu/~galles/visualization/Algorithms.html",note:"David Galles 的单步动画集合，BST / AVL / 哈希对照学习"},leetcode150:{name:"LeetCode 面试经典 150",url:"https://leetcode.cn/studyplan/top-interview-150/",note:"面试考点覆盖最全的官方题单，按专题推进"},leetcode75:{name:"LeetCode 75",url:"https://leetcode.cn/studyplan/leetcode-75/",note:"精简版题单，时间紧时先刷这一套"},mit6006:{name:"MIT 6.006 算法导论（OCW）",url:"https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/",note:"英文公开课，视频 + 讲义 + 习题，适合想打严实基础的人"},zju:{name:"浙江大学《数据结构》MOOC",url:"https://www.icourse163.org/course/ZJU-93001",note:"陈越、何钦铭主讲，中文体系最完整的入门课，408 友好"},thu:{name:"清华邓俊辉《数据结构》",url:"https://next.xuetangx.com/course/THU08091000384/4231547",note:"学堂在线，树 / 图 / 复杂度讲解严谨，配套 C++ 教材"},pta:{name:"PTA 拼题 A",url:"https://pintia.cn/",note:"浙大数据结构课程的配套免费题目集，适合课后巩固"},algoPy:{name:"TheAlgorithms / Python",url:"https://github.com/TheAlgorithms/Python",note:"按主题分类的 Python 算法实现合集，查实现写法"},algoViz:{name:"Algorithm Visualizer",url:"https://github.com/algorithm-visualizer/algorithm-visualizer",note:"开源算法可视化平台，可参考它的动画组织方式"}};function U(...n){return n.map(e=>yt[e]).filter(Boolean)}const be=n=>n>=1e6?`${(n/1e6).toFixed(1)}M`:n>=1e4?`${Math.round(n/1e3)}k`:n>=1e3?`${(n/1e3).toFixed(1)}k`:String(Math.round(n)),Ze=[{label:"O(1)",color:"green",fn:()=>1,caption:"O(1) 常数阶：不管 n 多大，只做固定次数的操作，比如取数组首元素。"},{label:"O(log n)",color:"cyan",fn:n=>Math.log2(n+1),caption:"O(log n) 对数阶：每一步把问题规模减半，n=64 时大约只需 6 次。"},{label:"O(n)",color:"blue",fn:n=>n,caption:"O(n) 线性阶：n 翻倍，操作次数也翻倍，比如遍历一遍数组。"},{label:"O(n log n)",color:"violet",fn:n=>n*Math.log2(n+1),caption:"O(n log n)：排序算法的主战场，比线性略贵，但完全可接受。"},{label:"O(n²)",color:"rose",fn:n=>n*n,caption:"O(n²) 平方阶：两层循环。n=64 已经要 4096 次，前面几条曲线几乎被压成一条直线。"}],et=(n,e)=>{const l=[N(130,430,870,430,{color:"line",width:1.5}),N(130,430,130,130,{color:"line",width:1.5}),v(870,454,"输入规模 n",{size:11.5,color:"muted",align:"right",mono:!0}),v(118,124,"操作次数",{size:11.5,color:"muted",mono:!0})];for(let d=0;d<=4;d+=1){const a=130+185*d;l.push(N(a,430,a,434,{color:"line"})),l.push(v(a,446,Math.round(n/4*d),{size:10,color:"muted",align:"center",mono:!0}));const p=430-300/4*d;l.push(N(126,p,130,p,{color:"line"})),l.push(v(120,p,be(e/4*d),{size:10,color:"muted",align:"right",mono:!0}))}return l},xn={id:"ch00",slug:"complexity",num:0,title:"复杂度与算法分析",subtitle:"先学会衡量好坏，再开始学算法",level:1,minutes:55,tags:["零基础","408 必考","面试必问"],lead:"同一道题，有人写出跑 0.01 秒的程序，有人写出的版本要跑十分钟。区别不在手速，而在能不能估出「数据变大时，代价会怎么涨」。这一章把大 O、最好/最坏/平均、空间复杂度和刷题时的时间预算一次讲透，后面十章都会反复用到。",goals:["看到一个循环或递归，能直接写出时间复杂度","区分 O、Ω、Θ，理解「忽略常数与低阶项」为什么合理","说清最好、最坏、平均与均摊复杂度的差别","根据数据范围 n 反推题目可接受的复杂度"],blocks:[{type:"section",id:"s1",title:"为什么复杂度比「能跑通」更重要",html:`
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
`}],labs:{growth:{id:"growth",title:"增长曲线实验室",desc:"逐个加入常见复杂度，观察 n 变大时它们的差距是怎么被拉开的。",inputs:[{key:"maxN",label:"最大规模 n",type:"select",value:"64",options:[{value:"32",label:"32"},{value:"64",label:"64"},{value:"100",label:"100"}]}],build:({maxN:n})=>{const e=Number(n)||64,t=e*e,o=[],i=130,r=430,l=740,d=300;return o.push(z("先看坐标系：横轴是输入规模 n，纵轴是操作次数。下面每播放一步，就加入一条复杂度曲线。",[...q("增长曲线 · Growth Curves",`n 从 0 到 ${e}，纵轴上限 ${be(t)}`),...et(e,t)])),Ze.forEach((a,p)=>{const s=[...q("增长曲线 · Growth Curves",`n 从 0 到 ${e}，纵轴上限 ${be(t)}`),...et(e,t)];let c="";const h=90;for(let u=0;u<=h;u+=1){const m=u/h*e,f=Math.min(a.fn(m),t),g=i+m/e*l,b=r-f/t*d;c+=`${u===0?"M":"L"}${g.toFixed(1)},${b.toFixed(1)} `}s.push({t:"path",d:c,color:a.color,width:p===4?3:2.2}),s.push(...Ze.slice(0,p+1).map((u,m)=>[N(36+m%3*320,466+Math.floor(m/3)*26,52+m%3*320,466+Math.floor(m/3)*26,{color:u.color,width:u===a?3.4:2}),v(60+m%3*320,466+Math.floor(m/3)*26,`${u.label} ≈ ${be(u.fn(e))} 次`,{size:11,color:u===a?"text":"muted",mono:!0})]).flat()),p===4&&s.push(j(760,152,"n 翻倍 → 操作 ×4",{color:"rose",align:"center",size:11})),o.push(z(a.caption,s,{stats:{曲线:a.label,"n =":e,操作:be(a.fn(e))}}))}),o},code:`# 复杂度不是运行时间，而是操作次数的增长趋势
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
    return count`,note:"注意 O(n log n) 的写法：外层 n 次，内层每次把 j 减半，合起来约 n·log₂n 次。"},loop:{id:"loop",title:"数循环：从代码到复杂度",desc:"把双层循环的每一次执行画成网格，数清楚到底执行了多少次。",inputs:[{key:"n",label:"n",type:"number",value:6,min:3,max:9}],randomize:()=>({n:String(3+Math.floor(Math.random()*7))}),build:({n})=>{const e=Math.max(3,Math.min(9,Number(n)||6)),t=46,o=6,i=e*t+(e-1)*o,r=(H-i)/2+20,l=126,d=[];let a=0;const p=(c,h,u)=>{const m=[...q("数循环 · 执行次数网格","for i in range(n): for j in range(i): total += 1"),v(r-18,l-24,"j →",{size:10.5,color:"muted",align:"right",mono:!0}),v(r-18,l+10,"i ↓",{size:10.5,color:"muted",align:"right",mono:!0})];for(let f=0;f<e;f+=1)m.push(v(r+f*(t+o)+t/2,l-24,f,{size:10,color:"muted",align:"center",mono:!0}));for(let f=0;f<e;f+=1){m.push(v(r-40,l+f*(t+o)+23,`i=${f}`,{size:10,color:"muted",mono:!0,align:"right"}));for(let g=0;g<e;g+=1){const b=f<c||f===c&&g<h,x=f===c&&g===h,y=g>=f;m.push({t:"cell",x:r+g*(t+o),y:l+f*(t+o),w:t,h:t,label:y?"×":x?"+":b?"·":"",state:x?"active":y?"ghost":b?"done":"idle",size:15})}}return m.push(j(r+i+40,l+6,`阶段：${u}`,{color:"violet",size:11}),v(r+i+40,l+34,"执行次数",{size:10.5,color:"muted",mono:!0}),v(r+i+40,l+62,`${a}`,{size:26,color:"cyan",mono:!0,bold:!0})),m};d.push(z("网格的每一行代表外层 i 的一次取值。列 j 只有在 j < i 时才会执行，所以对角线及以上永远打 ×。",p(-1,-1,"准备"),{stats:{n:e}}));for(let c=0;c<e;c+=1){for(let h=0;h<c;h+=1)a+=1,d.push(z(`i = ${c}，j = ${h}：满足 j < i，执行 total += 1，累计 ${a} 次。`,p(c,h,`i=${c}, j=${h}`),{stats:{i:c,j:h,累计:a},codeLine:[3,4,5]}));d.push(z(`i = ${c} 这一行结束，内层共执行了 ${c} 次。换下一行。`,p(c,c,"换行"),{stats:{i:c,本行:c,累计:a},codeLine:[3]}))}const s=e*(e-1)/2;return d.push(z(`全部结束：1 + 2 + … + (n−1) = n(n−1)/2 = ${s} 次。去掉常系数 1/2 与低阶项，时间复杂度 O(n²)。`,[...p(e-1,e-1,"完成"),v(r,l+i+52,`1 + 2 + … + (${e}−1) = ${s} ≈ n²/2  →  O(n²)`,{size:15,color:"green",mono:!0,bold:!0})],{stats:{总次数:s,复杂度:"O(n²)"},codeLine:[1]})),d},code:`def count_pairs(n):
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
     total += i`,options:["5","10","15","25"],answer:1,explain:"i 取 0,1,2,3,4，累加结果为 10，也就是 n(n−1)/2 = 5×4/2 = 10。这正是理解 O(n²) 计数循环的基础。"}],resources:U("hello","oi","visualgo","mit6006","zju")},On=/[\s,，、]+/;function R(n,e=9){const t=String(n).split(On).filter(Boolean).map(Number).filter(o=>Number.isFinite(o));if(!t.length)throw new Error("至少输入一个数字");return t.slice(0,e).map(o=>Math.round(o))}function Ee(n,e={}){return D(n,{y:e.y??200,w:54,h:54,gap:10,indexLabels:!0,states:e.states,notes:e.notes,label:t=>n[t]===""||n[t]===null?"":n[t]})}const $n={id:"ch01",slug:"array",num:1,title:"数组与双指针",subtitle:"连续内存、随机访问，以及把 O(n²) 压成 O(n) 的两种套路",level:1,minutes:70,tags:["408 线性表","面试高频","双指针"],lead:"数组是最简单也最容易低估的结构：它的强项是 O(1) 随机访问，弱项是中间插入删除要整体搬移。围绕这个特点，工程师发明了对撞指针、快慢指针和滑动窗口——这三种套路能解决面试中大量「数组 / 字符串」题，也是理解后续链表、栈、哈希的起点。",goals:["用地址公式解释数组为什么能 O(1) 随机访问","手算顺序表插入 / 删除的搬移次数与平均复杂度","看到「有序数组 + 找一对数」能立刻想到对撞指针","写出滑动窗口模板，并说清 left 为什么只会右移"],blocks:[{type:"section",id:"s1",title:"数组的物理结构：连续内存带来的红利与代价",html:`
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
`}],labs:{shift:{id:"shift",title:"插入 / 删除：看清搬移过程",desc:"在指定下标插入或删除元素，观察哪些格子被移动、一共搬了几次。",inputs:[{key:"nums",label:"数组",type:"text",value:"5, 2, 8, 1, 9",wide:!0},{key:"index",label:"下标 i",type:"number",value:2,min:0,max:9},{key:"value",label:"插入值",type:"number",value:7},{key:"mode",label:"操作",type:"select",value:"insert",options:[{value:"insert",label:"插入"},{value:"delete",label:"删除"}]}],build:({nums:n,index:e,value:t,mode:o})=>{const i=R(n),r=i.length,l=o==="insert";let d=Math.max(0,Math.min(l?r:r-1,Number(e)));const a=[];let p=0;const s=new Array(l?r+1:r).fill("idle"),c=[...i];l&&c.push("");const h=(u={},m,f,g)=>{const b=[...s];Object.entries(u).forEach(([O,L])=>{b[Number(O)]=L});const x=Ee(c,{states:b}),y=[...q(l?"顺序表插入":"顺序表删除",`长度 n = ${r}，操作下标 i = ${d}`),...x.els,T(x.centerX(d),x.y-12,"i",{color:"violet"}),j(x.startX,x.y-62,l?`插入 ${t}`:`删除 arr[${d}]`,{color:l?"cyan":"rose"})];return y.push(v(x.startX,x.y+x.h+58,`搬移次数：${p}`,{size:13,color:"amber",mono:!0}),v(x.startX,x.y+x.h+82,l?"插入：下标 i 及其后面的元素整体右移":"删除：下标 i 后面的元素整体左移",{size:11.5,color:"muted"})),z(m,y,{stats:f,codeLine:g})};if(s[d]="pivot",a.push(h({},l?`要在下标 ${d} 插入 ${t}：先把第 ${d} 到第 ${r-1} 个元素整体右移一位，腾出位置。`:`要删除下标 ${d} 的元素：把第 ${d+1} 到第 ${r-1} 个元素整体左移一位，覆盖它。`,{长度:r,搬移:0},[2,3])),l){for(let u=r-1;u>=d;u-=1)c[u+1]=c[u],c[u]="",p+=1,s.fill("idle"),s[u+1]="done",s[u]="active",a.push(h({},`把 arr[${u}] = ${c[u+1]} 右移到下标 ${u+1}，已搬移 ${p} 次。`,{长度:r,搬移:p},[2,3]));c[d]=Number(t),s.fill("idle"),s[d]="new",a.push(h({},`空位腾好了，把 ${t} 写入下标 ${d}。长度变为 ${r+1}。`,{长度:r+1,搬移:p},[4,5])),a.push(h({},`完成。本次插入共搬移 ${p} 次，最坏（插在头部）搬移 n 次，所以插入是 O(n)。`,{长度:r+1,搬移:p,复杂度:"O(n)"},[1]))}else{s[d]="compare";for(let u=d+1;u<r;u+=1)c[u-1]=c[u],c[u]="",p+=1,s.fill("idle"),s[u-1]="done",s[u]="active",a.push(h({},`把 arr[${u}] = ${c[u-1]} 左移到下标 ${u-1}，覆盖前一个位置，已搬移 ${p} 次。`,{长度:r,搬移:p},[2,3]));s.fill("idle"),s[r-1]="ghost",a.push(h({},`末尾多出一个空位，长度变为 ${r-1}。删除完成。`,{长度:r-1,搬移:p},[4])),a.push(h({},`本次删除共搬移 ${p} 次；删头部最坏搬移 n−1 次，因此删除同样是 O(n)。`,{长度:r-1,搬移:p,复杂度:"O(n)"},[1]))}return a},code:`def insert_at(nums, i, value):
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
    return nums`,note:"循环方向由「不能覆盖还没搬的数据」决定：插入必须从后往前，删除必须从前往后。"},twosum:{id:"twosum",title:"对撞指针：有序数组两数之和",desc:"输入会自动排序。观察 lo / hi 如何根据当前和与 target 的大小关系移动。",inputs:[{key:"nums",label:"数组（自动排序）",type:"text",value:"1, 3, 4, 7, 9, 11",wide:!0},{key:"target",label:"target",type:"number",value:13}],randomize:()=>{const n=Array.from({length:7},()=>1+Math.floor(Math.random()*14)),e=n[Math.floor(Math.random()*n.length)],t=n[Math.floor(Math.random()*n.length)];return{nums:n.join(", "),target:String(e+t)}},build:({nums:n,target:e})=>{const t=R(n,12).sort((c,h)=>c-h),o=Number(e);if(!Number.isFinite(o))throw new Error("target 必须是数字");const i=t.length,r=[];let l=0,d=i-1,a=0;const p=(c,h,u={})=>{const m=Ee(t,{states:c}),f=[...q("对撞指针 · 两数之和",`target = ${o}，数组已升序`),...m.els,oe(m.cellX(l),m.cellX(d)+m.w,m.y+m.h+42,`候选区间 [${l}, ${d}]`,"blue")];return l<i&&f.push(T(m.centerX(l),m.y-12,`lo=${l}`,{color:"cyan"})),d>=0&&f.push(T(m.centerX(d),m.y-12,`hi=${d}`,{color:"violet"})),f.push(v(m.startX,m.y+m.h+100,`比较次数：${a}`,{size:12.5,color:"amber",mono:!0}),v(m.startX,m.y+m.h+124,"每次移动都排除一整行 / 一整列候选，因此总移动不超过 n 次",{size:11.5,color:"muted"})),z(h,f,{stats:{lo:l,hi:d,比较:a,...u.stats||{}},codeLine:u.codeLine})};r.push(p(Le(i,{0:"active",[i-1]:"pivot"}),`初始：lo 指向最小值，hi 指向最大值。若两数之和等于 ${o}，这就是唯一可能同时包含它们的区间。`,{codeLine:[2]}));let s=!1;for(;l<d;){const c=t[l]+t[d];a+=1;const h=Le(i,{[l]:"active",[d]:"pivot"});if(c===o){r.push(p({...h,[l]:"found",[d]:"found"},`arr[${l}] + arr[${d}] = ${t[l]} + ${t[d]} = ${c} = target，找到答案，返回下标 [${l}, ${d}]。`,{codeLine:[4,5],stats:{和:c}})),s=!0;break}c<o?(r.push(p({...h,[d]:"idle"},`arr[${l}] + arr[${d}] = ${c} < ${o}。最小值加最大值都偏小，说明 arr[lo] 与任何数组合都不可能达标，lo 右移。`,{codeLine:[6,7],stats:{和:c}})),l+=1):(r.push(p({...h,[l]:"idle"},`arr[${l}] + arr[${d}] = ${c} > ${o}。最大值加最小值都偏大，说明 arr[hi] 与任何数组合都不可能达标，hi 左移。`,{codeLine:[8,9],stats:{和:c}})),d-=1)}return s?r.push(p(Le(i,{[l]:"found",[d]:"found"}),"整个过程只移动了不到 n 步：O(n) 时间、O(1) 额外空间。若数组无序，需先排序，总代价 O(n log n)。",{codeLine:[1],stats:{结果:`[${l}, ${d}]`}})):r.push(p(Le(i,l<i?{[l]:"compare"}:{}),`lo 与 hi 相遇仍未找到和等于 ${o} 的两个数，返回空结果。总共只比较了 ${a} 次，时间复杂度 O(n)。`,{codeLine:[10],stats:{结果:"无解"}})),r},code:`def two_sum_sorted(nums, target):
    lo, hi = 0, len(nums) - 1
    while lo < hi:
        s = nums[lo] + nums[hi]
        if s == target:
            return [lo, hi]
        if s < target:
            lo += 1          # 和太小，左端右移
        else:
            hi -= 1          # 和太大，右端左移
    return []`,note:"对撞指针要求数据有序。若题目给的是无序数组且要求返回原下标，通常改用哈希表一次遍历。"},window:{id:"window",title:"滑动窗口：最长无重复子串",desc:"观察右端如何扩张、左端如何在出现重复时收缩，窗口长度如何更新答案。",inputs:[{key:"text",label:"字符串",type:"text",value:"abcabcbb",wide:!0}],randomize:()=>{const n="abcde";let e="";for(let t=0;t<8;t+=1)e+=n[Math.floor(Math.random()*n.length)];return{text:e}},build:({text:n})=>{const e=String(n||"").slice(0,12);if(!e.length)throw new Error("请输入字符串");const t=e.split(""),o=t.length,i=[],r=new Map;let l=0,d=0,a=[0,0];const p=(s,c={})=>{const h=t.map((f,g)=>g<l||g>c.right?"ghost":g===c.right?"active":"done");c.dup!==void 0&&(h[c.dup]="compare");const u=Ee(t,{states:h}),m=[...q("滑动窗口 · 最长无重复子串",`s = "${e}"`),...u.els];return c.right<o&&(m.push(oe(u.cellX(l),u.cellX(c.right)+u.w,u.y+u.h+42,`窗口 [${l}, ${c.right}]`,"cyan")),m.push(T(u.centerX(l),u.y-12,"left",{color:"cyan"})),m.push(T(u.centerX(c.right),u.y-12,"right",{color:"violet"}))),m.push(j(u.startX,u.y+u.h+82,`窗口内：${t.slice(l,(c.right??-1)+1).join("")||"空"}`,{color:"cyan",size:11}),v(u.startX,u.y+u.h+112,`最长长度：${d}`,{size:13,color:"green",mono:!0,bold:!0}),v(u.startX+150,u.y+u.h+112,"长度公式：right − left + 1",{size:11.5,color:"muted",mono:!0})),z(s,m,{stats:{left:l,right:c.right??"-",最长:d},codeLine:c.codeLine})};i.push(p("初始：left = right = 0，窗口为空，seen 为空集合。",{right:-1,codeLine:[2,3]}));for(let s=0;s<o;s+=1){const c=t[s];if(r.has(c)){const u=r.get(c);for(i.push(p(`准备纳入 "${c}"，但它已经在下标 ${u} 出现过，窗口不合法，需要从左边收缩。`,{right:s,dup:u,codeLine:[5,6]}));l<=u;)r.delete(t[l]),l+=1,i.push(p(`从左边移除 "${t[l-1]}"，left 右移到 ${l}。left 只会前进，不会回退。`,{right:s,codeLine:[6,7]}))}r.set(c,s);const h=s-l+1;h>d&&(d=h,a=[l,s]),i.push(p(`把 "${c}" 加入窗口，当前长度 ${h}（${l}..${s}），${h>=d?"刷新最长记录。":"未超过历史最长。"}`,{right:s,codeLine:[8,9]}))}return i.push(p(`扫描结束，最长无重复子串长度为 ${d}，对应区间 [${a[0]}, ${a[1]}] = "${e.slice(a[0],a[1]+1)}"。right 走 n 步、left 也最多走 n 步，总计 O(n)。`,{right:o-1,codeLine:[10]})),i},code:`def longest_unique(s):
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
         slow += 1`,options:["2","3","5","0"],answer:1,explain:"非零元素有 1、3、12 三个，每遇到一个 slow 加一，最终 slow = 3。此时数组变为 [1,3,12,0,0]，slow 恰好等于非零元素个数。"},{type:"concept",q:"什么情况下滑动窗口会失效？",options:["数组元素全为正数","数组包含负数，导致窗口和不具备单调性","字符串只含小写字母","数组长度小于 10"],answer:1,explain:"滑动窗口依赖「扩张使条件单调变差、收缩使条件单调变好」。含负数时，窗口和不再单调，右移可能变小，就需要前缀和 + 哈希等其它方法。"},{type:"trace",q:'字符串 "abcabcbb" 的最长无重复子串长度是？',options:["2","3","4","8"],answer:1,explain:'最长的是 "abc"，长度为 3。窗口扫到第二个 a 时需要收缩到 b，之后 c、b 重复继续收缩，最终答案 3。'}],resources:U("hello","visualgo","leetcode150","zju","pta")};function Le(n,e){const t=new Array(n).fill("idle");return Object.entries(e).forEach(([o,i])=>{t[Number(o)]=i}),t}function je(n,e,t={}){const l=n.length,d=l*60+(l-1)*46,a=t.x??(H-d)/2,p=t.y??210,s=[],c=u=>a+u*106+60/2,h=u=>a+u*106+60;return t.head!==void 0&&t.head>=0&&s.push(T(c(t.head),p-14,"head",{color:"cyan"})),n.forEach((u,m)=>{const f=a+m*106,g=t.states?.[m]||"idle";s.push(he(f,p,u,{w:60,h:44,state:g,size:15})),s.push(N(f+60-17,p,f+60-17,p+44,{color:"line"})),s.push(v(f+60-8.5,p+44/2,"•",{size:16,color:"muted",align:"center"}))}),e.forEach((u,m)=>{const f=h(m)+2,g=p+44/2;if(u<0||u>=l){s.push(v(f+22,g,"null",{size:11,color:"muted",mono:!0})),s.push(le(f,g,f+15,g,{color:"line",width:1.2}));return}const b=c(u),x=p+44/2,y=u>m?u===m+1?0:-46:52;s.push(le(f,g,b+(u>m?-4:4),x,{color:u<m?"amber":"line",width:1.5,curve:y,dashed:t.dashedLinks?.includes(m)}))}),t.labels&&Object.entries(t.labels).forEach(([u,m])=>{m.index>=0&&m.index<l&&s.push(T(c(m.index),p-40,m.text,{color:m.color||u}))}),{els:s,startX:a,y:p,w:60,h:44,gap:46,centerX:c,endX:a+d}}const kn={id:"ch02",slug:"linked-list",num:2,title:"链表",subtitle:"用指针换取插入删除的自由，以及三件套 / 快慢指针两大基本功",level:2,minutes:75,tags:["408 线性表","面试高频","指针"],lead:"链表把「相邻」从物理位置变成了指针关系：节点可以散落在内存各处，插入删除只需改几个指针，但按下标访问必须从头走。它是理解树、图、LRU 缓存、内存分配的地基，也是 408 算法大题出现频率最高的结构。",goals:["说清头指针、头结点、首元结点的区别，能画出带头结点的空表","手写单链表反转，并解释 prev / cur / next 三件套为什么不会断链","用快慢指针找中点、判环、求入环点，能写出结论与推导","比较顺序表与链表，在具体场景里选对结构"],blocks:[{type:"section",id:"s1",title:"节点 + 指针：链表的物理结构",html:`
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
`}],labs:{reverse:{id:"reverse",title:"单链表反转：三指针逐步掉头",desc:"观察 prev / cur / next 如何移动，以及每条 next 指针在哪一刻被改写。",inputs:[{key:"nums",label:"节点值",type:"text",value:"1, 2, 3, 4, 5",wide:!0}],randomize:()=>({nums:Array.from({length:5},()=>1+Math.floor(Math.random()*9)).join(", ")}),build:({nums:n})=>{const e=R(n,7),t=e.length,o=e.map((p,s)=>s<t-1?s+1:-1),i=[];let r=-1,l=0,d=0;const a=(p,s={})=>{const c=je(e,o,{head:s.head??0,labels:{prev:{index:r,text:"prev",color:"green"},cur:{index:l,text:"cur",color:"cyan"},next:{index:s.next,text:"next",color:"violet"}},states:e.map((h,u)=>u===l?"active":u===r?"done":"idle")});return z(p,[...q("反转单链表","金色箭头表示已经掉头的指针"),...c.els,v(36,330,"关键：先保存 cur.next，再改 cur.next，否则后半段会丢失。",{size:12,color:"muted"}),v(36,358,`已处理 ${d} 个节点`,{size:12,color:"amber",mono:!0})],{stats:{prev:r<0?"null":e[r],cur:l<0?"null":e[l]},codeLine:s.codeLine})};for(i.push(a("初始状态：prev = null，cur 指向头结点。准备开始逐节点掉头。",{codeLine:[2,3]}));l>=0;){const p=o[l];i.push(a(`先保存 next = ${p<0?"null":e[p]}，避免改指针后丢失后半段。`,{next:p,codeLine:[5]})),o[l]=r,d+=1,i.push(a(`cur.next 改为指向 prev（${r<0?"null":e[r]}），当前节点完成掉头。`,{next:p,codeLine:[6]})),r=l,l=p,i.push(a("prev 与 cur 同时前进一步，进入下一轮。",{codeLine:[7,8]}))}return i.push(a("cur 变成 null，循环结束。prev 指向原链表的尾结点，它就是新链表的头。",{head:r,codeLine:[9]})),i},code:`def reverse_list(head):
    prev = None
    cur = head
    while cur:
        nxt = cur.next      # 1. 保存后继，防止断链
        cur.next = prev     # 2. 掉头
        prev = cur          # 3. prev 前进
        cur = nxt           # 4. cur 前进
    return prev             # prev 就是新头`,note:"四行的顺序是死规定：保存后继 → 掉头 → 移动 prev → 移动 cur。任何一步提前都会出错。"},cycle:{id:"cycle",title:"快慢指针：判环与找入环点",desc:"指定尾节点回指的位置，观察 slow 与 fast 如何相遇；相遇后再用两个指针找入环点。",inputs:[{key:"nums",label:"节点值",type:"text",value:"3, 1, 4, 1, 5",wide:!0},{key:"entry",label:"尾节点指向下标（-1 = 无环）",type:"number",value:1,min:-1,max:6}],build:({nums:n,entry:e})=>{const t=R(n,7),o=t.length;let i=Number(e);Number.isFinite(i)||(i=-1),i>=o&&(i=o-1),i<-1&&(i=-1);const r=t.map((h,u)=>u<o-1?u+1:i),l=[];let d=0,a=0,p=0,s=-1;const c=(h,u={})=>{const m=je(t,r,{labels:{slow:{index:d,text:"slow",color:"cyan"},fast:{index:a,text:"fast",color:"violet"}},states:t.map((g,b)=>b===d&&b===a?"compare":b===d?"active":b===a?"pivot":"idle"),dashedLinks:i>=0?[o-1]:[]}),f=[...q("快慢指针 · "+(i>=0?`有环（尾 → 下标 ${i}）`:"无环"),"slow 每次 1 步，fast 每次 2 步"),...m.els,v(36,336,u.note||"每轮先比较，再移动。",{size:12.5,color:u.noteColor||"muted"}),v(36,364,`轮次 ${p}`,{size:12,color:"amber",mono:!0})];return s>=0&&(f.push(Z(m.centerX(s)-34,m.y-62,68,148,{color:"green",dashed:!0,radius:12,alpha:.9})),f.push(j(m.centerX(s),m.y+104,"相遇点",{color:"green",align:"center"}))),z(h,f,{stats:{slow:d>=0?t[d]:"null",fast:a>=0?t[a]:"null",轮次:p},codeLine:u.codeLine})};l.push(c(i>=0?`尾节点指回下标 ${i}，形成环。两个指针都从头出发。`:"尾节点指向 null，没有环。看看快指针如何先到达终点。",{codeLine:[2,3]}));for(let h=0;h<16;h+=1){if(a<0||r[a]<0){l.push(c("fast 走到 null（或它的 next 是 null），说明链表无环，结束。",{codeLine:[4],note:"无环时 fast 一定先到达终点。"}));break}if(d=r[d],a=r[r[a]],p+=1,d===a){s=d,l.push(c(`第 ${p} 轮后 slow 与 fast 在下标 ${d} 相遇，确认有环。`,{codeLine:[4,5],note:"相遇只说明有环，还不一定是入环点。",noteColor:"green"}));break}l.push(c(`第 ${p} 轮：slow 到 ${t[d]}，fast 到 ${t[a]}，尚未相遇，继续。`,{codeLine:[4,5]}))}if(s>=0){let h=0,u=s;l.push(z("结论：让 p1 回到 head，p2 留在相遇点，两者都每次走 1 步，再次相遇处就是入环点。",[...q("找入环点","依据 a = kL − b 的推导"),...je(t,r,{labels:{p1:{index:h,text:"p1",color:"cyan"},p2:{index:u,text:"p2",color:"violet"}},dashedLinks:[o-1]}).els,v(36,336,"p1 从 head 出发，p2 从相遇点出发。",{size:12.5,color:"muted"})],{codeLine:[7,8],stats:{p1:t[h],p2:t[u]}}));for(let m=0;m<12;m+=1)if(h=r[h],u=r[u],h===u){l.push(z(`p1 与 p2 在下标 ${h} 再次相遇，这里就是入环点。`,[...q("找入环点","依据 a = kL − b 的推导"),...je(t,r,{labels:{p1:{index:h,text:"入环点",color:"green"},p2:{index:u,text:"p2",color:"violet"}},states:t.map((f,g)=>g===h?"found":"idle"),dashedLinks:[o-1]}).els],{codeLine:[9],stats:{入环点:h}}));break}}return l},code:`def detect_cycle(head):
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
}`}],complexity:{title:"单链表操作复杂度",rows:[["按下标 / 按值查找","O(n)","O(n)","O(1)","必须从头遍历"],["已知前驱插入","O(1)","O(1)","O(1)","只改两个指针"],["已知前驱删除","O(1)","O(1)","O(1)","只改一个指针"],["头插 / 尾插建表","O(n)","O(n)","O(1)","尾插需维护 tail"],["反转链表（迭代）","O(n)","O(n)","O(1)","三指针"],["快慢指针判环","O(n)","O(n)","O(1)","Floyd 算法"]]},exam:{points:["头插法建表得到逆序，尾插法保持顺序，年年考。","就地逆置、删除指定值、合并有序链表、找公共节点是算法设计题高频。","快慢指针判环与找入环点的推导要会写。","带头结点与不带头结点的代码差异，答题前先声明假设。","顺序表 vs 链表的对比（访问、插入删除、空间、缓存友好度）。"],pitfalls:["改指针前忘记保存后继，导致断链。","删除节点后忘记 free / 更新前驱。","把「已知前驱 O(1)」说成「链表删除一定 O(1)」。","双链表删除时忘记同时改前驱的 next 和后继的 prev。"]},interview:{points:["反转、合并、判环是链表三件套，必须能白板手写。","dummy 哨兵节点能消除头结点特判，写完主动提一句。","提到 O(1) 空间时要确保真的没申请额外容器。","复杂链表题先画图，再写代码，能显著降低出错率。"],problems:[{name:"反转链表",diff:"简单",url:"https://leetcode.cn/problems/reverse-linked-list/"},{name:"环形链表",diff:"简单",url:"https://leetcode.cn/problems/linked-list-cycle/"},{name:"环形链表 II",diff:"中等",url:"https://leetcode.cn/problems/linked-list-cycle-ii/"},{name:"合并两个有序链表",diff:"简单",url:"https://leetcode.cn/problems/merge-two-sorted-lists/"},{name:"删除链表的倒数第 N 个结点",diff:"中等",url:"https://leetcode.cn/problems/remove-nth-node-from-end-of-list/"}]},quiz:[{type:"concept",q:"带头结点的单链表为空时，头结点的 next 指向？",options:["头结点自己","null","首元结点","尾结点"],answer:1,explain:"空表的判定是 head->next == NULL。头结点始终存在，但不存有效数据，所以空表时它的 next 为空。"},{type:"trace",q:"用头插法依次插入 1、2、3，最终链表从头到尾是？",options:["1 → 2 → 3","3 → 2 → 1","2 → 1 → 3","3 → 1 → 2"],answer:1,explain:"头插法每次把新节点插在最前面，后插入的会在更前面，所以结果是 3 → 2 → 1，与输入顺序相反。"},{type:"code",q:"反转链表时，为什么必须先执行 nxt = cur.next？",options:["为了加快速度","因为改完 cur.next 后就找不到原来的后继了","为了让 prev 前进","避免死循环"],answer:1,explain:"cur.next = prev 会覆盖原来的后继指针，如果之前没保存，后半条链就再也访问不到，造成断链。"},{type:"trace",q:"链表 1→2→3→4→5，slow 每次 1 步、fast 每次 2 步，slow 最终停在哪里？",options:["2","3","4","5"],answer:1,explain:"fast 依次经过 3、5，此时 fast.next 为空，循环结束，slow 在 3，即中间节点。"},{type:"concept",q:"判断链表有环，快慢指针相比哈希集合的优势是？",options:["时间更快","空间 O(1)","能直接求出环长","不需要遍历"],answer:1,explain:"两者都是 O(n) 时间；哈希集合需要 O(n) 额外空间记录访问过的节点，而快慢指针只用两个指针，空间 O(1)。"},{type:"concept",q:"快慢指针相遇后，如何求入环点？",options:["相遇点就是入环点","一个指针回到 head，两者同速前进，再次相遇处","fast 再走一圈","无法求出"],answer:1,explain:"由 2(a+b) = a+b+kL 得 a = kL−b。一个指针从 head 走 a 步，另一个从相遇点走 kL−b 步，都会到达入环点，因此同速前进再次相遇处即入环点。"},{type:"concept",q:"单链表在「已知前驱节点」的情况下插入一个节点，时间复杂度是？",options:["O(1)","O(log n)","O(n)","O(n²)"],answer:0,explain:"只需修改前驱的 next 和新节点的 next 两个指针，与链表长度无关，所以是 O(1)。但找这个前驱本身通常是 O(n)。"},{type:"trace",q:"链表 1→2→3，删除值为 2 的节点后，1 的 next 指向？",options:["null","2","3","1"],answer:2,explain:"删除节点 2 就是让 1 的 next 指向 2 的 next，即节点 3，然后把节点 2 释放。"},{type:"concept",q:"与顺序表相比，链表最大的劣势是？",options:["插入删除慢","不能随机访问，且指针有额外空间开销","不能存储字符串","长度不能变化"],answer:1,explain:"链表访问第 i 个元素必须从头走，O(n)；每个节点还要额外存指针。插入删除快、长度灵活是它的优势。"},{type:"concept",q:"找链表倒数第 k 个节点，快慢指针的正确做法是？",options:["快指针先走 k 步，再一起走","慢指针先走 k 步","两个指针都先走 k 步","快指针走 k 步后停止"],answer:0,explain:"快指针先走 k 步，然后快慢同时走。快指针到 null 时，慢指针正好在倒数第 k 个位置。"}],resources:U("hello","visualgo","usfca","leetcode150","zju")},Ln=/[\s,，、]+/,jn={id:"ch03",slug:"stack-queue",num:3,title:"栈与队列",subtitle:"一个后进先出，一个先进先出，却是无数算法的骨架",level:2,minutes:65,tags:["408 必考","面试高频","单调栈"],lead:"栈和队列本身很简单，难的是「什么时候该用它们」。括号匹配、表达式求值、函数调用、撤销、BFS、滑动窗口最大值、单调栈——这些看起来毫无关系的场景，背后都是同一个受限的线性表。这一章把两种结构的实现、循环队列的判空判满、以及单调栈模板一次讲清。",goals:["写出顺序栈 / 链栈的 push、pop、top，并说明复杂度","推导循环队列的队空、队满条件与元素个数公式","用栈解决括号匹配，并说明为什么必须用栈","掌握单调栈模板，能求「下一个更大元素」"],blocks:[{type:"section",id:"s1",title:"栈：只允许在一端操作",html:`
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
`}],labs:{bracket:{id:"bracket",title:"括号匹配：栈的最近匹配",desc:"逐字符扫描，左括号入栈，右括号与栈顶比对。看栈如何保证「最近未匹配优先」。",inputs:[{key:"expr",label:"括号串",type:"text",value:"{[()()]}",wide:!0}],randomize:()=>{const n=["()","[]","{}","([)]","{[()]}","((()))","([{}])","(()"];return{expr:n[Math.floor(Math.random()*n.length)]}},build:({expr:n})=>{const e=String(n||"").slice(0,14);if(!e.length)throw new Error("请输入括号串");const t=e.split(""),o={")":"(","]":"[","}":"{"},i=[],r=[];let l=!0;const d=Math.min(46,(H-160)/t.length),a=(H-(t.length*(d+4)-4))/2,p=400,s=440,c=(h,u,m={})=>{const f=[...q("括号匹配 · 栈",`扫描位置 ${u<0?"未开始":u}，栈内元素从下到上`)];return t.forEach((g,b)=>{f.push(he(a+b*(d+4),130,g,{w:d,h:46,state:b===u?m.bad?"compare":"active":b<u?"done":"idle",size:17})),f.push(v(a+b*(d+4)+d/2,190,b,{size:9.5,color:"muted",align:"center",mono:!0}))}),f.push(v(200,264,"栈底",{size:10.5,color:"muted",mono:!0,align:"right"})),f.push(v(200,420,"栈顶方向 ↑",{size:10.5,color:"muted",mono:!0,align:"right"})),f.push(N(210,250,210,450,{color:"line",dashed:!0})),i.forEach((g,b)=>{f.push(he(p,s-(b+1)*50,g,{w:86,h:44,state:m.topIndex===b?"compare":"done",size:18}))}),i.length||f.push(v(p+43,s-25,"空栈",{size:12,color:"muted",align:"center"})),f.push(j(680,130,l?"当前状态：继续扫描":"当前状态：匹配失败",{color:l?"cyan":"rose",size:11}),v(680,170,`栈深：${i.length}`,{size:12.5,color:"amber",mono:!0}),v(680,198,"规则：左括号入栈；",{size:11.5,color:"muted"}),v(680,218,"右括号必须与栈顶配对。",{size:11.5,color:"muted"})),z(h,f,{stats:{位置:u<0?"-":u,栈深:i.length},codeLine:m.codeLine})};r.push(c("开始：栈为空，从左到右扫描每个字符。",-1,{codeLine:[2,3]}));for(let h=0;h<t.length&&l;h+=1){const u=t[h];if(o[u]===void 0)i.push(u),r.push(c(`遇到左括号 "${u}"，压入栈顶。`,h,{codeLine:[4,5]}));else{const m=i[i.length-1];!i.length||m!==o[u]?(l=!1,r.push(c(`遇到右括号 "${u}"，期望栈顶是 "${o[u]}"，实际是 ${i.length?`"${m}"`:"空栈"}，匹配失败。`,h,{bad:!0,codeLine:[6,7],topIndex:i.length-1}))):(r.push(c(`遇到右括号 "${u}"，与栈顶 "${m}" 配对成功，弹出栈顶。`,h,{codeLine:[8,9],topIndex:i.length-1})),i.pop())}}return l&&(i.length===0?r.push(c("扫描结束且栈为空：所有括号都正确配对，返回 true。",t.length-1,{codeLine:[10]})):r.push(c(`扫描结束但栈里还剩 ${i.length} 个左括号没有配对，返回 false。`,t.length-1,{bad:!0,codeLine:[10]}))),r},code:`def is_valid(s):
    pairs = {')': '(', ']': '[', '}': '{'}
    stack = []
    for ch in s:
        if ch in '([{':
            stack.append(ch)           # 左括号入栈
        else:
            if not stack or stack[-1] != pairs[ch]:
                return False           # 栈空或配对失败
            stack.pop()                # 配对成功，弹出
    return len(stack) == 0             # 左括号必须全部配对`,note:"用队列会先弹出最早的左括号，违反「最近匹配」；用栈才能保证右括号只和最近的左括号配对。"},queue:{id:"queue",title:"循环队列：判空、判满与回绕",desc:"正数表示入队，减号表示出队。观察 front / rear 如何在环上回绕，以及队空队满的判定。",inputs:[{key:"cap",label:"数组容量 MaxSize",type:"number",value:6,min:3,max:8},{key:"ops",label:"操作序列（数字=入队，- =出队）",type:"text",value:"1, 2, 3, - , 4, 5, - , 6, 7",wide:!0}],build:({cap:n,ops:e})=>{const t=Math.max(3,Math.min(8,Number(n)||6)),o=String(e).split(Ln).filter(Boolean);if(!o.length)throw new Error("请输入操作序列");if(o.length>14)throw new Error("操作不要超过 14 个");const i=new Array(t).fill(null);let r=0,l=0;const d=[],a={x:500,y:274},p=152,s=52,c=u=>{const m=-Math.PI/2+u*2*Math.PI/t;return{x:a.x+p*Math.cos(m)-s/2,y:a.y+p*Math.sin(m)-s/2}},h=(u,m=-1,f={})=>{const g=[...q("循环队列",`容量 ${t}，最多存 ${t-1} 个元素（牺牲一个单元区分空满）`)];g.push({t:"circle",cx:a.x,cy:a.y,r:p+34,stroke:"line",fill:"transparent",label:"",size:1}),g.push(v(a.x,a.y-34,"元素个数",{size:10.5,color:"muted",align:"center"})),g.push(v(a.x,a.y-4,`${(l-r+t)%t}`,{size:30,color:"cyan",align:"center",mono:!0,bold:!0})),g.push(v(a.x,a.y+28,`(rear − front + ${t}) % ${t}`,{size:11,color:"muted",align:"center",mono:!0}));for(let y=0;y<t;y+=1){const O=c(y),L=i[y],$=y===r,S=y===l;g.push(he(O.x,O.y,L===null?"":L,{w:s,h:s,state:y===m?f.bad?"compare":"active":L!==null?"done":"idle",size:17})),g.push(v(O.x+s/2,O.y+s+18,y,{size:9.5,color:"muted",align:"center",mono:!0})),$&&g.push(j(O.x+s/2,O.y-14,"front",{color:"cyan",align:"center",size:10})),S&&g.push(j(O.x+s/2,O.y+s+40,"rear",{color:"violet",align:"center",size:10}))}const b=r===l,x=(l+1)%t===r;return g.push(j(60,110,b?"队空：front == rear":x?"队满：(rear+1) % m == front":"状态：可读可写",{color:b||x?"amber":"green",size:11}),v(60,148,`front = ${r}`,{size:12,color:"cyan",mono:!0}),v(60,172,`rear = ${l}`,{size:12,color:"violet",mono:!0})),z(u,g,{stats:{front:r,rear:l,个数:(l-r+t)%t,操作:f.op||"-"},codeLine:f.codeLine})};return d.push(h("初始：front == rear == 0，队空。注意队满时也会 front == rear，所以要牺牲一个单元。",-1,{codeLine:[4,5]})),o.forEach(u=>{if(u==="-"||u==="−")if(r===l)d.push(h("出队失败：front == rear，队空。",r,{bad:!0,op:"出队",codeLine:[11,12]}));else{const m=i[r];i[r]=null;const f=r;r=(r+1)%t,d.push(h(`出队：取出 data[${f}] = ${m}，front 后移并取模回绕到 ${r}。`,f,{op:`出队 ${m}`,codeLine:[13,14,15]}))}else{const m=Number(u);if(!Number.isFinite(m))return;if((l+1)%t===r)d.push(h(`入队 ${m} 失败：队满，(rear+1) % m == front。容量 m 只能存 m−1 个元素。`,l,{bad:!0,op:"入队",codeLine:[6,7]}));else{const f=l;i[l]=m,l=(l+1)%t,d.push(h(`入队 ${m}：写入 data[${f}]，rear 后移并回绕到 ${l}。`,f,{op:`入队 ${m}`,codeLine:[8,9]}))}}}),d.push(h(`操作结束：共 ${(l-r+t)%t} 个元素。元素个数 = (rear − front + m) % m。`,-1,{codeLine:[16]})),d},code:`class CircularQueue:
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
 q.append(4)`,options:["1, 2, 3, 4","2, 3, 4","2, 3","3, 4"],answer:1,explain:"依次入队 1、2、3；popleft 弹出队头 1；再入队 4，队列变为 2、3、4。队列是先进先出，所以新元素只能排在队尾。"}],resources:U("hello","visualgo","usfca","leetcode150","zju")},Sn={id:"ch04",slug:"hash",num:4,title:"散列表（哈希表）",subtitle:"用空间换时间，把查找从 O(n) 压到平均 O(1)",level:2,minutes:65,tags:["408 查找","面试高频","O(1)"],lead:"哈希表的想法很直接：不比较，直接算。用一个哈希函数把键映射到数组下标，理想情况下一次就能定位。难点全在「冲突」——不同的键算出了同一个位置。这一章讲清哈希函数、拉链法与开放定址、装填因子、平均查找长度，以及面试里最常见的「用哈希把 O(n²) 降成 O(n)」。",goals:["写出除留余数法哈希函数，解释表长为什么常取质数","说清拉链法与线性探测的区别、优缺点","手算成功 / 失败平均查找长度 ASL","在题目里识别「可以用哈希换时间」的信号"],blocks:[{type:"section",id:"s1",title:"哈希函数与冲突：把键变成下标",html:`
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
`}],labs:{chain:{id:"chain",title:"拉链法：哈希映射与冲突",desc:"键对表长取模得到槽位，冲突的键挂到同一条链上。观察每个键的落点与查找长度。",inputs:[{key:"keys",label:"关键字序列",type:"text",value:"12, 25, 37, 18, 29, 41",wide:!0},{key:"size",label:"表长 m",type:"number",value:7,min:3,max:8}],randomize:()=>({keys:Array.from({length:7},()=>10+Math.floor(Math.random()*40)).join(", "),size:String(5+Math.floor(Math.random()*3))}),build:({keys:n,size:e})=>{const t=R(n,8),o=Math.max(3,Math.min(8,Number(e)||7)),i=Array.from({length:o},()=>[]),r=[],l=86,d=48,a=250;let p=0,s=0;const c=(h,u=-1,m={})=>{const f=[...q("拉链法哈希表",`h(k) = k % ${o}，冲突的键挂到同一槽位的链表上`),v(a-18,66,"下标",{size:10,color:"muted",align:"right",mono:!0}),v(a+70,66,"链",{size:10,color:"muted",mono:!0})];i.forEach((b,x)=>{const y=l+x*d;f.push(Z(a,y,64,38,{color:x===u?"cyan":"line",fill:x===u?"rgba(34,211,238,0.12)":void 0,radius:6})),f.push(v(a+32,y+19,x,{size:13,color:x===u?"cyan":"text",align:"center",mono:!0})),b.length?f.push(le(a+66,y+19,a+82,y+19,{color:"line",width:1.2})):f.push(v(a+90,y+19,"null",{size:10.5,color:"muted",mono:!0})),b.forEach((O,L)=>{const $=a+86+L*62;f.push(he($,y,O,{w:54,h:38,state:m.newNode&&m.newNode.bucket===x&&m.newNode.pos===L?"new":"done",size:13})),L<b.length-1&&f.push(le($+56,y+19,$+60,y+19,{color:"line",head:!1}))})});const g=(s/o).toFixed(2);return f.push(j(700,96,`已插入 ${s} 个`,{color:"cyan",size:11}),v(700,132,"装填因子 α = n/m",{size:11,color:"muted",mono:!0}),v(700,158,`α = ${s}/${o} = ${g}`,{size:13,color:"violet",mono:!0}),v(700,196,"成功 ASL",{size:11,color:"muted",mono:!0}),v(700,224,s?(p/s).toFixed(2):"—",{size:24,color:"green",mono:!0,bold:!0}),v(700,258,"= Σ链中位置 / n",{size:10.5,color:"muted",mono:!0})),z(h,f,{stats:{表长:o,已插入:s,α:g},codeLine:m.codeLine})};return r.push(c(`初始：${o} 个槽位都为空。准备依次插入关键字，每个键先算 h(k) = k % m。`,-1,{codeLine:[1,2]})),t.forEach(h=>{const u=(h%o+o)%o;r.push(c(`计算 h(${h}) = ${h} % ${o} = ${u}，定位到下标 ${u} 的槽位。`,u,{codeLine:[3,4]}));const m=i[u].length;i[u].push(h),s+=1,p+=m+1,r.push(c(m===0?`下标 ${u} 为空，${h} 直接挂上，查找长度 1。`:`下标 ${u} 已有 ${m} 个元素，发生冲突。${h} 追加到链尾，它的查找长度是 ${m+1}。`,u,{newNode:{bucket:u,pos:m},codeLine:[5,6]}))}),r.push(c(`插入完成。成功 ASL = 所有元素查找长度之和 ÷ 元素个数 = ${p}/${s} ≈ ${(p/s).toFixed(2)}。冲突越多，ASL 越大。`,-1,{codeLine:[7]})),r},code:`def build_hash_table(keys, m):
    table = [[] for _ in range(m)]   # 每个槽位一条链
    for k in keys:
        idx = k % m                  # 除留余数法
        table[idx].append(k)         # 冲突则追加到链尾
    return table

# 成功 ASL = Σ(每个元素在链中的位置) / 元素个数
# 装填因子 α = n / m；α 越大，冲突越多
# 表长 m 常取质数，让键分布更均匀`,note:"把新元素插到链头还是链尾会影响查找长度。工程上常用头插（O(1)），但 408 计算 ASL 时以题目给定的最终结构为准。"},twosum:{id:"twosum",title:"两数之和：用哈希把 O(n²) 降到 O(n)",desc:"边遍历边把「值 → 下标」放进哈希表，每次先查 complement 是否已经出现。",inputs:[{key:"nums",label:"数组",type:"text",value:"2, 7, 11, 15, 3, 6",wide:!0},{key:"target",label:"target",type:"number",value:9}],randomize:()=>{const n=Array.from({length:6},()=>1+Math.floor(Math.random()*12)),e=Math.floor(Math.random()*n.length);let t=Math.floor(Math.random()*n.length);return t===e&&(t=(t+1)%n.length),{nums:n.join(", "),target:String(n[e]+n[t])}},build:({nums:n,target:e})=>{const t=R(n,9),o=Number(e);if(!Number.isFinite(o))throw new Error("target 必须是数字");const i=new Map,r=[];let l=null;const d=(a,p,s={})=>{const c=t.map((m,f)=>f===p?"active":i.has(t[f])?"done":"idle");s.pair&&(c[s.pair[0]]="found",c[s.pair[1]]="found");const h=D(t,{y:150,states:c,w:52,h:52}),u=[...q("两数之和 · 哈希表",`target = ${o}，需要找 x + y = target`),...h.els];return p>=0&&p<t.length&&u.push(T(h.centerX(p),h.y-12,`i=${p}`,{color:"cyan"})),u.push(j(60,300,"哈希表（值 → 下标）",{color:"violet",size:11}),v(60,330,i.size?"":"（空）",{size:11,color:"muted",mono:!0})),[...i.entries()].slice(0,7).forEach(([m,f],g)=>{u.push(Z(60+g%4*150,348+Math.floor(g/4)*44,132,34,{color:"line",radius:6}),v(72+g%4*150,365+Math.floor(g/4)*44,`${m} → ${f}`,{size:12,color:"text",mono:!0}))}),p>=0&&p<t.length&&u.push(v(660,330,`当前 x = ${t[p]}`,{size:12,color:"cyan",mono:!0}),v(660,356,`需要 complement = ${o-t[p]}`,{size:12,color:"amber",mono:!0}),v(660,382,i.has(o-t[p])?`已存在，下标 ${i.get(o-t[p])}`:"不在表中，继续",{size:11.5,color:i.has(o-t[p])?"green":"muted",mono:!0})),z(a,u,{stats:{已存:i.size,当前:p>=0?t[p]:"-"},codeLine:s.codeLine})};r.push(d("准备一个空哈希表。遍历数组，每个元素先查 complement 是否出现过，再把自己放进去。",-1,{codeLine:[2,3]}));for(let a=0;a<t.length;a+=1){const p=o-t[a];if(r.push(d(`i = ${a}，x = ${t[a]}，检查 complement = ${o} − ${t[a]} = ${p} 是否在哈希表中。`,a,{codeLine:[4,5]})),i.has(p)){l=[i.get(p),a],r.push(d(`哈希表中存在 ${p}（下标 ${i.get(p)}），找到答案：[${i.get(p)}, ${a}]。整个过程只遍历一次。`,a,{pair:l,codeLine:[6,7]}));break}i.set(t[a],a),r.push(d(`没有找到 ${p}，把当前值 ${t[a]} → 下标 ${a} 存入哈希表，供后面的元素查询。`,a,{codeLine:[8,9]}))}return l?r.push(d(`答案 [${l[0]}, ${l[1]}]，对应值 ${t[l[0]]} + ${t[l[1]]} = ${o}。空间换时间，把暴力 O(n²) 降为 O(n)。`,l[1],{pair:l,codeLine:[7]})):r.push(d("遍历结束仍未找到两个数之和等于 target，返回空结果。时间复杂度 O(n)，空间 O(n)。",-1,{codeLine:[10]})),r},code:`def two_sum(nums, target):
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
}`}],complexity:{title:"哈希表操作复杂度",rows:[["查找","O(1)","O(n)","O(n)","最坏退化为链表"],["插入","O(1)","O(n)","O(n)","扩容 rehash 时 O(n)"],["删除","O(1)","O(n)","O(n)","开放定址法删除需打标记"],["拉链法建表","O(n)","O(n)","O(n)","含 n 个节点与 m 个桶"],["开放定址探测","O(1/(1−α))","O(n)","O(m)","α 接近 1 时急剧变慢"]]},exam:{points:["除留余数法的表长通常取质数；装填因子 α = n/m。","拉链法成功 ASL 的计算：Σ 每个元素在链中的位置 / n。","线性探测的探测序列、成功与失败 ASL 计算。","开放定址法删除需要标记，不能直接置空。","哈希表与折半查找、二叉排序树的适用场景对比。"],pitfalls:["失败 ASL 的分母写成元素个数（应为表长）。","线性探测时取模写错，越界没有回绕。","把哈希查找当成严格 O(1)，忽略冲突与最坏情况。","认为拉链法的 α 必须小于 1。"]},interview:{points:["说清哈希表平均 O(1) 的前提与最坏 O(n) 的原因。","两数之和、字母异位词、最长连续序列都是哈希的典型应用。","能和排序 + 双指针方案做取舍：空间换时间 vs 时间换空间。","了解 HashMap 的扩容、负载因子与树化，能加分。"],problems:[{name:"两数之和",diff:"简单",url:"https://leetcode.cn/problems/two-sum/"},{name:"字母异位词分组",diff:"中等",url:"https://leetcode.cn/problems/group-anagrams/"},{name:"最长连续序列",diff:"中等",url:"https://leetcode.cn/problems/longest-consecutive-sequence/"},{name:"前 K 个高频元素",diff:"中等",url:"https://leetcode.cn/problems/top-k-frequent-elements/"},{name:"和为 K 的子数组",diff:"中等",url:"https://leetcode.cn/problems/subarray-sum-equals-k/"}]},quiz:[{type:"concept",q:"除留余数法 h(k) = k % m 中，表长 m 通常取？",options:["偶数","2 的幂","质数","任意整数都可以"],answer:2,explain:"取质数能让键的分布更均匀，减少规律性冲突。若取 2 的幂，键的低位规律会直接反映到地址上。"},{type:"concept",q:"装填因子 α 的定义是？",options:["表长 / 元素个数","元素个数 / 表长","冲突次数 / 表长","链的最大长度"],answer:1,explain:"α = n / m，即已存记录数与表长之比，衡量表的拥挤程度。α 越大冲突越多。"},{type:"concept",q:"拉链法与开放定址法相比，最主要的优势是？",options:["空间更省","删除简单，且装填因子可以大于 1","查找一定更快","不需要哈希函数"],answer:1,explain:"拉链法删除只需摘链；开放定址法删除要打标记，且 α 必须小于 1。拉链法的代价是有指针开销。"},{type:"trace",q:"表长 7，h(k)=k%7，依次插入 12、25、37，拉链法下 12、25、37 分别落在哪些下标？",options:["5、4、2","5、5、2","2、4、5","5、4、3"],answer:0,explain:"12%7=5，25%7=4，37%7=2。三者落在不同槽位，没有冲突。"},{type:"trace",q:"拉链法某槽位的链为 37 → 12 → 5，查找 5 需要比较几次？",options:["1","2","3","4"],answer:2,explain:"从链头开始比较：37（第 1 次）、12（第 2 次）、5（第 3 次），所以查找长度是 3。"},{type:"concept",q:"开放定址法删除元素时，为什么不能直接把槽位置空？",options:["会浪费空间","会破坏后续元素的查找路径","会导致哈希函数失效","因为置空不是 O(1)"],answer:1,explain:"线性探测依靠连续的非空槽位寻找目标，直接置空会让后面的元素「看起来不存在」，查找提前失败。正确做法是打删除标记。"},{type:"concept",q:"哈希表查找的最坏时间复杂度是？",options:["O(1)","O(log n)","O(n)","O(n²)"],answer:2,explain:"所有键都冲突到同一个槽位时，拉链法退化成链表，查找需要 O(n)。平均情况才是 O(1)。"},{type:"code",q:"两数之和哈希解法中，为什么必须先查 complement 再存当前值？",options:["为了节省空间","避免同一个元素被使用两次","因为哈希表不能重复插入","为了让代码更短"],answer:1,explain:"若 target = 2x，先存再查会把当前元素自己当成配对元素。先查后存能保证两个下标不同。"},{type:"concept",q:"下面哪种需求最适合用哈希表？",options:["按分数区间查询学生","判断某个单词是否出现过","按字典序输出所有单词","找第 k 小的数"],answer:1,explain:"哈希表擅长精确命中与存在性判断。范围查询、有序输出需要有序结构；第 k 小通常用堆或快速选择。"},{type:"concept",q:"哈希表扩容（rehash）时，单次操作的时间复杂度是？",options:["O(1)","O(log n)","O(n)","O(n²)"],answer:2,explain:"扩容需要重新计算所有元素的位置并搬迁，单次 O(n)；但按倍数扩容后，n 次插入的总代价是 O(n)，均摊 O(1)。"}],resources:U("hello","visualgo","usfca","leetcode150","algoPy")},zn={id:"ch05",slug:"sorting",num:5,title:"排序",subtitle:"从 O(n²) 到 O(n log n)：比较、交换、分治的三条主线",level:3,minutes:90,tags:["408 必考","面试高频","分治"],lead:"排序是算法课里最「值得动手」的一章：同一组数据，不同算法的比较次数、交换次数、稳定性、空间开销都不一样。408 会考「一趟排序后的结果」「哪种排序稳定」「比较次数是多少」，面试会让你手写快排并解释最坏情况。这一章用三个动画把冒泡、快排分区、归并合并拆开看清楚。",goals:["说出八大排序的时间 / 空间 / 稳定性，并解释原因","手写冒泡、插入、选择排序，识别它们的优化点","独立写出快速排序的 partition，并说明最坏 O(n²) 的触发条件","写出归并排序的 merge，理解它为什么稳定、为什么需要 O(n) 空间"],blocks:[{type:"section",id:"s1",title:"O(n²) 三兄弟：冒泡、插入、选择",html:`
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
`}],labs:{bubble:{id:"bubble",title:"冒泡排序：相邻比较与提前终止",desc:"每一趟把当前最大值冒到末尾。观察已排序区如何扩大，以及一趟无交换时为什么可以停。",inputs:[{key:"nums",label:"数组",type:"text",value:"5, 1, 4, 2, 8, 3",wide:!0}],randomize:()=>({nums:Array.from({length:6},()=>1+Math.floor(Math.random()*9)).join(", ")}),build:({nums:n})=>{const e=R(n,8),t=e.length,o=[];let i=0,r=0,l=t;const d=(a,p={})=>{const s=e.map((u,m)=>p.j!==void 0&&p.j>=0&&(m===p.j||m===p.j+1)?p.swap?"compare":"active":m>=l?"done":"idle"),c=D(e,{y:200,states:s,w:54,h:54}),h=[...q("冒泡排序","每趟把当前最大值冒到右端"),...c.els];return p.j!==void 0&&p.j>=0&&h.push(T(c.centerX(p.j),c.y-12,"j",{color:"cyan"})),p.j!==void 0&&p.j+1<t&&h.push(T(c.centerX(p.j+1),c.y-44,"j+1",{color:"violet"})),l<t&&h.push(oe(c.cellX(l),c.endX,c.y+c.h+40,"已排序区","green")),h.push(v(c.startX,c.y+c.h+92,`比较 ${i} 次 · 交换 ${r} 次`,{size:12.5,color:"amber",mono:!0}),v(c.startX,c.y+c.h+116,p.note||"相邻两个比较，逆序才交换",{size:11.5,color:"muted"})),z(a,h,{stats:{趟:p.pass??"-",比较:i,交换:r},codeLine:p.codeLine})};o.push(d("初始数组。每一趟从左到右比较相邻元素，逆序就交换，一趟结束最大值会停在未排序区末尾。",{codeLine:[1,2]}));for(let a=0;a<t-1;a+=1){let p=!1;for(let s=0;s<t-1-a;s+=1)i+=1,o.push(d(`第 ${a+1} 趟：比较 arr[${s}] = ${e[s]} 与 arr[${s+1}] = ${e[s+1]}。`,{j:s,pass:a+1,codeLine:[4]})),e[s]>e[s+1]&&([e[s],e[s+1]]=[e[s+1],e[s]],r+=1,p=!0,o.push(d(`${e[s+1]} > ${e[s]}，逆序，交换后变成 ${e[s]}, ${e[s+1]}。`,{j:s,pass:a+1,swap:!0,codeLine:[5,6]})));if(l=t-1-a,o.push(d(`第 ${a+1} 趟结束：${e[l]} 已归位，已排序区从下标 ${l} 开始。`,{j:-1,pass:a+1,codeLine:[2]})),!p){o.push(d("本趟没有发生任何交换，说明数组已经有序，可以提前结束。最好情况 O(n)。",{j:-1,pass:a+1,codeLine:[8],note:"提前终止优化：swapped == False 就 break"})),l=0;break}}return o.push(d(`排序完成：${e.join(", ")}。共比较 ${i} 次、交换 ${r} 次。平均与最坏 O(n²)，空间 O(1)，稳定。`,{j:-1,codeLine:[9]})),o},code:`def bubble_sort(nums):
    n = len(nums)
    for i in range(n - 1):
        swapped = False
        for j in range(n - 1 - i):     # 末尾 i 个已排好
            if nums[j] > nums[j + 1]:
                nums[j], nums[j + 1] = nums[j + 1], nums[j]
                swapped = True
        if not swapped:                # 本趟无交换 → 已有序
            break
    return nums`,note:"冒泡是稳定排序：只有严格大于才交换，相等元素不会改变相对顺序。加 swapped 标记后，最好情况降为 O(n)。"},quick:{id:"quick",title:"快速排序：一趟分区",desc:"取末尾为 pivot，用边界 i 把数组分成两段。看 pivot 如何落到最终位置。",inputs:[{key:"nums",label:"数组",type:"text",value:"7, 3, 9, 2, 6, 1, 8",wide:!0}],randomize:()=>({nums:Array.from({length:7},()=>1+Math.floor(Math.random()*12)).join(", ")}),build:({nums:n})=>{const e=R(n,8),t=e.length,o=[],i=e[t-1];let r=-1,l=0,d=0,a=-1;const p=(s,c,h={})=>{const u=e.map((g,b)=>{if(b===t-1)return"pivot";if(b===c)return h.bad?"compare":"active";if(a>=0){if(b<a)return"done";if(b>a)return"range"}return b<=r?"done":"idle"}),m=D(e,{y:200,states:u,w:54,h:54}),f=[...q("快速排序 · Lomuto 分区",`pivot = ${i}（末尾元素），i 是「≤ pivot 区」的右边界`),...m.els];return r>=0&&f.push(oe(m.cellX(0),m.cellX(r)+m.w,m.y+m.h+40,`≤ pivot（i=${r}）`,"green")),r+1<t-1&&f.push(oe(m.cellX(r+1),m.cellX(t-2)+m.w,m.y+m.h+78,"> pivot / 未扫描","blue")),c>=0&&c<t&&f.push(T(m.centerX(c),m.y-12,`j=${c}`,{color:"cyan"})),r>=0&&f.push(T(m.centerX(r),m.y-44,`i=${r}`,{color:"green"})),f.push(v(m.startX,m.y+m.h+130,`比较 ${l} 次 · 交换 ${d} 次`,{size:12.5,color:"amber",mono:!0}),v(m.startX,m.y+m.h+154,h.note||"arr[j] ≤ pivot 时，i 先右移，再交换 arr[i] 与 arr[j]",{size:11.5,color:"muted"})),z(s,f,{stats:{pivot:i,i:r,j:c>=0?c:"-",比较:l},codeLine:h.codeLine})};o.push(p(`初始：pivot = ${i}，i = −1，j 从 0 开始扫描。i 表示「小于等于 pivot 的区域」的最后一个下标。`,-1,{codeLine:[1,2,3]}));for(let s=0;s<t-1;s+=1)l+=1,o.push(p(`j = ${s}：比较 arr[${s}] = ${e[s]} 与 pivot = ${i}。`,s,{bad:e[s]>i,codeLine:[4],note:e[s]<=i?"不大于 pivot，需要把它放进左侧区域":"大于 pivot，留在右侧，j 继续前进"})),e[s]<=i&&(r+=1,r!==s?([e[r],e[s]]=[e[s],e[r]],d+=1,o.push(p(`arr[${s}] ≤ pivot：i 右移到 ${r}，交换 arr[${r}] 与 arr[${s}]，把较小值换到左侧。`,s,{codeLine:[5,6]}))):o.push(p(`arr[${s}] ≤ pivot：i 右移到 ${r}，恰好等于 j，不需要交换。`,s,{codeLine:[5]})));return[e[r+1],e[t-1]]=[e[t-1],e[r+1]],d+=1,a=r+1,o.push(p(`扫描结束，把 pivot 与 arr[${r+1}] 交换。pivot 落到下标 ${r+1}，左边都不大于它，右边都大于它。`,-1,{codeLine:[7,8]})),o.push(p(`分区完成，返回 ${r+1}。接下来对 [0, ${r}] 与 [${r+2}, ${t-1}] 递归执行同样的分区。平均 O(n log n)，最坏 O(n²)。`,-1,{codeLine:[9],note:"pivot 的位置一旦确定，就不会再移动"})),o},code:`def partition(nums, lo, hi):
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
    return nums`,note:"Lomuto 分区在数组已有序且固定取末尾为 pivot 时退化为 O(n²)。随机选 pivot 或三数取中可以避免。"},merge:{id:"merge",title:"归并排序：合并两个有序段",desc:"左右两段各自有序，用 i / j 双指针每次取较小者，写入结果数组。",inputs:[{key:"nums",label:"数组（自动分成两段并各自排序）",type:"text",value:"4, 7, 9, 1, 3, 8",wide:!0}],randomize:()=>({nums:Array.from({length:8},()=>1+Math.floor(Math.random()*15)).join(", ")}),build:({nums:n})=>{const e=R(n,10),t=Math.ceil(e.length/2),o=e.slice(0,t).sort((c,h)=>c-h),i=e.slice(t).sort((c,h)=>c-h),r=[],l=[];let d=0,a=0,p=0;const s=(c,h={})=>{const u=D(o,{x:(H-Math.max(o.length*64,300))/2,y:120,w:56,h:48,states:o.map((x,y)=>y===d?"active":y<d?"done":"idle")}),m=D(i,{x:(H-Math.max(i.length*64,300))/2,y:214,w:56,h:48,states:i.map((x,y)=>y===a?"active":y<a?"done":"idle")}),f=Math.max(o.length+i.length,1),g=D(Array.from({length:o.length+i.length},(x,y)=>y<l.length?l[y]:""),{x:(H-(f*64-8))/2,y:352,w:56,h:48,states:Array.from({length:o.length+i.length},(x,y)=>y<l.length?y===l.length-1&&h.writing?"new":"done":"ghost")}),b=[...q("归并排序 · merge","两个有序段合并为一个有序段，O(n)"),v(60,96,"左段",{size:11,color:"cyan",mono:!0}),...u.els,v(60,190,"右段",{size:11,color:"violet",mono:!0}),...m.els,v(60,328,"结果",{size:11,color:"green",mono:!0}),...g.els];return d<o.length&&b.push(T(u.centerX(d),u.y-12,`i=${d}`,{color:"cyan"})),a<i.length&&b.push(T(m.centerX(a),m.y-12,`j=${a}`,{color:"violet"})),b.push(v(60,470,`比较 ${p} 次 · 已合并 ${l.length} 个`,{size:12,color:"amber",mono:!0}),v(60,494,h.note||"每次比较两段头部，取较小者写入结果",{size:11.5,color:"muted"})),z(c,b,{stats:{i:d,j:a,已合并:l.length},codeLine:h.codeLine})};for(r.push(s(`把数组切成两段并分别排好：左段 [${o.join(", ")}]，右段 [${i.join(", ")}]。现在合并它们。`,{codeLine:[1,2,3]}));d<o.length&&a<i.length;){p+=1;const c=o[d]<=i[a];r.push(s(`比较 ${o[d]} 与 ${i[a]}：${c?`${o[d]} 更小（相等也取左边，保证稳定）`:`${i[a]} 更小`}。`,{codeLine:[4,5],note:c?"≤ 时优先取左段，这是稳定性的来源":"取右段头部"})),l.push(c?o[d]:i[a]),c?d+=1:a+=1,r.push(s(`把 ${l[l.length-1]} 写入结果数组。`,{writing:!0,codeLine:[6]}))}for(;d<o.length;)l.push(o[d]),d+=1,r.push(s(`右段已取完，把左段剩余的 ${l[l.length-1]} 直接接到结果末尾。`,{writing:!0,codeLine:[7]}));for(;a<i.length;)l.push(i[a]),a+=1,r.push(s(`左段已取完，把右段剩余的 ${l[l.length-1]} 直接接到结果末尾。`,{writing:!0,codeLine:[7]}));return r.push(s(`合并完成：[${l.join(", ")}]。合并一次 O(n)，递归 log n 层，总 O(n log n)；需要 O(n) 临时空间，稳定。`,{codeLine:[8]})),r},code:`def merge(left, right):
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
}`}],complexity:{title:"常见排序算法对照",rows:[["插入排序","O(n²)","O(n²)","O(1)","稳定，近乎有序时 O(n)"],["冒泡排序","O(n²)","O(n²)","O(1)","稳定，可提前终止"],["选择排序","O(n²)","O(n²)","O(1)","不稳定，比较次数固定"],["快速排序","O(n log n)","O(n²)","O(log n)","不稳定，最坏退化"],["归并排序","O(n log n)","O(n log n)","O(n)","稳定，可外部排序"],["堆排序","O(n log n)","O(n log n)","O(1)","不稳定，最坏有保证"]]},exam:{points:["给出一趟排序结果，判断是哪种排序算法。","稳定性判断：「快选希堆不稳定」。","比较次数与初始序列无关：简单选择排序。","元素基本有序时最快：直接插入排序。","归并趟数 ⌈log₂n⌉；外部排序多路归并与败者树。"],pitfalls:["把快排的最坏 O(n²) 说成 O(n log n)。","认为归并排序空间是 O(1)。","混淆「一趟」与「一次比较」，尤其在选择排序里。","以为稳定排序一定更快；稳定性与速度无关。"]},interview:{points:["快排 partition 必须能白板手写，边界 lo <= hi 要想清楚。","被问「为什么快排最坏 O(n²)」时，举已排序数组 + 固定 pivot 的例子。","能说出 Timsort、std::sort 的混合策略会加分。","Top-K 用堆或快速选择，不必全排序。"],problems:[{name:"数组中的第 K 个最大元素",diff:"中等",url:"https://leetcode.cn/problems/kth-largest-element-in-an-array/"},{name:"颜色分类",diff:"中等",url:"https://leetcode.cn/problems/sort-colors/"},{name:"合并区间",diff:"中等",url:"https://leetcode.cn/problems/merge-intervals/"},{name:"最大数",diff:"中等",url:"https://leetcode.cn/problems/largest-number/"},{name:"排序数组",diff:"中等",url:"https://leetcode.cn/problems/sort-an-array/"}]},quiz:[{type:"concept",q:"下列排序算法中，哪一个是稳定的？",options:["快速排序","选择排序","归并排序","堆排序"],answer:2,explain:"归并排序在合并时相等元素取左边，保持原顺序，因此稳定。快排、选择、堆排都不稳定。"},{type:"concept",q:"元素基本有序时，哪种排序最快？",options:["快速排序","直接插入排序","选择排序","归并排序"],answer:1,explain:"插入排序在近乎有序时，每个元素几乎不需要移动，接近 O(n)。此时固定取末尾为 pivot 的快排反而可能退化。"},{type:"trace",q:"冒泡排序第一趟结束后，数组 [5,1,4,2,8] 变成？",options:["1,4,2,5,8","1,5,4,2,8","1,2,4,5,8","1,4,5,2,8"],answer:0,explain:"依次比较交换：5/1→1,5,4,2,8；5/4→1,4,5,2,8；5/2→1,4,2,5,8；5/8 不换。结果为 1,4,2,5,8。"},{type:"concept",q:"快速排序最坏 O(n²) 的典型触发条件是？",options:["数据完全随机","每次 pivot 都取到最小或最大值","数据量很小","存在重复元素"],answer:1,explain:"若每次分区只能分出一个元素（pivot 总是最值），递归深度变为 n，总代价 O(n²)。已排序数组 + 固定取首/尾就是典型场景。"},{type:"concept",q:"归并排序的空间复杂度是？",options:["O(1)","O(log n)","O(n)","O(n log n)"],answer:2,explain:"合并时需要与原数组同阶的临时数组，因此是 O(n)。递归栈是 O(log n)，但被 O(n) 主导。"},{type:"concept",q:"比较次数与初始序列无关的排序算法是？",options:["冒泡排序","快速排序","简单选择排序","插入排序"],answer:2,explain:"简单选择排序无论数据如何，都要从未排序区找最小值，比较次数固定为 n(n−1)/2。"},{type:"trace",q:"对 9 个元素做二路归并，需要多少趟？",options:["2","3","4","9"],answer:2,explain:"归并趟数为 ⌈log₂9⌉ = 4。2 趟只能覆盖 4 路，3 趟覆盖 8 路，9 个元素需要 4 趟。"},{type:"code",q:"快速排序中 swap(arr[i+1], arr[hi]) 的作用是？",options:["随机化 pivot","把 pivot 放到最终位置","交换两个相等的元素","恢复数组顺序"],answer:1,explain:"扫描结束后，i+1 是第一个大于 pivot 的位置，把 pivot 与它交换，pivot 左侧都不大于它、右侧都大于它，位置确定。"},{type:"concept",q:"堆排序相比快速排序的最大优势是？",options:["更快","稳定","最坏也是 O(n log n)","空间更小"],answer:2,explain:"堆排序的最好、平均、最坏都是 O(n log n)，没有退化风险；快排最坏 O(n²)。两者空间都是 O(1)（不计递归栈）。"},{type:"concept",q:"若要求排序稳定且数据在磁盘上分块存放，应优先选？",options:["快速排序","堆排序","归并排序","选择排序"],answer:2,explain:"归并排序稳定，且天然适合外部排序：分块读入内存排序后，多路归并写回磁盘。"}],resources:U("hello","visualgo","usfca","mit6006","zju")},Mn={id:"ch06",slug:"binary-search",num:6,title:"折半查找（二分查找）",subtitle:"每次排除一半，但写对边界比背模板更难",level:3,minutes:60,tags:["408 查找","面试高频","O(log n)"],lead:"二分查找的思想只有一句话：每次比较中间元素，排除一半候选。但真正写代码时，mid 加一减一、循环条件是 < 还是 <=、区间是闭还是开，任何一个细节错了都会死循环或漏答案。这一章用两个动画把「标准二分」和「找第一个满足条件的位置」彻底拆开，并补上 408 的判定树与 ASL。",goals:["写出不会死循环的标准二分，并说清循环不变式","区分「找目标值」与「找第一个 ≥ target 的位置」两种模板","解释为什么 mid 要写 lo + (hi − lo) // 2","画出折半查找判定树，计算成功 / 失败 ASL"],blocks:[{type:"section",id:"s1",title:"标准二分：区间、mid、终止条件",html:`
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
`}],labs:{search:{id:"search",title:"标准二分：区间如何对半收缩",desc:"观察 lo / hi / mid 的移动，以及每一轮排除了多少候选。",inputs:[{key:"nums",label:"有序数组（自动排序）",type:"text",value:"1, 3, 5, 7, 9, 11, 13, 15",wide:!0},{key:"target",label:"target",type:"number",value:7}],randomize:()=>{const n=Array.from({length:8},()=>1+Math.floor(Math.random()*20)).sort((e,t)=>e-t);return{nums:n.join(", "),target:String(n[Math.floor(Math.random()*n.length)])}},build:({nums:n,target:e})=>{const t=R(n,12).sort((c,h)=>c-h),o=Number(e);if(!Number.isFinite(o))throw new Error("target 必须是数字");const i=t.length,r=[];let l=0,d=i-1,a=0,p=-1;const s=(c,h,u={})=>{const m=t.map((b,x)=>x===h?u.found?"found":"compare":x<l||x>d?"ghost":"range"),f=D(t,{y:200,states:m,w:52,h:52}),g=[...q("标准二分查找",`target = ${o}，闭区间 [lo, hi]`),...f.els];return d>=l&&(g.push(oe(f.cellX(l),f.cellX(d)+f.w,f.y+f.h+42,`候选 [${l}, ${d}]`,"blue")),g.push(T(f.centerX(l),f.y-12,`lo=${l}`,{color:"cyan"})),g.push(T(f.centerX(d),f.y-44,`hi=${d}`,{color:"violet"}))),h>=0&&h<i&&g.push(T(f.centerX(h),f.y+f.h+92,`mid=${h}`,{color:"amber"})),g.push(v(f.startX,f.y+f.h+140,`比较次数：${a}`,{size:12.5,color:"amber",mono:!0}),v(f.startX,f.y+f.h+164,"每轮排除一半，最多 ⌈log₂(n+1)⌉ 次比较",{size:11.5,color:"muted"})),z(c,g,{stats:{lo:l,hi:d,mid:h>=0?t[h]:"-",比较:a},codeLine:u.codeLine})};for(r.push(s(`初始：lo = 0，hi = ${i-1}，候选区间覆盖整个数组。`,-1,{codeLine:[1,2]}));l<=d;){const c=l+Math.floor((d-l)/2);if(a+=1,r.push(s(`取中点 mid = ${c}，arr[${c}] = ${t[c]}，与 target = ${o} 比较。`,c,{codeLine:[4,5]})),t[c]===o){p=c,r.push(s(`arr[${c}] == target，找到目标，返回下标 ${c}。`,c,{found:!0,codeLine:[6,7]}));break}t[c]<o?(r.push(s(`arr[${c}] = ${t[c]} < ${o}，目标只可能在右半边，lo = mid + 1 = ${c+1}。`,c,{codeLine:[8,9]})),l=c+1):(r.push(s(`arr[${c}] = ${t[c]} > ${o}，目标只可能在左半边，hi = mid − 1 = ${c-1}。`,c,{codeLine:[10,11]})),d=c-1)}return p<0?r.push(s(`lo > hi，候选区间为空，说明 ${o} 不存在，返回 −1。`,-1,{codeLine:[12]})):r.push(s(`回顾：${i} 个元素只用了 ${a} 次比较。二分的时间复杂度 O(log n)，空间 O(1)。`,p,{found:!0,codeLine:[6]})),r},code:`def binary_search(nums, target):
    lo, hi = 0, len(nums) - 1
    while lo <= hi:                 # 闭区间，lo == hi 仍要检查
        mid = lo + (hi - lo) // 2   # 防止整数溢出
        if nums[mid] == target:
            return mid
        if nums[mid] < target:
            lo = mid + 1            # 排除 mid
        else:
            hi = mid - 1            # 排除 mid
    return -1`,note:"闭区间 [lo, hi] 配 while lo <= hi、mid ± 1，是配套的，不能混用。混用就会出现死循环或漏解。"},lower:{id:"lower",title:"lower_bound：第一个 ≥ target 的位置",desc:"与标准二分不同，找到一个候选后不能立刻返回，要继续压缩右边界，直到区间为空。",inputs:[{key:"nums",label:"有序数组（可含重复）",type:"text",value:"1, 3, 3, 5, 7, 7, 9",wide:!0},{key:"target",label:"target",type:"number",value:6}],randomize:()=>({nums:Array.from({length:7},()=>1+Math.floor(Math.random()*8)).sort((e,t)=>e-t).join(", "),target:String(1+Math.floor(Math.random()*8))}),build:({nums:n,target:e})=>{const t=R(n,12).sort((s,c)=>s-c),o=Number(e);if(!Number.isFinite(o))throw new Error("target 必须是数字");const i=t.length,r=[];let l=0,d=i,a=-1;const p=(s,c,h={})=>{const u=t.map((g,b)=>b===c?h.found?"found":"compare":b>=l&&b<d?"range":b===a?"found":"ghost"),m=D(t,{y:200,states:u,w:52,h:52}),f=[...q("lower_bound",`找第一个 ≥ ${o} 的位置，区间 [lo, hi)`),...m.els];return l<d&&(f.push(T(m.centerX(l),m.y-12,`lo=${l}`,{color:"cyan"})),f.push(T(m.centerX(Math.min(d,i-1)),m.y-44,`hi=${d}`,{color:"violet"}))),c>=0&&c<i&&f.push(T(m.centerX(c),m.y+m.h+92,`mid=${c}`,{color:"amber"})),a>=0&&f.push(oe(m.cellX(a),m.cellX(a)+m.w,m.y+m.h+42,"当前答案","green")),f.push(v(m.startX,m.y+m.h+140,`候选答案 ans = ${a<0?"未找到":a}`,{size:12.5,color:"amber",mono:!0}),v(m.startX,m.y+m.h+164,"条件 nums[mid] ≥ target 成立时，mid 可能是答案，保留并继续向左找",{size:11.5,color:"muted"})),z(s,f,{stats:{lo:l,hi:d,ans:a<0?"-":a},codeLine:h.codeLine})};for(r.push(p(`初始：lo = 0，hi = ${i}（哨兵位置），ans 未定。区间左闭右开。`,-1,{codeLine:[1,2]}));l<d;){const s=Math.floor((l+d)/2),c=t[s]>=o;r.push(p(`mid = ${s}，arr[${s}] = ${t[s]}，判断是否 ≥ ${o}：${c?"成立":"不成立"}。`,s,{codeLine:[3,4]})),c?(a=s,d=s,r.push(p(`成立，说明答案不可能在 mid 右边，hi = mid = ${s}，并记录 ans = ${s}。`,s,{codeLine:[5]}))):(l=s+1,r.push(p(`不成立，答案一定在 mid 右边，lo = mid + 1 = ${s+1}。`,s,{codeLine:[6,7]})))}return r.push(p(`lo == hi == ${l}，区间为空。${l===i?"所有元素都小于 target，返回 n（表示插入到末尾）。":`第一个 ≥ ${o} 的位置是 ${l}，arr[${l}] = ${t[l]}。`}`,-1,{codeLine:[8]})),r},code:`def lower_bound(nums, target):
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
/* n = 1000 时最多 10 次 */`}],complexity:{title:"查找算法对比",rows:[["折半查找（数组）","O(log n)","O(log n)","O(1)","要求有序 + 随机访问"],["顺序查找","O(n)","O(n)","O(1)","无要求"],["二叉排序树查找","O(log n)","O(n)","O(1)","可能退化成链"],["哈希查找","O(1)","O(n)","O(n)","平均常数，最坏线性"],["lower_bound","O(log n)","O(log n)","O(1)","第一个满足条件的位置"]]},exam:{points:["折半查找最多比较次数 ⌈log₂(n+1)⌉。","判定树的构造与成功 / 失败 ASL 计算。","折半查找只适用于顺序存储的有序表，链表不行。","二分查找与二叉排序树在动态插入删除场景下的取舍。","有序表插入元素后仍保持有序，最少比较次数与移动次数。"],pitfalls:["把 while lo < hi 与 hi = mid − 1 混用导致漏解。","mid 写成 (lo + hi) / 2 在 C 中溢出。","认为二分一定要求「严格递增」，其实有重复值也可以（只是返回值语义不同）。","lower_bound 返回 n 时忘记判越界。"]},interview:{points:["写二分先说明区间定义（闭 / 左闭右开）与返回值语义。","能用 lower_bound 解决「第一个 / 最后一个」类问题。","二分答案题要能写出单调的 check 函数。","主动用长度 0、1、2 的测试用例验证边界。"],problems:[{name:"二分查找",diff:"简单",url:"https://leetcode.cn/problems/binary-search/"},{name:"在排序数组中查找元素的第一个和最后一个位置",diff:"中等",url:"https://leetcode.cn/problems/find-first-and-last-position-of-element-in-sorted-array/"},{name:"搜索旋转排序数组",diff:"中等",url:"https://leetcode.cn/problems/search-in-rotated-sorted-array/"},{name:"寻找旋转排序数组中的最小值",diff:"中等",url:"https://leetcode.cn/problems/find-minimum-in-rotated-sorted-array/"},{name:"爱吃香蕉的珂珂",diff:"中等",url:"https://leetcode.cn/problems/koko-eating-bananas/"}]},quiz:[{type:"concept",q:"二分查找要求数据满足的两个条件是？",options:["有序 + 链式存储","有序 + 支持随机访问","无序 + 支持随机访问","元素互不相同 + 有序"],answer:1,explain:"二分需要快速定位中点（随机访问）并依靠单调性排除一半候选（有序）。链表找中点是 O(n)，不适合二分。"},{type:"trace",q:"对长度 1000 的有序表折半查找，最多比较多少次？",options:["10","100","500","1000"],answer:0,explain:"最多比较次数为 ⌈log₂(1000+1)⌉ = 10。2⁹ = 512，2¹⁰ = 1024，所以需要 10 次。"},{type:"code",q:"闭区间二分中，循环条件写成 while lo <= hi，那么更新应该是？",options:["lo = mid, hi = mid","lo = mid + 1, hi = mid - 1","lo = mid - 1, hi = mid + 1","lo = mid + 1, hi = mid"],answer:1,explain:"mid 已经比较过，必须排除。闭区间配 mid ± 1，否则只剩两个元素时会死循环。"},{type:"concept",q:"mid = lo + (hi − lo) // 2 相比 (lo + hi) // 2 的好处是？",options:["更快","避免 lo + hi 整数溢出","结果更精确","支持负数"],answer:1,explain:"在 C / Java 中 lo + hi 可能超出 int 范围导致负数。减法形式先算差值，不会溢出。Python 无此问题，但习惯更通用。"},{type:"concept",q:"lower_bound 返回值的含义是？",options:["第一个等于 target 的下标","第一个大于等于 target 的下标","最后一个等于 target 的下标","target 出现的次数"],answer:1,explain:"lower_bound 返回第一个 ≥ target 的位置；若所有元素都小于 target，返回 n（越界哨兵）。"},{type:"trace",q:"数组 [1,3,3,5,7,7,9]，lower_bound(6) 返回？",options:["3","4","5","7"],answer:1,explain:"第一个 ≥ 6 的元素是 7，位于下标 4。注意不是第一个 7 的左边，而是第一个满足条件的下标。"},{type:"concept",q:"n = 11 的折半查找判定树，成功 ASL 是？",options:["2","2.5","3","3.5"],answer:2,explain:"四层节点数为 1、2、4、4，ASL = (1×1 + 2×2 + 3×4 + 4×4)/11 = 33/11 = 3。"},{type:"concept",q:"二分答案适用的问题通常具有什么特征？",options:["答案是字符串","可行性关于答案单调","数据无序","必须用递归"],answer:1,explain:"只有「答案 x 越大越容易满足（或越难满足）」这种单调性，才能二分。否则无法通过一次判定排除一半。"},{type:"concept",q:"折半查找与二叉排序树查找相比，主要劣势是？",options:["查找更慢","插入删除需要 O(n)","不能处理重复元素","空间更大"],answer:1,explain:"折半查找依赖有序数组，插入删除要搬移元素，O(n)；二叉排序树插入删除 O(log n)（平衡时），适合动态数据。"},{type:"trace",q:"数组 [1,2,3,4,5]，查找 5，标准闭区间二分第一次 mid 是？",options:["1","2","3","4"],answer:1,explain:"lo=0，hi=4，mid = 0 + (4−0)//2 = 2，对应值 3。所以第一次比较的是 3。"}],resources:U("hello","visualgo","oi","leetcode150","zju")},qn={id:"ch07",slug:"recursion",num:7,title:"递归与分治",subtitle:"把大问题交给同一种小问题，再用栈把它们收回来",level:3,minutes:70,tags:["408 算法设计","面试高频","分治"],lead:"递归不是「函数自己调用自己」这么简单，它是一种把问题规模缩小的建模方式。写对递归只需要三件事：终止条件、递推关系、状态回退。写快递归则需要看清调用树，避免重复计算。这一章用斐波那契调用树和汉诺塔，把「递归的执行过程」和「分治的拆分过程」分别可视化。",goals:["写出递归的三要素，并能把递归展开成调用树","分析递归的时间复杂度与空间复杂度（含调用栈）","理解分治的「分、治、合」三步，能写出快速幂","说清递归的重复计算问题，用记忆化消除它"],blocks:[{type:"section",id:"s1",title:"递归的三要素与调用栈",html:`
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
`}],labs:{fib:{id:"fib",title:"递归调用树：fib(n) 到底算了多少次",desc:"一步步展开调用与返回，数清重复子问题的规模。",inputs:[{key:"n",label:"n",type:"number",value:4,min:2,max:6}],build:({n})=>{const e=Math.max(2,Math.min(6,Number(n)||4));let t=0;const o=$=>{const S={id:t++,k:$,children:[]};return $>1&&(S.children=[o($-1),o($-2)]),S},i=o(e);let r=0;const l=$=>{$.children.length?$.children.forEach(l):r+=1};l(i);const d=90,a=910,p=r>1?(a-d)/(r-1):0;let s=0;const c=($,S)=>{$.depth=S,$.y=96+S*64,$.children.length?($.children.forEach(A=>c(A,S+1)),$.x=($.children[0].x+$.children[1].x)/2):($.x=r===1?(d+a)/2:d+s*p,s+=1)};c(i,0);const h=[],u=$=>{h.push($),$.children.forEach(u)};u(i);const m=[],f=new Map,g=new Set,b=new Set;let x=0,y=0;const O=($,S,A={})=>{const C=[...q("fib(n) 调用树","同一个 fib(2) 会被重复调用多次，这就是指数复杂度的来源")];return h.forEach(B=>{const P=B===S?"compare":b.has(B.id)?"active":g.has(B.id)?"done":"idle";C.push($e(B.x,B.y,`f(${B.k})`,{r:Math.max(17,22-B.depth),state:P,size:10.5})),f.has(B.id)&&C.push(v(B.x,B.y+30,`= ${f.get(B.id)}`,{size:10,color:"green",align:"center",mono:!0})),B.children.forEach(k=>{C.push(N(B.x,B.y+20,k.x,k.y-20,{color:b.has(B.id)&&b.has(k.id)?"cyan":"line",width:1.2}))})}),C.push(j(40,486,`调用次数 ${x}`,{color:"amber",size:11}),j(180,486,`最大深度 ${y}`,{color:"violet",size:11}),j(330,486,A.label||"蓝色 = 正在执行",{color:"muted",size:11})),z($,C,{stats:{调用:x,深度:y},codeLine:A.codeLine})},L=$=>{x+=1,b.add($.id),y=Math.max(y,$.depth+1),m.push(O(`调用 fib(${$.k})，进入新的一层。参数入栈，等待子问题的结果。`,$,{codeLine:$.k<=1?[2,3]:[5]}));let S;if($.k<=1)return S=$.k,b.delete($.id),f.set($.id,S),g.add($.id),m.push(O(`命中终止条件：fib(${$.k}) 直接返回 ${S}。`,$,{codeLine:[3]})),S;const A=L($.children[0]),C=L($.children[1]);return S=A+C,b.delete($.id),f.set($.id,S),g.add($.id),m.push(O(`fib(${$.k}) = fib(${$.k-1}) + fib(${$.k-2}) = ${A} + ${C} = ${S}，返回上一层。`,$,{codeLine:[6]})),S};return m.push(O(`准备计算 fib(${e})。调用树会先一路向左，再回溯计算右子树。`,null,{codeLine:[1]})),L(i),m.push(O(`计算完成，fib(${e}) = ${f.get(i.id)}。总共发生了 ${x} 次调用，其中大量 fib(2)、fib(1) 被重复计算。加记忆化后每个状态只算一次，复杂度降为 O(n)。`,i,{codeLine:[1],label:"绿色 = 已返回"})),m},code:`def fib(n):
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
    return memo[n]`,note:"递归的空间复杂度取决于最大深度，不是调用总次数。fib(n) 的树有指数个节点，但深度只有 n。"},hanoi:{id:"hanoi",title:"汉诺塔：分治的拆分过程",desc:"n 个盘从 A 移到 C，借助 B。观察每次递归如何把「n−1 个盘」整体搬运。",inputs:[{key:"n",label:"盘数 n",type:"number",value:3,min:2,max:4}],build:({n})=>{const e=Math.max(2,Math.min(4,Number(n)||3)),t={A:[],B:[],C:[]};for(let c=e;c>=1;c-=1)t.A.push(c);const o=[];let i=0;const r={A:220,B:500,C:780},l=420,d=26,a=176,p=(c,h={})=>{const u=[...q("汉诺塔",`目标：把 ${e} 个盘从 A 移到 C，每次只能移一个且大盘不能压小盘`)];return["A","B","C"].forEach(m=>{const f=r[m];u.push(N(f,160,f,l,{color:"line",width:3})),u.push(N(f-110,l,f+110,l,{color:"line",width:4})),u.push(v(f,l+24,m,{size:14,color:h.from===m||h.to===m?"cyan":"muted",align:"center",mono:!0,bold:!0})),t[m].forEach((g,b)=>{const x=44+g/e*(a-44),y=l-(b+1)*d,O=h.disk===g;u.push(Z(f-x/2,y,x,d-4,{color:O?"cyan":"line",fill:O?"rgba(34,211,238,0.18)":m==="A"?"rgba(34,211,238,0.06)":m==="B"?"rgba(167,139,250,0.07)":"rgba(52,211,153,0.07)",radius:7})),u.push(v(f,y+(d-4)/2,g,{size:11,color:"text",align:"center",mono:!0,bold:!0}))})}),u.push(j(40,486,`移动次数 ${i}`,{color:"amber",size:11}),j(190,486,`理论最少 ${2**e-1} 次`,{color:"violet",size:11}),v(400,486,h.note||"递归：先移 n−1 个到辅助柱，再移最大盘，最后移回 n−1 个",{size:11,color:"muted"})),z(c,u,{stats:{盘数:e,移动:i},codeLine:h.codeLine})};o.push(p(`初始：${e} 个盘都在 A 上，从上到下由小到大。要把它们整体搬到 C。`,{codeLine:[1],note:"注意：最底下的盘最大，必须先把它上面的 n−1 个盘全部移走"}));const s=(c,h,u,m)=>{if(c===0)return;s(c-1,h,m,u);const f=t[h].pop();t[u].push(f),i+=1,o.push(p(`第 ${i} 步：把盘 ${f} 从 ${h} 移到 ${u}。`,{from:h,to:u,disk:f,codeLine:[5,6],note:c===1?"只剩一个盘，直接移动":`移完最大的盘 ${c} 后，还要把 ${c-1} 个盘从 ${m} 移到 ${u}`})),s(c-1,m,u,h)};return s(e,"A","C","B"),o.push(p(`完成！共移动 ${i} 次，恰好等于 2^${e} − 1 = ${2**e-1}。递推式 T(n)=2T(n−1)+1，解得 T(n)=2ⁿ−1。`,{codeLine:[7],note:"移动次数呈指数增长：n=64 时约 1.8×10^19 次，这就是传说中「世界末日」的由来"})),o},code:`def hanoi(n, from_peg, to_peg, via_peg):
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
     return n * f(n - 1)`,options:["3","6","9","1"],answer:1,explain:"f(3) = 3 × f(2) = 3 × 2 × f(1) = 3 × 2 × 1 = 6，即 3 的阶乘。递归在 n ≤ 1 时终止。"}],resources:U("hello","visualgo","mit6006","zju","oi")};function _n(n){return n.map((e,t)=>({v:e,i:t,left:2*t+1<n.length?2*t+1:-1,right:2*t+2<n.length?2*t+2:-1,parent:t===0?-1:Math.floor((t-1)/2)}))}function tt(n,e={}){const t=vn(n,{y0:e.y0??105,dy:e.dy??72,r:e.r||20}),o=[];return t.forEach(i=>{const r=2*i.i+1,l=2*i.i+2;[r,l].forEach(d=>{d<t.length&&o.push(N(i.x,i.y+20,t[d].x,t[d].y-20,{color:e.edgeColor||"line",width:1.3}))})}),t.forEach(i=>{o.push($e(i.x,i.y,i.v,{r:e.r||20,state:e.stateOf?e.stateOf(i.i):"idle",size:12})),e.indexLabels&&o.push(v(i.x,i.y+32,i.i,{size:9,color:"muted",align:"center",mono:!0}))}),{els:o,nodes:t}}const Bn={id:"ch08",slug:"tree",num:8,title:"树与二叉树",subtitle:"层次结构、四种遍历，以及搜索树与堆两种秩序",level:4,minutes:95,tags:["408 必考","面试高频","递归"],lead:"树是算法里最重要的非线性结构：文件系统、DOM、数据库索引、编译器语法树都是树。二叉树又是树里最常考的一种。这一章先把「节点数、高度、完全二叉树编号」这些性质算清楚，再用动画走完前中后层四种遍历，最后落到二叉排序树与堆这两种「有秩序的树」。",goals:["用 n₀ = n₂ + 1 等性质做节点数计算","写出前 / 中 / 后 / 层序遍历，并说出各自用途","由「前序 + 中序」或「后序 + 中序」还原二叉树","手写 BST 插入 / 查找 / 删除，理解退化问题","说清堆的上浮下沉、建堆 O(n) 与堆排序流程"],blocks:[{type:"section",id:"s1",title:"树与二叉树的基本性质",html:`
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
`}],labs:{traversal:{id:"traversal",title:"四种遍历：访问顺序如何产生",desc:"切换前序 / 中序 / 后序 / 层序，观察每个节点被访问的时机与最终序列。",inputs:[{key:"order",label:"遍历方式",type:"select",value:"pre",options:[{value:"pre",label:"前序 根左右"},{value:"in",label:"中序 左根右"},{value:"post",label:"后序 左右根"},{value:"level",label:"层序 BFS"}]}],build:({order:n})=>{const e=[8,4,12,2,6,10,14],t=_n(e),o=[];if(n==="pre"){const p=s=>{s<0||s>=e.length||(o.push(s),p(t[s].left),p(t[s].right))};p(0)}else if(n==="in"){const p=s=>{s<0||s>=e.length||(p(t[s].left),o.push(s),p(t[s].right))};p(0)}else if(n==="post"){const p=s=>{s<0||s>=e.length||(p(t[s].left),p(t[s].right),o.push(s))};p(0)}else{const p=[0];for(;p.length;){const s=p.shift();o.push(s),t[s].left>=0&&p.push(t[s].left),t[s].right>=0&&p.push(t[s].right)}}const i={pre:"前序遍历",in:"中序遍历",post:"后序遍历",level:"层序遍历"},r=[],l=new Set;let d=-1;const a=(p,s)=>{const c=tt(e,{stateOf:f=>f===s?"compare":l.has(f)?"done":"idle",indexLabels:!0,y0:100,dy:70}),h=o.filter(f=>l.has(f)).map(f=>e[f]),u=D(Array.from({length:7},(f,g)=>g<h.length?h[g]:""),{y:372,w:50,h:44,gap:8,states:Array.from({length:7},(f,g)=>g<h.length?g===h.length-1?"active":"done":"ghost"),indexLabels:!1}),m=[...q(`${i[n]}`,n==="level"?"用队列逐层访问":"递归：决定根在三步中的位置"),...c.els,v(60,344,"访问序列",{size:11,color:"muted",mono:!0}),...u.els];return d>=0&&m.push(j(760,100,`上一个：${e[d]}`,{color:"green",size:11})),z(p,m,{stats:{已访问:h.length,当前:s>=0?e[s]:"-"}})};return r.push(a(`准备${i[n]}。${n==="pre"?"根最先访问。":n==="in"?"左子树全部访问完才访问根。":n==="post"?"两个子树都访问完才访问根。":"用队列按层推进。"}`,-1)),o.forEach((p,s)=>{l.add(p),d=p,r.push(a(`第 ${s+1} 步：访问 ${e[p]}${n==="level"?"（出队并访问，左右孩子入队）":""}。`,p))}),r.push(a(`遍历完成，序列为 [${o.map(p=>e[p]).join(", ")}]。${n==="in"?"中序结果恰好升序，因为这是一棵 BST。":""}`,-1)),r},code:`def preorder(root):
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
        if node.right: q.append(node.right)`,note:"前中后序只差「visit(root)」放在哪一行。层序必须用队列，用栈会变成深度优先。"},bst:{id:"bst",title:"二叉排序树：插入与查找路径",desc:"依次插入节点，观察每次比较如何决定向左还是向右，以及树的形态如何变化。",inputs:[{key:"nums",label:"插入序列",type:"text",value:"50, 30, 70, 20, 40, 60, 80",wide:!0}],randomize:()=>({nums:[40,20,60,10,30,50,70].sort(()=>Math.random()-.5).join(", ")}),build:({nums:n})=>{const e=R(n,8),t={v:e[0],left:null,right:null},o=[];let i=1,r=0;const l=a=>a?1+Math.max(l(a.left),l(a.right)):0,d=(a,p={})=>{const{map:s}=yn(t,{y0:110,dy:74,r:20}),c=[...q("二叉排序树","左子树 < 根 < 右子树，中序遍历得到升序")],h=u=>{if(!u)return;const m=s.get(u);[u.left,u.right].forEach(f=>{if(!f)return;const g=s.get(f);c.push(N(m.x,m.y+20,g.x,g.y-20,{color:"line",width:1.3}))}),h(u.left),h(u.right)};return h(t),[...s.entries()].forEach(([u,m])=>{const f=p.current===u,g=p.newNode===u;c.push($e(m.x,m.y,u.v,{r:20,state:g?"new":f?"compare":p.path?.includes(u)?"active":"idle",size:11.5}))}),c.push(j(40,486,`节点数 ${i}`,{color:"cyan",size:11}),j(160,486,`高度 ${l(t)}`,{color:"violet",size:11}),j(280,486,`比较 ${r} 次`,{color:"amber",size:11}),v(420,486,p.note||"小于当前节点走左，大于走右",{size:11,color:"muted"})),z(a,c,{stats:{节点:i,高度:l(t),比较:r}})};o.push(z("初始：只把第一个元素作为根节点。",[...q("二叉排序树","左子树 < 根 < 右子树，中序遍历得到升序"),$e(H/2,190,t.v,{r:21,state:"new",size:12}),j(40,486,"节点数 1",{color:"cyan",size:11})],{stats:{节点:1,高度:1}}));for(let a=1;a<e.length;a+=1){const p=e[a];let s=t;const c=[];for(;;)if(r+=1,c.push(s),o.push(d(`插入 ${p}：与 ${s.v} 比较，${p<s.v?"更小，走左子树":"更大，走右子树"}。`,{current:s,path:[...c],note:`比较 ${p} 与 ${s.v}`})),p<s.v){if(!s.left){s.left={v:p,left:null,right:null};const h=s.left;i+=1,o.push(d(`左孩子为空，把 ${p} 挂在这里，成为新的叶子节点。`,{newNode:h,path:[...c]}));break}s=s.left}else if(p>s.v){if(!s.right){s.right={v:p,left:null,right:null};const h=s.right;i+=1,o.push(d(`右孩子为空，把 ${p} 挂在这里，成为新的叶子节点。`,{newNode:h,path:[...c]}));break}s=s.right}else{o.push(d(`${p} 已存在，BST 通常不插入重复值，跳过。`,{current:s,path:[...c]}));break}}return o.push(d(`插入完成。当前高度 ${l(t)}，平均查找长度约为 O(log n)；若插入序列有序，树会退化成链，查找变为 O(n)。`,{note:"平衡树（AVL / 红黑树）通过旋转避免退化"})),o},code:`class TreeNode:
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
    return False`,note:"插入的节点一定成为叶子。BST 的查找路径与插入路径完全一致，比较次数就是路径长度。"},heap:{id:"heap",title:"小根堆：插入与上浮",desc:"依次插入元素，新元素放在数组末尾，然后与父节点比较、上浮到正确位置。",inputs:[{key:"nums",label:"插入序列",type:"text",value:"5, 3, 8, 1, 9, 2, 7",wide:!0}],randomize:()=>({nums:Array.from({length:7},()=>1+Math.floor(Math.random()*20)).join(", ")}),build:({nums:n})=>{const e=R(n,10),t=[],o=[];let i=0;const r=(l,d={})=>{const a=tt(t,{stateOf:c=>c===d.current?"compare":d.swap?.includes(c)?"active":d.newIndex===c?"new":"idle",y0:96,dy:66,r:19,indexLabels:!0}),p=D(t,{y:372,w:46,h:40,gap:6,states:t.map((c,h)=>h===d.current?"compare":d.swap?.includes(h)?"active":d.newIndex===h?"new":"idle"),indexLabels:!1}),s=[...q("小根堆 · sift-up","完全二叉树 + 父节点不大于子节点"),...a.els,v(60,344,"数组存储",{size:11,color:"muted",mono:!0}),...p.els,j(40,486,`元素 ${t.length}`,{color:"cyan",size:11}),j(160,486,`比较 ${i} 次`,{color:"amber",size:11}),v(300,486,d.note||"父 = (i−1)//2，左 = 2i+1，右 = 2i+2",{size:11,color:"muted"})];return z(l,s,{stats:{大小:t.length,比较:i}})};return o.push(z("准备一个空堆。依次插入元素，每次插入后都通过上浮恢复堆序。",[...q("小根堆 · sift-up","完全二叉树 + 父节点不大于子节点"),v(60,300,"空堆",{size:14,color:"muted",align:"center"})],{stats:{大小:0}})),e.forEach(l=>{t.push(l);let d=t.length-1;for(o.push(r(`插入 ${l}：先放到数组末尾（下标 ${d}），此时可能违反堆序。`,{newIndex:d,note:`${l} 暂时放在末尾`}));d>0;){const a=Math.floor((d-1)/2);if(i+=1,o.push(r(`比较 ${t[d]} 与父节点 ${t[a]}（下标 ${a}）。`,{current:d,swap:[d,a],note:t[d]<t[a]?"子小于父，违反小根堆，需要交换":"子不小于父，堆序满足，停止"})),t[d]>=t[a])break;[t[d],t[a]]=[t[a],t[d]],o.push(r(`交换 ${t[a]} 与 ${t[d]}，${l} 上浮到下标 ${a}。`,{current:a,swap:[d,a]})),d=a}o.push(r(`插入 ${l} 完成，堆序恢复。`,{newIndex:d}))}),o.push(r(`全部插入完成。数组 [${t.join(", ")}] 满足：每个父节点都 ≤ 它的孩子。堆顶 ${t[0]} 就是最小值。`,{note:"取最小值 O(1)，插入/删除 O(log n)"})),o},code:`def heap_push(heap, x):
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
  1   3`,options:["4 2 1 3 6","1 2 3 4 6","1 3 2 6 4","4 2 6 1 3"],answer:1,explain:"中序是「左 → 根 → 右」：先访问左子树得到 1、2、3，再访问根 4，最后访问右子树 6，序列为 1 2 3 4 6。"}],resources:U("hello","visualgo","usfca","zju","oi")},Q=[{id:"A",x:120,y:175},{id:"B",x:270,y:105},{id:"C",x:270,y:280},{id:"D",x:420,y:190},{id:"E",x:565,y:105},{id:"F",x:565,y:290},{id:"G",x:690,y:190}],Fe=[["A","B",4],["A","C",2],["B","C",1],["B","D",5],["C","D",8],["C","E",10],["D","E",2],["D","F",6],["E","F",3],["E","G",4],["F","G",2]];function nt(n={}){const e=[],t=new Map(Q.map(i=>[i.id,i])),o=n.highlightEdges||[];return Fe.forEach(([i,r,l])=>{const d=t.get(i),a=t.get(r),p=a.x-d.x,s=a.y-d.y,c=Math.hypot(p,s)||1,h=o.some(([u,m])=>u===i&&m===r||u===r&&m===i);e.push(N(d.x+p/c*22,d.y+s/c*22,a.x-p/c*22,a.y-s/c*22,{color:h?"amber":"line",width:h?3:1.5})),n.weights!==!1&&e.push(v((d.x+a.x)/2,(d.y+a.y)/2-9,l,{size:11,color:h?"amber":"muted",align:"center",mono:!0}))}),Q.forEach(i=>{const r=n.stateOf?n.stateOf(i.id):"idle";e.push($e(i.x,i.y,i.id,{r:22,state:r,size:14})),n.labels?.[i.id]&&e.push(v(i.x,i.y-36,n.labels[i.id],{size:10,color:"cyan",align:"center",mono:!0}))}),{els:e,pos:t}}const En={id:"ch09",slug:"graph",num:9,title:"图",subtitle:"点与边的关系网：遍历、最短路、拓扑排序",level:5,minutes:95,tags:["408 必考","面试高频","BFS / DFS"],lead:"图是现实世界最通用的建模方式：社交关系、路线规划、依赖关系、状态转移，都是图。图难在「选择」——用矩阵还是邻接表、BFS 还是 DFS、Dijkstra 还是 Floyd。这一章用动画把 BFS / DFS 的扩展顺序和 Dijkstra 的松弛过程走一遍，帮你把手算题变成直觉。",goals:["根据稀疏 / 稠密选择邻接表或邻接矩阵，并算出空间","手写 BFS 与 DFS，说明它们分别适合什么问题","手工模拟 Dijkstra，写出每轮的 dist 与 prev","判断有向图是否有环，写出拓扑排序序列"],blocks:[{type:"section",id:"s1",title:"图的存储：矩阵与邻接表",html:`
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
`}],labs:{traverse:{id:"traverse",title:"BFS / DFS：扩展顺序对照",desc:"切换算法与起点，观察队列 / 栈的内容变化，以及节点被访问的先后顺序。",inputs:[{key:"alg",label:"算法",type:"select",value:"bfs",options:[{value:"bfs",label:"BFS 队列"},{value:"dfs",label:"DFS 栈"}]},{key:"start",label:"起点",type:"select",value:"A",options:["A","B","C","D","E","F","G"]}],build:({alg:n,start:e})=>{const t=Q.some(s=>s.id===e)?e:"A",o=new Map(Q.map(s=>[s.id,[]]));Fe.forEach(([s,c])=>{o.get(s).push(c),o.get(c).push(s)}),o.forEach(s=>s.sort());const i=[],r=new Set,l=[],d=[],a={},p=(s,c,h={})=>{const u=nt({weights:!1,stateOf:f=>f===c?"compare":r.has(f)?"done":d.includes(f)?"active":"idle",labels:a}),m=[...q(n==="bfs"?"BFS 广度优先":"DFS 深度优先",n==="bfs"?"队列：一层一层向外扩散":"栈：一条路走到黑"),...u.els,j(40,400,n==="bfs"?"队列（左出右进）":"栈（右进右出）",{color:"violet",size:11}),v(40,430,d.length?d.join("  "):"（空）",{size:13,color:"text",mono:!0}),j(40,466,`访问顺序：${l.length?l.join(" → "):"—"}`,{color:"green",size:11})];return z(s,m,{stats:{容器:d.length,已访问:r.size},codeLine:h.codeLine})};if(n==="bfs"){for(r.add(t),d.push(t),i.push(p(`BFS 从 ${t} 开始：先访问起点，并立即标记为已访问，然后入队。`,t,{codeLine:[2,3,4]}));d.length;){const s=d.shift();l.push(s),a[s]=`第 ${l.length} 个`,i.push(p(`出队 ${s}，访问它。接下来把 ${s} 所有未访问的邻居入队。`,s,{codeLine:[5,6]})),o.get(s).forEach(c=>{r.has(c)||(r.add(c),d.push(c),i.push(p(`邻居 ${c} 未访问：标记并入队。入队时就标记，避免重复入队。`,c,{codeLine:[7,8]})))})}i.push(p(`队列为空，BFS 结束。访问顺序：${l.join(" → ")}。每个点只入队一次，复杂度 O(V+E)。`,"",{codeLine:[9]}))}else{for(d.push(t),i.push(p(`DFS 从 ${t} 开始：把起点压栈。`,t,{codeLine:[2,3]}));d.length;){const s=d.pop();if(r.has(s)){i.push(p(`弹出 ${s}，它已被访问过，跳过。`,s,{codeLine:[5,6]}));continue}r.add(s),l.push(s),a[s]=`第 ${l.length} 个`,i.push(p(`弹出 ${s}，访问它。然后把未访问的邻居压栈（为了按字母顺序访问，逆序压栈）。`,s,{codeLine:[7,8]})),[...o.get(s).filter(h=>!r.has(h))].reverse().forEach(h=>{d.push(h),i.push(p(`把邻居 ${h} 压栈。下一次会先弹出栈顶元素。`,h,{codeLine:[9]}))})}i.push(p(`栈为空，DFS 结束。访问顺序：${l.join(" → ")}。复杂度 O(V+E)。`,"",{codeLine:[10]}))}return i},code:`def bfs(graph, start):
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
    return order`,note:"BFS 的访问标记必须在入队时完成；DFS 用迭代时，出栈后要再判一次是否访问过。"},dijkstra:{id:"dijkstra",title:"Dijkstra：逐轮松弛",desc:"每轮选出 dist 最小的未确定节点，松弛它的邻居。观察 dist 与 prev 如何更新。",inputs:[{key:"start",label:"起点",type:"select",value:"A",options:["A","B","C","D","E","F","G"]}],build:({start:n})=>{const e=Q.some(s=>s.id===n)?n:"A",t=new Map(Q.map(s=>[s.id,[]]));Fe.forEach(([s,c,h])=>{t.get(s).push([c,h]),t.get(c).push([s,h])}),t.forEach(s=>s.sort((c,h)=>c[0].localeCompare(h[0])));const o=Object.fromEntries(Q.map(s=>[s.id,1/0])),i=Object.fromEntries(Q.map(s=>[s.id,null])),r=new Set;o[e]=0;const l=[];let d=0;const a=(s,c,h={})=>{const u=nt({stateOf:b=>b===c?"compare":r.has(b)?"done":o[b]<1/0?"active":"idle",highlightEdges:h.edges||[],labels:Object.fromEntries(Q.map(b=>[b.id,o[b.id]===1/0?"∞":String(o[b.id])]))}),m=730,f=92,g=[...q("Dijkstra 最短路",`起点 ${e}，每轮确定一个 dist 最小的点`),...u.els,j(m,f-12,"dist / prev",{color:"cyan",size:10.5})];return Q.forEach((b,x)=>{const y=f+14+x*30,O=r.has(b.id);g.push(Z(m,y,250,26,{color:O?"green":b.id===c?"cyan":"line",fill:O?"rgba(52,211,153,0.1)":b.id===c?"rgba(34,211,238,0.1)":void 0,radius:5}),v(m+12,y+13,b.id,{size:12,color:"text",mono:!0,bold:!0}),v(m+50,y+13,o[b.id]===1/0?"∞":o[b.id],{size:12,color:o[b.id]===1/0?"muted":"cyan",mono:!0}),v(m+110,y+13,i[b.id]?`prev=${i[b.id]}`:"—",{size:10.5,color:"muted",mono:!0}),v(m+196,y+13,O?"已确定":"候选",{size:9.5,color:O?"green":"muted",mono:!0}))}),g.push(j(40,486,`已确定 ${r.size}/${Q.length}`,{color:"green",size:11}),j(200,486,`松弛 ${d} 次`,{color:"amber",size:11}),v(360,486,h.note||"红色边：本轮正在尝试松弛",{size:11,color:"muted"})),z(s,g,{stats:{已确定:r.size,松弛:d}})};l.push(a(`初始化：dist[${e}] = 0，其余为 ∞。已确定集合为空。`,null,{note:"dist 表示从起点到该点的当前最短估计"}));for(let s=0;s<Q.length;s+=1){let c=null,h=1/0;if(Q.forEach(u=>{!r.has(u.id)&&o[u.id]<h&&(h=o[u.id],c=u.id)}),c===null){l.push(a("剩下的点 dist 都是 ∞，说明从起点不可达，结束。",null));break}l.push(a(`选出未确定点中 dist 最小的 ${c}（dist = ${o[c]}），它的最短路就此确定。`,c,{note:"非负权保证：之后不可能有更短的路径到达它"})),r.add(c);for(const[u,m]of t.get(c)){if(r.has(u))continue;const f=o[c]+m;l.push(a(`尝试松弛 ${c} → ${u}：dist[${c}] + ${m} = ${f}，当前 dist[${u}] = ${o[u]===1/0?"∞":o[u]}。`,c,{edges:[[c,u]],note:f<o[u]?"更短，更新 dist 与 prev":"不更短，保持不变"})),f<o[u]&&(o[u]=f,i[u]=c,d+=1,l.push(a(`更新 dist[${u}] = ${f}，prev[${u}] = ${c}。`,c,{edges:[[c,u]]})))}}const p=Q.map(s=>{if(o[s.id]===1/0)return`${s.id}: 不可达`;const c=[];let h=s.id;for(;h;)c.unshift(h),h=i[h];return`${s.id}: ${o[s.id]}（${c.join("→")}）`});return l.push(a(`全部确定完成。最短路结果：${p.join("；")}。时间复杂度 O(V²)（朴素实现）。`,null,{note:"若图有负权边，Dijkstra 不再正确"})),l},code:`import heapq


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
}`}],complexity:{title:"图算法复杂度",rows:[["BFS / DFS（邻接表）","O(V+E)","O(V+E)","O(V)","需 visited 数组"],["BFS / DFS（邻接矩阵）","O(V²)","O(V²)","O(V)","每点扫一行"],["Dijkstra（朴素）","O(V²)","O(V²)","O(V)","适合稠密图"],["Dijkstra（优先队列）","O((V+E) log V)","O((V+E) log V)","O(V+E)","适合稀疏图"],["Floyd","O(V³)","O(V³)","O(V²)","可负权，不可负环"],["拓扑排序","O(V+E)","O(V+E)","O(V)","结果可能不唯一"],["Kruskal","O(E log E)","O(E log E)","O(V)","并查集判环"]]},exam:{points:["邻接矩阵与邻接表的空间、适用场景、度计算。","BFS / DFS 的访问序列与复杂度。","Dijkstra 每轮的 dist / prev / 已确定集合。","拓扑排序序列是否合法、是否有环。","Prim / Kruskal 选边顺序与最小生成树权值。","关键路径的 ve / vl 计算。"],pitfalls:["BFS 标记时机错误导致重复入队。","Dijkstra 用在有负权的图上。","把拓扑排序结果不唯一当成错误。","混淆连通图与强连通图。"]},interview:{points:["图题先问清楚是有向 / 无向、是否带权、是否可能有环。","网格题本质是图：上下左右是边，用 BFS / DFS + visited。","拓扑排序是「依赖关系」类问题的标准解法。","Dijkstra 用优先队列，Bellman-Ford 可判负环。"],problems:[{name:"岛屿数量",diff:"中等",url:"https://leetcode.cn/problems/number-of-islands/"},{name:"课程表",diff:"中等",url:"https://leetcode.cn/problems/course-schedule/"},{name:"课程表 II",diff:"中等",url:"https://leetcode.cn/problems/course-schedule-ii/"},{name:"网络延迟时间",diff:"中等",url:"https://leetcode.cn/problems/network-delay-time/"},{name:"单词接龙",diff:"困难",url:"https://leetcode.cn/problems/word-ladder/"}]},quiz:[{type:"concept",q:"n 个顶点的无向连通图至少有多少条边？",options:["n","n−1","n(n−1)/2","2n"],answer:1,explain:"连通图的极小连通子图是生成树，有 n−1 条边。少于 n−1 条一定不连通。"},{type:"concept",q:"稀疏图更适合用哪种存储方式？",options:["邻接矩阵","邻接表","完全二叉树","哈希表"],answer:1,explain:"邻接表空间 O(V+E)，稀疏图 E 远小于 V²，能省大量空间；邻接矩阵固定 O(V²)。"},{type:"concept",q:"BFS 使用什么数据结构？",options:["栈","队列","堆","并查集"],answer:1,explain:"BFS 按层扩展，需要先进先出，用队列。DFS 用栈或递归。"},{type:"concept",q:"Dijkstra 算法不能处理哪种图？",options:["有向图","无向图","带负权边的图","稠密图"],answer:2,explain:"Dijkstra 依赖「当前 dist 最小的点已确定」这一性质，负权边会破坏它。负权图要用 Bellman-Ford / SPFA。"},{type:"concept",q:"拓扑排序的结果？",options:["唯一","可能不唯一","一定按字典序","与入度无关"],answer:1,explain:"同一层有多个入度为 0 的节点时，选择顺序不同会得到不同的合法拓扑序列。"},{type:"concept",q:"判断有向图是否有环，可以用？",options:["BFS 染色","拓扑排序后检查节点数","Prim 算法","Floyd 算法"],answer:1,explain:"Kahn 拓扑排序若最终结果少于 V 个节点，说明剩下的节点互相依赖，存在环。"},{type:"concept",q:"Kruskal 算法适合什么图？",options:["稠密图","稀疏图","有负权的图","有环的图"],answer:1,explain:"Kruskal 复杂度 O(E log E)，边少时更快。稠密图用 Prim 的 O(V²) 更合适。"},{type:"trace",q:"无向图有 10 条边，所有顶点度数之和是？",options:["10","15","20","25"],answer:2,explain:"无向图中每条边贡献 2 个度，Σdeg = 2E = 20。"},{type:"concept",q:"BFS 能求无权图最短路，是因为？",options:["它用栈","按层扩展，第一次到达即最短","它会排序","它用并查集"],answer:1,explain:"BFS 按距离起点的层数扩展，第一次访问某个点时走的就是最少边数路径。"},{type:"concept",q:"Dijkstra 朴素实现的时间复杂度是？",options:["O(V)","O(V+E)","O(V²)","O(V³)"],answer:2,explain:"每轮线性扫描找最小 dist，共 V 轮，每轮 O(V)，总计 O(V²)。用优先队列可优化到 O((V+E) log V)。"},{type:"code",q:"有向图边为 A→B、A→C、B→D、C→E。从 A 出发做 BFS，可能的访问顺序是？",options:["A B C D E","A B D C E","A D B C E","A E C B D"],answer:0,explain:"BFS 按层扩展：第 1 层 A，第 2 层 B、C，第 3 层 D、E。A B C D E 是合法顺序；同层顺序取决于邻居入队顺序。"}],resources:U("hello","visualgo","oi","mit6006","zju")},An={id:"ch10",slug:"dp",num:10,title:"动态规划",subtitle:"把重复的子问题存起来：状态、转移、边界、顺序",level:5,minutes:100,tags:["面试高频","408 算法设计","状态转移"],lead:"动态规划是面试的分水岭，也是 408 算法设计题的拔高内容。它不神秘：先写递归，发现大量重复子问题，就把结果存进表里；再把「自顶向下」改成「自底向上」。难点在于定义状态和写对转移方程。这一章用爬楼梯和 0-1 背包两张表，把「填表」的过程完整走一遍。",goals:["识别一个问题是否具备重叠子问题与最优子结构","用「状态定义 + 转移方程 + 边界 + 遍历顺序」四步法设计 DP","手写爬楼梯、0-1 背包、LIS 的状态与转移","解释 0-1 背包一维数组为什么必须倒序遍历"],blocks:[{type:"section",id:"s1",title:"从递归到 DP：四步法",html:`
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
`}],labs:{stairs:{id:"stairs",title:"爬楼梯：从递归到填表",desc:"dp[i] 只依赖前两项。观察表格如何从左到右填满，以及重复计算如何被消除。",inputs:[{key:"n",label:"台阶数 n",type:"number",value:8,min:2,max:12}],build:({n})=>{const e=Math.max(2,Math.min(12,Number(n)||8)),t=new Array(e+1).fill(0);t[1]=1,t[2]=2;const o=[];let i=2;const r=(d,a={})=>{const p=Array.from({length:e+1},(h,u)=>u===0?0:u<=i?t[u]:""),s=D(p,{y:220,w:54,h:54,gap:8,states:p.map((h,u)=>u===a.current?"active":u===a.a||u===a.b?"compare":u<=i?"done":"ghost"),indexLabels:!0}),c=[...q("爬楼梯 · 一维 DP","dp[i] = dp[i−1] + dp[i−2]，每次可以走 1 阶或 2 阶"),...s.els,v(s.startX,s.y+s.h+62,"dp[i] 表示爬到第 i 阶的方案数",{size:11.5,color:"muted"}),v(s.startX,s.y+s.h+92,a.note||"边界：dp[1] = 1，dp[2] = 2",{size:12,color:"amber",mono:!0})];return a.current&&c.push(Z(s.cellX(a.current)-3,s.y-3,s.w+6,s.h+6,{color:"cyan",radius:11,dashed:!0}),j(s.centerX(a.current),s.y-40,`dp[${a.current}] = ${t[a.current]}`,{color:"cyan",align:"center"})),z(d,c,{stats:{i:a.current??"-",方案数:a.current?t[a.current]:"-"},codeLine:a.codeLine})},l=Array.from({length:e+1},(d,a)=>a<=2?t[a]:"");o.push(z("先确定边界：dp[1] = 1（走 1 阶），dp[2] = 2（1+1 或 2）。",[...q("爬楼梯 · 一维 DP","dp[i] = dp[i−1] + dp[i−2]"),...D(l,{y:220,w:54,h:54,gap:8,states:l.map((d,a)=>a<=2?"done":"ghost")}).els,v(120,320,"dp[1] = 1，dp[2] = 2",{size:12,color:"amber",mono:!0})],{stats:{n:e,已填:2},codeLine:[2,3]}));for(let d=3;d<=e;d+=1)t[d]=t[d-1]+t[d-2],i=d,o.push(r(`计算 dp[${d}]：它等于 dp[${d-1}] + dp[${d-2}] = ${t[d-1]} + ${t[d-2]} = ${t[d]}。`,{current:d,a:d-1,b:d-2,codeLine:[5],note:"只用到前两项，不需要保存整张表 → 可以滚动成两个变量"}));return o.push(r(`填表完成，dp[${e}] = ${t[e]}。时间 O(n)，空间 O(n)；滚动数组可优化到 O(1)。`,{current:e,codeLine:[6],note:"若用朴素递归，同样的问题会被重复计算成 O(2^n)"})),o},code:`def climb_stairs(n):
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
    return b`,note:"状态定义决定了转移方程。这里 dp[i] 是「到达第 i 阶的方案数」，不是「迈出第 i 步的方案数」。"},knapsack:{id:"knapsack",title:"0-1 背包：二维表格逐格填充",desc:"每格比较「不选」与「选」两种方案，填充完整张表，再回溯出选了哪些物品。",inputs:[{key:"weights",label:"重量",type:"text",value:"2, 3, 4, 5",wide:!0},{key:"values",label:"价值",type:"text",value:"3, 4, 5, 8",wide:!0},{key:"cap",label:"容量 C",type:"number",value:8,min:2,max:8}],build:({weights:n,values:e,cap:t})=>{const o=R(n,4),i=R(e,4),r=Math.min(o.length,i.length),l=Math.max(2,Math.min(8,Number(t)||8)),d=Array.from({length:r+1},()=>new Array(l+1).fill(0)),a=[];let p=0;const s=()=>d.map(f=>f.map(g=>g)),c=(f,g={})=>{const b=d.map(y=>y.map(()=>"idle"));g.sources&&g.sources.forEach(([y,O])=>{b[y][O]="compare"}),g.current&&(b[g.current[0]][g.current[1]]="active"),g.path&&g.path.forEach(([y,O])=>{b[y][O]="found"});const x=[...q("0-1 背包",`容量 ${l}，物品 ${r} 件；dp[i][c] = 前 i 件在容量 c 下的最大价值`),...wn(s(),{x:150,y:96,cw:54,ch:38,colHeaders:Array.from({length:l+1},(y,O)=>O),rowHeaders:Array.from({length:r+1},(y,O)=>O===0?"∅":`w${O}=${o[O-1]}`),states:b,size:11.5}),j(700,110,`当前最大值 ${p}`,{color:"green",size:11}),v(700,146,g.note||"dp[i][c] = max(不选, 选)",{size:11.5,color:"muted",mono:!0}),v(700,176,g.formula||"",{size:11,color:"amber",mono:!0})];return g.selected?.length&&x.push(j(700,212,"已选物品",{color:"cyan",size:10.5}),v(700,240,g.selected.join("  "),{size:11.5,color:"text",mono:!0})),x.push(v(150,470,`物品：重量 [${o.join(", ")}]  价值 [${i.join(", ")}]`,{size:11,color:"muted",mono:!0})),z(f,x,{stats:{i:g.current?g.current[0]:"-",c:g.current?g.current[1]:"-",最大值:p},codeLine:g.codeLine})};a.push(c("第 0 行表示「没有物品」，所有容量下价值都是 0。从第 1 件物品开始逐行填充。",{note:"每一格只依赖「上一行同列」与「上一行左侧某列」",codeLine:[1,2]}));for(let f=1;f<=r;f+=1)for(let g=0;g<=l;g+=1){const b=d[f-1][g];if(o[f-1]<=g){const x=d[f-1][g-o[f-1]]+i[f-1];d[f][g]=Math.max(b,x),p=Math.max(p,d[f][g]),a.push(c(`物品 ${f}（w=${o[f-1]}, v=${i[f-1]}），容量 ${g}：不选 = ${b}，选 = dp[${f-1}][${g-o[f-1]}] + ${i[f-1]} = ${x}，取较大者 ${d[f][g]}。`,{sources:[[f-1,g],[f-1,g-o[f-1]]],current:[f,g],formula:`dp[${f}][${g}] = max(${b}, ${x}) = ${d[f][g]}`,codeLine:[5,6]}))}else d[f][g]=b,p=Math.max(p,d[f][g]),a.push(c(`物品 ${f} 重 ${o[f-1]} > 容量 ${g}，装不下，只能不选：dp[${f}][${g}] = ${b}。`,{sources:[[f-1,g]],current:[f,g],formula:`dp[${f}][${g}] = dp[${f-1}][${g}] = ${b}`,codeLine:[3,4]}))}a.push(c(`表格填完，答案是 dp[${r}][${l}] = ${d[r][l]}。时间 O(nC) = O(${r}×${l})，空间 O(nC)。`,{current:[r,l],note:"注意：这里求的是「最大价值」，不是方案数",codeLine:[8]}));const h=[],u=[];let m=l;for(let f=r;f>=1&&(u.push([f,m]),!(d[f][m]!==d[f-1][m]&&(h.push(`物品${f}(w${o[f-1]},v${i[f-1]})`),a.push(c(`回溯：dp[${f}][${m}] = ${d[f][m]} ≠ dp[${f-1}][${m}] = ${d[f-1][m]}，说明物品 ${f} 被选中，容量减去 ${o[f-1]} 变为 ${m-o[f-1]}。`,{current:[f,m],path:[...u],selected:[...h],note:"回溯是判断「选没选」的标准方法",codeLine:[10,11,12]})),m-=o[f-1],m<0)));f-=1);return a.push(c(`回溯完成：选中 ${h.length?h.join("、"):"无"}，总价值 ${d[r][l]}。`,{path:u,selected:h,note:"一维优化时容量必须倒序遍历，否则同一物品会被重复选",codeLine:[13]})),a},code:`def knapsack_2d(weights, values, capacity):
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
     dp[i] = dp[i - 1] + i`,options:["4","6","10","15"],answer:2,explain:"dp[2] = dp[1] + 2 = 3；dp[3] = 3 + 3 = 6；dp[4] = 6 + 4 = 10。注意循环范围是 2 到 4。"}],resources:U("hello","oi","leetcode150","leetcode75","mit6006")},fe=n=>String(n||"").replace(/[\s,]/g,"");function De(n){const e=n.length,t=new Array(e).fill(0);let o=0;for(let i=1;i<e;i+=1){for(;o>0&&n[i]!==n[o];)o=t[o-1];n[i]===n[o]&&(o+=1),t[i]=o}return t}function Ie(n){const e=De(n),t=new Array(n.length).fill(0);t[0]=0;for(let o=1;o<n.length;o+=1)t[o]=e[o-1]+1;return t}function Tn(n){const e=Ie(n),t=new Array(n.length).fill(0);t[0]=0;for(let o=1;o<n.length;o+=1){const i=e[o]-1;i>=0&&n[o]===n[i]?t[o]=t[i]:t[o]=e[o]}return t}const Cn={id:"ch11",slug:"string",num:11,title:"串与模式匹配",subtitle:"KMP 不是玄学：next 数组就是「已经匹配的那一段里，最长公共前后缀有多长」",level:3,minutes:65,tags:["教材覆盖","串","面试低频"],lead:"408 统考大纲没有单列「串」，但王道、严蔚敏两本教材都把它作为独立一章，KMP 与 next 数组是必讲内容——真题里直接考 next 手算的频率不高，可一旦出现就是纯记忆分；自命题院校和复试反而常考。这一章用三个动画把「为什么能跳」「跳到哪」算给你看，并同时给出王道（下标从 1，next[1]=0）和 0-based 前缀函数两种写法，考试和刷题两不误。",goals:["说清串的三种存储结构（定长顺序 / 堆分配 / 块链）各自的特点","手算任意模式串的 next 与 nextval 数组，两种下标约定都能对上","解释 KMP 为什么能把朴素匹配的 O(n·m) 降到 O(n+m)","看到失配时能立刻说出主串指针不回退、模式串指针跳到哪"],blocks:[{type:"section",id:"s1",title:"串是什么：它是「线性表的特例」，但存储方式另有讲究",html:`
<p>串（string）是零个或多个字符组成的有限序列。逻辑上它就是元素为字符的线性表，所以顺序存储、链式存储都能用；但串的操作单位往往是「一整段子串」，判断相等、取子串、拼接都按块来做，于是存储结构上多出几种专门设计。</p>
<div class="callout"><b>先说清楚考试定位：</b>408 统考大纲的数据结构部分只列了线性表、栈队列和数组、树与二叉树、图、查找、排序六块，<strong>没有单列「串」</strong>。但王道教材第 4 章就是串，部分院校自命题会考 next 数组。所以这一章按「教材必学、统考低频、自命题可能考」来对待——next 手算是纯记忆题，学会一次终身受用。</div>
<div class="table-wrap">
  <table>
    <thead><tr><th>存储结构</th><th>怎么存</th><th>优缺点</th></tr></thead>
    <tbody>
      <tr><td><strong>定长顺序存储</strong></td><td>一个 <code>char[MAXLEN]</code>，下标 0 存长度或用 <code>\\0</code> 结尾</td><td>最简单；长度固定，超长会被截断（408 常考「截断」）</td></tr>
      <tr><td><strong>堆分配存储</strong></td><td><code>malloc</code> 一块连续空间 + 记录长度，如 C++ 的 <code>std::string</code></td><td>长度可变，实际工程主流；需要手动管理内存</td></tr>
      <tr><td><strong>块链存储</strong></td><td>每个结点存若干个字符（如 4 个）+ 一个 next 指针</td><td>插入删除方便；<strong>存储密度低</strong>，指针本身占空间</td></tr>
    </tbody>
  </table>
</div>
<div class="callout exam"><b>408 考法：</b>「块链存储的存储密度」是选择题常客——结点存 4 个字符、1 个指针（4 字节）时，存储密度只有 4/(4+4)=50%，比顺序存储低。另外「串的长度」按字符个数算，不含结尾标记。</div>
<h3>几个必须分清的术语</h3>
<ul>
  <li><strong>子串</strong>：串中任意连续字符组成的子序列，<strong>必须连续</strong>；子序列可以不连续。</li>
  <li><strong>空串</strong>：长度为 0 的串，记作 <code>''</code>；<strong>空格串</strong>：由一个或多个空格组成，长度不为 0。两者不同。</li>
  <li><strong>串相等</strong>：长度相同且对应位置字符全相同。</li>
  <li><strong>模式匹配</strong>：在主串（目标串）S 中找模式串 P 第一次出现的位置，找不到返回 0。</li>
</ul>
<p>后面整章都在解决最后一个问题。先记住一个数：如果主串长 n、模式串长 m，朴素做法最坏要比较 <code>m × (n − m + 1)</code> 次——这就是 KMP 要打败的东西。</p>
`},{type:"lab",id:"naive"},{type:"section",id:"s2",title:"朴素匹配：每次失配都把主串指针拨回去重来",html:`
<p>朴素（BF，Brute Force）算法的逻辑很直白：把模式串对齐到主串的第 0 位，逐位比较；一旦失配，主串指针退回本次比较的起点后一位，模式串指针归零，重新对齐再比。</p>
<pre><code>for (i = 0; i &lt;= n - m; i++)        // 枚举对齐位置
    for (j = 0; j &lt; m; j++)         // 逐位比较
        if (S[i + j] != P[j]) break;
    if (j == m) return i;           // 全部匹配
return -1;</code></pre>
<p>问题出在<strong>回退</strong>：主串里已经比较过的字符，下一轮又要重新比一遍。最坏情况是主串 <code>aaaa...ab</code>、模式串 <code>aaab</code>，每一轮都要比到最后一个字符才发现不对，于是复杂度是 <code>O(n·m)</code>。</p>
<div class="callout warn"><b>易错：</b>朴素匹配的「最坏比较次数」是 <code>m·(n−m+1)</code>，不是 <code>m·n</code>。对齐位置只有 <code>n−m+1</code> 个，这个细节 408 选择题会抠。</div>
<h3>能不能不回退？</h3>
<p>关键观察：失配之前，主串和模式串的那一段是<strong>完全一样</strong>的。也就是说，模式串自己已经「告诉」了我们那一段内容长什么样。既然如此，主串指针根本不需要退——只要把模式串往后挪到一个「已经匹配过的部分还能继续用」的位置就行。这个位置，就是 next 数组。</p>
`},{type:"lab",id:"kmp"},{type:"section",id:"s3",title:"KMP 的核心：失配后模式串该挪到哪",html:`
<p>设定：主串指针 <code>i</code> 指向当前比较位，模式串指针 <code>j</code>。当 <code>S[i] ≠ P[j]</code> 失配时，我们已经知道 <code>S[i−j .. i−1] == P[0 .. j−1]</code>。</p>
<p>现在要找一个新的 <code>j'</code>，使得 <code>P[0 .. j'−1]</code> 恰好等于 <code>S[i−j' .. i−1]</code>，这样 <code>i</code> 不用动就能接着比。而 <code>S[i−j' .. i−1]</code> 又等于 <code>P[j−j' .. j−1]</code>（因为这段本来就和模式串相同）。于是问题变成：</p>
<div class="callout"><b>找最长的 j'：</b>使 <code>P[0 .. j'−1] == P[j−j' .. j−1]</code>——也就是 <strong>P[0..j−1] 的最长公共前后缀</strong>（真前缀与真后缀相等且最长）。这个长度就是新的 <code>j'</code>，记作 <code>next[j]</code>。</div>
<p>一句话：<strong>next[j] 的含义是「失配在位置 j 时，模式串应该跳到下标几继续比较」</strong>。它只跟模式串自己有关，跟主串无关，所以可以预处理一次、反复使用。</p>
<h3>两种下标约定，考场上要看清</h3>
<div class="table-wrap">
  <table>
    <thead><tr><th>约定</th><th>定义</th><th>next[第一个字符]</th><th>常见出处</th></tr></thead>
    <tbody>
      <tr><td>0-based 前缀函数 <code>pi</code></td><td><code>pi[i]</code> = P[0..i] 的最长公共前后缀长度</td><td><code>pi[0] = 0</code></td><td>LeetCode、竞赛、几乎所有现代实现</td></tr>
      <tr><td>408 教材式 <code>next</code></td><td><code>next[j]</code> = 失配于第 j 个字符（从 1 数）时跳到的位置</td><td><code>next[1] = 0</code></td><td>王道《数据结构》、严蔚敏教材</td></tr>
    </tbody>
  </table>
</div>
<p>两者只差一个「右移 + 加 1」：<code>next[j+1] = pi[j] + 1</code>。做题时先在心里算出 pi，再平移，比硬背规则可靠得多。</p>
<div class="callout exam"><b>408 手算流程（next）：</b>①<code>next[1] = 0</code>；②对第 j 个字符，看它前面那段 <code>P[1..j−1]</code> 的最长公共前后缀长度 k；③<code>next[j] = k + 1</code>。注意是「前面那段」，不含当前位置的字符。</div>
`},{type:"lab",id:"next"},{type:"section",id:"s4",title:"nextval：把「跳了还是同一个字符」的多余跳转压掉",html:`
<p>next 数组有个瑕疵。假设模式串是 <code>aaaab</code>，失配时 next 让 j 从 5 跳到 4，可 <code>P[4]</code> 还是 <code>'a'</code>，跟刚才失配的那个字符一模一样，必然再失配一次，白跳。</p>
<p>nextval 的修正规则：<strong>如果跳过去之后的字符和当前字符相同，就继续往前跳，直到不同为止</strong>。写成递推：</p>
<pre><code>nextval[1] = 0;
for (j = 2; j &lt;= m; j++)
    if (P[j] == P[next[j]]) nextval[j] = nextval[next[j]];
    else                    nextval[j] = next[j];</code></pre>
<div class="table-wrap">
  <table>
    <thead><tr><th>模式串</th><th>next（1-based）</th><th>nextval</th><th>省掉的比较</th></tr></thead>
    <tbody>
      <tr><td><code>ababaa</code></td><td>0 1 1 2 3 4</td><td>0 1 0 1 0 4</td><td>失配于第 3/5 位时不再原地打转</td></tr>
      <tr><td><code>aaaab</code></td><td>0 1 2 3 4</td><td>0 0 0 0 4</td><td>连跳三次压成一次</td></tr>
    </tbody>
  </table>
</div>
<div class="callout warn"><b>最容易错的一步：</b>比较的是 <code>P[j]</code> 与 <code>P[next[j]]</code>——<strong>当前位置字符</strong>与<strong>跳转目标位置的字符</strong>。不是与 <code>P[j−1]</code> 比，也不是与前缀长度比。手算时把两行写出来逐格对，最稳。</div>
<h3>复杂度：为什么是 O(n+m) 而不是 O(n·m)</h3>
<ul>
  <li><strong>求 next / nextval</strong>：扫一遍模式串，<code>O(m)</code>，额外空间 <code>O(m)</code>。</li>
  <li><strong>匹配</strong>：主串指针 <code>i</code> 只增不减，最多走 n 步；<code>j</code> 的回退总次数也被 <code>i</code> 的推进「预付」了（均摊分析），合计 <code>O(n)</code>。总时间 <code>O(n+m)</code>。</li>
</ul>
<div class="callout"><b>面试里怎么讲：</b>「KMP 用 O(m) 的预处理，换掉了朴素算法里主串指针的回退。i 单调不减是关键——每次 j 回退消耗的潜力，都是之前 i 前进时积累的，所以均摊 O(n)。」这句话说出来，比背代码有说服力。</div>
`},{type:"section",id:"s5",title:"工程里它在哪：为什么 grep 不用 KMP",html:`
<p>KMP 是教科书级的漂亮算法，但真实工程里用得比你想的少：</p>
<ul>
  <li><strong>语言内置的 <code>indexOf</code> / <code>find</code></strong>：短串多用朴素或 BM（Boyer-Moore）的简化版，长串才会切到更复杂的多模式算法。</li>
  <li><strong><code>grep</code> / <code>ripgrep</code></strong>：单模式用 BM 或 Two-Way，多模式（<code>grep -E</code>）用 Aho-Corasick——KMP 只能处理一个模式串，多模式要把 next 的思想推广成自动机。</li>
  <li><strong>KMP 真正的价值</strong>：它把「最长公共前后缀」这个概念讲透了。这个思想后面反复出现——字符串周期（LeetCode 459 重复子串）、回文前缀、AC 自动机的 fail 指针、甚至 Z 函数，都是它的亲戚。</li>
</ul>
<div class="callout exam"><b>本章小结：</b>408 只需要你做到三件事——能手算 next、能手算 nextval、能说清失配时指针怎么动。把右边三个动画各拖两遍，再回头做一遍真题，这块就稳了。</div>
`}],labs:{naive:{id:"naive",title:"朴素匹配：一次失配，主串退回重来",desc:"把模式串逐位对齐到主串，观察每次失配后主串指针是怎么被拨回去的。",inputs:[{key:"text",label:"主串 S",type:"text",value:"ababcabcacbab",wide:!0},{key:"pat",label:"模式串 P",type:"text",value:"abcac",wide:!1}],randomize:()=>{const e=t=>Array.from({length:t},()=>"abc"[Math.floor(Math.random()*3)]).join("");return{text:e(13),pat:e(4)}},build:({text:n,pat:e})=>{const t=fe(n).slice(0,13)||"ababcabcacbab",o=fe(e).slice(0,5)||"abcac",i=t.length,r=o.length,l=[];let d=0,a=0,p=!1;const s=(c,h,u={})=>{const m=D(t.split(""),{y:176,w:42,h:42,gap:5,indexLabels:!0,states:t.split("").map((x,y)=>u.foundAt!==void 0?y>=u.foundAt&&y<u.foundAt+r?"found":"idle":y>=a&&y<a+(h||0)?"done":y===a+(h||0)?"compare":"idle")}),f=m.cellX(a),g=D(o.split(""),{y:306,w:42,h:42,gap:5,x:f,indexLabels:!1,states:o.split("").map((x,y)=>u.patState?u.patState[y]:y<(h||0)?"done":"idle")}),b=[...q("朴素匹配 · Brute Force",`S 长 ${i}，P 长 ${r}，当前对齐在 S[${a}]`),v(36,132,"主串 S",{size:11,color:"muted",mono:!0}),v(36,262,"模式串 P",{size:11,color:"muted",mono:!0}),...m.els,...g.els,T(m.centerX(Math.min(i-1,a+(h||0))),158,"i"),T(g.centerX(Math.min(r-1,h||0)),288,"j"),j(36,404,`对齐 ${a+1}/${Math.max(1,i-r+1)}`,{color:"cyan",size:11}),j(168,404,`比较 ${d} 次`,{color:"amber",size:11}),v(300,404,u.note||"失配后 i 退回对齐起点后一位，j 归零",{size:11,color:"muted"})];return p&&b.push(j(560,404,`匹配成功 @ ${a}`,{color:"green",size:11})),z(c,b,{stats:{对齐:`${a}/${Math.max(1,i-r+1)}`,比较:d,状态:p?"已找到":"未找到"},codeLine:u.codeLine||2})};for(l.push(s("把模式串对齐到主串第 0 位，准备逐位比较。朴素算法每次都从对齐位置开始扫。",0,{patState:o.split("").map(()=>"idle"),note:"i 指向主串，j 指向模式串，两者同时右移",codeLine:1})),a=0;a<=i-r;a+=1){let c=0;const h=o.split("").map(()=>"idle");for(;c<r&&t[a+c]===o[c]&&(d+=1,h[c]="done",c+=1,!(c<r&&t[a+c]!==o[c])););if(c<r&&(d+=1,h[c]="compare"),c===r){p=!0,l.push(s(`对齐在 ${a}：${r} 位全部相同，匹配成功，返回位置 ${a}。`,r,{patState:o.split("").map(()=>"found"),foundAt:a,codeLine:4,note:"j 走到 m 说明整段相等"}));break}l.push(s(`对齐在 ${a}：比较到第 ${c} 位时 S[${a+c}]=${t[a+c]} ≠ P[${c}]=${o[c]}，失配。`,c,{patState:h,codeLine:3,note:`i 退回 ${a+1}，j 归零，从头再比`}))}return p||l.push(s(`所有 ${i-r+1} 个对齐位置都试过，没有匹配，返回 0。总比较 ${d} 次。`,r,{patState:o.split("").map(()=>"idle"),codeLine:5,note:"最坏情况就是这种「每轮都比到最后才失配」"})),l},code:`def brute_force(text, pat):
    n, m = len(text), len(pat)
    for i in range(n - m + 1):        # 枚举所有对齐位置
        j = 0
        while j < m and text[i + j] == pat[j]:
            j += 1
        if j == m:                    # 整段都比完了
            return i
    return -1                         # 找不到

# 最坏情况：text = 'aaaa...ab', pat = 'aaab'
# 每轮都要比到最后一位才失配 -> m * (n - m + 1) 次比较`,note:"注意 while 的条件：j < m 必须在前面，否则 text[i+j] 会越界。这个短路顺序是面试白板上的高频翻车点。"},kmp:{id:"kmp",title:"KMP 匹配：主串指针永不回退",desc:"同一个失配场景，看 KMP 怎么靠 next 数组把模式串整体右移，而不是让主串退回去。",inputs:[{key:"text",label:"主串 S",type:"text",value:"ababcabcacbab",wide:!0},{key:"pat",label:"模式串 P",type:"text",value:"abcac",wide:!1}],randomize:()=>{const e=t=>Array.from({length:t},()=>"ab"[Math.floor(Math.random()*2)]).join("");return{text:e(12),pat:e(5)}},build:({text:n,pat:e})=>{const t=fe(n).slice(0,13)||"ababcabcacbab",o=fe(e).slice(0,5)||"abcac",i=De(o),r=Ie(o),l=[];let d=0,a=0;const p=(m,{i:f=0,j:g=0,offset:b=0,doneTo:x=0,mismatch:y=-1,found:O=!1,note:L,codeLine:$})=>{const S=D(t.split(""),{y:168,w:42,h:42,gap:5,indexLabels:!0,states:t.split("").map((B,P)=>O?P>=b&&P<b+o.length?"found":"idle":P<b||P<b+x?"done":P===f?"compare":"idle")}),A=D(o.split(""),{y:292,w:42,h:42,gap:5,x:S.cellX(b),indexLabels:!1,states:o.split("").map((B,P)=>O?"found":P===y?"compare":P<x?"done":"idle")}),C=[...q("KMP · 主串指针 i 只前进",`已比较 ${d} 次，j 回退 ${a} 次，模式串当前对齐 S[${b}]`),v(36,124,"主串 S",{size:11,color:"muted",mono:!0}),v(36,248,"模式串 P",{size:11,color:"muted",mono:!0}),...S.els,...A.els,T(S.centerX(Math.min(t.length-1,f)),150,"i"),T(A.centerX(Math.min(o.length-1,g)),274,"j"),j(36,392,`next: ${r.join(" ")}`,{color:"violet",size:11}),j(36,416,`pi:   ${i.join(" ")}`,{color:"cyan",size:11}),v(36,444,L||"失配时 j = next[j]（0-based 用 pi[j-1]），i 不动",{size:11,color:"muted"})];return O&&C.push(j(S.centerX(b)-20,130,"MATCH",{color:"green",size:11})),z(m,C,{stats:{比较:d,回退:a,对齐:b,结果:O?"命中":"搜索中"},codeLine:$||1})};l.push(p("预处理出 next 数组后，主串指针 i 从头开始，模式串对齐到 0 位。",{i:0,j:0,offset:0,note:"next 只跟模式串有关，主串再长也只需算一次",codeLine:1}));let s=0,c=0,h=0,u=!1;for(;s<t.length;)if(t[s]===o[c]){if(d+=1,c+=1,s+=1,l.push(p(`S[${s-1}]=${t[s-1]} 与 P[${c-1}]=${o[c-1]} 相同，i 和 j 一起右移。`,{i:Math.min(s,t.length-1),j:Math.min(c,o.length-1),offset:h,doneTo:c,codeLine:3,note:c===o.length?"j 到头了 —— 匹配成功":"继续比较下一位"})),c===o.length){u=!0,l.push(p(`j 走到 ${o.length}，匹配成功，起始位置 ${h}。总比较 ${d} 次。`,{i:s-1,j:c-1,offset:h,doneTo:o.length,found:!0,codeLine:3,note:"朴素算法在同一主串上要比较 20+ 次"}));break}}else if(d+=1,c===0)s+=1,l.push(p(`S[${s-1}] 与 P[0] 就不同，且 j 已经在 0，只能让主串右移一位。`,{i:Math.min(s,t.length-1),j:0,offset:s,mismatch:0,codeLine:4,note:"j=0 时 next 已经跳无可跳"})),h=s;else{const m=i[c-1];a+=1,l.push(p(`S[${s}]=${t[s]} 与 P[${c}]=${o[c]} 失配：已匹配的 P[0..${c-1}] 最长公共前后缀长 ${m}，j 从 ${c} 跳到 ${m}，i 原地不动。`,{i:s,j:c,offset:h,doneTo:c,mismatch:c,codeLine:5,note:`这一段的前后缀都是 "${o.slice(0,m)}"，可以直接复用`})),h+=c-m,c=m}return u||l.push(p(`主串扫描结束，没有找到模式串。共比较 ${d} 次。`,{i:t.length-1,j:0,offset:h,codeLine:6,note:"i 全程只前进，一次都没回退"})),l},code:`def build_pi(p):
    """pi[i] = p[0..i] 的最长公共前后缀长度（0-based）"""
    m = len(p)
    pi = [0] * m
    k = 0
    for i in range(1, m):
        while k > 0 and p[i] != p[k]:
            k = pi[k - 1]           # 跳回次长前后缀
        if p[i] == p[k]:
            k += 1
        pi[i] = k
    return pi


def kmp(text, pat):
    if not pat:
        return 0
    pi = build_pi(pat)
    j = 0                           # 模式串指针
    for i in range(len(text)):      # 主串指针只前进
        while j > 0 and text[i] != pat[j]:
            j = pi[j - 1]           # 失配：j 回退，i 不动
        if text[i] == pat[j]:
            j += 1
        if j == len(pat):
            return i - j + 1        # 匹配成功
    return -1`,note:"这段是 0-based 版本，回退用 pi[j-1]。考试写 1-based 的 next 版本时，回退改成 j = next[j]，答案一样。"},next:{id:"next",title:"next / nextval 数组：一格一格算出来",desc:"左侧是模式串，下面逐行填 pi、next（408 版）和 nextval，看清楚每一步在比哪两个字符。",inputs:[{key:"pat",label:"模式串 P",type:"text",value:"ababaa",wide:!0}],randomize:()=>({pat:Array.from({length:5+Math.floor(Math.random()*3)},()=>"ab"[Math.floor(Math.random()*2)]).join("")}),build:({pat:n})=>{const e=fe(n).slice(0,8)||"ababaa",t=e.length,o=De(e),i=Ie(e),r=Tn(e),l=[],d=(p,{i:s=0,k:c=0,filled:h=0,cmp:u=-1,note:m,codeLine:f})=>{const g=D(e.split(""),{y:148,w:46,h:42,gap:6,indexLabels:!0,states:e.split("").map((x,y)=>y===s?"compare":y===c&&u!==-1?"pivot":y<h?"done":"idle")}),b=[...q("next 数组生成",`P = ${e}，长度 ${t}。比较 P[i] 与 P[k]，k 就是当前最长公共前后缀长度`),v(36,104,"模式串 P",{size:11,color:"muted",mono:!0}),...g.els,T(g.centerX(Math.min(t-1,s)),s===c?118:130,"i"),T(g.centerX(Math.min(t-1,c)),s===c?118:112,"k"),oe(g.cellX(0)-2,g.cellX(Math.max(0,c-1))+46+2,214,c?`前缀 "${e.slice(0,c)}"`:"无前缀","cyan"),oe(g.cellX(Math.max(0,s-c))-2,g.cellX(s-1)+46+2,214,c?`后缀 "${e.slice(s-c,s)}"`:"无后缀","violet"),v(36,258,"pi[i]  (0-based 最长公共前后缀)",{size:10.5,color:"cyan",mono:!0}),...D(o.map((x,y)=>y<=h-1?x:"·"),{y:272,w:46,h:34,gap:6,indexLabels:!1}).els,v(36,344,"next  (408 版，下标从 1，next[1]=0)",{size:10.5,color:"violet",mono:!0}),...D(i.map((x,y)=>y<=h-1?x:"·"),{y:358,w:46,h:34,gap:6,indexLabels:!1}).els,v(36,430,"nextval  (压掉无效跳转)",{size:10.5,color:"amber",mono:!0}),...D(r.map((x,y)=>y<=h-1?x:"·"),{y:444,w:46,h:34,gap:6,indexLabels:!1}).els,v(36,486,m||"pi 右移一位再加 1 就是 next",{size:11,color:"muted"})];return z(p,b,{stats:{i:s,k:c,已填:h,当前字符:e[s]||"—"},codeLine:f||1})};l.push(d("先固定两个基准：pi[0]=0、next[1]=0。i 从 1 开始，k 记录当前最长公共前后缀长度。",{i:0,k:0,filled:1,codeLine:1,note:"第一个字符没有真前缀，所以恒为 0"}));let a=0;for(let p=1;p<t;p+=1){for(;a>0&&e[p]!==e[a];){const s=a;a=o[a-1],l.push(d(`P[${p}]=${e[p]} ≠ P[${a}]=${e[s]}，失配：k 从 ${s} 回退到 ${a}（用 pi[k-1] 找次长前后缀）。`,{i:p,k:a,filled:p,cmp:1,codeLine:3,note:"这一步和 KMP 匹配时的回退是同一个动作"}))}e[p]===e[a]?(a+=1,l.push(d(`P[${p}]=${e[p]} 与 P[${a-1}]=${e[a-1]} 相同，公共前后缀长度加到 ${a}。`,{i:p,k:a,filled:p+1,cmp:1,codeLine:4,note:`前缀 "${e.slice(0,a)}" 与后缀 "${e.slice(p-a+1,p+1)}" 相等`}))):l.push(d(`P[${p}]=${e[p]} 与 P[${a}]=${e[a]} 不同且 k 已为 0，这一位的最长公共前后缀长度为 0。`,{i:p,k:0,filled:p+1,cmp:1,codeLine:5})),o[p]=a}return l.push(d("算完了：pi 右移一位加 1 得到 next，再按「跳过去字符相同就继续跳」得到 nextval。",{i:t-1,k:0,filled:t,codeLine:7,note:`next  = ${i.join(" ")}  |  nextval = ${r.join(" ")}`})),l},code:`def build_pi_next_nextval(p):
    m = len(p)
    pi = [0] * m
    k = 0
    for i in range(1, m):
        while k > 0 and p[i] != p[k]:
            k = pi[k - 1]
        if p[i] == p[k]:
            k += 1
        pi[i] = k

    # 408 版 next：下标从 1 开始，next[1] = 0
    # next[j+1] = pi[j] + 1
    nxt = [0] * m
    for j in range(1, m):
        nxt[j] = pi[j - 1] + 1

    # nextval：跳过去的字符若和当前相同，就继续往前跳
    nxtval = [0] * m
    for j in range(1, m):
        k = nxt[j] - 1                 # 注意转成 0-based 下标
        if k >= 0 and p[j] == p[k]:
            nxtval[j] = nxtval[k]
        else:
            nxtval[j] = nxt[j]
    return pi, nxt, nxtval


print(build_pi_next_nextval('ababaa'))
# pi     [0, 0, 1, 2, 3, 1]
# next   [0, 1, 1, 2, 3, 4]
# nextval[0, 1, 0, 1, 0, 4]`,note:"考场手算建议按这个顺序：先写 pi（最长公共前后缀），再平移出 next，最后用「同则再跳」出 nextval。三步都比死记规则稳。"}},codes:[{name:"Python · KMP",lang:"py",code:`def build_pi(p):
    m = len(p)
    pi = [0] * m
    k = 0
    for i in range(1, m):
        while k > 0 and p[i] != p[k]:
            k = pi[k - 1]
        if p[i] == p[k]:
            k += 1
        pi[i] = k
    return pi


def kmp(text, pat):
    if not pat:
        return 0
    pi = build_pi(pat)
    j = 0
    for i, ch in enumerate(text):
        while j > 0 and ch != pat[j]:
            j = pi[j - 1]
        if ch == pat[j]:
            j += 1
        if j == len(pat):
            return i - j + 1
    return -1


def build_nextval(p):
    pi = build_pi(p)
    nxt = [0] * len(p)
    for j in range(1, len(p)):
        nxt[j] = pi[j - 1] + 1
    nxtval = [0] * len(p)
    for j in range(1, len(p)):
        k = nxt[j] - 1
        nxtval[j] = nxtval[k] if k >= 0 and p[j] == p[k] else nxt[j]
    return nxt, nxtval`},{name:"C · 408 答题风格",lang:"c",code:`/* 408 答题规范：下标从 1 开始，P[0] 可存长度或不用 */
void get_next(char P[], int next[], int m) {
    int i = 1, j = 0;               /* next[1] = 0 */
    next[1] = 0;
    while (i < m) {
        if (j == 0 || P[i] == P[j]) {
            i++; j++;
            next[i] = j;            /* next[i+1] = j+1 */
        } else {
            j = next[j];            /* 失配：j 回退，i 不动 */
        }
    }
}

void get_nextval(char P[], int nextval[], int m) {
    int i = 1, j = 0;
    nextval[1] = 0;
    while (i < m) {
        if (j == 0 || P[i] == P[j]) {
            i++; j++;
            if (P[i] != P[j]) nextval[i] = j;     /* 跳过去后字符不同 */
            else              nextval[i] = nextval[j]; /* 相同则继续往前跳 */
        } else {
            j = nextval[j];
        }
    }
}

int index_kmp(char S[], int n, char P[], int m, int next[]) {
    int i = 1, j = 1;
    while (i <= n && j <= m) {
        if (j == 0 || S[i] == P[j]) { i++; j++; }
        else j = next[j];           /* 主串指针 i 永不回退 */
    }
    if (j > m) return i - m;        /* 匹配成功，返回起始位置 */
    return 0;                       /* 失败返回 0 */
}
/* 复杂度：求 next O(m)，匹配 O(n+m)，空间 O(m) */`}],complexity:{title:"朴素匹配 vs KMP：时间花在哪一目了然。",rows:[["朴素匹配（最坏）","O(n·m)","O(n·m)","O(1)","每轮失配都把 i 拨回去"],["朴素匹配（最好）","O(m)","O(n·m)","O(1)","第一个对齐位置就命中"],["KMP 匹配","O(n+m)","O(n+m)","O(m)","i 单调前进，j 均摊回退"],["求 next","O(m)","O(m)","O(m)","只扫一遍模式串"],["求 nextval","O(m)","O(m)","O(m)","在 next 基础上加判断"]]},exam:{points:["串的三种存储结构：定长顺序、堆分配、块链，以及块链「存储密度低」的特点","朴素匹配最坏比较次数 <code>m(n−m+1)</code>，时间复杂度 <code>O(n·m)</code>","next 数组的含义与手算：<code>next[1]=0</code>，<code>next[j]</code> = 前一段最长公共前后缀长度 + 1","nextval 递推：<code>P[j] == P[next[j]]</code> 时继承 <code>nextval[next[j]]</code>，否则用 <code>next[j]</code>","KMP 失配时主串指针 <code>i</code> 不回退，只回退模式串指针 <code>j</code>","KMP 时间 <code>O(n+m)</code>、空间 <code>O(m)</code>"],pitfalls:["next 与 nextval 的下标基准容易混：教材从 1 开始且 <code>next[1]=0</code>，LeetCode 代码从 0 开始且 <code>pi[0]=0</code>，差一次右移","手算 next 时用的是「当前位置之前那段」的最长公共前后缀，<strong>不含当前字符</strong>","nextval 比较的是 <code>P[j]</code> 与 <code>P[next[j]]</code>，不是与 <code>P[j−1]</code> 比","模式串长度大于主串时直接返回 0，不要进循环","「空串」长度为 0，「空格串」长度不为 0，两者不能混"]},interview:{points:["能一句话讲清 next 的物理含义（最长公共前后缀），比背代码加分","被问「为什么是 O(n+m)」要会均摊论证：i 单调不减，j 的回退总量被 i 的前进预付","字符串题在面试里更常考「用 KMP 思想解周期/回文」，比如重复子串、最短回文串","工程追问：为什么 grep 用 BM/Aho-Corasick 而不是 KMP（多模式与实战常数）","能说出 KMP 的 fail 指针是 AC 自动机的前身，属于加分回答"],problems:[{name:"28. 找出字符串中第一个匹配项的下标",url:"https://leetcode.cn/problems/find-the-index-of-the-first-occurrence-in-a-string/",diff:"easy"},{name:"459. 重复的子字符串",url:"https://leetcode.cn/problems/repeated-substring-pattern/",diff:"easy"},{name:"214. 最短回文串",url:"https://leetcode.cn/problems/shortest-palindrome/",diff:"hard"},{name:"1392. 最长快乐前缀",url:"https://leetcode.cn/problems/longest-happy-prefix/",diff:"hard"}]},resources:U("hello","oi","leetcode150","zju"),quiz:[{q:"串的块链存储中，若每个结点存 4 个字符、指针占 4 字节，则存储密度约为？",options:["25%","50%","80%","100%"],answer:1,type:"concept",explain:"存储密度 = 数据本身占用 / 结点总占用 = 4 / (4 + 4) = 50%。块链存储的代价就是指针开销，密度低于顺序存储。"},{q:"主串长度 n、模式串长度 m 时，朴素匹配算法最坏情况下的比较次数是？",options:["n·m","m(n−m+1)","n(n−m+1)","(n−m+1)"],answer:1,type:"trace",explain:"对齐位置只有 n−m+1 个，每个位置最坏比较 m 次，所以是 m(n−m+1)。注意不是 n·m。"},{q:'模式串 P = "ababaa"，按 408 教材约定（下标从 1，next[1]=0）求 next 数组，结果是？',options:["0 1 1 2 3 4","0 1 2 3 4 5","0 1 1 2 3 1","0 0 1 2 3 4"],answer:0,type:"trace",explain:"先求 pi（最长公共前后缀）= [0,0,1,2,3,1]，右移一位加 1 得 next = [0,1,1,2,3,4]。第三个选项是漏了「加 1」的错误答案。"},{q:'同一个模式串 "ababaa" 的 nextval 数组是？',options:["0 1 0 1 0 4","0 1 2 3 4 5","0 0 0 0 0 4","0 1 1 2 3 4"],answer:0,type:"trace",explain:'nextval[1]=0；j=3 时 P[3]="a" 与 P[next[3]]=P[1]="a" 相同，故继承 nextval[1]=0；j=5 同理继承 nextval[3]=0；j=6 时 P[6]="a" 与 P[next[6]]=P[4]="b" 不同，保留 next[6]=4。结果 0 1 0 1 0 4。'},{q:'模式串 "aaaab" 的 nextval 数组是？',options:["0 1 2 3 4","0 0 0 0 4","0 1 1 1 4","0 0 1 2 4"],answer:1,type:"trace",explain:"next = [0,1,2,3,4]。前四位字符都是 a，跳过去还是 a，于是层层继承 nextval[1]=0，只剩最后一位 b 保留 4。这正是 nextval 省掉多余比较的地方。"},{q:"KMP 算法中，当 S[i] ≠ P[j] 且 j > 0 时，指针如何移动？",options:["i 加 1，j 归零","i 回退到本次对齐起点后一位，j 归零","i 不动，j 回退到 next[j]","i 和 j 同时回退一位"],answer:2,type:"concept",explain:"KMP 的核心就是主串指针 i 永不回退，只把模式串指针 j 跳到 next[j]。这也是它比朴素匹配快的原因。"},{q:"KMP 算法的时间复杂度与空间复杂度分别是？",options:["O(n·m)、O(1)","O(n+m)、O(m)","O(n+m)、O(1)","O(n·log m)、O(m)"],answer:1,type:"concept",explain:"预处理 next 数组 O(m) 时间与 O(m) 空间，匹配过程 O(n) 均摊，合计 O(n+m) 时间、O(m) 空间。nextval 不改变量级。"},{q:"next[j] 的定义，最准确的描述是？",options:["P[0..j−1] 中与主串相同的最长前缀长度","P[0..j] 的最长公共前后缀长度","失配在位置 j 时，模式串应跳到继续比较的位置","模式串在位置 j 之前出现过的次数"],answer:2,type:"concept",explain:"next[j] 是「跳转目标」：失配于 j 时跳到 next[j] 继续比。数学上它等于 P[0..j−1] 的最长公共前后缀长度 + 1（1-based），但定义的本质是跳转位置。选项 B 混淆了 pi 与 next 的区间。"},{q:"若模式串长度 m 大于主串长度 n，KMP 的正确行为是？",options:["返回 0，不进入比较循环","仍然可以从主串中截取子串匹配","报错","返回 n−m"],answer:0,type:"code",explain:"m > n 时不可能匹配，直接返回 0（找不到）。注意 408 约定返回值 0 表示失败，不是返回 −1。"},{q:"为什么说 next 数组「只与模式串有关」？",options:["因为它只记录模式串的字符个数","因为它只用到模式串自身的前后缀相等关系，与主串内容无关","因为主串长度总是大于模式串","因为 next 数组由编译器生成"],answer:1,type:"concept",explain:"next 的推导只依赖 P 内部「真前缀与真后缀相等」的结构，所以同一模式串在主串上可以反复使用同一份 next。"},{q:'在主串 "ababcabcacbab" 中找 "abcac"，朴素匹配第一次成功时的对齐位置是？',options:["4","5","6","7"],answer:1,type:"trace",explain:'从 0 开始逐位对齐：0 位 ababc → 失配；1 位 babca → 失配；…到 5 位时 S[5..9]="abcac" 全部相同，返回 5。'},{q:"关于 nextval，下列说法正确的是？",options:["nextval 一定比 next 小或相等","nextval 只对全相同字符的模式串有效","nextval 会改变匹配的时间复杂度量级","nextval 需要额外 O(n) 空间"],answer:0,type:"concept",explain:"nextval 只会把「跳过去还是同一个字符」的跳转继续前压，所以数值不会变大（相等或更小）。它不改变 O(n+m)/O(m) 的量级，也不多占空间。"}]},ot=(n,e=9)=>String(n||"").split(/[^\-\d]+/).map(t=>Number(t)).filter(t=>Number.isFinite(t)).slice(0,e),Nn=n=>n-1,Pn=n=>Math.ceil(n/2)-1,wt=(n,e=new Map)=>{const t={keys:[...n.keys],children:[],leaf:n.leaf};return e.set(n,t),t.children=n.children.map(o=>wt(o,e).root),{root:t,map:e}},it=n=>{let e=0,t=0;const o=(i,r)=>{e+=1,t=Math.max(t,r),i.children.forEach(l=>o(l,r+1))};return o(n,1),{nodes:e,height:t}};function st(n,e={}){const t=[],o=(l,d)=>{(t[d]=t[d]||[]).push(l),l.children.forEach(a=>o(a,d+1))};o(n,0);const i=new Map;t.forEach((l,d)=>{const a=880/l.length;l.forEach((p,s)=>{const c=Math.max(48,p.keys.length*27+14);i.set(p,{cx:60+a*(s+.5),y:104+d*92,w:c,h:38,d})})});const r=[];return t.forEach(l=>l.forEach(d=>d.children.forEach((a,p)=>{const s=i.get(d),c=i.get(a);if(!s||!c)return;const h=s.w/Math.max(1,d.keys.length),u=s.cx-s.w/2+h*(p+.5);r.push(N(u,s.y+s.h,c.cx,c.y,{color:"line",width:1.4}))}))),t.forEach(l=>l.forEach(d=>{const a=i.get(d),p=e.stateOf&&e.stateOf(d)||"idle",s=p==="active"?"rgba(34,211,238,0.18)":p==="compare"?"rgba(251,191,36,0.2)":p==="found"?"rgba(52,211,153,0.32)":void 0;r.push(Z(a.cx-a.w/2,a.y,a.w,a.h,{color:p==="found"?"green":"line",radius:8,width:1.7,fill:s}));const c=a.w/Math.max(1,d.keys.length);d.keys.forEach((h,u)=>{u>0&&r.push(N(a.cx-a.w/2+u*c,a.y,a.cx-a.w/2+u*c,a.y+a.h,{color:"line",width:1}));const m=e.hotKey&&e.hotKey.node===d&&e.hotKey.index===u;r.push(v(a.cx-a.w/2+c*(u+.5),a.y+a.h/2,h,{size:12,mono:!0,align:"center",color:m?"amber":"text",bold:m}))}),d.keys.length||r.push(v(a.cx,a.y+a.h/2,"∅",{size:11,color:"muted",align:"center"}))})),{els:r,posMap:i,levels:t}}function Fn(n,e,t){const o=t-1,i=(l,d)=>{const a=l.children[d],p=Math.floor(t/2),s=a.keys[p],c={keys:a.keys.slice(p+1),children:a.leaf?[]:a.children.slice(p+1),leaf:a.leaf};a.keys=a.keys.slice(0,p),a.leaf||(a.children=a.children.slice(0,p+1)),l.keys.splice(d,0,s),l.children.splice(d+1,0,c)},r=l=>{if(l.leaf){let a=l.keys.length;for(;a>0&&l.keys[a-1]>e;)a-=1;l.keys.splice(a,0,e);return}let d=0;for(;d<l.keys.length&&e>l.keys[d];)d+=1;r(l.children[d]),l.children[d].keys.length>o&&i(l,d)};if(r(n),n.keys.length>o){const l={keys:[],children:[n],leaf:!1};return i(l,0),l}return n}function Ae(n,e){const t=[],o=i=>{if(t.push(i),i===e)return!0;for(let r=0;r<i.children.length;r+=1)if(o(i.children[r]))return!0;return t.pop(),!1};return o(n)?t:[]}const Dn={id:"ch12",slug:"btree",num:12,title:"B 树与 B+ 树",subtitle:"为磁盘发明的树：一个结点装一整个磁盘块，把树高压到三层以内",level:4,minutes:70,tags:["408 必考","查找","工程常问"],lead:"408 查找章里，B 树是唯一一个「为外存设计」的结构，也是选择题的固定考点：m 阶 B 树每个结点能放多少关键字、树最少多高、插入怎么分裂、删除怎么借位。这一章先把「为什么需要它」讲清楚，再用两个动画把插入分裂和查找路径走一遍，最后补上 B+ 树——也就是 MySQL 索引真正用的结构。",goals:["说清 m 阶 B 树对「关键字个数」和「孩子个数」的约束，包括根结点的特例","给定一个插入序列，能手画 3 阶 B 树的插入与分裂过程","算出一棵 B 树的最大/最小高度，并解释它和磁盘 IO 次数的关系","说清 B+ 树与 B 树的五点区别，以及 MySQL 为什么选 B+ 树"],blocks:[{type:"section",id:"s1",title:"为什么需要 B 树：树高就是磁盘 IO 次数",html:`
<p>二叉树查找很优雅，但它有个致命前提：<strong>每个结点只存一个关键字</strong>。存 10 亿条记录时，树高约 <code>log₂10⁹ ≈ 30</code>。如果这棵树在磁盘上，每下一层就是一次随机 IO——30 次 IO，机械盘上要 300 毫秒以上。</p>
<p>反过来想：磁盘一次读写的单位是<strong>一个块（block / page，通常 4KB~16KB）</strong>，反正要读一整块，为什么只用一个关键字？如果把一个块塞满关键字（比如 4KB 放 400 个），那么同样 10 亿条记录，树高只有 <code>log₄₀₀10⁹ ≈ 3.3</code>——<strong>三次 IO 就能定位</strong>。</p>
<div class="callout"><b>这就是 B 树的核心思想：</b>把结点做大到「一个磁盘块」，用结点内的一次顺序查找，换掉一层树高带来的一次磁盘 IO。牺牲 CPU（结点内多比几次），换 IO（少读几次盘）——在磁盘面前，这笔交易极其划算。</div>
<h3>408 里怎么考「高度」</h3>
<p>m 阶 B 树含 n 个关键字时，高度的范围是可以算的：</p>
<ul>
  <li><strong>最高</strong>：每个结点都取最少关键字 <code>⌈m/2⌉−1</code>，此时结点最多、树最高。</li>
  <li><strong>最低</strong>：每个结点都取最多关键字 <code>m−1</code>，此时结点最少、树最矮，约 <code>log_m(n+1)</code>。</li>
</ul>
<p>真题常给「3 阶 B 树有 8 个关键字，高度可能是多少」，答案往往是一个区间而不是单值。别急着背公式，先想清楚「最多结点数」怎么数。</p>
<div class="callout exam"><b>408 考法：</b>B 树高度、结点关键字数范围、插入分裂后的形态，几乎每年都有一道选择题。删除的借位/合并偶有出现，大题一般不会让你手画整棵树。</div>
`},{type:"section",id:"s2",title:"m 阶 B 树的定义：五条约束，一条都不能少",html:`
<p>一棵 <strong>m 阶 B 树</strong>（m 路平衡查找树）满足：</p>
<ol>
  <li>每个结点<strong>最多</strong>有 <code>m</code> 棵子树，即最多 <code>m−1</code> 个关键字。</li>
  <li>根结点：若不是叶子，<strong>至少 2 棵子树</strong>（即至少 1 个关键字）；若是叶子，可以没有关键字（空树）。</li>
  <li>除根以外的所有非叶结点：<strong>至少 <code>⌈m/2⌉</code> 棵子树</strong>，即至少 <code>⌈m/2⌉−1</code> 个关键字。</li>
  <li>所有叶结点都出现在<strong>同一层</strong>，并且不带信息（可以看作查找失败的外部结点）。</li>
  <li>结点内的关键字<strong>有序</strong>，且 <code>n</code> 个关键字把值域分成 <code>n+1</code> 段，正好对应 <code>n+1</code> 棵子树：<code>K₁ &lt; K₂ &lt; … &lt; Kₙ</code>，第 <code>i</code> 棵子树里的关键字都落在 <code>(K_{i−1}, K_i)</code> 之间。</li>
</ol>
<div class="table-wrap">
  <table>
    <thead><tr><th>m</th><th>关键字数（非根）</th><th>关键字数（根）</th><th>子树数（非根）</th><th>常见称呼</th></tr></thead>
    <tbody>
      <tr><td>3</td><td>1 ~ 2</td><td>1 ~ 2</td><td>2 ~ 3</td><td>2-3 树（408 最爱考）</td></tr>
      <tr><td>4</td><td>1 ~ 3</td><td>1 ~ 3</td><td>2 ~ 4</td><td>2-3-4 树</td></tr>
      <tr><td>5</td><td>2 ~ 4</td><td>1 ~ 4</td><td>3 ~ 5</td><td>—</td></tr>
      <tr><td>m</td><td>⌈m/2⌉−1 ~ m−1</td><td>1 ~ m−1</td><td>⌈m/2⌉ ~ m</td><td>—</td></tr>
    </tbody>
  </table>
</div>
<div class="callout warn"><b>三个最容易错的地方：</b>①<strong>根结点的下限是 1 个关键字</strong>，不是 <code>⌈m/2⌉−1</code>；②「m 阶」说的是<strong>最多 m 棵子树</strong>，所以最多 <code>m−1</code> 个关键字，别记反；③B 树的所有<strong>叶结点在同一层</strong>——这也意味着它是一棵严格平衡的多路树，查找路径长度相同。</div>
`},{type:"lab",id:"bt-search"},{type:"section",id:"s3",title:"查找与插入：结点内比一次，树下降一层",html:`
<h3>查找</h3>
<p>从根开始，在结点内用顺序（或折半）查找定位关键字：</p>
<ul>
  <li>命中 → 查找成功，<strong>可能在内部结点就结束</strong>（这是 B 树与 B+ 树的关键区别之一）。</li>
  <li>没命中 → 落在某个区间里，沿对应的孩子指针下降一层，重复。</li>
  <li>走到空指针 → 查找失败。</li>
</ul>
<p>因为所有叶子同层，成功查找的比较次数等于「路径上的结点数 × 结点内比较次数」，最坏就是树高。所以 B 树的查找代价 <code>O(log_m n)</code>，重点是<strong>IO 次数 = 树高</strong>。</p>
<h3>插入：先落到叶子，再在路上分裂</h3>
<p>插入总是发生在<strong>叶结点</strong>。步骤：</p>
<ol>
  <li>像查找一样下探，找到应该插入的叶结点。</li>
  <li>把关键字按序插入该结点。</li>
  <li>若该结点关键字数<strong>超过 <code>m−1</code></strong>（溢出成 <code>m</code> 个），就分裂：取<strong>中间</strong>关键字 <code>K_{⌊m/2⌋}</code> 上移到父结点，左右两半各自成为新结点。</li>
  <li>父结点可能因此也溢出，继续向上分裂；若根溢出，就新建一个根，树高加 1。</li>
</ol>
<div class="callout"><b>关键细节：</b>分裂上移的是<strong>中间位置</strong>的关键字，不是最大也不是最小。3 阶 B 树溢出成 3 个关键字时，上移第 2 个（下标 1），左右各留 1 个——这就是 2-3 树的「提中间」。<br>另外：<strong>插入只会让树长高，不会让树变矮</strong>；树高增加只发生在「根分裂」时，且一次只加 1。</div>
<h3>删除（选择题偶尔考）</h3>
<ul>
  <li>删除后关键字数仍 <code>≥ ⌈m/2⌉−1</code>：直接删。</li>
  <li>不够了，但<strong>兄弟够借</strong>：向兄弟借一个，父结点里的分隔关键字下移、兄弟的最小（或最大）关键字上移——这叫<strong>借位（旋转）</strong>。</li>
  <li>兄弟也不够：与兄弟<strong>合并</strong>，同时把父结点里的分隔关键字拉下来。父结点可能因此不够，继续向上处理。</li>
</ul>
`},{type:"lab",id:"bt-insert"},{type:"section",id:"s4",title:"B+ 树：内部结点只当路标，叶子串成链表",html:`
<p>B+ 树是 B 树的变体，专为「范围查询」优化。把它和 B 树放在一起看，五个区别必须背下来：</p>
<div class="table-wrap">
  <table>
    <thead><tr><th>对比项</th><th>B 树</th><th>B+ 树</th></tr></thead>
    <tbody>
      <tr><td>关键字存放</td><td>每个结点都存记录（或记录指针）</td><td><strong>只有叶子存记录</strong>，内部结点只存索引</td></tr>
      <tr><td>关键字是否重复</td><td>每个关键字只出现一次</td><td>内部结点的关键字<strong>会在叶子再出现一次</strong></td></tr>
      <tr><td>结点与子树的关系</td><td>n 个关键字对应 <strong>n+1</strong> 棵子树</td><td>n 个关键字对应 <strong>n</strong> 棵子树</td></tr>
      <tr><td>查找终点</td><td>可能在内部结点命中</td><td><strong>必须走到叶子</strong>才可能命中</td></tr>
      <tr><td>叶子之间</td><td>无连接</td><td>叶子按大小<strong>串成有序链表</strong>，支持范围扫描</td></tr>
    </tbody>
  </table>
</div>
<h3>为什么 MySQL 的索引是 B+ 树</h3>
<ul>
  <li><strong>一个结点能放更多索引项</strong>：内部结点不存记录，只存 key + 指针，同样的块能装更多路，树更矮。</li>
  <li><strong>范围查询天然高效</strong>：<code>WHERE id BETWEEN 100 AND 200</code> 只要定位到起点叶子，然后沿叶子链表顺序扫，不用反复回根。</li>
  <li><strong>查询性能稳定</strong>：所有查询都要走到叶子，路径长度一致，没有「运气好命中上层」的抖动。</li>
</ul>
<div class="callout exam"><b>一句话记忆法：</b>B 树是「每个结点都可能是答案」，B+ 树是「答案只在叶子，内部结点只是路标，叶子之间还有一条链」。这句话能同时回答 408 选择题和面试追问。</div>
`},{type:"lab",id:"bplus"},{type:"section",id:"s5",title:"一张表收尾：B 树 / B+ 树 / 二叉排序树 / 红黑树怎么选",html:`
<div class="table-wrap">
  <table>
    <thead><tr><th>结构</th><th>查找</th><th>插入删除</th><th>适合场景</th></tr></thead>
    <tbody>
      <tr><td>二叉排序树</td><td>平均 O(log n)，最坏 O(n)</td><td>O(1) 挂节点</td><td>教学；有序数据会退化</td></tr>
      <tr><td>AVL / 红黑树</td><td>O(log n)</td><td>O(log n) + 旋转</td><td><strong>内存</strong>里的有序容器（std::map、Java TreeMap）</td></tr>
      <tr><td>B 树</td><td>O(log_m n)，IO = 树高</td><td>O(log_m n) + 分裂/合并</td><td>文件系统、部分数据库索引</td></tr>
      <tr><td>B+ 树</td><td>同上，且范围查询更快</td><td>同上</td><td><strong>磁盘</strong>上的索引（MySQL InnoDB）</td></tr>
      <tr><td>散列表</td><td>平均 O(1)，不支持范围</td><td>O(1)</td><td>等值查询、缓存</td></tr>
    </tbody>
  </table>
</div>
<div class="callout"><b>面试标准回答：</b>「内存里数据量小、随机访问便宜，用红黑树把树高压到 log₂n 就够了；磁盘上每次访问要按块算，所以要把结点做大、把树高压到 3 层，于是用 B/B+ 树。选 B+ 而不是 B，是因为内部结点不存记录、扇出更大，而且叶子有链表，范围查询不用回根。」</div>
<div class="callout exam"><b>本章小结：</b>408 只需要你拿下三件事——m 阶 B 树的关键字数范围（含根特例）、插入分裂时「上移中间关键字」、B+ 树与 B 树的五点区别。把右边三个动画拖两遍，比抄十遍定义管用。</div>
`}],labs:{"bt-search":{id:"bt-search",title:"在 B 树里查找：一层一次 IO",desc:"从根开始，看每次比较如何决定下降方向，以及为什么比较次数最多等于树高。",inputs:[{key:"nums",label:"建树序列",type:"text",value:"5, 3, 8, 1, 9, 2, 7",wide:!0},{key:"key",label:"查找关键字",type:"text",value:"9",wide:!1}],randomize:()=>({nums:Array.from({length:7},()=>1+Math.floor(Math.random()*20)).join(", ")}),build:({nums:n,key:e})=>{const t=ot(n,8),o=Number(e),i=3;let r={keys:[],children:[],leaf:!0};t.forEach(c=>{r=Fn(r,c,i)});const l=i,d=[],a=(c,{path:h=[],node:u=null,index:m=-1,note:f,stats:g={},codeLine:b})=>{const x=new Set(h),{els:y}=st(r,{stateOf:S=>S===u?"found":x.has(S)?"active":"idle",hotKey:u&&m>=0?{node:u,index:m}:null}),{nodes:O,height:L}=it(r),$=[...q("B 树查找",`${l} 阶 B 树 · ${O} 个结点 · 高度 ${L}`),...y,v(36,486,f||"结点内顺序比较，命中即成功；否则沿区间对应的孩子下降",{size:11,color:"muted"}),j(36,456,`关键字 ${r.keys.length?"已建树":"空"}`,{color:"cyan",size:11}),j(150,456,`已下降 ${h.length} 层`,{color:"violet",size:11})];return z(c,$,{stats:{树高:L,结点:O,...g},codeLine:b||2})};d.push(a(`先按插入序列建好这棵 ${l} 阶 B 树。目标：查找 ${o}。`,{note:"所有叶子在同一层，所以每次查找的路径长度相同",codeLine:1}));let p=r,s=1;for(;p;){const c=p.keys.length?p.keys.join(" , "):"∅";d.push(a(`第 ${s} 层结点 [ ${c} ]：在结点内顺序比较 ${o}。`,{path:[...Ae(r,p)],node:p,stats:{层次:s},note:`结点内最多 ${l-1} 个关键字，比完最多 ${l-1} 次`,codeLine:2}));let h=null,u=-1;for(let f=0;f<p.keys.length;f+=1){if(p.keys[f]===o)return d.push(a(`命中！${o} 就在第 ${s} 层的内部结点里——B 树的查找可以在非叶结点结束。`,{path:[...Ae(r,p)],node:p,index:f,stats:{层次:s,结果:"成功"},note:"B+ 树在这里不行，它必须走到叶子",codeLine:4})),d;if(o<p.keys[f]){u=f;break}}const m=u===-1?p.keys.length:u;h=p.children[m]||null,d.push(a(`${o} ${u===-1?"大于结点内所有关键字":`落在区间 ( ${u===0?"−∞":p.keys[u-1]} , ${p.keys[u]} )`}，沿第 ${m+1} 个孩子指针下降。`,{path:[...Ae(r,p)],node:p,stats:{层次:s,下一个:m+1},note:"一次下降 = 一次磁盘 IO",codeLine:3})),p=h,s+=1}return d.push(a(`${o} 不在树中：走到了空指针，查找失败。共下降 ${s-1} 层。`,{path:[],stats:{层次:s-1,结果:"失败"},note:"失败路径同样要走到底，代价与成功查找同阶",codeLine:5})),d},code:`class BNode:
    def __init__(self, leaf=True):
        self.keys = []          # 有序关键字
        self.children = []      # 子树，比 keys 多一个
        self.leaf = leaf


def search(node, key):
    """返回 (是否找到, 命中的结点, 该结点内的下标)"""
    depth = 1
    while node is not None:
        i = 0
        while i < len(node.keys) and key > node.keys[i]:
            i += 1
        if i < len(node.keys) and node.keys[i] == key:
            return True, node, i, depth     # 内部结点也可能命中
        if node.leaf:
            return False, None, -1, depth
        node = node.children[i]             # 沿区间对应的孩子下降
        depth += 1


# 3 阶 B 树：非根结点 1~2 个关键字、2~3 个孩子；根结点 1~2 个关键字`,note:"注意 while 的边界：i 停在「第一个不小于 key 的位置」，若该位置等于 key 就命中，否则沿 children[i] 下降。"},"bt-insert":{id:"bt-insert",title:"插入与分裂：中间关键字往上跑",desc:"逐个插入关键字，看结点什么时候溢出、中间关键字怎么被提上去、树怎么长高。",inputs:[{key:"nums",label:"插入序列",type:"text",value:"5, 3, 8, 1, 9, 2, 7",wide:!0},{key:"order",label:"阶数 m",type:"select",value:"3",options:[{value:"3",label:"3 阶（2-3 树）"},{value:"4",label:"4 阶"}]}],randomize:()=>({nums:Array.from({length:7},()=>1+Math.floor(Math.random()*20)).join(", ")}),build:({nums:n,order:e})=>{const t=ot(n,7),o=Number(e)||3,i=Nn(o),r=Pn(o),l={root:{keys:[],children:[],leaf:!0}},d=[];let a=0;const p=(h,u={})=>d.push({...u,caption:h});function s(h,u){const m=h.children[u],f=Math.floor(o/2),g=m.keys[f],b={keys:m.keys.slice(f+1),children:m.leaf?[]:m.children.slice(f+1),leaf:m.leaf};return m.keys=m.keys.slice(0,f),m.leaf||(m.children=m.children.slice(0,f+1)),h.keys.splice(u,0,g),h.children.splice(u+1,0,b),a+=1,{up:g,mid:f,left:m,right:b,parent:h}}function c(h,u,m){if(h.leaf){let b=h.keys.length;for(;b>0&&h.keys[b-1]>u;)b-=1;h.keys.splice(b,0,u),p(`到达叶结点，把 ${u} 插到第 ${b+1} 个位置。`,{hot:h,hotKey:b,kind:"insert",note:h.keys.length>i?"关键字数超过 m−1，即将分裂":"插入后仍不超过 m−1，结束",path:m});return}let f=0;for(;f<h.keys.length&&u>h.keys[f];)f+=1;p(`在结点 [ ${h.keys.join(" , ")} ] 里定位：${u} 应该走第 ${f+1} 个孩子。`,{hot:h,kind:"descend",path:m,note:"插入只会落在叶结点"}),c(h.children[f],u,[...m,f]);const g=h.children[f];if(g.keys.length>i){p(`第 ${f+1} 个孩子有 ${g.keys.length} 个关键字，超过 ${i} 个上限 → 准备分裂。`,{hot:g,kind:"overflow",path:[...m,f],note:"溢出的是孩子结点，由父结点来拆"});const b=s(h,f);p(`分裂完成：中间关键字 ${b.up} 上移到父结点，左右两半各成新结点。`,{hot:h,hotKey:h.keys.indexOf(b.up),kind:"split",path:m,note:`左 ${b.left.keys.length} 个 / 右 ${b.right.keys.length} 个关键字`})}}return p("从空树开始，逐个插入关键字。每次插入都先下探到叶结点。",{path:[],note:`${o} 阶：结点最多 ${i} 个关键字，非根最少 ${r} 个`}),t.forEach(h=>{if(c(l.root,h,[]),l.root.keys.length>i){const u=s({keys:[],children:[l.root],leaf:!1},0),m=u.parent;l.root=m,p(`根结点也溢出了：新建一个根，中间关键字 ${u.up} 升为新的根，树高 +1。`,{hot:m,hotKey:0,kind:"newroot",path:[],note:"树高只会在根分裂时增加，一次只加 1"})}}),p("全部插入完成。注意所有叶结点仍然在同一层——这是 B 树始终平衡的原因。",{path:[],note:`共发生 ${a} 次分裂`}),d.map(h=>{const{root:u,map:m}=wt(l.root),f=h.hot?m.get(h.hot):null,{els:g}=st(u,{stateOf:O=>O===f?h.kind==="split"?"found":"compare":"idle",hotKey:f&&h.hotKey!==void 0?{node:f,index:h.hotKey}:null}),{nodes:b,height:x}=it(u),y=[...q("B 树插入 · 溢出分裂",`${o} 阶 · 结点最多 ${i} 个关键字 · 非根最少 ${r} 个`),...g,N(60,452,940,452,{color:"line",width:1,dashed:!0}),v(60,470,h.note||"",{size:11,color:"muted"}),j(60,494,`结点 ${b}`,{color:"cyan",size:11}),j(160,494,`高度 ${x}`,{color:"violet",size:11}),j(260,494,`分裂 ${a} 次`,{color:"amber",size:11}),v(380,494,"每个结点内关键字有序，n 个关键字对应 n+1 个孩子",{size:11,color:"muted"})];return z(h.caption,y,{stats:{结点:b,高度:x,分裂:a},codeLine:h.kind==="split"||h.kind==="overflow"||h.kind==="newroot"?14:h.kind==="insert"?5:2})})},code:`# 3 阶 B 树：最多 2 个关键字、3 个孩子；非根最少 1 个关键字
# 插入总是落在叶结点；结点关键字数 > m-1 时分裂，中间关键字上移

def split_child(parent, i, m):
    child = parent.children[i]
    mid = m // 2                       # 溢出成 m 个，取中间
    up = child.keys[mid]
    right = BNode(child.leaf)
    right.keys = child.keys[mid + 1:]
    if not child.leaf:
        right.children = child.children[mid + 1:]
        child.children = child.children[:mid + 1]
    child.keys = child.keys[:mid]
    parent.keys.insert(i, up)          # 中间关键字升到父结点
    parent.children.insert(i + 1, right)
    return up


def insert(node, key, m):
    if node.leaf:
        i = len(node.keys)
        while i > 0 and node.keys[i - 1] > key:
            i -= 1
        node.keys.insert(i, key)
    else:
        i = 0
        while i < len(node.keys) and key > node.keys[i]:
            i += 1
        insert(node.children[i], key, m)
        if len(node.children[i].keys) > m - 1:     # 回溯路上分裂
            split_child(node, i, m)


def insert_root(root, key, m):
    insert(root, key, m)
    if len(root.keys) > m - 1:         # 根也溢出了：长高一层
        new_root = BNode(False)
        new_root.children.append(root)
        split_child(new_root, 0, m)
        return new_root
    return root`,note:"分裂放在「递归返回之后」做，这是最省心的写法：先把关键字塞到叶子，再让路上的父结点逐个处理溢出。"},bplus:{id:"bplus",title:"B+ 树：叶子链表把范围查询变顺序扫描",desc:"内部结点只存路标，叶子存全部关键字并用链表串起来。看一次范围查询怎么只扫叶子。",inputs:[{key:"lo",label:"范围起点",type:"number",value:10,min:0,max:30},{key:"hi",label:"范围终点",type:"number",value:22,min:0,max:30}],randomize:()=>{const n=1+Math.floor(Math.random()*12);return{lo:n,hi:n+8+Math.floor(Math.random()*6)}},build:({lo:n,hi:e})=>{const t=Math.min(Number(n),Number(e)),o=Math.max(Number(n),Number(e)),i=[{keys:[1,4,7],label:"叶 1"},{keys:[10,13,16],label:"叶 2"},{keys:[20,23,26],label:"叶 3"}],r=[10,20],l=[];let d=0,a=0;const p=336,s=176,c=m=>92+m*264,h=(m,{activeLeaf:f=-1,rangeStart:g=-1,rangeEnd:b=-1,doneLeaves:x=[],note:y,codeLine:O})=>{const L=[...q("B+ 树 · 范围查询",`查询 [${t}, ${o}]：内部结点只当路标，答案都在叶子`),Z(400,128,200,40,{color:"line",radius:8,width:1.7}),N(467,128,467,168,{color:"line",width:1}),N(533,128,533,168,{color:"line",width:1}),v(434,148,r[0],{size:12,mono:!0,align:"center"}),v(500,148,r[1],{size:12,mono:!0,align:"center"}),v(566,148,"…",{size:12,color:"muted",align:"center"}),le(420,168,180,p,{color:"line",width:1.3}),le(500,168,444,p,{color:"line",width:1.3}),le(580,168,708,p,{color:"line",width:1.3})];return i.forEach(($,S)=>{const A=c(S),C=S===f,B=x.includes(S);L.push(Z(A,p,s,42,{color:C?"cyan":B?"green":"line",radius:8,width:1.7,fill:C?"rgba(34,211,238,0.16)":B?"rgba(52,211,153,0.16)":void 0})),$.keys.forEach((P,k)=>{const _=s/$.keys.length;k>0&&L.push(N(A+k*_,p,A+k*_,p+42,{color:"line",width:1}));const w=P>=g&&P<=b;L.push(v(A+_*(k+.5),p+21,P,{size:12,mono:!0,align:"center",color:w?"green":"text",bold:w}))}),L.push(v(A+s/2,p+58,$.label,{size:10.5,color:"muted",align:"center",mono:!0})),S<i.length-1&&(L.push(le(A+s+4,p+21,A+s+60,p+21,{color:"violet",width:1.6})),L.push(v(A+s+32,p+8,"next",{size:9.5,color:"violet",align:"center",mono:!0})))}),L.push(v(36,108,"根（只存索引，不存记录）",{size:11,color:"muted"}),v(36,p-10,"叶子（存全部关键字 + 记录指针）",{size:11,color:"muted"}),j(92,452,`扫描关键字 ${d} 个`,{color:"cyan",size:11}),j(240,452,`读页 ${a} 次`,{color:"amber",size:11}),j(370,452,`范围 [${t}, ${o}]`,{color:"violet",size:11}),v(92,486,y||"B+ 树的内部结点关键字会在叶子重复出现；n 个关键字对应 n 棵子树",{size:11,color:"muted"})),z(m,L,{stats:{读页:a,扫描:d,范围:`[${t}, ${o}]`},codeLine:O||1})};l.push(h("结构先看清楚：3 个叶子按大小串成链表，根结点只放两个索引值 10 和 20。",{note:"注意根里的 10 和 20 在叶子里又出现了一次——这就是「关键字重复」",codeLine:1})),a+=1;const u=t<10?0:t<20?1:2;l.push(h(`从根开始：${t} ${t<10?"< 10，走最左孩子":t<20?"落在 [10, 20) 之间，走中间孩子":"≥ 20，走最右孩子"}，下降一层。`,{activeLeaf:u,rangeStart:t,rangeEnd:o,note:"内部结点只做导航，比较完就下降，不返回结果",codeLine:3}));for(let m=u;m<i.length;m+=1){a+=1;const f=i[m].keys,g=f.filter(b=>b>=t&&b<=o);if(d+=f.filter(b=>b<=o).length,l.push(h(g.length?`扫${i[m].label}：命中 ${g.join("、")}，继续沿 next 指针往右。`:`扫${i[m].label}：没有落在 [${t}, ${o}] 里的关键字${f.some(b=>b>o)?"（第一个关键字已超过上界，可以停止）":"，继续往右"}。`,{activeLeaf:m,rangeStart:t,rangeEnd:o,doneLeaves:Array.from({length:m},(b,x)=>x),note:"范围查询只在叶子上走，从不回根——这是 B+ 树相对 B 树的最大优势",codeLine:4})),f[f.length-1]>=o)break}return l.push(h(`查询结束：只读了 ${a} 个页，扫了 ${d} 个关键字，全程不需要回到根结点。`,{rangeStart:t,rangeEnd:o,doneLeaves:i.map((m,f)=>f),note:"B 树做同样的事要反复从根下降，B+ 树一条链表走到底",codeLine:5})),l},code:`-- B+ 树的范围查询（伪代码）
-- 1) 从根出发，用内部结点的索引值定位到「第一个可能包含 lo 的叶子」
node = root
while not node.is_leaf:
    i = 0
    while i < len(node.keys) and lo >= node.keys[i]:
        i += 1
    node = node.children[i]        # n 个关键字对应 n 棵子树

-- 2) 从这片叶子开始，沿叶子链表顺序扫描
while node is not None:
    for key in node.keys:
        if key > hi: return result     # 超过上界，提前结束
        if key >= lo: result.append(key)
    node = node.next                   # 叶子之间的链表指针

-- 结论：等值查询走一条根到叶的路径；
--       范围查询 = 一次下降 + 一段顺序扫描，不用回根`,note:"注意第一步的 while 条件用 >= 而不是 >：B+ 树内部结点存的是「右子树的最小值」，等于时应该往右走。"}},codes:[{name:"C · 408 结点定义",lang:"c",code:`/* 408 常考的 B 树结点定义（m 阶） */
#define M 3                    /* 3 阶 B 树：最多 2 个关键字、3 个孩子 */

typedef struct BTNode {
    int keynum;                /* 当前结点中的关键字个数 */
    struct BTNode *parent;     /* 双亲指针，便于分裂/合并时向上 */
    int key[M];                /* key[1..keynum] 存关键字，key[0] 可作哨兵 */
    struct BTNode *ptr[M];     /* ptr[0..keynum] 存孩子指针，比关键字多一个 */
} BTNode, *BTree;

/* 一个结点的关键字数范围：
   非根：ceil(M/2)-1 <= keynum <= M-1     -> 1 ~ 2
   根  ：1 <= keynum <= M-1（叶子可为 0）
   孩子数：keynum + 1，最多 M 个
*/

/* 查找：结点内顺序查找 + 沿区间下降 */
BTNode *search(BTree t, int k, int *pos) {
    BTNode *p = t;
    while (p != NULL) {
        int i = 0;
        while (i < p->keynum && k > p->key[i + 1]) i++;
        if (i < p->keynum && k == p->key[i + 1]) { *pos = i + 1; return p; }
        if (p->ptr[0] == NULL) return NULL;   /* 叶子，未命中 */
        p = p->ptr[i];
    }
    return NULL;
}`},{name:"Python · B 树插入与分裂",lang:"py",code:`class BNode:
    def __init__(self, leaf=True):
        self.keys = []
        self.children = []
        self.leaf = leaf


def split_child(parent, i, m):
    """parent.children[i] 已溢出成 m 个关键字，把中间那个提上去"""
    child = parent.children[i]
    mid = m // 2
    up = child.keys[mid]
    right = BNode(child.leaf)
    right.keys = child.keys[mid + 1:]
    if not child.leaf:
        right.children = child.children[mid + 1:]
        child.children = child.children[:mid + 1]
    child.keys = child.keys[:mid]
    parent.keys.insert(i, up)
    parent.children.insert(i + 1, right)
    return up


def insert_non_full(node, key, m):
    if node.leaf:
        i = len(node.keys)
        while i > 0 and node.keys[i - 1] > key:
            i -= 1
        node.keys.insert(i, key)
        return
    i = 0
    while i < len(node.keys) and key > node.keys[i]:
        i += 1
    insert_non_full(node.children[i], key, m)
    if len(node.children[i].keys) > m - 1:
        split_child(node, i, m)


def insert(root, key, m):
    insert_non_full(root, key, m)
    if len(root.keys) > m - 1:
        new_root = BNode(False)
        new_root.children.append(root)
        split_child(new_root, 0, m)
        root = new_root
    return root


def height(node):
    h = 1
    while not node.leaf:
        node = node.children[0]
        h += 1
    return h`}],complexity:{title:"B 树家族的代价：树高就是 IO 次数。",rows:[["B 树查找","O(log_m n)","O(log_m n)","O(1)","结点内顺序查找，下降层数 = IO 次数"],["B 树插入","O(log_m n)","O(log_m n)","O(1)","下探 + 沿途分裂，分裂最多沿树高发生"],["B 树删除","O(log_m n)","O(log_m n)","O(1)","借位或合并，可能沿路径向上传播"],["B+ 树等值查询","O(log_m n)","O(log_m n)","O(1)","必须走到叶子，路径长度固定"],["B+ 树范围查询","O(log_m n + k)","O(log_m n + k)","O(1)","一次下降 + 叶子链表扫描 k 条记录"]]},exam:{points:["m 阶 B 树的五条定义：最多 <code>m−1</code> 个关键字、<code>m</code> 棵子树；非根最少 <code>⌈m/2⌉−1</code> 个关键字；叶子同层","<strong>根结点最少 1 个关键字</strong>（不是 <code>⌈m/2⌉−1</code>），这是最常见的挖坑点","查找路径：结点内比较 + 沿区间下降，可能<strong>在内部结点命中</strong>","插入落在叶结点；溢出成 <code>m</code> 个关键字时，<strong>中间</strong>关键字上移，左右分裂","树高只在<strong>根分裂</strong>时 +1，且一次只加 1","B+ 树与 B 树的五点区别：记录只在叶子、关键字重复、n 个关键字对 n 棵子树、必须到叶子、叶子有链表","高度范围：最高 <code>log_{⌈m/2⌉}((n+1)/2)+1</code> 量级，最低约 <code>log_m(n+1)</code>"],pitfalls:["「m 阶」= 最多 <strong>m 棵子树</strong>，所以最多 <code>m−1</code> 个关键字，别把阶数当成关键字上限","根结点的最小值是 <strong>1</strong> 个关键字，套用「非根最少」公式算根会错","分裂上移的是<strong>中间位置</strong>的关键字，不是最大或最小","B 树的<strong>所有叶子在同一层</strong>，所以任何查找路径长度相同；B+ 树同理","B+ 树内部结点的关键字会在叶子<strong>再次出现</strong>，看到「重复」不要以为画错了"]},interview:{points:["「MySQL 为什么用 B+ 树而不是 B 树 / 红黑树 / 哈希」是后端必问题，答案要点：结点扇出、树高与 IO、范围查询、查询稳定性","要能说出「一次 IO = 一个页（16KB）」，所以树高 3 层就能覆盖千万级数据","哈希索引不支持范围查询与排序，这是它输给 B+ 树的地方","能补充「聚簇索引 / 二级索引」的区别，以及为什么二级索引要回表","手写 B 树不是面试要求，但「说出分裂规则」常作为追问"],problems:[{name:"（无直接对应题）建议手推：3 阶 B 树插入 1~10 的形态",url:"https://leetcode.cn/problemset/",diff:"medium"},{name:"208. 实现 Trie（前缀树）——对比多路树的设计",url:"https://leetcode.cn/problems/implement-trie-prefix-tree/",diff:"medium"},{name:"（面试追问）InnoDB 为什么用 B+ 树做索引",url:"https://dev.mysql.com/doc/refman/8.0/en/innodb-index-types.html",diff:"medium"}]},resources:U("visualgo","usfca","hello","oi"),quiz:[{q:"一棵 3 阶 B 树，除根以外的每个结点最少有几个关键字？",options:["0 个","1 个","2 个","3 个"],answer:1,type:"concept",explain:"非根结点最少 ⌈m/2⌉−1 = ⌈3/2⌉−1 = 1 个关键字（对应 2 棵子树）。根结点特例也是 1 个，但两者下限恰好相同，容易掩盖「根不适用该公式」这个考点。"},{q:"m 阶 B 树中，每个结点最多有多少棵子树？",options:["m−1","m","m+1","2m"],answer:1,type:"concept",explain:"m 阶 = 最多 m 棵子树，对应最多 m−1 个关键字。注意「阶」说的是子树数上限，不是关键字数上限。"},{q:"在 3 阶 B 树中依次插入 1, 2, 3，插入 3 之后根结点的关键字是？",options:["1, 2, 3","2","1, 2","2, 3"],answer:1,type:"trace",explain:"插入 1、2 后根为 [1,2]；插入 3 后溢出成 [1,2,3]，取中间关键字 2 上移成为新根，左右各一个结点 [1] 和 [3]。所以根只有 2。"},{q:"B 树插入导致树高增加，发生在什么情况下？",options:["任何一次叶结点分裂","根结点分裂时","插入第一个关键字时","删除后又插入时"],answer:1,type:"concept",explain:"只有根结点溢出分裂时，才会新建一个根，树高 +1。其他结点的分裂只是把关键字往上推，层数不变。"},{q:"关于 B 树的查找，下列说法正确的是？",options:["必须走到叶结点才算成功","可能在内部结点就命中并结束","所有查找路径长度可以不同","结点内只能用折半查找"],answer:1,type:"concept",explain:"B 树每个结点都存关键字（记录），所以可能在内部结点命中。B+ 树才必须走到叶子。另外所有叶子同层，路径长度是相同的。"},{q:"B+ 树中，一个含 n 个关键字的内部结点有多少棵子树？",options:["n−1","n","n+1","2n"],answer:1,type:"concept",explain:"B+ 树 n 个关键字对应 n 棵子树（每个关键字是右子树的最小值）；而 B 树 n 个关键字对应 n+1 棵子树。这是两棵树最本质的结构差异。"},{q:"下列哪一项<strong>不是</strong> B+ 树相对 B 树的优势？",options:["内部结点不存记录，同样大小的块能容纳更多索引项","叶子结点串成链表，范围查询只需顺序扫描","所有查询都走到叶子，性能更稳定","单点等值查询的比较次数一定比 B 树少"],answer:3,type:"concept",explain:"B+ 树等值查询必须走到叶子，路径固定；B 树有时能在上层命中，反而更快。所以「单点查询一定更快」是错的——B+ 树的优势在扇出、范围查询和稳定性。"},{q:"一棵 3 阶 B 树有 8 个关键字，其高度最高可能是？",options:["2","3","4","5"],answer:2,type:"trace",explain:"3 阶 B 树非根结点最少 1 个关键字。每层最少 1 个关键字时：第 1 层 1 个、第 2 层 2 个结点各 1 个、第 3 层 4 个结点各 1 个……累计 1+2+4=7 还不够 8，需要第 4 层。所以最高 4 层。"},{q:"B 树删除关键字后，若结点关键字数低于下限，优先采取的操作是？",options:["立即与兄弟合并","先向兄弟借一个（借位/旋转）","重建整棵树","直接从根开始重新插入"],answer:1,type:"concept",explain:"顺序是「先借后并」：兄弟有多余关键字就借位（父结点的分隔关键字下移、兄弟的关键字上移），兄弟也不够才合并。合并会让父结点减少关键字，可能继续向上传播。"},{q:"InnoDB 选择 B+ 树而不是 B 树作为索引结构，最核心的原因是？",options:["B+ 树的代码实现更简单","B+ 树内部结点扇出更大、树更矮，且叶子链表支持范围查询","B 树不支持插入删除","B 树的结点不能存指针"],answer:1,type:"concept",explain:"内部结点只存 key + 指针 → 一个 16KB 页能放更多路 → 树高更低 → IO 更少；叶子链表让 BETWEEN / ORDER BY 变成顺序扫描。这两点正好命中磁盘索引的需求。"},{q:"3 阶 B 树中，一个非根内部结点最多可以有几个孩子？",options:["2","3","4","5"],answer:1,type:"concept",explain:"m=3 时最多 3 个孩子、2 个关键字。孩子数 = 关键字数 + 1，所以 2 个关键字对应 3 个孩子。"},{q:"B 树的所有叶结点必须满足？",options:["关键字个数相同","出现在同一层","都存满 m−1 个关键字","都是空结点且不带信息"],answer:1,type:"concept",explain:"B 树的叶子必须在同一层（严格平衡），但各自的关键字个数可以不同（只要不少于下限）。408 教材里把最底层的失败结点看作「不带信息的叶结点」，那是外部结点的说法，别与「存关键字的叶结点」混淆。"}]},ne=[xn,$n,kn,jn,Sn,zn,Mn,qn,Bn,En,An,Cn,Dn],xt=new Map(ne.map(n=>[n.id,n])),In=new Map(ne.map(n=>[n.slug,n])),Vn={sde:{key:"sde",name:"求职面试",sub:"高频考点优先",desc:"按面试出现频率排序：数组、哈希、链表、栈队列先打底，再上树、图与动态规划；字符串与 B 树作为补充（后者对应 MySQL 索引的高频追问）。适合准备实习 / 校招。",ids:["ch00","ch01","ch04","ch05","ch06","ch11","ch02","ch03","ch07","ch08","ch09","ch10","ch12"]},exam:{key:"exam",name:"408 考研",sub:"严格按大纲",desc:"按 408 数据结构大纲推进：线性表 → 栈队列 → 树 → 图 → 查找（含 B 树 / B+ 树）→ 排序。递归分治与 DP 标注为选学，用于算法设计题拔高；串（KMP）为教材内容，统考低频但自命题常考。",ids:["ch00","ch01","ch02","ch03","ch11","ch08","ch09","ch06","ch12","ch04","ch05","ch07","ch10"],optional:["ch07","ch10","ch11"]}};function Xe(n){return Vn[n==="exam"?"exam":"sde"]}function He(n){return Xe(n).ids.map(t=>xt.get(t)).filter(Boolean)}function Kn(n,e){const t=He(e),o=t.findIndex(i=>i.id===n);return{prev:o>0?t[o-1]:null,next:o>=0&&o<t.length-1?t[o+1]:null}}const lt={chapter:{label:"章节",cls:"cyan"},section:{label:"小节",cls:"violet"},lab:{label:"动画",cls:"green"},template:{label:"模板",cls:"amber"},problem:{label:"题目",cls:"rose"}};let Ot=!1,X=null,ae=null,we=null,de=[],se=0,Me=null,Se=null;function Xn(){const n=[];return ne.forEach(e=>{n.push({kind:"chapter",title:e.title,sub:e.subtitle||"",meta:e.tags.join(" · "),href:`#/ch/${e.slug}`,hay:[e.title,e.subtitle,(e.tags||[]).join(" "),e.lead||""].join(" ").toLowerCase()}),(e.blocks||[]).forEach(t=>{t.type==="section"?n.push({kind:"section",title:t.title,sub:`${e.title} · ${e.subtitle||""}`,meta:"章节内小节",href:`#/ch/${e.slug}`,hay:[t.title,e.title,e.slug].join(" ").toLowerCase()}):t.type==="lab"&&e.labs?.[t.id]&&n.push({kind:"lab",title:e.labs[t.id].title,sub:`${e.title} · 交互动画`,meta:"动画实验室",href:`#/ch/${e.slug}?lab=${t.id}`,hay:[e.labs[t.id].title,e.labs[t.id].desc,e.title].join(" ").toLowerCase()})})}),n}async function Hn(){return Me||Se||(Se=(async()=>{const n=[];try{(await qe(()=>import("./templates-D9mBJfKP.js"),[],import.meta.url)).templates.forEach(t=>{n.push({kind:"template",title:t.name,sub:t.when||"",meta:`Java / Python / C++ · ${t.time}`,href:"#/templates",hay:[t.name,t.when,t.time,(t.pitfall||[]).join(" ")].join(" ").toLowerCase()})})}catch{}try{(await qe(()=>import("./problems-WXwogb65.js"),[],import.meta.url)).problems.forEach(t=>{n.push({kind:"problem",title:t.no?`${t.no}. ${t.name}`:t.name,sub:t.hint||"",meta:`${t.topic} · ${t.diff}`,href:"#/problems",hay:[t.name,t.hint,t.topic,String(t.no??"")].join(" ").toLowerCase()})})}catch{}return Me=n,n})(),Se)}function Ve(n){const e=n.trim().toLowerCase(),t=Xn(),o=e?t.concat(Me||[]):t;if(!e)return[{kind:"chapter",title:"手撕模板墙（23 个模板）",sub:"面试前 30 分钟过一遍",meta:"页面",href:"#/templates"},{kind:"chapter",title:"题单映射（85 道经典题）",sub:"按章节重组，可跳到对应动画",meta:"页面",href:"#/problems"},{kind:"chapter",title:"错题本",sub:"答错的题会自动收进来",meta:"页面",href:"#/notebook"}].concat(t.slice(0,8));const i=e.split(/\s+/).filter(Boolean),r=[];return o.forEach(l=>{const d=l.hay||`${l.title} ${l.sub}`.toLowerCase();let a=0;l.title.toLowerCase().includes(e)&&(a+=6),d.includes(e)&&(a+=3),i.forEach(p=>{d.includes(p)&&(a+=2),l.title.toLowerCase().includes(p)&&(a+=3)}),a>0&&r.push({it:l,score:a})}),r.sort((l,d)=>d.score-l.score||l.it.title.length-d.it.title.length),r.slice(0,24).map(l=>l.it)}function xe(){if(!de.length){we.innerHTML='<div class="cmdk-empty">没找到匹配内容，换个关键词试试（支持章节名、小节标题、模板名、题号）。</div>';return}we.innerHTML=de.map((e,t)=>{const o=lt[e.kind]||lt.chapter;return`<a class="cmdk-item ${t===se?"active":""}" href="${e.href}" data-i="${t}">
        <span class="badge ${o.cls}">${o.label}</span>
        <span class="cmdk-main"><b>${E(e.title)}</b><em>${E(e.sub||"")}</em></span>
        <span class="cmdk-meta">${E(e.meta||"")}</span>
      </a>`}).join("");const n=we.querySelector(".cmdk-item.active");n&&n.scrollIntoView({block:"nearest"})}function Te(){Ot||Rn(),X.hidden=!1,document.body.classList.add("cmdk-open"),ae.value="",de=Ve(""),se=0,xe(),ae.focus(),Hn().then(()=>{X.hidden||(de=Ve(ae.value),xe())})}function ve(){X.hidden=!0,document.body.classList.remove("cmdk-open")}function Rn(){Ot=!0,X=document.createElement("div"),X.className="cmdk",X.hidden=!0,X.innerHTML=`
    <div class="cmdk-backdrop" data-close></div>
    <div class="cmdk-panel" role="dialog" aria-modal="true" aria-label="全站搜索">
      <div class="cmdk-head">
        <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="6"/><path d="M20 20l-4.2-4.2"/></svg>
        <input class="cmdk-input" type="text" placeholder="搜索章节 / 小节 / 动画 / 模板 / 题目…" aria-label="搜索关键词" autocomplete="off" />
        <button class="cmdk-esc" data-close aria-label="关闭搜索">Esc</button>
      </div>
      <div class="cmdk-results"></div>
      <div class="cmdk-foot"><span>↑ ↓ 选择</span><span>Enter 打开</span><span>Esc 关闭</span></div>
    </div>
  `,document.body.appendChild(X),ae=X.querySelector(".cmdk-input"),we=X.querySelector(".cmdk-results"),X.querySelectorAll("[data-close]").forEach(e=>e.addEventListener("click",ve));let n=null;ae.addEventListener("input",()=>{clearTimeout(n),n=setTimeout(()=>{de=Ve(ae.value),se=0,xe()},60)}),ae.addEventListener("keydown",e=>{if(e.key==="Escape")ve();else if(e.key==="ArrowDown")e.preventDefault(),se=Math.min(de.length-1,se+1),xe();else if(e.key==="ArrowUp")e.preventDefault(),se=Math.max(0,se-1),xe();else if(e.key==="Enter"){const t=de[se];t&&(ve(),window.location.hash=t.href.replace(/^#/,""))}}),we.addEventListener("click",e=>{e.target.closest(".cmdk-item")&&ve()})}function Qn(){window.addEventListener("algolab:open-search",()=>Te()),document.addEventListener("keydown",n=>{const e=n.key.toLowerCase()==="k";if((n.metaKey||n.ctrlKey)&&e){n.preventDefault(),X&&!X.hidden?ve():Te();return}if(n.key==="/"&&(!X||X.hidden)){const t=document.activeElement?.tagName||"";if(/^(INPUT|TEXTAREA|SELECT)$/.test(t))return;n.preventDefault(),Te()}})}const Un=n=>`<span class="level-dots" title="难度 ${n}/5">${[1,2,3,4,5].map(e=>`<i class="${e<=n?"on":""}"></i>`).join("")}</span>`;function $t(n){const e=me(),t=e.settings.route||"sde",o=Xe(t),i=gt(ne),r=He(t),l=ne.reduce((p,s)=>p+Object.keys(s.labs||{}).length,0),d=r.find(p=>_e(p,(p.quiz||[]).length)<1),a=d?`#/ch/${d.slug}`:`#/ch/${r[0].slug}`;n.innerHTML=`
    <div class="page-enter">
      <section class="hero">
        <div class="hero-eyebrow"><span class="dot"></span> 零基础 · 可交互 · 双路线</div>
        <h1>把算法<span class="grad">真正看懂</span>，<br>而不是把代码背下来。</h1>
        <p class="hero-sub">
          ${ne.length} 个专题、${l} 个可单步的 Canvas 动画、${i.quizTotal} 道带解析的自测。
          每个结论都标清楚 408 考法、面试问法、复杂度与权威出处，进度只存在你自己的浏览器里。
        </p>
        <div class="hero-actions">
          <a class="btn" href="${a}">${d?`继续学习：${E(d.title)}`:"开始复习"}${V.arrow}</a>
          <a class="btn btn-ghost" href="#/ch/${r[0].slug}">从第 0 章开始</a>
        </div>
        <div class="hero-meta">
          <span>${V.book} ${ne.length} 个专题</span>
          <span>${V.target} ${i.quizTotal} 道自测</span>
          <span>${V.flame} 连续 ${i.streak} 天</span>
          <span>本地存储 · 无需注册</span>
        </div>
      </section>

      <div class="stat-grid">
        <div class="stat-card" style="display:flex;align-items:center;gap:12px">
          <div style="flex:none">${ut(i.progress,68,7)}</div>
          <div>
            <div class="stat-label">总进度</div>
            <div class="stat-value">${i.progress}<small>%</small></div>
            <div class="stat-note">${i.done} / ${i.total} 章已完成</div>
          </div>
        </div>
        <div class="stat-card">
          <div class="stat-label">已答题</div>
          <div class="stat-value">${i.answered}<small>/ ${i.quizTotal}</small></div>
          <div class="stat-note">答对 ${i.right} 题</div>
        </div>
        <div class="stat-card">
          <div class="stat-label">正确率</div>
          <div class="stat-value">${i.accuracy}<small>%</small></div>
          <div class="stat-note">按已作答计算</div>
        </div>
        <div class="stat-card">
          <div class="stat-label">错题待复习</div>
          <div class="stat-value">${i.wrongOpen}<small>题</small></div>
          <div class="stat-note"><a href="#/notebook">打开错题本 →</a></div>
        </div>
      </div>

      <div class="route-head">
        <div>
          <h2 class="section-title" style="margin:0">学习路线</h2>
          <p class="muted" style="font-size:13px;margin-top:6px;max-width:560px">${o.desc}</p>
        </div>
        <div class="tabs">
          <button class="tab ${t==="sde"?"active":""}" data-route="sde">求职面试 <span class="tab-sub">高频优先</span></button>
          <button class="tab ${t==="exam"?"active":""}" data-route="exam">408 考研 <span class="tab-sub">大纲顺序</span></button>
        </div>
      </div>

      <div class="route">
        ${r.map((p,s)=>{const c=e.chapters[p.id]||{answers:{}},h=Object.keys(c.answers||{}).length,u=(p.quiz||[]).length,m=_e(p,u),f=Ke(p.id),g=(o.optional||[]).includes(p.id);return`
              <div class="route-item ${m>=1?"done":s===0||h>0?"current":""}">
                <div class="route-node"><span>${String(s).padStart(2,"0")}</span></div>
                <a class="chapter-card" href="#/ch/${p.slug}">
                  <div class="cc-top">
                    <span class="cc-title">${E(p.title)}</span>
                    ${p.tags.slice(0,2).map(x=>`<span class="badge">${E(x)}</span>`).join("")}
                    ${g?'<span class="badge amber">选学</span>':""}
                    <span class="spacer" style="flex:1"></span>
                    ${Un(p.level)}
                  </div>
                  <div class="cc-sub">第 ${String(s).padStart(2,"0")} 站 · ${p.subtitle}</div>
                  <div class="cc-desc">${E(p.lead).slice(0,96)}…</div>
                  <div class="cc-foot">
                    <span>约 ${p.minutes} 分钟</span>
                    <span>${(p.quiz||[]).length} 题自测</span>
                    ${h?`<span>已答 ${h} · 对 ${f.right}</span>`:"<span>未开始</span>"}
                    <span class="spacer" style="flex:1"></span>
                    <span class="cc-progress"><i style="width:${Math.round(m*100)}%"></i></span>
                    <span>${Math.round(m*100)}%</span>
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
  `,n.querySelectorAll("[data-route]").forEach(p=>{p.addEventListener("click",()=>{Ct(p.dataset.route),$t(n)})})}const Wn=new Set(["def","return","if","elif","else","for","while","in","not","and","or","None","True","False","class","import","from","as","break","continue","pass","lambda","yield","with","try","except","raise","is","global","nonlocal","del","assert","async","await"]),Gn=new Set(["len","range","print","min","max","sum","sorted","list","dict","set","int","str","float","bool","enumerate","zip","abs","any","all","hash","ord","chr","append","pop","self","heapq","defaultdict","deque","inf"]),kt=new Set(["int","void","char","float","double","long","short","unsigned","signed","struct","typedef","return","if","else","for","while","do","switch","case","default","break","continue","const","static","sizeof","NULL","true","false","bool","include","define"]),Jn=new Set(["malloc","free","printf","scanf","memset","memcpy","strlen","swap"]),rt=new Set(["public","private","protected","class","interface","static","final","abstract","extends","implements","this","super","new","null","true","false","synchronized","instanceof","import","package","throws","throw","try","catch","finally","byte","short","Integer","String","StringBuilder","Character","Boolean","Long","Double","List","ArrayList","Map","HashMap","Set","HashSet","Deque","ArrayDeque","Queue","LinkedList","PriorityQueue","Stack","Arrays","Collections","Objects","Math","TreeNode","ListNode","Node","Iterator"]),at=new Set([...kt,"class","public","private","protected","template","typename","namespace","using","new","delete","nullptr","auto","vector","string","unordered_map","unordered_set","map","set","queue","stack","priority_queue","pair","sort","size_t","cout","endl","min","max","INT_MAX","INT_MIN","swap","begin","end","push_back","pop_back","emplace_back"]),Yn=/(\/\/[^\n]*|#[^\n]*)|("""[\s\S]*?"""|'''[\s\S]*?'''|"(?:[^"\\\n]|\\.)*"|'(?:[^'\\\n]|\\.)*')|(\b\d+(?:\.\d+)?\b)|([A-Za-z_]\w*)/g;function ge(n){return n.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;")}function Lt(n,e="py"){const t=e==="py",o=t?Wn:e==="java"?rt:e==="cpp"?at:kt,i=t?Gn:e==="java"?rt:e==="cpp"?at:Jn;let r="",l=0;for(const d of n.matchAll(Yn)){const[a]=d,p=d.index;p>l&&(r+=ge(n.slice(l,p)));const s=n.slice(p+a.length);d[1]?r+=`<span class="cm">${ge(a)}</span>`:d[2]?r+=`<span class="st">${ge(a)}</span>`:d[3]?r+=`<span class="num">${a}</span>`:d[4]&&(o.has(a)?r+=`<span class="kw">${a}</span>`:i.has(a)?r+=`<span class="fn">${a}</span>`:/^\s*\(/.test(s)?r+=`<span class="fn">${a}</span>`:r+=ge(a)),l=p+a.length}return l<n.length&&(r+=ge(n.slice(l))),r||"&nbsp;"}function Zn(n,e="py"){return n.split(`
`).map(t=>Lt(t,e)).join(`
`)}const dt=n=>String(n).padStart(2,"0");function eo(n,e,t){const o={};e.inputs?.forEach(k=>{o[k.key]=k.value});const i=document.createElement("section");i.className="lab card",i.id=`lab-${e.id}`;const r=(e.inputs||[]).map(k=>{if(k.type==="select"){const M=(k.options||[]).map(F=>{const ie=typeof F=="object"?F.value:F,ue=typeof F=="object"?F.label:F;return`<option value="${ie}" ${String(o[k.key])===String(ie)?"selected":""}>${ue}</option>`});return`<div class="field"><label for="in-${e.id}-${k.key}">${k.label}</label>
          <select id="in-${e.id}-${k.key}" data-key="${k.key}">${M.join("")}</select></div>`}const _=k.type==="number"?"number":"text";return`<div class="${k.wide?"field wide":"field"}"><label for="in-${e.id}-${k.key}">${k.label}</label>
        <input id="in-${e.id}-${k.key}" data-key="${k.key}" type="${_}" value="${o[k.key]}" ${k.min!==void 0?`min="${k.min}"`:""} ${k.max!==void 0?`max="${k.max}"`:""} ${k.step?`step="${k.step}"`:""} spellcheck="false"></div>`}).join("");i.innerHTML=`
    <div class="lab-head">
      <div class="lab-head-main">
        <div class="lab-kicker">LAB ${dt(t)}</div>
        <h3>${e.title}</h3>
        <p>${e.desc||""}</p>
      </div>
      <div class="lab-inputs">
        ${r}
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
          <button class="ctrl primary" data-act="play" aria-label="播放">${V.play}<span>播放</span></button>
          <button class="ctrl" data-act="prev" aria-label="上一步">${V.prev}</button>
          <button class="ctrl" data-act="next" aria-label="下一步">${V.next}</button>
          <button class="ctrl" data-act="reset" aria-label="重置">${V.reset}</button>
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
          <button class="ctrl" data-act="full" aria-label="全屏查看动画" title="全屏查看动画">⛶</button>
        </div>
      </div>
      <aside class="lab-side">
        <div class="side-tabs"><button class="side-tab active">Python · 对照代码</button></div>
        <div class="code-scroll" tabindex="0" role="group" aria-label="对照代码（可用键盘滚动）"><pre class="code-block"></pre></div>
        <div class="lab-note">${e.note||"动画与右侧代码同步：执行到哪一行，对应代码就会高亮。"}</div>
      </aside>
    </div>
  `,n.appendChild(i);const l=i.querySelector("canvas"),d=i.querySelector(".code-block"),a=i.querySelector(".stage-caption .cap-text"),p=i.querySelector(".cap-idx"),s=i.querySelector(".stage-stats"),c=i.querySelector(".scrub input"),h=i.querySelector(".ticks"),u=i.querySelector('[data-act="play"]'),m=(e.code||"").split(`
`).map((k,_)=>{const w=document.createElement("div");return w.className="code-line",w.dataset.line=_+1,w.innerHTML=`<span class="ln" aria-hidden="true">${_+1}</span><span class="src">${Lt(k,"py")}</span>`,w});d.append(...m);const f=i.querySelector(".speed-select"),g=me().settings.speed||1;f.value=String(g);let b=[],x=[];function y(k){const _=Array.isArray(k)?k:k?[k]:[];x.forEach(w=>{const M=d.querySelector(`[data-line="${w}"]`);M&&M.classList.remove("hi")}),x=_,_.forEach(w=>{const M=d.querySelector(`[data-line="${w}"]`);M&&M.classList.add("hi")})}function O({index:k,total:_,frame:w,playing:M}){w&&(a.textContent=w.caption||"",p.textContent=dt(k+1),s.innerHTML=Object.entries(w.stats||{}).map(([F,ie])=>`<span class="stat-pill">${F} <b>${ie}</b></span>`).join(""),y(w.codeLine)),c.max=String(Math.max(0,_-1)),c.value=String(k),h.textContent=`${k+1} / ${_}`,u.innerHTML=M?`${V.pause}<span>暂停</span>`:`${V.play}<span>播放</span>`}const L=pn({canvas:l,frames:[],interval:1050,onUpdate:O});L.setSpeed(Number(g)||1);function $({keepIndex:k=!1}={}){try{const _=e.build({...o});if(b=Array.isArray(_)?_:_.frames||[],!b.length)throw new Error("没有生成动画帧");L.setFrames(b,{keepIndex:k})}catch(_){b=[{caption:`参数无法解析：${_.message}`,els:[{t:"text",x:500,y:240,text:"请输入合法参数后重试",size:18,color:"rose",align:"center",bold:!0},{t:"text",x:500,y:272,text:"例如：5, 2, 9, 1, 7",size:12,color:"muted",align:"center"}]}],L.setFrames(b,{keepIndex:!1})}}let S=null;i.querySelectorAll("[data-key]").forEach(k=>{const _=()=>{const{key:w}=k.dataset;o[w]=k.value,clearTimeout(S),S=setTimeout(()=>$(),260)};k.addEventListener("input",_),k.addEventListener("change",_)});const A=i.querySelector("[data-random]");A&&A.addEventListener("click",()=>{const k=e.randomize(o);Object.assign(o,k),i.querySelectorAll("[data-key]").forEach(_=>{o[_.dataset.key]!==void 0&&(_.value=o[_.dataset.key])}),$()}),i.querySelector('[data-act="play"]').addEventListener("click",()=>L.toggle()),i.querySelector('[data-act="prev"]').addEventListener("click",()=>L.prev()),i.querySelector('[data-act="next"]').addEventListener("click",()=>L.next()),i.querySelector('[data-act="reset"]').addEventListener("click",()=>L.reset()),c.addEventListener("input",()=>{L.pause(),L.seek(Number(c.value))}),f.addEventListener("change",()=>{L.setSpeed(Number(f.value)),Nt(f.value)});const C=i.querySelector('[data-act="full"]'),B=()=>{const k=i.classList.toggle("is-full");document.body.classList.toggle("lab-fulling",k),C.textContent=k?"⤡":"⛶",C.setAttribute("aria-label",k?"退出全屏":"全屏查看动画"),C.setAttribute("title",k?"退出全屏":"全屏查看动画")};C.addEventListener("click",B);const P=k=>{k.key==="Escape"&&i.classList.contains("is-full")&&B()};return document.addEventListener("keydown",P),$(),{el:i,player:L,destroy:()=>{clearTimeout(S),document.removeEventListener("keydown",P),i.classList.remove("is-full"),document.body.classList.remove("lab-fulling"),L.destroy()}}}const to={concept:"概念",trace:"推演",code:"代码"};function no(n,e,{onChange:t}={}){const o=e.quiz||[],i=document.createElement("div");i.className="quiz",i.innerHTML=`
    <div class="quiz-bar">
      <div><span class="score" data-score role="status" aria-live="polite">0</span><span class="mono muted"> / ${o.length}</span>
        <div class="stat-note" data-acc>尚未作答</div>
      </div>
      <div class="spacer"></div>
      <button class="btn btn-ghost btn-sm" data-reset>重做本章自测</button>
    </div>
    <div class="q-list"></div>
  `,n.appendChild(i);const r=i.querySelector(".q-list"),l=i.querySelector("[data-score]"),d=i.querySelector("[data-acc]");function a(){const{right:s,answered:c}=Ke(e.id);l.textContent=String(s),c?d.textContent=`已答 ${c} 题 · 正确率 ${Math.round(s/c*100)}%`:d.textContent="尚未作答"}function p(){r.innerHTML="";const c=me().chapters[e.id]||{answers:{}};o.forEach((h,u)=>{const m=c.answers?.[u],f=document.createElement("div");f.className="q-card",f.innerHTML=`
        <div class="q-head">
          <span class="q-num">Q${u+1}</span>
          <div class="q-stem">${h.q}</div>
          <span class="badge">${to[h.type]||"概念"}</span>
        </div>
        <div class="q-options" role="group" aria-label="第 ${u+1} 题选项">
          ${h.options.map((y,O)=>`<button class="opt" data-oi="${O}" aria-pressed="false"><span class="key">${"ABCD"[O]}</span><span>${y}</span></button>`).join("")}
        </div>
        <div class="q-explain" aria-live="polite"><b>解析：</b>${h.explain}</div>
      `,r.appendChild(f);const g=[...f.querySelectorAll(".opt")],b=f.querySelector(".q-explain"),x=y=>{g.forEach((O,L)=>{O.disabled=!0,O.setAttribute("aria-disabled","true"),O.setAttribute("aria-pressed",String(L===y)),L===h.answer?O.classList.add("correct"):L===y&&O.classList.add("wrong")}),b.classList.add("show"),y!==h.answer&&b.classList.add("bad")};m&&(x(m.chosen),a()),g.forEach(y=>{y.addEventListener("click",()=>{if(y.disabled)return;const O=Number(y.dataset.oi),{correct:L}=Vt(e.id,e.title,h,u,O);x(O),L?b.classList.remove("bad"):b.classList.add("bad"),a(),t&&t()})})}),a()}return i.querySelector("[data-reset]").addEventListener("click",()=>{It(e.id),p(),t&&t()}),p(),{refresh:p}}const ct=n=>String(n).padStart(2,"0");function oo(n,e,t){Ft(e.id);const o=e.quiz||[],{prev:i,next:r}=Kn(e.id,t),d=He(t).findIndex(w=>w.id===e.id),a=d>=0?d:e.num;let p=0;const s=[],c=e.blocks.map(w=>{if(w.type==="section")return p+=1,s.push({id:w.id,label:w.title,kind:"section"}),`<section class="content-section" id="${w.id}" data-toc="${w.id}">
          <h2><span class="num">${ct(p)}</span>${w.title}</h2>
          <div class="prose">${w.html}</div>
        </section>`;const M=e.labs[w.id];return s.push({id:`lab-${w.id}`,label:`实验 · ${M?.title||"交互动画"}`,kind:"lab"}),`<div class="content-section" id="lab-${w.id}" data-toc="lab-${w.id}" style="padding-top:26px">
        <div id="lab-host-${w.id}"></div>
      </div>`}).join(""),h=(e.codes||[]).map((w,M)=>`<button class="code-lang-btn ${M===0?"active":""}" data-lang="${M}">${E(w.name)}</button>`).join(""),u=e.complexity&&e.complexity.rows?.length?`<section class="content-section" id="complexity" data-toc="complexity">
          <h2><span class="num">CP</span>复杂度速查</h2>
          <div class="prose"><p>${e.complexity.title||""}下表按常见操作列出平均 / 最坏时间与额外空间，建议对照动画自己推一遍。</p></div>
          <div class="table-wrap">
            <table>
              <thead><tr><th>操作</th><th>平均</th><th>最坏</th><th>额外空间</th><th>说明</th></tr></thead>
              <tbody>
                ${e.complexity.rows.map(w=>`<tr><td>${w[0]}</td><td><code>${w[1]}</code></td><td><code>${w[2]}</code></td><td><code>${w[3]}</code></td><td>${w[4]||""}</td></tr>`).join("")}
              </tbody>
            </table>
          </div>
        </section>`:"",m=`
    <section class="content-section" id="exam" data-toc="exam">
      <h2><span class="num">408</span>考点与易错</h2>
      <div class="grid-2">
        <div class="info-panel exam">
          <h4><span class="badge violet">408 考点</span> 必须拿下</h4>
          <ul>${(e.exam?.points||[]).map(w=>`<li>${w}</li>`).join("")}</ul>
        </div>
        <div class="info-panel">
          <h4><span class="badge rose">易错</span> 出题人常挖的坑</h4>
          <ul>${(e.exam?.pitfalls||[]).map(w=>`<li>${w}</li>`).join("")}</ul>
        </div>
      </div>
    </section>
  `,f=`
    <section class="content-section" id="interview" data-toc="interview">
      <h2><span class="num">JOB</span>面试怎么问</h2>
      <div class="grid-2">
        <div class="info-panel job">
          <h4><span class="badge cyan">面试</span> 答题要点</h4>
          <ul>${(e.interview?.points||[]).map(w=>`<li>${w}</li>`).join("")}</ul>
        </div>
        <div class="info-panel">
          <h4>推荐题目</h4>
          <div class="problem-list">
            ${(e.interview?.problems||[]).map(w=>`<a class="problem" href="${w.url}" target="_blank" rel="noopener noreferrer">
                  <span class="p-name">${E(w.name)}</span>
                  <span class="p-diff ${w.diff}">${w.diff}</span>
                  <span class="p-arrow">↗</span>
                </a>`).join("")}
          </div>
        </div>
      </div>
    </section>
  `,g=`
    <section class="content-section" id="resources" data-toc="resources">
      <h2><span class="num">REF</span>延伸阅读（均已核验可访问）</h2>
      <div class="res-list">
        ${(e.resources||[]).map(w=>`<a class="res-item" href="${w.url}" target="_blank" rel="noopener noreferrer">
              <div class="r-name">${E(w.name)} ${V.arrow}</div>
              <div class="r-note">${E(w.note)}</div>
              <div class="r-url">${E(w.url)}</div>
            </a>`).join("")}
      </div>
    </section>
  `;n.innerHTML=`
    <div class="page-enter chapter-layout">
      <aside class="toc">
        <div class="toc-title">本章导览</div>
        ${s.map(w=>`<a href="#${w.id}" data-toc-link="${w.id}" class="${w.kind==="lab"?"toc-lab":""}">${w.kind==="lab"?"▸ ":""}${E(w.label)}</a>`).join("")}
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
          <div class="crumb"><a href="#/">首页</a> <span>/</span> <span>第 ${ct(a)} 章</span></div>
          <h1>${E(e.title)}</h1>
          <div class="muted" style="margin-top:6px;font-size:14px">${E(e.subtitle)}</div>
          <p class="lead">${e.lead}</p>
          <div class="chapter-tags">
            ${e.tags.map(w=>`<span class="badge cyan">${E(w)}</span>`).join("")}
            <span class="badge">难度 ${"●".repeat(e.level)}${"○".repeat(5-e.level)}</span>
            <span class="badge">约 ${e.minutes} 分钟</span>
            <span class="badge">${o.length} 题自测</span>
          </div>
          <div class="goal-box">
            <h4>学完你应该能</h4>
            <ul>${e.goals.map(w=>`<li>${w}</li>`).join("")}</ul>
          </div>
        </header>

        ${c}

        <section class="content-section" id="codes" data-toc="codes">
          <h2><span class="num">CODE</span>完整实现（Python + C 伪代码）</h2>
          <div class="prose"><p>动画演示用的是 Python 版本，便于对照；C 伪代码贴近 408 答题规范，考试时按这个风格写即可。</p></div>
          <div class="code-card">
            <div class="code-card-head">
              <div class="dots"><i></i><i></i><i></i></div>
              ${h}
              <button class="btn btn-ghost btn-sm copy-btn" data-copy>${V.copy}<span>复制</span></button>
            </div>
            <pre data-code-body tabindex="0" aria-label="本章完整代码"></pre>
          </div>
        </section>

        ${u}
        ${m}
        ${f}

        <section class="content-section" id="quiz" data-toc="quiz">
          <h2><span class="num">QUIZ</span>本章自测</h2>
          <div class="prose"><p>选完立即判分并给出解析；答错的题会自动进入<a href="#/notebook">错题本</a>，之后可以反复重做。</p></div>
          <div id="quiz-host"></div>
        </section>

        <section class="content-section" id="progress-panel">
          <div id="progress-card"></div>
        </section>

        ${g}

        <nav class="chapter-nav">
          ${i?`<a class="chnav" href="#/ch/${i.slug}"><span class="dir">← 上一章</span><span class="nm">${E(i.title)}</span></a>`:'<span class="chnav disabled"><span class="dir">← 上一章</span><span class="nm">已经是第一章</span></span>'}
          ${r?`<a class="chnav next" href="#/ch/${r.slug}"><span class="dir">下一章 →</span><span class="nm">${E(r.title)}</span></a>`:'<span class="chnav next disabled"><span class="dir">下一章 →</span><span class="nm">已经是最后一章</span></span>'}
        </nav>
      </div>
    </div>
  `;const b=n.querySelector("[data-code-body]"),x=[...n.querySelectorAll("[data-lang]")];let y=0;const O=()=>{const w=e.codes[y];b.innerHTML=Zn(w.code,w.lang),x.forEach(M=>M.classList.toggle("active",Number(M.dataset.lang)===y))};x.forEach(w=>w.addEventListener("click",()=>{y=Number(w.dataset.lang),O()})),e.codes?.length&&O(),n.querySelector("[data-copy]")?.addEventListener("click",async()=>{const w=e.codes[y]?.code||"";try{await navigator.clipboard.writeText(w),re("代码已复制")}catch{re("浏览器拒绝了复制权限","bad")}}),e.blocks.filter(w=>w.type==="lab").forEach((w,M)=>{const F=n.querySelector(`#lab-host-${w.id}`);F&&e.labs[w.id]&&eo(F,e.labs[w.id],M+1)});const L=n.querySelector("#quiz-host"),$=n.querySelector("#progress-card");function S(){const w=pe(e.id),M=Ke(e.id),F=Math.round(_e(e,o.length)*100);$.innerHTML=`
      <div class="info-panel" style="display:flex;gap:18px;align-items:center;flex-wrap:wrap">
        <div style="flex:none">${ut(F,64,7)}</div>
        <div style="flex:1;min-width:200px">
          <h4 style="margin:0 0 4px">本章完成度 ${F}%</h4>
          <p class="muted" style="font-size:13px">已答 ${M.answered} / ${o.length} 题，答对 ${M.right} 题。${w.done?"你已标记本章完成。":"读完全部小节并做完自测后，可以标记完成。"}</p>
        </div>
        <button class="btn ${w.done?"btn-ghost":""}" data-done ${w.done?"disabled":""}>
          ${w.done?`${V.check} 已完成`:"标记本章完成"}
        </button>
      </div>
    `,$.querySelector("[data-done]")?.addEventListener("click",()=>{Dt(e.id,!0),re("已标记本章完成，继续保持"),S()})}S(),no(L,e,{onChange:S});const A=[...n.querySelectorAll("[data-toc-link]")],C=A.map(w=>({link:w,node:document.getElementById(w.dataset.tocLink)})).filter(w=>w.node);let B=null;const P=()=>{B||(B=requestAnimationFrame(()=>{B=null;let w=C[0];C.forEach(M=>{M.node.getBoundingClientRect().top<130&&(w=M)}),A.forEach(M=>M.classList.toggle("active",M===w?.link))}))};window.addEventListener("scroll",P,{passive:!0}),P(),A.forEach(w=>{w.addEventListener("click",M=>{M.preventDefault();const F=document.getElementById(w.dataset.tocLink);if(!F)return;const ie=F.getBoundingClientRect().top+window.scrollY-78;window.scrollTo({top:ie,behavior:"smooth"});const ue=window.location.hash.split("?")[1];history.replaceState(null,"",`#/ch/${e.slug}`+(ue?`?${ue}`:""))})});const k=window.location.hash.split("?")[1]||"",_=new URLSearchParams(k).get("lab");if(_){const w=()=>{const M=document.getElementById(`lab-${_}`);if(!M)return;const F=document.documentElement,ie=F.style.scrollBehavior;F.style.scrollBehavior="auto";const ue=M.getBoundingClientRect().top+window.scrollY-78;window.scrollTo({top:ue,behavior:"auto"}),F.style.scrollBehavior=ie,M.classList.add("lab-flash"),setTimeout(()=>M.classList.remove("lab-flash"),1800)};requestAnimationFrame(w),[260,700,1400].forEach(M=>setTimeout(w,M))}return()=>{window.removeEventListener("scroll",P),B&&cancelAnimationFrame(B)}}function pt(n){return n.innerHTML=`
    <div class="page-enter empty-state">
      <div class="big">404</div>
      <p>没有找到这个页面或章节。</p>
      <p style="margin-top:14px"><a class="btn" href="#/">回到学习路线</a></p>
    </div>
  `,()=>{}}function io(n){let e=!1;function t(){const o=ke({includeResolved:e}),i=ke().length,r=ke({includeResolved:!0}).filter(l=>l.resolved).length;n.innerHTML=`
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
          <div class="stat-card"><div class="stat-label">待复习</div><div class="stat-value">${i}<small>题</small></div><div class="stat-note">建议隔天重做</div></div>
          <div class="stat-card"><div class="stat-label">已掌握</div><div class="stat-value">${r}<small>题</small></div><div class="stat-note">重做正确或手动标记</div></div>
          <div class="stat-card"><div class="stat-label">覆盖章节</div><div class="stat-value">${new Set(ke({includeResolved:!0}).map(l=>l.chapterId)).size}<small>章</small></div><div class="stat-note">回到对应章节复习</div></div>
          <div class="stat-card"><div class="stat-label">建议</div><div class="stat-value" style="font-size:15px;line-height:1.5;margin-top:10px">先看解析<br>再重做动画</div><div class="stat-note">理解 &gt; 记忆</div></div>
        </div>

        ${o.length?o.map(l=>`<div class="wrong-item">
                    <div class="wrong-meta">
                      <span class="badge cyan">${E(l.chapterTitle)}</span>
                      <span class="badge">Q${l.qi+1}</span>
                      ${l.attempts>1?`<span class="badge rose">错 ${l.attempts} 次</span>`:""}
                      <span>${new Date(l.at).toLocaleDateString("zh-CN")}</span>
                      ${l.resolved?'<span class="badge green">已掌握</span>':""}
                      <span style="flex:1"></span>
                      <a href="#/ch/${so(l.chapterId)}" class="badge cyan" style="text-decoration:none">回到章节 →</a>
                    </div>
                    <div class="wrong-stem">${E(l.stem).replace(/\n/g,"<br>")}</div>
                    <div class="wrong-answer">你的答案：<span class="bad">${E(l.chosenText)}</span></div>
                    <div class="wrong-answer">正确答案：<span class="good">${E(l.answerText)}</span></div>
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
    `,n.querySelector("[data-toggle]")?.addEventListener("click",()=>{e=!e,t()}),n.querySelector("[data-clear]")?.addEventListener("click",()=>{Ht(),re("已清理已掌握的错题"),t()}),n.querySelectorAll("[data-resolve]").forEach(l=>{l.addEventListener("click",()=>{Kt(l.dataset.resolve),re("已标记掌握"),t()})}),n.querySelectorAll("[data-remove]").forEach(l=>{l.addEventListener("click",()=>{Xt(l.dataset.remove),t()})})}return t(),()=>{}}function so(n){return xt.get(n)?.slug||"complexity"}function jt(n){const e=gt(ne),t=Object.values(yt);return n.innerHTML=`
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
            ${ne.map(o=>`<li>${E(o.title)}</li>`).join("")}
          </ul>
          <p style="margin-top:10px">题目链接指向 LeetCode 中文站原题，不复制题面，尊重版权；解析为本站原创。</p>
        </div>
      </div>

      <h2 class="section-title" style="margin-top:34px">权威资料清单</h2>
      <div class="res-list">
        ${t.map(o=>`<a class="res-item" href="${o.url}" target="_blank" rel="noopener noreferrer">
              <div class="r-name">${E(o.name)} ↗</div>
              <div class="r-note">${E(o.note)}</div>
              <div class="r-url">${E(o.url)}</div>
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
          <p>构建产物是纯静态文件，推到 <code>gh-pages</code> 分支即可发布（当前站点就是这么部署的）：</p>
          <div class="code-card" style="margin-top:10px">
            <div class="code-card-head"><div class="dots"><i></i><i></i><i></i></div><span class="mono" style="font-size:11.5px;color:var(--muted)">终端</span></div>
            <pre style="max-height:none">npm run build
# 把 dist/ 的内容推到 gh-pages 分支根目录
git push origin gh-pages</pre>
          </div>
          <p style="margin-top:10px">仓库 Settings → Pages → Source 选择 <code>Deploy from a branch</code> +
            <code>gh-pages</code> 即可。若要每次推送自动发布，需仓库令牌带 <code>workflow</code> 权限并提交 GitHub Actions 工作流。</p>
          <p style="margin-top:8px">本地开发：<code>npm install</code> → <code>npm run dev</code>；构建：<code>npm run build</code>。</p>
        </div>
      </div>

      <h2 class="section-title" style="margin-top:34px">你的数据</h2>
      <div class="about-card card">
        <p>当前学习数据：总进度 ${e.progress}%，已答 ${e.answered} 题，正确率 ${e.accuracy}%，连续学习 ${e.streak} 天。</p>
        <p style="margin-top:8px">所有数据只保存在当前浏览器的 localStorage 中，清理浏览器数据或换设备会丢失。不会上传到任何服务器。</p>
        <div style="margin-top:14px;display:flex;gap:8px;flex-wrap:wrap">
          <button class="btn btn-sm" data-export>导出进度 JSON</button>
          <label class="btn btn-ghost btn-sm" style="cursor:pointer">
            导入进度 JSON<input type="file" accept="application/json,.json" hidden data-import />
          </label>
          <button class="btn btn-ghost btn-sm" data-reset>清空全部学习数据</button>
        </div>
        <p class="muted" style="margin-top:10px;font-size:12.5px">
          换电脑 / 换浏览器时：先在旧设备导出，再在新设备导入，进度、错题本、打卡记录都会恢复。
        </p>
      </div>

      <p class="muted" style="font-size:12px;margin-top:26px">
        本站用于个人学习，算法思想属于公共知识；外部链接与题目版权归各自作者与平台所有。若发现内容错误，欢迎在仓库提 issue。
      </p>
    </div>
  `,n.querySelector("[data-reset]")?.addEventListener("click",()=>{window.confirm("确定清空全部学习数据？此操作不可撤销。")&&(Rt(),re("已清空学习数据"),jt(n))}),n.querySelector("[data-export]")?.addEventListener("click",()=>{const o=JSON.stringify(Qt(),null,2),i=new Blob([o],{type:"application/json"}),r=document.createElement("a");r.href=URL.createObjectURL(i),r.download=`algolab-progress-${new Date().toISOString().slice(0,10)}.json`,r.click(),setTimeout(()=>URL.revokeObjectURL(r.href),4e3),re("进度已导出")}),n.querySelector("[data-import]")?.addEventListener("change",async o=>{const i=o.target.files?.[0];if(i)try{const r=await i.text(),l=JSON.parse(r);if(!l||typeof l!="object"||!l.chapters)throw new Error("格式不对");if(!window.confirm("导入会覆盖当前浏览器的学习数据，确定继续？"))return;localStorage.setItem("algolab.state.v1",JSON.stringify(l)),location.reload()}catch{re("导入失败：不是有效的进度文件","bad")}}),()=>{}}const St=document.getElementById("app");St.innerHTML="";document.getElementById("boot")?.remove();try{!localStorage.getItem("algolab.state.v1")&&window.matchMedia?.("(prefers-color-scheme: light)").matches&&ft("light")}catch{}const Re=document.createElement("main");Re.className="main";const J=document.createElement("div");J.className="container";Re.appendChild(J);St.append(mn(),Re,fn());qt([{path:"/",page:"home",title:"学习路线"},{path:"/ch/:slug",page:"chapter"},{path:"/templates",page:"templates",title:"手撕模板墙"},{path:"/problems",page:"problems",title:"题单映射"},{path:"/notebook",page:"notebook",title:"错题本"},{path:"/about",page:"about",title:"关于与资料"},{path:"*",page:"notFound",title:"页面不存在"}]);let G=null;async function lo(n){const{route:e,params:t,path:o}=n;if(G){try{G()}catch{}G=null}un(),J.innerHTML="",window.scrollTo({top:0,behavior:"instant"}),gn(o.startsWith("/ch")||o==="/"?"home":o==="/notebook"?"notebook":o==="/templates"?"templates":o==="/problems"?"problems":o==="/about"?"about":""),bn();const i=me().settings.route||"sde";switch(e?.page){case"home":G=$t(J)||null;break;case"chapter":{const r=In.get(t.slug);if(!r){G=pt(J);break}document.title=`第 ${r.num} 章 ${r.title} · 算法实验室`,G=oo(J,r,Xe(i).key)||null;break}case"notebook":G=io(J)||null;break;case"templates":{G=(await qe(()=>import("./templates-Bl0IrhPu.js"),__vite__mapDeps([0,1,2]),import.meta.url)).renderTemplates(J)||null;break}case"problems":{G=(await qe(()=>import("./problems-D5oLw5A-.js"),__vite__mapDeps([3,4,2]),import.meta.url)).renderProblems(J)||null;break}case"about":G=jt(J)||null;break;default:G=pt(J)}}Et(lo);Qn();"serviceWorker"in navigator&&location.protocol==="https:"&&window.addEventListener("load",()=>{navigator.serviceWorker.register("./sw.js").catch(()=>{})});export{ne as a,xt as c,E as e,Zn as h,V as i,re as t};
