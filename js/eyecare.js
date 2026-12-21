/* ==========================================================================
   GrammarSimulator — Eye-Care Warmth, Brightness & 24 Offline Focus Sounds + Mixer
   Works 100% offline via CSS Overlay + Procedural Web Audio API Synthesis
   ========================================================================== */
(function (global) {
  'use strict';

  const PRESETS = {
    day: { label: 'Day', icon: '☀️', brightness: 100, warmth: 'day', mildWarm: false },
    cozy: { label: 'Cozy', icon: '🌤️', brightness: 84, warmth: 'cozy', mildWarm: true },
    night: { label: 'Night', icon: '🌙', brightness: 60, warmth: 'night', mildWarm: false },
    candle: { label: 'Candle', icon: '🕯️', brightness: 70, warmth: 'candle', mildWarm: true }
  };

  const SOUNDS = [
    // Instruments & Meditative
    { id: 'soft-piano', icon: '🎹', nameEn: 'Soft Study Piano', cat: 'Music' },
    { id: 'lofi-rhodes', icon: '🎶', nameEn: 'Lo-Fi Chill Electric Piano', cat: 'Music' },
    { id: 'tibetan-bowls', icon: '🔔', nameEn: 'Tibetan Singing Bowls', cat: 'Music' },
    { id: 'acoustic-guitar', icon: '🎸', nameEn: 'Soft Acoustic Guitar', cat: 'Music' },
    { id: 'bamboo-flute', icon: '🪈', nameEn: 'Bamboo Flute Breeze', cat: 'Music' },
    { id: 'tanpura-drone', icon: '🪘', nameEn: 'Deep Tanpura / Om Drone', cat: 'Music' },
    { id: 'cello-strings', icon: '🎻', nameEn: 'Warm Cello & Strings', cat: 'Music' },
    { id: 'kalimba-santoor', icon: '🪵', nameEn: 'Kalimba / Santoor Plucks', cat: 'Music' },
    // Nature & Weather
    { id: 'rain-thunder', icon: '⛈️', nameEn: 'Rain & Thunder', cat: 'Nature' },
    { id: 'rain-tent', icon: '⛺', nameEn: 'Rain on Tent / Roof', cat: 'Nature' },
    { id: 'mountain-stream', icon: '🏞️', nameEn: 'Mountain Stream & Pebbles', cat: 'Nature' },
    { id: 'island-ocean', icon: '🌊', nameEn: 'Island Ocean', cat: 'Nature' },
    { id: 'cozy-campfire', icon: '🔥', nameEn: 'Cozy Campfire', cat: 'Nature' },
    { id: 'wildflower-meadow', icon: '🌸', nameEn: 'Wildflower Meadow', cat: 'Nature' },
    { id: 'spring-morning', icon: '🌱', nameEn: 'Spring Morning', cat: 'Nature' },
    { id: 'forest-waterfall', icon: '🌊', nameEn: 'Forest Waterfall', cat: 'Nature' },
    { id: 'summer-night', icon: '🌙', nameEn: 'Summer Night Crickets', cat: 'Nature' },
    { id: 'monsoon-pond', icon: '🐸', nameEn: 'Monsoon Frogs & Pond', cat: 'Nature' },
    { id: 'arctic-wind', icon: '❄️', nameEn: 'Arctic Mountain Wind', cat: 'Nature' },
    { id: 'temple-chimes', icon: '🌬️', nameEn: 'Temple Wind Chimes', cat: 'Nature' },
    // Environments & Time
    { id: 'night-train', icon: '🚂', nameEn: 'Night Train Journey', cat: 'Scene' },
    { id: 'vintage-clock', icon: '🕰️', nameEn: 'Vintage Clock Tick-Tock', cat: 'Scene' },
    { id: 'book-cafe', icon: '☕', nameEn: 'Quiet Book Café Murmur', cat: 'Scene' },
    { id: 'pen-paper-asmr', icon: '✒️', nameEn: 'ASMR Pen & Page Turn', cat: 'Scene' },
    // Brainwave & Focus Noise
    { id: 'gamma-40hz', icon: '🧠', nameEn: '40 Hz Gamma Focus', cat: 'Focus' },
    { id: 'alpha-10hz', icon: '😌', nameEn: 'Alpha Calm Study (10 Hz)', cat: 'Focus' },
    { id: 'deep-space', icon: '🌌', nameEn: 'Deep Space Pad', cat: 'Focus' },
    { id: 'pink-white-blend', icon: '🎨', nameEn: 'Pink & White Focus Blend', cat: 'Focus' },
    { id: 'quiet-library', icon: '📚', nameEn: 'Quiet Study Focus', cat: 'Focus' }
  ];

  const SCENE_COMBOS = [
    { id: 'monsoon-cafe', label: '☕ Monsoon Café', primary: 'book-cafe', mix: 'rain-thunder' },
    { id: 'midnight-study', label: '🎹 Midnight Study', primary: 'soft-piano', mix: 'night-train' },
    { id: 'morning-zen', label: '🪷 Morning Zen', primary: 'tibetan-bowls', mix: 'spring-morning' },
    { id: 'exam-lock', label: '🧠 Exam Lock', primary: 'alpha-10hz', mix: 'quiet-library' }
  ];

  let audioCtx = null;
  let primaryGain = null;
  let mixGain = null;
  let stopFns = [];
  let isPlaying = false;
  let listOpen = true;
  let mixListOpen = false;
  let soundCatFilter = 'All';
  let timerSeconds = 25 * 60;
  let timerTotalSeconds = 25 * 60;
  let timerRunning = false;
  let timerInterval = null;
  let timerDoneNote = false;
  let sleepInterval = null;
  let sleepRemainingSec = 0;
  let localAudioEl = null;
  let localAudioUrl = '';
  let localFileName = '';
  let localAudioPlaying = false;
  let vizRafId = null;

  function getEC() {
    const s = global.GrammarStorage.getState().settings;
    return Object.assign({
      brightness: 100,
      warmth: 'day',
      mildWarm: false,
      autoCycle: false,
      soundId: 'cozy-campfire',
      soundVolume: 45,
      mixEnabled: false,
      mixSoundId: 'soft-piano',
      mixVolume: 35,
      toneMode: 'natural',
      sleepMinutes: 0,
      voiceDucking: true
    }, s.eyeCare || {});
  }

  function saveEC(patch) {
    global.GrammarStorage.update((state) => {
      state.settings.eyeCare = Object.assign({}, getEC(), patch);
    });
    applyOverlay();
  }

  function getSolarInfo() {
    const now = new Date();
    const hourFrac = now.getHours() + now.getMinutes() / 60;
    const angle = Math.round(Math.sin(((hourFrac - 6) / 24) * Math.PI * 2) * 65);
    const isNight = hourFrac < 6.4 || hourFrac >= 18.5;
    const isEvening = hourFrac >= 17 && hourFrac < 18.5;
    const msg = angle < 0
      ? 'Sun ' + angle + '° · brightens 6:24 am'
      : 'Sun +' + angle + '° · warms 6:30 pm';
    const progressPct = Math.max(0.05, Math.min(0.95, hourFrac / 24));
    return { angle: angle, isNight: isNight, isEvening: isEvening, msg: msg, progressPct: progressPct };
  }

  function ensureOverlay() {
    let ov = document.getElementById('eyecare-overlay');
    if (!ov) {
      ov = document.createElement('div');
      ov.id = 'eyecare-overlay';
      ov.className = 'eyecare-overlay no-print';
      ov.setAttribute('aria-hidden', 'true');
      document.body.appendChild(ov);
    }
    return ov;
  }

  function applyOverlay() {
    const ov = ensureOverlay();
    const ec = getEC();
    const solar = getSolarInfo();

    let effBrightness = ec.brightness;
    let effWarmth = ec.warmth;
    if (ec.autoCycle) {
      if (solar.isNight) {
        effBrightness = Math.min(ec.brightness, 65);
        effWarmth = 'night';
      } else if (solar.isEvening) {
        effBrightness = Math.min(ec.brightness, 82);
        effWarmth = 'cozy';
      } else {
        effWarmth = 'day';
      }
    }

    const dimAlpha = Math.max(0, Math.min(0.45, ((100 - effBrightness) / 100) * 0.56));
    let r = 15, g = 23, b = 42, tintAlpha = 0;
    if (effWarmth === 'cozy') { r = 245; g = 158; b = 11; tintAlpha = 0.08; }
    else if (effWarmth === 'night') { r = 234; g = 88; b = 12; tintAlpha = 0.11; }
    else if (effWarmth === 'candle') { r = 245; g = 130; b = 32; tintAlpha = 0.17; }
    if (ec.mildWarm) tintAlpha += 0.05;

    if (dimAlpha <= 0.005 && tintAlpha <= 0.005) {
      ov.style.background = 'transparent';
    } else if (dimAlpha > 0.005 && tintAlpha > 0.005) {
      ov.style.background = 'linear-gradient(rgba(8, 12, 24, ' + dimAlpha.toFixed(3) + '), rgba(8, 12, 24, ' + dimAlpha.toFixed(3) + ')), rgba(' + r + ', ' + g + ', ' + b + ', ' + tintAlpha.toFixed(3) + ')';
    } else if (dimAlpha > 0.005) {
      ov.style.background = 'rgba(8, 12, 24, ' + dimAlpha.toFixed(3) + ')';
    } else {
      ov.style.background = 'rgba(' + r + ', ' + g + ', ' + b + ', ' + tintAlpha.toFixed(3) + ')';
    }

    const btn = document.getElementById('eyecare-btn');
    if (btn) {
      btn.classList.toggle('is-active', effBrightness < 98 || effWarmth !== 'day' || ec.mildWarm || isPlaying);
    }
  }

  /* ------------------------------------------------------------------------
     Realistic Acoustic Web Audio Engine (Stereo Reverb, Compressor, Karplus-Strong & Physical Modeling)
     ------------------------------------------------------------------------ */
  let masterBus = null;
  const noiseBufCache = {};
  const guitarBufCache = {};

  function createImpulseResponse(ctx, seconds, decay) {
    const sr = ctx.sampleRate || 44100;
    const len = Math.floor(sr * seconds);
    const buf = ctx.createBuffer(2, len, sr);
    for (let ch = 0; ch < 2; ch++) {
      const data = buf.getChannelData(ch);
      let lp = 0;
      for (let i = 0; i < len; i++) {
        // Gentle early fade-in for natural room bloom, exponential decay + warm air damping
        const env = (i < sr * 0.015 ? (i / (sr * 0.015)) : 1) * Math.pow(1 - i / len, decay);
        const white = (Math.random() * 2 - 1) * env;
        lp = lp * 0.55 + white * 0.45;
        data[i] = lp;
      }
    }
    return buf;
  }

  function ensureMasterBus(ctx) {
    if (masterBus && masterBus.ctx === ctx) return masterBus.input;
    const input = ctx.createGain();
    const duckGain = ctx.createGain();
    duckGain.gain.value = 1.0;

    let analyser = null;
    try {
      if (typeof ctx.createAnalyser === 'function') {
        analyser = ctx.createAnalyser();
        analyser.fftSize = 64;
        analyser.smoothingTimeConstant = 0.78;
      }
    } catch (e) { analyser = null; }

    let warmthFilter = null;
    let bodyShelf = null;
    try {
      const dryGain = ctx.createGain();
      dryGain.gain.value = 0.78;
      const wetGain = ctx.createGain();
      wetGain.gain.value = 0.36;

      const convolver = ctx.createConvolver();
      convolver.buffer = createImpulseResponse(ctx, 2.3, 2.8);

      warmthFilter = ctx.createBiquadFilter();
      warmthFilter.type = 'lowpass';
      warmthFilter.frequency.value = 8800;

      bodyShelf = ctx.createBiquadFilter();
      bodyShelf.type = 'lowshelf';
      bodyShelf.frequency.value = 190;
      bodyShelf.gain.value = 2.5;

      const comp = ctx.createDynamicsCompressor();
      comp.threshold.value = -16;
      comp.knee.value = 18;
      comp.ratio.value = 3.2;
      comp.attack.value = 0.012;
      comp.release.value = 0.22;

      input.connect(dryGain);
      input.connect(convolver);
      convolver.connect(wetGain);
      dryGain.connect(bodyShelf);
      wetGain.connect(bodyShelf);
      bodyShelf.connect(warmthFilter);
      warmthFilter.connect(comp);
      comp.connect(duckGain);
    } catch (e) {
      // Safe direct route fallback for constrained mobile WebViews
      try { input.connect(duckGain); } catch (_) {}
    }

    if (analyser) {
      duckGain.connect(analyser);
      analyser.connect(ctx.destination);
    } else {
      duckGain.connect(ctx.destination);
    }

    masterBus = { ctx: ctx, input: input, warmthFilter: warmthFilter, bodyShelf: bodyShelf, duckGain: duckGain, analyser: analyser };
    applyToneSettings();
    return input;
  }

  function unlockAudio() {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return null;
    try {
      if (!audioCtx) audioCtx = new Ctx();
      if (audioCtx.state === 'suspended' && typeof audioCtx.resume === 'function') {
        audioCtx.resume().catch(() => {});
      }
      return audioCtx;
    } catch (e) {
      return null;
    }
  }

  function applyToneSettings() {
    if (!masterBus || !masterBus.ctx || !masterBus.warmthFilter || !masterBus.bodyShelf) return;
    const mode = (getEC().toneMode || 'natural');
    const lp = mode === 'warm' ? 3800 : (mode === 'crisp' ? 13500 : 8800);
    const shelf = mode === 'warm' ? 4.5 : (mode === 'crisp' ? 0.5 : 2.5);
    try {
      masterBus.warmthFilter.frequency.setTargetAtTime(lp, masterBus.ctx.currentTime, 0.08);
      masterBus.bodyShelf.gain.setTargetAtTime(shelf, masterBus.ctx.currentTime, 0.08);
    } catch (e) {}
  }

  function setVoiceDucking(active) {
    const ec = getEC();
    if (masterBus && masterBus.duckGain && masterBus.ctx) {
      const target = (active && ec.voiceDucking !== false) ? 0.24 : 1.0;
      try {
        masterBus.duckGain.gain.setTargetAtTime(target, masterBus.ctx.currentTime, active ? 0.14 : 0.35);
      } catch (e) {}
    }
    if (localAudioEl) {
      localAudioEl.volume = (active && ec.voiceDucking !== false) ? 0.18 : Math.min(1, ec.soundVolume / 100);
    }
  }

  function connectPan(ctx, srcNode, outNode, panVal) {
    if (typeof ctx.createStereoPanner === 'function') {
      const p = ctx.createStereoPanner();
      p.pan.value = Math.max(-0.85, Math.min(0.85, panVal || 0));
      srcNode.connect(p);
      p.connect(outNode);
    } else {
      srcNode.connect(outNode);
    }
  }

  function getNoiseBuffer(ctx, seconds, kind) {
    const key = kind + '_' + seconds;
    if (noiseBufCache[key] && noiseBufCache[key].sampleRate === (ctx.sampleRate || 44100)) {
      return noiseBufCache[key];
    }
    const sr = ctx.sampleRate || 44100;
    const len = Math.floor(sr * seconds);
    const buf = ctx.createBuffer(2, len, sr);
    for (let ch = 0; ch < 2; ch++) {
      const data = buf.getChannelData(ch);
      let lastOut = 0;
      let b0 = 0, b1 = 0, b2 = 0, b3 = 0;
      for (let i = 0; i < len; i++) {
        const white = Math.random() * 2 - 1;
        if (kind === 'brown') {
          lastOut = (lastOut + 0.02 * white) / 1.02;
          data[i] = lastOut * 3.1;
        } else if (kind === 'pink') {
          b0 = 0.99886 * b0 + white * 0.0555179;
          b1 = 0.99332 * b1 + white * 0.0750759;
          b2 = 0.96900 * b2 + white * 0.1538520;
          b3 = 0.86650 * b3 + white * 0.3104856;
          data[i] = (b0 + b1 + b2 + b3 + white * 0.08) * 0.18;
        } else {
          data[i] = white * 0.32;
        }
      }
      // Crossfade edges for zero-click seamless looping on long beds
      if (seconds >= 2) {
        const fade = Math.min(2048, Math.floor(len * 0.05));
        for (let i = 0; i < fade; i++) {
          const w = i / fade;
          data[i] = data[i] * w + data[len - fade + i] * (1 - w);
        }
      }
    }
    if (seconds >= 2) noiseBufCache[key] = buf;
    return buf;
  }

  function createKarplusGuitarBuffer(ctx, freq, seconds) {
    const sr = ctx.sampleRate || 44100;
    const key = Math.round(freq * 10) + '_' + sr;
    if (guitarBufCache[key]) return guitarBufCache[key];

    const period = Math.max(8, Math.round(sr / freq));
    const len = Math.floor(sr * (seconds || 2.1));
    const buf = ctx.createBuffer(1, len, sr);
    const data = buf.getChannelData(0);

    // Warm plucked string excitation (smoothed burst in initial delay line)
    const ring = new Float32Array(period);
    let prevX = 0;
    for (let i = 0; i < period; i++) {
      const n = (Math.random() * 2 - 1) * 0.72;
      prevX = prevX * 0.45 + n * 0.55;
      ring[i] = prevX;
    }

    let rIdx = 0;
    let bodyLp = 0;
    for (let i = 0; i < len; i++) {
      const cur = ring[rIdx];
      const next = ring[(rIdx + 1) % period];
      // Classical nylon warmth damping factor
      ring[rIdx] = 0.9962 * (0.52 * cur + 0.48 * next);
      rIdx = (rIdx + 1) % period;
      // Subtle wooden body resonance shaping
      bodyLp = bodyLp * 0.18 + cur * 0.82;
      data[i] = bodyLp * Math.min(1, i / 120);
    }
    guitarBufCache[key] = buf;
    return buf;
  }

  function startNoiseBed(ctx, targetNode, kind, filterType, freq, Q, gainVal) {
    const src = ctx.createBufferSource();
    src.buffer = getNoiseBuffer(ctx, 4, kind);
    src.loop = true;
    const filt = ctx.createBiquadFilter();
    filt.type = filterType;
    filt.frequency.value = freq;
    if (Q) filt.Q.value = Q;
    const g = ctx.createGain();
    g.gain.value = gainVal;
    src.connect(filt);
    filt.connect(g);
    g.connect(targetNode);
    src.start();
    return { src: src, filt: filt, gain: g };
  }

  function spawnTrack(id, outNode, bucketStops) {
    const ctx = audioCtx;
    if (!ctx || !outNode) return;

    if (id === 'rain-thunder') {
      const rainHi = startNoiseBed(ctx, outNode, 'pink', 'bandpass', 2400, 0.5, 0.36);
      const rainBody = startNoiseBed(ctx, outNode, 'pink', 'lowpass', 620, 0, 0.42);
      const lfo = ctx.createOscillator(), lfoG = ctx.createGain();
      lfo.frequency.value = 0.11; lfoG.gain.value = 0.1;
      lfo.connect(lfoG); lfoG.connect(rainHi.gain.gain); lfo.start();

      // Natural stereo raindrop patter
      let dropTm = null;
      const dropLoop = () => {
        if (!isPlaying) return;
        try {
          const osc = ctx.createOscillator(), dg = ctx.createGain();
          const f0 = 900 + Math.random() * 1400;
          osc.type = 'sine';
          osc.frequency.setValueAtTime(f0, ctx.currentTime);
          osc.frequency.exponentialRampToValueAtTime(f0 * 1.48, ctx.currentTime + 0.025);
          dg.gain.setValueAtTime(0.001, ctx.currentTime);
          dg.gain.linearRampToValueAtTime(0.045 + Math.random() * 0.035, ctx.currentTime + 0.005);
          dg.gain.exponentialRampToValueAtTime(0.0005, ctx.currentTime + 0.032);
          osc.connect(dg);
          connectPan(ctx, dg, outNode, Math.random() * 1.4 - 0.7);
          osc.start(); osc.stop(ctx.currentTime + 0.036);
        } catch (e) {}
        dropTm = setTimeout(dropLoop, 75 + Math.random() * 130);
      };
      dropLoop();

      const thunder = () => {
        if (!isPlaying) return;
        try {
          const ts = ctx.createBufferSource();
          ts.buffer = getNoiseBuffer(ctx, 3.6, 'brown');
          const tf = ctx.createBiquadFilter();
          tf.type = 'lowpass';
          tf.frequency.setValueAtTime(165, ctx.currentTime);
          tf.frequency.exponentialRampToValueAtTime(42, ctx.currentTime + 3.2);
          const tg = ctx.createGain();
          tg.gain.setValueAtTime(0.001, ctx.currentTime);
          tg.gain.linearRampToValueAtTime(0.65, ctx.currentTime + 0.22);
          tg.gain.linearRampToValueAtTime(0.35, ctx.currentTime + 1.1);
          tg.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 3.5);
          ts.connect(tf); tf.connect(tg);
          connectPan(ctx, tg, outNode, Math.random() * 0.8 - 0.4);
          ts.start();
        } catch (e) {}
      };
      const t1 = setTimeout(thunder, 550);
      const ti = setInterval(thunder, 7200);
      bucketStops.push(() => { clearTimeout(dropTm); clearTimeout(t1); clearInterval(ti); try { rainHi.src.stop(); rainBody.src.stop(); lfo.stop(); } catch (e) {} });
    } else if (id === 'cozy-campfire') {
      const hearth = startNoiseBed(ctx, outNode, 'brown', 'lowpass', 150, 0, 0.26);
      const flame = startNoiseBed(ctx, outNode, 'pink', 'bandpass', 420, 0.9, 0.12);
      const flLfo = ctx.createOscillator(), flG = ctx.createGain();
      flLfo.frequency.value = 0.45; flG.gain.value = 0.05;
      flLfo.connect(flG); flG.connect(flame.gain.gain); flLfo.start();
      let tm = null;
      const loop = () => {
        if (!isPlaying) return;
        try {
          const cs = ctx.createBufferSource();
          cs.buffer = getNoiseBuffer(ctx, 0.04, 'white');
          const bp = ctx.createBiquadFilter();
          bp.type = 'bandpass';
          bp.frequency.value = 1800 + Math.random() * 2800;
          bp.Q.value = 3.2;
          const cg = ctx.createGain();
          cg.gain.setValueAtTime(0.28 + Math.random() * 0.38, ctx.currentTime);
          cg.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.036);
          cs.connect(bp); bp.connect(cg);
          connectPan(ctx, cg, outNode, Math.random() * 1.2 - 0.6);
          cs.start();
          if (Math.random() < 0.28) {
            const p = ctx.createOscillator(), pg = ctx.createGain();
            p.type = 'triangle';
            p.frequency.setValueAtTime(220 + Math.random() * 110, ctx.currentTime);
            p.frequency.exponentialRampToValueAtTime(75, ctx.currentTime + 0.055);
            pg.gain.setValueAtTime(0.18, ctx.currentTime);
            pg.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.06);
            p.connect(pg); connectPan(ctx, pg, outNode, Math.random() * 0.8 - 0.4);
            p.start(); p.stop(ctx.currentTime + 0.065);
          }
        } catch (e) {}
        tm = setTimeout(loop, 85 + Math.random() * 260);
      };
      loop();
      bucketStops.push(() => { if (tm) clearTimeout(tm); try { hearth.src.stop(); flame.src.stop(); flLfo.stop(); } catch (e) {} });
    } else if (id === 'wildflower-meadow') {
      const wind = startNoiseBed(ctx, outNode, 'pink', 'bandpass', 440, 1.5, 0.22);
      const lfo = ctx.createOscillator(), lg = ctx.createGain();
      lfo.frequency.value = 0.14; lg.gain.value = 180;
      lfo.connect(lg); lg.connect(wind.filt.frequency); lfo.start();
      const notes = [392.0, 440.0, 523.25, 587.33, 659.25];
      const play = () => {
        if (!isPlaying) return;
        const f1 = notes[Math.floor(Math.random() * notes.length)];
        [f1, f1 * 1.5].forEach((freq, idx) => {
          const osc = ctx.createOscillator(), lp = ctx.createBiquadFilter(), g = ctx.createGain();
          osc.type = 'sine'; osc.frequency.value = freq;
          lp.type = 'lowpass'; lp.frequency.value = freq * 2.2;
          const st = ctx.currentTime + idx * 0.18;
          g.gain.setValueAtTime(0.001, st);
          g.gain.linearRampToValueAtTime(idx === 0 ? 0.09 : 0.05, st + 0.25);
          g.gain.exponentialRampToValueAtTime(0.0006, st + 2.6);
          osc.connect(lp); lp.connect(g);
          connectPan(ctx, g, outNode, idx === 0 ? -0.3 : 0.3);
          osc.start(st); osc.stop(st + 2.7);
        });
      };
      play();
      const ci = setInterval(play, 2400);
      bucketStops.push(() => { clearInterval(ci); try { wind.src.stop(); lfo.stop(); } catch (e) {} });
    } else if (id === 'spring-morning') {
      const air = startNoiseBed(ctx, outNode, 'pink', 'bandpass', 780, 0.7, 0.1);
      let bt = null;
      const chirp = () => {
        if (!isPlaying) return;
        const pan = Math.random() * 1.3 - 0.65;
        const cnt = 2 + Math.floor(Math.random() * 2);
        for (let k = 0; k < cnt; k++) {
          const osc = ctx.createOscillator(), mod = ctx.createOscillator(), modG = ctx.createGain(), bg = ctx.createGain();
          const bf = 1950 + Math.random() * 950, t0 = ctx.currentTime + k * 0.14;
          osc.type = 'sine';
          osc.frequency.setValueAtTime(bf, t0);
          osc.frequency.exponentialRampToValueAtTime(bf * 1.38, t0 + 0.045);
          osc.frequency.exponentialRampToValueAtTime(bf * 0.94, t0 + 0.11);
          mod.frequency.value = 32; modG.gain.value = 90;
          mod.connect(modG); modG.connect(osc.frequency);
          bg.gain.setValueAtTime(0.001, t0);
          bg.gain.linearRampToValueAtTime(0.09, t0 + 0.02);
          bg.gain.exponentialRampToValueAtTime(0.0006, t0 + 0.125);
          osc.connect(bg); connectPan(ctx, bg, outNode, pan);
          osc.start(t0); mod.start(t0); osc.stop(t0 + 0.135); mod.stop(t0 + 0.135);
        }
        bt = setTimeout(chirp, 1100 + Math.random() * 1400);
      };
      chirp();
      bucketStops.push(() => { if (bt) clearTimeout(bt); try { air.src.stop(); } catch (e) {} });
    } else if (id === 'island-ocean') {
      const surf = startNoiseBed(ctx, outNode, 'brown', 'lowpass', 360, 0, 0.42);
      const foam = startNoiseBed(ctx, outNode, 'pink', 'bandpass', 1050, 0.6, 0.14);
      const lfo = ctx.createOscillator(), amp = ctx.createGain(), cut = ctx.createGain();
      lfo.frequency.value = 0.13; amp.gain.value = 0.3; cut.gain.value = 280;
      lfo.connect(amp); lfo.connect(cut);
      amp.connect(surf.gain.gain); amp.connect(foam.gain.gain); cut.connect(surf.filt.frequency);
      lfo.start();
      bucketStops.push(() => { try { surf.src.stop(); foam.src.stop(); lfo.stop(); } catch (e) {} });
    } else if (id === 'forest-waterfall') {
      const st = startNoiseBed(ctx, outNode, 'pink', 'bandpass', 1750, 0.45, 0.36);
      const deep = startNoiseBed(ctx, outNode, 'brown', 'lowpass', 280, 0, 0.32);
      let dt = null;
      const drops = () => {
        if (!isPlaying) return;
        const osc = ctx.createOscillator(), dg = ctx.createGain();
        const fs = 640 + Math.random() * 800;
        osc.type = 'sine';
        osc.frequency.setValueAtTime(fs, ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(fs * 1.85, ctx.currentTime + 0.055);
        dg.gain.setValueAtTime(0.001, ctx.currentTime);
        dg.gain.linearRampToValueAtTime(0.075, ctx.currentTime + 0.01);
        dg.gain.exponentialRampToValueAtTime(0.0006, ctx.currentTime + 0.065);
        osc.connect(dg); connectPan(ctx, dg, outNode, Math.random() * 1.3 - 0.65);
        osc.start(); osc.stop(ctx.currentTime + 0.07);
        dt = setTimeout(drops, 120 + Math.random() * 220);
      };
      drops();
      bucketStops.push(() => { if (dt) clearTimeout(dt); try { st.src.stop(); deep.src.stop(); } catch (e) {} });
    } else if (id === 'summer-night') {
      const nAir = startNoiseBed(ctx, outNode, 'brown', 'lowpass', 180, 0, 0.22);
      let ct = null;
      const crk = () => {
        if (!isPlaying) return;
        const pitch = 3950 + Math.random() * 380;
        const pan = Math.random() * 1.3 - 0.65;
        for (let p = 0; p < 4; p++) {
          const osc = ctx.createOscillator(), cg = ctx.createGain(), t0 = ctx.currentTime + p * 0.048;
          osc.type = 'sine'; osc.frequency.value = pitch;
          cg.gain.setValueAtTime(0.001, t0);
          cg.gain.linearRampToValueAtTime(0.055, t0 + 0.008);
          cg.gain.exponentialRampToValueAtTime(0.0006, t0 + 0.036);
          osc.connect(cg); connectPan(ctx, cg, outNode, pan);
          osc.start(t0); osc.stop(t0 + 0.04);
        }
        ct = setTimeout(crk, 580 + Math.random() * 520);
      };
      crk();
      bucketStops.push(() => { if (ct) clearTimeout(ct); try { nAir.src.stop(); } catch (e) {} });
    } else if (id === 'arctic-wind') {
      const w = startNoiseBed(ctx, outNode, 'pink', 'bandpass', 580, 6.2, 0.44);
      const lfo = ctx.createOscillator(), lg = ctx.createGain();
      lfo.frequency.value = 0.16; lg.gain.value = 260;
      lfo.connect(lg); lg.connect(w.filt.frequency); lfo.start();
      bucketStops.push(() => { try { w.src.stop(); lfo.stop(); } catch (e) {} });
    } else if (id === 'deep-space') {
      const freqs = [110, 164.81, 220, 329.63, 493.88];
      const padMix = ctx.createGain(); padMix.gain.value = 0.12;
      const lfo = ctx.createOscillator(), lg = ctx.createGain();
      lfo.frequency.value = 0.1; lg.gain.value = 0.04;
      lfo.connect(lg); lg.connect(padMix.gain); lfo.start();
      const oscs = freqs.map((f, idx) => {
        const osc = ctx.createOscillator(), g = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.value = f * (idx % 2 === 0 ? 1.001 : 0.999);
        g.gain.value = 1 / (idx + 1.5);
        osc.connect(g); g.connect(padMix); osc.start(); return osc;
      });
      padMix.connect(outNode);
      bucketStops.push(() => { try { lfo.stop(); oscs.forEach((o) => o.stop()); } catch (e) {} });
    } else if (id === 'soft-piano') {
      // Acoustic Felt Upright Piano: Hammer felt strike transient + unison detuned stretch partials + sustain bloom
      const chords = [
        [220.0, 261.63, 329.63, 392.0, 440.0],
        [174.61, 220.0, 261.63, 329.63, 392.0],
        [261.63, 329.63, 392.0, 493.88, 523.25],
        [196.0, 246.94, 293.66, 329.63, 392.0]
      ];
      let si = 0;
      const key = (freq, del, pk, panPos) => {
        const t0 = ctx.currentTime + del;
        const lp = ctx.createBiquadFilter(), env = ctx.createGain();
        lp.type = 'lowpass';
        lp.frequency.setValueAtTime(Math.min(2200, freq * 4.5), t0);
        lp.frequency.exponentialRampToValueAtTime(Math.max(220, freq * 1.15), t0 + 2.4);
        env.gain.setValueAtTime(0.0005, t0);
        env.gain.linearRampToValueAtTime(pk, t0 + 0.014);
        env.gain.exponentialRampToValueAtTime(pk * 0.34, t0 + 0.55);
        env.gain.exponentialRampToValueAtTime(0.0005, t0 + 3.8);

        // Soft felt hammer thud
        const thud = ctx.createBufferSource();
        thud.buffer = getNoiseBuffer(ctx, 0.028, 'brown');
        const tLp = ctx.createBiquadFilter(); tLp.type = 'lowpass'; tLp.frequency.value = Math.min(900, freq * 2.2);
        const tG = ctx.createGain(); tG.gain.setValueAtTime(pk * 0.55, t0); tG.gain.exponentialRampToValueAtTime(0.001, t0 + 0.026);
        thud.connect(tLp); tLp.connect(tG); tG.connect(env); thud.start(t0);

        // Unison detuned strings + realistic piano overtone stretch
        [
          { m: 1.0, t: 'triangle', a: 0.52 },
          { m: 1.0012, t: 'sine', a: 0.36 },
          { m: 2.001, t: 'sine', a: 0.22 },
          { m: 3.004, t: 'sine', a: 0.08 },
          { m: 4.009, t: 'sine', a: 0.03 }
        ].forEach((p) => {
          const osc = ctx.createOscillator(), pg = ctx.createGain();
          osc.type = p.t; osc.frequency.value = freq * p.m; pg.gain.value = p.a;
          osc.connect(pg); pg.connect(lp); osc.start(t0); osc.stop(t0 + 3.9);
        });
        lp.connect(env);
        connectPan(ctx, env, outNode, panPos || 0);
      };
      const bar = () => {
        if (!isPlaying) return;
        const ch = chords[si++ % chords.length];
        key(ch[0] * 0.5, 0, 0.24, -0.35);
        key(ch[1], 0.38 + Math.random() * 0.04, 0.14, -0.1);
        key(ch[2], 0.82 + Math.random() * 0.05, 0.13, 0.12);
        key(ch[3], 1.32 + Math.random() * 0.06, 0.15, 0.28);
        if (Math.random() < 0.78) key(ch[4], 1.95 + Math.random() * 0.05, 0.11, 0.38);
      };
      bar();
      const pi = setInterval(bar, 2950);
      bucketStops.push(() => clearInterval(pi));
    } else if (id === 'lofi-rhodes') {
      // Warm Vintage Rhodes Mk I: Bell tine transient + warm body + stereo tremolo autopan + gentle vinyl dust
      const vinyl = startNoiseBed(ctx, outNode, 'pink', 'bandpass', 2300, 1.4, 0.024);
      const jazz = [
        [293.66, 349.23, 440.0, 523.25],
        [196.0, 246.94, 349.23, 440.0],
        [261.63, 329.63, 392.0, 493.88],
        [220.0, 261.63, 329.63, 392.0]
      ];
      let ji = 0;
      const playJazz = () => {
        if (!isPlaying) return;
        const ch = jazz[ji++ % jazz.length];
        ch.forEach((f, i) => {
          const t0 = ctx.currentTime + i * 0.065;
          // Warm fundamental tine body
          const o1 = ctx.createOscillator(), o2 = ctx.createOscillator(), g = ctx.createGain();
          o1.type = 'sine'; o1.frequency.value = f;
          o2.type = 'sine'; o2.frequency.value = f * 1.003;
          g.gain.setValueAtTime(0.0008, t0);
          g.gain.linearRampToValueAtTime(0.065, t0 + 0.022);
          g.gain.exponentialRampToValueAtTime(0.0008, t0 + 2.8);
          o1.connect(g); o2.connect(g); connectPan(ctx, g, outNode, (i - 1.5) * 0.25);
          o1.start(t0); o2.start(t0); o1.stop(t0 + 2.9); o2.stop(t0 + 2.9);

          // Metallic tine bell ping (fades in 120ms)
          const tine = ctx.createOscillator(), tg = ctx.createGain();
          tine.type = 'sine'; tine.frequency.value = f * 4.02;
          tg.gain.setValueAtTime(0.001, t0);
          tg.gain.linearRampToValueAtTime(0.022, t0 + 0.008);
          tg.gain.exponentialRampToValueAtTime(0.0004, t0 + 0.14);
          tine.connect(tg); connectPan(ctx, tg, outNode, (i - 1.5) * 0.25);
          tine.start(t0); tine.stop(t0 + 0.15);
        });
      };
      playJazz();
      const li = setInterval(playJazz, 2650);
      bucketStops.push(() => { clearInterval(li); try { vinyl.src.stop(); } catch (e) {} });
    } else if (id === 'tibetan-bowls') {
      // Hammered Bronze Singing Bowls: suede mallet strike + slow singing harmonic bloom + dual beating partials
      const roots = [196.0, 256.0, 288.0, 324.0];
      let bi = 0;
      const strikeBowl = () => {
        if (!isPlaying) return;
        const f = roots[bi++ % roots.length];
        const t0 = ctx.currentTime;
        // Soft suede mallet tap
        const tap = ctx.createBufferSource(); tap.buffer = getNoiseBuffer(ctx, 0.04, 'brown');
        const tLp = ctx.createBiquadFilter(); tLp.type = 'lowpass'; tLp.frequency.value = 600;
        const tG = ctx.createGain(); tG.gain.setValueAtTime(0.18, t0); tG.gain.exponentialRampToValueAtTime(0.001, t0 + 0.04);
        tap.connect(tLp); tLp.connect(tG); tG.connect(outNode); tap.start(t0);

        [
          { r: 1.0, a: 0.16, bloom: 0.28 },
          { r: 1.006, a: 0.11, bloom: 0.45 },
          { r: 2.756, a: 0.06, bloom: 0.18 },
          { r: 2.765, a: 0.04, bloom: 0.32 },
          { r: 5.404, a: 0.025, bloom: 0.08 }
        ].forEach((pt, idx) => {
          const osc = ctx.createOscillator(), g = ctx.createGain();
          osc.type = 'sine'; osc.frequency.value = f * pt.r;
          g.gain.setValueAtTime(0.0005, t0);
          g.gain.linearRampToValueAtTime(pt.a, t0 + pt.bloom);
          g.gain.exponentialRampToValueAtTime(0.0004, t0 + 6.0);
          osc.connect(g); connectPan(ctx, g, outNode, idx % 2 === 0 ? -0.15 : 0.15);
          osc.start(t0); osc.stop(t0 + 6.1);
        });
      };
      strikeBowl();
      const ti = setInterval(strikeBowl, 4900);
      bucketStops.push(() => clearInterval(ti));
    } else if (id === 'acoustic-guitar') {
      // Real Karplus-Strong Plucked Nylon String Buffer Synthesis
      const pat = [164.81, 246.94, 329.63, 392.0, 329.63, 246.94, 196.0, 293.66, 392.0, 493.88];
      let gi = 0;
      const pluck = () => {
        if (!isPlaying) return;
        const idx = gi++;
        const f = pat[idx % pat.length];
        const src = ctx.createBufferSource();
        src.buffer = createKarplusGuitarBuffer(ctx, f, 2.2);
        const body = ctx.createBiquadFilter();
        body.type = 'peaking';
        body.frequency.value = 210;
        body.Q.value = 1.2;
        body.gain.value = 4.0;
        const g = ctx.createGain();
        g.gain.value = 0.28;
        src.connect(body); body.connect(g);
        connectPan(ctx, g, outNode, ((idx % 4) - 1.5) * 0.16);
        src.start();
      };
      pluck();
      const gInt = setInterval(pluck, 520);
      bucketStops.push(() => clearInterval(gInt));
    } else if (id === 'bamboo-flute') {
      // Breath-infused Bansuri with narrow resonant breath noise + expressive meend glide
      const air = startNoiseBed(ctx, outNode, 'pink', 'bandpass', 1050, 2.4, 0.045);
      const scale = [392.0, 440.0, 493.88, 587.33, 659.25];
      const blowPhrase = () => {
        if (!isPlaying) return;
        const f1 = scale[Math.floor(Math.random() * scale.length)];
        const f2 = scale[Math.floor(Math.random() * scale.length)];
        const t0 = ctx.currentTime;
        const osc = ctx.createOscillator(), vib = ctx.createOscillator(), vg = ctx.createGain(), lp = ctx.createBiquadFilter(), g = ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(f1 * 0.96, t0);
        osc.frequency.exponentialRampToValueAtTime(f1, t0 + 0.18);
        osc.frequency.exponentialRampToValueAtTime(f2, t0 + 1.45);
        lp.type = 'lowpass'; lp.frequency.value = f1 * 2.2;
        vib.frequency.value = 5.0; vg.gain.value = 4.5;
        vib.connect(vg); vg.connect(osc.frequency); vib.start(t0);
        g.gain.setValueAtTime(0.0005, t0);
        g.gain.linearRampToValueAtTime(0.11, t0 + 0.42);
        g.gain.linearRampToValueAtTime(0.075, t0 + 1.85);
        g.gain.exponentialRampToValueAtTime(0.0006, t0 + 2.75);
        osc.connect(lp); lp.connect(g); connectPan(ctx, g, outNode, 0.1);
        osc.start(t0); osc.stop(t0 + 2.85); vib.stop(t0 + 2.85);
      };
      blowPhrase();
      const fi = setInterval(blowPhrase, 3150);
      bucketStops.push(() => { clearInterval(fi); try { air.src.stop(); } catch (e) {} });
    } else if (id === 'tanpura-drone') {
      // Smooth Jawari sweeping resonance on Sa-Pa-Sa-Sa strings
      const seq = [196.0, 261.63, 261.63, 130.81];
      let ti = 0;
      const droneOsc = ctx.createOscillator(), dg = ctx.createGain();
      droneOsc.type = 'sine'; droneOsc.frequency.value = 130.81; dg.gain.value = 0.08;
      droneOsc.connect(dg); dg.connect(outNode); droneOsc.start();
      const pluckT = () => {
        if (!isPlaying) return;
        const f = seq[ti++ % seq.length];
        const t0 = ctx.currentTime;
        const osc = ctx.createOscillator(), bp = ctx.createBiquadFilter(), g = ctx.createGain();
        osc.type = 'sawtooth'; osc.frequency.value = f;
        bp.type = 'bandpass';
        bp.frequency.setValueAtTime(f * 2.0, t0);
        bp.frequency.exponentialRampToValueAtTime(f * 5.2, t0 + 0.85);
        bp.frequency.exponentialRampToValueAtTime(f * 2.1, t0 + 2.1);
        bp.Q.value = 1.9;
        g.gain.setValueAtTime(0.0005, t0);
        g.gain.linearRampToValueAtTime(0.14, t0 + 0.08);
        g.gain.exponentialRampToValueAtTime(0.0008, t0 + 2.35);
        osc.connect(bp); bp.connect(g); g.connect(outNode); osc.start(t0); osc.stop(t0 + 2.4);
      };
      pluckT();
      const tInt = setInterval(pluckT, 1180);
      bucketStops.push(() => { clearInterval(tInt); try { droneOsc.stop(); } catch (e) {} });
    } else if (id === 'gamma-40hz' || id === 'alpha-10hz') {
      const baseF = id === 'gamma-40hz' ? 200 : 180;
      const diff = id === 'gamma-40hz' ? 40 : 10;
      const merger = ctx.createChannelMerger(2);
      const oL = ctx.createOscillator(), oR = ctx.createOscillator(), bg = ctx.createGain();
      oL.type = 'sine'; oL.frequency.value = baseF;
      oR.type = 'sine'; oR.frequency.value = baseF + diff;
      oL.connect(merger, 0, 0);
      oR.connect(merger, 0, 1);
      bg.gain.value = 0.13;
      merger.connect(bg); bg.connect(outNode);
      oL.start(); oR.start();
      const soft = startNoiseBed(ctx, outNode, 'brown', 'lowpass', 140, 0, 0.18);
      bucketStops.push(() => { try { oL.stop(); oR.stop(); soft.src.stop(); } catch (e) {} });
    } else if (id === 'pink-white-blend') {
      const pink = startNoiseBed(ctx, outNode, 'pink', 'lowpass', 1700, 0, 0.42);
      const white = startNoiseBed(ctx, outNode, 'white', 'bandpass', 2200, 0.65, 0.12);
      bucketStops.push(() => { try { pink.src.stop(); white.src.stop(); } catch (e) {} });
    } else if (id === 'night-train') {
      const cabin = startNoiseBed(ctx, outNode, 'brown', 'lowpass', 150, 0, 0.44);
      const clack = (delay) => {
        const t0 = ctx.currentTime + delay;
        const s = ctx.createBufferSource();
        s.buffer = getNoiseBuffer(ctx, 0.055, 'pink');
        const bp = ctx.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = 320; bp.Q.value = 2.0;
        const g = ctx.createGain();
        g.gain.setValueAtTime(0.32, t0);
        g.gain.exponentialRampToValueAtTime(0.001, t0 + 0.052);
        s.connect(bp); bp.connect(g); connectPan(ctx, g, outNode, -0.15); s.start(t0);
      };
      const cycle = () => {
        if (!isPlaying) return;
        clack(0); clack(0.16); clack(0.62); clack(0.78);
      };
      cycle();
      const ti = setInterval(cycle, 1320);
      bucketStops.push(() => { clearInterval(ti); try { cabin.src.stop(); } catch (e) {} });
    } else if (id === 'vintage-clock') {
      let odd = false;
      const tick = () => {
        if (!isPlaying) return;
        const freq = odd ? 1680 : 2280;
        odd = !odd;
        const s = ctx.createBufferSource(); s.buffer = getNoiseBuffer(ctx, 0.025, 'white');
        const bp = ctx.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = freq; bp.Q.value = 7.0;
        const g = ctx.createGain();
        g.gain.setValueAtTime(0.4, ctx.currentTime);
        g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.022);
        s.connect(bp); bp.connect(g); g.connect(outNode); s.start();
      };
      tick();
      const ci = setInterval(tick, 1000);
      bucketStops.push(() => clearInterval(ci));
    } else if (id === 'book-cafe') {
      const murmur = startNoiseBed(ctx, outNode, 'pink', 'bandpass', 500, 0.85, 0.28);
      const lfo = ctx.createOscillator(), lg = ctx.createGain();
      lfo.frequency.value = 0.25; lg.gain.value = 0.07;
      lfo.connect(lg); lg.connect(murmur.gain.gain); lfo.start();
      let ct = null;
      const cup = () => {
        if (!isPlaying) return;
        const pan = Math.random() * 1.1 - 0.55;
        if (Math.random() < 0.55) {
          const osc = ctx.createOscillator(), g = ctx.createGain();
          osc.type = 'sine'; osc.frequency.value = 2650 + Math.random() * 850;
          g.gain.setValueAtTime(0.032, ctx.currentTime);
          g.gain.exponentialRampToValueAtTime(0.0006, ctx.currentTime + 0.16);
          osc.connect(g); connectPan(ctx, g, outNode, pan); osc.start(); osc.stop(ctx.currentTime + 0.17);
        } else {
          const s = ctx.createBufferSource(); s.buffer = getNoiseBuffer(ctx, 0.09, 'pink');
          const hp = ctx.createBiquadFilter(); hp.type = 'highpass'; hp.frequency.value = 1800;
          const g = ctx.createGain();
          g.gain.setValueAtTime(0.08, ctx.currentTime);
          g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.085);
          s.connect(hp); hp.connect(g); connectPan(ctx, g, outNode, pan); s.start();
        }
        ct = setTimeout(cup, 1900 + Math.random() * 2300);
      };
      cup();
      bucketStops.push(() => { if (ct) clearTimeout(ct); try { murmur.src.stop(); lfo.stop(); } catch (e) {} });
    } else if (id === 'monsoon-pond') {
      const water = startNoiseBed(ctx, outNode, 'pink', 'bandpass', 690, 0.9, 0.22);
      let ft = null;
      const croak = () => {
        if (!isPlaying) return;
        const pan = Math.random() * 1.2 - 0.6;
        const count = Math.random() < 0.5 ? 2 : 3;
        for (let k = 0; k < count; k++) {
          const osc = ctx.createOscillator(), bp = ctx.createBiquadFilter(), g = ctx.createGain();
          const t0 = ctx.currentTime + k * 0.22;
          osc.type = 'sawtooth';
          osc.frequency.setValueAtTime(140 + Math.random() * 32, t0);
          osc.frequency.linearRampToValueAtTime(182, t0 + 0.12);
          bp.type = 'bandpass'; bp.frequency.value = 450; bp.Q.value = 2.6;
          g.gain.setValueAtTime(0.001, t0);
          g.gain.linearRampToValueAtTime(0.11, t0 + 0.03);
          g.gain.exponentialRampToValueAtTime(0.001, t0 + 0.16);
          osc.connect(bp); bp.connect(g); connectPan(ctx, g, outNode, pan);
          osc.start(t0); osc.stop(t0 + 0.17);
        }
        ft = setTimeout(croak, 1500 + Math.random() * 1400);
      };
      croak();
      bucketStops.push(() => { if (ft) clearTimeout(ft); try { water.src.stop(); } catch (e) {} });
    } else if (id === 'temple-chimes') {
      const air = startNoiseBed(ctx, outNode, 'pink', 'bandpass', 600, 1.4, 0.1);
      const bells = [1046.5, 1174.66, 1318.51, 1567.98, 1760.0, 2093.0];
      let tt = null;
      const chime = () => {
        if (!isPlaying) return;
        const hits = 1 + Math.floor(Math.random() * 2);
        for (let h = 0; h < hits; h++) {
          const f = bells[Math.floor(Math.random() * bells.length)];
          const t0 = ctx.currentTime + h * 0.22;
          const pan = Math.random() * 1.1 - 0.55;
          [1, 2.41].forEach((r, idx) => {
            const osc = ctx.createOscillator(), g = ctx.createGain();
            osc.type = 'sine'; osc.frequency.value = f * r;
            g.gain.setValueAtTime(0.0005, t0);
            g.gain.linearRampToValueAtTime(idx === 0 ? 0.075 : 0.025, t0 + 0.014);
            g.gain.exponentialRampToValueAtTime(0.0004, t0 + 2.6);
            osc.connect(g); connectPan(ctx, g, outNode, pan); osc.start(t0); osc.stop(t0 + 2.7);
          });
        }
        tt = setTimeout(chime, 1300 + Math.random() * 1600);
      };
      chime();
      bucketStops.push(() => { if (tt) clearTimeout(tt); try { air.src.stop(); } catch (e) {} });
    } else if (id === 'cello-strings') {
      // Rich bowed Warm Cello & Strings ensemble chords with expressive vibrato
      const chords = [[130.81, 196.0, 261.63], [146.83, 220.0, 293.66], [110.0, 164.81, 220.0]];
      let ci = 0;
      const playCello = () => {
        if (!isPlaying) return;
        const ch = chords[ci++ % chords.length];
        const t0 = ctx.currentTime;
        ch.forEach((f, i) => {
          const osc = ctx.createOscillator(), vib = ctx.createOscillator(), vg = ctx.createGain(), lp = ctx.createBiquadFilter(), g = ctx.createGain();
          osc.type = 'sawtooth'; osc.frequency.value = f;
          vib.frequency.value = 4.6 + i * 0.3; vg.gain.value = 1.6;
          vib.connect(vg); vg.connect(osc.frequency); vib.start(t0);
          lp.type = 'lowpass'; lp.frequency.value = f * 3.1;
          g.gain.setValueAtTime(0.0005, t0);
          g.gain.linearRampToValueAtTime(0.075 / (i + 1), t0 + 0.9);
          g.gain.linearRampToValueAtTime(0.055 / (i + 1), t0 + 2.8);
          g.gain.exponentialRampToValueAtTime(0.0005, t0 + 4.4);
          osc.connect(lp); lp.connect(g); connectPan(ctx, g, outNode, (i - 1) * 0.25);
          osc.start(t0); osc.stop(t0 + 4.5); vib.stop(t0 + 4.5);
        });
      };
      playCello();
      const cInt = setInterval(playCello, 4100);
      bucketStops.push(() => clearInterval(cInt));
    } else if (id === 'kalimba-santoor') {
      // Wooden thumb piano & Santoor shimmering plucks
      const notes = [392.0, 440.0, 523.25, 587.33, 659.25, 783.99, 880.0];
      let ki = 0;
      const hit = () => {
        if (!isPlaying) return;
        const f = notes[(ki++ * 3 + Math.floor(Math.random() * 2)) % notes.length];
        const t0 = ctx.currentTime;
        const src = ctx.createBufferSource();
        src.buffer = createKarplusGuitarBuffer(ctx, f, 1.5);
        const bp = ctx.createBiquadFilter(); bp.type = 'peaking'; bp.frequency.value = f * 2; bp.gain.value = 4.5;
        const g = ctx.createGain(); g.gain.value = 0.24;
        src.connect(bp); bp.connect(g); connectPan(ctx, g, outNode, Math.random() * 0.8 - 0.4);
        src.start(t0);
        // Bright Santoor upper overtone ping
        const bell = ctx.createOscillator(), bg = ctx.createGain();
        bell.type = 'sine'; bell.frequency.value = f * 2.0;
        bg.gain.setValueAtTime(0.001, t0); bg.gain.linearRampToValueAtTime(0.04, t0 + 0.008); bg.gain.exponentialRampToValueAtTime(0.0004, t0 + 0.55);
        bell.connect(bg); connectPan(ctx, bg, outNode, Math.random() * 0.8 - 0.4);
        bell.start(t0); bell.stop(t0 + 0.6);
      };
      hit();
      const kInt = setInterval(hit, 460);
      bucketStops.push(() => clearInterval(kInt));
    } else if (id === 'rain-tent') {
      // Sheltered warm roof/tent interior rain + crisp canvas drum patters
      const shelter = startNoiseBed(ctx, outNode, 'brown', 'lowpass', 360, 0, 0.54);
      const roof = startNoiseBed(ctx, outNode, 'pink', 'bandpass', 1150, 0.9, 0.22);
      let rt = null;
      const patter = () => {
        if (!isPlaying) return;
        const s = ctx.createBufferSource(); s.buffer = getNoiseBuffer(ctx, 0.032, 'pink');
        const bp = ctx.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = 780 + Math.random() * 900; bp.Q.value = 3.2;
        const g = ctx.createGain(); g.gain.setValueAtTime(0.14 + Math.random() * 0.14, ctx.currentTime); g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.03);
        s.connect(bp); bp.connect(g); connectPan(ctx, g, outNode, Math.random() * 1.3 - 0.65); s.start();
        rt = setTimeout(patter, 60 + Math.random() * 110);
      };
      patter();
      bucketStops.push(() => { if (rt) clearTimeout(rt); try { shelter.src.stop(); roof.src.stop(); } catch (e) {} });
    } else if (id === 'mountain-stream') {
      // Babbling brook over river pebbles with gentle resonant water swells
      const flow = startNoiseBed(ctx, outNode, 'pink', 'bandpass', 920, 1.3, 0.32);
      const lfo = ctx.createOscillator(), lg = ctx.createGain();
      lfo.frequency.value = 0.65; lg.gain.value = 320;
      lfo.connect(lg); lg.connect(flow.filt.frequency); lfo.start();
      let st = null;
      const bubble = () => {
        if (!isPlaying) return;
        const osc = ctx.createOscillator(), bg = ctx.createGain();
        const f0 = 420 + Math.random() * 680;
        osc.type = 'sine'; osc.frequency.setValueAtTime(f0, ctx.currentTime); osc.frequency.exponentialRampToValueAtTime(f0 * 1.7, ctx.currentTime + 0.075);
        bg.gain.setValueAtTime(0.001, ctx.currentTime); bg.gain.linearRampToValueAtTime(0.06, ctx.currentTime + 0.015); bg.gain.exponentialRampToValueAtTime(0.0005, ctx.currentTime + 0.085);
        osc.connect(bg); connectPan(ctx, bg, outNode, Math.random() * 1.4 - 0.7); osc.start(); osc.stop(ctx.currentTime + 0.09);
        st = setTimeout(bubble, 95 + Math.random() * 190);
      };
      bubble();
      bucketStops.push(() => { if (st) clearTimeout(st); try { flow.src.stop(); lfo.stop(); } catch (e) {} });
    } else if (id === 'pen-paper-asmr') {
      // Calm study room quiet hum + gentle fountain-pen paper scratches & occasional page turn
      const room = startNoiseBed(ctx, outNode, 'brown', 'lowpass', 140, 0, 0.2);
      let pt = null;
      const scribble = () => {
        if (!isPlaying) return;
        const isPage = Math.random() < 0.18;
        const dur = isPage ? 0.24 : (0.04 + Math.random() * 0.06);
        const s = ctx.createBufferSource(); s.buffer = getNoiseBuffer(ctx, dur, isPage ? 'pink' : 'white');
        const bp = ctx.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = isPage ? 1600 : (2400 + Math.random() * 1200); bp.Q.value = isPage ? 0.9 : 2.8;
        const g = ctx.createGain();
        g.gain.setValueAtTime(0.001, ctx.currentTime);
        g.gain.linearRampToValueAtTime(isPage ? 0.12 : 0.085, ctx.currentTime + dur * 0.25);
        g.gain.exponentialRampToValueAtTime(0.0006, ctx.currentTime + dur);
        s.connect(bp); bp.connect(g); connectPan(ctx, g, outNode, Math.random() * 0.6 - 0.3); s.start();
        pt = setTimeout(scribble, isPage ? 950 : (140 + Math.random() * 240));
      };
      scribble();
      bucketStops.push(() => { if (pt) clearTimeout(pt); try { room.src.stop(); } catch (e) {} });
    } else {
      const br = startNoiseBed(ctx, outNode, 'brown', 'lowpass', 165, 0, 0.52);
      const p1 = ctx.createOscillator(), p2 = ctx.createOscillator(), pg = ctx.createGain();
      p1.type = 'sine'; p2.type = 'sine'; p1.frequency.value = 144; p2.frequency.value = 216;
      pg.gain.value = 0.055;
      p1.connect(pg); p2.connect(pg); pg.connect(outNode);
      p1.start(); p2.start();
      bucketStops.push(() => { try { br.src.stop(); p1.stop(); p2.stop(); } catch (e) {} });
    }
  }

  function stopAmbientSound() {
    isPlaying = false;
    stopFns.forEach((fn) => {
      try { fn(); } catch (e) {}
    });
    stopFns = [];
    [primaryGain, mixGain].forEach((gn) => {
      if (gn && audioCtx) {
        try { gn.gain.setTargetAtTime(0, audioCtx.currentTime, 0.04); } catch (e) {}
      }
    });
    applyOverlay();
  }

  function startAmbientSound(soundId) {
    stopAmbientSound();
    const ctx = unlockAudio();
    if (!ctx) return false;
    try {
      const busInput = ensureMasterBus(ctx);
      const ec = getEC();
      primaryGain = ctx.createGain();
      primaryGain.gain.value = Math.max(0.01, (ec.soundVolume / 100) * 0.58);
      primaryGain.connect(busInput);

      isPlaying = true;
      spawnTrack(soundId || ec.soundId || 'cozy-campfire', primaryGain, stopFns);

      if (ec.mixEnabled && ec.mixSoundId) {
        mixGain = ctx.createGain();
        mixGain.gain.value = Math.max(0.01, (ec.mixVolume / 100) * 0.58);
        mixGain.connect(busInput);
        spawnTrack(ec.mixSoundId, mixGain, stopFns);
      }

      if (ctx.state === 'suspended' && typeof ctx.resume === 'function') {
        ctx.resume().catch(() => {});
      }
      applyOverlay();
      return true;
    } catch (e) {
      isPlaying = false;
      return false;
    }
  }

  function renderPopoverContent(popEl) {
    const U = global.GrammarUtils;
    if (!popEl || !U) return;
    const prevPopScroll = popEl.scrollTop || 0;
    const prevListEl = popEl.querySelector('#ec-sound-list');
    const prevListScroll = prevListEl ? prevListEl.scrollTop : 0;
    const ec = getEC();
    const solar = getSolarInfo();
    popEl.innerHTML = '';

    // 0. Compact Popover Title & Mobile-Friendly Close Button
    const popHead = U.el('div', { class: 'ec-pop-header' }, [
      U.el('span', { class: 'ec-pop-title', text: '🕯️ Eye-Care & Focus Studio' }),
      U.el('button', {
        type: 'button',
        id: 'ec-close-btn',
        class: 'ec-close-btn',
        'aria-label': 'Close Eye-Care panel',
        text: '✕',
        onClick: () => {
          popEl.hidden = true;
          const b = document.getElementById('eyecare-btn');
          if (b) b.setAttribute('aria-expanded', 'false');
        }
      })
    ]);
    popEl.appendChild(popHead);

    // 1. Brightness Slider Row
    const brightRow = U.el('div', { class: 'ec-slider-row' });
    brightRow.appendChild(U.el('span', { 'aria-hidden': 'true', text: '🌙' }));
    const brightRange = U.el('input', {
      type: 'range',
      id: 'ec-brightness-slider',
      class: 'ec-range',
      min: '40',
      max: '100',
      value: String(ec.brightness),
      'aria-label': 'Screen brightness percentage'
    });
    const brightVal = U.el('span', { id: 'ec-brightness-val', class: 'ec-pct', text: ec.brightness + '%' });
    brightRange.addEventListener('input', () => {
      const v = parseInt(brightRange.value, 10) || 100;
      brightVal.textContent = v + '%';
      saveEC({ brightness: v });
    });
    brightRow.appendChild(brightRange);
    brightRow.appendChild(U.el('span', { 'aria-hidden': 'true', text: '☀️' }));
    brightRow.appendChild(brightVal);
    popEl.appendChild(brightRow);

    // 2. MILD Warmth + Manual/Auto Toggle Row
    const togglesRow = U.el('div', { class: 'ec-top-toggles' });
    const mildBtn = U.el('button', {
      type: 'button',
      id: 'ec-mild-btn',
      class: 'ec-mild-btn' + (ec.mildWarm ? ' is-active' : ''),
      'aria-pressed': String(Boolean(ec.mildWarm)),
      text: '🕯️ MILD'
    });
    mildBtn.addEventListener('click', () => {
      saveEC({ mildWarm: !getEC().mildWarm });
      renderPopoverContent(popEl);
    });

    const autoBtn = U.el('button', {
      type: 'button',
      id: 'ec-auto-btn',
      class: 'ec-auto-btn' + (ec.autoCycle ? ' is-auto' : ''),
      'aria-pressed': String(Boolean(ec.autoCycle)),
      text: ec.autoCycle ? '☀ Auto Sun' : '🎛️ Manual'
    });
    autoBtn.addEventListener('click', () => {
      saveEC({ autoCycle: !getEC().autoCycle });
      renderPopoverContent(popEl);
    });
    togglesRow.appendChild(mildBtn);
    togglesRow.appendChild(autoBtn);
    popEl.appendChild(togglesRow);

    // 3. Four Presets (Day / Cozy / Night / Candle)
    const presetGrid = U.el('div', { class: 'ec-presets-grid', id: 'ec-presets-row' });
    Object.keys(PRESETS).forEach((key) => {
      const p = PRESETS[key];
      const active = ec.warmth === key;
      const pBtn = U.el('button', {
        type: 'button',
        class: 'ec-preset-btn' + (active ? ' is-active' : ''),
        'data-ec-preset': key
      }, [
        U.el('span', { style: 'font-size:1.1rem;', text: p.icon }),
        U.el('span', { text: p.label })
      ]);
      pBtn.addEventListener('click', () => {
        saveEC({
          brightness: p.brightness,
          warmth: p.warmth,
          mildWarm: p.mildWarm,
          autoCycle: false
        });
        renderPopoverContent(popEl);
      });
      presetGrid.appendChild(pBtn);
    });
    popEl.appendChild(presetGrid);

    // 4. Solar Horizon Arc SVG + Local Cycle Info
    const svgNS = 'http://www.w3.org/2000/svg';
    const arcSvg = document.createElementNS(svgNS, 'svg');
    arcSvg.setAttribute('viewBox', '0 0 96 34');
    arcSvg.setAttribute('width', '88');
    arcSvg.setAttribute('height', '32');
    arcSvg.setAttribute('aria-hidden', 'true');
    const path = document.createElementNS(svgNS, 'path');
    path.setAttribute('d', 'M 6 28 Q 48 -6 90 28');
    path.setAttribute('fill', 'none');
    path.setAttribute('stroke', 'var(--border-strong)');
    path.setAttribute('stroke-width', '2');
    arcSvg.appendChild(path);
    const dotX = Math.round(6 + solar.progressPct * 84);
    const t = solar.progressPct;
    const dotY = Math.round((1 - t) * (1 - t) * 28 + 2 * (1 - t) * t * (-6) + t * t * 28);
    const dot = document.createElementNS(svgNS, 'circle');
    dot.setAttribute('cx', String(dotX));
    dot.setAttribute('cy', String(Math.max(5, Math.min(29, dotY))));
    dot.setAttribute('r', '4');
    dot.setAttribute('fill', solar.angle >= 0 ? 'var(--amber-cta)' : 'var(--primary)');
    arcSvg.appendChild(dot);

    const sunRow = U.el('div', { class: 'ec-sun-row', id: 'ec-sun-arc' }, [
      arcSvg,
      U.el('span', { text: solar.msg })
    ]);
    popEl.appendChild(sunRow);

    // 5. Primary Sound Controls + Collapsible In-Card Sound Picker (Zero overlapping native dropdown!)
    const activeSoundObj = SOUNDS.find((s) => s.id === ec.soundId) || SOUNDS[0];
    const soundBar = U.el('div', { class: 'ec-sound-bar' });
    const playBtn = U.el('button', {
      type: 'button',
      id: 'ec-sound-toggle-btn',
      class: 'btn ec-play-btn ' + (isPlaying ? 'btn-danger' : 'btn-outline'),
      'aria-label': isPlaying ? 'Stop ambient sound' : 'Play ambient sound',
      text: isPlaying ? '■' : '▶'
    });
    const soundSelBtn = U.el('button', {
      type: 'button',
      id: 'ec-sound-select',
      class: 'btn btn-outline ec-sound-select',
      'aria-expanded': String(listOpen),
      'aria-controls': 'ec-sound-list',
      title: 'Show / Hide 24 Focus Sounds'
    }, [
      U.el('span', { class: 'ec-sound-select-lbl', text: activeSoundObj.icon + ' ' + activeSoundObj.nameEn }),
      U.el('span', { style: 'flex:0 0 auto; font-size:0.75rem;', text: listOpen ? '▴' : '▾' })
    ]);
    const mixToggleBtn = U.el('button', {
      type: 'button',
      id: 'ec-mix-toggle-btn',
      class: 'btn ec-mix-btn ' + (ec.mixEnabled ? 'btn-primary' : 'btn-outline'),
      title: 'Mix a 2nd ambient sound layer simultaneously',
      text: ec.mixEnabled ? 'Mix ON' : '+ Mix'
    });

    playBtn.addEventListener('click', () => {
      if (isPlaying) {
        stopAmbientSound();
      } else {
        startAmbientSound(getEC().soundId);
      }
      renderPopoverContent(popEl);
    });

    soundSelBtn.addEventListener('click', () => {
      listOpen = !listOpen;
      renderPopoverContent(popEl);
    });

    mixToggleBtn.addEventListener('click', () => {
      const nextMix = !getEC().mixEnabled;
      mixListOpen = nextMix;
      saveEC({ mixEnabled: nextMix });
      if (isPlaying) startAmbientSound(getEC().soundId);
      renderPopoverContent(popEl);
    });

    soundBar.appendChild(playBtn);
    soundBar.appendChild(soundSelBtn);
    soundBar.appendChild(mixToggleBtn);
    popEl.appendChild(soundBar);

    if (listOpen) {
      const soundList = U.el('div', { class: 'ec-sound-list', id: 'ec-sound-list' });
      const catBar = U.el('div', { class: 'ec-cat-pills' });
      ['All', 'Music', 'Nature', 'Scene', 'Focus'].forEach((catName) => {
        const cBtn = U.el('button', {
          type: 'button',
          class: 'ec-cat-pill' + (soundCatFilter === catName ? ' is-active' : ''),
          text: catName
        });
        cBtn.addEventListener('click', () => {
          soundCatFilter = catName;
          renderPopoverContent(popEl);
        });
        catBar.appendChild(cBtn);
      });
      soundList.appendChild(catBar);

      SOUNDS.filter((s) => soundCatFilter === 'All' || s.cat === soundCatFilter).forEach((snd) => {
        const row = U.el('button', {
          type: 'button',
          class: 'ec-sound-item' + (ec.soundId === snd.id ? ' is-selected' : ''),
          'data-ec-sound': snd.id
        }, [
          U.el('span', { text: snd.icon }),
          U.el('span', { style: 'flex:1 1 auto;', text: snd.nameEn + (ec.soundId === snd.id && isPlaying ? ' (Playing)' : '') }),
          U.el('span', { style: 'font-size:0.68rem; color:var(--text-muted);', text: snd.cat })
        ]);
        row.addEventListener('click', () => {
          saveEC({ soundId: snd.id });
          startAmbientSound(snd.id);
          renderPopoverContent(popEl);
        });
        soundList.appendChild(row);
      });
      popEl.appendChild(soundList);
    }

    // 6. Primary Volume Bar Row (🔊 —●— XX%) + Live Waveform Visualizer + Tone / Combos / Sleep / Local MP3
    const volRow = U.el('div', { class: 'ec-slider-row', style: 'padding-top:2px;' });
    const volVal = U.el('span', { id: 'ec-sound-vol-val', class: 'ec-pct', text: ec.soundVolume + '%' });
    const volFull = U.el('input', {
      type: 'range',
      id: 'ec-sound-vol',
      class: 'ec-range',
      min: '0',
      max: '100',
      value: String(ec.soundVolume),
      title: 'Primary Sound Volume / मुख्य ध्वनि स्तर',
      'aria-label': 'Primary sound volume'
    });
    volFull.addEventListener('input', () => {
      const v = parseInt(volFull.value, 10) || 0;
      volVal.textContent = v + '%';
      saveEC({ soundVolume: v });
      if (primaryGain && audioCtx) {
        try { primaryGain.gain.setTargetAtTime((v / 100) * 0.58, audioCtx.currentTime, 0.05); } catch (e) {}
      }
      if (localAudioEl) localAudioEl.volume = Math.min(1, v / 100);
    });
    volRow.appendChild(U.el('span', { 'aria-hidden': 'true', text: '🔊' }));
    volRow.appendChild(volFull);
    volRow.appendChild(volVal);
    popEl.appendChild(volRow);

    // 10-Bar Live Audio Waveform Visualizer (#ec-visualizer-bars)
    const vizBox = U.el('div', { class: 'ec-visualizer', id: 'ec-visualizer-bars', 'aria-hidden': 'true' });
    const vizBars = [];
    for (let vi = 0; vi < 10; vi++) {
      const bar = U.el('span', { class: 'ec-viz-bar' });
      vizBars.push(bar);
      vizBox.appendChild(bar);
    }
    popEl.appendChild(vizBox);

    if (vizRafId) { cancelAnimationFrame(vizRafId); vizRafId = null; }
    const freqData = new Uint8Array(32);
    function tickViz() {
      if (!document.body.contains(vizBox) || popEl.hidden) {
        vizRafId = null;
        return;
      }
      const reduceMotion = document.documentElement.getAttribute('data-reduced-motion') === 'true';
      if (isPlaying && masterBus && masterBus.analyser && !reduceMotion) {
        masterBus.analyser.getByteFrequencyData(freqData);
        vizBars.forEach((b, idx) => {
          const val = freqData[idx * 2] || 0;
          b.style.height = Math.max(4, Math.min(18, Math.round((val / 255) * 18) + 3)) + 'px';
        });
      } else {
        vizBars.forEach((b, idx) => {
          b.style.height = isPlaying ? (6 + (idx % 3) * 4) + 'px' : '4px';
        });
      }
      if (isPlaying && !reduceMotion) {
        vizRafId = requestAnimationFrame(tickViz);
      } else {
        vizRafId = null;
      }
    }
    tickViz();

    // 1-Click Scene Mixer Combos
    const comboRow = U.el('div', { class: 'ec-combos-row', id: 'ec-scene-combos' });
    SCENE_COMBOS.forEach((cb) => {
      const activeCombo = isPlaying && ec.mixEnabled && ec.soundId === cb.primary && ec.mixSoundId === cb.mix;
      const cBtn = U.el('button', {
        type: 'button',
        class: 'ec-combo-pill' + (activeCombo ? ' is-active' : ''),
        'data-ec-combo': cb.id,
        text: cb.label
      });
      cBtn.addEventListener('click', () => {
        saveEC({ soundId: cb.primary, mixEnabled: true, mixSoundId: cb.mix });
        startAmbientSound(cb.primary);
        renderPopoverContent(popEl);
      });
      comboRow.appendChild(cBtn);
    });
    popEl.appendChild(comboRow);

    // Acoustic Tone Modes + Auto Voice Ducking + Sleep Fade-Out + Local File Upload
    const toneRow = U.el('div', { class: 'ec-tone-row', id: 'ec-tone-row' });
    [['warm', 'Warm'], ['natural', 'Natural'], ['crisp', 'Crisp']].forEach(([tid, tlbl]) => {
      const tBtn = U.el('button', {
        type: 'button',
        class: 'ec-combo-pill' + ((ec.toneMode || 'natural') === tid ? ' is-active' : ''),
        'data-ec-tone': tid,
        text: tlbl
      });
      tBtn.addEventListener('click', () => {
        saveEC({ toneMode: tid });
        applyToneSettings();
        renderPopoverContent(popEl);
      });
      toneRow.appendChild(tBtn);
    });

    const duckBtn = U.el('button', {
      type: 'button',
      id: 'ec-duck-toggle',
      class: 'ec-combo-pill' + (ec.voiceDucking !== false ? ' is-active' : ''),
      title: 'Automatically lower background sound when speaking words',
      text: ec.voiceDucking !== false ? '🔉 Duck: ON' : '🔉 Duck: OFF'
    });
    duckBtn.addEventListener('click', () => {
      saveEC({ voiceDucking: ec.voiceDucking === false });
      renderPopoverContent(popEl);
    });
    toneRow.appendChild(duckBtn);

    const sleepBtn = U.el('button', {
      type: 'button',
      id: 'ec-sleep-btn',
      class: 'ec-combo-pill' + (sleepRemainingSec > 0 ? ' is-active' : ''),
      text: sleepRemainingSec > 0 ? ('💤 ' + Math.ceil(sleepRemainingSec / 60) + 'm Fade') : '💤 Sleep'
    });
    sleepBtn.addEventListener('click', () => {
      const curM = ec.sleepMinutes || 0;
      const nextM = curM === 0 ? 15 : (curM === 15 ? 30 : 0);
      saveEC({ sleepMinutes: nextM });
      startSleepTimer(nextM);
      renderPopoverContent(popEl);
    });
    toneRow.appendChild(sleepBtn);

    const fileIn = U.el('input', { type: 'file', accept: 'audio/*', id: 'ec-local-audio-input', class: 'sr-only' });
    fileIn.addEventListener('change', () => {
      const f = fileIn.files && fileIn.files[0];
      if (!f) return;
      if (localAudioUrl) try { URL.revokeObjectURL(localAudioUrl); } catch (e) {}
      localAudioUrl = URL.createObjectURL(f);
      localFileName = f.name;
      if (!localAudioEl) {
        localAudioEl = new Audio();
        localAudioEl.loop = true;
      }
      localAudioEl.src = localAudioUrl;
      localAudioEl.volume = Math.min(1, (getEC().soundVolume || 45) / 100);
      localAudioEl.play().then(() => { localAudioPlaying = true; renderPopoverContent(popEl); }).catch(() => {});
    });
    const localBtn = U.el('button', {
      type: 'button',
      id: 'ec-local-audio-btn',
      class: 'ec-combo-pill' + (localAudioPlaying ? ' is-active' : ''),
      title: 'Play your own offline MP3 / WAV / OGG track',
      text: localFileName ? ('📁 ' + localFileName.slice(0, 12)) : '📁 My Audio'
    });
    localBtn.addEventListener('click', () => {
      if (localAudioPlaying && localAudioEl) {
        localAudioEl.pause();
        localAudioPlaying = false;
        renderPopoverContent(popEl);
      } else {
        fileIn.click();
      }
    });
    toneRow.appendChild(fileIn);
    toneRow.appendChild(localBtn);
    popEl.appendChild(toneRow);

    // 7. Multi-Sound Mixer (In-card Layer 2 Picker + Separate Volume — zero floating native dropdown!)
    if (ec.mixEnabled) {
      const activeMixObj = SOUNDS.find((s) => s.id === ec.mixSoundId) || SOUNDS[0];
      const mixBox = U.el('div', { class: 'ec-mixer-box', id: 'ec-mixer-box' });
      mixBox.appendChild(U.el('div', { class: 'ec-mixer-head' }, [
        U.el('span', { text: '🎚️ Layer 2 Mixer / दूसरी ध्वनि साथ बजाएँ' })
      ]));
      const mixSelBtn = U.el('button', {
        type: 'button',
        id: 'ec-mix-select',
        class: 'btn btn-outline ec-sound-select',
        'aria-expanded': String(mixListOpen),
        'aria-controls': 'ec-mix-list'
      }, [
        U.el('span', { class: 'ec-sound-select-lbl', text: activeMixObj.icon + ' ' + activeMixObj.nameEn }),
        U.el('span', { style: 'flex:0 0 auto; font-size:0.75rem;', text: mixListOpen ? '▴' : '▾' })
      ]);
      mixSelBtn.addEventListener('click', () => {
        mixListOpen = !mixListOpen;
        renderPopoverContent(popEl);
      });
      mixBox.appendChild(mixSelBtn);

      if (mixListOpen) {
        const mixList = U.el('div', { class: 'ec-sound-list', id: 'ec-mix-list', style: 'max-height:118px;' });
        SOUNDS.forEach((snd) => {
          const mRow = U.el('button', {
            type: 'button',
            class: 'ec-sound-item' + (ec.mixSoundId === snd.id ? ' is-selected' : ''),
            'data-ec-mix-sound': snd.id
          }, [
            U.el('span', { text: snd.icon }),
            U.el('span', { style: 'flex:1 1 auto;', text: snd.nameEn }),
            U.el('span', { style: 'font-size:0.68rem; color:var(--text-muted);', text: snd.cat })
          ]);
          mRow.addEventListener('click', () => {
            saveEC({ mixSoundId: snd.id });
            if (isPlaying) startAmbientSound(getEC().soundId);
            mixListOpen = false;
            renderPopoverContent(popEl);
          });
          mixList.appendChild(mRow);
        });
        mixBox.appendChild(mixList);
      }

      const mVolRow = U.el('div', { class: 'ec-slider-row' });
      const mVolVal = U.el('span', { id: 'ec-mix-vol-val', class: 'ec-pct', text: ec.mixVolume + '%' });
      const mVolRange = U.el('input', {
        type: 'range',
        id: 'ec-mix-vol',
        class: 'ec-range',
        min: '0',
        max: '100',
        value: String(ec.mixVolume),
        'aria-label': 'Layer 2 mixer volume'
      });
      mVolRange.addEventListener('input', () => {
        const v = parseInt(mVolRange.value, 10) || 0;
        mVolVal.textContent = v + '%';
        saveEC({ mixVolume: v });
        if (mixGain && audioCtx) {
          try { mixGain.gain.setTargetAtTime((v / 100) * 0.55, audioCtx.currentTime, 0.05); } catch (e) {}
        }
      });
      mVolRow.appendChild(U.el('span', { 'aria-hidden': 'true', text: '🎛️' }));
      mVolRow.appendChild(mVolRange);
      mVolRow.appendChild(mVolVal);
      mixBox.appendChild(mVolRow);
      popEl.appendChild(mixBox);
    }

    // 6. Study Pomodoro Focus Timer + Ambient Sound Auto-Sync
    const timerBox = U.el('div', { class: 'ec-timer-box', id: 'ec-timer-box' });
    const tTop = U.el('div', { class: 'ec-timer-top' }, [
      U.el('span', { style: 'font-size:0.78rem; font-weight:800; color:var(--text-primary);', text: '⏱️ Study Focus Timer' }),
      U.el('span', { class: 'ec-timer-readout', id: 'ec-timer-readout', text: formatMMSS(timerSeconds) })
    ]);
    timerBox.appendChild(tTop);

    const tBtns = U.el('div', { style: 'display:flex; flex-wrap:wrap; gap:5px;' });
    [
      [25, '25m Focus'],
      [15, '15m Sprint'],
      [5, '5m Break']
    ].forEach(([mins, lbl]) => {
      const pBtn = U.el('button', {
        type: 'button',
        class: 'btn btn-xs ' + (timerTotalSeconds === mins * 60 ? 'btn-primary' : 'btn-outline'),
        'data-ec-timer-min': String(mins),
        text: lbl
      });
      pBtn.addEventListener('click', () => {
        startFocusTimer(mins);
        renderPopoverContent(popEl);
      });
      tBtns.appendChild(pBtn);
    });

    const toggleTBtn = U.el('button', {
      type: 'button',
      id: 'ec-timer-toggle-btn',
      class: 'btn btn-xs ' + (timerRunning ? 'btn-danger' : 'btn-amber'),
      text: timerRunning ? '⏸ Pause' : '▶ Start'
    });
    toggleTBtn.addEventListener('click', () => {
      if (timerRunning) {
        pauseFocusTimer();
      } else {
        startFocusTimer();
      }
      renderPopoverContent(popEl);
    });
    tBtns.appendChild(toggleTBtn);

    const resetTBtn = U.el('button', {
      type: 'button',
      id: 'ec-timer-reset-btn',
      class: 'btn btn-xs btn-outline',
      text: '↺ Reset'
    });
    resetTBtn.addEventListener('click', () => {
      resetFocusTimer();
      renderPopoverContent(popEl);
    });
    tBtns.appendChild(resetTBtn);
    timerBox.appendChild(tBtns);

    timerBox.appendChild(U.el('div', {
      id: 'ec-timer-status',
      style: 'font-size:0.7rem; color:' + (timerDoneNote ? 'var(--success-text)' : 'var(--text-secondary)') + '; font-weight:600;',
      text: timerDoneNote
        ? '🔔 Focus session complete! Great job! / ध्यान सत्र पूरा हुआ!'
        : 'Auto-plays Focus Sound & rings Tibetan Bell 🔔 when done.'
    }));
    popEl.appendChild(timerBox);

    // Preserve scroll positions across re-renders so smartphone scrolling stays anchored
    popEl.scrollTop = prevPopScroll;
    const nextListEl = popEl.querySelector('#ec-sound-list');
    if (nextListEl && prevListScroll) nextListEl.scrollTop = prevListScroll;
  }

  function formatMMSS(sec) {
    const s = Math.max(0, Math.floor(sec));
    const m = Math.floor(s / 60);
    const r = s % 60;
    return String(m).padStart(2, '0') + ':' + String(r).padStart(2, '0');
  }

  function updateTimerUI() {
    const formatted = formatMMSS(timerSeconds);
    const readout = document.getElementById('ec-timer-readout');
    if (readout) readout.textContent = formatted;
    const homeReadout = document.getElementById('home-timer-readout');
    if (homeReadout) homeReadout.textContent = formatted;
    const homeStatus = document.getElementById('home-timer-status');
    if (homeStatus) {
      homeStatus.textContent = timerDoneNote
        ? '🔔 Complete! Break time!'
        : (timerRunning ? '● Focus running' : (isPlaying ? '🔊 Sound active' : 'Ready'));
    }
    const badge = document.getElementById('eyecare-timer-badge');
    const btn = document.getElementById('eyecare-btn');
    if (badge) {
      if (timerRunning) {
        badge.textContent = formatted;
        badge.hidden = false;
      } else {
        badge.hidden = true;
      }
    }
    if (btn) btn.classList.toggle('has-timer', timerRunning);
  }

  function getTimerState() {
    return {
      timerSeconds,
      timerTotalSeconds,
      timerRunning,
      timerDoneNote,
      isPlaying
    };
  }

  function startSleepTimer(minutes) {
    if (sleepInterval) { clearInterval(sleepInterval); sleepInterval = null; }
    sleepRemainingSec = Math.max(0, Math.round((minutes || 0) * 60));
    if (sleepRemainingSec <= 0) return;
    sleepInterval = setInterval(() => {
      sleepRemainingSec = Math.max(0, sleepRemainingSec - 1);
      if (sleepRemainingSec <= 8 && sleepRemainingSec > 0 && audioCtx && primaryGain) {
        const ratio = sleepRemainingSec / 8;
        try {
          primaryGain.gain.setTargetAtTime((getEC().soundVolume / 100) * 0.58 * ratio, audioCtx.currentTime, 0.25);
          if (mixGain) mixGain.gain.setTargetAtTime((getEC().mixVolume / 100) * 0.58 * ratio, audioCtx.currentTime, 0.25);
        } catch (e) {}
      }
      if (sleepRemainingSec === 0) {
        clearInterval(sleepInterval);
        sleepInterval = null;
        stopAmbientSound();
        if (localAudioEl) { try { localAudioEl.pause(); localAudioPlaying = false; } catch (e) {} }
      }
    }, 1000);
  }

  function toggleAmbientSound(soundId) {
    if (soundId) saveEC({ soundId: soundId });
    if (isPlaying && !soundId) {
      stopAmbientSound();
    } else {
      startAmbientSound(soundId || getEC().soundId);
    }
    updateTimerUI();
    return isPlaying;
  }

  function playCompletionBell() {
    try {
      const AC = global.AudioContext || global.webkitAudioContext;
      if (!AC) return;
      const ctx = audioCtx || new AC();
      if (ctx.state === 'suspended') ctx.resume();
      const now = ctx.currentTime;
      [432, 864, 1296].forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now);
        const peak = idx === 0 ? 0.22 : (idx === 1 ? 0.1 : 0.05);
        g.gain.setValueAtTime(0.001, now);
        g.gain.exponentialRampToValueAtTime(peak, now + 0.04);
        g.gain.exponentialRampToValueAtTime(0.0005, now + 2.4);
        osc.connect(g);
        g.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 2.45);
      });
    } catch (e) {}
  }

  function startFocusTimer(mins) {
    if (typeof mins === 'number' && mins > 0) {
      timerTotalSeconds = mins * 60;
      timerSeconds = mins * 60;
    } else if (timerSeconds <= 0) {
      timerSeconds = timerTotalSeconds;
    }
    timerDoneNote = false;
    if (timerInterval) {
      clearInterval(timerInterval);
      timerInterval = null;
    }
    timerRunning = true;
    if (!isPlaying) {
      startAmbientSound(getEC().soundId);
    }
    updateTimerUI();
    timerInterval = setInterval(() => {
      if (!timerRunning) return;
      timerSeconds -= 1;
      if (timerSeconds <= 0) {
        timerSeconds = 0;
        timerRunning = false;
        timerDoneNote = true;
        clearInterval(timerInterval);
        timerInterval = null;
        stopAmbientSound();
        playCompletionBell();
        updateTimerUI();
        const pop = document.getElementById('eyecare-popover');
        if (pop && !pop.hidden) renderPopoverContent(pop);
        return;
      }
      updateTimerUI();
    }, 1000);
  }

  function pauseFocusTimer() {
    if (timerInterval) {
      clearInterval(timerInterval);
      timerInterval = null;
    }
    timerRunning = false;
    updateTimerUI();
  }

  function resetFocusTimer() {
    if (timerInterval) {
      clearInterval(timerInterval);
      timerInterval = null;
    }
    timerRunning = false;
    timerDoneNote = false;
    timerSeconds = timerTotalSeconds;
    updateTimerUI();
  }

  function init() {
    applyOverlay();
    const btn = document.getElementById('eyecare-btn');
    const pop = document.getElementById('eyecare-popover');
    if (!btn || !pop) return;

    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const dp = document.getElementById('display-prefs-popover');
      const dBtn = document.getElementById('display-prefs-btn');
      if (dp && !dp.hidden) {
        dp.hidden = true;
        if (dBtn) dBtn.setAttribute('aria-expanded', 'false');
      }
      const willOpen = pop.hidden;
      pop.hidden = !willOpen;
      btn.setAttribute('aria-expanded', String(willOpen));
      if (willOpen) renderPopoverContent(pop);
    });

    pop.addEventListener('pointerdown', unlockAudio, { passive: true });
    pop.addEventListener('click', (e) => e.stopPropagation());

    document.addEventListener('click', (e) => {
      if (!pop.hidden) {
        if (e.target && (!document.contains(e.target) || pop.contains(e.target) || btn.contains(e.target))) return;
        pop.hidden = true;
        btn.setAttribute('aria-expanded', 'false');
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !pop.hidden) {
        pop.hidden = true;
        btn.setAttribute('aria-expanded', 'false');
      }
    });
  }

  global.GrammarEyeCare = {
    init,
    applyOverlay,
    startAmbientSound,
    stopAmbientSound,
    toggleAmbientSound,
    setVoiceDucking,
    applyToneSettings,
    startFocusTimer,
    pauseFocusTimer,
    resetFocusTimer,
    getTimerState,
    getEC,
    saveEC
  };
})(window);
