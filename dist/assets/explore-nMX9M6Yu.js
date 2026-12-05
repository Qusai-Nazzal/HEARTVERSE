import{V as Y,R as _,s as q,c as D}from"./sceneUtils-DTsGkwLR.js";import{c as O}from"./ModelViewer-CsDHTeKD.js";import{c as B}from"./heartModel-B9ua5HWl.js";import{A as P,a as V,b as x}from"./anatomy-CgLPtd7V.js";import{p as N,c as U}from"./PageIntro-CM4VhpAV.js";import{e as n,a as C}from"./index-BumqXa6c.js";function A(s,t){if(!t){s.innerHTML=`
      <div class="empty-state">
        <p class="mb-0">اختر تركيبًا من النموذج أو من القائمة لعرض معلوماته.</p>
      </div>`;return}const b=t.color==="rich"?"badge--rich":t.color==="low"?"badge--low":"badge--muted";s.innerHTML=`
    <div class="info-panel">
      <div class="ip-head">
        <p class="ip-ar mb-0">${n(t.ar)}</p>
        <span class="ip-en">${n(t.en)}</span>
      </div>
      <div class="tag-list">
        <span class="badge ${b}">${t.category==="valve"?"صمام":t.category==="vessel"?"وعاء دموي":t.category==="chamber"?"غرفة قلبية":t.category==="layer"?"طبقة جدارية":"تركيب"}</span>
      </div>
      <dl class="meta-list">
        <div><dt>الوظيفة</dt><dd>${n(t.fn)}</dd></div>
        <div><dt>الموضع</dt><dd>${n(t.position)}</dd></div>
        <div><dt>العلاقة بتدفق الدم</dt><dd>${n(t.flow)}</dd></div>
      </dl>
      ${t.related?`<div class="control-group"><span class="control-label">روابط مرتبطة</span>
              <div class="continue-grid">
                ${t.related.map(c=>`<a class="continue-link" href="#${n(c.path)}"><span>${n(c.label)}</span><span class="arrow" aria-hidden="true">←</span></a>`).join("")}
              </div></div>`:""}
    </div>`}function W(s,t){s.innerHTML=`
    <div class="page">
      ${N({ar:"استكشف القلب",en:"Explore the Heart",lede:"نموذج ثلاثي الأبعاد قابل للدوران والتكبير. اختر أي تركيب — من الغرف والصمامات إلى الأوعية — لتقرأ وظيفته وعلاقته بتدفق الدم.",breadcrumbLabel:"استكشف القلب"})}

      <div class="grid grid-sidebar">
        <div>
          <div id="explore-viewer"></div>
          <p class="small muted mt-3 mb-0">
            ملاحظة: هذا نموذج تعليمي مبسّط، وليس نموذجًا تشريحيًا دقيقًا. تُعرض الغرف بشفافية لإظهار
            الصمامات والحاجز. اختر من النموذج أو من القائمة أدناه.
          </p>
        </div>
        <aside class="card panel" aria-labelledby="info-title">
          <div class="panel-head">
            <h2 id="info-title">معلومات التركيب</h2>
            <button type="button" class="btn btn-sm btn-ghost" data-action="clear" disabled>مسح التحديد</button>
          </div>
          <div class="panel-body" id="info-panel"></div>
        </aside>
      </div>

      <section class="section" aria-labelledby="list-title">
        <div class="section-head">
          <div>
            <h2 id="list-title">قائمة التراكيب</h2>
            <p class="muted small mb-0">بديل قابل للوصول لكل تركيب، حتى لو تعذّر النقر عليه في النموذج.</p>
          </div>
        </div>
        <ul class="anatomy-list" id="anatomy-list">
          ${P.map(e=>`
            <li>
              <button type="button" data-structure="${e.id}" aria-pressed="false">
                ${n(e.ar)}
                <span class="english-term" style="display:block">${n(e.en)}</span>
              </button>
            </li>`).join("")}
        </ul>
      </section>

      <section class="section" aria-labelledby="layers-title">
        <div class="grid grid-sidebar">
          <div class="card">
            <h2 id="layers-title">طبقات جدار القلب</h2>
            <p class="muted small">
              استخدم المفاتيح لإظهار أو إخفاء الطبقات في النموذج المبسّط. الإظهار والإخفاء يغيّران
              فعليًا شبكات النموذج. إذا أخفيت عضلة القلب تختفي شبكات الغرف، ويمكنك إعادة إظهارها.
            </p>
            <div class="controls">
              ${V.map(e=>`
                <div class="switch-row">
                  <div>
                    <strong>${e.ar}</strong>
                    <span class="english-term">${e.en}</span>
                    <p class="small muted mb-0">${e.description}</p>
                  </div>
                  <label class="switch">
                    <input type="checkbox" data-layer="${e.id}" ${e.id==="myocardium"?"checked":""} aria-label="إظهار ${e.ar}" />
                    <span class="track" aria-hidden="true"></span>
                  </label>
                </div>`).join("")}
            </div>
          </div>
          <div class="note note--info" style="align-self:start">
            <span class="note-icon" aria-hidden="true">ℹ</span>
            <p>
              الطبقات في هذا النموذج تمثيل تعليمي مبسّط. في القلب الحقيقي، التامور غلاف خارجي،
              وعضلة القلب هي الطبقة الوسطى، والشغاف يبطّن الداخل. لا تُستخدم هذه الصفحة لتحديد
              تشريح فرد بعينه.
            </p>
          </div>
        </div>
      </section>

      ${U([{label:"شاهد هذا القلب في دورة كاملة",path:"/cardiac-cycle"},{label:"اتبع خلية الدم عبر هذه التراكيب",path:"/blood-cell-journey"},{label:"قارن حالات الصمامات",path:"/heart-conditions"}])}
    </div>
  `;const b=s.querySelector("#explore-viewer"),c=s.querySelector("#info-panel"),g=s.querySelector('[data-action="clear"]'),y=Array.from(s.querySelectorAll("[data-structure]")),H=Array.from(s.querySelectorAll("[data-layer]"));let h=null,i=null,$=null,w=null,f=null,o=null,p=new Set(["pericardium","endocardium"]);function S(e){let a=e;for(;a;){if(!a.visible)return!1;a=a.parent}return!0}function k(e){if(!i)return;I();const a=x[e];if(a)for(const l of a.meshIds)for(const r of i.getMeshesForId(l))S(r)&&q(r,!0,4376808)}function I(){i&&D(i.group)}function E(e,a=!0){h=e;const l=x[e]||null;k(e),A(c,l),g.disabled=!l,y.forEach(r=>{r.setAttribute("aria-pressed",String(r.dataset.structure===e))}),l&&a&&C(`تم اختيار ${l.ar}`)}function u(){h=null,I(),A(c,null),g.disabled=!0,y.forEach(e=>e.setAttribute("aria-pressed","false"))}y.forEach(e=>{e.addEventListener("click",()=>{const a=e.dataset.structure;a===h?u():E(a)})}),g.addEventListener("click",u);function M(){if(i){for(const[e,a]of Object.entries(i.parts))(e==="pericardium"||e==="endocardium")&&(a.visible=!p.has(e));for(const e of["right-ventricle","left-ventricle","right-atrium","left-atrium"]){const a=i.chambers[e];a&&(a.mesh.visible=!p.has("myocardium"))}i.parts.septa&&(i.parts.septa.visible=!p.has("myocardium"))}}return H.forEach(e=>{e.addEventListener("change",()=>{const a=e.dataset.layer;e.checked?p.delete(a):p.add(a),M(),C(`${e.checked?"تم إظهار":"تم إخفاء"} طبقة ${a}`)})}),A(c,null),$=O({mount:b,label:"قلب مقطوع — نموذج تعليمي مبسّط",hint:"اسحب للدوران · مرّر للتكبير · اضغط تركيبًا لاختياره",heightClass:"viewer--tall",autoRotate:!1,build:()=>(i=B({mode:"cutaway",detail:!0}),w=new _,f=new Y,{group:i.group,dispose:()=>i.dispose()}),onReady:({api:e})=>{M(),u();const a=e.renderer.domElement,l=d=>{o={x:d.clientX,y:d.clientY}},r=d=>{if(!o)return;const R=d.clientX-o.x,T=d.clientY-o.y;if(o=null,Math.hypot(R,T)>6)return;const v=a.getBoundingClientRect();f.x=(d.clientX-v.left)/v.width*2-1,f.y=-((d.clientY-v.top)/v.height)*2+1,w.setFromCamera(f,e.camera);const j=w.intersectObjects(i.group.children,!0).find(m=>m.object.userData.anatomyId&&S(m.object));if(j){const m=j.object.userData.anatomyId;m===h?u():E(m)}else u()};a.addEventListener("pointerdown",l),a.addEventListener("pointerup",r),s._exploreCleanup=()=>{a.removeEventListener("pointerdown",l),a.removeEventListener("pointerup",r)};const L=t?.query?.get("part");L&&x[L]&&E(L,!1)}}),()=>{s._exploreCleanup&&(s._exploreCleanup(),s._exploreCleanup=null),$&&$.dispose(),i=null}}export{W as default};
