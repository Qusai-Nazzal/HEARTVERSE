import{F as o,e as t}from"./index-BumqXa6c.js";import{c as p}from"./ModelViewer-CsDHTeKD.js";import{c as d}from"./heartModel-B9ua5HWl.js";import{c as h}from"./PageIntro-CM4VhpAV.js";import"./sceneUtils-DTsGkwLR.js";function y(a){a.innerHTML=`
    <div class="page">
      <section class="hero" aria-labelledby="hero-title">
        <div class="hero-copy">
          <span class="eyebrow">Interactive Heart Laboratory</span>
          <h1 class="hero-title" id="hero-title">HEARTVERSE</h1>
          <p class="hero-ar">اكتشف. تعلّم. جرّب.</p>
          <p class="hero-lede">
            رحلة تفاعلية عبر القلب البشري: استكشف تشريحه ثلاثي الأبعاد، تابع دورة القلب وتدفق الدم،
            افهم الإشارة الكهربائية، وجرّب في مختبر افتراضي. كل شيء في مكان واحد.
          </p>
          <div class="hero-actions">
            <a class="btn btn-primary" href="#/explore">ابدأ رحلتك — Start Your Journey</a>
            <button class="btn btn-secondary" type="button" data-action="jump-sections">استكشف الأقسام</button>
          </div>
          <p class="hero-note">
            <span aria-hidden="true">⚠</span>
            نماذج وأصوات وقيم تعليمية مبسّطة — ليست أداة تشخيص أو علاج.
          </p>
        </div>
        <div class="hero-visual" id="hero-viewer" aria-label="نموذج ثلاثي الأبعاد للقلب الخارجي"></div>
      </section>

      <section class="section" aria-labelledby="what-title">
        <div class="section-head">
          <div>
            <h2 id="what-title">ماذا ستستكشف؟</h2>
            <p class="muted small mb-0">تسعة مسارات مترابطة تُكوّن رحلة تعلّم واحدة.</p>
          </div>
        </div>
        <div class="grid grid-3" id="explore-sections">
          ${o.map(e=>`
            <a class="feature-card" href="#${e.path}">
              <span class="fc-index">${t(e.index)}</span>
              <span class="fc-icon" aria-hidden="true">${e.icon}</span>
              <h3>${t(e.ar)}</h3>
              <p class="english-term">${t(e.en)}</p>
              <p>${t(e.desc)}</p>
              <span class="fc-cta">افتح القسم ←</span>
            </a>`).join("")}
        </div>
      </section>

      <section class="section">
        <div class="card card--glass" style="padding:var(--space-6)">
          <div class="grid grid-sidebar" style="align-items:center">
            <div>
              <span class="eyebrow" style="font-family:var(--font-latin);font-size:var(--fs-xs);letter-spacing:.2em;color:var(--color-accent-deep);font-weight:800">ONE HEARTBEAT</span>
              <h2 class="mt-3">نبضة واحدة، أجهزة متعددة</h2>
              <p class="muted">
                نبضة القلب ليست حدثًا واحدًا؛ إنها تنسيق بين النشاط الكهربائي، والانقباض العضلي، وضغوط
                الدم وتدفقه، والأصوات الناتجة عن إغلاق الصمامات. شاهد هذه الطبقات الأربع على خط زمني واحد.
              </p>
              <a class="btn btn-dark" href="#/one-heartbeat">شاهد التزامن بين الأجهزة</a>
            </div>
            <div class="track-grid" aria-hidden="true">
              ${[["كهربائي","Electrical","#42C8E8","10%","38%"],["ميكانيكي","Mechanical","#E45D68","24%","46%"],["ديناميكي","Hemodynamic","#4D91B8","30%","40%"],["صوتي","Acoustic","#C98A1A","23%","3%"]].map(([e,n,r,c,l])=>`
                <div class="track">
                  <span class="track-name">${e}<span class="en">${n}</span></span>
                  <span class="track-lane"><span class="track-event" style="inset-inline-start:${c};width:${l};background:${r}"></span></span>
                </div>`).join("")}
            </div>
          </div>
        </div>
      </section>

      <section class="section">
        <div class="note note--warning">
          <span class="note-icon" aria-hidden="true">⚠</span>
          <p><strong>إخلاء مسؤولية تعليمي:</strong> HEARTVERSE مشروع تعليمي مدرسي. النماذج ثلاثية الأبعاد مبسّطة، والأصوات اصطناعية تعليمية، والقيم المعروضة توضيحية وليست قياسات سريرية أو توصيات طبية.</p>
        </div>
      </section>

      ${h([{label:"ابدأ بالتشريح ثلاثي الأبعاد",path:"/explore"},{label:"شاهد دورة القلب",path:"/cardiac-cycle"},{label:"جرّب مختبر القلب",path:"/cardiolab"}])}
    </div>
  `,a.querySelector('[data-action="jump-sections"]').addEventListener("click",()=>{a.querySelector("#explore-sections")?.scrollIntoView({behavior:"smooth",block:"start"})});let i=null,s=0;return i=p({mount:a.querySelector("#hero-viewer"),label:"القلب — نموذج تعليمي مبسّط",hint:"اسحب للدوران · مرّر للتكبير · نموذج مبسّط",autoRotate:!1,build:()=>{const e=d({mode:"external",detail:!0});return e.group.rotation.y=-.2,{group:e.group,dispose:()=>e.dispose(),update:n=>{s+=n,e.group.rotation.y=-.2+Math.sin(s*.45)*.16,e.group.position.y=-.05+Math.sin(s*1.7)*.012;const r=1+Math.sin(s*1.7)*.012;e.group.scale.setScalar(r)}}}}),()=>{i&&i.dispose()}}export{y as default};
