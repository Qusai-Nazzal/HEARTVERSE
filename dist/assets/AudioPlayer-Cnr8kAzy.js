import{w as C}from"./heartAudio-BcpABCJa.js";function q(S){const{mount:r,synth:b,preset:e,note:f=""}=S,p=C(e.id);r.innerHTML=`
    <div class="card audio-player" data-sound="${e.id}">
      <div class="audio-meta">
        <div>
          <span class="badge" style="background:${e.color}1f;color:${e.color};border-color:${e.color}55">${e.short}</span>
          <h3 class="mt-2 mb-0">${e.ar}</h3>
          <p class="muted small mb-0">${e.en}</p>
        </div>
        <span class="audio-badge">صوت اصطناعي تعليمي</span>
      </div>
      <canvas class="wave-canvas" width="600" height="130" aria-label="موجة توضيحية للصوت ${e.ar}" role="img"></canvas>
      <div class="toolbar">
        <button type="button" class="btn btn-primary btn-sm" data-act="play">▶ تشغيل</button>
        <button type="button" class="btn btn-ghost btn-sm" data-act="stop" disabled>■ إيقاف</button>
        <span class="small muted" data-role="status"></span>
      </div>
      <p class="small mb-0">${e.meaning}</p>
      <p class="small muted mb-0">التوقيت التعليمي: ${e.phase}${f?` — ${f}`:""}</p>
    </div>
  `;const l=r.querySelector("canvas"),d=r.querySelector('[data-act="play"]'),m=r.querySelector('[data-act="stop"]'),u=r.querySelector('[data-role="status"]'),t=l.getContext("2d");let o=null,v=0,y=0;function g(){const s=l.getBoundingClientRect(),n=Math.min(window.devicePixelRatio||1,2);l.width=Math.max(1,Math.floor(s.width*n)),l.height=Math.max(1,Math.floor(s.height*n)),h(0)}function h(s=0){const{width:n,height:i}=l;t.clearRect(0,0,n,i),t.fillStyle="#0f2537",t.fillRect(0,0,n,i),t.strokeStyle="rgba(66,200,232,0.18)",t.lineWidth=1;const P=i/2;for(let a=1;a<4;a+=1){const c=i/4*a;t.beginPath(),t.moveTo(0,c),t.lineTo(n,c),t.stroke()}t.beginPath();for(let a=0;a<p.length;a+=1){const c=a/(p.length-1)*n,$=P-p[a]*(i*.4);a===0?t.moveTo(c,$):t.lineTo(c,$)}if(t.strokeStyle=e.color,t.lineWidth=Math.max(1.5,(window.devicePixelRatio||1)*1.1),t.stroke(),s>0){const a=s*n;t.beginPath(),t.moveTo(a,0),t.lineTo(a,i),t.strokeStyle="rgba(255,255,255,0.85)",t.lineWidth=2,t.stroke()}}function w(){const s=(performance.now()-v)/1e3,n=Math.min(1,s/y);h(n),n<1?o=requestAnimationFrame(w):(o=null,d.disabled=!1,m.disabled=!0,u.textContent="")}function k(){try{y=b.play(e.id)}catch(s){u.textContent="تعذّر تشغيل الصوت في هذا المتصفح.",console.error(s);return}d.disabled=!0,m.disabled=!1,u.textContent="يعمل…",v=performance.now(),o&&cancelAnimationFrame(o),o=requestAnimationFrame(w)}function M(){b.stop(),o&&cancelAnimationFrame(o),o=null,d.disabled=!1,m.disabled=!0,u.textContent="",h(0)}d.addEventListener("click",k),m.addEventListener("click",M);const x=new ResizeObserver(g);return x.observe(l),g(),{destroy(){x.disconnect(),o&&cancelAnimationFrame(o),b.stop()}}}export{q as c};
