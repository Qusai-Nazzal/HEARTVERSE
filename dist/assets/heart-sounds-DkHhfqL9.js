import{c as g}from"./AudioPlayer-Cnr8kAzy.js";import{c as $}from"./SimulationControls-23f_krEx.js";import{S as p,c as x}from"./heartAudio-BcpABCJa.js";import{p as M,v as D}from"./cardiacCycle-FnsOIAo7.js";import{p as I,c as L}from"./PageIntro-CM4VhpAV.js";import{a as N}from"./index-BumqXa6c.js";import"./sceneUtils-DTsGkwLR.js";const O=4;function W(t){t.innerHTML=`
    <div class="page">
      ${I({ar:"أصوات القلب",en:"Heart Sounds",lede:"تعرّف على الصوتين S1 و S2 وعلاقتهما بإغلاق الصمامات، مع موجات توضيحية ورسوم متحركة للصمامات. الأصوات هنا اصطناعية تعليمية.",breadcrumbLabel:"أصوات القلب"})}

      <div class="note note--warning mb-4">
        <span class="note-icon" aria-hidden="true">⚠</span>
        <p><strong>شفافية الصوت:</strong> جميع الأصوات في هذه الصفحة تُولَّد داخل التطبيق باستخدام Web Audio API. ليست تسجيلات سريرية حقيقية، ولا تُستخدم للاستماع التشخيصي.</p>
      </div>

      <section aria-labelledby="main-sounds-title">
        <div class="section-head">
          <div>
            <h2 id="main-sounds-title">S1 مقابل S2</h2>
            <p class="muted small mb-0">اضغط تشغيل لسماع كل صوت، ولاحظ الموجة التوضيحية.</p>
          </div>
        </div>
        <div class="grid grid-2" id="main-sound-players"></div>
      </section>

      <section class="section" aria-labelledby="timeline-title">
        <div class="card">
          <div class="section-head">
            <div>
              <h2 id="timeline-title">S1 و S2 على دورة القلب</h2>
              <p class="muted small mb-0">شغّل الحركة لمشاهدة إغلاق الصمامات وتزامن الأصوات: S1 عند بداية الانقباض البطيني، وS2 عند بداية الانبساط البطيني.</p>
            </div>
            <label class="switch-row" style="gap:.5rem;padding:0">
              <span class="small">تشغيل الأصوات أثناء الحركة</span>
              <span class="switch"><input type="checkbox" id="sounds-enabled" checked aria-label="تشغيل الأصوات أثناء الحركة" /><span class="track" aria-hidden="true"></span></span>
            </label>
          </div>

          <div class="cycle-strip" aria-label="خط زمني لدورة قلب واحدة">
            <div class="cycle-track">
              <span class="cycle-phase" style="inset-inline-start:0%;width:42%;background:rgba(77,145,184,0.35)">انبساط</span>
              <span class="cycle-phase" style="inset-inline-start:42%;width:12%;background:rgba(47,158,116,0.45)">أذيني</span>
              <span class="cycle-phase" style="inset-inline-start:54%;width:30%;background:rgba(228,93,104,0.45)">انقباض بطيني</span>
              <span class="cycle-phase" style="inset-inline-start:84%;width:16%;background:rgba(66,200,232,0.4)">انبساط بطيني</span>
              <span class="cycle-tick" style="inset-inline-start:23.5%"><span>S1</span></span>
              <span class="cycle-tick cycle-tick--s2" style="inset-inline-start:60%"><span>S2</span></span>
              <span class="cycle-cursor" id="sound-cursor" style="inset-inline-start:0%"></span>
            </div>
          </div>

          <div id="sound-cycle-controls" class="mt-4"></div>

          <div class="grid grid-2 mt-4">
            <div class="valve-mini">
              <span class="valve-dot" id="av-dot" aria-hidden="true"></span>
              <div class="valve-mini-text">
                <strong>الصمامات الأذينية البطينية</strong>
                <span class="small muted">التاجي + ثلاثي الشرفات</span>
              </div>
              <span class="badge" id="av-state">—</span>
            </div>
            <div class="valve-mini">
              <span class="valve-dot" id="sl-dot" aria-hidden="true"></span>
              <div class="valve-mini-text">
                <strong>الصمامات الهلالية</strong>
                <span class="small muted">الأبهري + الرئوي</span>
              </div>
              <span class="badge" id="sl-state">—</span>
            </div>
          </div>
          <p class="small muted mt-3 mb-0" id="sound-moment">—</p>
        </div>
      </section>

      <section class="section" aria-labelledby="murmur-title">
        <div class="grid grid-sidebar">
          <div id="murmur-player"></div>
          <div class="card">
            <h2 id="murmur-title">اللغط وأصوات إضافية</h2>
            <p>
              اللغط القلبي (Murmur) صوت إضافي يُسمع مع أصوات القلب أو بينها، وينشأ غالبًا عن تدفق دم
              مضطرب. قد يرتبط بتضيّق صمام أو قصور فيه، وقد يحدث لأسباب أخرى.
            </p>
            <p class="small muted">
              في التعليم الطبي تُوصف بعض الأصوات الإضافية مثل S3 وS4، لكنها هنا مذكورة للتعريف فقط
              ولا تُعرض كتسجيلات. لا تستخدم هذه الصفحة لتقييم صوت قلبك؛ استشر مختصًا للفحص السريري.
            </p>
            <div class="tag-list">
              <span class="badge badge--muted">S3 — تعريف فقط</span>
              <span class="badge badge--muted">S4 — تعريف فقط</span>
              <span class="badge badge--danger">اللغط — صوت اصطناعي</span>
            </div>
          </div>
        </div>
      </section>

      ${L([{label:"شاهد S1/S2 في نبضة واحدة كاملة",path:"/one-heartbeat"},{label:"قارن حالات الصمامات",path:"/heart-conditions"},{label:"راجع المصادر وتراخيص الأصوات",path:"/references"}])}
    </div>
  `;const n=x(),d=[],y=t.querySelector("#main-sound-players");for(const s of[p.s1,p.s2]){const a=document.createElement("div");y.appendChild(a),d.push(g({mount:a,synth:n,preset:s}))}const b=t.querySelector("#murmur-player");d.push(g({mount:b,synth:n,preset:p.murmur}));const S=t.querySelector("#sound-cursor"),h=t.querySelector("#av-dot"),f=t.querySelector("#sl-dot"),k=t.querySelector("#av-state"),q=t.querySelector("#sl-state"),P=t.querySelector("#sound-moment"),u=t.querySelector("#sounds-enabled"),e={progress:0,playing:!1,speed:1,previous:0};let o=null,i=null;const r=$({mount:t.querySelector("#sound-cycle-controls"),initialSpeed:1,onToggle(s){e.playing=s,s&&(u.checked&&n.unlock(),i=performance.now(),v(i)),N(s?"بدأت الحركة المتزامنة للصمامات":"تم إيقاف حركة الصمامات")},onRestart(){e.progress=0,e.previous=0,e.playing=!1,r.setPlaying(!1),r.setProgress(0),c()},onSpeedChange(s){e.speed=s},onScrub(s){e.progress=s,e.previous=s,c()}});function m(s,a,l){s.className=`valve-dot ${l?"is-open":"is-closed"}`,a.textContent=l?"◉ مفتوحة":"✕ مغلقة",a.className=`badge ${l?"badge--success":"badge--danger"}`}function c(){S.style.insetInlineStart=`${e.progress*100}%`,r.setProgress(e.progress);const{phase:s}=M(e.progress),a=D(s),l=a["mitral-valve"]==="open",E=a["aortic-valve"]==="open";m(h,k,l),m(f,q,E);const w=Math.abs(e.progress-.235)<.04,A=Math.abs(e.progress-.6)<.04;P.textContent=w?"الآن: إغلاق الصمامات AV — الصوت S1 في بداية الانقباض البطيني.":A?"الآن: إغلاق الصمامات الهلالية — الصوت S2 في بداية الانبساط البطيني.":`${s.ar}: ${s.summary}`}function C(s,a){!u.checked||!e.playing||s<a||(a<.235&&s>=.235&&n.play("s1"),a<.6&&s>=.6&&n.play("s2"))}function v(s){if(!e.playing)return;i===null&&(i=s);const a=Math.min((s-i)/1e3,.1);i=s,e.previous=e.progress,e.progress=(e.progress+a*e.speed/O)%1,C(e.progress,e.previous),c(),o=requestAnimationFrame(v)}return c(),()=>{e.playing=!1,o&&cancelAnimationFrame(o),r.destroy(),d.forEach(s=>s()),n.dispose()}}export{W as default};
