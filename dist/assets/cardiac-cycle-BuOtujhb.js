import{G,M as H,S as O,a as R,C as _,b as h}from"./sceneUtils-DTsGkwLR.js";import{c as B,P as g}from"./ModelViewer-CsDHTeKD.js";import{c as D}from"./SimulationControls-23f_krEx.js";import{c as j}from"./heartModel-B9ua5HWl.js";import{V as z,C as T,P as N,p as V,c as U,v as k,a as W,b as X}from"./cardiacCycle-FnsOIAo7.js";import{p as Y,c as J}from"./PageIntro-CM4VhpAV.js";import{e as I,a as M}from"./index-BumqXa6c.js";function K(n){const{mount:m,segments:b=[],onSeek:u,ariaLabel:$="الخط الزمني لأطوار دورة القلب"}=n;m.innerHTML=`
    <div class="timeline" role="group" aria-label="${$}">
      <div class="timeline-track" data-role="track">
        ${b.map((l,d)=>`
          <button type="button" class="timeline-seg" data-index="${d}"
            style="inset-inline-start:${l.start*100}%;width:${(l.end-l.start)*100}%;background:${l.color}"
            aria-label="${l.label} — من ${(l.start*100).toFixed(0)}٪ إلى ${(l.end*100).toFixed(0)}٪"
            title="${l.label}">${l.shortLabel??""}</button>`).join("")}
        <span class="timeline-cursor" data-role="cursor" style="inset-inline-start:0"></span>
      </div>
    </div>
  `;const S=m.querySelector('[data-role="track"]'),L=m.querySelector('[data-role="cursor"]'),w=Array.from(m.querySelectorAll(".timeline-seg"));return w.forEach((l,d)=>{l.addEventListener("click",()=>{typeof u=="function"&&u(b[d].start)})}),S.addEventListener("click",l=>{if(l.target.closest(".timeline-seg"))return;const d=S.getBoundingClientRect(),v=(l.clientX-d.left)/d.width,x=document.documentElement.dir==="rtl"?1-v:v;typeof u=="function"&&u(Math.min(1,Math.max(0,x)))}),{setProgress(l){const d=Math.min(1,Math.max(0,l));L.style.insetInlineStart=`${d*100}%`},setActive(l){w.forEach((d,v)=>{d.dataset.active=String(v===l)})},destroy(){m.innerHTML=""}}}const Q=5,Z=54,ee=6;function E(n){return n==="rich"?g.oxygenRich:g.oxygenLow}function oe(n){n.innerHTML=`
    <div class="page">
      ${Y({ar:"القلب النابض",en:"The Living Heart — Cardiac Cycle",lede:"شاهد دورة القلب كتسلسل منسّق من أربعة أطوار: حركة الغرف، وحالات الصمامات، واتجاه تدفق الدم، مع شرح علمي لكل طور.",breadcrumbLabel:"دورة القلب"})}

      <div class="grid grid-sidebar">
        <div>
          <div id="cycle-viewer"></div>
          <div class="card mt-4">
            <div id="cycle-controls"></div>
            <div id="cycle-timeline" class="mt-4"></div>
            <div class="phase-labels mt-3" id="phase-labels"></div>
          </div>
          <p class="small muted mt-3 mb-0">
            مدة العرض إعداد تعليمي بصري وليست قيمة سريرية. النموذج تعليمي مبسّط، والحركة تُظهر
            انقباض الغرف وانفتاح/إغلاق الصمامات بشكل مستقل وليست مجرد تكبير وتصغير للقلب كاملًا.
          </p>
        </div>

        <aside class="grid gap-3" style="align-self:start">
          <div class="card panel" aria-labelledby="phase-title">
            <div class="panel-head">
              <h2 id="phase-title">الطور الحالي</h2>
              <span class="badge" id="phase-index">1 / 4</span>
            </div>
            <div class="panel-body">
              <h3 id="phase-ar">الانبساط العام</h3>
              <p class="muted small" id="phase-en">Complete Cardiac Diastole</p>
              <p id="phase-summary"></p>
              <details class="mt-3">
                <summary class="small" style="cursor:pointer;font-weight:700">تفاصيل علمية أكثر</summary>
                <p class="small muted mt-2" id="phase-detail"></p>
              </details>
            </div>
          </div>

          <div class="card" aria-labelledby="valves-title">
            <h3 id="valves-title">حالات الصمامات</h3>
            <div class="controls" id="valve-states"></div>
            <div class="legend mt-3">
              <span class="legend-item"><span style="font-size:1rem" aria-hidden="true">◉</span> مفتوح (يسمح بالمرور)</span>
              <span class="legend-item"><span style="font-size:1rem" aria-hidden="true">✕</span> مغلق (يمنع الرجوع)</span>
            </div>
          </div>

          <div class="card" aria-labelledby="chambers-title">
            <h3 id="chambers-title">حالات الغرف</h3>
            <dl class="meta-list">
              <div><dt>الأذينان</dt><dd id="atria-state">مرتخي</dd></div>
              <div><dt>البطينان</dt><dd id="ventricles-state">مرتخي</dd></div>
            </dl>
            <div class="legend mt-3">
              <span class="legend-item"><span class="swatch swatch--rich"></span> دم مؤكسج (أحمر)</span>
              <span class="legend-item"><span class="swatch swatch--low"></span> دم أقل تشبعًا (أزرق تعليمي)</span>
            </div>
          </div>
        </aside>
      </div>

      <div class="note note--info mt-4">
        <span class="note-icon" aria-hidden="true">🩸</span>
        <p>اتجاه الأسهم والجسيمات يمثّل المسار التعليمي للدم في كل طور. اللون الأزرق اصطلاح تعليمي للدم الأقل تشبعًا بالأكسجين؛ الدم البشري ليس أزرق في الحقيقة.</p>
      </div>

      ${J([{label:"ما الإشارة الكهربائية التي تُحرّك هذا؟",path:"/electrical-heart"},{label:"اتبع خلية دم حمراء خطوة بخطوة",path:"/blood-cell-journey"},{label:"شاهد نبضة واحدة بكل الأنظمة",path:"/one-heartbeat"}])}
    </div>
  `;const m=n.querySelector("#cycle-controls"),b=n.querySelector("#cycle-timeline"),u=n.querySelector("#phase-labels"),$=n.querySelector("#phase-index"),S=n.querySelector("#phase-ar"),L=n.querySelector("#phase-en"),w=n.querySelector("#phase-summary"),l=n.querySelector("#phase-detail"),d=n.querySelector("#atria-state"),v=n.querySelector("#ventricles-state"),x=n.querySelector("#valve-states");x.innerHTML=Object.entries(z).map(([s,a])=>`
      <div class="switch-row" style="padding:.35rem 0">
        <span><strong>${I(a.ar)}</strong> <span class="english-term">${a.en}</span></span>
        <span class="badge" data-valve="${s}">—</span>
      </div>`).join(""),u.innerHTML=T.map((s,a)=>`<span class="badge" data-phase-badge="${a}" style="border-color:${s.color}55">${I(s.ar)}</span>`).join("");const t={progress:0,playing:!1,speed:1,phaseIndex:-1,heart:null,particleGroup:null,particles:[],arrows:[],routes:[]},C=K({mount:b,segments:N.map(s=>({id:s.id,label:s.ar,shortLabel:"",start:s.start,end:s.end,color:s.color})),onSeek(s){t.progress=s,y.setProgress(s),f(!0)}}),y=D({mount:m,initialSpeed:1,onToggle(s){t.playing=s,M(s?"تم تشغيل المحاكاة":"تم إيقاف المحاكاة مؤقتًا")},onRestart(){t.progress=0,t.playing=!1,y.setPlaying(!1),y.setProgress(0),f(!0),M("تمت إعادة دورة القلب إلى البداية")},onSpeedChange(s){t.speed=s},onScrub(s){t.progress=s,f(!0)}});function F(s,a){const r=x.querySelector(`[data-valve="${s}"]`);if(!r)return;const i=a==="open";r.textContent=i?"◉ مفتوح":"✕ مغلق",r.className=`badge ${i?"badge--success":"badge--danger"}`}function f(s=!1){const{phase:a,index:r,local:i}=V(t.progress),c=U(a,i);if(t.heart){t.heart.setChamberContraction({"right-atrium":c.atria,"left-atrium":c.atria,"right-ventricle":c.ventricles,"left-ventricle":c.ventricles});const e=k(a);t.heart.setValvesOpenState({"mitral-valve":e["mitral-valve"]==="open","tricuspid-valve":e["tricuspid-valve"]==="open","aortic-valve":e["aortic-valve"]==="open","pulmonary-valve":e["pulmonary-valve"]==="open"})}if(C.setProgress(t.progress),C.setActive(r),r!==t.phaseIndex||s){t.phaseIndex=r,$.textContent=`${r+1} / ${T.length}`,S.textContent=a.ar,L.textContent=a.en,w.textContent=a.summary,l.textContent=a.detail;const e=W(a);d.textContent=e.atria,v.textContent=e.ventricles;for(const[o,p]of Object.entries(k(a)))F(o,p);n.querySelectorAll("[data-phase-badge]").forEach((o,p)=>{o.style.background=p===r?`${a.color}22`:"",o.style.fontWeight=p===r?"900":"700"}),M(`الطور: ${a.ar}`)}P(a),y.setProgress(t.progress)}function P(s,a){if(!t.particleGroup)return;const r=X(s.id);t.routes=r,t.particles.forEach((i,c)=>{if(!r.length){i.visible=!1;return}const e=r[c%r.length],o=(t.progress*6+c/t.particles.length)%1,p=new h(...e.from),A=new h(...e.to);i.position.lerpVectors(p,A,o),i.visible=!0,i.material.color.setHex(E(e.color)),i.material.emissive.setHex(E(e.color))}),t.arrows.forEach((i,c)=>{if(c>=r.length){i.visible=!1;return}const e=r[c],o=new h(...e.from),p=new h(...e.to),A=new h().subVectors(p,o).normalize();i.visible=!0,i.position.lerpVectors(o,p,.55),i.quaternion.setFromUnitVectors(new h(0,1,0),A),i.material.color.setHex(E(e.color)),i.material.emissive.setHex(E(e.color))})}let q=null;return q=B({mount:n.querySelector("#cycle-viewer"),label:"دورة القلب — نموذج تعليمي",hint:"اسحب للدوران · مرّر للتكبير · شغّل المحاكاة",heightClass:"viewer--tall",autoRotate:!1,build:({scene:s})=>{const a=j({mode:"cycle",detail:!0});t.heart=a,a.group.position.y=-.12;const r=new G,i=[];for(let e=0;e<Z;e+=1){const o=new H(new O(.035,12,10),new R({color:g.oxygenLow,emissive:g.oxygenLow,emissiveIntensity:.5,roughness:.3}));r.add(o),i.push(o)}s.add(r);const c=[];for(let e=0;e<ee;e+=1){const o=new H(new _(.05,.14,10),new R({color:g.oxygenRich,emissive:g.oxygenRich,emissiveIntensity:.35,transparent:!0,opacity:.9}));o.visible=!1,s.add(o),c.push(o)}return t.particleGroup=r,t.particles=i,t.arrows=c,{group:a.group,update:e=>{t.playing?(t.progress=(t.progress+e*t.speed/Q)%1,f(!1)):(P(V(t.progress).phase),C.setProgress(t.progress))},dispose:()=>{a.dispose(),r.traverse(e=>{e.geometry&&e.geometry.dispose(),e.material&&e.material.dispose()}),s.remove(r),c.forEach(e=>{e.geometry.dispose(),e.material.dispose(),s.remove(e)})}}},onReady:()=>{f(!0)}}),()=>{q&&q.dispose(),y.destroy(),C.destroy(),t.heart=null,t.particles=[],t.arrows=[]}}export{oe as default};
