/** 题单映射：LeetCode / 剑指 Offer → 站内章节与动画 */
import { PROBLEM_SETS, problems } from '../data/problems.js';
import { chapters, chapterMap } from '../data/chapters.js';
import { esc, icons, toast } from '../components/ui.js';
import { lcUrl } from '../data/lc-slugs.js';

const DIFF = {
  easy: { label: '简单', color: 'green' },
  medium: { label: '中等', color: 'amber' },
  hard: { label: '困难', color: 'rose' },
};

/** 官方题单的题量，用于在 tab 上诚实标注「本站覆盖 n / 总题量」 */
const SET_TOTAL = { hot100: 100, offer: 75 };

export function renderProblems(root) {
  let set = 'hot100';
  let keyword = '';
  let topic = 'all';

  const topics = [...new Set(problems.map((p) => p.topic))].sort((a, b) => a.localeCompare(b, 'zh'));

  root.innerHTML = `
    <div class="page-enter">
      <header class="tpl-hero">
        <div class="hero-eyebrow"><span class="dot"></span> 刷题地图 · 每题都告诉你去看哪个动画</div>
        <h1>题单映射</h1>
        <p class="hero-sub">
          同样的题单，别家只给链接。这里把 ${problems.length} 道经典题按<strong>站内章节重组</strong>，
          并标出「这题对应哪个交互动画」——刷到不会的题，先回去把对应的动画拖两遍，再回来写代码。
        </p>
        <div class="hero-meta">
          <span class="stat-pill">题目 <b class="t-cyan">${problems.length}</b></span>
          <span class="stat-pill">覆盖章节 <b class="t-violet">${new Set(problems.map((p) => p.chapter)).size}</b></span>
          <span class="stat-pill">有对应动画 <b class="t-green">${problems.filter((p) => p.lab).length}</b></span>
        </div>
      </header>

      <div class="tpl-toolbar">
        <div class="tpl-search">
          <input type="search" data-q placeholder="搜题名、题号、手法…" aria-label="搜索题目" />
        </div>
        <div class="tpl-langs" aria-label="题单">
          ${PROBLEM_SETS.map((s) => {
            const n = problems.filter((p) => p.sets.includes(s.key)).length;
            const total = SET_TOTAL[s.key];
            const label = total ? `${esc(s.name)} · ${n}/${total}` : `${esc(s.name)} · ${n}`;
            return `<button class="lang-tab ${s.key === set ? 'active' : ''}" data-set="${s.key}" aria-pressed="${
              s.key === set
            }">${label}</button>`;
          }).join('')}
        </div>
      </div>

      <div class="tpl-cats" aria-label="主题">
        <button class="chip active" data-topic="all">全部主题</button>
        ${topics
          .map((t) => `<button class="chip" data-topic="${esc(t)}">${esc(t)}</button>`)
          .join('')}
      </div>

      <p class="prose-tip" data-set-note></p>
      <div class="pb-list" data-list></div>
    </div>
  `;

  const listEl = root.querySelector('[data-list]');
  const noteEl = root.querySelector('[data-set-note]');
  const qEl = root.querySelector('[data-q]');

  function filtered() {
    const kw = keyword.trim().toLowerCase();
    return problems.filter((p) => {
      if (!p.sets.includes(set)) return false;
      if (topic !== 'all' && p.topic !== topic) return false;
      if (!kw) return true;
      const hay = [p.name, p.hint, p.topic, String(p.no ?? ''), p.offer ? `offer${p.offer}` : '']
        .join(' ')
        .toLowerCase();
      return hay.includes(kw);
    });
  }

  function paintList() {
    const note = PROBLEM_SETS.find((s) => s.key === set);
    noteEl.textContent = note ? note.note : '';
    const list = filtered();
    if (!list.length) {
      listEl.innerHTML = `<div class="empty-state"><div class="big">∅</div><p>这套题单里没有匹配的题，换个关键词或主题。</p></div>`;
      return;
    }
    // 按站内章节顺序分组（用 chapters 原始顺序，保证 ch00 → ch12）
    const byChapter = new Map();
    list.forEach((p) => {
      if (!byChapter.has(p.chapter)) byChapter.set(p.chapter, []);
      byChapter.get(p.chapter).push(p);
    });
    listEl.innerHTML = chapters
      .filter((c) => byChapter.has(c.id))
      .map((c) => {
        const items = byChapter.get(c.id).sort((a, b) => (a.no ?? 9999) - (b.no ?? 9999));
        return `<section class="pb-group">
          <div class="pb-group-head">
            <h3>${esc(c.title)}</h3>
            <span class="badge">${c.tags[0]}</span>
            <span class="pb-spacer"></span>
            <span class="muted mono">${items.length} 题</span>
            <a class="badge cyan" href="#/ch/${c.slug}" style="text-decoration:none">进入本章 →</a>
          </div>
          <div class="pb-rows">
            ${items
              .map((p) => {
                const d = DIFF[p.diff] || DIFF.medium;
                const labTitle = p.lab ? (c.labs?.[p.lab]?.title || '') : '';
                return `<div class="pb-row">
                  <span class="pb-no mono">${p.no ?? '—'}</span>
                  <a class="pb-name" href="${lcUrl(p.no)}" target="_blank" rel="noopener noreferrer">${esc(p.name)}</a>
                  <span class="badge ${d.color}">${d.label}</span>
                  <span class="badge">${esc(p.topic)}</span>
                  ${p.offer ? `<span class="badge violet">剑指 ${esc(p.offer)}</span>` : ''}
                  <span class="pb-hint">${esc(p.hint)}</span>
                  ${
                    p.lab
                      ? `<a class="pb-lab" href="#/ch/${c.slug}?lab=${p.lab}" title="${esc(labTitle)}">▸ ${esc(labTitle || '对应动画')}</a>`
                      : `<span class="pb-lab off">无对应动画</span>`
                  }
                </div>`;
              })
              .join('')}
          </div>
        </section>`;
      })
      .join('');
  }

  qEl.addEventListener('input', () => {
    keyword = qEl.value;
    paintList();
  });

  root.querySelectorAll('[data-set]').forEach((btn) => {
    btn.addEventListener('click', () => {
      set = btn.dataset.set;
      root.querySelectorAll('[data-set]').forEach((n) => {
        n.classList.toggle('active', n === btn);
        n.setAttribute('aria-pressed', String(n === btn));
      });
      paintList();
    });
  });

  root.querySelectorAll('[data-topic]').forEach((btn) => {
    btn.addEventListener('click', () => {
      topic = btn.dataset.topic;
      root.querySelectorAll('[data-topic]').forEach((n) => n.classList.toggle('active', n === btn));
      paintList();
    });
  });

  paintList();
  return () => {};
}
