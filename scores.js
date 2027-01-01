const scoreStudio = (() => {
  const host = document.getElementById('partituras');
  const q = (id) => document.getElementById('sc-' + id);
  const storage = 'dm3.partituras.1';
  const instruments = {
    bass: 'Bajo',
    guitar: 'Guitarra acústica',
    electric: 'Guitarra eléctrica',
    piano: 'Piano',
    keys: 'Piano eléctrico',
    drums: 'Batería',
  };
  const quantity = (n) => n + (n === 1 ? ' compás' : ' compases');
  const esc = (s) =>
    String(s)
      .replaceAll('&', '&amp;')
      .replaceAll('<', '&lt;')
      .replaceAll('>', '&gt;')
      .replaceAll('"', '&quot;');
  let project = { tracks: [], meter: '4/4', bpm: 100, tick: true };
  let selected = 0,
    position = 0,
    loop = false,
    first = 1,
    last = 1,
    playing = false,
    pending,
    revision = 0,
    frame,
    lastBar = -1,
    reading = 0;
  const size = () => scoreReader.lengthOf(project.meter);
  const count = () => Math.max(1, ...project.tracks.map((t) => t.bars.length));
  const barIndex = () => Math.max(0, Math.min(count() - 1, Math.floor(position / size())));
  function save() {
    try {
      localStorage.setItem(storage, JSON.stringify(project));
      q('saved').textContent = 'Guardado en este navegador';
    } catch {
      q('saved').textContent = 'Sin espacio para guardar. Mantené esta pestaña abierta.';
    }
  }
  function mount() {
    if (host.children.length) return;
    try {
      const saved = JSON.parse(localStorage.getItem(storage));
      if (
        saved?.tracks?.length &&
        saved.tracks.every((t) => Object.hasOwn(instruments, t.instrument) && t.bars.length) &&
        saved.bpm >= 30 &&
        saved.bpm <= 300 &&
        /^([2-9]|12)\/[48]$/.test(saved.meter)
      )
        project = saved;
    } catch {}
    host.innerHTML = `<div class="intro">
 <div><h1>Partituras</h1><p>Armá una canción con un PDF por instrumento. Todas las pistas siguen el mismo pulso.</p></div>
 <div class="sc-flex"><button class="btn" id="sc-more">${icon('score')} Agregar PDF</button>
 <button class="sc-primary" id="sc-console">${icon('mix')} Mezclar en DM3</button></div></div>
 <input id="sc-file" type="file" hidden accept=".pdf,application/pdf">
 <div id="sc-welcome">
 <button id="sc-drop" class="sc-panel"><span>${icon('score')}</span><b>Cargar partitura en PDF</b><small>Arrastrá el archivo acá o tocá para buscarlo</small><span class="sc-primary">Elegir PDF</span><small>Hasta 32 MB · El archivo se lee en tu dispositivo</small></button>
 <div class="sc-panel sc-help"><h2>Cómo empezar</h2>
 <div><b>1</b><p><strong>Elegí una parte</strong>Usá una tablatura con ritmo, un cifrado o una partitura de batería de Songsterr.</p></div>
 <div><b>2</b><p><strong>Revisá el instrumento y el tempo</strong>Si el PDF indica la velocidad, el metrónomo se ajusta al leerla.</p></div>
 <div><b>3</b><p><strong>Sumá las demás pistas</strong>Cargá cada parte desde el mismo primer compás, incluidos los silencios.</p></div>
 </div></div>
 <div id="sc-status" role="status"></div>
 <div id="sc-import" class="sc-panel" hidden>
 <div class="sc-flex"><strong id="sc-title"></strong><button id="sc-cancel" aria-label="Cancelar importación">${icon('close')}</button></div>
 <div class="sc-fields">
 <label>Instrumento<select id="sc-instrument">${Object.entries(instruments)
   .map(([k, v]) => '<option value="' + k + '">' + v + '</option>')
   .join('')}</select></label>
 <label>Pulsos por minuto<input id="sc-speed" type="number" min="30" max="300" required></label>
 <label>Compás<select id="sc-meter">${[4, 8].flatMap((d) => [2, 3, 4, 5, 6, 7, 8, 9, 12].map((n) => '<option>' + n + '/' + d + '</option>')).join('')}</select></label>
 <button class="sc-primary" id="sc-add">Agregar pista</button></div>
 <p id="sc-info"></p><p id="sc-warning"></p></div>
 <div id="sc-project" hidden>
 <div class="sc-panel sc-transport">
 <div class="sc-flex">
 <button id="sc-play" class="sc-primary">${icon('play')} Reproducir</button>
 <button class="btn" id="sc-stop" title="Volver al inicio" aria-label="Volver al inicio">${icon('stop')}</button>
 <label class="sc-inline">Tempo<input type="number" id="sc-bpm" min="30" max="300"> BPM</label>
 <b id="sc-time"></b>
 <button class="btn" id="sc-tick">${icon('metronome')} Metrónomo</button>
 <span id="sc-pulses"></span>
 <output id="sc-clock"></output>
 </div>
 <input id="sc-seek" aria-label="Posición en la canción" type="range" step=".01" min="0">
 <div class="sc-flex sc-settings"><label class="sc-inline">Compás <input id="sc-go" type="number" min="1"> <span id="sc-total"></span></label>
 <button class="btn" id="sc-prev" aria-label="Compás anterior">${icon('left')}</button>
 <button class="btn" id="sc-next" aria-label="Compás siguiente">${icon('right')}</button>
 <span class="sc-loop"><button class="btn" id="sc-loop">${icon('reset')} Repetir</button>
 <label class="sc-inline">Del <input id="sc-from" type="number" min="1"></label>
 <label class="sc-inline">al <input id="sc-to" type="number" min="1"></label></span></div></div>
 <div class="sc-flex" id="sc-notice"><p id="sc-routing"></p><button data-action="score-all" id="sc-all" hidden>Quitar escucha individual</button></div>
 <div id="sc-layout">
 <div class="sc-panel"><div class="sc-flex"><h2>Pistas</h2><small id="sc-saved">Guardado en este navegador</small></div>
 <div id="sc-tracks"></div>
 </div>
 <div class="sc-panel" id="sc-detail"><div class="sc-flex"><h2 id="sc-heading"></h2><span id="sc-page"></span></div>
 <div id="sc-strip"></div>
 <div id="sc-chart"></div><p id="sc-caption"></p>
 <p id="sc-report"></p>
 </div></div>
 </div>
 <details id="sc-formats" class="sc-panel"><summary>Formatos compatibles y guía de lectura</summary>
 <p><strong>Tablatura rítmica.</strong> PDF digital con líneas y trastes vectoriales de Songsterr, como los de bajo de cuatro cuerdas. Cada línea es una cuerda y el número indica dónde apretar. El 0 es la cuerda al aire, los paréntesis alargan la nota anterior y la X indica un golpe apagado. Se leen los compases en orden escrito. La interpretación de los adornos es aproximada.</p>
 <p><strong>Cifrado.</strong> Son acordes escritos con letras o nombres, por ejemplo <code>| Am |</code> o <code>| Lam |</code>. Usá barras para separar compases y espacios para dividirlos en partes iguales. Sin barras, cada acorde dura un compás. El bajo toca la nota base o la indicada después de la diagonal.</p>
 <p><strong>Batería de Songsterr.</strong> Cargá un PDF digital de la parte de batería. Se reconocen los golpes por el símbolo y su posición en las cinco líneas. Los puntos alineados verticalmente se tocan juntos. La caja, el bombo, los tambores y los platos usan las muestras de la consola.</p>
 <p><strong>Grillas en texto.</strong> Usá líneas de igual largo con guiones para los silencios. Para la batería, escribí una línea por pieza, por ejemplo <code>BD|o---|</code> para el bombo, SD para la caja y HH para el plato de pie. Para tablaturas en texto, empezá cada línea con el nombre de la cuerda seguido de una barra. Cada columna dura lo mismo.</p>
 <p><strong>Tempo y compás.</strong> BPM significa pulsos por minuto. En 4/4 el metrónomo marca cuatro pulsos por compás y resalta el primero. La primera pista fija el compás y el tempo de la mezcla. Las pistas más cortas quedan en silencio cuando terminan.</p>
 <p>Usá PDF digitales de una sola parte. No se leen fotos, escaneos ni pentagramas melódicos sin tablatura o cifrado. Revisá las repeticiones, los cambios de tempo o compás y los símbolos especiales en el original. Se guarda la lectura en este navegador, sin el archivo PDF.</p>
 </details>`;
    q('drop').onclick = q('more').onclick = () => q('file').click();
    q('file').onchange = (e) => {
      const file = e.target.files[0];
      e.target.value = '';
      if (file) load(file);
    };
    host.ondragover = (e) => {
      e.preventDefault();
      host.classList.add('dragging');
    };
    host.ondragleave = () => host.classList.remove('dragging');
    host.ondrop = (e) => {
      e.preventDefault();
      host.classList.remove('dragging');
      if (e.dataTransfer.files[0]) load(e.dataTransfer.files[0]);
    };
    q('cancel').onclick = () => {
      pending = null;
      q('status').textContent = '';
      render();
    };
    q('instrument').onchange = q('meter').onchange = preview;
    q('add').onclick = add;
    q('console').onclick = () => openMixer(routes[selected][0]);
    $('score-back').onclick = () => seek(barIndex());
    $('score-forward').onclick = () => seek(barIndex() + 2);
    $('score-click').onclick = () => q('tick').click();
    q('play').onclick = () => (playing ? pause() : play());
    q('stop').onclick = () => {
      pause();
      seek(loop ? first : 1);
    };
    q('prev').onclick = () => seek(barIndex());
    q('next').onclick = () => seek(barIndex() + 2);
    q('go').onchange = (e) => {
      seek(+e.target.value);
      e.target.value = barIndex() + 1;
    };
    for (const slider of [q('seek'), $('score-seek')]) {
      slider.oninput = () => {
        const time = +slider.value;
        slider.resume ||= playing;
        pause();
        position = time;
        checkRange();
        update();
      };
      slider.onchange = () => {
        if (slider.resume) play();
        slider.resume = false;
      };
    }
    q('bpm').onchange = (e) => {
      const resume = playing;
      pause();
      project.bpm = clamp(Math.round(+e.target.value || project.bpm), 30, 300);
      e.target.value = project.bpm;
      mix();
      save();
      update();
      if (resume) play();
    };
    q('tick').onclick = () => {
      project.tick = !project.tick;
      mix();
      save();
    };
    q('loop').onclick = () => {
      loop = !loop;
      setRange();
    };
    q('from').onchange = () => {
      first = clamp(Math.round(+q('from').value), 1, count());
      last = Math.max(first, last);
      setRange();
    };
    q('to').onchange = () => {
      last = clamp(Math.round(+q('to').value), first, count());
      setRange();
    };
    last = count();
    render();
  }
  async function load(file) {
    pause();
    pending = null;
    const id = ++reading;
    q('import').hidden = true;
    q('status').textContent = 'Abriendo PDF…';
    try {
      const data = await scoreReader.read(file, (n, total) => {
        if (id === reading) q('status').textContent = 'Leyendo página ' + n + ' de ' + total + '…';
      });
      if (id !== reading) return;
      pending = data;
      q('status').textContent = '';
      q('title').textContent = data.filename;
      q('instrument').value = data.instrument;
      render();
      loadSettings();
    } catch (e) {
      if (id === reading) {
        q('status').textContent = e.message;
        render();
      }
    }
  }
  function preview() {
    const { bpm, meter, kind, pages, rows, tabs } = pending;
    const info = [
      kind,
      pages + ' pág.',
      bpm ? bpm + ' BPM' : 'Sin tempo escrito',
      meter || 'Sin compás indicado',
    ];
    const warnings = [];
    if (project.tracks.length) warnings.push('Esta pista seguirá el tempo y el compás de la mezcla.');
    else if (!meter || !bpm) warnings.push('Revisá los valores sugeridos antes de agregar la pista.');
    if (pending.percussion) {
      if (project.tracks.some((t) => t.solo))
        warnings.push('Desactivá Solo en las otras pistas para escuchar también la batería.');
    } else if (rows.length)
      warnings.push('Los deslizamientos y otros adornos pueden sonar distintos al original.');
    else if (tabs.length) warnings.push('Se asigna el mismo tiempo a cada columna.');
    else
      warnings.push(
        'Ritmo estimado. Los acordes se reparten por igual entre barras. Sin barras se usa un compás por acorde.',
      );
    try {
      if (project.tracks.length && meter && meter !== project.meter)
        throw Error('El compás del PDF es distinto al de la mezcla. Usá partes con el mismo compás.');
      const t = scoreReader.build(pending, q('instrument').value, q('meter').value);
      info.push(quantity(t.bars.length));
      if (pending.percussion)
        info.push(t.bars.reduce((sum, b) => sum + b.events.length, 0).toLocaleString('es-PY') + ' golpes');
      if (t.tuning) info.push(t.tuning.map(scoreReader.name).join(' – '));
      if (t.issues.length)
        warnings.push('Lectura incompleta. Revisá los compases ' + t.issues.slice(0, 15).join(', ') + '.');
      q('add').disabled = false;
    } catch (e) {
      warnings.push(e.message);
      q('add').disabled = true;
    }
    q('info').textContent = info.join(' · ');
    q('warning').textContent = warnings.join(' ');
  }
  function add() {
    if (!pending || !q('speed').reportValidity()) return;
    if (project.tracks.length >= 16) {
      q('status').textContent = 'La mezcla admite hasta 16 pistas.';
      return;
    }
    pause();
    const t = scoreReader.build(pending, q('instrument').value, q('meter').value);
    if (!project.tracks.length) {
      project.meter = q('meter').value;
      project.bpm = +q('speed').value;
      project.tick = true;
    }
    selected = project.tracks.push(t) - 1;
    last = count();
    first = 1;
    position = 0;
    loop = false;
    pending = null;
    save();
    render();
  }
  function render() {
    q('welcome').hidden = !!(pending || project.tracks.length);
    q('more').hidden = !q('welcome').hidden;
    q('import').hidden = !pending;
    q('project').hidden = q('console').hidden = !project.tracks.length;
    routes = project.tracks.map(scoreAudio.channelsFor);
    if (!host.hidden) link();
    if (!project.tracks.length) return;
    q('time').textContent = project.meter;
    q('bpm').value = project.bpm;
    q('go').max = q('to').max = q('from').max = count();
    q('total').textContent = 'de ' + count();
    $('score-seek').max = q('seek').max = size() * count();
    q('routing').textContent =
      'Tocá un canal para ajustar el sonido en la DM3. El metrónomo está en CH 1.' +
      (new Set(routes.flat()).size < routes.flat().length
        ? ' Las pistas del mismo instrumento comparten los canales de la consola.'
        : '');
    q('pulses').innerHTML = list(+project.meter.split('/')[0], () => '<i></i>');
    q('tracks').innerHTML = project.tracks
      .map(
        (t, i) => `
 <div class="sc-track" aria-current="${selected === i}">
 <div class="sc-flex"><button class="sc-name" data-choose="${i}">${icon(t.instrument === 'bass' || t.instrument === 'drums' ? t.instrument : 'score')} ${instruments[t.instrument]} <small>${quantity(t.bars.length)}</small></button>
 <button data-delete="${i}" aria-label="Eliminar pista ${i + 1}">${icon('close')}</button></div>
 <small class="sc-file-name"></small>
 <div class="sc-channels">${routes[i].map((id) => '<button data-strip="' + id + '">' + label(id) + ' · ' + names[id] + '</button>').join('')}</div>
 <div class="sc-flex">
 <button data-solo="${i}">Solo</button>
 <button data-mute="${i}">Silenciar</button>
 <input aria-label="Volumen de la pista ${i + 1}" type="range" data-volume="${i}" min="0" max="100" value="${Number(t.volume)}">
 <small>${Number(t.volume)}%</small></div>
 </div>`,
      )
      .join('');
    q('tracks')
      .querySelectorAll('.sc-track')
      .forEach((el, i) => {
        const t = project.tracks[i];
        el.querySelector('.sc-file-name').textContent = t.filename;
        el.querySelectorAll('[data-strip]').forEach(
          (btn) => (btn.onclick = () => openMixer(+btn.dataset.strip)),
        );
        el.querySelector('[data-choose]').onclick = () => {
          selected = i;
          render();
        };
        el.querySelector('[data-delete]').onclick = () => {
          if (!confirm('¿Quitar la pista de ' + instruments[t.instrument] + ' de esta mezcla?')) return;
          pause();
          project.tracks.splice(i, 1);
          selected = 0;
          position = 0;
          loop = false;
          first = 1;
          last = count();
          save();
          render();
          if (pending) loadSettings();
        };
        for (const key of ['solo', 'mute'])
          el.querySelector('[data-' + key + ']').onclick = () => {
            t[key] = !t[key];
            if (t[key]) t[key === 'mute' ? 'solo' : 'mute'] = false;
            mix();
            save();
          };
        const vol = el.querySelector('input');
        vol.oninput = () => {
          t.volume = +vol.value;
          vol.nextElementSibling.textContent = t.volume + '%';
          mix();
        };
        vol.onchange = save;
      });
    mix();
    range();
    lastBar = -1;
    update();
  }
  function loadSettings() {
    const fixed = project.tracks.length > 0;
    q('meter').disabled = q('speed').disabled = fixed;
    q('meter').value = fixed ? project.meter : pending.meter || '4/4';
    q('speed').value = fixed ? project.bpm : pending.bpm || 100;
    preview();
  }
  function mix() {
    scoreAudio.mix(project.tracks, project.tick);
    q('tick').setAttribute('aria-pressed', project.tick);
    $('score-tempo').textContent = project.bpm + ' BPM';
    $('score-click').setAttribute('aria-pressed', project.tick);
    $('score-click').title = project.tick ? 'Apagar metrónomo' : 'Encender metrónomo';
    $('score-click').setAttribute('aria-label', 'Metrónomo · ' + project.bpm + ' BPM');
    if (engine.score) {
      playerLabel();
      if (host.hidden) updateCoach();
    }
    project.tracks.forEach((t, i) => {
      for (const key of ['solo', 'mute'])
        q('tracks')
          .querySelector('[data-' + key + '="' + i + '"]')
          .setAttribute('aria-pressed', t[key]);
    });
  }
  function range() {
    q('loop').setAttribute('aria-pressed', loop);
    q('from').value = first;
    q('to').value = last;
  }
  function setRange() {
    range();
    if (loop) seek(first);
    else if (playing) {
      pause();
      play();
    }
  }
  function checkRange() {
    if (loop && (barIndex() + 1 < first || barIndex() + 1 > last)) {
      loop = false;
      range();
    }
  }
  function seek(n) {
    const resume = playing;
    pause();
    position = (clamp(Math.round(n), 1, count()) - 1) * size();
    checkRange();
    update();
    if (resume) play();
  }
  function draw(i) {
    const t = project.tracks[selected],
      bar = t.bars[i];
    const events = bar?.events || [];
    q('heading').textContent = instruments[t.instrument] + ' · Compás ' + (i + 1);
    q('page').textContent = bar ? 'Pág. ' + bar.page : 'Fin de pista';
    const left = Math.max(0, Math.min(i - 3, count() - 8));
    const strip = q('strip');
    strip.innerHTML = list(Math.min(count(), 8), (j) => {
      const k = left + j;
      return (
        '<button aria-current="' +
        (k === i) +
        '" aria-label="Ir al compás ' +
        (k + 1) +
        '">' +
        (k + 1) +
        '<span>' +
        (t.bars[k]?.events
          .map(
            (e) =>
              '<i style="left:' +
              (100 * e.at) / size() +
              '%;width:' +
              Math.max(2, (100 * e.len) / size() - 2) +
              '%"></i>',
          )
          .join('') || '') +
        '</span></button>'
      );
    });
    Array.from(strip.children).forEach((b, j) => (b.onclick = () => seek(left + j + 1)));
    const drum = t.instrument === 'drums';
    const chart = q('chart');
    chart.classList.toggle('sc-kit', drum);
    const rows = t.tuning?.map(scoreReader.name) || [
      ...new Set(events.map((e) => (drum ? e.label : 'Nota'))),
    ];
    if (drum)
      rows.sort(
        (a, b) => events.find((e) => e.label === b).notes[0] - events.find((e) => e.label === a).notes[0],
      );
    if (!rows.length) rows.push('–');
    chart.style.setProperty('--beats', +project.meter.split('/')[0]);
    chart.innerHTML =
      rows
        .map(
          (r, j) =>
            '<div class="sc-line"><small>' +
            esc(r) +
            '</small>' +
            events
              .map((e, k) => {
                if (t.tuning ? !e.strings.includes(j + 1) : drum && r !== e.label) return '';
                const label = t.tuning ? e.label.split('+')[e.strings.indexOf(j + 1)] : drum ? '●' : e.label;
                return (
                  '<b data-mark="' +
                  k +
                  '" style="left:' +
                  (100 * e.at) / size() +
                  '%;width:' +
                  (100 * e.len) / size() +
                  '%"><span>' +
                  esc(e.tie ? '(' + label + ')' : label) +
                  '</span></b>'
                );
              })
              .join('') +
            '</div>',
        )
        .join('') + '<div id="sc-cursor"></div>';
    q('caption').textContent = !events.length
      ? bar
        ? 'Silencio en este compás' +
          (i === 0 && t.bars.findIndex((b) => b.events.length) > 0
            ? ' · La pista entra en el compás ' + (1 + t.bars.findIndex((b) => b.events.length))
            : '')
        : 'La pista terminó. Las demás siguen sonando.'
      : drum
        ? rows.map((label) => label + ' × ' + events.filter((e) => e.label === label).length).join('  ·  ')
        : (t.tuning ? 'Notas por orden' : 'Lectura') +
          ' · ' +
          events
            .map((e) =>
              e.ghost
                ? 'Apagada'
                : (e.tie ? '↝ ' : e.slideIn ? '↗ ' : '') +
                  e.notes.map(scoreReader.name).join('+') +
                  (e.slideTo ? (e.slideTo > e.notes[0] ? ' ↗' : ' ↘') : e.slideOut ? ' ↘' : ''),
            )
            .join('   ');
    q('report').textContent =
      t.kind +
      ' · ' +
      (t.issues.length
        ? 'Revisá los compases ' + t.issues.slice(0, 15).join(', ')
        : drum
          ? 'Los puntos en la misma columna suenan juntos.'
          : t.kind === 'Cifrado'
            ? 'Duraciones estimadas según las barras.'
            : t.tuning
              ? 'Los números indican los trastes. Los paréntesis mantienen la nota anterior.'
              : 'Cada columna ocupa el mismo tiempo.');
  }
  function update() {
    const i = barIndex(),
      part = position - i * size();
    if (i !== lastBar) {
      lastBar = i;
      draw(i);
    }
    if (document.activeElement !== q('go')) q('go').value = i + 1;
    $('score-seek').value = q('seek').value = position;
    const display = 'Compás ' + (i + 1) + ' / ' + count() + (loop ? ' ↻' : '');
    if ($('score-position').textContent !== display) $('score-position').textContent = display;
    const time = (t) => {
      const sec = Math.floor((t * 15) / project.bpm);
      return Math.floor(sec / 60) + ':' + String(sec % 60).padStart(2, '0');
    };
    const clock = time(position) + ' / ' + time(count() * size());
    if (q('clock').textContent !== clock) $('score-clock').textContent = q('clock').textContent = clock;
    q('cursor').style.left = (100 * part) / size() + '%';
    const pulses = q('pulses').children;
    Array.from(pulses).forEach((p, j) =>
      p.classList.toggle('on', j === Math.floor((part / size()) * pulses.length)),
    );
    const events = project.tracks[selected]?.bars[i]?.events;
    q('chart')
      .querySelectorAll('[data-mark]')
      .forEach((el) => {
        const e = events[el.dataset.mark];
        el.classList.toggle('on', part >= e.at && part < e.at + e.len);
      });
  }
  function pause() {
    if (!playing) return;
    revision++;
    playing = false;
    cancelAnimationFrame(frame);
    scoreAudio.stop();
    engine.scoreState(false);
    q('play').innerHTML = icon('play') + ' Reproducir';
  }
  async function play() {
    if (playing || !project.tracks.length || !engine.score) return;
    const id = ++revision;
    playing = true;
    playerLabel();
    if (position >= (loop ? last : count()) * size()) position = loop ? (first - 1) * size() : 0;
    q('play').innerHTML = icon('pause') + ' Preparando…';
    q('status').textContent = '';
    try {
      await scoreAudio.play(
        project,
        position,
        loop ? (first - 1) * size() : 0,
        (loop ? last : count()) * size(),
        loop,
        () => {
          pause();
          position = 0;
          update();
        },
      );
      if (id !== revision) return;
      engine.scoreState(true);
      q('play').innerHTML = icon('pause') + ' Pausar';
      function animate() {
        if (!playing) return;
        position = scoreAudio.position();
        update();
        frame = requestAnimationFrame(animate);
      }
      animate();
    } catch (e) {
      if (id === revision) {
        pause();
        q('status').textContent = 'No pude reproducir las muestras. Revisá la conexión y volvé a intentarlo.';
        if (host.hidden) toast(q('status').textContent);
      }
    }
  }
  let routes = [];
  function openMixer(id) {
    location.hash = 'simulador';
    jumpTo(id);
  }
  function link() {
    connectScore(routes[selected]?.[0]);
  }
  function channelIds() {
    return [...new Set(routes.flat())].sort((a, b) => a - b);
  }
  function inputNotice(id) {
    if (id >= 16) return '';
    if (id === scoreAudio.clickChannel)
      return project.tick ? '' : 'El metrónomo está apagado. Tocá el botón de BPM para activarlo.';
    if (!routes.some((row) => row.includes(id)))
      return 'No hay una pista en este canal. Elegí uno de los canales que aparecen arriba de la consola.';
    const solo = project.tracks.some((t) => t.solo);
    if (
      !project.tracks.some((t, i) => routes[i].includes(id) && !t.mute && (!solo || t.solo) && t.volume > 0)
    )
      return 'Esta pista no llega a la consola. Revisá Solo, Silenciar y el volumen en Partituras.';
    return '';
  }
  function allTracks() {
    for (const t of project.tracks) t.mute = t.solo = false;
    mix();
    save();
  }
  return {
    mount: () => {
      if (host.children.length) link();
      else mount();
    },
    play,
    pause,
    toggle: () => (playing ? pause() : play()),
    channelIds,
    allTracks,
    inputNotice,
    get playing() {
      return playing;
    },
    get filtered() {
      return project.tracks.some((t) => t.mute || t.solo);
    },
  };
})();
