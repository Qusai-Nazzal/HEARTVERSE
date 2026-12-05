import{V as W,R as Z,s as I}from"./sceneUtils-DTsGkwLR.js";import{c as ee}from"./ModelViewer-CsDHTeKD.js";import{c as te}from"./heartModel-B9ua5HWl.js";import{b as H}from"./anatomy-CgLPtd7V.js";import{p as ae,c as re}from"./PageIntro-CM4VhpAV.js";import{e as o,a as se}from"./index-BumqXa6c.js";const O=[{id:"ordering",ar:"ترتيب مسار الدم",en:"Route Ordering",icon:"↕",level:1},{id:"anatomy",ar:"التعرّف على التشريح",en:"Anatomy ID",icon:"🫀",level:1},{id:"phase",ar:"أطوار دورة القلب",en:"Cardiac Phases",icon:"🔁",level:2},{id:"ecg",ar:"قراءة ECG",en:"ECG Reading",icon:"⚡",level:2},{id:"valves",ar:"حالات الصمامات",en:"Valve States",icon:"⊚",level:2},{id:"circulation",ar:"الدورتان الرئوية والجهازية",en:"Circulations",icon:"🔄",level:3},{id:"ions",ar:"الأيونات والنشاط الكهربائي",en:"Ions & Electrical",icon:"⚛",level:3}],R=[{id:"order-1",type:"ordering",category:"ordering",level:1,prompt:"رتّب مسار خلية الدم الحمراء من الجسم إلى الرئتين ثم عودتها إلى القلب.",items:[{id:"lung-capillaries",text:"الشعيرات الدموية في الرئتين"},{id:"right-ventricle",text:"البطين الأيمن"},{id:"vena-cava",text:"الوريدان الأجوفان"},{id:"pulmonary-artery",text:"الشريان الرئوي"},{id:"right-atrium",text:"الأذين الأيمن"},{id:"pulmonary-veins",text:"الأوردة الرئوية"}],correctOrder:["vena-cava","right-atrium","right-ventricle","pulmonary-artery","lung-capillaries","pulmonary-veins"],explanation:"يعود الدم من الجسم عبر الوريدين الأجوفين إلى الأذين الأيمن، ثم إلى البطين الأيمن، فالشريان الرئوي، ثم شعيرات الرئتين حيث تتم الأكسجة، وأخيرًا الأوردة الرئوية إلى الأذين الأيسر."},{id:"anatomy-1",type:"anatomy-3d",category:"anatomy",level:1,prompt:"حدّد البطين الأيسر على النموذج ثلاثي الأبعاد.",target:"left-ventricle",options:["right-ventricle","left-ventricle","right-atrium","left-atrium"],explanation:"البطين الأيسر هو الغرفة التي تضخ الدم المؤكسج إلى الجسم عبر الصمام الأبهري، وله أسمك جدار عضلي."},{id:"anatomy-2",type:"anatomy-3d",category:"anatomy",level:2,prompt:"حدّد الصمام التاجي على النموذج.",target:"mitral-valve",options:["tricuspid-valve","mitral-valve","aortic-valve","pulmonary-valve"],explanation:"الصمام التاجي يقع بين الأذين الأيسر والبطين الأيسر، وينغلق عند بداية الانقباض البطيني."},{id:"anatomy-3",type:"anatomy-3d",category:"anatomy",level:2,prompt:"حدّد الأذين الأيمن على النموذج.",target:"right-atrium",options:["left-atrium","right-atrium","right-ventricle","aorta"],explanation:"الأذين الأيمن يستقبل الدم من الوريدين الأجوفين قبل دفعه إلى البطين الأيمن."},{id:"phase-1",type:"mcq",category:"phase",level:2,prompt:"في أي طور تكون الصمامات الأذينية البطينية مفتوحة والصمامات الهلالية مغلقة مع ارتخاء الغرف الأربع؟",options:[{text:"الانبساط العام",correct:!0},{text:"الانقباض الأذيني",correct:!1},{text:"الانقباض البطيني",correct:!1},{text:"الانبساط البطيني",correct:!1}],explanation:"في الانبساط العام ترتخي الغرف الأربع، وتكون الصمامات AV مفتوحة والهلالية مغلقة، ويمتلئ البطينان سلبًا بمعظم الدم."},{id:"phase-2",type:"mcq",category:"phase",level:2,prompt:"ما الذي يحدث مباشرة عند بداية الانقباض البطيني؟",options:[{text:"تُغلق الصمامات AV ثم تُفتح الصمامات الهلالية",correct:!0},{text:"تُفتح الصمامات AV وتُغلق الهلالية",correct:!1},{text:"تنفتح جميع الصمامات معًا",correct:!1},{text:"تنغلق جميع الصمامات طوال الطور",correct:!1}],explanation:"مع ارتفاع ضغط البطينين تُغلق الصمامات AV لمنع الرجوع، وعندما يتجاوز الضغط ضغط الشريان تُفتح الصمامات الهلالية ويحدث القذف."},{id:"phase-3",type:"mcq",category:"phase",level:2,prompt:"إغلاق الصمامات الهلالية (الأبهري والرئوي) يرتبط بأي حدث صوتي وأي طور؟",options:[{text:"الصوت S2 عند بداية الانبساط البطيني",correct:!0},{text:"الصوت S1 عند بداية الانقباض البطيني",correct:!1},{text:"الصوت S2 عند بداية الانقباض الأذيني",correct:!1},{text:"لا يرتبط بأي صوت",correct:!1}],explanation:"إغلاق الصمامات الهلالية عند بداية الانبساط البطيني يرتبط بالصوت الثاني S2."},{id:"ecg-1",type:"mcq",category:"ecg",level:2,prompt:"ماذا يمثّل مركب QRS في تخطيط القلب؟",options:[{text:"استقطاب البطينين",correct:!0},{text:"إعادة استقطاب البطينين",correct:!1},{text:"استقطاب الأذينين",correct:!1},{text:"انقباض البطينين الميكانيكي مباشرة",correct:!1}],explanation:"يمثّل مركب QRS الاستقطاب الكهربائي للبطينين. الانقباض الميكانيكي يتبع الاستقطاب بقليل، وليس هو نفسه."},{id:"ecg-2",type:"mcq",category:"ecg",level:2,prompt:"موجة P في تخطيط القلب تمثّل:",options:[{text:"استقطاب الأذينين",correct:!0},{text:"إعادة استقطاب البطينين",correct:!1},{text:"استقطاب البطينين",correct:!1},{text:"إغلاق الصمام الأبهري",correct:!1}],explanation:"موجة P تمثّل الاستقطاب الأذيني وتسبق انقباض الأذينين."},{id:"ecg-3",type:"mcq",category:"ecg",level:3,prompt:"لماذا لا تظهر إعادة الاستقطاب الأذيني عادة كموجة مستقلة على ECG؟",options:[{text:"لأنها تتداخل زمنيًا مع مركب QRS",correct:!0},{text:"لأن الأذينين لا يعيدان الاستقطاب أبدًا",correct:!1},{text:"لأنها تحدث قبل موجة P",correct:!1},{text:"لأن ECG يقيس الانقباض الميكانيكي فقط",correct:!1}],explanation:"إعادة الاستقطاب الأذيني تحدث فعلًا، لكنها عادة تتداخل زمنيًا مع مركب QRS فلا تظهر كموجة مستقلة واضحة."},{id:"valves-1",type:"mcq",category:"valves",level:2,prompt:"أي الصمامات تكون مفتوحة أثناء الانقباض البطيني في الحالة الطبيعية المبسطة؟",options:[{text:"الصمامان الهلاليان: الأبهري والرئوي",correct:!0},{text:"الصمامان الأذينيان البطينيان: التاجي وثلاثي الشرفات",correct:!1},{text:"جميع الصمامات الأربعة",correct:!1},{text:"لا يُفتح أي صمام",correct:!1}],explanation:"أثناء الانقباض البطيني تُغلق الصمامات AV وتُفتح الصمامات الهلالية ليُقذف الدم إلى الشريانين."},{id:"valves-2",type:"mcq",category:"valves",level:3,prompt:"أي صمام يفصل بين البطين الأيمن والشريان الرئوي؟",options:[{text:"الصمام الرئوي",correct:!0},{text:"الصمام الأبهري",correct:!1},{text:"الصمام التاجي",correct:!1},{text:"الصمام ثلاثي الشرفات",correct:!1}],explanation:"الصمام الرئوي يقع عند مخرج البطين الأيمن نحو الشريان الرئوي."},{id:"circ-1",type:"mcq",category:"circulation",level:2,prompt:"أي وعاء يحمل دمًا أقل تشبعًا بالأكسجين؟",options:[{text:"الشريان الرئوي",correct:!0},{text:"الشريان الأبهر",correct:!1},{text:"الأوردة الرئوية",correct:!1},{text:"الشريان التاجي الأيسر",correct:!1}],explanation:"الشريان الرئوي يحمل دمًا أقل تشبعًا بالأكسجين من البطين الأيمن إلى الرئتين، رغم أنه شريان."},{id:"circ-2",type:"mcq",category:"circulation",level:3,prompt:"ما الفرق الأساسي بين الدورة الرئوية والدورة الجهازية؟",options:[{text:"الرئوية تنقل الدم بين القلب والرئتين، والجهازية بين القلب وبقية الجسم",correct:!0},{text:"الرئوية تبدأ من البطين الأيسر والجهازية من البطين الأيمن",correct:!1},{text:"الجهازية تحمل دمًا أقل أكسجينًا دائمًا",correct:!1},{text:"لا يوجد فرق بينهما",correct:!1}],explanation:"الدورة الرئوية تنقل الدم من البطين الأيمن إلى الرئتين ثم إلى الأذين الأيسر، والدورة الجهازية من البطين الأيسر إلى الجسم ثم إلى الأذين الأيمن."},{id:"ions-1",type:"mcq",category:"ions",level:3,prompt:"أي تغيّر أيوني يرتبط عادة ببداية الاستقطاب الكهربائي لخلايا القلب؟",options:[{text:"دخول الصوديوم (Na⁺) إلى الخلية",correct:!0},{text:"خروج الكالسيوم من الخلية فقط",correct:!1},{text:"دخول الكلوريد إلى الخلية",correct:!1},{text:"لا تشارك الأيونات في النشاط الكهربائي",correct:!1}],explanation:"بداية الاستقطاب في خلايا القلب ترتبط عادة بتدفق أيونات الصوديوم إلى داخل الخلية، ثم تشارك أيونات أخرى مثل الكالسيوم في مراحل لاحقة."},{id:"ions-2",type:"mcq",category:"ions",level:3,prompt:"العقدة الجيبية الأذينية توصف بأنها:",options:[{text:"ناظم الخطى الطبيعي الذي يولّد النبضة تلقائيًا",correct:!0},{text:"صمام يمنع رجوع الدم",correct:!1},{text:"عضلة تضخ الدم إلى الرئتين",correct:!1},{text:"وعاء ينقل الدم المؤكسج",correct:!1}],explanation:"العقدة الجيبية الأذينية تولّد النبضة الكهربائية تلقائيًا، وتُعد ناظم الخطى الطبيعي للقلب."},{id:"order-2",type:"ordering",category:"ordering",level:2,prompt:"رتّب أجزاء الدورة الجهازية من البطين الأيسر حتى العودة إلى الأذين الأيمن.",items:[{id:"aorta",text:"الشريان الأبهر"},{id:"left-ventricle",text:"البطين الأيسر"},{id:"vena-cava",text:"الوريدان الأجوفان"},{id:"aortic-valve",text:"الصمام الأبهري"},{id:"body-tissues",text:"أنسجة الجسم"},{id:"right-atrium",text:"الأذين الأيمن"}],correctOrder:["left-ventricle","aortic-valve","aorta","body-tissues","vena-cava","right-atrium"],explanation:"يخرج الدم من البطين الأيسر عبر الصمام الأبهري إلى الشريان الأبهر، ثم إلى أنسجة الجسم، ثم يعود عبر الوريدين الأجوفين إلى الأذين الأيمن."}],T=[{id:"first-steps",icon:"🌱",name:"البداية",desc:"أجب عن أول سؤال بشكل صحيح."},{id:"anatomy-explorer",icon:"🫀",name:"مستكشف التشريح",desc:"أكمل تحديات التشريح الثلاثة."},{id:"blood-flow-master",icon:"🩸",name:"سيد تدفق الدم",desc:"أكمل تحدّي ترتيب المسار."},{id:"electrical-expert",icon:"⚡",name:"خبير الكهرباء",desc:"أجب عن أسئلة ECG والأيونات."},{id:"perfect-run",icon:"🏆",name:"العلامة الكاملة",desc:"أكمل جولة بالكامل دون أي خطأ."}];function Q(v){return R.filter(u=>u.category===v)}const Y="heartverse-challenge-session-v1";function F(v){const u=[...v];for(let b=u.length-1;b>0;b-=1){const i=Math.floor(Math.random()*(b+1));[u[b],u[i]]=[u[i],u[b]]}return u}function ce(){try{const v=sessionStorage.getItem(Y);if(!v)return{bestScore:0,badges:[]};const u=JSON.parse(v);return{bestScore:u.bestScore??0,badges:u.badges??[]}}catch{return{bestScore:0,badges:[]}}}function j(v){try{sessionStorage.setItem(Y,JSON.stringify(v))}catch{}}function ve(v){const u=ce();v.innerHTML=`
    <div class="page">
      ${ae({ar:"تحدي القلب",en:"Heart Challenge",lede:"اختبر معرفتك عبر سبعة أنواع من التحديات: التشريح، أطوار الدورة، ECG، الصمامات، الدورتان، والأيونات. كل إجابة مصحوبة بشرح علمي.",breadcrumbLabel:"تحدي القلب"})}

      <div id="challenge-home">
        <div class="card card--glass mb-5">
          <div class="grid grid-3">
            <div class="stat"><span class="stat-label">أفضل نتيجة في الجلسة</span><span class="stat-value" id="best-score">${u.bestScore}</span><span class="stat-unit">نقطة</span></div>
            <div class="stat"><span class="stat-label">أنواع التحديات</span><span class="stat-value">7</span><span class="stat-unit">فئات</span></div>
            <div class="stat"><span class="stat-label">الأسئلة المتاحة</span><span class="stat-value">${R.length}</span><span class="stat-unit">سؤالًا</span></div>
          </div>
        </div>

        <div class="section-head">
          <div><h2>اختر فئة</h2><p class="muted small mb-0">أو جرّب الجولة الكاملة لتغطية كل الأنواع.</p></div>
          <button class="btn btn-primary" type="button" data-start="all">ابدأ الجولة الكاملة</button>
        </div>
        <div class="grid grid-3">
          ${O.map(e=>{const s=Q(e.id).length;return`
              <div class="card">
                <span style="font-size:1.6rem" aria-hidden="true">${e.icon}</span>
                <h3 class="mt-2">${o(e.ar)}</h3>
                <p class="english-term">${o(e.en)}</p>
                <div class="tag-list mb-3">
                  <span class="badge">${s} سؤال</span>
                  <span class="badge badge--muted">المستوى ${e.level}</span>
                </div>
                <button class="btn btn-secondary btn-block" type="button" data-start="${e.id}">ابدأ هذه الفئة</button>
              </div>`}).join("")}
        </div>

        <section class="section" aria-labelledby="badges-title">
          <h2 id="badges-title">الشارات</h2>
          <div class="badge-grid">
            ${T.map(e=>`
              <div class="achievement" data-badge-card="${e.id}">
                <div class="ach-icon" aria-hidden="true">${e.icon}</div>
                <div class="ach-name">${o(e.name)}</div>
                <div class="ach-desc">${o(e.desc)}</div>
              </div>`).join("")}
          </div>
        </section>
      </div>

      <div id="challenge-play" class="quiz-shell" hidden></div>
      <div id="challenge-summary" hidden></div>

      ${re([{label:"راجع التشريح",path:"/explore"},{label:"راجع ECG",path:"/electrical-heart"},{label:"راجع دورة القلب",path:"/cardiac-cycle"}])}
    </div>
  `;const b=v.querySelector("#challenge-home"),i=v.querySelector("#challenge-play"),x=v.querySelector("#challenge-summary"),D=v.querySelector("#best-score"),t={questions:[],index:0,score:0,correct:0,wrong:0,answered:0,categoryStats:{},earned:new Set(u.badges),label:""};let q=null,y=null,w=!1;function $(){q&&(q.dispose(),q=null),y=null,w=!1}function k(){v.querySelectorAll("[data-badge-card]").forEach(e=>{e.classList.toggle("earned",t.earned.has(e.dataset.badgeCard))})}k();function S(e){if(t.earned.has(e))return;t.earned.add(e),j({bestScore:Math.max(u.bestScore,t.score),badges:[...t.earned]}),k();const s=T.find(c=>c.id===e);s&&se(`حصلت على شارة: ${s.name}`)}function _(){t.correct>0&&S("first-steps");const e=t.categoryStats.anatomy;e&&e.total>0&&e.correct===e.total&&S("anatomy-explorer");const s=t.categoryStats.ordering;s&&s.total>0&&s.correct===s.total&&S("blood-flow-master");const c=t.categoryStats.ecg||{correct:0,total:0},d=t.categoryStats.ions||{correct:0,total:0};c.correct+d.correct>0&&c.correct===c.total&&d.correct===d.total&&S("electrical-expert")}function G(e){$();const s=e==="all"?F(R):Q(e);t.questions=s,t.index=0,t.score=0,t.correct=0,t.wrong=0,t.answered=0,t.categoryStats={},t.label=e==="all"?"الجولة الكاملة":O.find(c=>c.id===e)?.ar??"تحدٍّ",b.hidden=!0,x.hidden=!0,i.hidden=!1,V()}function L(e){return O.find(s=>s.id===e)}function C(e,s){t.answered+=1,t.categoryStats[e.category]||(t.categoryStats[e.category]={correct:0,total:0}),t.categoryStats[e.category].total+=1,s?(t.correct+=1,t.score+=10,t.categoryStats[e.category].correct+=1):t.wrong+=1,_(),j({bestScore:Math.max(u.bestScore,t.score),badges:[...t.earned]}),D.textContent=String(Math.max(u.bestScore,t.score))}function A(e="السؤال التالي"){return`<button type="button" class="btn btn-primary" data-act="next">${e}</button>`}function M(e){const s=L(e.category),c=t.index/t.questions.length*100;return`
      <div class="card card--flat">
        <div class="quiz-progress">
          <span class="badge badge--muted">${o(t.label)}</span>
          <span class="badge">${o(s?.ar??"")}</span>
          <span class="hint small muted">المستوى ${s?.level??1}</span>
          <span class="small muted" style="margin-inline-start:auto">سؤال ${t.index+1} من ${t.questions.length}</span>
        </div>
        <div class="progress mt-3"><span style="width:${c}%"></span></div>
        <div class="quiz-meta mt-3">
          <span>النقاط: <strong>${t.score}</strong></span>
          <span>الصحيحة: <strong>${t.correct}</strong></span>
          <span>الخاطئة: <strong>${t.wrong}</strong></span>
        </div>
      </div>`}function V(){if($(),t.index>=t.questions.length){U();return}const e=t.questions[t.index];L(e.category),e.type==="mcq"?P(e):e.type==="ordering"?J(e):e.type==="anatomy-3d"&&K(e)}function P(e,s){const c=["أ","ب","ج","د"];i.innerHTML=`
      ${M(e)}
      <div class="card">
        <div class="quiz-question">${o(e.prompt)}</div>
        <div class="answers" role="group" aria-label="خيارات الإجابة">
          ${e.options.map((r,a)=>`
              <button type="button" class="answer" data-option="${a}">
                <span class="answer-key">${c[a]??a+1}</span>
                <span>${o(r.text)}</span>
              </button>`).join("")}
        </div>
        <div id="quiz-feedback" class="mt-4"></div>
        <div class="toolbar mt-4" id="quiz-actions"></div>
      </div>`;const d=Array.from(i.querySelectorAll("[data-option]"));let m=!1;d.forEach(r=>{r.addEventListener("click",()=>{if(m)return;m=!0;const a=Number(r.dataset.option),p=e.options[a].correct;d.forEach((n,l)=>{n.disabled=!0,e.options[l].correct&&n.classList.add("is-correct"),l===a&&!p&&n.classList.add("is-wrong")}),X(p,e.explanation),C(e,p),i.querySelector("#quiz-actions").innerHTML=A(),z()})})}function X(e,s){const c=i.querySelector("#quiz-feedback");c.innerHTML=`
      <div class="quiz-feedback ${e?"ok":"no"}" role="status">
        <strong>${e?"✓ إجابة صحيحة":"✕ إجابة غير صحيحة"}</strong>
        ${o(s)}
      </div>`}function J(e,s){let c=F(e.items);i.innerHTML=`
      ${M(e)}
      <div class="card">
        <div class="quiz-question">${o(e.prompt)}</div>
        <p class="small muted">رتّب باستخدام أزرار أعلى/أسفل. لا حاجة للسحب، ويمكن استخدام لوحة المفاتيح.</p>
        <ol class="order-list" id="order-list"></ol>
        <div id="quiz-feedback" class="mt-4"></div>
        <div class="toolbar mt-4" id="quiz-actions">
          <button type="button" class="btn btn-primary" data-act="check">تحقّق من الترتيب</button>
        </div>
      </div>`;function d(){const r=i.querySelector("#order-list");r.innerHTML=c.map((a,p)=>`
          <li data-item="${a.id}">
            <span class="grip" aria-hidden="true">${p+1}</span>
            <span class="order-name">${o(a.text)}</span>
            <span class="order-controls">
              <button type="button" data-move="up" data-index="${p}" aria-label="نقل ${o(a.text)} لأعلى" ${p===0?"disabled":""}>↑</button>
              <button type="button" data-move="down" data-index="${p}" aria-label="نقل ${o(a.text)} لأسفل" ${p===c.length-1?"disabled":""}>↓</button>
            </span>
          </li>`).join(""),r.querySelectorAll("[data-move]").forEach(a=>{a.addEventListener("click",()=>{const p=Number(a.dataset.index),n=a.dataset.move==="up"?-1:1,l=p+n;if(l<0||l>=c.length)return;[c[p],c[l]]=[c[l],c[p]],d();const h=r.querySelector(`[data-move="${n===-1?"up":"down"}"][data-index="${l}"]`);h&&h.focus()})})}d();let m=!1;i.querySelector('[data-act="check"]').addEventListener("click",()=>{if(m)return;m=!0;const r=i.querySelector("#order-list");let a=!0;c.forEach((l,h)=>{const g=r.querySelector(`li[data-item="${l.id}"]`),f=e.correctOrder[h]===l.id;g?.classList.add(f?"is-correct":"is-wrong"),f||(a=!1)}),r.querySelectorAll("[data-move]").forEach(l=>{l.disabled=!0});const p=e.correctOrder.map(l=>e.items.find(h=>h.id===l)?.text??l).join(" ← "),n=i.querySelector("#quiz-feedback");n.innerHTML=`
        <div class="quiz-feedback ${a?"ok":"no"}" role="status">
          <strong>${a?"✓ ترتيب صحيح":"✕ الترتيب غير صحيح"}</strong>
          ${o(e.explanation)}
          <div class="mt-2 small"><strong>الترتيب الصحيح:</strong> ${o(p)}</div>
        </div>`,C(e,a),i.querySelector("#quiz-actions").innerHTML=A(),z()})}function K(e,s){const c=H[e.target];i.innerHTML=`
      ${M(e)}
      <div class="card">
        <div class="quiz-question">${o(e.prompt)}</div>
        <p class="small muted">انقر على التركيب في النموذج ثلاثي الأبعاد، أو اختر من القائمة أدناه.</p>
        <div id="anatomy-viewer" style="margin-bottom:1rem"></div>
        <div class="anatomy-list" role="group" aria-label="خيارات التشريح">
          ${e.options.map(r=>`
              <button type="button" data-anatomy-option="${r}" aria-pressed="false">
                ${o(H[r]?.ar??r)}
                <span class="english-term" style="display:block">${o(H[r]?.en??"")}</span>
              </button>`).join("")}
        </div>
        <div id="quiz-feedback" class="mt-4"></div>
        <div class="toolbar mt-4" id="quiz-actions"></div>
      </div>`;let d=!1;function m(r){if(d)return;d=!0,w=!0;const a=r===e.target;if(i.querySelectorAll("[data-anatomy-option]").forEach(n=>{n.disabled=!0,n.dataset.anatomyOption===e.target&&(n.setAttribute("aria-pressed","true"),n.style.background="#d4f0e4",n.style.borderColor="#2F9E74"),n.dataset.anatomyOption===r&&!a&&(n.style.background="#f8d7da",n.style.borderColor="#C9454F")}),y){for(const n of y.getMeshesForId(r))I(n,!0,a?3120756:13190479);for(const n of y.getMeshesForId(e.target))I(n,!0,a?3120756:4376808)}const p=i.querySelector("#quiz-feedback");p.innerHTML=`
        <div class="quiz-feedback ${a?"ok":"no"}" role="status">
          <strong>${a?"✓ إجابة صحيحة":`✕ إجابة غير صحيحة — الإجابة: ${o(c?.ar??e.target)}`}</strong>
          ${o(e.explanation)}
        </div>`,C(e,a),i.querySelector("#quiz-actions").innerHTML=A(),z()}i.querySelectorAll("[data-anatomy-option]").forEach(r=>{r.addEventListener("click",()=>m(r.dataset.anatomyOption))}),q=ee({mount:i.querySelector("#anatomy-viewer"),label:"حدّد التركيب — نموذج تعليمي",hint:"اسحب للدوران · انقر تركيبًا للإجابة",heightClass:"viewer--short",build:()=>(y=te({mode:"cutaway",detail:!1}),y.group.scale.setScalar(.95),{group:y.group,dispose:()=>y.dispose()}),onReady:({api:r})=>{const a=r.renderer.domElement,p=new Z,n=new W;let l=null;const h=g=>{let f=g;for(;f;){if(!f.visible)return!1;f=f.parent}return!0};a.addEventListener("pointerdown",g=>{l={x:g.clientX,y:g.clientY}}),a.addEventListener("pointerup",g=>{if(!l||w)return;const f=Math.hypot(g.clientX-l.x,g.clientY-l.y);if(l=null,f>6)return;const E=a.getBoundingClientRect();n.x=(g.clientX-E.left)/E.width*2-1,n.y=-((g.clientY-E.top)/E.height)*2+1,p.setFromCamera(n,r.camera);const N=p.intersectObjects(y.group.children,!0).find(B=>B.object.userData.anatomyId&&h(B.object));N&&m(N.object.userData.anatomyId)})}})}function z(){const e=i.querySelector('[data-act="next"]');e&&e.addEventListener("click",()=>{$(),t.index+=1,V()})}function U(){$(),i.hidden=!0,x.hidden=!1;const e=t.questions.length,s=e?Math.round(t.correct/e*100):0;t.wrong===0&&t.correct>0&&S("perfect-run"),t.score>u.bestScore&&j({bestScore:t.score,badges:[...t.earned]});const c=Object.entries(t.categoryStats).map(([d,m])=>{const r=L(d);return`<li>${o(r?.ar??d)}: ${m.correct} / ${m.total}</li>`}).join("");x.innerHTML=`
      <div class="card card--glass center" style="padding:var(--space-7)">
        <h2>انتهت الجولة — ${o(t.label)}</h2>
        <div class="stat-grid mt-4">
          <div class="stat stat--rich"><span class="stat-label">النتيجة</span><span class="stat-value">${t.score}</span><span class="stat-unit">نقطة</span></div>
          <div class="stat"><span class="stat-label">الإجابات الصحيحة</span><span class="stat-value">${t.correct}</span><span class="stat-unit">من ${e}</span></div>
          <div class="stat"><span class="stat-label">النسبة</span><span class="stat-value">${s}%</span></div>
        </div>
        <div class="progress mt-4"><span style="width:${s}%"></span></div>
        <ul class="mt-4" style="text-align:start;display:inline-block">${c}</ul>
        <div class="badge-grid mt-4">
          ${T.map(d=>`
            <div class="achievement ${t.earned.has(d.id)?"earned":""}">
              <div class="ach-icon" aria-hidden="true">${d.icon}</div>
              <div class="ach-name">${o(d.name)}</div>
              <div class="ach-desc">${o(d.desc)}</div>
            </div>`).join("")}
        </div>
        <div class="toolbar mt-5" style="justify-content:center">
          <button class="btn btn-primary" type="button" data-act="retry">أعد المحاولة</button>
          <button class="btn btn-ghost" type="button" data-act="home">العودة إلى الفئات</button>
        </div>
      </div>`,x.querySelector('[data-act="retry"]').addEventListener("click",()=>{G(t.label==="الجولة الكاملة"?"all":t.questions[0]?.category??"all")}),x.querySelector('[data-act="home"]').addEventListener("click",()=>{x.hidden=!0,b.hidden=!1,k()})}return v.querySelectorAll("[data-start]").forEach(e=>{e.addEventListener("click",()=>G(e.dataset.start))}),()=>{$()}}export{ve as default};
