const $ = (id) => document.getElementById(id);
const paths = {
  score: 'M3 3h12l5 5v14H3zM14 3v6h6M13 16V10l3 1M13 16a2 1.6 0 1 1-4 0 2 1.6 0 1 1 4 0',
  sequence: 'M3 5h5v5H3zm13 0h5v5h-5zM9.5 14h5v5h-5zM3 14v5m18-5v5M12 5v5',
  metronome: 'M3 21 9 3h5l6 18H3zm9-5 8-13M9 16h6',
  download: 'M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5',
  stop: 'M5 5h14v14H5z',
  bass: 'M13 9l7-7 2 2-7 7m-2-2c-1-2-5-2-5 1 0 3-5 1-6 6-1 4 2 7 6 6 5-1 3-6 6-6s3-4 1-5M6 16l2 2m2-6 2 2M19 3l-1-1m3 3 1 1',
  drums: 'M3 11c0-4 18-4 18 0v7c0 4-18 4-18 0zM3 11c0 4 18 4 18 0M7 14v6m10-6v6M2 3l9 7M21 2l-7 8',
  dictionary: 'M5 21V5a2 2 0 0 1 2-2h12v18H7a2 2 0 0 1 0-4h12M9 13l3-7 3 7m-5-2h4',
  logo: 'M2 10v4M6 6v12M10 2v20M14 7v10M18 4v16M22 9v6',
  mix: 'M4 3v5m0 4v9M12 3v10m0 4v4M20 3v3m0 4v11M1.6 8h4.8v4H1.6zM9.6 13h4.8v4H9.6zM17.6 6h4.8v4h-4.8z',
  wave: 'M2 12h3l3-9 4 18 4-14 3 5h3',
  book: 'M12 6Q7 3 2 5v15q5-2 10 1 5-3 10-1V5q-5-2-10 1v15',
  help: 'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M9 9a3 3 0 1 1 4 3q-1 .5-1 2m0 3h.01',
  info: 'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M12 16v-5m0-3h.01',
  moon: 'M21 13a9 9 0 0 1-10-10 9.3 9.3 0 1 0 10 10Z',
  sun: 'M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1 1m12 12 1 1M5 19l1-1M18 6l1-1',
  reset: 'M3 4v6h6M3 10a9 9 0 1 1 2 8',
  play: 'M5 4q0-2 2-1l13 8q2 1 0 2L7 21q-2 1-2-1Z',
  pause: 'M5 4h4v16H5zM15 4h4v16h-4z',
  down: 'M6 9l6 6 6-6',
  left: 'M15 5l-7 7 7 7',
  right: 'M9 5l7 7-7 7',
  close: 'M6 6l12 12M6 18 18 6',
  bulb: 'M9 17c0-3-4-4-4-8a7 7 0 1 1 14 0c0 4-4 5-4 8ZM10 21h4',
  expand: 'M9 4H4v5m11-5h5v5M4 15v5h5m11-5v5h-5',
  home: 'M2 11 12 3l10 8M5 9v12h5v-7h4v7h5V9',
  usb: 'M12 21V2l-2 3h4l-2-3M12 17l-6-5V9m6 5 6-5V6M5 8h2v1H5zm12-3h2v2h-2zM11 20h2v2h-2z',
  phones: 'M3 15v-3a9 9 0 0 1 18 0v3M3 13h5v8H5q-2 0-2-2zM21 13h-5v8h3q2 0 2-2z',
  setup:
    'M12 2l2 2 4 .5.5 3.5 3.5 4-3.5 4-.5 3.5-4 .5-2 2-2-2-4-.5-.5-3.5L2 12l3.5-4L6 4.5l4-.5zM15 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
};
function icon(name) {
  return (
    '<svg aria-hidden="true" viewBox="0 0 24 24" stroke="currentColor" fill="' +
    (['play', 'pause'].includes(name) ? 'currentColor' : 'none') +
    '" stroke-width="' +
    (name === 'logo' ? 2.6 : 1.9) +
    '" stroke-linecap="round" stroke-linejoin="round"><path d="' +
    paths[name] +
    '"/></svg>'
  );
}
document.querySelectorAll('[data-icon]').forEach((el) => (el.innerHTML = icon(el.dataset.icon)));
const clamp = (n, min, max) => Math.max(min, Math.min(max, n));
const list = (n, fn) => Array.from({ length: n }, (_, i) => fn(i)).join('');
const signed = (n) => (n > 0 ? '+' : '') + Number(n).toFixed(1);
const db = (n) => (n <= -80 ? '−∞' : signed(n));
const shortFreq = (n) => (n >= 1000 ? +(n / 1000).toFixed(2) + 'k' : n);
const names = [
  'Voz 1',
  'Voz 2',
  'Guitarra',
  'Bajo',
  'Teclado',
  'Bombo',
  'Caja',
  'Platos',
  'Voz 3',
  'Coros',
  'Eléctrica',
  'Piano',
  'Tom 1',
  'Tom 2',
  'Hi-hat',
  'Ambiente',
  'Stereo',
  'MIX 1',
  'MIX 2',
  'MIX 3',
  'MIX 4',
  'MIX 5',
  'MIX 6',
  'MATRIX 1',
  'MATRIX 2',
  'ST IN',
  'FX RTN 1',
  'FX RTN 2',
  'FX 1',
  'FX 2',
  'Monitor',
];
const colors = [
  '#0cb796',
  '#1baf76',
  '#2489e8',
  '#8064dd',
  '#c654b6',
  '#e65071',
  '#ed8935',
  '#179ccc',
  '#ec4846',
];
const bandNames = ['HPF', 'LOW', 'L-MID', 'H-MID', 'HIGH'];
const bandColors = ['#f05258', '#12b9d9', '#9257ea', '#efa91c', '#f27532'];
const banks = [
  [0, 1, 2, 3, 4, 5, 6, 7],
  [8, 9, 10, 11, 12, 13, 14, 15],
  [25, 26, 27, 28, 29, 30, 16, null],
  [17, 18, 19, 20, 21, 22, 23, 24],
  [0, 1, 8, 9, 2, 10, 3, 4],
  [5, 6, 7, 12, 13, 14, 15, 25],
];
const bankNames = ['INPUT 1–8', 'INPUT 9–16', 'FX/MON', 'OUTPUT', 'CUSTOM 1', 'CUSTOM 2'];
const channel = () => channels[selected],
  label = (i) => (i < 16 ? 'CH ' + (i + 1) : i === 16 ? 'ST L/R' : names[i]);
const color = (i) => colors[i === 16 ? 8 : i % 8];
const band = () => channel().bands[point];
let channels, selected, bank, point, panel, phones, cue, sendIndex, editing, scene, sceneName, isolated;
const trackNames = [
  'Voz 1',
  'Voz 2',
  'Guitarra acústica',
  'Bajo',
  'Teclado',
  'Bombo',
  'Caja',
  'Crash y ride',
  'Voz 3',
  'Coros',
  'Guitarra eléctrica',
  'Piano',
  'Toms agudos',
  'Toms graves',
  'Hi-hat',
  'Ambiente',
];
function toBands(a) {
  return a.slice(0, 5).map((f, i) => [f, i ? a[i + 4] : 0, 1]);
}
function init() {
  if (!engine.score) engine.setSequence(null);
  pickLine = null;
  clearPractice();
  comparison = null;
  channels = names.map((name, i) => ({
    name,
    on: true,
    eq: i < 28,
    hpf: i < 16,
    gate: false,
    comp: false,
    trim: 0,
    pan: 0,
    thr: -18,
    ratio: 3,
    attack: 20,
    release: 120,
    gthr: -45,
    gattack: 4,
    hold: 100,
    grelease: 180,
    sends: [-12, -24, -30, -18, -10, -20, -16, -24],
    pre: Array(6).fill(true),
    fader: [0, -6, -5, -2, -8, -4, -6, -9, -10, -10, -7, -10, -10, -9, -6, -22][i] ?? 0,
    bands: toBands(
      i < 16 ? [80, 145, 320, 3100, 10000, 2, -3, 3, 1.5] : [80, 120, 350, 2500, 9000, 0, 0, 0, 0],
    ),
  }));
  for (const [instrument, id] of Object.entries(instruments)) {
    if (id > 0) channels[id].bands = toBands(Object.values(presets[instrument])[0]);
  }
  selected = bank = sendIndex = 0;
  point = 2;
  panel = 'eq';
  phones = 68;
  cue = null;
  isolated = false;
  editing = 'freq';
  sceneName = 'Rock Band';
}
let timer;
function toast(message) {
  $('toast').textContent = message;
  clearTimeout(timer);
  timer = setTimeout(() => ($('toast').textContent = ''), 3400);
}
function channelName(id) {
  return engine.score && id === scoreAudio.clickChannel ? 'Metrónomo' : channels[id].name;
}
function connectScore(id) {
  const linked = engine.score;
  if (id === undefined) {
    if (linked) {
      engine.setScore(false);
      render();
    }
    return;
  }
  engine.setScore(true);
  if (
    !linked ||
    (selected !== 16 && selected !== scoreAudio.clickChannel && !scoreStudio.channelIds().includes(selected))
  )
    jumpTo(id);
  else updateScoreInputs();
}
function updateScoreInputs() {
  const ids = scoreStudio.channelIds();
  const buttons = [...ids, scoreAudio.clickChannel, 16]
    .map(
      (i) =>
        `<button data-action="score-strip" data-i="${i}" aria-pressed="${i === selected}" style="--strip-color:${color(i)}"><i></i>${i === 16 ? 'MAIN' : i + 1 + ' · ' + channelName(i)}</button>`,
    )
    .join('');
  const filtered = isolated || cue !== null;
  const all = $('sc-all');
  if (all) all.hidden = !filtered;
  const bar = $('score-inputs');
  const html =
    buttons + (filtered || scoreStudio.filtered ? '<button data-action="score-all">Oír todas</button>' : '');
  if (bar.innerHTML !== html) {
    const scroll = bar.scrollLeft;
    bar.innerHTML = html;
    bar.scrollLeft = scroll;
  }
}
function scoreTracksDialog() {
  const ids = [...scoreStudio.channelIds(), scoreAudio.clickChannel];
  modal(
    'Pistas de la partitura',
    '<p>Escuchá un canal solo o volvé a la mezcla. El volumen de cada pista en Partituras se aplica antes de entrar a la consola.</p><div class="track-list">' +
      ids
        .map(
          (
            id,
          ) => `<button data-action="score-audition" data-i="${id}" class="${selected === id ? 'picked' : ''}">
      <i class="dot" style="--color:${color(id)}"></i><small>${String(id + 1).padStart(2, '0')}</small>
      <span>${channelName(id)}</span>${icon('play')}</button>`,
        )
        .join('') +
      '</div>' +
      button('score-all', 'Escuchar la mezcla completa', 'btn primary'),
  );
}
function playerLabel() {
  if (engine.score) updateScoreInputs();
  const listening = cue !== null || isolated;
  const target = listening
    ? channelName(selected)
    : engine.score
      ? 'partitura'
      : engine.sequence
        ? 'secuencia'
        : practiceGroup === 'rhythm'
          ? 'bajo + batería'
          : practiceGroup
            ? 'batería'
            : 'mezcla';
  const kitPlay = $('kit-play');
  if (kitPlay) {
    kitPlay.innerHTML = icon(engine.playing ? 'pause' : 'play');
    kitPlay.setAttribute('aria-label', (engine.playing ? 'Pausar ' : 'Reproducir ') + target);
    kitPlay.disabled = engine.loading;
  }
  $('play').disabled = engine.loading;
  $('play').innerHTML = engine.loading
    ? 'Cargando…'
    : engine.playing
      ? icon('pause') +
        'Pausar' +
        (listening || practiceGroup || engine.sequence || engine.score ? ' · ' + target : '')
      : icon('play') + 'Oír ' + target;
  const solo = $('solo');
  if (solo) {
    solo.setAttribute('aria-pressed', String(listening));
    solo.innerHTML = icon(listening ? 'mix' : 'phones') + (listening ? 'Volver a mezcla' : 'Escuchar solo');
  }
  $('console')
    .querySelectorAll('.lcdlabels [data-i]')
    .forEach((el) => {
      const id = Number(el.dataset.i);
      el.classList.toggle(
        'dimmed',
        id !== 16 &&
          ((engine.score && !!scoreStudio.inputNotice(id)) || (cue !== null ? cue !== id : !audible(id))),
      );
    });
}

function tracksDialog() {
  if (engine.score) return scoreTracksDialog();
  modal(
    'Pistas de la demo',
    '<p>Elegí un sonido para escucharlo solo y abrir su ecualizador. Las voces son vocalizaciones sin letra.</p>' +
      '<div class="track-list">' +
      trackNames
        .map(
          (name, id) =>
            `<button data-action="audition" data-i="${id}" class="${selected === id ? 'picked' : ''}">
       <i class="dot" style="--color:${color(id)}"></i><small>${String(id + 1).padStart(2, '0')}</small>
       <span>${name}${engine.filename(id) ? ' · Local' : ''}</span>${icon('play')}</button>`,
        )
        .join('') +
      '</div>' +
      button('mix', 'Escuchar la mezcla completa', 'btn primary'),
  );
}
function setCue(id) {
  if (id > 16) return toast('La escucha está disponible en CH 1–16 y MAIN.');
  clearPractice();
  select(id);
  isolated = false;
  cue = cue === id ? null : id;
  openPanel('CUE');
  if (cue !== null) engine.play();
}

function audition(id) {
  engine.setSequence(null);
  clearPractice();
  $('dialog').close();
  cue = null;
  isolated = true;
  jumpTo(id);
  engine.play();
}

function listenToMix() {
  clearPractice();
  $('dialog').close();
  isolated = false;
  cue = null;
  if (selected > 16) jumpTo(16);
  else render();
  engine.play();
}
const marks = [
  [10, 0],
  [5, 10],
  [0, 21],
  [-5, 32],
  [-10, 43],
  [-15, 52],
  [-20, 61],
  [-30, 72],
  [-40, 81],
  [-50, 88],
  [-60, 94],
  [-80, 100],
];
function convert(v, idx = 0) {
  const j = 1 - idx;
  for (let i = 1; i < marks.length; i++) {
    const a = marks[i - 1],
      b = marks[i];
    if (idx ? v <= b[idx] : v >= b[idx]) return a[j] + ((v - a[idx]) / (b[idx] - a[idx])) * (b[j] - a[j]);
  }
  return marks.at(-1)[j];
}
const ticks = marks
  .map(
    ([n, pos], i) =>
      '<div class="tick" style="top:' +
      pos +
      '%"><span>' +
      (n === -80 ? '∞' : Math.abs(n)) +
      '</span></div>' +
      (i ? '<div class="tick minor" style="top:' + (marks[i - 1][1] + pos) / 2 + '%"></div>' : ''),
  )
  .join('');
function strip(i, k) {
  if (i === null) return '<div class="strip"></div>';
  const c = channels[i];
  return `<div class="strip">
    ${['SEL', 'CUE', 'ON'].map((v, j) => `<button class="key ${[selected === i ? 'green' : '', cue === i ? 'red' : '', c.on ? 'gold' : ''][j]}" data-action="${v}" data-i="${i}" title="${v} · ${channelName(i)}" aria-label="${v} ${channelName(i)}" aria-pressed="${[selected === i, cue === i, c.on][j]}">${v}</button>`).join('')}
    <div class="rail" data-rail="${i}" tabindex="0" role="slider" aria-label="Fader ${channelName(i)}" aria-valuemin="-80" aria-valuemax="10" aria-valuenow="${c.fader}" style="--pos:${convert(c.fader)}%">${ticks}<div class="cap"></div></div>
    <button class="number" data-action="fader" data-i="${i}">${k === 8 ? 'MAIN' : k + 1}</button></div>`;
}
function dyn(n) {
  const c = channel(),
    isGate = n === 1;
  const active = isGate ? c.gate : c.comp;
  const val = isGate ? c.gthr : c.thr;
  const x = ((val + 80) * 70) / 80,
    y = 60 - (x * 60) / 70;
  const shape = isGate ? `M0 90 L${x} ${y + 30} V${y} L70 0` : `M0 60 L${x} ${y} L70 ${y - y / c.ratio}`;
  return `<button data-action="${isGate ? 'gate' : 'comp'}" title="${isGate ? 'Puerta de ruido' : 'Compresor'}">
  <div class="dynhead"><b class="${active ? 'lit' : ''}">DYN ${n}</b>${isGate ? 'GATE' : 'COMP'}</div>
  <div class="dynbody"><svg viewBox="0 0 70 60"><path d="M0 60L70 0" stroke="#71808a" stroke-dasharray="2 3" fill="none"/>
   <path d="${shape}" stroke="#45e28f" stroke-width="1.6" fill="none"/><circle cx="${x}" cy="${y}" r="3.5" fill="#46dd91" stroke="white"/></svg>
  <i class="dynmeter"></i><div><small>THRESH</small><br>${val} dB<br><small>${isGate ? 'RANGE' : 'RATIO'}</small><br>${isGate ? '−40 dB' : c.ratio + ':1'}</div></div></button>`;
}
function rotary(k, title, angle) {
  return `<div class="rotary" role="slider" data-knob="${k}" aria-label="${title}" tabindex="0" title="${title} · arrastrá hacia arriba o abajo" style="transform:rotate(${angle}deg)"></div>`;
}
function hardware() {
  return `<div class="hardware">
   <button class="port" data-action="usb" title="USB">${icon('usb')}<i></i></button>
   <div class="phones"><button data-action="phones" class="jack" aria-label="Auriculares"></button>PHONES
    <div class="dial">${rotary('phones', 'Nivel de auriculares', phones * 2.7 - 135)}</div>LEVEL</div>
   <div class="brandplate"><strong><svg viewBox="0 0 30 30">
   <circle cx="15" cy="15" r="14" stroke="white" stroke-width="1.6" fill="none"/>${list(3, (j) => `<path transform="rotate(${120 * j} 15 15)" d="M15 3v23m-3-18v10l3 3 3-3V8" fill="none" stroke="white" stroke-width="1.5"/>`)}</svg>YAMAHA</strong>
   <div><small>DIGITAL MIXING CONSOLE</small><b>DM3</b></div></div>
   <div class="encoder"><button data-action="encoder">TOUCH<br>AND<br>TURN</button>${rotary('turn', 'Touch and Turn', 0)}</div>
   <h4>FADER BANK</h4><div class="banks">${bankNames.map((n, i) => `<button data-action="bank" data-i="${i}">${n}<span class="key ${i === bank ? 'green' : ''}"></span></button>`).join('')}</div>
   <button class="home" data-action="home" title="HOME" aria-label="HOME">${icon('home')}<span class="key blue"></span></button>
   <h4>USER DEFINED KEYS</h4><div class="keys">${list(6, (i) => `<button class="key gold" data-action="user" data-i="${i}" title="${keyActions[i][0]}">${i + 1}</button>`)}</div>
 </div>`;
}
function screen() {
  const c = channel(),
    [freq, g, q] = band();
  const visible = [...banks[bank], 16];
  return `<div class="glass"><div class="display">
    <div class="screenbar">
    <button data-action="scene"><strong>A01</strong> &nbsp; ${sceneName}</button>
    <div class="bankmeters">${list(24, (i) => `<i style="height:${45 + ((i * 83) % 55)}%"></i>`)}</div>
    <button data-action="input">${label(selected)} · ${channelName(selected)}</button>
    <button data-action="phones" aria-label="Monitor">${icon('phones')}</button>
    <button data-action="setup" aria-label="Configuración">${icon('setup')}</button>
    <button data-action="home" aria-label="Inicio">${icon('home')}</button></div>
    <div class="screenmiddle">
     <div class="eqbox"><div class="eqbar">
     <button data-action="lcdEQ" class="${c.eq ? 'lit' : ''}">EQ</button>
     <button data-action="hpf" class="${c.hpf ? 'lit' : ''}">HPF</button>
     ${['q', 'freq', 'gain'].map((k, i) => `<button class="read" data-action="read" data-key="${k}"><span>${['Q', 'F', 'G'][i]}</span><b id="lcd-${k}">${[point ? q.toFixed(1) : '—', shortFreq(freq) + ' Hz', point ? signed(g) + ' dB' : '—'][i]}</b></button>`).join('')}
     </div><canvas id="graph" aria-label="EQ. Arrastrá los puntos o usá los controles de la guía."></canvas></div>
     <div class="dyn">${dyn(1)}${dyn(2)}</div>
     <div class="sendbox">${list(8, (i) => `<button class="${i < 6 ? '' : 'fx'}" data-action="send" data-i="${i}">${i < 6 ? 'MIX ' + (i + 1) : 'FX ' + (i - 5)}<i style="--amount:${100 - convert(c.sends[i])}%"></i></button>`)}</div>
     <button class="vu" data-action="meter">STEREO<div class="meter"><i style="clip-path:inset(15% 0 0)"></i><small>${[0, 6, 12, 18, 24, 30, 40, 50, 60].map((v) => '<span>' + v + '</span>').join('')}</small><i style="clip-path:inset(22% 0 0)"></i></div>L &nbsp; R</button>
    </div>
    <div class="lcdlabels">${visible.map((i) => (i === null ? '<div></div>' : `<button data-action="channel" data-i="${i}" class="${i === selected ? 'selected' : ''}" style="--color:${color(i)};--level:${channels[i].on ? 51 - convert(channels[i].fader) * 0.46 : 0}%">${i < 16 ? label(i) : i === 16 ? 'ST L/R' : 'OUT'}<span data-level="${i}">${db(channels[i].fader)}</span><b>${channelName(i)}</b></button>`)).join('')}</div>
   </div></div>
   <div class="strips">${visible.map(strip).join('')}</div>`;
}
function render() {
  $('console').innerHTML =
    ['top:3%;left:2%', 'top:3%;right:2%', 'bottom:4%;left:2%', 'bottom:4%;right:2%']
      .map((p) => '<i class="screw" style="' + p + '"></i>')
      .join('') +
    screen() +
    hardware();
  renderGuide();
  drawGraph();
  engine.sync();
}

function geometry() {
  const canvas = $('graph'),
    w = canvas.clientWidth,
    h = canvas.clientHeight;
  const left = w * 0.074,
    width = w * 0.885,
    mid = h * 0.45,
    scale = (h * 0.365) / 18;
  const x = (f) => left + (Math.log10(f / 20) / 3) * width,
    y = (g) => mid - g * scale;
  return { canvas, w, h, x, y, left, width, mid, scale };
}
function drawGraph(spectrum) {
  if (!$('graph')) return;
  const { canvas, w, h, x, y } = geometry();
  if (!w || !h) return;
  const r = Math.max(2, devicePixelRatio);
  if (canvas.width !== Math.round(w * r) || canvas.height !== Math.round(h * r)) {
    canvas.width = Math.round(w * r);
    canvas.height = Math.round(h * r);
  }
  const ctx = canvas.getContext('2d'),
    c = channel();
  ctx.setTransform(r, 0, 0, r, 0, 0);
  ctx.fillStyle = '#13181f';
  ctx.fillRect(0, 0, w, h);
  ctx.font = w * 0.027 + 'px Arial';
  ctx.fillStyle = '#a4b1c0';
  ctx.textBaseline = 'middle';
  const line = (x1, y1, x2, y2, col) => {
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.strokeStyle = col;
    ctx.lineWidth = 0.75;
    ctx.stroke();
  };
  for (let n = -18; n <= 18; n += 6) {
    line(x(20), y(n), x(20000), y(n), n ? '#353d46' : '#7e8994');
    ctx.fillText(n > 0 ? '+' + n : n, w * 0.008, y(n));
  }
  ctx.textAlign = 'center';
  for (let n of [
    20, 30, 40, 50, 60, 70, 80, 90, 100, 200, 300, 400, 500, 600, 700, 800, 900, 1000, 2000, 3000, 4000, 5000,
    6000, 7000, 8000, 9000, 10000, 20000,
  ]) {
    const major = [20, 50, 100, 200, 500, 1000, 2000, 5000, 10000, 20000].includes(n);
    line(x(n), y(18), x(n), y(-18), major ? '#3c4650' : '#222933');
    if (major) ctx.fillText(shortFreq(n), x(n), h * 0.922);
  }
  ctx.save();
  ctx.beginPath();
  ctx.rect(x(20), y(18), x(20000) - x(20), y(-18) - y(18));
  ctx.clip();
  const grad = ctx.createLinearGradient(0, h * 0.12, 0, h * 0.84);
  grad.addColorStop(0, '#87a7adbb');
  grad.addColorStop(1, '#50677944');
  ctx.fillStyle = grad;
  for (let j = 0; j < 100; j++) {
    const f = 20 * 1000 ** (j / 100);
    const a = spectrum
      ? spectrum(f) * 0.92
      : (0.13 + 0.42 * Math.abs(Math.sin(j * 1.86) * Math.cos(j * 0.32)) + 0.24 * Math.sin(j / 6) ** 2) *
        Math.min(1, j / 21, (107 - j) / 34);
    ctx.fillRect(x(f), y(-18), w * 0.0066, -h * a);
  }
  ctx.beginPath();
  for (let j = 0; j <= 360; j++) {
    const f = 20 * 1000 ** (j / 360);
    const d = c.bands.reduce((sum, [hz, g, q], i) => {
      if (!i) return c.hpf ? -10 * Math.log10(1 + (hz / f) ** 4) : 0;
      if (!c.eq) return sum;
      const ratio = f / hz,
        A = 10 ** (g / 40),
        b = (1 - ratio ** 2) ** 2;
      return sum + 10 * Math.log10((b + ((A * ratio) / q) ** 2) / (b + (ratio / (A * q)) ** 2));
    }, 0);
    ctx.lineTo(x(f), y(d));
  }
  ctx.strokeStyle = '#48fbb0';
  ctx.lineWidth = w * 0.006;
  ctx.stroke();
  ctx.lineTo(x(20000), y(-18));
  ctx.lineTo(x(20), y(-18));
  ctx.fillStyle = '#3dfda516';
  ctx.fill();
  ctx.restore();
  c.bands.forEach(([hz, g], i) => {
    if (!i && selected >= 16) return;
    ctx.globalAlpha = (i ? c.eq : c.hpf) ? 1 : 0.52;
    const cx = x(hz),
      cy = y(i ? g : -3);
    if (i === point && panel === 'eq') {
      ctx.beginPath();
      ctx.arc(cx, cy, w * 0.034, 0, Math.PI * 2);
      ctx.fillStyle = bandColors[i] + '50';
      ctx.fill();
      ctx.strokeStyle = bandColors[i];
      ctx.lineWidth = w * 0.003;
      ctx.stroke();
    }
    ctx.beginPath();
    ctx.arc(cx, cy, w * 0.02, 0, Math.PI * 2);
    ctx.fillStyle = bandColors[i];
    ctx.fill();
    ctx.lineWidth = w * 0.004;
    ctx.strokeStyle = '#fff';
    ctx.stroke();
    ctx.globalAlpha = 1;
  });
}
const params = {
  freq: ['Frecuencia', 0, 1000, 1, ' Hz', 'Desplazá el punto a izquierda o derecha para elegir la zona.'],
  gain: ['Ganancia', -18, 18, 0.5, ' dB', 'Subí para realzar, bajá para atenuar. 0 dB deja esa banda plana.'],
  q: ['Ancho de banda (Q)', 0.3, 10, 0.1, '', 'Q bajo abarca más frecuencias. Q alto concentra el cambio.'],
  fader: [
    'Nivel del fader',
    -80,
    10,
    0.5,
    ' dB',
    '0 dB deja pasar el nivel sin amplificarlo. −∞ cierra el fader.',
  ],
  trim: [
    'Ganancia digital',
    -24,
    18,
    0.5,
    ' dB',
    'Ajuste digital de la pista de prueba. Revisá el nivel antes de procesar.',
  ],
  pan: ['Panorama', -100, 100, 1, '', 'Mové a izquierda o derecha. 0 es el centro.'],
  phones: ['Nivel de escucha', 0, 100, 1, ' %', 'En la web regula el volumen final del reproductor.'],
  thr: ['Threshold', -60, 0, 1, ' dB', 'Umbral a partir del cual se reducen los picos.'],
  ratio: ['Ratio', 1, 12, 0.5, ':1', 'Con 3:1, cada 3 dB sobre el umbral se convierten en 1 dB.'],
  attack: ['Attack', 1, 100, 1, ' ms', 'Un ataque más largo conserva mejor el golpe inicial.'],
  release: ['Release', 20, 1000, 5, ' ms', 'Tiempo que tarda en dejar de comprimir.'],
  gthr: ['Threshold', -80, 0, 1, ' dB', 'Por debajo del umbral se atenúa la señal.'],
  gattack: ['Attack', 1, 100, 1, ' ms', 'Tiempo de apertura.'],
  hold: ['Hold', 0, 500, 5, ' ms', 'Tiempo que se mantiene abierta tras caer la señal.'],
  grelease: ['Decay', 10, 1500, 5, ' ms', 'Velocidad de cierre de la puerta.'],
  send: ['Nivel de envío', -80, 10, 0.5, ' dB', 'Ajuste de práctica. El envío no se suma a la demo.'],
};
function range(k) {
  const d = params[k].slice();
  if (k === 'freq' && !point) d[2] = Math.round((Math.log10(30) / 3) * 1000);
  return d;
}
function value(k) {
  const c = channel();
  switch (k) {
    case 'freq':
      return Math.round((Math.log10(band()[0] / 20) / 3) * 1000);
    case 'gain':
      return band()[1];
    case 'q':
      return band()[2];
    case 'phones':
      return phones;
    case 'send':
      return c.sends[sendIndex];
    default:
      return c[k];
  }
}
function formatted(k) {
  const v = value(k);
  return (
    (k === 'freq'
      ? band()[0]
      : ['gain', 'fader', 'trim', 'send'].includes(k)
        ? db(v)
        : k === 'q'
          ? v.toFixed(1)
          : v) + params[k][4]
  );
}
function slider(k, explain = true) {
  const [name, min, max, step, , hint] = range(k),
    v = value(k);
  const readout = explain
    ? `<output>${formatted(k)}</output>`
    : `<button class="value" title="Editar valor exacto" aria-label="Editar ${name}" data-action="precise" data-key="${k}">${formatted(k)}</button>`;
  return `<div class="param"><span class="row"><span>${name}</span>${readout}</span>
 <input class="slider" aria-label="${name}" type="range" min="${min}" max="${max}" step="${step}" value="${v}" data-param="${k}" aria-valuetext="${formatted(k)}" style="--pct:${(100 * (v - min)) / (max - min)}%">${explain ? '<small>' + hint + '</small>' : ''}</div>`;
}
function precise(k) {
  const [title, lo, hi, step, unit, help] = range(k);
  const [min, max, current] = k === 'freq' ? [20, point ? 20000 : 600, band()[0]] : [lo, hi, value(k)];
  modal(
    title,
    `<form id="precision"><p>${help}</p>
   <label>Valor entre ${min} y ${max}${unit}
   <input class="search" type="number" inputmode="decimal" min="${min}" max="${max}" step="${step}" value="${current}" required></label>
   <div class="actions"><button class="btn primary" type="submit">Aplicar</button></div></form>`,
  );
  const input = $('precision').querySelector('input');
  input.focus();
  input.select();
  $('precision').onsubmit = (e) => {
    e.preventDefault();
    beginMove(k);
    if (k === 'freq') {
      band()[0] = input.valueAsNumber;
      captureMove(k);
      showValues();
    } else setParam(k, input.valueAsNumber);
    $('dialog').close();
    updateCoach(true);
  };
}
function showValues() {
  document.querySelectorAll('.slider').forEach((el) => {
    const k = el.dataset.param,
      v = value(k);
    el.value = v;
    el.style.setProperty('--pct', (100 * (v - el.min)) / (el.max - el.min) + '%');
    el.parentNode.querySelector('output,.value').textContent = formatted(k);
    el.setAttribute('aria-valuetext', formatted(k));
  });
  $('lcd-freq').textContent = shortFreq(band()[0]) + ' Hz';
  $('lcd-q').textContent = point ? formatted('q') : '—';
  $('lcd-gain').textContent = point ? formatted('gain') : '—';
  const c = channel();
  document.querySelectorAll('[data-rail="' + selected + '"]').forEach((el) => {
    el.style.setProperty('--pos', convert(c.fader) + '%');
    el.setAttribute('aria-valuenow', c.fader);
  });
  document
    .querySelectorAll('[data-level="' + selected + '"]')
    .forEach((el) => (el.textContent = db(c.fader)));
  document.querySelector('[data-knob="phones"]').style.transform = 'rotate(' + (phones * 2.7 - 135) + 'deg)';
  const send = document.querySelector('.sendbox button[data-i="' + sendIndex + '"] i');
  send.style.setProperty('--amount', 100 - convert(c.sends[sendIndex]) + '%');
  updateCoach(true);
  drawGraph();
  engine.sync();
}
function setParam(k, v, comparing = false) {
  if (!comparing && (!comparison || comparison.k !== k || comparison.original)) beginMove(k);
  const [, lo, hi, step] = range(k);
  v = +clamp(Math.round(v / step) * step, lo, hi).toFixed(2);
  const c = channel();
  editing = k;
  switch (k) {
    case 'freq':
      band()[0] = Math.min(point ? 20000 : 600, Math.round(20 * 1000 ** (v / 1000)));
      break;
    case 'gain':
      band()[1] = v;
      break;
    case 'q':
      band()[2] = v;
      break;
    case 'phones':
      phones = v;
      break;
    case 'send':
      c.sends[sendIndex] = v;
      break;
    default:
      c[k] = v;
  }
  if (!comparing) captureMove(k);
  if (['thr', 'ratio', 'gthr'].includes(k)) $('console').querySelector('.dyn').innerHTML = dyn(1) + dyn(2);
  showValues();
}
const order = [
  'eq',
  'input',
  'gate',
  'comp',
  'send',
  'fader',
  'SEL',
  'CUE',
  'ON',
  'meter',
  'bank',
  'encoder',
  'home',
  'user',
  'phones',
  'usb',
  'scene',
  'setup',
];
function tip(title, content) {
  return '<div class="tip">' + icon('bulb') + '<div><b>' + title + '</b><p>' + content + '</p></div></div>';
}
function toggle(k, on, title) {
  return `<button class="switch ${on ? 'on' : ''}" role="switch" aria-checked="${on}" aria-label="${title}" data-action="toggle" data-key="${k}"></button>`;
}
function button(action, text, style = 'btn') {
  return `<button class="${style}" data-action="${action}">${text}</button>`;
}
function renderGuide() {
  hidePreview();
  comparison = null;
  const c = channel(),
    isEQ = panel === 'eq',
    supported = selected < 28;
  const [title, intro, practice, controls = [], switchKey] = guides[panel];
  let details = '',
    content = intro;
  if (isEQ && supported) {
    const [name] = bandsInfo[point];
    details = `<div class="bands">${bandNames.map((b, i) => `<button data-action="point" data-i="${i}" style="--color:${bandColors[i]}" class="${i === point ? 'active' : ''}" ${i === 0 && selected >= 16 ? 'disabled' : ''}><i class="dot"></i>${b}</button>`).join('')}</div>
    <div class="row band-name"><h3>${name}</h3><button data-action="band-help">${icon('info')}Cómo ajustar</button></div>
    <div class="params">${(point ? ['freq', 'gain', 'q'] : ['freq']).map((k) => slider(k, false)).join('')}</div>
    ${coachMarkup()}`;
  } else {
    let extra = '';
    if (panel === 'send')
      extra =
        `<h3 class="sub">${sendIndex < 6 ? 'MIX ' + (sendIndex + 1) : 'FX ' + (sendIndex - 5)}</h3>` +
        (sendIndex < 6
          ? '<div class="row">PRE FADER' + toggle('pre', c.pre[sendIndex], 'PRE FADER') + '</div>'
          : '');
    if (panel === 'bank') extra = '<h3 class="sub">Banco activo · ' + bankNames[bank] + '</h3>';
    if (panel === 'scene')
      extra = button('store', 'Guardar escena local') + button('recall', 'Recuperar escena');
    if (panel === 'home') extra = button('rear', 'Explorar el panel trasero');
    if (panel === 'user')
      extra = '<ol>' + keyActions.map(([name]) => '<li>' + name + '</li>').join('') + '</ol>';
    if (panel === 'usb') extra = button('audio', 'Opciones de audio');
    if (panel === 'setup')
      extra =
        button('rear', 'Explorar el panel trasero') +
        '<a class="textlink" href="#manual">Abrir el manual →</a>';
    if (panel === 'encoder')
      extra = '<h3 class="sub">Parámetro activo · ' + params[editing][0] + '</h3>' + slider(editing);
    const unavailable =
      isEQ ||
      (panel === 'gate' && selected >= 16) ||
      (panel === 'comp' && !supported) ||
      (panel === 'send' && selected >= 16 && selected <= 24);
    if (unavailable) {
      content = 'Esta práctica se realiza en un canal de entrada. Seleccioná una de las tiras CH 1–16.';
      extra = button('first', 'Seleccionar CH 1');
    }
    details = `<p class="description sub">${content}</p>${extra}
   ${controls.length && !unavailable ? '<div class="params">' + controls.map((k) => slider(k)).join('') + '</div>' : ''}
   ${!unavailable && (controls.length || ['encoder', 'ON', 'CUE'].includes(panel)) ? coachMarkup() : tip('Para practicar', practice)}
   ${supported ? button('eq', 'Volver al ecualizador →', 'textlink') : ''}`;
  }
  const sw = isEQ ? (point ? 'eq' : 'hpf') : switchKey;
  const canSwitch =
    sw && !((isEQ && !supported) || (panel === 'gate' && selected >= 16) || (panel === 'comp' && !supported));
  $('guide').innerHTML =
    `<div class="row"><h2>${title}</h2>${canSwitch ? toggle(sw, sw === 'cue' ? cue === selected : c[sw], isEQ && !point ? 'Filtro HPF' : title) : ''}</div>
 <div class="track-line"><button class="channel" data-action="channels" title="Elegir canal"><i class="dot" style="--color:${color(selected)}"></i>${label(selected)} · ${channelName(selected)}${icon('down')}</button>
 ${selected < 16 ? '<button id="solo" data-action="solo"></button>' : ''}</div>
 ${engine.score ? '' : engine.sequence ? sequencer.toolbar() : selected === 3 ? bassToolbar() : drumToolbar()}
 ${selected > 16 ? '<p class="simulation-note">Bus de práctica visual. El audio se mezcla en CH 1–16 y MAIN.</p>' : ''}${details}`;
  playerLabel();
  glossary.mark($('guide'));
  updateCoach();
}
function select(i) {
  if (!inGroup(i) && i !== 16) practiceGroup = null;
  if (i !== selected) {
    practiceHit = null;
    cue = null;
    editing = 'freq';
  }
  selected = i;
  if (i >= 16) isolated = false;
  if (i >= 16 && !point) point = 2;
}
function openPanel(p) {
  panel = p;
  if (p === 'eq' && (!point || !isBandControl(editing))) editing = 'freq';
  if (guides[p][3]?.length) editing = guides[p][3][0];
  render();
}
const keyActions = [
  ['Abrir EQ', 'eq'],
  ['Puerta de ruido', 'gate'],
  ['Compresor', 'comp'],
  ['Envíos', 'send'],
  ['Guardar escena', 'store'],
  ['Recuperar escena', 'recall'],
];
function modal(title, html) {
  hidePreview();
  $('dialog').innerHTML =
    '<div class="dialoghead"><h2>' +
    title +
    '</h2>' +
    button('close', icon('close'), 'close') +
    '</div>' +
    html;
  $('dialog').querySelector('.close').setAttribute('aria-label', 'Cerrar');
  glossary.mark($('dialog'));
  $('dialog').showModal();
}
function jumpTo(i, p = 'eq') {
  bank = i < 16 ? Math.floor(i / 8) : i > 24 ? 2 : i === 16 ? bank : 3;
  select(i);
  openPanel(p);
}
function run(action, el) {
  const i = Number(el?.dataset.i),
    k = el?.dataset.key;
  const c = channel();
  switch (action) {
    case 'before':
    case 'after':
      return compareMove(action === 'before');
    case 'band-help': {
      const [name, desc, advice] = bandsInfo[point];
      return modal(name, '<p>' + desc + '</p><p>' + guides.eq[2] + '</p>' + tip('Para practicar', advice));
    }
    case 'rear':
      return showRear();
    case 'socket':
      return describePort(el);
    case 'routeInput':
      $('dialog').close();
      jumpTo(i, 'input');
      return;
    case 'theme': {
      const dark = document.documentElement.classList.toggle('dark');
      el.innerHTML = icon(dark ? 'sun' : 'moon');
      return;
    }
    case 'help':
      return modal('Cómo usar el simulador', helpText);
    case 'precise':
      return precise(k);
    case 'flat':
      c.bands.forEach((b) => (b[1] = 0));
      c.hpf = false;
      c.eq = true;
      point = 2;
      $('dialog').close();
      openPanel('eq');
      toast('EQ plana · ' + label(selected) + ' · HPF apagado');
      return;
    case 'reset':
      return modal(
        'Restablecer ajustes',
        (selected < 28
          ? '<h3>' +
            label(selected) +
            ' · ' +
            channelName(selected) +
            '</h3><p>Dejá las cuatro bandas en 0 dB y apagá el filtro HPF. Se conservan los demás ajustes.</p>' +
            button('flat', 'Dejar EQ plana', 'btn reset-eq')
          : '') +
          '<h3>Consola completa</h3><p>Se recuperan los niveles y ecualizaciones iniciales de todos los canales. La escena guardada se conserva.</p><div class="actions">' +
          button('close', 'Cancelar') +
          button('confirm', 'Restablecer todo', 'btn primary') +
          '</div>',
      );
    case 'confirm':
      $('dialog').close();
      init();
      render();
      toast('Consola restablecida');
      return;
    case 'close':
      $('dialog').close();
      return;
    case 'zoom': {
      const big = document.body.classList.toggle('zoom');
      document
        .querySelectorAll('[data-action=zoom]')
        .forEach((b) => (b.innerHTML = icon('expand') + (big ? 'Vista normal' : 'Ampliar consola')));
      $('console').scrollIntoView({ block: 'nearest' });
      drawGraph();
      return;
    }
    case 'play':
      return engine.toggle();
    case 'record-sequence':
      $('dialog').close();
      location.hash = 'secuencias';
      return;
    case 'score-strip':
      return jumpTo(i);
    case 'score-audition':
      $('dialog').close();
      cue = null;
      isolated = true;
      jumpTo(i);
      return engine.play();
    case 'score-all': {
      const start = $('dialog').open;
      if (start) $('dialog').close();
      isolated = false;
      cue = null;
      scoreStudio.allTracks();
      render();
      if (start) engine.play();
      return;
    }
    case 'exit-score':
      engine.setScore(false);
      render();
      return;
    case 'exit-sequence': {
      const playing = engine.playing;
      engine.setSequence(null);
      cue = null;
      isolated = false;
      clearPractice();
      render();
      if (playing) engine.play();
      return;
    }
    case 'bass':
      if (engine.score && scoreStudio.channelIds().includes(3)) return jumpTo(3);
      return openBass();
    case 'bass-note':
      return playNote(i);
    case 'bass-tech':
      return setTechnique(i);
    case 'bass-force':
      return setBassForce(i);
    case 'bass-repeat':
      return playNote(bassPosition, true);
    case 'bass-line':
    case 'bass-rhythm':
      return playBassLine(action === 'bass-rhythm');
    case 'bass-range':
      return setBassRange(i);
    case 'drums':
      if (engine.score) {
        const input = scoreStudio.channelIds().find((id) => drumChannels.includes(id));
        if (input !== undefined) return jumpTo(input);
      }
      return openDrums();
    case 'drum-group':
      return playDrums();
    case 'hit':
      return tryHit(i);
    case 'strength':
      return tryHit(hitIndex, i);
    case 'repeat-hit':
      return repeatHit();
    case 'tracks':
      return tracksDialog();
    case 'audition':
      return audition(i);
    case 'mix':
      return listenToMix();
    case 'solo':
      if (cue !== null || practiceHit) return listenToMix();
      if (practiceGroup) {
        practiceGroup = null;
        isolated = true;
        render();
        return engine.play();
      }
      isolated = !isolated;
      engine.sync();
      playerLabel();
      if (!engine.playing) engine.play();
      return;
    case 'audio':
      if (engine.score) {
        modal(
          'Audio de Partituras',
          '<p id="source">La partitura pasa por los canales señalados y por MAIN. El metrónomo se controla en CH 1. Para cambiar de archivo, volvé a Partituras.</p><div class="params">' +
            slider('phones') +
            '</div>' +
            coachMarkup() +
            button('tracks', 'Pistas de la partitura', 'btn primary'),
        );
        updateCoach();
        return;
      }
      modal(
        'Fuente de audio',
        '<p id="source"></p><p>Las 16 pistas se repiten juntas cada 10 segundos. Podés reemplazar una pista con un archivo de tu dispositivo. Cada archivo local se repite según su duración y se conserva solo en esta pestaña.</p><div class="params">' +
          slider('phones') +
          '</div>' +
          coachMarkup() +
          '<div class="actions">' +
          (engine.file ? button('demo', 'Restaurar esta pista') : '') +
          (selected < 16
            ? button('upload', 'Cargar audio en CH ' + (selected + 1), 'btn primary')
            : button('tracks', 'Elegir pista', 'btn primary')) +
          '</div>',
      );
      comparison = null;
      updateCoach();
      $('source').textContent =
        (selected < 16 ? label(selected) + ' · ' + trackNames[selected] + ' · ' : '') +
        (engine.file || 'Demo multipista');
      return;
    case 'demo':
      engine.load(null, selected);
      $('dialog').close();
      return;
    case 'upload':
      $('file').click();
      return;
    case 'channels':
      return modal(
        'Seleccionar canal',
        '<select id="picker">' +
          channels
            .map(
              (a, j) =>
                `<option value="${j}" ${j === selected ? 'selected' : ''}>${label(j)} · ${channelName(j)}</option>`,
            )
            .join('') +
          '</select>' +
          button('choose', 'Seleccionar', 'btn primary'),
      );
    case 'choose':
      jumpTo(+$('picker').value);
      $('dialog').close();
      return;
    case 'prev':
    case 'next':
      return openPanel(
        order[(order.indexOf(panel) + (action === 'next' ? 1 : -1) + order.length) % order.length],
      );
    case 'point':
      point = i;
      editing = 'freq';
      return openPanel('eq');
    case 'lcdEQ':
      if (panel === 'eq' && point && selected < 28) c.eq = !c.eq;
      if (!point) point = 2;
      return openPanel('eq');
    case 'hpf':
      if (panel === 'eq' && !point && selected < 16) c.hpf = !c.hpf;
      if (selected >= 16) return toast('El HPF independiente corresponde a CH 1–16.');
      point = 0;
      editing = 'freq';
      return openPanel('eq');
    case 'read':
      if (!point && k !== 'freq') point = 2;
      editing = k;
      openPanel('eq');
      $('guide')
        .querySelector('[data-param="' + k + '"]')
        ?.focus({ preventScroll: true });
      toast(params[k][5]);
      return;
    case 'channel':
      select(i);
      return openPanel('eq');
    case 'first':
      return jumpTo(0, panel);
    case 'SEL':
    case 'fader':
      select(i);
      return openPanel(action);
    case 'CUE':
      return setCue(i);
    case 'ON':
      select(i);
      channel().on = !channel().on;
      return openPanel(action);
    case 'send':
      if (Number.isInteger(i)) sendIndex = i;
      return openPanel(action);
    case 'bank':
      bank = i;
      select(banks[i][0]);
      return openPanel('bank');
    case 'toggle':
      if (k === 'cue') return setCue(selected);
      else if (k === 'pre') c.pre[sendIndex] = !c.pre[sendIndex];
      else c[k] = !c[k];
      render();
      return;
    case 'user':
      run(keyActions[i][1]);
      if (i < 4)
        toast('Tecla de usuario ' + (i + 1) + ' · ' + keyActions[i][0] + ' · Asignación de práctica');
      return;
    case 'store':
      scene = JSON.stringify({ channels, selected, bank });
      try {
        localStorage.setItem('dm3.scene', scene);
      } catch {}
      sceneName = 'Mi escena';
      openPanel('scene');
      return toast('Escena guardada en este navegador');
    case 'recall':
      try {
        scene = scene || localStorage.getItem('dm3.scene');
      } catch {}
      if (!scene) return toast('Guardá una escena primero.');
      ({ channels, selected, bank } = JSON.parse(scene));
      clearPractice();
      cue = null;
      isolated = false;
      point = 2;
      sceneName = 'Mi escena';
      openPanel('scene');
      return toast('Escena recuperada');
    case 'home':
      point = 2;
      return openPanel('home');
    case 'eq':
      if (!point) point = 2;
      openPanel('eq');
      if (el?.closest('.mobile-actions')) $('guide').scrollIntoView({ block: 'nearest' });
      return;
    case 'apply':
    case 'preset':
      return applyExercise(action);
    default:
      if (guides[action]) openPanel(action);
  }
}
document.addEventListener('click', (e) => {
  const el = e.target.closest('[data-action]');
  if (el) run(el.dataset.action, el);
});
$('file').onchange = async (e) => {
  const file = e.target.files[0];
  if (!file) return;
  const id = selected;
  $('dialog').close();
  e.target.value = '';
  if (await engine.load(file, id)) {
    clearPractice();
    isolated = true;
    cue = null;
    jumpTo(id);
    toast('Pista local lista en ' + label(id) + '. Pulsá reproducir para escucharla.');
  }
};
$('dialog').addEventListener('close', () => {
  if ($('dialog').querySelector('#source')) {
    editing = guides[panel][3]?.[0] || 'freq';
    renderGuide();
  }
});
document.addEventListener('input', (e) => {
  const k = e.target.dataset.param;
  if (k) {
    setParam(k, +e.target.value);
  }
});
$('guide').addEventListener('focusin', (e) => {
  const k = e.target.dataset.param;
  if (!k) return;
  editing = k;
  updateCoach();
});

let drag = null;
$('console').addEventListener('pointerdown', (e) => {
  const el = e.target.closest('#graph,[data-rail],[data-knob]');
  if (!el || e.button !== 0) return;
  const rect = el.getBoundingClientRect();
  e.preventDefault();
  if (el.id === 'graph') {
    if (selected >= 28) return openPanel('eq');
    const { x, y } = geometry();
    const distances = channel().bands.map(([f, g], i) =>
      i === 0 && selected >= 16
        ? Infinity
        : Math.hypot(e.clientX - rect.left - x(f), e.clientY - rect.top - y(i ? g : -3)),
    );
    point = distances.indexOf(Math.min(...distances));
    panel = 'eq';
    editing = 'freq';
    renderGuide();
    showValues();
    beginMove(point ? 'gain' : 'freq');
    drag = { type: 'graph', rect };
  } else if (el.dataset.rail) {
    select(+el.dataset.rail);
    openPanel('fader');
    beginMove('fader');
    drag = {
      type: 'rail',
      rect,
      offset:
        e.target === el &&
        Math.abs(e.clientY - rect.top - (rect.height * convert(channel().fader)) / 100) < rect.height * 0.13
          ? e.clientY - rect.top - (rect.height * convert(channel().fader)) / 100
          : 0,
    };
    if (!drag.offset) movePointer(e);
  } else {
    const isPhones = el.dataset.knob === 'phones';
    if (isPhones) openPanel('phones');
    else if (panel !== 'eq') openPanel('encoder');
    beginMove(editing);
    drag = { type: 'knob', start: e.clientY, v: value(editing), k: editing };
    if (!isPhones) toast('Touch and Turn · ' + params[editing][0] + '. Arrastrá hacia arriba o abajo.');
  }
  $('console').setPointerCapture(e.pointerId);
});
function movePointer(e) {
  if (!drag) return;
  const { type, rect, start, v, k } = drag;
  if (type === 'rail')
    setParam('fader', convert(clamp(((e.clientY - rect.top - drag.offset) / rect.height) * 100, 0, 100), 1));
  else if (type === 'graph') {
    const { left, width, mid, scale } = geometry();
    const x = clamp((e.clientX - rect.left - left) / width, 0, 1);
    band()[0] = Math.min(point ? 20000 : 600, Math.round(20 * 1000 ** x));
    if (point) band()[1] = clamp(Math.round((2 * (mid - e.clientY + rect.top)) / scale) / 2, -18, 18);
    captureMove(editing);
    showValues();
  } else {
    const [, min, max] = range(k),
      delta = (start - e.clientY) / 180;
    setParam(k, v + delta * (max - min));
    if (k !== 'phones')
      document.querySelector('[data-knob=turn]').style.transform = 'rotate(' + delta * 270 + 'deg)';
  }
}
$('console').onpointermove = movePointer;
$('console').onlostpointercapture = () => {
  drag = null;
};
$('console').onkeydown = (e) => {
  if (!['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.key)) return;
  const el = e.target.closest('[data-rail],[data-knob]');
  if (!el) return;
  e.preventDefault();
  if (el.dataset.rail && (panel !== 'fader' || selected !== +el.dataset.rail)) {
    select(+el.dataset.rail);
    openPanel('fader');
    document.querySelector('[data-rail="' + selected + '"]').focus({ preventScroll: true });
  }
  const k = el.dataset.rail ? 'fader' : el.dataset.knob === 'phones' ? 'phones' : editing;
  if (el.dataset.knob === 'phones' && panel !== 'phones') {
    openPanel('phones');
    document.querySelector('[data-knob=phones]').focus({ preventScroll: true });
  }
  if (!e.repeat) beginMove(k);
  setParam(k, value(k) + range(k)[3] * (['ArrowUp', 'ArrowRight'].includes(e.key) ? 1 : -1));
};
function route() {
  hidePreview();
  clearTimeout(timer);
  $('toast').textContent = '';
  const target = ['eq', 'manual', 'secuencias', 'partituras'].includes(location.hash.slice(1))
    ? location.hash.slice(1)
    : 'simulador';
  if (target !== 'secuencias') sequencer.leave();

  document.querySelectorAll('main>section').forEach((el) => (el.hidden = el.id !== target));
  document.querySelectorAll('nav a').forEach((el) => el.classList.toggle('active', el.hash === '#' + target));
  window.scrollTo(0, 0);
  if (target === 'simulador') {
    drawGraph();
    if (engine.score) updateCoach();
  } else if (engine.playing && !(target === 'partituras' && engine.score)) engine.toggle();
  if (target === 'secuencias') sequencer.mount();
  if (target === 'partituras') scoreStudio.mount();
  if (location.hash === '#bateria') openDrums();
  if (location.hash === '#bajo') openBass();
}
window.addEventListener('hashchange', route);
new ResizeObserver(() => drawGraph()).observe($('console'));
init();
render();
route();
buildLessons();
