import{P,c as $}from"./ModelViewer-CsDHTeKD.js";import{c as G}from"./SimulationControls-23f_krEx.js";import{G as _,d as D,b as A,T as L,e as J,D as R,M as w,f as k,B as U,S as O,a as N,C as F,m as z,V,L as Y}from"./sceneUtils-DTsGkwLR.js";import{p as H,c as W}from"./PageIntro-CM4VhpAV.js";import{e as j,a as E}from"./index-BumqXa6c.js";const x=[{id:"body-tissues",index:1,ar:"أنسجة الجسم",en:"Body Tissues",oxygen:"low",phase:"systemic",description:"تبدأ الرحلة في أنسجة الجسم، حيث ينتقل الأكسجين من الدم إلى الخلايا، ويتحرّك ثاني أكسيد الكربون من الخلايا إلى الدم. يصبح الدم أقل تشبعًا بالأكسجين.",exchange:"الأكسجين يخرج من الدم إلى الخلايا · ثاني أكسيد الكربون يدخل الدم."},{id:"vena-cava",index:2,ar:"الوريدان الأجوفان العلوي والسفلي",en:"Superior & Inferior Vena Cava",oxygen:"low",phase:"systemic",description:"يجمع الوريدان الأجوفان الدم الأقل تشبعًا بالأكسجين من الجسم ويعيدانه إلى الأذين الأيمن.",exchange:"لا يحدث تبادل غازات في الأوردة الكبيرة."},{id:"right-atrium",index:3,ar:"الأذين الأيمن",en:"Right Atrium",oxygen:"low",phase:"pulmonary",description:"يستقبل الأذين الأيمن الدم القادم من الجسم، ثم يدفعه نحو البطين الأيمن.",exchange:"محطة عبور داخل القلب."},{id:"tricuspid-valve",index:4,ar:"الصمام ثلاثي الشرفات",en:"Tricuspid Valve",oxygen:"low",phase:"pulmonary",description:"ينفتح الصمام ثلاثي الشرفات ليمر الدم من الأذين الأيمن إلى البطين الأيمن.",exchange:"صمام يمنع الرجوع، ولا يحدث تبادل غازات."},{id:"right-ventricle",index:5,ar:"البطين الأيمن",en:"Right Ventricle",oxygen:"low",phase:"pulmonary",description:"يضخ البطين الأيمن الدم الأقل تشبعًا بالأكسجين نحو الرئتين.",exchange:"محطة ضخ داخل القلب."},{id:"pulmonary-valve",index:6,ar:"الصمام الرئوي",en:"Pulmonary Valve",oxygen:"low",phase:"pulmonary",description:"ينفتح الصمام الرئوي أثناء الانقباض البطيني ليسمح للدم بالدخول إلى الشريان الرئوي.",exchange:"صمام يمنع الرجوع، ولا يحدث تبادل غازات."},{id:"pulmonary-artery",index:7,ar:"الشريان الرئوي",en:"Pulmonary Artery",oxygen:"low",phase:"pulmonary",description:"ينقل الشريان الرئوي الدم الأقل تشبعًا بالأكسجين من البطين الأيمن إلى الرئتين.",exchange:"وعاء ناقل إلى الرئتين."},{id:"lung-capillaries",index:8,ar:"الشعيرات الدموية في الرئتين",en:"Lung Capillaries",oxygen:"rich",phase:"pulmonary",description:"في شعيرات الرئتين ينتشر الأكسجين من الحويصلات الهوائية إلى الدم، بينما ينتشر ثاني أكسيد الكربون من الدم إلى الحويصلات ليُطرح مع الزفير. يصبح الدم مؤكسجًا.",exchange:"الأكسجين يدخل الدم · ثاني أكسيد الكربون يخرج إلى الحويصلات.",highlight:!0},{id:"pulmonary-veins",index:9,ar:"الأوردة الرئوية",en:"Pulmonary Veins",oxygen:"rich",phase:"pulmonary",description:"تعيد الأوردة الرئوية الدم المؤكسج من الرئتين إلى الأذين الأيسر.",exchange:"وعاء ناقل يحمل الدم المؤكسج."},{id:"left-atrium",index:10,ar:"الأذين الأيسر",en:"Left Atrium",oxygen:"rich",phase:"systemic",description:"يستقبل الأذين الأيسر الدم المؤكسج من الأوردة الرئوية ثم يدفعه إلى البطين الأيسر.",exchange:"محطة عبور داخل القلب."},{id:"mitral-valve",index:11,ar:"الصمام التاجي",en:"Mitral Valve",oxygen:"rich",phase:"systemic",description:"ينفتح الصمام التاجي ليمر الدم من الأذين الأيسر إلى البطين الأيسر.",exchange:"صمام يمنع الرجوع، ولا يحدث تبادل غازات."},{id:"left-ventricle",index:12,ar:"البطين الأيسر",en:"Left Ventricle",oxygen:"rich",phase:"systemic",description:"يضخ البطين الأيسر الدم المؤكسج إلى الشريان الأبهر بقوة كبيرة.",exchange:"محطة ضخ داخل القلب."},{id:"aortic-valve",index:13,ar:"الصمام الأبهري",en:"Aortic Valve",oxygen:"rich",phase:"systemic",description:"ينفتح الصمام الأبهري ليسمح للدم بالخروج من البطين الأيسر إلى الشريان الأبهر.",exchange:"صمام يمنع الرجوع، ولا يحدث تبادل غازات."},{id:"aorta",index:14,ar:"الشريان الأبهر",en:"Aorta",oxygen:"rich",phase:"systemic",description:"توزّع الشرايين المنبثقة من الأبهر الدم المؤكسج على أنحاء الجسم.",exchange:"وعاء ناقل إلى الدورة الجهازية."},{id:"return-to-tissues",index:15,ar:"العودة إلى أنسجة الجسم",en:"Return to Body Tissues",oxygen:"low",phase:"systemic",description:"تعود الخلية إلى الأنسجة، وهنا ينتقل الأكسجين من الدم إلى الخلايا ويدخل ثاني أكسيد الكربون إلى الدم، لتبدأ الدورة من جديد.",exchange:"الأكسجين يخرج من الدم إلى الخلايا · ثاني أكسيد الكربون يدخل الدم.",highlight:!0}],q=x.length,K=[[0,1.05,0],[.85,.6,.25],[1.15,-.15,.05],[.65,-.85,-.25],[0,-1.1,-.05],[-.7,-.85,.25],[-1.15,-.1,.05],[-.85,.6,-.25]];function Q(){const b=c=>.055+.10500000000000001*Math.pow(c/.55,2),v=[];for(let c=0;c<=36;c+=1){const h=.55*c/36;v.push(new V(Math.max(.001,h),b(h)/2))}for(let c=36;c>=0;c-=1){const h=.55*c/36;v.push(new V(Math.max(.001,h),-b(h)/2))}const u=new Y(v,64);u.computeVertexNormals();const f=new N({color:P.oxygenRich,emissive:P.oxygenRich,emissiveIntensity:.14,roughness:.34,metalness:.05,side:R}),p=new w(u,f);return p.castShadow=!0,p.rotation.x=Math.PI/2,p.name="RedBloodCell",p}function X(){const s=new _;s.name="BloodJourneyScene";const o=new D(K.map(n=>new A(...n)),!0,"catmullrom",.5),g=new L(o,220,.34,20,!0),T=new J({color:12574962,transparent:!0,opacity:.14,roughness:.15,transmission:.5,thickness:.3,side:R,depthWrite:!1}),b=new w(g,T);s.add(b);const v=new w(new L(o,220,.3,16,!0),new k({color:14966120,transparent:!0,opacity:.045,side:U,depthWrite:!1}));s.add(v);const u=Q();u.scale.setScalar(.72),s.add(u);const f=[];for(let n=0;n<x.length;n+=1){const r=x[n],e=o.getPointAt(n/x.length),i=r.oxygen==="rich"?P.oxygenRich:P.oxygenLow,a=new w(new O(.07,18,14),new N({color:i,emissive:i,emissiveIntensity:.3,roughness:.3}));a.position.copy(e),a.userData.stationIndex=n,s.add(a),f.push(a)}const p=10;for(let n=0;n<p;n+=1){const r=n/p,e=o.getPointAt(r),i=o.getTangentAt(r).normalize(),a=new w(new F(.045,.14,8),z(13077136,{emissive:13077136,emissiveIntensity:.25,transparent:!0,opacity:.55}));a.position.copy(e),a.quaternion.setFromUnitVectors(new A(0,1,0),i),s.add(a)}const c=[],h=26;for(let n=0;n<h;n+=1){const r=new w(new O(.018,8,6),new k({color:16777215,transparent:!0,opacity:.55}));s.add(r),c.push(r)}let t=0,l=0;const m=new A;function y(n){l=n,f.forEach((r,e)=>{const i=e===n;r.scale.setScalar(i?1.7:1),r.material.emissiveIntensity=i?1.6:.3})}function C(n,r){t+=n,o.getPointAt(r,m),u.position.copy(m),u.position.y+=Math.sin(t*2.2)*.015,u.rotation.z+=n*.5,c.forEach((e,i)=>{const a=(r+i/h)%1;o.getPointAt(a,m);const d=.18,S=t*.6+i*1.7;e.position.set(m.x+Math.cos(S)*d,m.y+Math.sin(S)*d,m.z+Math.sin(S*.7)*d)}),y(l)}return{group:s,curve:o,update:C,setStation:y,get activeStation(){return l},dispose(){s.traverse(n=>{n.geometry&&n.geometry.dispose(),n.material&&(Array.isArray(n.material)?n.material:[n.material]).forEach(e=>{for(const i of Object.keys(e)){const a=e[i];a&&a.isTexture&&a.dispose()}e.dispose()})})}}}const M=x.length;function I(s){const o=(s%1+1)%1,g=Math.floor(o*M);return Math.min(M-1,Math.max(0,g))}function Z(s){const g=(s%1+1)%1*M;return g-Math.floor(g)}function ee(s){const o=I(s);return{station:x[o],index:o,local:Z(s)}}function B(s){return Math.min(M-1,Math.max(0,s))/M}const se=34;function re(s){s.innerHTML=`
    <div class="page">
      ${H({ar:"رحلة خلية الدم الحمراء",en:"Follow a Red Blood Cell",lede:"تتبّع خلية دم حمراء واحدة عبر الدورة الرئوية والجهازية بين 15 محطة، من أنسجة الجسم إلى الرئتين ثم عودتها.",breadcrumbLabel:"رحلة خلية الدم"})}

      <div class="grid grid-sidebar">
        <div>
          <div id="journey-viewer"></div>
          <div class="card mt-4">
            <div id="journey-controls"></div>
            <div class="toolbar mt-3">
              <button type="button" class="btn btn-ghost btn-sm" data-act="prev">→ المحطة السابقة</button>
              <button type="button" class="btn btn-ghost btn-sm" data-act="next">المحطة التالية ←</button>
              <label class="switch-row" style="margin-inline-start:auto;gap:.5rem;padding:0">
                <span class="small">التوقف عند كل محطة</span>
                <span class="switch">
                  <input type="checkbox" id="stop-at-station" checked aria-label="التوقف عند كل محطة" />
                  <span class="track" aria-hidden="true"></span>
                </span>
              </label>
            </div>
          </div>
          <div class="note note--info mt-3">
            <span class="note-icon" aria-hidden="true">🎨</span>
            <p><strong>ملاحظة علمية عن اللون:</strong> اللون الأزرق اصطلاح تعليمي لتمييز الدم الأقل تشبعًا بالأكسجين؛ فالدم البشري ليس أزرق في الحقيقة.</p>
          </div>
        </div>

        <aside class="grid gap-3" style="align-self:start">
          <div class="card panel" aria-labelledby="station-title">
            <div class="panel-head">
              <h2 id="station-title">المحطة <span id="station-counter">1 / 15</span></h2>
              <span class="badge" id="station-oxygen">—</span>
            </div>
            <div class="panel-body">
              <h3 id="station-ar" class="mb-0">أنسجة الجسم</h3>
              <p class="muted small" id="station-en">Body Tissues</p>
              <p id="station-desc"></p>
              <div class="note note--info">
                <span class="note-icon" aria-hidden="true">⇄</span>
                <p id="station-exchange"></p>
              </div>
            </div>
          </div>

          <div class="card" aria-labelledby="route-title">
            <h3 id="route-title">محطات المسار بالترتيب</h3>
            <ol class="station-list" id="station-list">
              ${x.map((e,i)=>`
                <li>
                  <button type="button" data-station="${i}">
                    <span class="station-num">${i+1}</span>
                    <span>${j(e.ar)}</span>
                  </button>
                </li>`).join("")}
            </ol>
          </div>
        </aside>
      </div>

      <section class="section" aria-labelledby="exchange-title">
        <h2 id="exchange-title">تبادل الغازات</h2>
        <p class="muted small">رسم توضيحي متحرك مبسّط. الأسهم تُظهر اتجاه انتقال الغازات، وليست صورة تشريحية دقيقة.</p>
        <div class="exchange-grid">
          <div class="exchange-card" id="exchange-lungs">
            <div class="exchange-head"><strong>في الرئتين</strong><span class="badge badge--rich">أكسجة</span></div>
            <div class="exchange-diagram" aria-hidden="true">
              <span class="exchange-alveolus"></span>
              <span class="exchange-capillary"></span>
              <span class="exchange-dot exchange-dot--o2" style="--delay:0s">O₂</span>
              <span class="exchange-dot exchange-dot--co2" style="--delay:.8s">CO₂</span>
            </div>
            <p class="small">ينتشر الأكسجين من الحويصلات إلى الدم، وينتشر ثاني أكسيد الكربون من الدم إلى الحويصلات ليُطرح مع الزفير.</p>
          </div>
          <div class="exchange-card" id="exchange-tissues">
            <div class="exchange-head"><strong>في أنسجة الجسم</strong><span class="badge badge--low">تسليم الأكسجين</span></div>
            <div class="exchange-diagram" aria-hidden="true">
              <span class="exchange-alveolus exchange-alveolus--cell"></span>
              <span class="exchange-capillary"></span>
              <span class="exchange-dot exchange-dot--o2 exchange-dot--out" style="--delay:0s">O₂</span>
              <span class="exchange-dot exchange-dot--co2 exchange-dot--in" style="--delay:.8s">CO₂</span>
            </div>
            <p class="small">ينتشر الأكسجين من الدم إلى الخلايا، بينما يدخل ثاني أكسيد الكربون من الخلايا إلى الدم.</p>
          </div>
        </div>
      </section>

      ${W([{label:"شاهد دورة القلب كاملة",path:"/cardiac-cycle"},{label:"استكشف الغرف والصمامات",path:"/explore"},{label:"جرّب مختبر القلب",path:"/cardiolab"}])}
    </div>
  `;const o=s.querySelector("#station-counter"),g=s.querySelector("#station-oxygen"),T=s.querySelector("#station-ar"),b=s.querySelector("#station-en"),v=s.querySelector("#station-desc"),u=s.querySelector("#station-exchange"),f=Array.from(s.querySelectorAll("[data-station]")),p=s.querySelector("#stop-at-station"),c=s.querySelector("#exchange-lungs"),h=s.querySelector("#exchange-tissues"),t={progress:0,playing:!1,speed:1,stationIndex:-1,scene:null},l=G({mount:s.querySelector("#journey-controls"),initialSpeed:1,onToggle(e){t.playing=e},onRestart(){t.progress=0,t.playing=!1,l.setPlaying(!1),l.setProgress(0),y(0,!0),E("أُعيدت الرحلة إلى المحطة الأولى")},onSpeedChange(e){t.speed=e},onScrub(e){t.progress=e,C(!0)}});function m(e){return e==="rich"?"badge badge--rich":"badge badge--low"}function y(e,i=!1){const a=x[e];a&&(t.stationIndex=e,o.textContent=`${e+1} / ${q}`,g.textContent=a.oxygen==="rich"?"دم مؤكسج":"دم أقل تشبعًا",g.className=m(a.oxygen),T.textContent=a.ar,b.textContent=a.en,v.textContent=a.description,u.textContent=a.exchange,f.forEach((d,S)=>{S===e?d.setAttribute("aria-current","step"):d.removeAttribute("aria-current")}),t.scene&&t.scene.setStation(e),c.classList.toggle("is-active",a.id==="lung-capillaries"),h.classList.toggle("is-active",a.id==="body-tissues"||a.id==="return-to-tissues"),i&&E(`المحطة ${e+1}: ${a.ar}`))}function C(e=!1){const{index:i}=ee(t.progress);(i!==t.stationIndex||e)&&y(i,e),l.setProgress(t.progress)}function n(e){const i=Math.min(q-1,Math.max(0,e));t.progress=B(i),t.playing=!1,l.setPlaying(!1),y(i,!0),l.setProgress(t.progress)}s.querySelector('[data-act="prev"]').addEventListener("click",()=>{n(t.stationIndex-1)}),s.querySelector('[data-act="next"]').addEventListener("click",()=>{n(t.stationIndex+1)}),f.forEach(e=>{e.addEventListener("click",()=>{n(Number(e.dataset.station))})}),p.addEventListener("change",()=>{p.checked&&E("سيتم التوقف عند كل محطة أثناء التشغيل")});let r=null;return r=$({mount:s.querySelector("#journey-viewer"),label:"خلية دم حمراء داخل وعاء شفاف — نموذج تعليمي",hint:"اسحب للدوران · مرّر للتكبير",heightClass:"viewer--tall",autoRotate:!1,build:()=>{const e=X();return t.scene=e,e.group.rotation.y=-.25,{group:e.group,update:i=>{if(t.playing){const a=I(t.progress);t.progress=(t.progress+i*t.speed/se)%1;const d=I(t.progress);d!==a&&(p.checked?(t.progress=B(d),t.playing=!1,l.setPlaying(!1),y(d,!0)):d!==t.stationIndex&&y(d,!0)),l.setProgress(t.progress)}e.update(i,t.progress)},dispose:()=>e.dispose()}},onReady:()=>{y(0,!0),C(!0)}}),()=>{r&&r.dispose(),l.destroy(),t.scene=null}}export{re as default};
