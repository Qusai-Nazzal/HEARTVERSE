import { NAV_ITEMS } from './navigation.js';

const loaders = {
  '/': () => import('../pages/home.js'),
  '/explore': () => import('../pages/explore.js'),
  '/cardiac-cycle': () => import('../pages/cardiac-cycle.js'),
  '/blood-cell-journey': () => import('../pages/blood-cell-journey.js'),
  '/electrical-heart': () => import('../pages/electrical-heart.js'),
  '/cardiolab': () => import('../pages/cardiolab.js'),
  '/heart-sounds': () => import('../pages/heart-sounds.js'),
  '/heart-conditions': () => import('../pages/heart-conditions.js'),
  '/challenge': () => import('../pages/challenge.js'),
  '/one-heartbeat': () => import('../pages/one-heartbeat.js'),
  '/references': () => import('../pages/references.js'),
};

export const ROUTE_PATHS = Object.keys(loaders);

export function normalizePath(rawPath) {
  if (!rawPath) return '/';
  const path = rawPath.split('?')[0].replace(/\/+$/, '');
  return path === '' ? '/' : path;
}

export function parseHash(hash = window.location.hash) {
  const raw = hash.replace(/^#/, '') || '/';
  const [pathPart, queryPart = ''] = raw.split('?');
  return {
    path: normalizePath(pathPart),
    query: new URLSearchParams(queryPart),
  };
}

export function navigate(path) {
  const target = path.startsWith('#') ? path : `#${path}`;
  if (window.location.hash === target) {
    window.dispatchEvent(new HashChangeEvent('hashchange'));
    return;
  }
  window.location.hash = target;
}

export function createRouter({ outlet, onBeforeRender, onAfterRender, onError }) {
  let cleanup = null;
  let renderToken = 0;

  async function renderRoute() {
    const token = ++renderToken;
    const { path, query } = parseHash();
    const loader = loaders[path];

    if (!loader) {
      navigate('/');
      return;
    }

    const navItem = NAV_ITEMS.find((item) => item.path === path) || NAV_ITEMS[0];

    if (typeof onBeforeRender === 'function') onBeforeRender({ path, query, navItem });

    try {
      const module = await loader();
      if (token !== renderToken) return;
      if (typeof cleanup === 'function') {
        try {
          cleanup();
        } catch (error) {
          console.error('Page cleanup failed:', error);
        }
      }
      cleanup = null;
      outlet.innerHTML = '';
      const result = module.default(outlet, {
        path,
        query,
        navItem,
        navigate,
      });
      if (typeof result === 'function') {
        cleanup = result;
      } else if (result && typeof result.destroy === 'function') {
        cleanup = () => result.destroy();
      }
      if (typeof onAfterRender === 'function') onAfterRender({ path, query, navItem });
      window.scrollTo({ top: 0, behavior: 'instant' in window ? 'instant' : 'auto' });
    } catch (error) {
      console.error('Route render failed:', error);
      if (typeof onError === 'function') {
        onError(error, { path });
      } else {
        outlet.innerHTML = `<div class="page"><div class="alert alert--error">تعذّر تحميل الصفحة. يرجى المحاولة مرة أخرى.</div></div>`;
      }
    }
  }

  window.addEventListener('hashchange', renderRoute);
  renderRoute();

  return {
    destroy() {
      window.removeEventListener('hashchange', renderRoute);
      if (typeof cleanup === 'function') cleanup();
    },
    refresh: renderRoute,
  };
}
