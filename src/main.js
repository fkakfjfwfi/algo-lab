import './styles/base.css';
import './styles/app.css';
import { defineRoutes, startRouter } from './router.js';
import { renderHeader, renderFooter, setActiveNav, refreshStreakChip } from './components/layout.js';
import { disposeAllPlayers } from './viz/engine.js';
import { getState } from './store.js';
import { chapterBySlug, getRoute } from './data/chapters.js';
import { renderHome } from './pages/home.js';
import { renderChapter, renderNotFound } from './pages/chapter.js';
import { renderNotebook } from './pages/notebook.js';
import { renderAbout } from './pages/about.js';

const app = document.getElementById('app');
app.innerHTML = '';

const main = document.createElement('main');
main.className = 'main';
const container = document.createElement('div');
container.className = 'container';
main.appendChild(container);

app.append(renderHeader(), main, renderFooter());

defineRoutes([
  { path: '/', page: 'home', title: '学习路线' },
  { path: '/ch/:slug', page: 'chapter' },
  { path: '/notebook', page: 'notebook', title: '错题本' },
  { path: '/about', page: 'about', title: '关于与资料' },
  { path: '*', page: 'notFound', title: '页面不存在' },
]);

let cleanup = null;

function routeTo(matched) {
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
  setActiveNav(path.startsWith('/ch') || path === '/' ? 'home' : path === '/notebook' ? 'notebook' : path === '/about' ? 'about' : '');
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
    case 'about':
      cleanup = renderAbout(container) || null;
      break;
    default:
      cleanup = renderNotFound(container);
  }
}

startRouter(routeTo);
