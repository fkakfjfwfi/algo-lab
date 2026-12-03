/** 全站命令面板：Ctrl/Cmd + K 搜章节、小节、手撕模板、题目 */
import { chapters } from '../data/chapters.js';
import { esc } from './ui.js';

const KIND = {
  chapter: { label: '章节', cls: 'cyan' },
  section: { label: '小节', cls: 'violet' },
  lab: { label: '动画', cls: 'green' },
  template: { label: '模板', cls: 'amber' },
  problem: { label: '题目', cls: 'rose' },
};

let mounted = false;
let panel = null;
let input = null;
let resultsEl = null;
let items = [];
let active = 0;
let extraIndex = null; // 懒加载的模板 / 题目索引
let extraPromise = null;

function chapterIndex() {
  const out = [];
  chapters.forEach((c) => {
    out.push({
      kind: 'chapter',
      title: c.title,
      sub: c.subtitle || '',
      meta: c.tags.join(' · '),
      href: `#/ch/${c.slug}`,
      hay: [c.title, c.subtitle, (c.tags || []).join(' '), c.lead || ''].join(' ').toLowerCase(),
    });
    (c.blocks || []).forEach((b) => {
      if (b.type === 'section') {
        out.push({
          kind: 'section',
          title: b.title,
          sub: `${c.title} · ${c.subtitle || ''}`,
          meta: '章节内小节',
          href: `#/ch/${c.slug}`,
          hay: [b.title, c.title, c.slug].join(' ').toLowerCase(),
        });
      } else if (b.type === 'lab' && c.labs?.[b.id]) {
        out.push({
          kind: 'lab',
          title: c.labs[b.id].title,
          sub: `${c.title} · 交互动画`,
          meta: '动画实验室',
          href: `#/ch/${c.slug}?lab=${b.id}`,
          hay: [c.labs[b.id].title, c.labs[b.id].desc, c.title].join(' ').toLowerCase(),
        });
      }
    });
  });
  return out;
}

async function loadExtra() {
  if (extraIndex) return extraIndex;
  if (extraPromise) return extraPromise;
  extraPromise = (async () => {
    const out = [];
    try {
      const t = await import('../data/templates.js');
      t.templates.forEach((x) => {
        out.push({
          kind: 'template',
          title: x.name,
          sub: x.when || '',
          meta: `Java / Python / C++ · ${x.time}`,
          href: '#/templates',
          hay: [x.name, x.when, x.time, (x.pitfall || []).join(' ')].join(' ').toLowerCase(),
        });
      });
    } catch {
      /* 模板墙加载失败不影响搜索其他内容 */
    }
    try {
      const p = await import('../data/problems.js');
      p.problems.forEach((x) => {
        out.push({
          kind: 'problem',
          title: x.no ? `${x.no}. ${x.name}` : x.name,
          sub: x.hint || '',
          meta: `${x.topic} · ${x.diff}`,
          href: '#/problems',
          hay: [x.name, x.hint, x.topic, String(x.no ?? '')].join(' ').toLowerCase(),
        });
      });
    } catch {
      /* 题单加载失败忽略 */
    }
    extraIndex = out;
    return out;
  })();
  return extraPromise;
}

function search(query) {
  const q = query.trim().toLowerCase();
  const base = chapterIndex();
  const pool = q ? base.concat(extraIndex || []) : base;
  if (!q) {
    // 空查询：给入口快捷项
    return [
      { kind: 'chapter', title: '手撕模板墙（23 个模板）', sub: '面试前 30 分钟过一遍', meta: '页面', href: '#/templates' },
      { kind: 'chapter', title: '题单映射（85 道经典题）', sub: '按章节重组，可跳到对应动画', meta: '页面', href: '#/problems' },
      { kind: 'chapter', title: '错题本', sub: '答错的题会自动收进来', meta: '页面', href: '#/notebook' },
    ].concat(base.slice(0, 8));
  }
  const tokens = q.split(/\s+/).filter(Boolean);
  const scored = [];
  pool.forEach((it) => {
    const hay = it.hay || `${it.title} ${it.sub}`.toLowerCase();
    let score = 0;
    if (it.title.toLowerCase().includes(q)) score += 6;
    if (hay.includes(q)) score += 3;
    tokens.forEach((t) => {
      if (hay.includes(t)) score += 2;
      if (it.title.toLowerCase().includes(t)) score += 3;
    });
    if (score > 0) scored.push({ it, score });
  });
  scored.sort((a, b) => b.score - a.score || a.it.title.length - b.it.title.length);
  return scored.slice(0, 24).map((s) => s.it);
}

function render() {
  if (!items.length) {
    resultsEl.innerHTML = `<div class="cmdk-empty">没找到匹配内容，换个关键词试试（支持章节名、小节标题、模板名、题号）。</div>`;
    return;
  }
  resultsEl.innerHTML = items
    .map((it, i) => {
      const k = KIND[it.kind] || KIND.chapter;
      return `<a class="cmdk-item ${i === active ? 'active' : ''}" href="${it.href}" data-i="${i}">
        <span class="badge ${k.cls}">${k.label}</span>
        <span class="cmdk-main"><b>${esc(it.title)}</b><em>${esc(it.sub || '')}</em></span>
        <span class="cmdk-meta">${esc(it.meta || '')}</span>
      </a>`;
    })
    .join('');
  const cur = resultsEl.querySelector('.cmdk-item.active');
  if (cur) cur.scrollIntoView({ block: 'nearest' });
}

function open() {
  if (!mounted) mount();
  panel.hidden = false;
  document.body.classList.add('cmdk-open');
  input.value = '';
  items = search('');
  active = 0;
  render();
  input.focus();
  loadExtra().then(() => {
    if (panel.hidden) return;
    items = search(input.value);
    render();
  });
}

function close() {
  panel.hidden = true;
  document.body.classList.remove('cmdk-open');
}

function mount() {
  mounted = true;
  panel = document.createElement('div');
  panel.className = 'cmdk';
  panel.hidden = true;
  panel.innerHTML = `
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
  `;
  document.body.appendChild(panel);
  input = panel.querySelector('.cmdk-input');
  resultsEl = panel.querySelector('.cmdk-results');

  panel.querySelectorAll('[data-close]').forEach((n) => n.addEventListener('click', close));

  let timer = null;
  input.addEventListener('input', () => {
    clearTimeout(timer);
    timer = setTimeout(() => {
      items = search(input.value);
      active = 0;
      render();
    }, 60);
  });

  input.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      close();
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      active = Math.min(items.length - 1, active + 1);
      render();
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      active = Math.max(0, active - 1);
      render();
    } else if (e.key === 'Enter') {
      const it = items[active];
      if (it) {
        close();
        window.location.hash = it.href.replace(/^#/, '');
      }
    }
  });

  resultsEl.addEventListener('click', (e) => {
    if (e.target.closest('.cmdk-item')) close();
  });
}

/** 在 main.js 里调用一次：绑定全局快捷键与顶栏按钮事件 */
export function initSearch() {
  window.addEventListener('algolab:open-search', () => open());
  document.addEventListener('keydown', (e) => {
    const isK = e.key.toLowerCase() === 'k';
    if ((e.metaKey || e.ctrlKey) && isK) {
      e.preventDefault();
      if (panel && !panel.hidden) close();
      else open();
      return;
    }
    if (e.key === '/' && (!panel || panel.hidden)) {
      const tag = document.activeElement?.tagName || '';
      if (/^(INPUT|TEXTAREA|SELECT)$/.test(tag)) return;
      e.preventDefault();
      open();
    }
  });
}
