// Load only the variants of the chosen note or hit, even with a local copy opened via file://.
const pendingSamples = new Map();
function sampleData(folder, collection, index, variant) {
  const src = 'assets/' + folder + '/' + index + '.js?v=bass1';
  if (!pendingSamples.has(src)) {
    pendingSamples.set(
      src,
      new Promise((resolve, reject) => {
        const script = document.createElement('script');
        script.src = src;
        script.onload = () => (collection[index] ? resolve(collection[index]) : script.onerror());
        script.onerror = () => {
          pendingSamples.delete(src);
          script.remove();
          reject(new Error('Audio'));
        };
        document.head.append(script);
      }),
    );
  }
  return pendingSamples.get(src).then((row) => row[variant]);
}
// One clock for all the tracks. Swapping a sound preserves the band's position.
const engine = (() => {
  let ctx,
    strips,
    mix,
    monitor,
    meter,
    bins,
    decoded,
    sources = [];
  let position = 0,
    startedAt = 0,
    playing = false,
    loading = false,
    animation;
  const local = new Map();
  let sequence = null;
  let score = false;
  // The score scheduler owns its transport. It feeds the same input strips
  // as the demo and the recorder, never a separate monitor or destination.
  function setScore(enabled) {
    if (score === enabled) return;
    if (score) scoreStudio.pause();
    halt(true);
    stopPreview();
    sequence = null;
    $('sequence-banner').hidden = true;
    score = enabled;
    $('score-banner').hidden = !enabled;
    cue = null;
    isolated = false;
    clearPractice();
    playerLabel();
  }
  function scoreState(running) {
    if (!score) return;
    if (!running) {
      halt(true);
      return;
    }
    sync();
    playing = true;
    frame();
    playerLabel();
  }
  function setSequence(tracks) {
    if (score) setScore(false);
    if (sequence === tracks) return;
    halt(true);
    sequence = tracks;
    $('sequence-banner').hidden = !tracks;
    playerLabel();
  }
  function audioContext() {
    if (!ctx) setup();
    return ctx;
  }
  let activeHit = null,
    activePick = null;
  let previewNode;
  const amp = (db) => (db <= -80 ? 0 : 10 ** (db / 20));

  function processor() {
    const trim = ctx.createGain();
    let tail = trim;
    function add(node) {
      tail.connect(node);
      tail = node;
      return node;
    }
    const filters = Array.from({ length: 5 }, (_, i) => {
      const node = add(ctx.createBiquadFilter());
      node.type = i ? 'peaking' : 'highpass';
      node.Q.value = i ? 1 : -3.01;
      return node;
    });
    const detector = add(ctx.createAnalyser());
    detector.fftSize = 1024;
    const gate = add(ctx.createGain());
    const comp = add(ctx.createDynamicsCompressor());
    const pan = add(ctx.createStereoPanner());
    const level = add(ctx.createGain());
    // CUE listens post-processing, before ON and the channel fader.
    const cueTap = ctx.createGain();
    cueTap.gain.value = 0;
    pan.connect(cueTap).connect(monitor);
    return {
      trim,
      filters,
      detector,
      gate,
      comp,
      pan,
      level,
      cueTap,
      samples: new Float32Array(detector.fftSize),
      holdUntil: 0,
      peak: 0,
    };
  }

  function setup() {
    ctx = new AudioContext({ sampleRate: 48000 });
    monitor = ctx.createGain();
    mix = processor();
    mix.level.connect(monitor);
    strips = demoTracks.map(() => {
      const strip = processor();
      strip.level.connect(mix.trim);
      return strip;
    });
    const limiter = ctx.createDynamicsCompressor();
    limiter.threshold.value = -4;
    limiter.knee.value = 1;
    limiter.ratio.value = 20;
    limiter.attack.value = 0.003;
    limiter.release.value = 0.15;
    meter = ctx.createAnalyser();
    meter.fftSize = 4096;
    meter.minDecibels = -96;
    meter.maxDecibels = -18;
    bins = new Uint8Array(meter.frequencyBinCount);
    monitor.connect(limiter).connect(meter).connect(ctx.destination);
  }

  // Don't enqueue events for unchanged parameters while dragging a point.
  const targets = new WeakMap();
  function smooth(param, value, time = 0.012) {
    if (targets.get(param) === value) return;
    targets.set(param, value);
    if (!playing) {
      param.cancelScheduledValues(ctx.currentTime);
      param.value = value;
    } else param.setTargetAtTime(value, ctx.currentTime, time);
  }
  function apply(strip, c, enabled, listen) {
    smooth(strip.trim.gain, amp(c.trim));
    strip.filters.forEach((filter, i) => {
      const [hz, g, q] = c.bands[i];
      smooth(filter.frequency, i || c.hpf ? hz : 0);
      if (i) {
        smooth(filter.Q, q);
        smooth(filter.gain, c.eq ? g : 0);
      }
    });
    smooth(strip.comp.threshold, c.thr);
    smooth(strip.comp.ratio, c.comp ? c.ratio : 1);
    smooth(strip.comp.attack, c.attack / 1000);
    smooth(strip.comp.release, c.release / 1000);
    smooth(strip.pan.pan, c.pan / 100);
    if (!c.gate) smooth(strip.gate.gain, 1);
    smooth(strip.level.gain, enabled && c.on ? amp(c.fader) : 0);
    smooth(strip.cueTap.gain, listen ? 1 : 0);
  }
  function sync() {
    if (!ctx) return;
    if (playing && !score && (activeHit !== practiceHit || activePick !== pickLine)) {
      const changed = new Set();
      if (activeHit) changed.add(activeHit.id);
      if (practiceHit) changed.add(practiceHit.id);
      if (activePick !== pickLine) changed.add(3);
      const now = ctx.currentTime;
      for (const id of changed) {
        sources[id].stop();
        sources[id].disconnect();
        startSource(id, now, position + Math.max(0, now - startedAt));
      }
      activeHit = practiceHit;
      activePick = pickLine;
    }
    strips.forEach((s, id) => apply(s, channels[id], audible(id), cue === id));
    apply(mix, channels[16], cue === null, cue === 16);
    smooth(monitor.gain, (0.65 * phones) / 100);
  }
  function measure(strip, c) {
    strip.detector.getFloatTimeDomainData(strip.samples);
    let sum = 0;
    for (const v of strip.samples) sum += v * v;
    const db = 10 * Math.log10(sum / strip.samples.length + 1e-12);
    strip.peak = Math.max(strip.peak * 0.87, Math.max(0, 1 + db / 65));
    if (!c.gate) return;
    if (db > c.gthr) strip.holdUntil = ctx.currentTime + c.hold / 1000;
    const open = ctx.currentTime < strip.holdUntil;
    smooth(strip.gate.gain, open ? 1 : 0.01, (open ? c.gattack : c.grelease) / 3000);
  }
  function frame() {
    if (!playing) return;
    strips.forEach((s, id) => measure(s, channels[id]));
    measure(mix, channels[16]);
    meter.getByteFrequencyData(bins);
    const level = Math.max(...bins) / 255;
    drawGraph((f) => bins[Math.round((f * meter.fftSize) / ctx.sampleRate)] / 255);
    document.querySelectorAll('.meter i').forEach((bar, i) => {
      bar.style.clipPath = 'inset(' + 100 * (1 - level * (0.94 - i * 0.04)) + '% 0 0)';
    });
    document.querySelectorAll('[data-level]').forEach((label) => {
      const id = Number(label.dataset.level);
      const peak = id === 16 ? level : strips[id]?.peak || 0;
      label.parentElement.style.setProperty('--level', Math.min(50, peak * 52) + '%');
    });
    animation = requestAnimationFrame(frame);
  }
  function halt(reset = false) {
    if (playing && !score) position += Math.max(0, ctx.currentTime - startedAt);
    if (reset) position = 0;
    playing = false;
    cancelAnimationFrame(animation);
    for (const node of sources) {
      node.stop();
      node.disconnect();
    }
    sources = [];
    document.querySelectorAll('.meter i').forEach((bar) => (bar.style.clipPath = 'inset(100% 0 0)'));
    document
      .querySelectorAll('[data-level]')
      .forEach((el) => el.parentElement.style.setProperty('--level', '0%'));
    drawGraph();
    playerLabel();
  }
  function decode(text) {
    const data = atob(text);
    const bytes = new Uint8Array(data.length);
    for (let i = 0; i < data.length; i++) bytes[i] = data.charCodeAt(i);
    return ctx.decodeAudioData(bytes.buffer);
  }
  let demoBuffers;
  function startSource(id, when, offset) {
    const file = local.get(id);
    const repeat = practiceHit?.id === id;
    const node = ctx.createBufferSource();
    node.buffer = sequence
      ? sequence.get(id) || sequence.silence
      : repeat
        ? practiceHit.buffer
        : file?.buffer || (id === 3 && pickLine) || demoBuffers[id];
    node.loop = true;
    node.loopEnd = sequence || file || repeat ? node.buffer.duration : Math.min(10, node.buffer.duration);
    node.connect(strips[id].trim);
    node.start(when, repeat ? 0 : offset % node.loopEnd);
    sources[id] = node;
  }
  function stopPreview() {
    if (!previewNode) return;
    previewNode.stop();
    previewNode.disconnect();
    previewNode = null;
  }
  async function prepareHit(data, pause = true) {
    if (pause && score) scoreStudio.pause();
    else if (playing && pause) halt();
    stopPreview();
    if (!ctx) setup();
    const [, buffer] = await Promise.all([ctx.resume(), data.then(decode)]);
    return buffer;
  }
  function preview(buffer) {
    stopPreview();
    smooth(monitor.gain, (0.65 * phones) / 100);
    previewNode = ctx.createBufferSource();
    previewNode.buffer = buffer;
    previewNode.connect(monitor);
    previewNode.start();
  }
  function makeRepeat(buffer) {
    const interval = buffer.duration <= 1.24 ? 1.25 : 2.5;
    const loop = ctx.createBuffer(buffer.numberOfChannels, ctx.sampleRate * interval, ctx.sampleRate);
    for (let i = 0; i < buffer.numberOfChannels; i++) {
      const input = buffer.getChannelData(i),
        output = loop.getChannelData(i);
      const end = Math.min(input.length, output.length);
      output.set(input.subarray(0, end));
      const fade = Math.min(end, ctx.sampleRate * 0.15);
      for (let j = 0; j < fade; j++) output[end - 1 - j] *= j / fade;
    }
    return loop;
  }
  function decodeDemo() {
    if (!decoded) decoded = Promise.all(demoTracks.map(decode));
    return decoded;
  }
  async function play() {
    if (score) return scoreStudio.play();
    if (playing || loading) return;
    loading = true;
    playerLabel();
    try {
      if (!ctx) setup();
      const [, buffers] = await Promise.all([ctx.resume(), sequence ? null : decodeDemo()]);
      if (score || $('simulador').hidden) return;
      demoBuffers = buffers;
      activeHit = practiceHit;
      activePick = pickLine;
      sync();
      startedAt = ctx.currentTime + 0.04;
      strips.forEach((strip, id) => startSource(id, startedAt, position));
      playing = true;
      frame();
    } catch {
      decoded = null;
      if (score) return;
      halt(true);
      toast('No se pudo iniciar el audio. Volvé a pulsar Reproducir.');
    } finally {
      loading = false;
      playerLabel();
    }
  }
  async function load(file, id) {
    if (loading || !Number.isInteger(id) || id < 0 || id >= 16) return false;
    if (!file) {
      halt(true);
      local.delete(id);
      playerLabel();
      return true;
    }
    loading = true;
    playerLabel();
    try {
      if (!ctx) setup();
      const buffer = await ctx.decodeAudioData(await file.arrayBuffer());
      setSequence(null);
      halt(true);
      local.set(id, { buffer, name: file.name });
      return true;
    } catch {
      toast('No pude abrir esa pista. Probá con un archivo MP3 o WAV.');
      return false;
    } finally {
      loading = false;
      playerLabel();
    }
  }
  return {
    audioContext,
    setScore,
    scoreState,
    input: (id) => strips[id].trim,
    get score() {
      return score;
    },
    decode,
    setSequence,
    get sequence() {
      return sequence;
    },
    play,
    prepareHit,
    preview,
    stopPreview,
    makeRepeat,
    sync,
    load,
    toggle: () => (score ? scoreStudio.toggle() : playing ? halt() : play()),
    filename: (id) => local.get(id)?.name,
    get playing() {
      return score ? scoreStudio.playing : playing;
    },
    get loading() {
      return loading;
    },
    get file() {
      return local.get(selected)?.name || '';
    },
  };
})();
