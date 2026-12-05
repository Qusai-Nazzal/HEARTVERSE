import{G as T,M as $,S as G,f as I,t as R,d as V,b as _,g as F,T as X,R as Y,V as z}from"./sceneUtils-DTsGkwLR.js";import{P as E,c as J}from"./ModelViewer-CsDHTeKD.js";import{c as K}from"./SimulationControls-23f_krEx.js";import{c as Z}from"./heartModel-B9ua5HWl.js";import{c as j,e as Q,a as ee}from"./electricalSignal-DXaUsriS.js";import{p as te,c as ae}from"./PageIntro-CM4VhpAV.js";import{e as v,a as O}from"./index-BumqXa6c.js";const D=[{id:"sa-node",t:0,label:"SA Node"},{id:"av-node",t:.42,label:"AV Node"},{id:"bundle-of-his",t:.6,label:"Bundle of His"},{id:"bundle-branches",t:.78,label:"Bundle Branches"},{id:"purkinje-fibers",t:.92,label:"Purkinje Fibers"}];function U(l,p){return new $(new G(l,24,16),F(p))}function L(l,p,h){const S=new V(l.map(u=>new _(...u))),P=new X(S,64,p,12,!1);return new $(P,F(h))}function se(){const l=new T;l.name="ConductionSystem";const p={},h=new T,S=U(.055,E.electrical);S.position.set(.5,.86,.2),h.add(S);const P=new $(new G(.1,24,16),new I({color:E.electrical,transparent:!0,opacity:.22}));P.position.copy(S.position),h.add(P),R(h,"sa-node"),l.add(h),p["sa-node"]=h;const u=new T,M=U(.045,E.electrical);M.position.set(.14,.4,.1),u.add(M),R(u,"av-node"),l.add(u),p["av-node"]=u;const k=[[.14,.4,.1],[.1,.18,.08],[.06,-.02,.05]],y=new T;y.add(L(k,.018,E.electrical)),R(y,"bundle-of-his"),l.add(y),p["bundle-of-his"]=y;const t=new T;t.add(L([[.06,-.02,.05],[-.02,-.35,.04],[-.14,-.72,.02]],.014,E.electrical)),t.add(L([[.06,-.02,.05],[.16,-.3,.06],[.3,-.62,.04]],.014,E.electrical)),R(t,"bundle-branches"),l.add(t),p["bundle-branches"]=t;const w=new T,q=[[[-.14,-.72,.02],[-.3,-.82,.12],[-.42,-.95,.16],[-.34,-1.1,.1]],[[.3,-.62,.04],[.4,-.74,.14],[.5,-.9,.12],[.42,-1.05,.04]],[[-.42,-.95,.16],[-.56,-.92,.2]],[[.5,-.9,.12],[.64,-.82,.14]]];for(const i of q)w.add(L(i,.009,E.electrical));R(w,"purkinje-fibers"),l.add(w),p["purkinje-fibers"]=w;const b=[[.5,.86,.2],[.36,.74,.18],[.22,.56,.14],[.14,.4,.1],[.1,.18,.08],[.06,-.02,.05],[-.02,-.35,.04],[-.14,-.72,.02],[-.34,-1,.12],[.3,-.62,.04],[.5,-.95,.1]],A=new V(b.map(i=>new _(...i))),C=new $(new G(.055,24,16),new I({color:15137791,transparent:!0,opacity:.95})),m=new $(new G(.11,24,16),new I({color:E.electrical,transparent:!0,opacity:.3}));l.add(C,m);const e=new Map;for(const i of Object.values(p))i.traverse(s=>{s.isMesh&&s.material&&s.material.emissive&&e.set(s,{color:s.material.emissive.getHex(),intensity:s.material.emissiveIntensity??1})});let a=null;function n(i){a=i;for(const[s,o]of Object.entries(p)){const c=s===i;o.traverse(d=>{if(!(!d.isMesh||!d.material||!d.material.emissive))if(c)d.material.emissive.setHex(12449535),d.material.emissiveIntensity=2.4;else{const g=e.get(d);g&&(d.material.emissive.setHex(g.color),d.material.emissiveIntensity=g.intensity)}})}}return{group:l,parts:p,signalCurve:A,pulse:C,pulseHalo:m,get activeId(){return a},setActive:n,setProgress(i){const s=Math.min(1,Math.max(0,i)),o=A.getPointAt(s);C.position.copy(o),m.position.copy(o),m.scale.setScalar(.85+Math.sin(s*Math.PI*12)*.12);let c=D[0].id;for(const d of D)s>=d.t-.001&&(c=d.id);return c!==a&&n(c),c},reset(){C.visible=!1,m.visible=!1,n(null)},showPulse(i){C.visible=i,m.visible=i},dispose(){l.traverse(i=>{i.geometry&&i.geometry.dispose(),i.material&&(Array.isArray(i.material)?i.material:[i.material]).forEach(o=>{for(const c of Object.keys(o)){const d=o[c];d&&d.isTexture&&d.dispose()}o.dispose()})})}}}const W=[{id:"sa-node",ar:"العقدة الجيبية الأذينية",en:"Sinoatrial Node (SA Node)",order:1,fn:"ناظم الخطى الطبيعي للقلب؛ يولّد النبضة الكهربائية تلقائيًا، فتنتشر عبر عضلة الأذينين.",detail:"تُعد العقدة الجيبية الأذينية نقطة الانطلاق الطبيعية للإشارة الكهربائية في القلب السليم."},{id:"av-node",ar:"العقدة الأذينية البطينية",en:"Atrioventricular Node (AV Node)",order:2,fn:"تستقبل الإشارة من الأذينين وتؤخّرها تأخيرًا قصيرًا، ما يمنح البطينين وقتًا لإكمال الامتلاء.",detail:"هذا التأخير مهم لأن انقباض البطينين يجب أن يأتي بعد امتلائهما بالدم."},{id:"bundle-of-his",ar:"حزمة هِس",en:"Bundle of His",order:3,fn:"تنقل الإشارة من العقدة الأذينية البطينية إلى البطينين عبر الحاجز بين البطينين.",detail:"هي جسر التوصيل بين الأذينين والبطينين."},{id:"bundle-branches",ar:"فرعا الحزمة الأيمن والأيسر",en:"Right & Left Bundle Branches",order:4,fn:"يوزّعان الإشارة على البطين الأيمن والأيسر.",detail:"ينزل الفرعان على جانبي الحاجز بين البطينين."},{id:"purkinje-fibers",ar:"ألياف بوركنجي",en:"Purkinje Fibers",order:5,fn:"تنشر الإشارة بسرعة عبر جدار البطينين، فيحدث الاستقطاب البطيني ثم الانقباض.",detail:"تضمن وصول الإشارة إلى معظم عضلة البطينين بسرعة وبنسق."}],ne=["تولّد العقدة الجيبية الأذينية نبضة تلقائية.","تنتشر النبضة في الأذينين فيحدث الاستقطاب الأذيني ثم انقباض الأذينين.","تصل الإشارة إلى العقدة الأذينية البطينية حيث تُؤخّر قليلًا لإكمال امتلاء البطينين.","تنتقل الإشارة عبر حزمة هِس ثم فرعيْ الحزمة.","تنتشر عبر ألياف بوركنجي فيحدث الاستقطاب البطيني ثم انقباض البطينين."],N=[{id:"p",ar:"موجة P",en:"P Wave",meaning:"تمثّل استقطاب الأذينين (الاستقطاب الأذيني).",detail:"تسبق موجة P انقباض الأذينين. إعادة الاستقطاب الأذيني تحدث أيضًا لكنها عادة لا تظهر كموجة مستقلة لأنها تتداخل زمنيًا مع مركب QRS.",range:[.08,.2],color:"#2F9E74"},{id:"qrs",ar:"مركب QRS",en:"QRS Complex",meaning:"يمثّل استقطاب البطينين (الاستقطاب البطيني).",detail:"مركب QRS هو الموجة الأكبر عادة، ويسبق انقباض البطينين. لا يعني مركب QRS أن الانقباض الميكانيكي قد حدث بالفعل؛ فالانقباض يتبع الاستقطاب الكهربائي بقليل.",range:[.22,.32],color:"#E45D68"},{id:"t",ar:"موجة T",en:"T Wave",meaning:"تمثّل إعادة استقطاب البطينين.",detail:"تأتي موجة T بعد مركب QRS، وتشير إلى عودة البطينين لحالة الاستقطاب الكهربائي المريحة قبل النبضة التالية.",range:[.42,.58],color:"#4D91B8"}],ie="تحدث إعادة الاستقطاب الأذيني أيضًا، لكنها لا تظهر عادةً كموجة مستقلة لأنها تتداخل زمنيًا مع مركب QRS.",re=6,oe={p:.13,qrs:.26,t:.49};function fe(l){l.innerHTML=`
    <div class="page">
      ${te({ar:"القلب الكهربائي",en:"The Electrical Heart",lede:"من العقدة الجيبية الأذينية إلى ألياف بوركنجي: تابع مسار الإشارة الكهربائية داخل قلب ثلاثي الأبعاد، واربطها بموجات تخطيط القلب ECG.",breadcrumbLabel:"القلب الكهربائي"})}

      <div class="grid grid-sidebar">
        <div>
          <div id="electrical-viewer"></div>
          <div class="card mt-4">
            <div id="electrical-controls"></div>
            <div class="toolbar mt-3">
              <span class="small muted">التركيب النشط الآن:</span>
              <span class="badge badge--electrical" id="active-structure">—</span>
            </div>
            <div class="progress mt-3"><span id="signal-progress" style="width:0%"></span></div>
            <p class="small muted mt-2 mb-0" id="mechanical-response">الكهربائي يسبق الاستجابة الميكانيكية.</p>
          </div>
        </div>

        <aside class="grid gap-3" style="align-self:start">
          <div class="card panel" aria-labelledby="structures-title">
            <div class="panel-head">
              <h2 id="structures-title">مسار التوصيل</h2>
            </div>
            <div class="panel-body">
              <ol class="station-list" id="conduction-list">
                ${W.map(e=>`
                  <li><button type="button" data-conduction="${e.id}">
                    <span class="station-num">${e.order}</span>
                    <span>${v(e.ar)}<span class="english-term" style="display:block">${v(e.en)}</span></span>
                  </button></li>`).join("")}
              </ol>
            </div>
          </div>

          <div class="card panel" aria-labelledby="conduction-info-title">
            <div class="panel-head"><h2 id="conduction-info-title">معلومات التركيب</h2></div>
            <div class="panel-body" id="conduction-info">
              <div class="empty-state"><p class="mb-0">اختر تركيبًا من القائمة أو انقر عليه في النموذج.</p></div>
            </div>
          </div>
        </aside>
      </div>

      <section class="section" aria-labelledby="ecg-title">
        <div class="card">
          <div class="section-head">
            <div>
              <h2 id="ecg-title">تخطيط القلب الكهربائي (ECG)</h2>
              <p class="muted small mb-0">موجة توضيحية مولّدة. اضغط P أو QRS أو T لقراءة معناها.</p>
            </div>
            <div class="seg" role="group" aria-label="اختيار موجة ECG">
              ${N.map(e=>`<button type="button" data-wave="${e.id}" aria-pressed="false">${e.en}</button>`).join("")}
            </div>
          </div>
          <canvas class="ecg-canvas" id="ecg-canvas" role="img" aria-label="تخطيط قلب توضيحي مع موجة P ومركب QRS وموجة T"></canvas>
          <div class="legend mt-3">
            <span class="legend-item"><span class="swatch" style="background:#2F9E74"></span> P — استقطاب الأذينين</span>
            <span class="legend-item"><span class="swatch" style="background:#E45D68"></span> QRS — استقطاب البطينين</span>
            <span class="legend-item"><span class="swatch" style="background:#4D91B8"></span> T — إعادة استقطاب البطينين</span>
          </div>
          <div class="note note--info mt-4" id="wave-explanation">
            <span class="note-icon" aria-hidden="true">ℹ</span>
            <p>اختر موجة لعرض معناها. تذكّر أن ECG تسجيل كهربائي، وليس قياسًا مباشرًا للانقباض الميكانيكي أو الضغط أو تدفق الدم.</p>
          </div>
          <div class="note note--warning mt-3">
            <span class="note-icon" aria-hidden="true">⚠</span>
            <p>${v(ie)}</p>
          </div>
        </div>
      </section>

      <section class="section" aria-labelledby="sequence-title">
        <h2 id="sequence-title">تسلسل الإشارة</h2>
        <ol class="card" style="padding-inline-start:2.4rem">
          ${ne.map(e=>`<li class="mb-2">${v(e)}</li>`).join("")}
        </ol>
      </section>

      ${ae([{label:"شاهد الاستجابة الميكانيكية",path:"/one-heartbeat"},{label:"شاهد دورة القلب",path:"/cardiac-cycle"},{label:"اختبر معرفتك بالكهرباء",path:"/challenge"}])}
    </div>
  `;const p=l.querySelector("#active-structure"),h=l.querySelector("#signal-progress"),S=l.querySelector("#mechanical-response"),P=l.querySelector("#conduction-info"),u=l.querySelector("#ecg-canvas"),M=l.querySelector("#wave-explanation"),k=Array.from(l.querySelectorAll("[data-conduction]")),y=Array.from(l.querySelectorAll("[data-wave]")),t={progress:0,playing:!1,speed:1,activeId:null,selectedWave:null,conduction:null,heart:null,raycaster:null,pointer:null,removeCanvasListeners:null,drawEcg:null};function w(e){const a=W.find(n=>n.id===e);a&&(P.innerHTML=`
      <div class="info-panel">
        <div class="ip-head">
          <p class="ip-ar mb-0">${v(a.ar)}</p>
          <span class="ip-en">${v(a.en)}</span>
        </div>
        <span class="badge badge--electrical">الترتيب ${a.order} في المسار</span>
        <dl class="meta-list">
          <div><dt>الوظيفة</dt><dd>${v(a.fn)}</dd></div>
          <div><dt>ملاحظة</dt><dd>${v(a.detail)}</dd></div>
        </dl>
      </div>`,k.forEach(n=>{n.setAttribute("aria-pressed",String(n.dataset.conduction===e))}))}k.forEach(e=>{e.addEventListener("click",()=>{const a=e.dataset.conduction;w(a),t.conduction&&t.conduction.setActive(a),O(`تركيب التوصيل: ${a}`)})});function q(e){const a=N.find(n=>n.id===e);a&&(M.innerHTML=`
      <span class="note-icon" aria-hidden="true" style="color:${a.color}">${a.en.split(" ")[0]}</span>
      <p><strong>${v(a.ar)} (${v(a.en)}):</strong> ${v(a.meaning)}<br />${v(a.detail)}</p>`,y.forEach(n=>{n.setAttribute("aria-pressed",String(n.dataset.wave===e))}),y.forEach(n=>{n.style.background=n.dataset.wave===e?a.color:"",n.style.color=n.dataset.wave===e?"#fff":""}))}y.forEach(e=>{e.addEventListener("click",()=>{const a=e.dataset.wave;t.selectedWave=a,t.progress=oe[a],t.playing=!1,b.setPlaying(!1),b.setProgress(t.progress),q(a),t.drawEcg&&t.drawEcg(),O(`موجة ${a}`)})});const b=K({mount:l.querySelector("#electrical-controls"),initialSpeed:1,onToggle(e){t.playing=e},onRestart(){t.progress=0,t.playing=!1,b.setPlaying(!1),b.setProgress(0),t.selectedWave=null,t.conduction&&t.conduction.reset(),t.drawEcg&&t.drawEcg(),O("أُعيدت الإشارة الكهربائية إلى البداية")},onSpeedChange(e){t.speed=e},onScrub(e){t.progress=e,t.selectedWave=null,t.drawEcg&&t.drawEcg()}});function A(e){const a=Q(e);return a==="p"?"استقطاب أذيني (P) ← يتبعه انقباض الأذينين.":a==="qrs"?"استقطاب بطيني (QRS) ← يتبعه انقباض البطينين.":a==="t"?"إعادة استقطاب البطينين (T) ← ارتخاء وامتلاء.":"فترة بين الموجات: الإشارة تنتقل أو القلب في طور ميكانيكي آخر."}function C(){const e=u.getContext("2d");function a(){const s=u.getBoundingClientRect(),o=Math.min(window.devicePixelRatio||1,2);u.width=Math.max(1,Math.floor(s.width*o)),u.height=Math.max(1,Math.floor(s.height*o)),n()}function n(){const s=u.width,o=u.height,c=o/2,d=o*.34;e.fillStyle="#0f2537",e.fillRect(0,0,s,o),e.strokeStyle="rgba(66,200,232,0.14)",e.lineWidth=1;for(let r=1;r<20;r+=1){const f=s/20*r;e.beginPath(),e.moveTo(f,0),e.lineTo(f,o),e.stroke()}for(let r=1;r<8;r+=1){const f=o/8*r;e.beginPath(),e.moveTo(0,f),e.lineTo(s,f),e.stroke()}const g=t.selectedWave||Q(t.progress);if(g){const r=N.find(f=>f.id===g);r&&(e.fillStyle=`${r.color}26`,e.fillRect(r.range[0]*s,0,(r.range[1]-r.range[0])*s,o))}e.beginPath();for(let r=0;r<=s;r+=1){const f=r/s,B=r,H=c-ee(f)*d;r===0?e.moveTo(B,H):e.lineTo(B,H)}e.strokeStyle="#42c8e8",e.lineWidth=Math.max(1.6,(window.devicePixelRatio||1)*1.2),e.stroke(),e.font=`${Math.max(11,(window.devicePixelRatio||1)*10)}px "Segoe UI", sans-serif`;for(const r of N){e.fillStyle=r.color;const f=(r.range[0]+r.range[1])/2*s;e.fillText(r.en.split(" ")[0],f-8,o*.18)}const x=t.progress*s;e.beginPath(),e.moveTo(x,0),e.lineTo(x,o),e.strokeStyle="rgba(255,255,255,0.85)",e.lineWidth=2,e.stroke()}t.drawEcg=n;const i=new ResizeObserver(a);return i.observe(u),a(),()=>i.disconnect()}let m=null;return m=J({mount:l.querySelector("#electrical-viewer"),label:"جهاز التوصيل الكهربائي — نموذج تعليمي",hint:"اسحب للدوران · مرّر للتكبير · انقر تركيبًا",heightClass:"viewer--tall",autoRotate:!1,build:()=>{const e=Z({mode:"cutaway",detail:!0});e.group.position.y=-.15,e.group.scale.setScalar(.96);const a=se();t.heart=e,t.conduction=a;const n=new T;return n.add(e.group),n.add(a.group),{group:n,update:i=>{t.playing&&(t.progress=(t.progress+i*t.speed/re)%1,b.setProgress(t.progress));const s=j(t.progress),o=a.setProgress(s);if(a.showPulse(s>.001),h.style.width=`${(s*100).toFixed(0)}%`,S.textContent=A(t.progress),o!==t.activeId){t.activeId=o;const c=W.find(d=>d.id===o);p.textContent=c?c.ar:"—"}t.drawEcg&&t.drawEcg()},dispose:()=>{e.dispose(),a.dispose()}}},onReady:({api:e})=>{t.raycaster=new Y,t.pointer=new z;const a=C(),n=e.renderer.domElement;let i=null;const s=c=>{i={x:c.clientX,y:c.clientY}},o=c=>{if(!i)return;const d=Math.hypot(c.clientX-i.x,c.clientY-i.y);if(i=null,d>6)return;const g=n.getBoundingClientRect();t.pointer.x=(c.clientX-g.left)/g.width*2-1,t.pointer.y=-((c.clientY-g.top)/g.height)*2+1,t.raycaster.setFromCamera(t.pointer,e.camera);const x=t.raycaster.intersectObjects(t.conduction.group.children,!0);if(x.length){const r=x[0].object.userData.anatomyId;r&&(w(r),t.conduction.setActive(r))}};n.addEventListener("pointerdown",s),n.addEventListener("pointerup",o),t.removeCanvasListeners=()=>{n.removeEventListener("pointerdown",s),n.removeEventListener("pointerup",o),a()},w("sa-node")}}),()=>{t.removeCanvasListeners&&t.removeCanvasListeners(),m&&m.dispose(),b.destroy(),t.conduction=null,t.heart=null}}export{fe as default};
