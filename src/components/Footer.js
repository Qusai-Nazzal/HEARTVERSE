import { NAV_ITEMS } from '../app/navigation.js';

export function mountFooter(root) {
  const primaryPaths = ['/', '/explore', '/cardiac-cycle', '/blood-cell-journey', '/electrical-heart', '/cardiolab'];
  const secondaryPaths = ['/heart-sounds', '/heart-conditions', '/challenge', '/one-heartbeat', '/references'];
  const renderLinks = (paths) =>
    paths
      .map((path) => NAV_ITEMS.find((item) => item.path === path))
      .filter(Boolean)
      .map((item) => `<li><a href="#${item.path}">${item.ar}</a></li>`)
      .join('');

  root.innerHTML = `
    <div class="footer-inner">
      <div class="footer-brand">
        <a class="brand" href="#/" aria-label="HEARTVERSE">
          <span class="brand-mark" aria-hidden="true">❤</span>
          <span class="brand-name"><span class="word">HEARTVERSE</span><span class="sub">مختبر القلب التفاعلي</span></span>
        </a>
        <p class="mt-3">رحلة تفاعلية عبر القلب البشري: استكشف، افهم، جرّب. مشروع تعليمي مدرسي وليس أداة تشخيصية أو علاجية.</p>
        <p class="small muted mb-0">HEARTVERSE — A Journey Through the Human Heart</p>
      </div>
      <div class="footer-col">
        <h3>تعلّم واستكشف</h3>
        <ul>${renderLinks(primaryPaths)}</ul>
      </div>
      <div class="footer-col">
        <h3>تجارب ومصادر</h3>
        <ul>${renderLinks(secondaryPaths)}</ul>
      </div>
    </div>
    <div class="footer-bottom">
      <span>© ${new Date().getFullYear()} HEARTVERSE — للاستخدام التعليمي فقط.</span>
      <span>اللون الأزرق اصطلاح تعليمي للدم الأقل تشبعًا بالأكسجين؛ الدم البشري ليس أزرق في الحقيقة.</span>
    </div>
  `;
}
