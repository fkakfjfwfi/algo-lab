import{templates as o,TEMPLATE_CATEGORIES as f}from"./templates-D9mBJfKP.js";import{e as d,t as b,c as q,i as w,h as S}from"./index-Bo9_bu89.js";import{l as j}from"./lc-slugs-CPY8yoYV.js";const m={high:{label:"高频",color:"green"},mid:{label:"中频",color:"amber"},low:{label:"低频",color:"violet"}},u=[{key:"java",label:"Java",hl:"java"},{key:"python",label:"Python",hl:"py"},{key:"cpp",label:"C++",hl:"cpp"}],A=()=>{const c=o.length,n=o.filter(l=>l.freq==="high").length,$=o.reduce((l,r)=>l+(r.java||"").split(`
`).length,0);return[["模板",`${c} 个`,"cyan"],["高频必背",`${n} 个`,"green"],["Java 代码量",`${$} 行`,"violet"]]};function M(c){let n="all",$="",l="java";const r=new Set(["quick-sort"]);c.innerHTML=`
    <div class="page-enter">
      <header class="tpl-hero">
        <div class="hero-eyebrow"><span class="dot"></span> 手撕环节 · 面试前 30 分钟过一遍</div>
        <h1>手撕模板墙</h1>
        <p class="hero-sub">
          23 个模板，全部是能在白板/记事本里现场默写、并直接通过 LeetCode 的完整实现。
          默认给 Java（国内校招主语言），可切 Python / C++。每个模板都写了「什么时候掏出来」和「最容易挂的地方」。
        </p>
        <div class="hero-meta">
          ${A().map(([a,e,t])=>`<span class="stat-pill">${a} <b class="t-${t}">${e}</b></span>`).join("")}
        </div>
      </header>

      <div class="tpl-toolbar">
        <div class="tpl-search">
          <input type="search" data-q placeholder="搜模板名、易错点、题号…" aria-label="搜索模板" />
        </div>
        <div class="tpl-langs" aria-label="代码语言">
          ${u.map(a=>`<button class="lang-tab ${a.key===l?"active":""}" data-lang="${a.key}" aria-pressed="${a.key===l}">${a.label}</button>`).join("")}
        </div>
      </div>

      <div class="tpl-cats" aria-label="模板分类">
        <button class="chip ${n==="all"?"active":""}" data-cat="all">全部 <i>${o.length}</i></button>
        ${f.map(a=>{const e=o.filter(t=>t.cat===a.key).length;return`<button class="chip ${n===a.key?"active":""}" data-cat="${a.key}">${d(a.name)} <i>${e}</i></button>`}).join("")}
      </div>

      <div class="tpl-list" data-list></div>
    </div>
  `;const v=c.querySelector("[data-list]"),y=c.querySelector("[data-q]");function k(a){const e=q.get(a.chapter),t=m[a.freq]||m.mid,i=r.has(a.id),g=a[l]||"",L=g.split(`
`).length;return`
      <article class="tpl-card ${i?"open":""}" data-id="${a.id}">
        <div class="tpl-head" data-toggle="${a.id}">
          <div class="tpl-title-row">
            <h3>${d(a.name)}</h3>
            <span class="badge ${t.color}">${t.label}</span>
            <span class="badge">${d((f.find(s=>s.key===a.cat)||{}).name||"")}</span>
            <span class="tpl-spacer"></span>
            <span class="tpl-toggle">${i?"收起 −":"展开代码 +"}</span>
          </div>
          <p class="tpl-when">${d(a.when)}</p>
          <div class="tpl-foot">
            <span class="mono muted">时间 ${d(a.time)}</span>
            <span class="mono muted">空间 ${d(a.space)}</span>
            ${e?`<a class="badge cyan" href="#/ch/${e.slug}" style="text-decoration:none">去看第 ${e.num} 章动画 →</a>`:""}
            ${(a.leetcode||[]).map(s=>`<a class="tpl-lc" href="${j(s)}" target="_blank" rel="noopener noreferrer">LC ${s}</a>`).join("")}
          </div>
        </div>
        ${i?`<div class="tpl-pits">
                <div class="tpl-pits-title">最容易挂的地方</div>
                <ul>${(a.pitfall||[]).map(s=>`<li>${d(s)}</li>`).join("")}</ul>
              </div>
              <div class="tpl-code-wrap">
                <div class="code-card-head">
                  <div class="dots"><i></i><i></i><i></i></div>
                  <span class="badge">${u.find(s=>s.key===l).label} · ${L} 行</span>
                  <span class="tpl-spacer"></span>
                  <button class="btn btn-ghost btn-sm" data-copy="${a.id}">${w.copy}<span>复制</span></button>
                  ${u.filter(s=>s.key!==l).map(s=>`<button class="btn btn-ghost btn-sm" data-switch="${a.id}:${s.key}">切到 ${s.label}</button>`).join("")}
                </div>
                <pre class="tpl-code">${S(g,u.find(s=>s.key===l).hl)}</pre>
              </div>`:""}
      </article>
    `}function E(){const a=$.trim().toLowerCase();return o.filter(e=>n!=="all"&&e.cat!==n?!1:a?[e.name,e.when,e.time,...e.pitfall||[],`lc${(e.leetcode||[]).join(" lc")}`].join(" ").toLowerCase().includes(a):!0)}function p(){const a=E();if(!a.length){v.innerHTML='<div class="empty-state"><div class="big">∅</div><p>没有匹配的模板，换个关键词试试。</p></div>';return}const e=f.map(i=>i.key),t={high:0,mid:1,low:2};a.sort((i,g)=>(t[i.freq]??1)-(t[g.freq]??1)||e.indexOf(i.cat)-e.indexOf(g.cat)),v.innerHTML=a.map(k).join("")}function h(){v.querySelectorAll("[data-toggle]").forEach(a=>{a.addEventListener("click",e=>{if(e.target.closest("a"))return;const t=a.dataset.toggle;r.has(t)?r.delete(t):r.add(t),p(),h()})}),v.querySelectorAll("[data-copy]").forEach(a=>{a.addEventListener("click",async()=>{const e=o.find(t=>t.id===a.dataset.copy);try{await navigator.clipboard.writeText(e[l]||""),b("已复制 "+u.find(t=>t.key===l).label+" 版本")}catch{b("浏览器拒绝了复制权限","bad")}})}),v.querySelectorAll("[data-switch]").forEach(a=>{a.addEventListener("click",()=>{const[e,t]=a.dataset.switch.split(":");l=t,r.add(e),c.querySelectorAll("[data-lang]").forEach(i=>{i.classList.toggle("active",i.dataset.lang===l),i.setAttribute("aria-pressed",String(i.dataset.lang===l))}),p(),h()})})}return y.addEventListener("input",()=>{$=y.value,p(),h()}),c.querySelectorAll("[data-cat]").forEach(a=>{a.addEventListener("click",()=>{n=a.dataset.cat,c.querySelectorAll("[data-cat]").forEach(e=>e.classList.toggle("active",e===a)),p(),h()})}),c.querySelectorAll("[data-lang]").forEach(a=>{a.addEventListener("click",()=>{l=a.dataset.lang,c.querySelectorAll("[data-lang]").forEach(e=>{e.classList.toggle("active",e===a),e.setAttribute("aria-pressed",String(e===a))}),p(),h()})}),p(),h(),()=>{}}export{M as renderTemplates};
