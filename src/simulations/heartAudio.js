export const SOUND_PRESETS = {
  s1: {
    id: 's1',
    ar: 'الصوت الأول',
    en: 'S1 — “Lub”',
    short: 'S1',
    color: '#C9454F',
    meaning: 'ينتج أساسًا عن إغلاق الصمام التاجي وثلاثي الشرفات عند بداية الانقباض البطيني.',
    phase: 'بداية الانقباض البطيني',
  },
  s2: {
    id: 's2',
    ar: 'الصوت الثاني',
    en: 'S2 — “Dub”',
    short: 'S2',
    color: '#397DB8',
    meaning: 'ينتج أساسًا عن إغلاق الصمام الأبهري والرئوي عند بداية الانبساط البطيني.',
    phase: 'بداية الانبساط البطيني',
  },
  murmur: {
    id: 'murmur',
    ar: 'لغط تعليمي',
    en: 'Educational Murmur',
    short: 'Murmur',
    color: '#C98A1A',
    meaning: 'صوت إضافي ناتج عن تدفق مضطرب. الصوت هنا اصطناعي تعليمي وليس تسجيلًا سريريًا.',
    phase: 'بين S1 و S2 أو بعدهما حسب السبب',
  },
  lubdub: {
    id: 'lubdub',
    ar: 'نبضة كاملة (S1 + S2)',
    en: 'Full Beat',
    short: 'Lub-Dub',
    color: '#4D91B8',
    meaning: 'تسلسل تعليمي يجمع الصوت الأول ثم الثاني لتمثيل نبضة واحدة.',
    phase: 'نبضة واحدة',
  },
};

export function createHeartSoundSynth() {
  let ctx = null;
  let activeSources = [];
  let masterGain = null;

  function ensureContext() {
    if (!ctx) {
      const AudioCtor = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtor) throw new Error('Web Audio API غير مدعوم في هذا المتصفح.');
      ctx = new AudioCtor();
      masterGain = ctx.createGain();
      masterGain.gain.value = 0.85;
      masterGain.connect(ctx.destination);
    }
    if (ctx.state === 'suspended') ctx.resume();
    return ctx;
  }

  function createNoiseBuffer(duration) {
    const sampleRate = ctx.sampleRate;
    const buffer = ctx.createBuffer(1, Math.max(1, Math.floor(sampleRate * duration)), sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < data.length; i += 1) {
      data[i] = Math.random() * 2 - 1;
    }
    return buffer;
  }

  function thump(at, { startFreq, endFreq, gain, duration }) {
    const osc = ctx.createOscillator();
    const env = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(startFreq, at);
    osc.frequency.exponentialRampToValueAtTime(endFreq, at + duration);
    env.gain.setValueAtTime(0.0001, at);
    env.gain.linearRampToValueAtTime(gain, at + 0.012);
    env.gain.exponentialRampToValueAtTime(0.0001, at + duration);
    osc.connect(env).connect(masterGain);
    osc.start(at);
    osc.stop(at + duration + 0.03);
    activeSources.push(osc);
    return osc;
  }

  function noiseBurst(at, { gain, duration, lowpass, highpass = 60, attack = 0.01 }) {
    const source = ctx.createBufferSource();
    source.buffer = createNoiseBuffer(duration);
    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(lowpass, at);
    filter.Q.value = 0.9;
    const hp = ctx.createBiquadFilter();
    hp.type = 'highpass';
    hp.frequency.value = highpass;
    const env = ctx.createGain();
    env.gain.setValueAtTime(0.0001, at);
    env.gain.linearRampToValueAtTime(gain, at + attack);
    env.gain.exponentialRampToValueAtTime(0.0001, at + duration);
    source.connect(filter).connect(hp).connect(env).connect(masterGain);
    source.start(at);
    source.stop(at + duration + 0.02);
    activeSources.push(source);
    return source;
  }

  function scheduleS1(at) {
    thump(at, { startFreq: 78, endFreq: 38, gain: 0.75, duration: 0.2 });
    noiseBurst(at, { gain: 0.28, duration: 0.14, lowpass: 180, highpass: 40 });
  }

  function scheduleS2(at) {
    thump(at, { startFreq: 96, endFreq: 52, gain: 0.55, duration: 0.14 });
    noiseBurst(at, { gain: 0.22, duration: 0.1, lowpass: 260, highpass: 60 });
  }

  function scheduleMurmur(at) {
    noiseBurst(at, { gain: 0.16, duration: 0.55, lowpass: 420, highpass: 120, attack: 0.08 });
  }

  function play(kind) {
    ensureContext();
    stop();
    const now = ctx.currentTime + 0.03;
    if (kind === 's1') {
      scheduleS1(now);
      return 0.24;
    }
    if (kind === 's2') {
      scheduleS2(now);
      return 0.18;
    }
    if (kind === 'murmur') {
      scheduleMurmur(now);
      return 0.58;
    }
    if (kind === 'lubdub') {
      scheduleS1(now);
      scheduleS2(now + 0.34);
      return 0.54;
    }
    return 0;
  }

  function stop() {
    for (const source of activeSources) {
      try {
        source.stop();
      } catch {
        /* already stopped */
      }
    }
    activeSources = [];
  }

  return {
    play,
    stop,
    unlock() {
      try {
        ensureContext();
      } catch {
        /* audio not available */
      }
    },
    get supported() {
      return Boolean(window.AudioContext || window.webkitAudioContext);
    },
    dispose() {
      stop();
      if (ctx) {
        ctx.close().catch(() => {});
        ctx = null;
      }
    },
  };
}

export function waveformEnvelope(kind, samples = 220) {
  const values = [];
  for (let i = 0; i < samples; i += 1) {
    const t = i / (samples - 1);
    let value = 0;
    if (kind === 's1' || kind === 'lubdub') {
      if (t < 0.3) {
        const local = t / 0.3;
        value += Math.sin(local * Math.PI * 7) * Math.exp(-local * 5) * 0.9;
        value += (Math.random() * 2 - 1) * Math.exp(-local * 6) * 0.18;
      }
    }
    if (kind === 's2' || kind === 'lubdub') {
      const offset = kind === 'lubdub' ? 0.55 : 0;
      const local = (t - offset) / 0.3;
      if (local >= 0 && local <= 1) {
        value += Math.sin(local * Math.PI * 9) * Math.exp(-local * 6) * 0.62;
        value += (Math.random() * 2 - 1) * Math.exp(-local * 7) * 0.12;
      }
    }
    if (kind === 'murmur') {
      const envelope = Math.sin(Math.min(1, Math.max(0, t)) * Math.PI);
      value += (Math.random() * 2 - 1) * envelope * 0.35 * (0.7 + 0.3 * Math.sin(t * 40));
    }
    values.push(Math.max(-1, Math.min(1, value)));
  }
  return values;
}
