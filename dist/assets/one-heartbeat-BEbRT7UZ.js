import{c as N}from"./ModelViewer-CsDHTeKD.js";import{c as j}from"./SimulationControls-23f_krEx.js";import{c as z}from"./heartModel-B9ua5HWl.js";import{a as G}from"./electricalSignal-DXaUsriS.js";import{H as M,b as K,e as W,c as Y,d as J,v as Q,a as U}from"./synchronizedHeartbeat-COsdkNLX.js";import{c as X}from"./heartAudio-BcpABCJa.js";import{p as Z,c as ee}from"./PageIntro-CM4VhpAV.js";import{e as m,a as C}from"./index-BumqXa6c.js";import"./sceneUtils-DTsGkwLR.js";const ae=6;function te(t){let l=1,o=1;if(t>=.08&&t<=.22){const g=(t-.08)/.14;l=1-.16*Math.sin(g*Math.PI)}if(t>=.26&&t<=.6){const g=(t-.26)/.34;o=1-.16*Math.sin(g*Math.PI)}return{atria:l,ventricles:o}}function se(t){const l=t<.22||t>=.64,o=t>=.26&&t<.6;return{avOpen:l,semilunarOpen:o}}function be(t){t.innerHTML=`
    <div class="page">
      ${Z({ar:"نبضة واحدة، أجهزة متعددة",en:"One Heartbeat, Many Systems",lede:"مركز التكامل في HEARTVERSE: خط زمني واحد يزامن النشاط الكهربائي، والانقباض الميكانيكي، وضغوط الدم وتدفقه، وأصوات الصمامات.",breadcrumbLabel:"نبضة واحدة"})}

      <div class="grid grid-sidebar">
        <div>
          <div id="beat-viewer"></div>
          <div class="card mt-4">
            <div id="beat-controls"></div>
            <div class="toolbar mt-3">
              <label class="switch-row" style="gap:.5rem;padding:0">
                <span class="small">تشغيل أصوات S1/S2</span>
                <span class="switch"><input type="checkbox" id="beat-audio" aria-checked="false" aria-label="تشغيل أصوات S1/S2" /><span class="track" aria-hidden="true"></span></span>
              </label>
              <span class="badge" id="beat-s1">S1</span>
              <span class="badge" id="beat-s2">S2</span>
            </div>
          </div>
        </div>

        <aside class="card panel" aria-labelledby="moment-title" style="align-self:start">
          <div class="panel-head">
            <h2 id="moment-title">ما يحدث الآن</h2>
            <span class="badge" id="beat-time">0.00</span>
          </div>
          <div class="panel-body">
            <p id="beat-explanation">حرّك المؤشر أو شغّل الخط الزمني لبدء التزامن.</p>
            <dl class="meta-list">
              <div><dt>ضغط البطين (توضيحي)</dt><dd id="beat-vp">—</dd></div>
              <div><dt>ضغط الأذين (توضيحي)</dt><dd id="beat-ap">—</dd></div>
              <div><dt>الصمامات AV</dt><dd id="beat-av">—</dd></div>
              <div><dt>الصمامات الهلالية</dt><dd id="beat-sl">—</dd></div>
            </dl>
            <div class="mt-3">
              <div class="progress"><span id="beat-vp-bar" style="width:0%"></span></div>
            </div>
          </div>
        </aside>
      </div>

      <section class="section" aria-labelledby="tracks-title">
        <div class="section-head">
          <div>
            <h2 id="tracks-title">أربعة مسارات متزامنة</h2>
            <p class="muted small mb-0">اضغط أي حدث لعرض تفسيره والقفز إليه. كل المسارات تتبع خط زمني واحد.</p>
          </div>
        </div>
        <div class="card">
          <canvas class="ecg-canvas" id="beat-ecg" style="margin-bottom:var(--space-4)" role="img" aria-label="ECG متزامن مع النبضة"></canvas>
          <div class="track-grid" id="beat-tracks"></div>
          <div class="card card--flat mt-4" id="event-detail">
            <p class="small muted mb-0">اختر حدثًا من المسارات لعرض تفاصيله هنا.</p>
          </div>
        </div>
      </section>

      ${ee([{label:"راجع النشاط الكهربائي وECG",path:"/electrical-heart"},{label:"راجع دورة القلب",path:"/cardiac-cycle"},{label:"راجع أصوات القلب",path:"/heart-sounds"}])}
    </div>
  `;const l=t.querySelector("#beat-tracks"),o=t.querySelector("#beat-explanation"),g=t.querySelector("#beat-time"),A=t.querySelector("#beat-vp"),T=t.querySelector("#beat-ap"),q=t.querySelector("#beat-av"),O=t.querySelector("#beat-sl"),P=t.querySelector("#beat-vp-bar"),R=t.querySelector("#beat-s1"),H=t.querySelector("#beat-s2"),B=t.querySelector("#event-detail"),f=t.querySelector("#beat-audio"),c=t.querySelector("#beat-ecg");l.innerHTML=M.map(e=>`
    <div class="track" data-track="${e.id}">
      <div class="track-name" style="color:${e.color}">${e.ar}<span class="en">${e.en}</span></div>
      <div class="track-lane">
        ${e.events.map(a=>`
            <button type="button" class="track-event" data-event="${a.id}" data-track-id="${e.id}"
              style="inset-inline-start:${a.start*100}%;width:${Math.max(a.id==="s1"||a.id==="s2"?3.5:1.6,(a.end-a.start)*100)}%;background:${a.color}"
              aria-label="${m(a.ar)} — اضغط للتفاصيل">${a.ar}</button>`).join("")}
        <span class="track-cursor" data-track-cursor="${e.id}" style="inset-inline-start:0"></span>
      </div>
    </div>`).join("");const E=Array.from(l.querySelectorAll("[data-event]")),L=Array.from(l.querySelectorAll("[data-track-cursor]")),s={progress:0,playing:!1,speed:1,heart:null,previous:0,lastExplanation:""},h=X(),p=j({mount:t.querySelector("#beat-controls"),initialSpeed:1,onToggle(e){s.playing=e,e&&f.checked&&h.unlock()},onRestart(){s.progress=0,s.previous=0,s.playing=!1,p.setPlaying(!1),p.setProgress(0),y(),C("أُعيدت النبضة إلى البداية")},onSpeedChange(e){s.speed=e},onScrub(e){s.progress=e,s.previous=e,y()}});f.addEventListener("change",()=>{f.checked&&h.unlock()});let i=null;function x(){const e=c.getBoundingClientRect(),a=Math.min(window.devicePixelRatio||1,2);c.width=Math.max(1,Math.floor(e.width*a)),c.height=Math.max(1,Math.floor(e.height*a)),$()}function $(){i||(i=c.getContext("2d"));const e=c.width,a=c.height,r=a/2,d=a*.34;i.fillStyle="#0f2537",i.fillRect(0,0,e,a),i.strokeStyle="rgba(66,200,232,0.14)";for(let n=1;n<20;n+=1){const b=e/20*n;i.beginPath(),i.moveTo(b,0),i.lineTo(b,a),i.stroke()}i.beginPath();for(let n=0;n<=e;n+=1){const b=n/e,S=r-G(b)*d;n===0?i.moveTo(n,S):i.lineTo(n,S)}i.strokeStyle="#42c8e8",i.lineWidth=Math.max(1.6,(window.devicePixelRatio||1)*1.2),i.stroke();const v=s.progress*e;i.beginPath(),i.moveTo(v,0),i.lineTo(v,a),i.strokeStyle="rgba(255,255,255,0.85)",i.lineWidth=2,i.stroke()}function _(e){const a=Y(e);if(!a)return;const r=M.find(d=>d.id===a.track)?.ar??a.track;B.innerHTML=`
      <div class="toolbar justify-between mb-2">
        <strong>${m(a.ar)} <span class="english-term">${m(a.en)}</span></strong>
        <span class="badge" style="background:${a.color}22;color:${a.color};border-color:${a.color}55">${m(r)}</span>
      </div>
      <p class="small mb-0">${m(a.detail||"")}</p>
      ${a.meaning?`<p class="small muted mt-2 mb-0">${m(a.meaning)}</p>`:""}`}E.forEach(e=>{e.addEventListener("click",()=>{const a=e.dataset.event,r=K.find(d=>d.id===a);r&&(s.progress=(r.start+r.end)/2,s.previous=s.progress,s.playing=!1,p.setPlaying(!1),p.setProgress(s.progress),_(a),y(),C(`حدث: ${r.ar}`))})});function I(e,a){!f.checked||!s.playing||e<a||(a<.235&&e>=.235&&h.play("s1"),a<.6&&e>=.6&&h.play("s2"))}function y(){const e=s.progress,a=te(e),r=se(e);s.heart&&(s.heart.setChamberContraction({"right-atrium":a.atria,"left-atrium":a.atria,"right-ventricle":a.ventricles,"left-ventricle":a.ventricles}),s.heart.setValvesOpenState({"mitral-valve":r.avOpen,"tricuspid-valve":r.avOpen,"aortic-valve":r.semilunarOpen,"pulmonary-valve":r.semilunarOpen}));const d=W(e);E.forEach(u=>{const D=u.dataset.trackId,w=d[D]?.some(F=>F.id===u.dataset.event);u.style.filter=w?"brightness(1.15) saturate(1.2)":"",u.style.boxShadow=w?"0 0 0 2px rgba(15,37,55,0.4)":""}),L.forEach(u=>{u.style.insetInlineStart=`${e*100}%`}),p.setProgress(e),g.textContent=e.toFixed(2);const v=J(e);v!==s.lastExplanation&&(o.textContent=v,s.lastExplanation=v);const n=Q(e),b=U(e);A.textContent=n.toFixed(2),T.textContent=b.toFixed(2),P.style.width=`${Math.round(n*100)}%`,q.textContent=r.avOpen?"مفتوحة":"مغلقة",O.textContent=r.semilunarOpen?"مفتوحة":"مغلقة";const S=Math.abs(e-.235)<.03,V=Math.abs(e-.6)<.03;R.className=`badge ${S?"badge--danger":"badge--muted"}`,H.className=`badge ${V?"badge--low":"badge--muted"}`,$()}let k=null;return k=N({mount:t.querySelector("#beat-viewer"),label:"قلب متزامن — نموذج تعليمي",hint:"اسحب للدوران · مرّر للتكبير",heightClass:"viewer--tall",build:()=>{const e=z({mode:"cycle",detail:!0});return e.group.position.y=-.12,s.heart=e,{group:e.group,update:a=>{if(s.playing){const r=s.progress;s.progress=(s.progress+a*s.speed/ae)%1,s.previous=r,I(s.progress,r)}y()},dispose:()=>{e.dispose(),s.heart=null}}},onReady:()=>{const e=new ResizeObserver(x);e.observe(c),t._beatObserver=e,x(),y()}}),()=>{t._beatObserver&&(t._beatObserver.disconnect(),t._beatObserver=null),k&&k.dispose(),p.destroy(),h.dispose(),s.heart=null}}export{be as default};
