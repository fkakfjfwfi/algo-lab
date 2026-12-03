import './styles/base.css';
import './styles/app.css';
import { defineRoutes, startRouter } from './router.js';
import { renderHeader, renderFooter, setActiveNav, refreshStreakChip } from './components/layout.js';
import { initSearch } from './components/search.js';
import { disposeAllPlayers } from './viz/engine.js';
import { getState, setTheme } from './store.js';
import { chapterBySlug, getRoute } from './data/chapters.js';
import { renderHome } from './pages/home.js';
import { renderChapter, renderNotFound } from './pages/chapter.js';
import { renderNotebook } from './pages/notebook.js';
import { renderAbout } from './pages/about.js';

const app = document.getElementById('app');
app.innerHTML = '';
// 首屏静态正文（index.html 里的 #boot）在应用接管后移除
document.getElementById('boot')?.remove();

// 首次访问跟随系统主题；用户手动切过就不再覆盖
try {
  if (!localStorage.getItem('algolab.state.v1') && window.matchMedia?.('(prefers-color-scheme: light)').matches) {
    setTheme('light');
  }
} catch {
  /* 隐私模式下 localStorage 不可用，保持默认主题 */
}

const main = document.createElement('main');
main.className = 'main';
const container = document.createElement('div');
container.className = 'container';
main.appendChild(container);

app.append(renderHeader(), main, renderFooter());

defineRoutes([
  { path: '/', page: 'home', title: '学习路线' },
  { path: '/ch/:slug', page: 'chapter' },
  { path: '/templates', page: 'templates', title: '手撕模板墙' },
  { path: '/problems', page: 'problems', title: '题单映射' },
  { path: '/notebook', page: 'notebook', title: '错题本' },
  { path: '/about', page: 'about', title: '关于与资料' },
  { path: '*', page: 'notFound', title: '页面不存在' },
]);

let cleanup = null;

async function routeTo(matched) {
  const { route, params, path } = matched;
  if (cleanup) {
    try {
      cleanup();
    } catch {
      /* 忽略清理异常，避免阻塞渲染 */
    }
    cleanup = null;
  }
  disposeAllPlayers();
  container.innerHTML = '';
  window.scrollTo({ top: 0, behavior: 'instant' });
  setActiveNav(
    path.startsWith('/ch') || path === '/'
      ? 'home'
      : path === '/notebook'
      ? 'notebook'
      : path === '/templates'
      ? 'templates'
      : path === '/problems'
      ? 'problems'
      : path === '/about'
      ? 'about'
      : ''
  );
  refreshStreakChip();

  const routeKey = getState().settings.route || 'sde';

  switch (route?.page) {
    case 'home':
      cleanup = renderHome(container) || null;
      break;
    case 'chapter': {
      const chapter = chapterBySlug.get(params.slug);
      if (!chapter) {
        cleanup = renderNotFound(container);
        break;
      }
      document.title = `第 ${chapter.num} 章 ${chapter.title} · 算法实验室`;
      cleanup = renderChapter(container, chapter, getRoute(routeKey).key) || null;
      break;
    }
    case 'notebook':
      cleanup = renderNotebook(container) || null;
      break;
    case 'templates': {
      // 模板墙带 23 个模板 × 3 种语言的代码，按需加载，避免拖慢首屏
      const mod = await import('./pages/templates.js');
      cleanup = mod.renderTemplates(container) || null;
      break;
    }
    case 'problems': {
      const mod = await import('./pages/problems.js');
      cleanup = mod.renderProblems(container) || null;
      break;
    }
    case 'about':
      cleanup = renderAbout(container) || null;
      break;
    default:
      cleanup = renderNotFound(container);
  }
}

startRouter(routeTo);

// 全站搜索（Ctrl/Cmd + K 或 /）
initSearch();

// 离线可用：注册 Service Worker（只在 https 下注册，本地 dev 不影响）
if ('serviceWorker' in navigator && location.protocol === 'https:') {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js').catch(() => {
      /* 注册失败不影响正常使用 */
    });
  });
}
