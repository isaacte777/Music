// Standard five-string layout. Equal pitches share a recording, including open/fretted equivalents.
const bassAudio = {};
const bassStrings = [43, 38, 33, 28, 23];
const noteNames = ['Do', 'Do♯', 'Re', 'Re♯', 'Mi', 'Fa', 'Fa♯', 'Sol', 'Sol♯', 'La', 'La♯', 'Si'];
const bassTechniques = [
  {
    name: 'Dedos',
    start: 0,
    levels: ['Suave', 'Medio suave', 'Medio fuerte', 'Fuerte'],
    description:
      'En el bajo de cuerpo hueco, los dedos dejan un inicio redondo. Compará el cuerpo de la nota al tocar más fuerte.',
  },
  {
    name: 'Púa',
    start: 4,
    levels: ['Fuerte', 'Muy fuerte'],
    description:
      'En el bajo de cuerpo sólido, la púa marca el inicio de cada nota. Escuchá el clic antes del grave.',
  },
  {
    name: 'Corta',
    start: 6,
    levels: ['Toma única'],
    description:
      'En el bajo de cuerpo hueco, el músico corta la vibración enseguida. Este toque se llama staccato.',
  },
  {
    name: 'Fantasma',
    start: 7,
    levels: ['Suave', 'Fuerte'],
    description:
      'El músico apaga la cuerda. En esta nota fantasma, escuchá el golpe de los dedos más que la afinación.',
  },
];
const bassForces = [2, 0, 0, 1];
let bassPosition = 39,
  bassTech = 0,
  bassRequest = 0,
  pickLine = null;
function bassInfo(pos) {
  const row = Math.floor(pos / 13),
    fret = pos % 13,
    open = bassStrings[row],
    midi = open + fret;
  return {
    midi,
    fret,
    string: noteNames[open % 12],
    note: noteNames[midi % 12],
    hz: 440 * 2 ** ((midi - 69) / 12),
  };
}
function bassToolbar() {
  const note = practiceHit
    ? bassInfo(practiceHit.position).note + ' · ' + bassTechniques[practiceHit.tech].name
    : 'Probar notas';
  const line = engine.filename(3) ? 'Pista local' : pickLine ? 'Línea con púa' : 'Línea con dedos';
  return `<div class="drum-tools bass-tools"><button id="kit-play" data-action="play"></button>
  <button data-action="bass">${icon('bass')}${note}</button>
  ${practiceHit ? '<button data-action="bass-line">Oír línea</button>' : ''}
  ${practiceGroup ? '<button data-action="mix">Volver a mezcla</button>' : '<button data-action="bass-rhythm">Bajo + batería</button>'}</div>
  ${practiceHit ? '' : '<div class="bass-source">' + line + ' · CH 4</div>'}`;
}
function bassBoard() {
  const numbers = list(13, (f) => `<span data-fret="${f}">${f}</span>`);
  const strings = bassStrings
    .map((open, row) => {
      return `<div class="bass-string" style="--weight:${2 + row * 0.8}px">${list(13, (f) => {
        const pos = row * 13 + f;
        const { note, string } = bassInfo(pos);
        return `<button data-action="bass-note" data-i="${pos}" data-fret="${f}" aria-label="Cuerda ${string}, ${f ? 'traste ' + f : 'al aire'}, ${note}"><span>${note}</span></button>`;
      })}</div>`;
    })
    .join('');
  return `<div class="bass-neck"><div class="fret-numbers">${numbers}</div>${strings}</div>`;
}
function openBass() {
  if (practiceHit?.id === 3) {
    bassPosition = practiceHit.position;
    bassTech = practiceHit.tech;
    bassForces[bassTech] = practiceHit.force;
  } else if (selected === 3 && pickLine) bassTech = 1;
  modal(
    'Bajo eléctrico',
    `
    <div class="bass-lab">
    <div class="row bass-intro"><p>Tocá una cuerda. El 0 suena al aire y cada traste sube un semitono.</p><small>CH 4</small></div>
    <div class="bass-pages"><button data-action="bass-range" data-i="0">Trastes 1–6</button><button data-action="bass-range" data-i="1">Trastes 7–12</button></div>
    ${bassBoard()}
    <div class="bass-controls">
      <div class="bass-options">
        <b>Cómo se toca</b>
        <div class="bass-choices">${bassTechniques.map((t, i) => `<button data-action="bass-tech" data-i="${i}">${t.name}</button>`).join('')}</div>
        <b>Intensidad</b>
        <div class="bass-choices" id="bass-levels"></div>
      </div>
      <div class="bass-info">
        <div class="row"><h3 id="bass-title"></h3><small id="bass-hz"></small></div>
        <p id="bass-copy"></p><p id="bass-tip"></p>
      </div>
    </div>
    <div class="bass-actions">
      <button class="btn primary" data-action="bass-repeat">${icon('wave')}Repetir y ecualizar</button>
      <button class="btn" data-action="bass-line"></button>
      <button class="btn" data-action="bass-rhythm">${icon('drums')}Bajo + batería</button>
    </div>
    <div id="bass-status" role="status">Elegí una nota para escucharla.</div>
    <button class="to-sequence" data-action="record-sequence">${icon('sequence')}Grabar acordes y ritmo</button>
    <div class="kit-credit">33 notas · 297 grabaciones de <a target="_blank" rel="noopener" href="https://shop.karoryfer.com/pages/free-black-and-blue-basses">Black And Blue Basses · Karoryfer</a> · CC0</div>
    </div>`,
  );
  setBassRange(bassPosition % 13 > 6 ? 1 : 0);
  displayBass();
  $('dialog').addEventListener(
    'close',
    () => {
      bassRequest++;
      engine.stopPreview();
    },
    { once: true },
  );
}
function setBassRange(i) {
  $('dialog').querySelector('.bass-neck').dataset.range = i;
  $('dialog')
    .querySelectorAll('[data-action=bass-range]')
    .forEach((el) => el.setAttribute('aria-pressed', String(+el.dataset.i === i)));
}
function displayBass() {
  const { note, string, hz, fret } = bassInfo(bassPosition);
  const technique = bassTechniques[bassTech],
    levels = $('bass-levels');
  if (+levels.dataset.tech !== bassTech) {
    levels.dataset.tech = bassTech;
    levels.innerHTML = technique.levels
      .map((name, i) => `<button data-action="bass-force" data-i="${i}">${name}</button>`)
      .join('');
  }
  const indexes = { 'bass-note': bassPosition, 'bass-tech': bassTech, 'bass-force': bassForces[bassTech] };
  $('dialog')
    .querySelectorAll('[data-action=bass-note],[data-action=bass-tech],[data-action=bass-force]')
    .forEach((el) => {
      el.setAttribute('aria-pressed', String(+el.dataset.i === indexes[el.dataset.action]));
    });
  $('bass-title').textContent = note + ' · ' + (fret ? 'Traste ' + fret + ' de ' + string : 'Al aire');
  $('bass-hz').textContent = bassTech === 3 ? 'Apagada' : hz.toFixed(1).replace('.', ',') + ' Hz';
  $('bass-copy').textContent = technique.description;
  $('bass-tip').textContent = [
    hz < 40
      ? 'Compará el filtro HPF en 25 y 60 Hz. ¿La nota pierde peso?'
      : hz < 100
        ? 'Probá subir 2 dB cerca de 80 Hz. Escuchá si el bajo tapa al bombo.'
        : 'Probá bajar 2 dB en 250 Hz si las notas se mezclan entre sí.',
    'Probá bajar 2 dB cerca de 2500 Hz si el golpe de la púa molesta.',
    'Probá subir 2 dB en 1500 Hz para distinguir los toques cortos.',
    'Probá bajar 2 dB en 3000 Hz para suavizar el ruido de los dedos.',
  ][bassTech];
  glossary.mark($('bass-copy'));
  glossary.mark($('bass-tip'));
  $('dialog').querySelector('[data-action=bass-line]').innerHTML =
    icon('play') +
    (engine.filename(3) ? 'Oír pista local' : bassTech === 1 ? 'Línea con púa' : 'Línea con dedos');
}
function setTechnique(i) {
  bassTech = i;
  return playNote(bassPosition);
}
function setBassForce(i) {
  bassForces[bassTech] = i;
  return playNote(bassPosition);
}
async function playNote(pos, repeat = false) {
  const request = ++bassRequest;
  bassPosition = pos;
  const { midi, note, fret } = bassInfo(pos);
  if (fret) setBassRange(fret > 6 ? 1 : 0);
  displayBass();
  const tech = bassTech,
    force = bassForces[tech],
    style = bassTechniques[tech];
  const status = $('bass-status');
  status.textContent = 'Cargando nota…';
  try {
    const buffer = await engine.prepareHit(sampleData('bass', bassAudio, midi, style.start + force));
    if (request !== bassRequest || !$('dialog').open) return;
    if (!repeat) {
      engine.preview(buffer);
      status.textContent = note + ' · ' + style.name + ' · ' + style.levels[force];
      return;
    }
    if (!(await chooseBassLine(tech === 1, request))) return;
    enterBass({ id: 3, tech, force, position: pos, buffer: engine.makeRepeat(buffer) }, false);
  } catch {
    if (request === bassRequest)
      status.textContent = 'No se pudo cargar la nota. Tocá otra vez para reintentar.';
  }
}
// Both the repeated note and the full line use the selected instrument.
async function chooseBassLine(usePick, request) {
  if (engine.filename(3)) return true;
  if (!usePick) pickLine = null;
  else if (!pickLine) {
    const buffer = await engine.prepareHit(sampleData('bass', bassAudio, 'pick', 0), false);
    if (request !== bassRequest || !$('dialog').open) return false;
    pickLine = buffer;
  }
  return true;
}
async function playBassLine(rhythm) {
  const request = ++bassRequest;
  if ($('dialog').open && $('dialog').querySelector('.bass-lab')) {
    const status = $('bass-status');
    status.textContent = 'Cargando línea de bajo…';
    try {
      if (!(await chooseBassLine(bassTech === 1, request))) return;
    } catch {
      if (request === bassRequest) status.textContent = 'No se pudo cargar la línea. Probá otra vez.';
      return;
    }
  }
  enterBass(null, rhythm);
}
function enterBass(hit, rhythm) {
  engine.setSequence(null);
  engine.stopPreview();
  $('dialog').close();
  clearPractice();
  cue = null;
  select(3);
  bank = 0;
  practiceHit = hit;
  practiceGroup = rhythm ? 'rhythm' : null;
  isolated = !rhythm;
  point = hit && hit.tech !== 0 ? 3 : 1;
  openPanel('eq');
  engine.play();
  if (!channels[3].on || channels[3].fader <= -80)
    toast('El bajo está en silencio. Revisá ON y el volumen del canal 4.');
  if (matchMedia('(max-width:980px)').matches) $('guide').scrollIntoView({ block: 'nearest' });
}
