import './styles/global.css';
import { mountHeader } from './components/Header.js';
import { mountFooter } from './components/Footer.js';
import { createRouter } from './app/router.js';
import { announce } from './utils/dom.js';

const headerRoot = document.getElementById('site-header');
const footerRoot = document.getElementById('site-footer');
const outlet = document.getElementById('app');

const header = mountHeader(headerRoot);
mountFooter(footerRoot);

function updateDocumentTitle(navItem) {
  document.title = `${navItem.ar} · HEARTVERSE`;
}

createRouter({
  outlet,
  onBeforeRender({ navItem }) {
    header.setActive(navItem.path);
    updateDocumentTitle(navItem);
  },
  onAfterRender({ navItem }) {
    updateDocumentTitle(navItem);
    announce(`تم فتح صفحة ${navItem.ar}`);
    const main = document.getElementById('main-content') || outlet;
    main.setAttribute('tabindex', '-1');
  },
  onError(error) {
    console.error(error);
    outlet.innerHTML = `
      <div class="page">
        <div class="alert alert--error" role="alert">
          تعذّر تحميل هذه الصفحة. تحقّق من اتصالك ثم أعد المحاولة.
          <button class="btn btn-sm btn-ghost" style="margin-inline-start:1rem" onclick="location.reload()">إعادة التحميل</button>
        </div>
      </div>`;
  },
});
