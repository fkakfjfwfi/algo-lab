import{problems as o,PROBLEM_SETS as v}from"./problems-WXwogb65.js";import{e as l,a as S}from"./index-CtJx-y1b.js";import{l as L}from"./lc-slugs-CPY8yoYV.js";const g={easy:{label:"简单",color:"green"},medium:{label:"中等",color:"amber"},hard:{label:"困难",color:"rose"}},k={hot100:100,offer:75};function A(r){let i="hot100",h="",b="all";const m=[...new Set(o.map(a=>a.topic))].sort((a,e)=>a.localeCompare(e,"zh"));r.innerHTML=`
    <div class="page-enter">
      <header class="tpl-hero">
        <div class="hero-eyebrow"><span class="dot"></span> 刷题地图 · 每题都告诉你去看哪个动画</div>
        <h1>题单映射</h1>
        <p class="hero-sub">
          同样的题单，别家只给链接。这里把 ${o.length} 道经典题按<strong>站内章节重组</strong>，
          并标出「这题对应哪个交互动画」——刷到不会的题，先回去把对应的动画拖两遍，再回来写代码。
        </p>
        <div class="hero-meta">
          <span class="stat-pill">题目 <b class="t-cyan">${o.length}</b></span>
          <span class="stat-pill">覆盖章节 <b class="t-violet">${new Set(o.map(a=>a.chapter)).size}</b></span>
          <span class="stat-pill">有对应动画 <b class="t-green">${o.filter(a=>a.lab).length}</b></span>
        </div>
      </header>

      <div class="tpl-toolbar">
        <div class="tpl-search">
          <input type="search" data-q placeholder="搜题名、题号、手法…" aria-label="搜索题目" />
        </div>
        <div class="tpl-langs" aria-label="题单">
          ${v.map(a=>{const e=o.filter(p=>p.sets.includes(a.key)).length,n=k[a.key],t=n?`${l(a.name)} · ${e}/${n}`:`${l(a.name)} · ${e}`;return`<button class="lang-tab ${a.key===i?"active":""}" data-set="${a.key}" aria-pressed="${a.key===i}">${t}</button>`}).join("")}
        </div>
      </div>

      <div class="tpl-cats" aria-label="主题">
        <button class="chip active" data-topic="all">全部主题</button>
        ${m.map(a=>`<button class="chip" data-topic="${l(a)}">${l(a)}</button>`).join("")}
      </div>

      <p class="prose-tip" data-set-note></p>
      <div class="pb-list" data-list></div>
    </div>
  `;const f=r.querySelector("[data-list]"),y=r.querySelector("[data-set-note]"),u=r.querySelector("[data-q]");function E(){const a=h.trim().toLowerCase();return o.filter(e=>!e.sets.includes(i)||b!=="all"&&e.topic!==b?!1:a?[e.name,e.hint,e.topic,String(e.no??""),e.offer?`offer${e.offer}`:""].join(" ").toLowerCase().includes(a):!0)}function c(){const a=v.find(t=>t.key===i);y.textContent=a?a.note:"";const e=E();if(!e.length){f.innerHTML='<div class="empty-state"><div class="big">∅</div><p>这套题单里没有匹配的题，换个关键词或主题。</p></div>';return}const n=new Map;e.forEach(t=>{n.has(t.chapter)||n.set(t.chapter,[]),n.get(t.chapter).push(t)}),f.innerHTML=S.filter(t=>n.has(t.id)).map(t=>{const p=n.get(t.id).sort((s,d)=>(s.no??9999)-(d.no??9999));return`<section class="pb-group">
          <div class="pb-group-head">
            <h3>${l(t.title)}</h3>
            <span class="badge">${t.tags[0]}</span>
            <span class="pb-spacer"></span>
            <span class="muted mono">${p.length} 题</span>
            <a class="badge cyan" href="#/ch/${t.slug}" style="text-decoration:none">进入本章 →</a>
          </div>
          <div class="pb-rows">
            ${p.map(s=>{const d=g[s.diff]||g.medium,$=s.lab&&t.labs?.[s.lab]?.title||"";return`<div class="pb-row">
                  <span class="pb-no mono">${s.no??"—"}</span>
                  <a class="pb-name" href="${L(s.no)}" target="_blank" rel="noopener noreferrer">${l(s.name)}</a>
                  <span class="badge ${d.color}">${d.label}</span>
                  <span class="badge">${l(s.topic)}</span>
                  ${s.offer?`<span class="badge violet">剑指 ${l(s.offer)}</span>`:""}
                  <span class="pb-hint">${l(s.hint)}</span>
                  ${s.lab?`<a class="pb-lab" href="#/ch/${t.slug}?lab=${s.lab}" title="${l($)}">▸ ${l($||"对应动画")}</a>`:'<span class="pb-lab off">无对应动画</span>'}
                </div>`}).join("")}
          </div>
        </section>`}).join("")}return u.addEventListener("input",()=>{h=u.value,c()}),r.querySelectorAll("[data-set]").forEach(a=>{a.addEventListener("click",()=>{i=a.dataset.set,r.querySelectorAll("[data-set]").forEach(e=>{e.classList.toggle("active",e===a),e.setAttribute("aria-pressed",String(e===a))}),c()})}),r.querySelectorAll("[data-topic]").forEach(a=>{a.addEventListener("click",()=>{b=a.dataset.topic,r.querySelectorAll("[data-topic]").forEach(e=>e.classList.toggle("active",e===a)),c()})}),c(),()=>{}}export{A as renderProblems};
