// One fader per family. The accents in the demo and the practice hits share the same channel processing.
const drumChannels = [5, 6, 7, 12, 13, 14];
const hits = [
  [
    5,
    'Bombo seco',
    'El parche deja de vibrar rápido. Escuchá el golpe corto del pedal y el grave que queda debajo.',
  ],
  [5, 'Bombo abierto', 'La nota grave dura más. Compará cuánto espacio deja para la próxima nota del bajo.'],
  [6, 'Centro', 'La baqueta golpea el centro del parche. Buscá el cuerpo de la caja debajo del chasquido.'],
  [6, 'Rimshot', 'La baqueta toca el aro y el parche a la vez. El golpe es más cortante.'],
  [6, 'Aro', 'La baqueta se apoya sobre el parche y golpea el aro. Escuchá el clic de madera.'],
  [
    6,
    'Borde',
    'Al golpear cerca del aro aparece una nota más resonante. Seguí esa nota hasta que se apague.',
  ],
  [12, 'Tom de 14″', 'El más agudo de los cuatro tambores. Escuchá primero la baqueta y después la nota.'],
  [12, 'Tom de 15″', 'Compará su tono con el de 14 pulgadas. Ambos comparten el canal de toms agudos.'],
  [
    13,
    'Tom de 18″',
    'El golpe tiene más profundidad. Compará cuánto dura su nota con la del tom de 15 pulgadas.',
  ],
  [13, 'Tom de piso de 22″', 'El más grave de los toms. Escuchá si su resonancia se confunde con el bombo.'],
  [14, 'Cerrado', 'Los platos están juntos. Escuchá el golpe corto de la baqueta que marca el pulso.'],
  [14, 'Entreabierto', 'Los dos platos se rozan. Se alarga el sonido metálico entre golpes.'],
  [14, 'Abierto', 'Los platos se separan. Compará cuánto dura el brillo con el hi-hat cerrado.'],
  [14, 'Pedal', 'El pie junta los platos sin usar la baqueta. Buscá el sonido breve del cierre.'],
  [7, 'Crash', 'Este plato marca un acento amplio. Escuchá el brillo que queda después del golpe.'],
  [7, 'Ride', 'El sonido de la baqueta marca el pulso sobre una vibración sostenida.'],
  [7, 'Campana', 'Un golpe en el centro elevado del ride produce una nota metálica bien definida.'],
  [7, 'China', 'Plato de borde doblado con un acento áspero y explosivo. Escuchá cómo se apaga.'],
  [7, 'Stack', 'Varios platos superpuestos producen un acento muy corto. Comparalo con el crash.'],
  [7, 'Crash sizzle', 'Un traqueteo se suma al brillo del crash y sigue sonando al final.'],
  [7, 'Ride sizzle', 'El ride mantiene una vibración fina detrás de cada toque de baqueta.'],
];
const strengths = ['Suave', 'Medio', 'Fuerte'];
const drumAudio = [],
  pendingAudio = [];
let drumOnly = false,
  practiceHit = null,
  hitIndex = 0,
  forceIndex = 1,
  hitRequest = 0;
function clearDrums() {
  drumOnly = false;
  practiceHit = null;
}
function audible(id) {
  if (isolated) return id === selected;
  return !drumOnly || drumChannels.includes(id);
}
function drumToolbar() {
  if (!drumOnly && !drumChannels.includes(selected)) return '';
  const caption = practiceHit
    ? hits[practiceHit.index][1] + ' · ' + strengths[practiceHit.force]
    : 'Probar golpes';
  return `<div class="drum-tools"><button id="kit-play" data-action="play"></button><button data-action="drums">${icon('drums')}${caption}</button>
  <button data-action="${drumOnly ? 'mix' : 'drum-group'}">${drumOnly ? 'Volver a mezcla' : 'Oír batería'}</button></div>`;
}
// Load only the three intensities of the requested sound. Works with file:// as well as Pages.
function hitData(index, force) {
  if (!pendingAudio[index]) {
    pendingAudio[index] = new Promise((resolve, reject) => {
      const script = document.createElement('script');
      script.src = 'assets/drums/' + index + '.js?v=drums1';
      script.onload = () => resolve(drumAudio[index]);
      script.onerror = () => {
        delete pendingAudio[index];
        script.remove();
        reject(new Error('Audio'));
      };
      document.head.append(script);
    });
  }
  return pendingAudio[index].then((row) => row[force]);
}
const pads = [
  [0, 'Bombo', 50, 70, 34, 'kick'],
  [6, '14″', 37, 32, 23, 'skin'],
  [7, '15″', 62, 32, 24, 'skin'],
  [2, 'Caja', 22, 62, 27, 'skin'],
  [8, '18″', 77, 53, 23, 'skin'],
  [9, '22″', 84, 79, 26, 'skin'],
  [10, 'Hi-hat', 12, 36, 22, 'gold'],
  [14, 'Crash', 20, 18, 25, 'gold'],
  [15, 'Ride', 82, 23, 29, 'gold'],
];
function padActive(index) {
  if ([6, 7, 8, 9].includes(index)) return index === hitIndex;
  if (index === 14) return [14, 17, 18, 19].includes(hitIndex);
  if (index === 15) return [15, 16, 20].includes(hitIndex);
  return hits[index][0] === hits[hitIndex][0];
}
function openDrums() {
  if (practiceHit) {
    hitIndex = practiceHit.index;
    forceIndex = practiceHit.force;
  } else if (drumChannels.includes(selected) && hits[hitIndex][0] !== selected)
    hitIndex = hits.findIndex((h) => h[0] === selected);
  modal(
    'Batería acústica',
    `
  <div class="kit">
    <div>
      <div class="kit-stage" aria-label="Piezas de la batería">
      ${pads.map(([i, name, x, y, w, skin]) => `<button class="pad ${skin}" data-action="hit" data-i="${i}" style="--x:${x}%;--y:${y}%;--w:${w}%" aria-label="${hits[i][0] === 14 ? 'Hi-hat' : i === 2 ? 'Caja' : hits[i][1]}"><span>${name}</span></button>`).join('')}
      </div>
      <button class="btn kit-group" data-action="drum-group">${icon('play')}Oír batería completa</button>
    </div>
    <div class="kit-edit">
      <div class="row"><h3 id="kit-name"></h3><small id="kit-channel"></small></div>
      <div id="hit-options"></div>
      <p id="hit-copy"></p>
      <p id="kit-tip"></p>
      <b>Intensidad del golpe</b>
      <div class="strengths">${strengths.map((s, i) => `<button data-action="strength" data-i="${i}">${s}</button>`).join('')}</div>
      <button class="btn primary" data-action="repeat-hit">${icon('wave')}Repetir y ecualizar</button>
      <div id="hit-status" role="status"></div>
    </div>
  </div>
  <div class="kit-credit">21 golpes · 63 grabaciones de <a href="https://shop.karoryfer.com/pages/free-big-rusty-drums" target="_blank" rel="noopener">Karoryfer Samples</a> vía <a href="https://audizer.com/free-drum-kits/big-rusty/" target="_blank" rel="noopener">Audizer</a> · CC0</div>`,
  );
  displayHit();
  $('hit-status').textContent = 'Tocá una pieza para escucharla.';
  $('dialog').addEventListener(
    'close',
    () => {
      hitRequest++;
      engine.stopPreview();
    },
    { once: true },
  );
}
function displayHit() {
  const [id, name, description] = hits[hitIndex];
  $('kit-name').textContent = trackNames[id];
  $('kit-channel').textContent = label(id);
  const choices = $('hit-options');
  if (choices.dataset.channel !== String(id)) {
    choices.dataset.channel = id;
    choices.innerHTML = hits
      .map(([ch, title], i) =>
        ch === id ? `<button data-action="hit" data-i="${i}">${icon('play')}${title}</button>` : '',
      )
      .join('');
  }
  $('dialog')
    .querySelectorAll('[data-action=hit],[data-action=strength]')
    .forEach((btn) => {
      const i = +btn.dataset.i;
      const active = btn.classList.contains('pad')
        ? padActive(i)
        : btn.dataset.action === 'strength'
          ? forceIndex === i
          : hitIndex === i;
      btn.setAttribute('aria-pressed', String(active));
    });
  $('hit-copy').textContent = name + '. ' + description;
  glossary.mark($('hit-copy'));
  $('kit-tip').textContent = {
    5: 'Probá bajar 2 dB en 300 Hz si el bombo suena a cartón.',
    6: 'Si el golpe es muy filoso, probá bajar 2 dB en 3500 Hz.',
    7: 'Probá bajar 2 dB en 4200 Hz para suavizar el golpe.',
    12: 'Probá subir 2 dB en 95 Hz para darle cuerpo al tom.',
    13: 'Probá bajar 2 dB en 60 Hz si el tom tapa al bombo.',
    14: 'Si el hi-hat molesta, probá bajar 2 dB en 5000 Hz.',
  }[id];
  glossary.mark($('kit-tip'));
}
async function tryHit(i, force = forceIndex, repeat = false) {
  hitIndex = i;
  forceIndex = force;
  displayHit();
  const request = ++hitRequest;
  const status = $('hit-status');
  status.textContent = 'Cargando golpe…';
  try {
    const buffer = await engine.prepareHit(hitData(i, force));
    if (request !== hitRequest || !$('dialog').open) return;
    if (!repeat) {
      engine.preview(buffer);
      status.textContent = 'Golpe original · ' + strengths[force];
      return;
    }
    const id = hits[i][0];
    startDrumMode(id, { id, index: i, force, buffer: engine.makeRepeat(buffer) });
  } catch {
    if (request === hitRequest) status.textContent = 'No se pudo cargar. Tocá de nuevo para reintentar.';
  }
}
function repeatHit() {
  return tryHit(hitIndex, forceIndex, true);
}
function playDrums() {
  startDrumMode($('dialog').open ? hits[hitIndex][0] : drumChannels.includes(selected) ? selected : 5, null);
}
function startDrumMode(id, hit) {
  hitRequest++;
  engine.stopPreview();
  $('dialog').close();
  cue = null;
  bank = 5;
  select(id);
  practiceHit = hit;
  isolated = Boolean(hit);
  drumOnly = !hit;
  point = id === 5 || id === 12 || id === 13 ? 1 : 3;
  openPanel('eq');
  engine.play();
  if (!channels[id].on || channels[id].fader <= -80)
    toast('El canal está en silencio. Revisá ON y el volumen.');
  if (matchMedia('(max-width:980px)').matches) $('guide').scrollIntoView({ block: 'nearest' });
}
