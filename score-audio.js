// Schedule in sixteenths on a shared Web Audio clock, keeping memory independent of song length.
const scoreAudio = (() => {
  let ctx,
    metronome,
    timer,
    session,
    token = 0;
  const sounds = new Map(),
    voices = new Set();
  const inputs = { guitar: 2, bass: 3, keys: 4, electric: 10, piano: 11 };
  const clickChannel = 0;
  function inputFor(instrument, n) {
    return instrument === 'drums' ? hits[n][0] : inputs[instrument];
  }
  function channelsFor(t) {
    if (t.instrument !== 'drums') return [inputs[t.instrument]];
    const ids = new Set();
    for (const bar of t.bars)
      for (const e of bar.events) for (const n of e.notes) ids.add(inputFor('drums', n));
    return [...ids].sort((a, b) => a - b);
  }
  function init() {
    if (ctx) return;
    ctx = engine.audioContext();
    metronome = ctx.createGain();
    metronome.connect(engine.input(clickChannel));
  }
  // Crossfade a stable portion of the sample tail for ties that outlast the recording.
  function sustain(buffer) {
    const rate = buffer.sampleRate;
    const start = Math.floor(Math.min(0.33, buffer.duration * 0.32) * rate);
    const end = Math.floor(Math.min(0.94, buffer.duration * 0.76) * rate);
    const fade = Math.floor(start * 0.48);
    const held = ctx.createBuffer(buffer.numberOfChannels, end, rate);
    for (let c = 0; c < buffer.numberOfChannels; c++) {
      const dest = held.getChannelData(c),
        src = buffer.getChannelData(c);
      dest.set(src.subarray(0, end));
      for (let i = 0; i < fade; i++) {
        const w = (1 - Math.cos((Math.PI * i) / fade)) / 2;
        dest[end - fade + i] = src[end - fade + i] * (1 - w) + src[start - fade + i] * w;
      }
    }
    return { held, start: start / rate, end: end / rate };
  }
  function sample(instrument, n, ghost) {
    const drum = instrument === 'drums',
      bass = instrument === 'bass';
    const key = drum
      ? n
      : bass
        ? Math.min(55, Math.max(23, n))
        : { guitar: 50, electric: 57, piano: 60, keys: 60 }[instrument];
    const code = instrument + '-' + key + '-' + !!ghost;
    if (!sounds.has(code)) {
      const data = drum
        ? sampleData('drums', drumAudio, key, 1)
        : bass
          ? sampleData('bass', bassAudio, key, ghost ? 8 : 2)
          : Promise.resolve(scoreTones[instrument]);
      const promise = data
        .then(engine.decode)
        .then((buffer) => ({ buffer, ...(drum || ghost ? {} : sustain(buffer)) }))
        .catch((err) => {
          sounds.delete(code);
          throw err;
        });
      sounds.set(code, promise);
    }
    return { data: sounds.get(code), rate: drum ? 1 : 2 ** ((n - key) / 12) };
  }
  function track(source, when, end) {
    source.start(when);
    voices.add(source);
    source.onended = () => voices.delete(source);
    source.stop(end);
  }
  function hit(sound, level, bus, when, duration) {
    const source = ctx.createBufferSource(),
      gain = ctx.createGain();
    const { buffer, rate, held, start, end } = sound;
    if (held && duration * rate > buffer.duration * 0.88) {
      source.buffer = held;
      source.loop = true;
      source.loopStart = start;
      source.loopEnd = end;
    } else source.buffer = buffer;
    const pitch = source.playbackRate;
    const glide = Math.min(0.085, duration * 0.65);
    pitch.setValueAtTime(sound.slideIn ? rate * 2 ** (-3 / 12) : rate, when);
    if (sound.slideIn) pitch.exponentialRampToValueAtTime(rate, when + glide);
    if (sound.slide) {
      pitch.setValueAtTime(rate, when + duration - glide);
      pitch.exponentialRampToValueAtTime(rate * 2 ** (sound.slide / 12), when + duration);
    }
    gain.gain.setValueAtTime(level, when);
    gain.gain.setValueAtTime(level, when + duration - Math.min(0.045, duration * 0.25));
    gain.gain.linearRampToValueAtTime(0, when + duration);
    source.connect(gain).connect(bus);
    track(source, when, when + duration);
  }
  function click(when, first) {
    const src = ctx.createOscillator(),
      g = ctx.createGain();
    src.frequency.value = first ? 1440 : 970;
    g.gain.setValueAtTime(first ? 0.21 : 0.14, when);
    g.gain.exponentialRampToValueAtTime(0.0001, when + 0.04);
    src.connect(g).connect(metronome);
    track(src, when, when + 0.045);
  }
  function mix(tracks, tick) {
    if (!session) return;
    const solo = tracks.some((t) => t.solo);
    tracks.forEach((t, i) => {
      const level = t.mute || (solo && !t.solo) ? 0 : t.volume / 100;
      for (const bus of session.buses[i].values()) bus.gain.setTargetAtTime(level, ctx.currentTime, 0.008);
    });
    metronome.gain.setTargetAtTime(tick ? 1 : 0, ctx.currentTime, 0.005);
  }
  function stop() {
    token++;
    clearInterval(timer);
    for (const src of voices) src.stop();
    voices.clear();
    if (session) for (const track of session.buses) for (const bus of track.values()) bus.disconnect();
    session = null;
  }
  function position() {
    if (!session) return 0;
    const { origin, unit, loop, from, to, begin } = session;
    const t = Math.max(begin, (ctx.currentTime - origin) / unit);
    return loop && t >= to ? from + ((t - to) % (to - from)) : Math.min(t, to);
  }
  async function play(project, begin, from, to, loop, finish) {
    stop();
    const request = token;
    init();
    const ready = ctx.resume();
    const { tracks, bpm, meter } = project;
    const unit = 15 / bpm,
      size = scoreReader.lengthOf(meter),
      step = 16 / +meter.split('/')[1];
    const events = [];
    for (const [index, t] of tracks.entries()) {
      const prev = new Map();
      t.bars.forEach((bar, i) => {
        for (const e of bar.events) {
          const at = i * size + e.at;
          for (const n of e.notes) {
            const last = prev.get(n);
            if (e.tie && last && last.end === at) {
              last.end = at + e.len;
              continue;
            }
            const drum = t.instrument === 'drums';
            const event = {
              index,
              channel: inputFor(t.instrument, n),
              at,
              end: at + Math.min(e.len, size - e.at),
              drum,
              level: (drum ? 0.9 : e.soft ? 0.53 : 0.78) / Math.sqrt(e.notes.length),
              slideIn: e.slideIn,
              slide: e.slideTo ? e.slideTo - n : e.slideOut ? -3 : 0,
              sample: sample(t.instrument, n, e.ghost),
            };
            events.push(event);
            prev.set(n, event);
          }
        }
      });
    }
    await Promise.all([
      ready,
      ...events.map(async (e) => {
        e.sound = { ...(await e.sample.data), rate: e.sample.rate, slideIn: e.slideIn, slide: e.slide };
      }),
    ]);
    if (token !== request) return;
    // Keep per-track solo/volume upstream of the console. A single drum
    // track fans out to kick, snare, cymbals, two tom groups and hi-hat.
    const buses = tracks.map(
      (t) =>
        new Map(
          channelsFor(t).map((id) => {
            const g = ctx.createGain();
            g.gain.value = 0;
            g.connect(engine.input(id));
            return [id, g];
          }),
        ),
    );
    const origin = ctx.currentTime + 0.065 - begin * unit;
    session = { buses, unit, begin, origin, loop, from, to };
    mix(tracks, project.tick);
    for (let t = 0; t < to; t += step) events.push({ at: t, end: t, click: true });
    events.sort((a, b) => a.at - b.at);
    let offset = origin,
      lower = begin,
      cursor = 0;
    function schedule() {
      if (token !== request) return;
      const now = ctx.currentTime;
      if (!loop && now >= origin + to * unit) {
        stop();
        finish();
        return;
      }
      const until = now + 0.18;
      while (true) {
        const e = events[cursor];
        if (!e || e.at >= to) {
          if (!loop || offset + to * unit > until) return;
          offset += (to - from) * unit;
          lower = from;
          cursor = 0;
          continue;
        }
        const at = Math.max(e.at, lower);
        const when = offset + at * unit;
        if (when > until) return;
        cursor++;
        if (when < now - 0.08) continue;
        if (e.click) {
          if (e.at >= lower) click(when, e.at % size === 0);
          continue;
        }
        if (e.end <= lower || (e.drum && e.at < lower)) continue;
        const duration = e.drum ? Math.min(2.5, (to - at) * unit) : (Math.min(e.end, to) - at) * unit;
        if (duration > 0) hit(e.sound, e.level, buses[e.index].get(e.channel), when, duration);
      }
    }
    timer = setInterval(schedule, 25);
    schedule();
  }
  return { play, stop, mix, position, channelsFor, clickChannel };
})();
