/** 页面外壳：顶栏、主题切换、页脚、打卡状态 */
import { icons } from './ui.js';
import { getState, setTheme, touchDay, streak } from '../store.js';
import { setVizTheme } from '../viz/engine.js';
import { navigate } from '../router.js';

export function applyTheme(theme) {
  const next = theme === 'light' ? 'light' : 'dark';
  document.documentElement.dataset.theme = next;
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute('content', next === 'dark' ? '#070b14' : '#f5f7fb');
  setVizTheme(next);
  const btn = document.querySelector('[data-theme-toggle]');
  if (btn) {
    btn.innerHTML = next === 'dark' ? icons.sun : icons.moon;
    btn.setAttribute('aria-label', next === 'dark' ? '切换到浅色主题' : '切换到深色主题');
  }
}

export function toggleTheme() {
  const s = getState();
  const next = s.settings.theme === 'dark' ? 'light' : 'dark';
  setTheme(next);
  applyTheme(next);
}

export function renderHeader() {
  const header = document.createElement('header');
  header.className = 'topbar';
  const days = touchDay();
  header.innerHTML = `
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
        <a href="#/templates" data-nav="templates">手撕模板</a>
        <a href="#/problems" data-nav="problems">题单</a>
        <a href="#/notebook" data-nav="notebook">错题本</a>
        <a href="#/about" data-nav="about">关于</a>
      </nav>
      <div class="topbar-right">
        <span class="streak-chip" title="连续学习天数">${icons.flame}<b>${streak()}</b> 天</span>
        <button class="icon-btn" data-theme-toggle aria-label="切换主题"></button>
      </div>
    </div>
  `;
  const s = getState();
  applyTheme(s.settings.theme);
  header.querySelector('[data-theme-toggle]').addEventListener('click', toggleTheme);
  return header;
}

export function renderFooter() {
  const footer = document.createElement('footer');
  footer.className = 'footer';
  footer.innerHTML = `
    <div class="container footer-inner">
      <span>算法实验室 · 零基础 → 408 / 面试 · 所有进度保存在你的浏览器本地</span>
      <span>
        <a href="#/about">资料来源</a> ·
        <a href="https://github.com" target="_blank" rel="noopener noreferrer">GitHub</a>
      </span>
    </div>
  `;
  return footer;
}

export function setActiveNav(key) {
  document.querySelectorAll('[data-nav]').forEach((node) => {
    node.classList.toggle('active', node.dataset.nav === key);
  });
}

export function refreshStreakChip() {
  const chip = document.querySelector('.streak-chip b');
  if (chip) chip.textContent = String(streak());
}

export function go(hash) {
  navigate(hash);
}
