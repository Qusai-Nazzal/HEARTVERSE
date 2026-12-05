import{P as D,c as Y}from"./ModelViewer-CsDHTeKD.js";import{G as k,M as y,S as P,f as V,h as B,e as J,D as R,m as C,i as I,a as K,k as X}from"./sceneUtils-DTsGkwLR.js";import{c as Z}from"./AudioPlayer-Cnr8kAzy.js";import{c as ee,S as ae}from"./heartAudio-BcpABCJa.js";import{a as te}from"./electricalSignal-DXaUsriS.js";import{p as se,c as ne}from"./PageIntro-CM4VhpAV.js";import{e as $,a as ie}from"./index-BumqXa6c.js";function N(e,{narrow:r=!1,leaky:l=!1}={}){const d=new k,g=C(D.valve,{roughness:.35,emissive:D.valve,emissiveIntensity:.15}),f=new y(new I(e,r?.06:.032,14,48),g);if(f.rotation.x=Math.PI/2,d.add(f),r){const s=new y(new I(e*.45,.045,12,32),C(D.muscleDeep,{roughness:.5}));s.rotation.x=Math.PI/2,d.add(s)}const u=C(16312772,{roughness:.4,transparent:!0,opacity:.92,side:R}),m=new y(new X(e*.92,32),u);return m.rotation.x=-Math.PI/2,d.add(m),{group:d,disc:m,ring:f,radius:e,leaky:l}}function j(e,r){const l=new k,d=new y(new B(e+.14,e+.14,1.1,40,1,!0),new J({color:14718363,transparent:!0,opacity:.35,roughness:.3,side:R}));d.rotation.x=Math.PI/2,l.add(d);const g=C(13203583,{roughness:.45});for(const u of[-.55,.55]){const m=new y(new I(e+.14,.04,10,40),g);m.position.z=u,l.add(m)}const f=new y(new B(e,e,1.1,40,1,!0),new K({color:D.oxygenRich,emissive:D.oxygenRich,emissiveIntensity:.16,transparent:!0,opacity:.7,side:R}));if(f.rotation.x=Math.PI/2,l.add(f),r){const u=C(15255946,{roughness:.7});for(let m=0;m<7;m+=1){const s=m/7*Math.PI*2,a=new y(new P(.12,16,12),u);a.position.set(Math.cos(s)*(e-.06),Math.sin(s)*(e-.06),(Math.random()-.5)*.6),a.scale.set(1,.7,1.4),l.add(a)}}return{group:l,radius:e}}function _(e){const r=new k,l=C(e,{roughness:.45,emissive:e,emissiveIntensity:.06}),d=new y(new P(.42,32,24),l);d.position.set(-.16,0,0),d.scale.set(.8,1.15,.75),r.add(d);const g=new y(new P(.36,32,24),l);return g.position.set(.2,.05,.02),g.scale.set(.75,.95,.72),r.add(g),r}function re(e){const r=new k;r.name=`ConditionScene-${e}`;const l=[];let d=[];const g=D.oxygenRich,f=13190479;if(e==="atherosclerosis"){const s=j(.42,!1);s.group.position.x=-.85,s.group.rotation.y=-.5;const a=j(.2,!0);a.group.position.x=.85,a.group.rotation.y=.5,r.add(s.group,a.group);const t=[3120756,13190479];[s,a].forEach((i,c)=>{const h=new k;for(let T=0;T<16;T+=1){const v=new y(new P(.028,8,6),new V({color:t[c],transparent:!0,opacity:.85}));v.userData.offset=Math.random(),v.userData.angle=Math.random()*Math.PI*2,v.userData.radial=Math.random()*i.radius*.8,h.add(v)}i.group.add(h),d.push({group:h,radius:i.radius,speed:i.radius>.3?.5:.18})})}else if(e==="arrhythmia"){const s=_(g);s.position.x=-.8;const a=_(14255499);a.position.x=.8,r.add(s,a),l.push({object:s,type:"regular",phase:0}),l.push({object:a,type:"irregular",phase:.4})}else{const s=N(.26);s.group.position.x=-.72;const a=N(.26,{narrow:e==="stenosis",leaky:e==="regurgitation"});if(a.group.position.x=.72,r.add(s.group,a.group),l.push({assembly:s,type:"normal",phase:0}),l.push({assembly:a,type:e==="stenosis"?"stenosis":e==="regurgitation"?"regurgitation":"murmur",phase:1.4}),e==="regurgitation"||e==="murmur"){const t=new k;for(let i=0;i<22;i+=1){const c=new y(new P(.022,8,6),new V({color:f,transparent:!0,opacity:.8}));c.userData.angle=Math.random()*Math.PI*2,c.userData.radial=.06+Math.random()*.14,c.userData.offset=Math.random(),t.add(c)}t.position.x=.72,r.add(t),d.push({group:t,radius:.2,speed:e==="regurgitation"?-.6:.4,turbulent:e==="murmur",leaky:e==="regurgitation"})}}r.rotation.x=-.12;let u=0;function m(s){u+=s;for(const a of l)if(a.object)if(a.type==="regular"){const t=u*1.1%1,i=1+.12*Math.sin(t*Math.PI*2);a.object.scale.setScalar(i)}else{const t=u*1.1%1,i=Math.sin(u*.9)*.25+Math.sin(u*2.7)*.15,c=1+.14*Math.sin((t+i)*Math.PI*2);a.object.scale.setScalar(Math.max(.88,c))}else if(a.assembly){const t=(u*.9+a.phase)%1,i=(Math.sin(t*Math.PI*2)+1)/2;a.type==="normal"?a.assembly.disc.scale.setScalar(.05+i*.95):a.type==="stenosis"?a.assembly.disc.scale.setScalar(.4+i*.35):a.type==="regurgitation"?(a.assembly.disc.scale.setScalar(.5+i*.2),a.assembly.disc.position.y=Math.abs(Math.sin(t*Math.PI*2))*.03):a.assembly.disc.scale.setScalar(.05+i*.95)}for(const a of d)a.group.children.forEach((t,i)=>{const c=(t.userData.offset+u*a.speed*.6)%1;if(a.turbulent){const h=t.userData.angle+u*2.2;t.position.set(Math.cos(h)*t.userData.radial,Math.sin(h)*t.userData.radial,(c-.5)*.4)}else a.leaky?t.position.set(Math.cos(t.userData.angle)*t.userData.radial,(.5-c)*.6,Math.sin(t.userData.angle)*t.userData.radial):t.position.set(Math.cos(t.userData.angle)*t.userData.radial,Math.sin(t.userData.angle)*t.userData.radial,(c-.5)*1.2)})}return{group:r,update:m,dispose(){r.traverse(s=>{s.geometry&&s.geometry.dispose(),s.material&&(Array.isArray(s.material)?s.material:[s.material]).forEach(t=>{for(const i of Object.keys(t)){const c=t[i];c&&c.isTexture&&c.dispose()}t.dispose()})})}}}const z=[{id:"stenosis",ar:"تضيق الصمامات",en:"Valve Stenosis",icon:"⌧",summary:"لا ينفتح الصمام بشكل كافٍ، فيعوق مرور الدم ويزيد فرق الضغط عبره.",mechanism:"عند التضيق، تصبح فتحة الصمام أضيق، فيحتاج القلب إلى ضغط أعلى لدفع الدم عبرها. هذا قد يزيد عمل العضلة القلبية على المدى الطويل. الصورة تعليمية مبسّطة ولا تحدد درجة التضيق.",effect:"زيادة المقاومة أمام تدفق الدم وزيادة فرق الضغط عبر الصمام، مع احتمال سماع لغط.",visual:"stenosis",sound:"لغط قد يسمع أثناء مرور الدم عبر الصمام المتضيق.",links:[{label:"شاهد الصمامات في الدورة",path:"/cardiac-cycle"},{label:"اسمع اللغط التعليمي",path:"/heart-sounds"}]},{id:"regurgitation",ar:"قصور الصمامات",en:"Valve Regurgitation",icon:"↩",summary:"لا يُغلق الصمام بإحكام، فيرتجع بعض الدم إلى الغرفة السابقة.",mechanism:"عند القصور، لا تنطبق وريقات الصمام تمامًا عند الإغلاق، فيتسرّب الدم عكسيًا في الطور الذي يفترض أن يكون فيه الصمام مغلقًا. يوضّح النموذج اتجاه الرجوع وزمنه بشكل تعليمي.",effect:"تدفق عكسي عبر الصمام وقت الإغلاق، وقد يزيد حجم العمل على القلب.",visual:"regurgitation",sound:"لغط قد ينتج عن التدفق العكسي المضطرب.",links:[{label:"شاهد إغلاق الصمامات",path:"/cardiac-cycle"},{label:"مقارنة الصمامات",path:"/explore"}]},{id:"arrhythmia",ar:"اضطرابات نظم القلب",en:"Arrhythmias",icon:"∿",summary:"تغيّر غير طبيعي في انتظام النظم أو في معدل ضربات القلب.",mechanism:"قد يتغيّر النظم بسبب تغيّر في توليد الإشارة الكهربائية أو في مسار توصيلها. من المهم التمييز بين تغيّر المعدل (سرعة أو بطء) وتغيّر الانتظام (عدم انتظام الفواصل بين النبضات).",effect:"قد يتأثر انتظام انقباض الأذينين أو البطينين، حسب نوع الاضطراب.",visual:"arrhythmia",ecg:!0,links:[{label:"تعرّف على ECG",path:"/electrical-heart"},{label:"اختبر معرفتك",path:"/challenge"}]},{id:"atherosclerosis",ar:"تصلب الشرايين",en:"Atherosclerosis",icon:"▬",summary:"ترسّبات (لويحات) داخل جدار الشريان تضيّق تجويفه وتقلّل التدفق.",mechanism:"تتراكم لويحات في جدار الشريان فتضيّق التجويف (اللمعة). وفق العلاقة المبسّطة Q = ΔP / R، فإن تضيّق التجويف يزيد المقاومة، ما قد يقلّل التدفق لفرق ضغط معطى. هذا نموذج تعليمي مبسّط فقط.",effect:"تضيّق اللمعة وزيادة المقاومة أمام التدفق.",visual:"atherosclerosis",links:[{label:"جرّب مقاومة التدفق",path:"/cardiolab"},{label:"اسمع أصوات القلب",path:"/heart-sounds"}]},{id:"murmur",ar:"اللغط القلبي",en:"Heart Murmur",icon:"♬",summary:"صوت إضافي ناتج عن تدفق دم مضطرب، وقد يرتبط بتغيّرات في الصمامات أو في التدفق.",mechanism:"اللغط هو صوت إضافي يُسمع مع أصوات القلب أو بينها، وينشأ غالبًا عن تدفق مضطرب. قد يرافق تضيّقًا في صمام أو قصورًا فيه، لكنه قد يحدث في حالات أخرى أيضًا. الصوت المستخدم في الموقع تعليمي اصطناعي وليس تسجيلًا سريريًا.",effect:"صوت إضافي يُسمع أثناء الدورة، وقد يترافق مع تغيّر في نمط التدفق.",visual:"murmur",sound:"صوت إضافي بين S1 و S2 أو بعدهما حسب السبب.",links:[{label:"مكتبة أصوات القلب",path:"/heart-sounds"},{label:"تضيق الصمامات",path:"/heart-conditions"}]}],oe=Object.fromEntries(z.map(e=>[e.id,e]));function ge(e){e.innerHTML=`
    <div class="page">
      ${se({ar:"أمراض القلب",en:"Heart Conditions",lede:"مقارنات تعليمية مبسّطة بين الحالة الطبيعية وخمس حالات قلبية. الصفحة للفهم العام فقط — وليست للتشخيص أو تقييم الخطر الشخصي.",breadcrumbLabel:"أمراض القلب"})}

      <div class="note note--danger mb-4">
        <span class="note-icon" aria-hidden="true">⚠</span>
        <p><strong>ليست أداة تشخيص:</strong> هذه النماذج والمقارنات توضيحية ومبسّطة جدًا. لا تستخدم هذه الصفحة لاستنتاج إصابتك أو خطرك الشخصي، ولا لتقييم أي عرض. راجع مختصًا للرعاية الطبية.</p>
      </div>

      <ul class="condition-selector" role="group" aria-label="اختيار حالة قلبية">
        ${z.map((n,o)=>`
          <li><button type="button" data-condition="${n.id}" aria-pressed="${o===0}">
            <span aria-hidden="true">${n.icon}</span> ${$(n.ar)}
            <span class="english-term">${$(n.en)}</span>
          </button></li>`).join("")}
      </ul>

      <div class="grid grid-sidebar">
        <div>
          <div id="condition-viewer"></div>
          <p class="small muted mt-3 mb-0">
            مقارنة ثلاثية الأبعاد تعليمية: يسار/يمين (الوضع الطبيعي مقابل الحالة). النموذج مبسّط ولا يمثّل
            درجة إصابة حقيقية.
          </p>
        </div>
        <aside class="card panel" aria-labelledby="condition-title">
          <div class="panel-head">
            <h2 id="condition-title">—</h2>
            <span class="badge badge--danger" id="condition-badge">حالة</span>
          </div>
          <div class="panel-body">
            <p class="muted small mb-2" id="condition-en"></p>
            <p id="condition-summary"></p>
            <dl class="meta-list">
              <div><dt>الآلية</dt><dd id="condition-mechanism"></dd></div>
              <div><dt>تأثيرها على التدفق</dt><dd id="condition-effect"></dd></div>
            </dl>
            <div class="continue-grid mt-4" id="condition-links"></div>
          </div>
        </aside>
      </div>

      <section class="section" aria-labelledby="compare-title">
        <h2 id="compare-title">مقارنة مباشرة</h2>
        <div class="compare-grid">
          <div class="compare-cell">
            <div class="compare-title">الوضع الطبيعي</div>
            <div class="compare-body">
              <p class="small mb-0" id="normal-text">التدفق يمر عبر صمام/وعاء طبيعي نسبيًا مع فتح وإغلاق مناسبين.</p>
            </div>
          </div>
          <div class="compare-cell">
            <div class="compare-title" id="condition-compare-title">الحالة</div>
            <div class="compare-body">
              <p class="small mb-0" id="condition-compare-text"></p>
            </div>
          </div>
        </div>
      </section>

      <section class="section" id="arrhythmia-panel" hidden aria-labelledby="arrhythmia-title">
        <div class="card">
          <h2 id="arrhythmia-title">أمثلة ECG تعليمية</h2>
          <p class="muted small">الفرق بين تغيّر الانتظام وتغيّر المعدل. الرسوم توضيحية مولّدة، وليست تشخيصًا.</p>
          <canvas class="ecg-canvas" id="arrhythmia-ecg" role="img" aria-label="مقارنة تخطيط قلب منتظم وغير منتظم"></canvas>
          <div class="legend mt-3">
            <span class="legend-item"><span class="swatch" style="background:#2F9E74"></span> نظم منتظم (توضيحي)</span>
            <span class="legend-item"><span class="swatch" style="background:#E45D68"></span> فواصل غير منتظمة (توضيحي)</span>
          </div>
        </div>
      </section>

      <section class="section" id="murmur-panel" hidden aria-labelledby="murmur-sound-title">
        <div class="grid grid-sidebar">
          <div id="murmur-audio"></div>
          <div class="card">
            <h2 id="murmur-sound-title">اللغط القلبي</h2>
            <p>اللغط صوت إضافي يرتبط غالبًا بتدفق مضطرب، وقد يرافق تضيّقًا أو قصورًا في الصمام. الصوت هنا اصطناعي تعليمي.</p>
            <a class="btn btn-sm btn-ghost" href="#/heart-sounds">اذهب إلى مكتبة أصوات القلب</a>
          </div>
        </div>
      </section>

      <div class="note note--warning mt-5">
        <span class="note-icon" aria-hidden="true">⚠</span>
        <p>لا تقدّم HEARTVERSE تشخيصًا أو توصية علاجية أو تقييم خطر. جميع الأوصاف مبسّطة لأهداف تعليمية.</p>
      </div>

      ${ne([{label:"شاهد الصمامات في الدورة",path:"/cardiac-cycle"},{label:"اسمع S1 و S2 واللغط",path:"/heart-sounds"},{label:"جرّب مقاومة التدفق",path:"/cardiolab"}])}
    </div>
  `;const r=Array.from(e.querySelectorAll("[data-condition]")),l=e.querySelector("#condition-viewer"),d=e.querySelector("#condition-title"),g=e.querySelector("#condition-badge"),f=e.querySelector("#condition-en"),u=e.querySelector("#condition-summary"),m=e.querySelector("#condition-mechanism"),s=e.querySelector("#condition-effect"),a=e.querySelector("#condition-links"),t=e.querySelector("#condition-compare-title"),i=e.querySelector("#condition-compare-text"),c=e.querySelector("#arrhythmia-panel"),h=e.querySelector("#arrhythmia-ecg"),T=e.querySelector("#murmur-panel"),v=ee();let w=null,x=null;function G(){const n=h.getContext("2d"),o=h.getBoundingClientRect(),M=Math.min(window.devicePixelRatio||1,2);h.width=Math.max(1,Math.floor(o.width*M)),h.height=Math.max(1,Math.floor(o.height*M));const p=h.width,b=h.height;n.fillStyle="#0f2537",n.fillRect(0,0,p,b);const O=(F,U,Q)=>{n.beginPath();let E=0;for(;E<=p;){const q=E/p;let A;if(!U)A=q*3%1;else{const W=Math.sin(q*19)*.18+Math.sin(q*7)*.12;A=(q*3+W)%1}const L=F-te(A)*b*.22;E===0?n.moveTo(E,L):n.lineTo(E,L),E+=1}n.strokeStyle=Q,n.lineWidth=Math.max(1.4,M*1.1),n.stroke()};O(b*.3,!1,"#2F9E74"),O(b*.72,!0,"#E45D68"),n.font=`${Math.max(11,M*10)}px "Segoe UI", sans-serif`,n.fillStyle="#8fd9b6",n.fillText("منتظم",8,b*.12),n.fillStyle="#f3a6ac",n.fillText("غير منتظم",8,b*.54)}let S=null;function H(n){const o=oe[n];if(!o)return;r.forEach(p=>{p.setAttribute("aria-pressed",String(p.dataset.condition===n))}),d.textContent=o.ar,f.textContent=o.en,g.textContent=o.en,u.textContent=o.summary,m.textContent=o.mechanism,s.textContent=o.effect,t.textContent=o.ar,i.textContent=o.summary,a.innerHTML=o.links.map(p=>`<a class="continue-link" href="#${p.path}"><span>${$(p.label)}</span><span class="arrow" aria-hidden="true">←</span></a>`).join(""),c.hidden=!o.ecg,T.hidden=n!=="murmur",o.ecg&&(S&&S.disconnect(),S=new ResizeObserver(G),S.observe(h),G()),w&&(w.destroy(),w=null);const M=e.querySelector("#murmur-audio");n==="murmur"?w=Z({mount:M,synth:v,preset:ae.murmur,note:"مثال توضيحي للحالة"}):M.innerHTML="",x&&(x.dispose(),x=null),x=Y({mount:l,label:`مقارنة: ${o.ar} — نموذج تعليمي`,hint:"اسحب للدوران · مرّر للتكبير · قارن الطبيعي بالحالة",heightClass:"viewer--tall",build:()=>{const p=re(n);return{group:p.group,update:b=>p.update(b),dispose:()=>p.dispose()}}}),ie(`الحالة: ${o.ar}`)}return r.forEach(n=>{n.addEventListener("click",()=>H(n.dataset.condition))}),H("stenosis"),()=>{S&&S.disconnect(),x&&x.dispose(),w&&w.destroy(),v.dispose()}}export{ge as default};
