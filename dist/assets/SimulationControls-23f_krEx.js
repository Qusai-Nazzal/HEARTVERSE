function v(m){const{mount:a,onToggle:d,onRestart:c,onSpeedChange:p,onScrub:u,speeds:h=[.5,1,1.5,2],initialSpeed:b=1,showScrub:L=!0,scrubLabel:g="شريط الزمن",playLabel:o="تشغيل",pauseLabel:f="إيقاف مؤقت"}=m;let e=!1,s=b;a.innerHTML=`
    <div class="toolbar" role="group" aria-label="أدوات المحاكاة">
      <button type="button" class="btn btn-primary btn-sm" data-act="toggle" aria-pressed="false">
        <span data-role="toggle-icon" aria-hidden="true">▶</span>
        <span data-role="toggle-label">${o}</span>
      </button>
      <button type="button" class="btn btn-ghost btn-sm" data-act="restart">
        <span aria-hidden="true">⟲</span> إعادة
      </button>
      <div class="seg" role="group" aria-label="سرعة العرض" data-role="speeds">
        ${h.map(t=>`<button type="button" data-speed="${t}" aria-pressed="${t===b}">${t}×</button>`).join("")}
      </div>
      ${L?`<label class="control-label" style="flex:1;min-width:160px;margin:0">
               <span class="visually-hidden">${g}</span>
               <input type="range" min="0" max="1000" step="1" value="0" data-role="scrub" aria-label="${g}" />
             </label>`:""}
    </div>
  `;const l=a.querySelector('[data-act="toggle"]'),y=a.querySelector('[data-role="toggle-icon"]'),S=a.querySelector('[data-role="toggle-label"]'),x=a.querySelector('[data-act="restart"]'),i=Array.from(a.querySelectorAll("[data-speed]")),r=a.querySelector('[data-role="scrub"]');return l.addEventListener("click",()=>{e=!e,l.setAttribute("aria-pressed",String(e)),y.textContent=e?"❚❚":"▶",S.textContent=e?f:o,typeof d=="function"&&d(e)}),x.addEventListener("click",()=>{typeof c=="function"&&c()}),i.forEach(t=>{t.addEventListener("click",()=>{s=Number(t.dataset.speed),i.forEach(n=>n.setAttribute("aria-pressed",String(n===t))),typeof p=="function"&&p(s)})}),r&&r.addEventListener("input",()=>{typeof u=="function"&&u(Number(r.value)/1e3)}),{get speed(){return s},get playing(){return e},setPlaying(t){t!==e&&(e=t,l.setAttribute("aria-pressed",String(e)),y.textContent=e?"❚❚":"▶",S.textContent=e?f:o)},setProgress(t){r&&(r.value=String(Math.round(Math.max(0,Math.min(1,t))*1e3)))},setSpeed(t){s=t,i.forEach(n=>n.setAttribute("aria-pressed",String(Number(n.dataset.speed)===t)))},destroy(){a.innerHTML=""}}}export{v as c};
