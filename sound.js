// One stereo source follows the selected strip. No microphone or network access.
const engine = (() => {
  const media = new Audio();
  media.loop = true;
  media.src = demoURL;
  let ctx, trim, gate, comp, pan, out, meter, detector, inputSamples, bins;
  let currentFile = '',
    fileURL,
    holdUntil = 0;
  const filters = [],
    master = [];
  function setup() {
    ctx = new AudioContext();
    let tail = ctx.createMediaElementSource(media);
    function add(node) {
      tail.connect(node);
      tail = node;
      return node;
    }
    function equalizer(nodes) {
      for (let i = 0; i < 5; i++) {
        const filter = add(ctx.createBiquadFilter());
        filter.type = i ? 'peaking' : 'highpass';
        nodes.push(filter);
      }
    }
    trim = add(ctx.createGain());
    equalizer(filters);
    detector = add(ctx.createAnalyser());
    detector.fftSize = 1024;
    inputSamples = new Float32Array(detector.fftSize);
    gate = add(ctx.createGain());
    comp = add(ctx.createDynamicsCompressor());
    pan = add(ctx.createStereoPanner());
    equalizer(master);
    out = add(ctx.createGain());
    const limiter = add(ctx.createDynamicsCompressor());
    limiter.threshold.value = -4;
    limiter.knee.value = 1;
    limiter.ratio.value = 20;
    limiter.attack.value = 0.003;
    limiter.release.value = 0.15;
    meter = add(ctx.createAnalyser());
    meter.fftSize = 4096;
    bins = new Uint8Array(meter.frequencyBinCount);
    meter.minDecibels = -96;
    meter.maxDecibels = -18;
    tail.connect(ctx.destination);
  }
  function smooth(param, value, time = 0.012) {
    param.setTargetAtTime(value, ctx.currentTime, time);
  }
  function applyEQ(nodes, c, active) {
    nodes.forEach((n, i) => {
      const [freq, g, q] = c.bands[i];
      smooth(n.frequency, i || (active && c.hpf) ? freq : 1);
      smooth(n.Q, i ? q : -3.01);
      smooth(n.gain, i && active && c.eq ? g : 0);
    });
  }
  function sync() {
    if (!ctx) return;
    const c = channel(),
      main = channels[16],
      solo = cue === selected;
    const amp = (db) => (db <= -80 ? 0 : 10 ** (db / 20));
    smooth(trim.gain, amp(c.trim));
    applyEQ(filters, c, true);
    applyEQ(master, main, selected !== 16 && !solo);
    smooth(pan.pan, c.pan / 100);
    smooth(comp.threshold, c.thr);
    smooth(comp.ratio, c.comp ? c.ratio : 1);
    smooth(comp.attack, c.attack / 1000);
    smooth(comp.release, c.release / 1000);
    if (!c.gate) smooth(gate.gain, 1);
    let gain = solo ? 1 : c.on ? amp(c.fader) : 0;
    if (!solo && selected !== 16) gain *= main.on ? amp(main.fader) : 0;
    smooth(out.gain, (0.55 * gain * phones) / 100);
  }
  function frame() {
    if (media.paused || !ctx) return;
    const c = channel();
    if (c.gate) {
      detector.getFloatTimeDomainData(inputSamples);
      const db = 10 * Math.log10(inputSamples.reduce((a, v) => a + v * v, 0) / inputSamples.length + 1e-12);
      if (db > c.gthr) holdUntil = ctx.currentTime + c.hold / 1000;
      const open = ctx.currentTime < holdUntil;
      smooth(gate.gain, open ? 1 : 0.01, (open ? c.gattack : c.grelease) / 3000);
    }
    meter.getByteFrequencyData(bins);
    const level = Math.max(...bins) / 255;
    drawGraph((f) => bins[Math.round((f * meter.fftSize) / ctx.sampleRate)] / 255);
    document
      .querySelectorAll('.meter i')
      .forEach(
        (bar, i) => (bar.style.clipPath = 'inset(' + 100 * (1 - level * (0.94 - i * 0.04)) + '% 0 0)'),
      );
    requestAnimationFrame(frame);
  }
  media.onplay = () => {
    playerLabel();
    requestAnimationFrame(frame);
  };
  media.onpause = () => {
    playerLabel();
    drawGraph();
    document.querySelectorAll('.meter i').forEach((el) => (el.style.clipPath = ''));
  };
  async function toggle() {
    if (!media.paused) {
      media.pause();
      return;
    }
    try {
      if (!ctx) setup();
      await ctx.resume();
      sync();
      await media.play();
      toast('Una pista estéreo pasa por el canal seleccionado · ' + channel().name);
    } catch {
      media.pause();
      toast('No se pudo leer el audio. Probá con un archivo MP3 o WAV.');
    }
  }
  function load(file) {
    media.pause();
    if (fileURL) URL.revokeObjectURL(fileURL);
    fileURL = file ? URL.createObjectURL(file) : null;
    currentFile = file?.name || '';
    media.src = fileURL || demoURL;
    playerLabel();
  }
  return {
    toggle,
    sync,
    load,
    get playing() {
      return !media.paused;
    },
    get file() {
      return currentFile;
    },
  };
})();
