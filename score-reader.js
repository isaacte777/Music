// The importer only reads drawing and text operators. No PDF actions or external links are run.
const scoreReader = (() => {
  const noteNames = ['C', 'C♯', 'D', 'D♯', 'E', 'F', 'F♯', 'G', 'G♯', 'A', 'A♯', 'B'];
  function name(n) {
    return noteNames[n % 12] + (Math.floor(n / 12) - 1);
  }
  const semis = {
    do: 0,
    re: 2,
    mi: 4,
    fa: 5,
    sol: 7,
    la: 9,
    si: 11,
    c: 0,
    d: 2,
    e: 4,
    f: 5,
    g: 7,
    a: 9,
    b: 11,
  };
  function pitch(str) {
    const [, n, acc] = str.toLowerCase().match(/^(do|re|mi|fa|sol|la|si|[a-g])([#b]?)/i) || [];
    return (semis[n] + (acc === '#' ? 1 : acc === 'b' ? -1 : 0) + 12) % 12;
  }
  const tuningDefault = { 4: [43, 38, 33, 28], 5: [43, 38, 33, 28, 23], 6: [64, 59, 55, 50, 45, 40] };
  function tune(count, labels) {
    const base = tuningDefault[count];
    if (!base) throw Error('La tablatura debe tener entre 4 y 6 cuerdas.');
    return base.map((n, i) =>
      labels.length === count ? n + ((pitch(labels[i]) - (n % 12) + 18) % 12) - 6 : n,
    );
  }
  // PDF.js 5 DrawOPS. Keep each subpath separate to distinguish digits from their counters.
  function* shapes(a) {
    let d;
    for (let i = 0; i < a.length;) {
      const cmd = a[i++];
      if (cmd === 0) {
        if (d) yield d;
        d = { s: '', l: Infinity, r: -Infinity, t: Infinity, b: -Infinity };
      }
      if (!d || cmd > 4 || cmd < 0) return;
      d.s += 'MLCQZ'[cmd];
      for (let j = 0; j < [1, 1, 3, 2, 0][cmd]; j++) {
        const x = a[i++],
          y = a[i++];
        d.l = Math.min(d.l, x);
        d.r = Math.max(d.r, x);
        d.t = Math.min(d.t, y);
        d.b = Math.max(d.b, y);
      }
      d.x = (d.r + d.l) / 2;
      d.y = (d.t + d.b) / 2;
      d.w = d.r - d.l;
      d.h = d.b - d.t;
    }
    if (d) yield d;
  }
  // Outline signatures in vector tablatures printed from Songsterr (Skia).
  const digits = {
    MCCCCZ: '0',
    MLLCLCLLLZ: '1',
    MCCCLLLCCCLLZ: '2',
    MCCLCCCLCCCLCCCCLZ: '3',
    MLLLLLLLLLLLZ: '4',
    MCCLCCCCLLLLLLCZ: '5',
    MCCLCCCCLLLLLLCLZ: '5',
    MCCCCLCCCCLZ: '6',
    MCLLLLCLLZ: '7',
    MCCCCCCCCLZ: '8',
    MCCCCCLCCCCLZ: '9',
  };
  const rests = { MLLCCCCCCLLZ: 2, MLLCCCCCCLCCCCCCLLZ: 1, MCCLCCLCCLCCLLZ: 4 };
  function systems(list) {
    const rows = [];
    let row;
    for (let i = 0; i < list.fnArray.length; i++) {
      if (list.fnArray[i] !== pdfjsLib.OPS.constructPath) continue;
      const [op, paths, box] = list.argsArray[i];
      const a = paths?.[0];
      if (!a?.length || !box) continue;
      if (
        op === pdfjsLib.OPS.stroke &&
        box[1] === 0.5 &&
        box[3] % 12 === 0.5 &&
        box[3] >= 36 &&
        box[3] <= 61
      ) {
        const lines = [...shapes(a)];
        const bars = lines
          .filter((p) => p.s === 'ML' && !p.w && p.t === 0.5 && p.b === box[3] - 0.5)
          .map((p) => p.x)
          .sort((a, b) => a - b);
        if (bars.length < 2) continue;
        row = { bars, count: 1 + (box[3] - 0.5) / 12, marks: [], gaps: [] };
        rows.push(row);
        for (let n = 0; n < row.count; n++) {
          let last = bars[0];
          for (const p of lines.filter((p) => p.h === 0 && p.t === n * 12 + 0.5).sort((a, b) => a.l - b.l)) {
            if (p.l - last >= 10) row.gaps.push({ n, l: last, r: p.l, x: (last + p.l) / 2 });
            last = p.r;
          }
        }
      } else if (
        row &&
        op === pdfjsLib.OPS.fill &&
        box[1] >= (row.count === 5 ? -30 : -10) &&
        box[3] <= (row.count - 1) * 12 + (row.count === 5 ? 48 : 33)
      ) {
        for (const p of shapes(a)) row.marks.push(p);
      }
    }
    return rows;
  }
  // Songsterr draws an extra stem below the staff for duration. A shared
  // stem means simultaneous hits, including heads offset to the left.
  function rhythm(row, percussion = false) {
    const { marks } = row,
      bottom = (row.count - 1) * 12;
    const flags = marks.filter((d) => d.s === 'MLLLLZ' && d.h === 2 && d.t >= bottom + 15);
    const dots = percussion ? marks.filter((d) => d.s === 'MCCCCZ' && d.w === 4) : [];
    const beats = marks
      .filter((d) => d.s === 'ML' && !d.w && d.b === bottom + 32)
      .map((stem) => {
        const beams = flags.filter((b) => b.w > 2 && stem.x >= b.l && stem.x <= b.r).length;
        const dot = percussion
          ? dots.some((d) => Math.abs(d.x - stem.x - 15) < 1)
          : flags.some((b) => b.w === 2 && b.l === stem.x + 4);
        return { x: stem.x, len: (stem.h === 9 ? 8 : 4 / 2 ** beams) * (dot ? 1.5 : 1), heads: [] };
      });
    for (const p of marks) {
      if (rests[p.s] || (p.s === 'MLLLLZ' && p.w === 12 && p.h === 6))
        beats.push({ x: p.x, len: rests[p.s] || 8, rest: true });
    }
    return beats.sort((a, b) => a.x - b.x);
  }
  function drumHead(d) {
    const line = Math.round(d.y / 6) * 6;
    if (d.s === 'MCCCCZ' && Math.abs(d.w - 12) < 0.2 && Math.abs(d.h - 9.8) < 0.3)
      return { 6: 6, 12: 6, 18: 2, 24: 7, 30: 8, 36: 9, 42: 0 }[line] ?? -1;
    if (d.s === 'MLLLLLLLLLLLLZ' && d.w >= 9 && d.w <= 13 && d.h >= 8 && d.h <= 12)
      return { [-12]: 14, [-6]: 10, 0: 15, 54: 13 }[line] ?? -1;
    if (d.s === 'MCCCCCZ' && line === -6 && Math.abs(d.w - 13.4) < 0.3) return 12;
  }
  const kit = {
    0: 'Bombo',
    2: 'Caja',
    6: 'Tom agudo',
    7: 'Tom medio',
    8: 'Tom grave',
    9: 'Tom de piso',
    10: 'Hi-hat',
    12: 'Hi-hat abierto',
    13: 'Pedal',
    14: 'Crash',
    15: 'Ride',
  };
  function readDrums(row, size, bars, issues) {
    const beats = rhythm(row, true);
    const heads = row.marks.map((d) => ({ x: d.x, n: drumHead(d) })).filter((d) => d.n !== undefined);
    // Tuplet brackets have two short vertical ends underneath the beams.
    const brackets = row.marks
      .filter((d) => d.s === 'ML' && !d.w && d.t === 85 && d.b === 91)
      .sort((a, b) => a.x - b.x);
    for (let i = 1; i < brackets.length; i += 2) {
      const group = beats.filter((b) => b.x >= brackets[i - 1].x && b.x <= brackets[i].x);
      if (group.length === 3) for (const beat of group) beat.len *= 2 / 3;
    }
    for (let i = 1; i < row.bars.length; i++) {
      const inside = (d) => d.x >= row.bars[i - 1] && d.x < row.bars[i];
      const slots = beats.filter(inside),
        events = [];
      let failed = false,
        at = 0;
      const notes = heads.filter(inside);
      // Whole notes have no stem, including stacked notes in adjacent spaces.
      const whole = slots.length === 0 && notes.length > 0;
      if (whole) slots.push({ x: notes[0].x, len: size, heads: [] });
      for (const h of notes) {
        const slot = slots.find((b) => !b.rest && Math.abs(b.x - h.x) < (whole ? 12 : 6));
        if (!slot || h.n < 0 || slot.heads.includes(h.n)) {
          failed = true;
          continue;
        }
        slot.heads.push(h.n);
      }
      for (const b of slots) {
        if (!b.rest) {
          if (!b.heads.length) failed = true;
          for (const n of b.heads) events.push({ at, len: b.len, notes: [n], label: kit[n] });
        }
        at += b.len;
        if (Math.abs(at - Math.round(at)) < 1e-6) at = Math.round(at);
      }
      if (failed || (at && at !== size)) issues.push(bars.length + 1);
      bars.push({ page: row.page, events: events.filter((e) => e.at < size) });
    }
  }
  function readSystem(row, tuning, size, page, bars, issues) {
    const { marks, gaps } = row;
    const timing = rhythm(row);
    const slides = marks.filter((d) => d.s === 'MLLLLZ' && d.w > 9 && d.w < 9.5 && Math.abs(d.w - d.h) < 0.1);
    const slurs = marks.filter((d) => d.s === 'MCLCLZ' && d.w > 10);
    const glyphs = marks.filter((d) => d.h > 9.7 && d.h < 10.6 && d.w <= 9.5 && d.w >= 4);
    for (let i = 1; i < row.bars.length; i++) {
      const inside = (d) => d.x >= row.bars[i - 1] && d.x < row.bars[i];
      const beats = timing.filter(inside),
        events = [];
      let failed = false,
        at = 0;
      for (const gap of gaps.filter(inside)) {
        const match = (d) => d.x > gap.l && d.x < gap.r && Math.abs(d.y - gap.n * 12) < 2;
        const fret = glyphs
          .filter(match)
          .sort((a, b) => a.x - b.x)
          .map((d) => (d.s === 'MLLLLLLLLLLLLZ' ? (d.w > 8 ? 'x' : '4') : (digits[d.s] ?? '?')))
          .join('');
        if (!/^(?:\d{1,2}|x)$/.test(fret) || +fret > 36) {
          failed = true;
          continue;
        }
        const tie = marks.some((d) => d.s === 'MLCLCZ' && match(d));
        let beat = beats.find((b) => !b.rest && Math.abs(b.x - gap.x) <= 2);
        if (!beat) {
          if (beats.length) failed = true;
          beat = { x: gap.x, len: size, heads: [] };
          beats.push(beat);
        }
        beat.heads.push({ note: tuning[gap.n] + (+fret || 0), fret, tie, string: gap.n + 1 });
      }
      let previousX;
      for (const b of beats.sort((a, b) => a.x - b.x)) {
        const last = events.at(-1);
        if (b.rest) {
          at += b.len;
          continue;
        }
        if (!b.heads.length) {
          if (last && last.at + last.len === at) last.len += b.len;
          else failed = true;
        } else {
          // The small diagonal between two frets denotes a slide. An upper arc
          // alone joins the two attacks (hammer-on or pull-off).
          const y = (b.heads[0].string - 1) * 12;
          const slideIn = slides.some((p) => Math.abs(p.y - y) < 1 && Math.abs(b.x - p.x - 12) < 3);
          const slideOut = slides.some((p) => Math.abs(p.y - y) < 1 && Math.abs(p.x - b.x - 10) < 3);
          if (last && last.strings[0] === b.heads[0].string && last.at + last.len === at) {
            const across = slurs.filter((p) => Math.abs(p.x - (previousX + b.x) / 2) < 4);
            if (across.some((p) => Math.abs(p.h - 5.5) < 0.2 && Math.abs(p.y - y) < 2))
              last.slideTo = b.heads[0].note;
            if (across.some((p) => Math.abs(p.b - y + 6) < 1 && p.h >= 8)) b.soft = true;
          }
          previousX = b.x;
          events.push({
            ...(slideIn ? { slideIn } : {}),
            ...(slideOut ? { slideOut } : {}),
            ...(b.soft ? { soft: true } : {}),
            at,
            len: b.len,
            notes: b.heads.map((h) => h.note),
            label: b.heads.map((h) => h.fret).join('+'),
            strings: b.heads.map((h) => h.string),
            tie: b.heads.every((h) => h.tie),
            ghost: b.heads.every((h) => h.fret === 'x'),
          });
        }
        at += b.len;
      }
      if (failed || (at && at !== size)) issues.push(bars.length + 1);
      bars.push({ page, events: events.filter((e) => e.at < size) });
    }
  }

  const chordTypes = {
    '': [0, 4, 7],
    m: [0, 3, 7],
    min: [0, 3, 7],
    maj: [0, 4, 7],
    5: [0, 7],
    6: [0, 4, 7, 9],
    m6: [0, 3, 7, 9],
    7: [0, 4, 7, 10],
    m7: [0, 3, 7, 10],
    maj7: [0, 4, 7, 11],
    M7: [0, 4, 7, 11],
    dim: [0, 3, 6],
    dim7: [0, 3, 6, 9],
    aug: [0, 4, 8],
    sus: [0, 5, 7],
    sus2: [0, 2, 7],
    sus4: [0, 5, 7],
    add9: [0, 4, 7, 14],
    9: [0, 4, 7, 10, 14],
    m9: [0, 3, 7, 10, 14],
    maj9: [0, 4, 7, 11, 14],
  };
  function chord(word) {
    if (/^(?:-|N\.?C\.?)$/i.test(word)) return { rest: true };
    const m = word.match(
      /^(Sol|Do|Re|Mi|Fa|La|Si|[A-G])([b#]?)([a-z0-9]*)(?:\/(Sol|Do|Re|Mi|Fa|La|Si|[A-G])([b#]?))?$/i,
    );
    if (!m || !Object.hasOwn(chordTypes, m[3])) return;
    const root = pitch(m[1] + m[2]);
    return {
      label: word,
      root,
      bass: m[4] ? pitch(m[4] + m[5]) : root,
      intervals: chordTypes[m[3]],
      slash: !!m[4],
    };
  }
  function chords(lines) {
    const result = [];
    for (let { text, page } of lines) {
      text = text
        .replace(/[♯]/g, '#')
        .replace(/♭/g, 'b')
        .replace(/^(?:intro|verso|estrofa|coro|estribillo|puente|final)\s*\d*\s*:?\s*/i, '')
        .replace(/[()[\]]/g, '')
        .trim();
      const divided = text.includes('|');
      const groups = text
        .split(divided ? /\s*\|+\s*/ : /\s+/)
        .filter(Boolean)
        .map((s) => s.trim().split(/\s+/).map(chord));
      if (
        groups.length &&
        groups.every((g) => g.every(Boolean)) &&
        (divided || groups.length > 1 || /^[A-G]/.test(text))
      ) {
        for (const items of groups) result.push({ items, page });
      }
    }
    return result;
  }
  const drums = {
    BD: 0,
    K: 0,
    SD: 2,
    S: 2,
    HH: 10,
    H: 10,
    OH: 12,
    T1: 6,
    T2: 7,
    FT: 9,
    CC: 14,
    C: 14,
    RD: 15,
    R: 15,
  };
  function textTabs(lines) {
    let stack = [],
      result = [];
    function flush() {
      if (!stack.length) return;
      const drum = stack.every((l) => Object.hasOwn(drums, l.key.toUpperCase()));
      if (drum || (stack.length >= 4 && stack.every((l) => /^[a-g][#b]?$/i.test(l.key)))) {
        result.push({ drum, stack });
      }
      stack = [];
    }
    for (const { text, page } of lines) {
      const m = text.replace(/\s/g, '').match(/^([A-Za-z][#bA-Za-z12]?)\|([0-9xXoO.\-|]+)$/);
      if (!m) {
        flush();
        continue;
      }
      if (stack.some((l) => l.key === m[1]) || page !== stack[0]?.page) flush();
      stack.push({ page, key: m[1], cells: m[2].replace(/\|$/, '').split('|') });
    }
    flush();
    return result;
  }
  function tabBars(groups, size) {
    const bars = [];
    for (const { drum, stack } of groups) {
      const tuning = drum
        ? null
        : tune(
            stack.length,
            stack.map((l) => l.key),
          );
      if (stack.some((l) => l.cells.length !== stack[0].cells.length))
        throw Error('Las líneas de la tablatura tienen distinta cantidad de compases.');
      stack[0].cells.forEach((_, i) => {
        const events = [];
        const width = Math.max(...stack.map((l) => l.cells[i].length));
        stack.forEach(({ key, cells }, j) => {
          for (const m of cells[i].matchAll(drum ? /[xo]/gi : /\d{1,2}|x/gi)) {
            const note = drum ? drums[key.toUpperCase()] : tuning[j] + (+m[0] || 0);
            if (note > 127) continue;
            const at = (m.index / width) * size;
            events.push({
              at,
              len: size - at,
              notes: [note],
              label: drum ? key : m[0],
              ghost: !drum && /x/i.test(m[0]),
              strings: [j + 1],
            });
          }
        });
        events.sort((a, b) => a.at - b.at);
        for (const e of events) e.len = (events.find((f) => f.at > e.at)?.at ?? size) - e.at;
        bars.push({ page: stack[0].page, events });
      });
    }
    return bars;
  }
  function linesOf(items, page) {
    const lines = [];
    for (const item of items.filter((t) => t.str?.trim()).sort((a, b) => b.transform[5] - a.transform[5])) {
      const [, , , , x, y] = item.transform;
      let line = lines.at(-1);
      if (!line || Math.abs(line.y - y) > 2) {
        line = { y, items: [] };
        lines.push(line);
      }
      line.items.push({ x, str: item.str, width: item.width });
    }
    return lines.map((l) => {
      let end = -Infinity,
        text = '';
      for (const it of l.items.sort((a, b) => a.x - b.x)) {
        if (it.x - end > 1.2) text += ' ';
        text += it.str;
        end = it.x + it.width;
      }
      return { text: text.trim(), page };
    });
  }
  let loading;
  function library() {
    if (!loading)
      loading = Promise.all(
        ['pdf', 'pdf.worker'].map(
          (file) =>
            new Promise((resolve, reject) => {
              const script = document.createElement('script');
              script.src = 'assets/pdf/' + file + '.js?v=5.4.624';
              script.onload = resolve;
              script.onerror = () => reject(Error('No se pudo cargar el lector PDF. Revisá la conexión.'));
              document.head.append(script);
            }),
        ),
      ).catch((e) => {
        loading = null;
        throw e;
      });
    return loading;
  }
  async function read(file, progress) {
    if (!file || file.size > 32 * 1024 * 1024) throw Error('Elegí un PDF de hasta 32 MB.');
    await library();
    const task = pdfjsLib.getDocument({
      data: await file.arrayBuffer(),
      isEvalSupported: false,
      disableFontFace: true,
      useWorkerFetch: false,
    });
    const lines = [],
      rows = [],
      first = [];
    try {
      const doc = await task.promise;
      if (doc.numPages > 100) throw Error('El máximo es de 100 páginas por pista.');
      for (let n = 1; n <= doc.numPages; n++) {
        progress(n, doc.numPages);
        const page = await doc.getPage(n);
        const items = (await page.getTextContent()).items.filter((i) => i.str?.trim());
        if (n === 1) first.push(...items);
        lines.push(...linesOf(items, n));
        rows.push(...systems(await page.getOperatorList()).map((r) => ({ ...r, page: n })));
        page.cleanup();
        await new Promise((r) => setTimeout(r, 0));
      }
      const text = lines.map((l) => l.text).join('\n');
      const bpm = Number(
        text.match(/(?:=|bpm\s*:?)\s*(\d{2,3})\b/i)?.[1] || text.match(/(\d{2,3})\s*bpm/i)?.[1],
      );
      const nums = first.filter((t) => /^(?:[2-9]|12)$/.test(t.str.trim()));
      const pair = nums.findIndex(
        (t, i) =>
          i &&
          Math.abs(t.transform[4] - nums[i - 1].transform[4]) < 1 &&
          Math.abs(t.transform[5] - nums[i - 1].transform[5]) > 3 &&
          Math.abs(t.transform[5] - nums[i - 1].transform[5]) < 30 &&
          /^(4|8)$/.test(t.str),
      );
      const meter =
        text.match(/\b(?:[2-9]|12)\/[48]\b/)?.[0] ||
        (rows.length && pair > 0 ? nums[pair - 1].str + '/' + nums[pair].str : null);
      const labels = first.map((t) => t.str.trim()).filter((s) => /^[A-Ga-g][#b]?$/.test(s));
      const tabs = rows.length ? [] : textTabs(lines);
      const groups = rows.length || tabs.length ? [] : chords(lines);
      const percussion =
        rows.length > 0 &&
        rows.every((r) => r.count === 5) &&
        (/\b(?:drums?|bater[ií]a|percussion)\b/i.test(text) ||
          rows.some((r) => !r.gaps.length && r.marks.some((d) => drumHead(d) >= 0)));
      const kind = rows.length
        ? percussion
          ? 'Partitura de batería'
          : 'Tablatura rítmica'
        : tabs.length
          ? tabs[0].drum
            ? 'Ritmo de batería'
            : 'Tablatura de texto'
          : 'Cifrado';
      if (!rows.length && !tabs.length && !groups.length)
        throw Error(
          'No encontré una tablatura o un cifrado legible. Probá un PDF digital con tablatura, cifrado o percusión de Songsterr. No se leen escaneos.',
        );
      const instrument =
        percussion || tabs[0]?.drum
          ? 'drums'
          : /piano/i.test(text)
            ? 'piano'
            : /bass|bajo/i.test(text) || (rows[0]?.count ?? tabs[0]?.stack.length) <= 5
              ? 'bass'
              : rows.length || tabs.length
                ? 'guitar'
                : 'piano';
      return {
        rows,
        percussion,
        labels,
        groups,
        tabs,
        instrument,
        kind,
        bpm: bpm >= 30 && bpm <= 300 ? bpm : null,
        meter,
        pages: doc.numPages,
        filename: file.name,
      };
    } catch (e) {
      if (e.name === 'PasswordException')
        throw Error('Este PDF está protegido. Elegí una copia sin contraseña.');
      if (e.name === 'InvalidPDFException') throw Error('No se pudo abrir el archivo como PDF.');
      throw e;
    } finally {
      await task.destroy();
    }
  }
  function lengthOf(meter) {
    const [num, den] = meter.split('/').map(Number);
    return (16 * num) / den;
  }
  function build(data, instrument, meter) {
    const { rows, groups, tabs, labels, filename, kind } = data;
    const issues = [],
      size = lengthOf(meter);
    let bars = [],
      tuning;
    if ((instrument === 'drums') !== !!(data.percussion || tabs[0]?.drum))
      throw Error(
        'Elegí Batería para una partitura de percusión de Songsterr o una grilla de golpes. Para notas o acordes elegí un instrumento melódico.',
      );
    if (data.percussion) {
      for (const row of rows) readDrums(row, size, bars, issues);
    } else if (rows.length) {
      tuning = tune(rows[0].count, labels);
      for (const r of rows) {
        if (r.count !== tuning.length)
          throw Error('Cambia la cantidad de cuerdas. Separá las partes en archivos distintos.');
        readSystem(r, tuning, size, r.page, bars, issues);
      }
    } else if (tabs.length) {
      if (tabs.some((t) => t.drum !== tabs[0].drum)) throw Error('Usá un archivo separado por instrumento.');
      if (!tabs[0].drum)
        tuning = tune(
          tabs[0].stack.length,
          tabs[0].stack.map((l) => l.key),
        );
      bars = tabBars(tabs, size);
    } else {
      bars = groups.map(({ items, page }) => {
        const len = size / items.length;
        return {
          page,
          events: items.flatMap((c, i) => {
            if (c.rest) return [];
            const root = (['electric', 'guitar'].includes(instrument) ? 48 : 60) + c.root;
            const notes =
              instrument === 'bass'
                ? [28 + ((c.bass + 8) % 12)]
                : [
                    ...(c.slash ? [root - 12 + ((c.bass - c.root + 12) % 12)] : []),
                    ...c.intervals.map((n) => root + n),
                  ];
            return [{ notes, at: i * len, len, label: c.label }];
          }),
        };
      });
    }
    if (!bars.some((b) => b.events.length))
      throw Error('No se reconocieron notas. Probá una exportación digital con ritmo o acordes.');
    if (bars.length > 2000) throw Error('Dividí la pista en partes de hasta 2000 compases.');
    return { filename, instrument, kind, bars, tuning, issues, volume: 80, mute: false, solo: false };
  }
  return { read, build, name, lengthOf, systems, tune, readSystem };
})();
