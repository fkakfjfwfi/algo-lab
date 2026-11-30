/** 手撕模板墙：面试现场能直接默写的 23 个模板（Java / Python / C++） */
import { TEMPLATE_CATEGORIES, templates } from '../data/templates.js';
import { chapterMap } from '../data/chapters.js';
import { esc, icons, toast } from '../components/ui.js';
import { highlightCode } from '../highlight.js';
import { lcUrl } from '../data/lc-slugs.js';

const FREQ = {
  high: { label: '高频', color: 'green' },
  mid: { label: '中频', color: 'amber' },
  low: { label: '低频', color: 'violet' },
};

const LANGS = [
  { key: 'java', label: 'Java', hl: 'java' },
  { key: 'python', label: 'Python', hl: 'py' },
  { key: 'cpp', label: 'C++', hl: 'cpp' },
];

const STAT_PILLS = () => {
  const total = templates.length;
  const high = templates.filter((t) => t.freq === 'high').length;
  const javaLines = templates.reduce((acc, t) => acc + (t.java || '').split('\n').length, 0);
  return [
    ['模板', `${total} 个`, 'cyan'],
    ['高频必背', `${high} 个`, 'green'],
    ['Java 代码量', `${javaLines} 行`, 'violet'],
  ];
};

export function renderTemplates(root) {
  let cat = 'all';
  let keyword = '';
  let lang = 'java';
  const open = new Set(['quick-sort']);

  root.innerHTML = `
    <div class="page-enter">
      <header class="tpl-hero">
        <div class="hero-eyebrow"><span class="dot"></span> 手撕环节 · 面试前 30 分钟过一遍</div>
        <h1>手撕模板墙</h1>
        <p class="hero-sub">
          23 个模板，全部是能在白板/记事本里现场默写、并直接通过 LeetCode 的完整实现。
          默认给 Java（国内校招主语言），可切 Python / C++。每个模板都写了「什么时候掏出来」和「最容易挂的地方」。
        </p>
        <div class="hero-meta">
          ${STAT_PILLS()
            .map(([k, v, c]) => `<span class="stat-pill">${k} <b class="t-${c}">${v}</b></span>`)
            .join('')}
        </div>
      </header>

      <div class="tpl-toolbar">
        <div class="tpl-search">
          <input type="search" data-q placeholder="搜模板名、易错点、题号…" aria-label="搜索模板" />
        </div>
        <div class="tpl-langs" role="tablist" aria-label="代码语言">
          ${LANGS.map(
            (l) =>
              `<button class="lang-tab ${l.key === lang ? 'active' : ''}" data-lang="${l.key}" role="tab" aria-selected="${
                l.key === lang
              }">${l.label}</button>`
          ).join('')}
        </div>
      </div>

      <div class="tpl-cats" role="tablist" aria-label="模板分类">
        <button class="chip ${cat === 'all' ? 'active' : ''}" data-cat="all">全部 <i>${templates.length}</i></button>
        ${TEMPLATE_CATEGORIES.map((c) => {
          const n = templates.filter((t) => t.cat === c.key).length;
          return `<button class="chip ${cat === c.key ? 'active' : ''}" data-cat="${c.key}">${esc(c.name)} <i>${n}</i></button>`;
        }).join('')}
      </div>

      <div class="tpl-list" data-list></div>
    </div>
  `;

  const listEl = root.querySelector('[data-list]');
  const qEl = root.querySelector('[data-q]');

  function cardHtml(t) {
    const chapter = chapterMap.get(t.chapter);
    const freq = FREQ[t.freq] || FREQ.mid;
    const isOpen = open.has(t.id);
    const code = t[lang] || '';
    const rows = code.split('\n').length;
    return `
      <article class="tpl-card ${isOpen ? 'open' : ''}" data-id="${t.id}">
        <div class="tpl-head" data-toggle="${t.id}">
          <div class="tpl-title-row">
            <h3>${esc(t.name)}</h3>
            <span class="badge ${freq.color}">${freq.label}</span>
            <span class="badge">${esc((TEMPLATE_CATEGORIES.find((c) => c.key === t.cat) || {}).name || '')}</span>
            <span class="tpl-spacer"></span>
            <span class="tpl-toggle">${isOpen ? '收起 −' : '展开代码 +'}</span>
          </div>
          <p class="tpl-when">${esc(t.when)}</p>
          <div class="tpl-foot">
            <span class="mono muted">时间 ${esc(t.time)}</span>
            <span class="mono muted">空间 ${esc(t.space)}</span>
            ${chapter ? `<a class="badge cyan" href="#/ch/${chapter.slug}" style="text-decoration:none">去看第 ${chapter.num} 章动画 →</a>` : ''}
            ${(t.leetcode || [])
              .map(
                (n) =>
                  `<a class="tpl-lc" href="${lcUrl(n)}" target="_blank" rel="noopener noreferrer">LC ${n}</a>`
              )
              .join('')}
          </div>
        </div>
        ${
          isOpen
            ? `<div class="tpl-pits">
                <div class="tpl-pits-title">最容易挂的地方</div>
                <ul>${(t.pitfall || []).map((p) => `<li>${esc(p)}</li>`).join('')}</ul>
              </div>
              <div class="tpl-code-wrap">
                <div class="code-card-head">
                  <div class="dots"><i></i><i></i><i></i></div>
                  <span class="badge">${LANGS.find((l) => l.key === lang).label} · ${rows} 行</span>
                  <span class="tpl-spacer"></span>
                  <button class="btn btn-ghost btn-sm" data-copy="${t.id}">${icons.copy}<span>复制</span></button>
                  ${LANGS.filter((l) => l.key !== lang)
                    .map((l) => `<button class="btn btn-ghost btn-sm" data-switch="${t.id}:${l.key}">切到 ${l.label}</button>`)
                    .join('')}
                </div>
                <pre class="tpl-code">${highlightCode(code, LANGS.find((l) => l.key === lang).hl)}</pre>
              </div>`
            : ''
        }
      </article>
    `;
  }

  function filtered() {
    const kw = keyword.trim().toLowerCase();
    return templates.filter((t) => {
      if (cat !== 'all' && t.cat !== cat) return false;
      if (!kw) return true;
      const hay = [t.name, t.when, t.time, ...(t.pitfall || []), `lc${(t.leetcode || []).join(' lc')}`]
        .join(' ')
        .toLowerCase();
      return hay.includes(kw);
    });
  }

  function paintList() {
    const list = filtered();
    if (!list.length) {
      listEl.innerHTML = `<div class="empty-state"><div class="big">∅</div><p>没有匹配的模板，换个关键词试试。</p></div>`;
      return;
    }
    // 高频优先，其次按分类顺序
    const order = TEMPLATE_CATEGORIES.map((c) => c.key);
    const rank = { high: 0, mid: 1, low: 2 };
    list.sort(
      (a, b) => (rank[a.freq] ?? 1) - (rank[b.freq] ?? 1) || order.indexOf(a.cat) - order.indexOf(b.cat)
    );
    listEl.innerHTML = list.map(cardHtml).join('');
  }

  function bindCardEvents() {
    listEl.querySelectorAll('[data-toggle]').forEach((node) => {
      node.addEventListener('click', (e) => {
        if (e.target.closest('a')) return;
        const id = node.dataset.toggle;
        if (open.has(id)) open.delete(id);
        else open.add(id);
        paintList();
        bindCardEvents();
      });
    });
    listEl.querySelectorAll('[data-copy]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const t = templates.find((x) => x.id === btn.dataset.copy);
        try {
          await navigator.clipboard.writeText(t[lang] || '');
          toast('已复制 ' + LANGS.find((l) => l.key === lang).label + ' 版本');
        } catch {
          toast('浏览器拒绝了复制权限', 'bad');
        }
      });
    });
    listEl.querySelectorAll('[data-switch]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const [id, next] = btn.dataset.switch.split(':');
        lang = next;
        open.add(id);
        root.querySelectorAll('[data-lang]').forEach((n) => {
          n.classList.toggle('active', n.dataset.lang === lang);
          n.setAttribute('aria-selected', String(n.dataset.lang === lang));
        });
        paintList();
        bindCardEvents();
      });
    });
  }

  qEl.addEventListener('input', () => {
    keyword = qEl.value;
    paintList();
    bindCardEvents();
  });

  root.querySelectorAll('[data-cat]').forEach((btn) => {
    btn.addEventListener('click', () => {
      cat = btn.dataset.cat;
      root.querySelectorAll('[data-cat]').forEach((n) => n.classList.toggle('active', n === btn));
      paintList();
      bindCardEvents();
    });
  });

  root.querySelectorAll('[data-lang]').forEach((btn) => {
    btn.addEventListener('click', () => {
      lang = btn.dataset.lang;
      root.querySelectorAll('[data-lang]').forEach((n) => {
        n.classList.toggle('active', n === btn);
        n.setAttribute('aria-selected', String(n === btn));
      });
      paintList();
      bindCardEvents();
    });
  });

  paintList();
  bindCardEvents();
  return () => {};
}
