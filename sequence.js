// The project stores only the player's choices. Timing uses the Web Audio clock.
const sequencer = (() => {
  const host = document.getElementById('secuencias');
  const key = 'dm3.sequence.v1';
  const drums = [0, 2, 10, 12, 6, 9, 14, 15];
  const labels = ['Bombo', 'Caja', 'Hi-hat', 'Abierto', 'Tom 1', 'Tom 2', 'Crash', 'Ride'];
  const drumKeys = 'asdfghjk',
    bassKeys = '1234567890-=';
  const shapes = [
    ['Nota sola', '', [0]],
    ['Mayor', '', [0, 7, 16]],
    ['Menor', 'm', [0, 7, 15]],
    ['Quinta', '5', [0, 7]],
    ['Séptima', '7', [0, 7, 10, 16]],
    ['Menor 7', 'm7', [0, 7, 10, 15]],
    ['Mayor 7', 'maj7', [0, 7, 11, 16]],
  ];
  const shortNames = ['C', 'C♯', 'D', 'D♯', 'E', 'F', 'F♯', 'G', 'G♯', 'A', 'A♯', 'B'];
  const empty = () => ({ bpm: 96, bars: 2, bass: {}, drums: {} });
  let project = empty(),
    bar = 0,
    root = 33,
    shape = 1,
    length = 4,
    sound = 2,
    force = 1;
  let running = false,
    recording = false,
    loading = false,
    clockStart = 0,
    tick = 0,
    timer,
    token = 0,
    prevStep = -100;
  let mounted = false,
    mutedBass = false,
    mutedDrums = false,
    click = true;
  const history = [],
    audio = new Map(),
    voices = new Set();
  let ctx, output;
  const steps = () => project.bars * 16;
  const unit = () => 15 / project.bpm;
  const part = () => ({ root, shape, length, sound });
  const chordName = (n, compact = false) =>
    (compact ? shortNames : noteNames)[n.root % 12] + shapes[n.shape][1];
  const tones = (n) => shapes[n.shape][2].map((interval) => n.root + interval);
  function valid(p) {
    const num = (n, max) => Number.isInteger(n) && n >= 0 && n <= max;
    const entries = (obj, max, fn) =>
      obj &&
      typeof obj === 'object' &&
      Object.entries(obj).every(([k, v]) => String(+k) === k && num(+k, max) && fn(v));
    return (
      p &&
      num(p.bpm, 200) &&
      p.bpm >= 50 &&
      num(p.bars, 8) &&
      p.bars > 0 &&
      entries(
        p.bass,
        127,
        (n) =>
          n &&
          num(n.root, 34) &&
          n.root >= 23 &&
          num(n.shape, 6) &&
          [1, 2, 4, 8, 16].includes(n.length) &&
          [2, 4].includes(n.sound),
      ) &&
      entries(p.drums, 127, (row) => entries(row, 7, (v) => num(v, 2)))
    );
  }
  function save() {
    try {
      localStorage.setItem(key, JSON.stringify(project));
      $('seq-save').textContent = 'Guardado en este navegador';
    } catch {
      $('seq-save').textContent = 'Solo en esta pestaña. Descargá el proyecto para conservarlo.';
    }
    $('seq-undo').disabled = !history.length;
  }
  function change(fn) {
    const old = JSON.stringify(project);
    fn();
    if (old === JSON.stringify(project)) return;
    history.push(old);
    if (history.length > 100) history.shift();
    save();
  }
  function notify(text) {
    $('seq-state').textContent = text;
  }
  function initAudio() {
    if (!ctx) {
      ctx = engine.audioContext();
      output = ctx.createGain();
      output.gain.value = 0.47;
      const limiter = ctx.createDynamicsCompressor();
      limiter.threshold.value = -5;
      limiter.ratio.value = 16;
      limiter.attack.value = 0.002;
      limiter.release.value = 0.12;
      output.connect(limiter).connect(ctx.destination);
    }
    if (ctx.state !== 'running') return ctx.resume();
  }
  function sample(drum, i, v) {
    const code = (drum ? 'd' : 'n') + i + '-' + v;
    if (!audio.has(code)) {
      const data = drum ? sampleData('drums', drumAudio, drums[i], v) : sampleData('bass', bassAudio, i, v);
      audio.set(
        code,
        data.then(engine.decode).catch((error) => {
          audio.delete(code);
          throw error;
        }),
      );
    }
    return audio.get(code);
  }
  // The next chord cuts the previous one, including across the repeat boundary.
  function bassLength(i, n) {
    let span = Math.min(n.length, steps());
    for (let j = 1; j < span; j++)
      if (project.bass[(i + j) % steps()]) {
        span = j;
        break;
      }
    return span * unit();
  }
  function bassEvents(n, duration) {
    const notes = tones(n);
    return notes.map((m, i) => ({
      ch: 3,
      source: sample(false, m, n.sound),
      level: (i === 0 ? 0.88 : 0.58) / Math.sqrt(notes.length),
      duration,
    }));
  }
  function drumEvent(i, v) {
    return {
      ch: hits[drums[i]][0],
      source: sample(true, i, v),
      level: [0.82, 0.7, 0.9, 0.64, 0.67, 0.66, 0.52, 0.66][i],
      duration: i === 3 ? 0.5 : 2.5,
    };
  }
  function events(step, skip) {
    const n = project.bass[step];
    const result = !mutedBass && n && !skip?.has(-1) ? bassEvents(n, bassLength(step, n)) : [];
    if (!mutedDrums)
      for (const [i, v] of Object.entries(project.drums[step] || {}))
        if (!skip?.has(+i)) result.push(drumEvent(+i, v));
    return result;
  }
  function allEvents() {
    return Array.from({ length: steps() }, (_, i) =>
      events(i).map((event) => ({ ...event, time: i * unit() })),
    ).flat();
  }
  function track(node, channel) {
    node.sequenceChannel = channel;
    voices.add(node);
    node.onended = () => {
      voices.delete(node);
      node.disconnect();
    };
  }
  function schedule(context, dest, buffer, when, duration, level, offset = 0, channel) {
    const play = context.createBufferSource(),
      gain = context.createGain();
    const end = Math.min(buffer.duration, duration);
    if (offset >= end) return;
    play.buffer = buffer;
    const fade = Math.min(0.065, end * 0.2);
    gain.gain.setValueAtTime(level * Math.min(1, (end - offset) / fade), when);
    if (end - offset > fade) gain.gain.setValueAtTime(level, when + end - offset - fade);
    gain.gain.linearRampToValueAtTime(0, when + end - offset);
    play.connect(gain).connect(dest);
    if (context === ctx) {
      play.sequenceVolume = gain.gain;
      play.sequenceTime = when;
      track(play, channel);
    }
    play.start(when, offset, end - offset);
  }
  function silence(filter, time) {
    for (const node of voices) {
      if (node.sequenceVolume && filter(node)) {
        if (time <= node.sequenceTime) {
          node.stop(node.sequenceTime);
          continue;
        }
        if (node.sequenceVolume.cancelAndHoldAtTime) node.sequenceVolume.cancelAndHoldAtTime(time);
        else node.sequenceVolume.cancelScheduledValues(time);
        node.sequenceVolume.setTargetAtTime(0, time, 0.003);
        node.stop(time + 0.018);
      }
    }
  }
  async function playEvents(items, when, stamp = token) {
    try {
      const buffers = await Promise.all(items.map((e) => e.source));
      if (token !== stamp || host.hidden) return;
      const time = Math.max(ctx.currentTime, when);
      if (items.some((e) => e.ch === 3))
        silence((n) => n.sequenceChannel === 3 && n.sequenceTime <= time, time);
      items.forEach((e, i) => schedule(ctx, output, buffers[i], time, e.duration, e.level, 0, e.ch));
    } catch {
      if (stamp === token) notify('No se pudo cargar un sonido. Probá otra vez.');
    }
  }
  function metronome(time, strong) {
    const osc = ctx.createOscillator(),
      g = ctx.createGain();
    osc.frequency.value = strong ? 1150 : 800;
    g.gain.setValueAtTime(0.18, time);
    g.gain.exponentialRampToValueAtTime(0.0001, time + 0.045);
    osc.connect(g).connect(output);
    track(osc);
    osc.start(time);
    osc.stop(time + 0.05);
  }
  function position() {
    return (ctx.currentTime - clockStart) / unit();
  }
  const skip = new Map();
  function skipStep(i, lane) {
    if (!skip.has(i)) skip.set(i, new Set());
    skip.get(i).add(lane);
  }
  function pulse() {
    const now = ctx.currentTime;
    // Skip stale ticks after a background tab returns.
    tick = Math.max(tick, Math.ceil(position() - 0.08));
    while (clockStart + tick * unit() < now + 0.09) {
      const when = clockStart + tick * unit();
      if ((tick < 0 || click) && tick % 4 === 0) metronome(when, tick % 16 === 0);
      if (tick >= 0) playEvents(events(tick % steps(), skip.get(tick)), when);
      skip.delete(tick);
      tick++;
    }
    const step = Math.floor(position());
    if (prevStep === step) return;
    prevStep = step;
    if (step < 0) {
      if (recording) notify('Entrá en ' + Math.min(4, Math.ceil(-step / 4)) + '…');
      return;
    }
    const i = step % steps();
    if (bar !== Math.floor(i / 16)) {
      bar = Math.floor(i / 16);
      grid();
    }
    if (i % 8 === 0) showHalf(i % 16 === 0 ? 0 : 1);
    host.querySelectorAll('.playing').forEach((el) => el.classList.remove('playing'));
    host.querySelectorAll('[data-col="' + (i % 16) + '"]').forEach((el) => el.classList.add('playing'));
    $('seq-clock').textContent = bar + 1 + ' / ' + ((Math.floor(i / 4) % 4) + 1);
    if (step % 4 === 0)
      notify(recording ? 'Grabando · Tocá los botones para sumar sonidos.' : 'Reproduciendo en bucle');
  }
  async function start(arm) {
    if (loading) {
      if (!arm) stop();
      return;
    }
    if (running) {
      if (!arm) {
        stop();
        return;
      }
      recording = !recording;
      transport();
      notify(recording ? 'Grabando sobre tu secuencia' : 'Reproduciendo en bucle');
      return;
    }
    stop();
    const stamp = token;
    loading = true;
    transport();
    notify(arm ? 'Preparando la cuenta de 4 pulsos…' : 'Preparando instrumentos…');
    try {
      await initAudio();
      const sources = allEvents().map((e) => e.source);
      if (arm) {
        drums.forEach((_, i) => sources.push(sample(true, i, force)));
        for (let m = 23; m <= 50; m++) sources.push(sample(false, m, sound));
      }
      await Promise.all(sources);
      if (stamp !== token) return;
      loading = false;
      running = true;
      recording = arm;
      tick = arm ? -16 : 0;
      prevStep = -100;
      clockStart = ctx.currentTime + 0.06 - tick * unit();
      bar = 0;
      grid();
      transport();
      pulse();
      timer = setInterval(pulse, 20);
    } catch {
      if (stamp === token) {
        stop();
        notify('No se pudo abrir un sonido. Comprobá la conexión y volvé a intentar.');
      }
    }
  }
  function stop() {
    token++;
    clearInterval(timer);
    skip.clear();
    for (const n of voices) {
      n.stop();
      n.disconnect();
    }
    voices.clear();
    running = recording = loading = false;
    if (!mounted) return;
    host.querySelectorAll('.playing').forEach((el) => el.classList.remove('playing'));
    $('seq-clock').textContent = bar + 1 + ' / 1';
    transport();
    notify('Listo para tocar');
  }
  function pad(isBass, i, el) {
    if (loading) return;
    initAudio();
    if (isBass) {
      root = i;
      updatePads();
    }
    const n = part();
    const current = recording ? Math.round(position()) : -1;
    if (current >= 0) {
      const step = current % steps();
      change(() => {
        if (isBass) project.bass[step] = n;
        else (project.drums[step] ??= {})[i] = force;
      });
      if (Math.floor(step / 16) === bar) paintStep(step);
      if (current === tick) {
        // The pad is monitored now. Do not retrigger it on the pending tick.
        skipStep(current, isBass ? -1 : i);
      }
    }
    if (el) {
      el.classList.add('struck');
      setTimeout(() => el.classList.remove('struck'), 130);
    }
    if (!running)
      notify(
        isBass
          ? chordName(n) +
              ' · ' +
              tones(n)
                .map((m) => noteNames[m % 12])
                .join(' + ')
          : labels[i] + ' · ' + strengths[force],
      );
    playEvents(isBass ? bassEvents(n, unit() * n.length) : [drumEvent(i, force)], ctx.currentTime);
  }
  function download(blob, name) {
    const a = document.createElement('a');
    a.download = name;
    a.href = URL.createObjectURL(blob);
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 30000);
  }
  // Stereo PCM, 16 bit. Scale the whole mix together to preserve its balance.
  function wav(buffer) {
    const frames = buffer.length,
      rate = buffer.sampleRate;
    const bytes = new ArrayBuffer(44 + frames * 4),
      v = new DataView(bytes);
    const write = (index, str) => Array.from(str).forEach((ch, i) => v.setUint8(index + i, ch.charCodeAt(0)));
    write(0, 'RIFF');
    v.setUint32(4, bytes.byteLength - 8, true);
    write(8, 'WAVEfmt ');
    v.setUint32(16, 16, true);
    v.setUint16(20, 1, true);
    v.setUint16(22, 2, true);
    v.setUint32(24, rate, true);
    v.setUint32(28, rate * 4, true);
    v.setUint16(32, 4, true);
    v.setUint16(34, 16, true);
    write(36, 'data');
    v.setUint32(40, frames * 4, true);
    const left = buffer.getChannelData(0),
      right = buffer.getChannelData(1);
    let peak = 0.001;
    for (let i = 0; i < frames; i++) peak = Math.max(peak, Math.abs(left[i]), Math.abs(right[i]));
    for (let i = 0; i < frames; i++) {
      v.setInt16(44 + i * 4, Math.round((left[i] * 30000) / peak), true);
      v.setInt16(46 + i * 4, Math.round((right[i] * 30000) / peak), true);
    }
    return new Blob([bytes], { type: 'audio/wav' });
  }
  async function renderSequence(mix) {
    stop();
    const stamp = token;
    loading = true;
    transport();
    notify(mix ? 'Preparando canales…' : 'Preparando el archivo WAV…');
    try {
      await initAudio();
      const list = allEvents();
      if (!list.length) {
        notify('Agregá una nota o un golpe en una pista activa.');
        return;
      }
      const buffers = await Promise.all(list.map((e) => e.source));
      if (stamp !== token) return;
      const frames = Math.round(ctx.sampleRate * steps() * unit()),
        duration = frames / ctx.sampleRate;
      const channelsToRender = mix ? [...new Set(list.map((e) => e.ch))] : [null];
      const tracks = new Map();
      for (const ch of channelsToRender) {
        const offline = new OfflineAudioContext(2, frames, ctx.sampleRate);
        list.forEach((e, j) => {
          if (ch !== null && e.ch !== ch) return;
          const buffer = buffers[j];
          schedule(offline, offline.destination, buffer, e.time, e.duration, e.level);
          // Let a cymbal ring across the loop edge.
          for (let t = duration - e.time; t < Math.min(e.duration, buffer.duration); t += duration)
            schedule(offline, offline.destination, buffer, 0, e.duration, e.level, t);
        });
        tracks.set(ch, await offline.startRendering());
        if (stamp !== token) return;
      }
      if (!mix) {
        download(wav(tracks.get(null)), 'Audio-Lab-' + project.bpm + 'bpm.wav');
        notify('WAV listo · sin metrónomo ni efectos de la consola');
        return;
      }
      tracks.silence = ctx.createBuffer(1, 4800, ctx.sampleRate);
      location.hash = 'simulador';
      route();
      clearPractice();
      cue = null;
      isolated = false;
      $('sequence-details').textContent =
        project.bpm + ' BPM · ' + project.bars + (project.bars === 1 ? ' compás' : ' compases');
      engine.setSequence(tracks);
      point = 2;
      jumpTo(tracks.has(3) ? 3 : channelsToRender[0]);
      engine.play();
    } catch {
      if (stamp === token) notify('No se pudo preparar el audio. Volvé a intentar.');
    } finally {
      if (stamp === token) {
        loading = false;
        transport();
      }
    }
  }
  function toolbar() {
    const tracks = engine.sequence;
    const options = [...tracks.keys()]
      .sort((a, b) => a - b)
      .map(
        (i) => `<option value="${i}" ${selected === i ? 'selected' : ''}>${label(i)} · ${names[i]}</option>`,
      )
      .join('');
    return `<div class="drum-tools sequence-tools"><button id="kit-play" data-action="play"></button>
      <select aria-label="Canal de tu secuencia" id="seq-channel">${tracks.has(selected) ? '' : '<option value="" selected disabled>Elegí un canal grabado</option>'}${options}</select>
      <a href="#secuencias">Editar</a></div>`;
  }
  document.addEventListener('change', (e) => {
    if (e.target.id === 'seq-channel') jumpTo(+e.target.value);
  });
  function optionList(items, index) {
    return items
      .map(([v, t]) => `<option value="${v}" ${v === index ? 'selected' : ''}>${t}</option>`)
      .join('');
  }
  function view() {
    host.innerHTML = `
    <div class="intro">
      <div><h1>Secuencias</h1><p>Grabá el bajo y la batería por capas o tocá las casillas para escribir el ritmo.</p></div>
      <div class="actions">
        <a class="btn" href="#partituras">${icon('score')}Cargar PDF</a>
        <button class="btn" data-seq="save-wav">${icon('download')}Descargar WAV</button>
        <button class="btn primary" data-seq="console">${icon('mix')}Mezclar en DM3</button>
      </div>
    </div>
    <div class="seq-transport paper">
      <div class="seq-buttons">
        <button class="btn primary" id="seq-play" data-seq="play"></button>
        <button class="btn" id="seq-record" data-seq="record"></button>
        <output id="seq-clock" title="Compás y pulso">1 / 1</output>
      </div>
      <div class="seq-settings">
        <label><input id="seq-tempo" type="number" min="50" max="200" step="1" value="${project.bpm}" aria-label="Velocidad"> BPM</label>
        <label><select id="seq-bars" aria-label="Duración">${optionList(
          Array.from({ length: 8 }, (_, j) => [j + 1, j + 1 + (j ? ' compases' : ' compás')]),
          project.bars,
        )}</select></label>
        <button class="btn" data-seq="click" id="seq-click" aria-pressed="true">${icon('metronome')}Metrónomo</button>
      </div>
      <p id="seq-state" role="status">Listo para tocar</p>
    </div>
    <div class="seq-instruments">
      <article class="paper seq-bass">
        <div class="row"><h2>${icon('bass')}Bajo</h2><button data-seq="mute-bass" aria-pressed="false">Silenciar</button></div>
        <div class="seq-selects">
          <select id="seq-shape" aria-label="Tipo de acorde">${optionList(
            shapes.map(([title], i) => [i, title]),
            shape,
          )}</select>
          <select id="seq-length" aria-label="Duración del bajo">${optionList(
            [
              [1, '¼ pulso'],
              [2, '½ pulso'],
              [4, '1 pulso'],
              [8, '2 pulsos'],
              [16, '4 pulsos'],
            ],
            length,
          )}</select>
          <select id="seq-tone" aria-label="Técnica de bajo">${optionList(
            [
              [2, 'Dedos'],
              [4, 'Púa'],
            ],
            sound,
          )}</select>
        </div>
        <div class="seq-pads" id="bass-pads">${list(12, (i) => `<button data-pad="bass" data-index="${23 + i}"><span></span><kbd>${bassKeys[i]}</kbd></button>`)}</div>
      </article>
      <article class="paper seq-drums">
        <div class="row"><h2>${icon('drums')}Batería</h2><button data-seq="mute-drums" aria-pressed="false">Silenciar</button></div>
        <div class="seq-selects"><span>Intensidad</span>${strengths.map((v, i) => `<button data-seq="force" data-index="${i}" aria-pressed="${i === force}">${v}</button>`).join('')}</div>
        <div class="seq-pads" id="drum-pads">${labels.map((name, i) => `<button data-pad="drums" data-index="${i}" style="--accent:${color(hits[drums[i]][0])}">${name}<kbd>${drumKeys[i].toUpperCase()}</kbd></button>`).join('')}</div>
      </article>
    </div>
    <article class="paper seq-editor">
      <div class="seq-head">
        <div id="seq-pages"></div>
        <div class="seq-edit-actions">
          <button data-seq="copy">Copiar al siguiente</button>
          <button data-seq="undo" id="seq-undo">${icon('reset')}Deshacer</button>
          <select id="seq-clear" aria-label="Borrar partes de la secuencia">
            <option value="">Borrar…</option><option value="bar">Este compás</option><option value="bass">Todo el bajo</option><option value="drums">Toda la batería</option><option value="all">Todo</option>
          </select>
        </div>
      </div>
      <div id="seq-halves"><button data-seq="half" data-index="0" aria-pressed="true">Pulsos 1 y 2</button><button data-seq="half" data-index="1" aria-pressed="false">Pulsos 3 y 4</button></div>
      <div class="seq-scroll"><div id="seq-grid" data-half="0"></div></div>
      <p class="seq-tip" id="seq-tip"></p>
    </article>
    <div class="seq-foot"><span id="seq-save"></span><button data-seq="save-project">Guardar proyecto</button><button data-seq="open-project">Abrir proyecto</button><input id="seq-file" type="file" accept=".json,application/json" hidden></div>
    <details class="paper seq-help"><summary>Cómo grabar y editar tu secuencia</summary>
      <ol>
       <li>Elegí la velocidad en BPM y la cantidad de compases. Cada compás tiene cuatro pulsos y cada pulso ocupa cuatro casillas.</li>
       <li>Tocá Grabar y esperá cuatro pulsos. Tocá los botones o las teclas indicadas. Lo que tocás se ajusta a la casilla más cercana y se repite en bucle. Sumá sonidos en cada vuelta. Al terminar, tocá Detener.</li>
       <li>Para grabar acordes elegí el tipo, la duración y una nota del bajo. También podés colocar el acorde seleccionado en la primera fila de la cuadrícula. La próxima nota corta la anterior. Para quitar un sonido, tocá su casilla encendida.</li>
       <li>Las filas de batería se pueden superponer. Probá silenciar una pista para concentrarte en la otra. Al reducir la cantidad de compases, los que quedan afuera se conservan por si volvés a alargar la secuencia.</li>
       <li>Guardá un proyecto para volver a editarlo. El archivo WAV contiene una vuelta de las pistas activas sin metrónomo. Para ajustar volúmenes y ecualizar cada canal, elegí Mezclar en DM3.</li>
      </ol>
    </details>`;
    glossary.mark(host.querySelector('.seq-help'));
    updatePads();
    grid();
    transport();
    save();
  }
  function transport() {
    const play = $('seq-play'),
      rec = $('seq-record');
    play.innerHTML = running || loading ? icon('stop') + 'Detener' : icon('play') + 'Reproducir';
    rec.innerHTML = '<i></i>' + (recording ? 'Grabando' : 'Grabar');
    rec.setAttribute('aria-pressed', String(recording));
    rec.disabled = loading;
    host.querySelector('.seq-transport').classList.toggle('armed', recording);
    for (const el of host.querySelectorAll('#seq-tempo,#seq-bars')) el.disabled = running || loading;
    for (const el of host.querySelectorAll(
      '[data-seq=console],[data-seq=save-wav],#seq-clear,[data-seq=open-project],#seq-undo,[data-seq=copy]',
    ))
      el.disabled = loading;
    $('seq-undo').disabled = loading || !history.length;
    host.querySelector('[data-seq=copy]').disabled = loading || bar === 7;
  }
  function updatePads() {
    host.querySelectorAll('[data-pad=bass]').forEach((el) => {
      const m = +el.dataset.index;
      el.setAttribute('aria-pressed', String(root === m));
      el.querySelector('span').textContent = chordName({ ...part(), root: m });
      el.setAttribute('aria-label', noteNames[m % 12] + ' · ' + shapes[shape][0]);
    });
    $('seq-tip').textContent =
      'Bajo seleccionado · ' +
      chordName(part(), true) +
      ' = ' +
      noteNames[root % 12] +
      ' · ' +
      shapes[shape][0] +
      ' (' +
      tones(part())
        .map((m) => noteNames[m % 12])
        .join(' + ') +
      '). Tocá una casilla vacía para añadirlo o una encendida para borrarla.';
  }
  function paintStep(step) {
    if (Math.floor(step / 16) !== bar) return;
    const n = project.bass[step];
    for (const el of host.querySelectorAll('button[data-col="' + (step % 16) + '"]')) {
      const lane = +el.dataset.lane;
      const active = lane === -1 ? Boolean(n) : project.drums[step]?.[lane] !== undefined;
      const title =
        lane === -1 && n
          ? noteNames[n.root % 12] + ' · ' + shapes[n.shape][0] + ' · ' + n.length + ' casillas'
          : lane === -1
            ? 'Bajo'
            : labels[lane];
      el.setAttribute('aria-pressed', String(active));
      el.title = title + ' · Casilla ' + ((step % 16) + 1);
      el.setAttribute('aria-label', el.title);
      el.textContent = lane === -1 && active ? chordName(n, true) : '';
      if (lane !== -1) el.dataset.power = active ? project.drums[step][lane] : '';
    }
    for (const el of host.querySelectorAll('[data-lane="-1"]')) {
      const s = bar * 16 + Number(el.dataset.col);
      let tail = false;
      for (let j = 1; j < 16 && !project.bass[s]; j++) {
        const prev = project.bass[(s - j + steps()) % steps()];
        if (prev) {
          tail = prev.length > j;
          break;
        }
      }
      el.classList.toggle('held', tail);
    }
  }
  function showHalf(i) {
    $('seq-grid').dataset.half = i;
    host
      .querySelectorAll('[data-seq=half]')
      .forEach((btn) => btn.setAttribute('aria-pressed', String(+btn.dataset.index === i)));
  }
  function grid() {
    $('seq-pages').innerHTML =
      '<b>Compás</b>' +
      list(
        project.bars,
        (i) => `<button data-seq="page" data-index="${i}" aria-pressed="${i === bar}">${i + 1}</button>`,
      );
    host.querySelector('[data-seq=copy]').disabled = loading || bar === 7;
    $('seq-grid').innerHTML =
      '<span>4/4</span>' +
      list(16, (i) => `<span data-col="${i}">${i % 4 === 0 ? 1 + i / 4 : '·'}</span>`) +
      ['Bajo', ...labels]
        .map(
          (name, j) =>
            `<b>${name}</b>` +
            list(
              16,
              (i) =>
                `<button data-col="${i}" data-lane="${j - 1}" style="--accent:${color(j ? hits[drums[j - 1]][0] : 3)}"></button>`,
            ),
        )
        .join('');
    host.querySelectorAll('[data-col]').forEach((el) => (el.dataset.side = +el.dataset.col < 8 ? 0 : 1));
    for (let s = bar * 16; s < (bar + 1) * 16; s++) paintStep(s);
    if (!running) $('seq-clock').textContent = bar + 1 + ' / 1';
  }
  function writeCell(el) {
    const step = bar * 16 + Number(el.dataset.col),
      lane = +el.dataset.lane;
    initAudio();
    let preview = [];
    change(() => {
      if (lane < 0) {
        if (project.bass[step]) delete project.bass[step];
        else {
          project.bass[step] = part();
          preview = bassEvents(part(), unit() * length);
        }
      } else {
        const row = (project.drums[step] ??= {});
        if (row[lane] !== undefined) delete row[lane];
        else {
          row[lane] = force;
          preview = [drumEvent(lane, force)];
        }
        if (!Object.keys(row).length) delete project.drums[step];
      }
    });
    if (preview.length) playEvents(preview, ctx.currentTime);
    paintStep(step);
  }
  function refresh() {
    bar = Math.min(bar, project.bars - 1);
    $('seq-bars').value = project.bars;
    $('seq-tempo').value = project.bpm;
    grid();
    transport();
    save();
  }
  function copy() {
    if (bar >= 7) return;
    stop();
    change(() => {
      project.bars = Math.max(project.bars, bar + 2);
      for (const type of ['bass', 'drums'])
        for (let s = bar * 16; s < bar * 16 + 16; s++) {
          if (project[type][s]) project[type][s + 16] = { ...project[type][s] };
          else delete project[type][s + 16];
        }
    });
    bar++;
    refresh();
    notify('Compás copiado. Podés deshacer el cambio.');
  }
  function clear(which) {
    stop();
    change(() => {
      for (const type of ['bass', 'drums']) {
        if (which === 'bar') {
          for (let s = bar * 16; s < (bar + 1) * 16; s++) delete project[type][s];
        } else if (which === type || which === 'all') project[type] = {};
      }
    });
    grid();
    notify('Cambios guardados. Podés deshacer el borrado.');
  }
  function mute(isBass, el) {
    const muted = isBass ? (mutedBass = !mutedBass) : (mutedDrums = !mutedDrums);
    if (muted && ctx) silence((n) => (n.sequenceChannel === 3) === isBass, ctx.currentTime);
    el.setAttribute('aria-pressed', String(muted));
    el.textContent = muted ? 'Activar' : 'Silenciar';
    host.classList.toggle(isBass ? 'mute-bass' : 'mute-drums', muted);
    notify(muted ? 'Pista silenciada para el bucle, la consola y el WAV.' : 'Pista activa');
  }
  function handlePad(el) {
    pad(el.dataset.pad === 'bass', +el.dataset.index, el);
  }
  host.addEventListener('pointerdown', (e) => {
    const el = e.target.closest('[data-pad]');
    if (el && e.button === 0) {
      e.preventDefault();
      handlePad(el);
    }
  });
  host.addEventListener('click', (e) => {
    const el = e.target.closest('button');
    if (!el) return;
    if (el.dataset.pad) {
      if (!e.detail) handlePad(el);
      return;
    }
    const i = +el.dataset.index;
    if (el.dataset.seq === 'play') {
      start(false);
      return;
    }
    if (loading) return;
    if (el.hasAttribute('data-lane')) return writeCell(el);
    switch (el.dataset.seq) {
      case 'record':
        return start(true);
      case 'click':
        click = !click;
        el.setAttribute('aria-pressed', String(click));
        return;
      case 'half':
        if (running) stop();
        showHalf(i);
        return;
      case 'page':
        if (running) stop();
        bar = i;
        grid();
        return;
      case 'force':
        force = i;
        host
          .querySelectorAll('[data-seq=force]')
          .forEach((btn) => btn.setAttribute('aria-pressed', String(btn === el)));
        return;
      case 'mute-bass':
        return mute(true, el);
      case 'mute-drums':
        return mute(false, el);
      case 'undo':
        if (!history.length) return;
        stop();
        project = JSON.parse(history.pop());
        refresh();
        return;
      case 'copy':
        return copy();
      case 'save-wav':
        return renderSequence(false);
      case 'console':
        return renderSequence(true);
      case 'save-project':
        return download(
          new Blob([JSON.stringify(project)], { type: 'application/json' }),
          'Audio-Lab-secuencia.json',
        );
      case 'open-project':
        return $('seq-file').click();
    }
  });
  host.addEventListener('change', async (e) => {
    const el = e.target,
      v = +el.value;
    switch (el.id) {
      case 'seq-bars':
        change(() => (project.bars = v));
        refresh();
        return;
      case 'seq-tempo':
        change(() => (project.bpm = Math.min(200, Math.max(50, Math.round(v || project.bpm)))));
        refresh();
        return;
      case 'seq-shape':
        shape = v;
        break;
      case 'seq-tone':
        sound = v;
        break;
      case 'seq-length':
        length = v;
        break;
      case 'seq-clear':
        if (el.value) clear(el.value);
        el.value = '';
        return;
      case 'seq-file': {
        const file = el.files[0];
        el.value = '';
        if (!file) return;
        try {
          if (file.size > 100000) throw Error();
          const imported = JSON.parse(await file.text());
          if (!valid(imported)) throw Error();
          stop();
          change(() => (project = imported));
          bar = 0;
          refresh();
          notify('Proyecto abierto.');
        } catch {
          notify('Elegí un proyecto JSON guardado por Audio Lab.');
        }
        return;
      }
      default:
        return;
    }
    updatePads();
  });
  document.addEventListener('keydown', (e) => {
    if (
      host.hidden ||
      e.repeat ||
      e.ctrlKey ||
      e.metaKey ||
      e.altKey ||
      e.target.closest('dialog,input,select,textarea')
    )
      return;
    const k = e.key.toLowerCase();
    if (k === ' ' && !e.target.closest('button')) {
      e.preventDefault();
      start(false);
      return;
    }
    if (k.length !== 1) return;
    const bass = bassKeys.indexOf(k),
      drum = drumKeys.indexOf(k);
    if (bass < 0 && drum < 0) return;
    e.preventDefault();
    handlePad(
      host.querySelector(
        bass >= 0
          ? '[data-pad=bass][data-index="' + (bass + 23) + '"]'
          : '[data-pad=drums][data-index="' + drum + '"]',
      ),
    );
  });
  function mount() {
    if (mounted) return;
    try {
      const stored = JSON.parse(localStorage.getItem(key));
      if (valid(stored)) project = stored;
    } catch {}
    mounted = true;
    view();
  }
  return {
    mount,
    toolbar,
    leave: () => {
      if (mounted) stop();
    },
  };
})();
