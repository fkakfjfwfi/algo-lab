/** 极简 hash 路由：兼容 GitHub Pages 项目子路径，无需服务端重写。 */

let routes = [];
let current = null;
let onChange = null;

export function defineRoutes(list) {
  routes = list;
}

export function parseHash(hash) {
  const raw = (hash || '').replace(/^#/, '') || '/';
  const [pathPart, queryPart] = raw.split('?');
  const path = pathPart.startsWith('/') ? pathPart : `/${pathPart}`;
  const query = new URLSearchParams(queryPart || '');
  const segments = path.split('/').filter(Boolean);
  return { path, segments, query };
}

export function matchRoute(hash) {
  const { path, segments, query } = parseHash(hash);
  for (const route of routes) {
    const parts = route.path.split('/').filter(Boolean);
    if (parts.length !== segments.length) continue;
    const params = {};
    let ok = true;
    for (let i = 0; i < parts.length; i += 1) {
      if (parts[i].startsWith(':')) {
        const raw = segments[i];
        try {
          params[parts[i].slice(1)] = decodeURIComponent(raw);
        } catch {
          params[parts[i].slice(1)] = raw;
        }
      } else if (parts[i] !== segments[i]) {
        ok = false;
        break;
      }
    }
    if (ok) return { route, params, path, query };
  }
  return { route: routes.find((r) => r.path === '*') || null, params: {}, path, query };
}

export function navigate(path, { replace = false } = {}) {
  const target = path.startsWith('#') ? path : `#${path}`;
  if (replace) {
    history.replaceState(null, '', target);
    handleChange();
  } else if (window.location.hash === target) {
    handleChange();
  } else {
    window.location.hash = target;
  }
}

function handleChange() {
  const matched = matchRoute(window.location.hash);
  current = matched;
  if (matched.route && matched.route.title) {
    document.title = `${matched.route.title} · 算法实验室`;
  }
  if (onChange) onChange(matched);
}

export function startRouter(callback) {
  onChange = callback;
  window.addEventListener('hashchange', handleChange);
  handleChange();
}

export function getCurrent() {
  return current;
}

/** 页内锚点跳转（章节目录用） */
export function scrollToId(id, offset = 78) {
  const el = document.getElementById(id);
  if (!el) return;
  const y = el.getBoundingClientRect().top + window.scrollY - offset;
  window.scrollTo({ top: y, behavior: 'smooth' });
}
