// Listening prompts describe likely changes, not measurements of the source.
// Each range ends at the indicated Hz, regardless of which EQ handle was dragged.
// Columns: upper bound, boost, cut, listening checkpoint.
const listeningProfiles = {
  voice: [
    [
      70,
      'Pueden sobresalir golpes de pie, viento y vibraciones.',
      'Se atenúan las vibraciones graves del micrófono.',
      'Compará una pausa con la vocal más grave.',
    ],
    [
      150,
      'La voz puede sonar más llena, pero también retumbar al acercarse al micrófono.',
      'La voz pierde peso y los golpes de las pes pueden molestar menos.',
      'Escuchá las vocales graves y las pes por separado.',
    ],
    [
      230,
      'Las vocales pueden ganar calidez y grosor.',
      'La voz puede sonar más liviana y perder algo de calidez.',
      'Fijate si las notas bajas conservan cuerpo.',
    ],
    [
      450,
      'La voz puede ganar cuerpo o sonar encerrada, como dentro de una caja.',
      'La voz puede sonar más despejada y menos turbia. Un corte fuerte le quita cuerpo.',
      'Compará una frase grave con la banda tocando.',
    ],
    [
      850,
      'Puede aparecer un tono hueco o de cartón en las vocales.',
      'Puede disminuir el sonido de caja, aunque la voz pierda densidad.',
      'Escuchá una vocal sostenida y buscá un tono natural.',
    ],
    [
      1600,
      'La voz puede adelantarse y sonar más nasal.',
      'Se suaviza la nasalidad, pero la voz puede alejarse.',
      'Repetí una frase con varias emes y enes.',
    ],
    [
      3500,
      'La voz puede destacarse y las palabras se entienden mejor.',
      'Las palabras pueden sonar más suaves y perder definición.',
      'Comprobá si entendés la letra sin subir el fader.',
    ],
    [
      5500,
      'Las consonantes ganan ataque y pueden volverse ásperas.',
      'Se suaviza la dureza de la voz y se atenúan las consonantes.',
      'Escuchá si las tes y las ches siguen claras.',
    ],
    [
      9000,
      'Las eses y la respiración pueden resaltar demasiado.',
      'Las eses se suavizan, aunque también podés perder brillo.',
      'Si solo molestan las eses, compará con un de-esser.',
    ],
    [
      Infinity,
      'Puede aparecer más aire, junto con el ruido de fondo.',
      'La voz puede quedar más oscura y con menos aire.',
      'Compará las respiraciones y el ruido entre frases.',
    ],
  ],
  bass: [
    [
      45,
      'Las notas más profundas pueden vibrar más y consumir mucho margen.',
      'Podés quitar retumbe y adelgazar la nota más baja del bajo.',
      'Compará la cuerda más grave con el bombo.',
    ],
    [
      100,
      'El bajo gana profundidad y puede tapar el golpe del bombo.',
      'El bajo pierde profundidad y deja más espacio al bombo.',
      'Escuchá si distinguís el bombo cuando ambos tocan juntos.',
    ],
    [
      180,
      'El bajo puede sonar más grueso y redondo.',
      'Las notas pueden sonar más livianas y menos retumbantes.',
      'Compará notas cortas y largas al mismo volumen.',
    ],
    [
      400,
      'El bajo gana cuerpo, pero las notas pueden mezclarse entre sí.',
      'Puede limpiarse el grave y distinguirse mejor cada nota.',
      'Probá una línea rápida y escuchá si separás las notas.',
    ],
    [
      800,
      'Puede aparecer un sonido de madera o de cartón.',
      'El bajo puede sonar más redondo, con menos medios.',
      'Escuchá si todavía reconocés la nota en un parlante chico.',
    ],
    [
      2000,
      'Se perciben mejor la afinación y el inicio de cada nota.',
      'El bajo puede quedar más suave y perderse entre las guitarras.',
      'Seguí la melodía del bajo con toda la banda.',
    ],
    [
      5000,
      'Resalta el golpe de púa o el ruido de los trastes.',
      'Se suaviza el golpe de las cuerdas y baja el ruido de trastes.',
      'Distinguí el ataque útil del chasquido metálico.',
    ],
    [
      Infinity,
      'Se destacan el slap, el roce y el ruido del amplificador.',
      'Se apaga el brillo de las cuerdas y baja el siseo.',
      'Escuchá los silencios entre dos notas.',
    ],
  ],
  acoustic: [
    [
      100,
      'Puede crecer el retumbe de la caja y el ruido de manipulación.',
      'La guitarra deja más espacio al bajo.',
      'Escuchá la sexta cuerda antes de quitar más graves.',
    ],
    [
      250,
      'La guitarra gana peso y puede retumbar en los acordes abiertos.',
      'La caja suena más liviana y menos resonante.',
      'Compará un acorde abierto con un punteo.',
    ],
    [
      600,
      'La caja gana madera y puede sonar encerrada.',
      'Los acordes pueden separarse mejor y perder algo de cuerpo.',
      'Escuchá si distinguís cada cuerda.',
    ],
    [
      2000,
      'El punteo gana presencia y puede sonar nasal.',
      'La guitarra retrocede y deja sitio a la voz.',
      'Compará guitarra y voz juntas.',
    ],
    [
      5000,
      'La púa se escucha más clara y puede raspar.',
      'El rasgueo se suaviza y pierde ataque.',
      'Probá un rasgueo fuerte y otro suave.',
    ],
    [
      Infinity,
      'Aparecen más brillo y roce de dedos.',
      'Las cuerdas suenan más oscuras y suaves.',
      'Escuchá los cambios de acorde.',
    ],
  ],
  electric: [
    [
      120,
      'El amplificador puede retumbar y competir con el bajo.',
      'Los graves quedan más libres para bajo y bombo.',
      'Probá una nota grave con la banda.',
    ],
    [
      450,
      'Los acordes ganan grosor y pueden sonar densos.',
      'Se despeja la guitarra, pero puede perder fuerza.',
      'Compará acordes con y sin distorsión.',
    ],
    [
      1400,
      'La guitarra gana carácter y puede sonar nasal.',
      'Se atenúa el tono nasal y la guitarra retrocede.',
      'Fijate si el riff se entiende con la voz.',
    ],
    [
      3200,
      'La guitarra corta mejor la mezcla y la púa se nota más.',
      'El ataque se suaviza y la guitarra deja espacio a la letra.',
      'Alterná entre el solo y el acompañamiento.',
    ],
    [
      Infinity,
      'Puede sobresalir la aspereza de la distorsión.',
      'Se suaviza el filo del amplificador.',
      'Escuchá el final de una nota distorsionada.',
    ],
  ],
  keys: [
    [
      120,
      'La mano izquierda puede ocupar el lugar del bajo.',
      'Queda más espacio para bajo y bombo.',
      'Compará el teclado solo y con el bajista.',
    ],
    [
      450,
      'Los acordes ganan calidez y pueden volverse densos.',
      'Los acordes suenan más separados, con menos cuerpo.',
      'Escuchá un acorde sostenido con pedal.',
    ],
    [
      1800,
      'La melodía se adelanta y puede competir con la voz.',
      'El acompañamiento queda más atrás.',
      'Comprobá si se entiende la letra.',
    ],
    [
      5000,
      'El inicio de las notas puede sonar más nítido y duro.',
      'Se suaviza la percusión de las teclas.',
      'Escuchá el ataque de una nota corta.',
    ],
    [
      Infinity,
      'El teclado puede ganar brillo y aire.',
      'Los agudos del teclado se vuelven más suaves.',
      'Compará las octavas superiores con los platos.',
    ],
  ],
  kick: [
    [
      45,
      'La vibración profunda crece y ocupa margen de mezcla.',
      'Disminuye el retumbe más profundo.',
      'Comprobá que el golpe conserve peso.',
    ],
    [
      100,
      'El bombo puede sentirse más potente y tapar al bajo.',
      'El golpe pierde profundidad y deja espacio al bajo.',
      'Escuchá bombo y bajo al mismo tiempo.',
    ],
    [
      200,
      'Aumenta el cuerpo del parche y puede alargarse el retumbe.',
      'El golpe puede sonar más seco y liviano.',
      'Distinguí el golpe de la cola grave.',
    ],
    [
      650,
      'Puede crecer el sonido de caja de cartón.',
      'El bombo puede sonar más limpio y menos hueco.',
      'Compará el cuerpo con el clic de la maza.',
    ],
    [
      2000,
      'Se escucha más el tono del parche.',
      'El parche suena más suave y lejano.',
      'Escuchá golpes consecutivos.',
    ],
    [
      Infinity,
      'Sobresale el clic de la maza y se distingue cada golpe.',
      'Se apaga el clic de la maza y el golpe se redondea.',
      'Buscá definición sin un clic agresivo.',
    ],
  ],
  drum: [
    [
      110,
      'Pueden resaltar el bombo filtrado y el retumbe del escenario.',
      'Se reduce el retumbe y puede perderse la fundamental de un tom grave.',
      'Escuchá el tambor junto al bombo.',
    ],
    [
      280,
      'El tambor gana cuerpo y resonancia.',
      'El tambor pierde peso y puede sonar más seco.',
      'Compará un golpe fuerte y uno suave.',
    ],
    [
      900,
      'Puede sobresalir el aro o un tono de cartón.',
      'La resonancia del casco puede molestar menos.',
      'Buscá si una nota sigue sonando después del golpe.',
    ],
    [
      5000,
      'La baqueta se oye más definida y punzante.',
      'El golpe se suaviza y se aleja.',
      'Asegurate de distinguir los golpes más suaves.',
    ],
    [
      Infinity,
      'Crecen el brillo y el sonido de los platos cercanos.',
      'Se suaviza el brillo del golpe y la filtración de platos.',
      'Escuchá qué queda entre dos golpes.',
    ],
  ],
  cymbals: [
    [
      250,
      'Puede entrar más bombo y vibración en los micrófonos de platos.',
      'Se despejan los graves y puede perderse cuerpo del conjunto.',
      'Escuchá la batería completa.',
    ],
    [
      2000,
      'Crece el tono metálico y el sonido de sala.',
      'El plato queda más liviano y separado de los tambores.',
      'Compará el plato con el sonido de caja.',
    ],
    [
      6500,
      'El ataque de la baqueta puede volverse agresivo.',
      'El golpe del plato se suaviza.',
      'Escuchá los acentos fuertes.',
    ],
    [
      Infinity,
      'La cola de los platos gana brillo y siseo.',
      'El brillo decae y el plato puede sonar opaco.',
      'Dejá sonar un plato hasta que se apague.',
    ],
  ],
  mix: [
    [
      70,
      'Puede crecer la vibración profunda y reducirse el margen.',
      'Se atenúan el retumbe y los graves más profundos.',
      'Escuchá el bombo en la parte más intensa.',
    ],
    [
      180,
      'El conjunto gana peso y puede retumbar.',
      'El conjunto pierde peso en graves.',
      'Compará bajo y bombo.',
    ],
    [
      500,
      'Puede aumentar la calidez o acumularse turbidez.',
      'La mezcla puede sonar más abierta y delgada.',
      'Escuchá si se separan los instrumentos.',
    ],
    [
      1800,
      'La zona media se adelanta y puede sonar nasal.',
      'Los medios retroceden y el conjunto puede sonar hueco.',
      'Escuchá las melodías principales.',
    ],
    [
      5000,
      'Crecen la presencia y los ataques.',
      'Los ataques se suavizan y puede perderse claridad.',
      'Comprobá si entendés la voz.',
    ],
    [
      Infinity,
      'La mezcla gana brillo y puede aparecer más siseo.',
      'Se suavizan los agudos y se pierde algo de aire.',
      'Compará las eses y los platos.',
    ],
  ],
};
const profiles = [
  'voice',
  'voice',
  'acoustic',
  'bass',
  'keys',
  'kick',
  'drum',
  'cymbals',
  'voice',
  'voice',
  'electric',
  'keys',
  'drum',
  'drum',
  'cymbals',
  'mix',
];
const volumeChecks = {
  voice: 'Escuchá si se entiende la letra sin tapar los instrumentos.',
  bass: 'Compará con el bombo. Tendrías que distinguir las notas y el golpe.',
  acoustic: 'Buscá un rasgueo audible que deje espacio a la voz.',
  electric: 'Compará el riff con la voz antes de subir más.',
  keys: 'Escuchá si el acorde tapa la voz o la línea de bajo.',
  kick: 'Comprobá si cada golpe se distingue del bajo.',
  drum: 'Escuchá si el golpe marca el ritmo sin tapar las palabras.',
  cymbals: 'Fijate si los platos tapan las consonantes de la voz.',
  mix: 'Compará el pasaje más fuerte y el más suave.',
};
const cutsBySource = {
  voice: [70, 120, 'las vocales graves'],
  bass: [25, 40, 'las notas más graves'],
  kick: [25, 40, 'el peso del golpe'],
  acoustic: [75, 120, 'la sexta cuerda'],
  electric: [65, 110, 'los acordes graves'],
  keys: [30, 80, 'la mano izquierda'],
  drum: [55, 110, 'el cuerpo del tambor'],
  cymbals: [140, 300, 'el cuerpo del conjunto'],
  mix: [25, 60, 'la profundidad de la mezcla'],
};
const showNumber = (n) => String(Math.round(n * 100) / 100).replace('.', ',');
const plus = (n) => (n > 0 ? '+' : '') + showNumber(n);
const levelText = (n) => (n <= -80 ? '−∞ dB' : plus(n) + ' dB');

function describeEQ(profile, c, point, control, id) {
  const [hz, g, q] = c.bands[point];
  const tom = id === 12 || id === 13;
  const bassNote = id === 3 && practiceHit?.id === 3 ? practiceHit : null;
  const pick =
    id === 3 && !engine.score && (bassNote ? bassNote.tech === 1 : pickLine && !engine.filename(3));
  if (!point) {
    const [lo, hi, target] = tom
      ? id === 12
        ? [40, 65, 'la nota del tom']
        : [25, 40, 'el grave del tom de piso']
      : cutsBySource[profile];
    if (!c.hpf)
      return [
        'HPF apagado. Mover el corte todavía no cambia el sonido.',
        'Activá el filtro para comparar a ' + hz + ' Hz.',
      ];
    if (bassNote && bassNote.tech !== 3) {
      const fundamental = bassInfo(bassNote.position).hz;
      return [
        'La frecuencia fundamental de esta nota está cerca de ' +
          showNumber(fundamental) +
          ' Hz. ' +
          (hz >= fundamental
            ? 'El filtro ya reduce su peso.'
            : 'El filtro corta por debajo de esa frecuencia.'),
        'Activá y desactivá HPF para comparar cuánto grave queda.',
      ];
    }
    if (hz < lo)
      return [
        'El corte conserva casi todos los graves de la fuente. Podría quedar retumbe.',
        'Subí de a poco hacia ' + lo + ' Hz y escuchá ' + target + '.',
      ];
    if (hz > hi)
      return [
        'El corte puede adelgazar el sonido y afectar ' + target + '.',
        'Bajá hacia ' + hi + ' Hz. Compará con el HPF apagado antes de decidir.',
      ];
    return [
      'El filtro reduce vibraciones por debajo de ' + hz + ' Hz. El cambio es gradual.',
      'Escuchá ' + target + '. Si pierde fuerza, bajá el corte unos 10 Hz.',
    ];
  }
  let [, boost, cut, listen] =
    tom && hz >= 40 && hz < 120
      ? [
          120,
          'La nota grave del tom gana peso y puede competir con el bombo.',
          'La nota del tom pierde peso. Un corte grande puede dejar solo la baqueta.',
          'Escuchá el final del golpe junto al bombo.',
        ]
      : listeningProfiles[profile].find(([upper]) => hz < upper);
  if (bassNote?.tech === 3) {
    listen = 'Compará el golpe apagado con la misma cuerda tocada con los dedos.';
    if (hz < 180) {
      boost = 'Esta nota fantasma tiene poco grave. Puede sobresalir la vibración de la cuerda.';
      cut = 'El golpe puede sonar más liviano, aunque la diferencia sea pequeña.';
    }
  } else if (pick && hz >= 800 && hz < 5000) {
    boost = 'El clic de la púa se destaca y puede volverse áspero.';
    cut = 'La púa se oye más suave, pero el inicio de la nota puede perder definición.';
    listen = 'Compará el primer instante de cada nota con el grave que viene después.';
  } else if (bassNote && hz < bassInfo(bassNote.position).hz * 0.7) {
    listen =
      'Esta zona queda por debajo de la nota elegida. Probá cerca de ' +
      Math.round(bassInfo(bassNote.position).hz) +
      ' Hz.';
  }
  if (!c.eq)
    return [
      'El EQ está apagado. El punto se mueve, pero el ajuste no se escucha.',
      'Activá el EQ para probar esta banda. El HPF funciona por separado.',
    ];
  if (!g)
    return [
      'A 0 dB esta banda queda plana. Mover la frecuencia o Q por sí solo no modifica el sonido.',
      'Probá +2 dB y luego −2 dB. ' + listen,
    ];
  const narrow = q >= 3,
    wide = q < 0.8;
  let effect = g > 0 ? boost : cut;
  if (Math.abs(g) < 1) effect = 'Cambio muy leve. ' + effect;
  let suggestion = listen;
  if (control === 'q') {
    const half = 1 / (2 * q),
      ratio = Math.sqrt(1 + half ** 2) + half;
    const low = Math.max(20, Math.round(hz / ratio)),
      high = Math.min(20000, Math.round(hz * ratio));
    effect =
      (narrow ? 'Ajuste estrecho' : wide ? 'Ajuste amplio' : 'Ancho intermedio') +
      ' (aprox. ' +
      low +
      '–' +
      high +
      ' Hz). ' +
      effect;
    suggestion = narrow
      ? 'Probá Q 1 para cambiar el timbre de una zona más amplia.'
      : 'Probá Q 4 para aislar una resonancia sin alterar tanto las frecuencias vecinas.';
  } else if (narrow) suggestion = 'Con Q alto el cambio es puntual. ' + listen;
  else if (wide) suggestion = 'Con Q bajo también cambian las zonas vecinas. ' + listen;
  if (Math.abs(g) >= 6)
    suggestion =
      g > 0
        ? 'Es un realce fuerte y queda menos margen. Compará con +3 dB a volumen similar.'
        : 'Es un corte profundo. Probá −3 dB y escuchá si recuperás naturalidad.';
  if (c.hpf && hz < c.bands[0][0])
    suggestion = 'El HPF en ' + c.bands[0][0] + ' Hz ya atenúa esta zona. Compará con el filtro apagado.';
  else if (hz >= 16000)
    suggestion = 'Puede haber muy poca señal audible aquí. Compará más abajo, cerca de 10 kHz.';
  return [effect, suggestion];
}

function describeDynamics(k, c, profile) {
  const drum = ['kick', 'drum', 'cymbals'].includes(profile);
  const start = drum ? 'la pegada' : profile === 'voice' ? 'las consonantes' : 'el inicio de cada nota';
  const end = drum
    ? 'la resonancia del golpe'
    : profile === 'voice'
      ? 'el final de cada palabra'
      : 'la cola de cada nota';
  const gate = ['gthr', 'gattack', 'hold', 'grelease'].includes(k);
  let result;
  switch (k) {
    case 'thr':
      result = [
        c.thr >= -6
          ? 'Solo los picos muy altos se acercan a este umbral.'
          : c.thr < -32
            ? 'Gran parte de la señal podría quedar comprimida y sonar menos expresiva.'
            : 'Se reducen los pasajes que superen el umbral. Al bajarlo, se comprime más a menudo.',
        'Compará una parte suave y otra fuerte. Buscá controlar los picos sin perder contraste.',
      ];
      break;
    case 'ratio':
      result = [
        c.ratio === 1
          ? 'Con 1:1 la compresión no reduce los picos.'
          : 'Si la entrada supera el umbral en 6 dB, la salida lo superaría en unos ' +
            showNumber(6 / c.ratio) +
            ' dB una vez estabilizada.',
        c.ratio >= 6
          ? 'Si pierde expresión, probá una relación más suave de 3:1.'
          : 'Alterná entre 2:1 y 4:1 en el mismo pasaje fuerte.',
      ];
      break;
    case 'attack':
      result = [
        c.attack <= 8
          ? 'El compresor actúa rápido y puede suavizar ' + start + '.'
          : c.attack > 40
            ? 'Pasa más del pico inicial antes de que actúe el compresor.'
            : 'Se conserva parte del ataque mientras se controla el resto del sonido.',
        'Compará 5 y 30 ms. Prestá atención a ' + start + '.',
      ];
      break;
    case 'release':
      result = [
        c.release < 70
          ? 'La recuperación rápida puede hacer que el nivel suba y baje con cada golpe.'
          : c.release > 350
            ? 'La reducción puede seguir activa en la nota siguiente.'
            : 'El nivel vuelve gradualmente cuando la señal baja del umbral.',
        'Escuchá ' + end + '. Ajustá el tiempo al ritmo de la frase.',
      ];
      break;
    case 'gthr':
      result = [
        c.gthr > -25
          ? 'Solo los sonidos fuertes podrían abrir la puerta. Podés perder notas suaves.'
          : c.gthr < -60
            ? 'Hasta el ruido ambiente puede mantener la puerta abierta.'
            : 'La puerta atenúa las señales que se quedan por debajo de ' + c.gthr + ' dB.',
        'Si desaparecen notas, bajá el umbral. Si pasa ruido en las pausas, subilo un poco.',
      ];
      break;
    case 'gattack':
      result = [
        c.gattack > 15
          ? 'La puerta tarda en abrirse y puede recortar ' + start + '.'
          : 'La puerta abre rápido y conserva ' + start + '.',
        'Alterná entre 3 y 25 ms para reconocer el inicio del sonido.',
      ];
      break;
    case 'hold':
      result = [
        c.hold < 40
          ? 'En una pausa breve la puerta ya puede empezar a cerrarse.'
          : 'La puerta se mantiene abierta ' + c.hold + ' ms después de caer por debajo del umbral.',
        c.hold > 300
          ? 'Acortá Hold si entra ruido entre notas.'
          : 'Alargá Hold si las notas se cortan a la mitad.',
      ];
      break;
    case 'grelease':
      result = [
        c.grelease < 90
          ? 'El cierre rápido puede cortar ' + end + '.'
          : 'El cierre gradual deja decaer ' + end + '.',
        c.grelease > 600
          ? 'Si reaparece el ruido, probá 200 ms.'
          : 'Alargá Decay si el sonido se apaga de golpe.',
      ];
      break;
  }
  if (!c[gate ? 'gate' : 'comp'])
    return ['DYN ' + (gate ? '1' : '2') + ' apagado. Al activarlo, esto es lo que podrías oír.', result[0]];
  if (!gate && c.ratio === 1 && k !== 'ratio')
    return [
      'Con una relación 1:1, este cambio no comprime la señal.',
      'Probá 3:1 y escuchá las partes fuertes.',
    ];
  return result;
}

// Compare with the start of the gesture, even when the new level is still below zero.
const balanceChanges = {
  voice: [
    'La voz se adelanta y puede tapar el acompañamiento.',
    'La voz retrocede y la letra puede perderse.',
  ],
  bass: [
    'El bajo se siente más presente y puede tapar el bombo.',
    'El bajo queda más atrás y puede perder fuerza frente al bombo.',
  ],
  kick: [
    'El golpe queda más al frente y puede tapar al bajo.',
    'El bombo queda más atrás y el bajo puede dominar.',
  ],
  acoustic: [
    'El rasgueo gana presencia frente a la voz.',
    'El rasgueo queda más atrás y deja espacio a la voz.',
  ],
  electric: [
    'El riff se destaca más y puede competir con la voz.',
    'La guitarra retrocede y deja más espacio a la voz.',
  ],
  drum: ['Los golpes se destacan más en el ritmo.', 'Los golpes quedan más atrás en el ritmo.'],
  cymbals: [
    'Los platos resaltan y pueden tapar consonantes.',
    'Los platos se alejan y la voz puede quedar más clara.',
  ],
  keys: ['Los acordes ganan peso frente a la melodía.', 'El teclado pasa a segundo plano.'],
  mix: [
    'La señal gana nivel sin cambiar su ecualización.',
    'La señal pierde nivel sin cambiar su ecualización.',
  ],
};
function faderEffect(profile, mainMix, level, before) {
  if (level <= -35) return 'El nivel queda muy atenuado y puede resultar difícil de oír.';
  if (before != null && before !== level) {
    if (mainMix)
      return level > before
        ? 'Sube toda la mezcla. Se conserva el balance entre canales.'
        : 'Baja toda la mezcla. Se conserva el balance entre canales.';
    return balanceChanges[profile][level > before ? 0 : 1];
  }
  if (level === 0) return 'En 0 dB el nivel pasa sin cambio.';
  if (level > 0)
    return mainMix
      ? 'Amplificás toda la mezcla.'
      : 'Esta tira gana protagonismo y puede tapar otras fuentes.';
  return mainMix
    ? 'La mezcla completa queda atenuada.'
    : 'El fader reduce el nivel de la tira en ' + showNumber(-level) + ' dB.';
}

function describeControl(state) {
  const { c, main, id, point, k, phones, solo, sendIndex, before } = state;
  const profile = profiles[id] || 'mix';
  const check = volumeChecks[profile];
  const mainMix = id === 16;
  const f = c.fader;
  const direction = before == null || before === f ? '' : f > before ? 'Subiste' : 'Bajaste';
  const move =
    direction && before > -80 && f > -80 ? direction + ' ' + showNumber(Math.abs(f - before)) + ' dB. ' : '';
  let result;
  switch (k) {
    case 'freq':
    case 'gain':
    case 'q':
      result = describeEQ(profile, c, point, k, id);
      if (before && point && c.eq) {
        const [hz, g] = c.bands[point];
        if (before[0] === hz && Math.abs(g) < Math.abs(before[1]) && g * before[1] > 0) {
          result[0] = (g > 0 ? 'Menos realce. ' : 'Menos recorte. ') + result[0];
        }
      }
      break;
    case 'fader':
      if (solo)
        return [
          'CUE está activo. Escuchás antes del fader, así que este cambio no se oye ahora.',
          'Desactivá CUE para escuchar el nivel de la mezcla.',
        ];
      if (f <= -80)
        return [
          'Fader cerrado. ' +
            (mainMix
              ? 'La salida estéreo queda en silencio.'
              : 'La tira deja de aportar sonido a la mezcla.'),
          'Subilo de a poco para volver a escuchar.',
        ];
      result = [
        move + faderEffect(profile, mainMix, f, before),
        f >= 5
          ? 'Queda menos margen para los picos. Revisá el nivel de salida antes de seguir subiendo.'
          : mainMix
            ? 'Si solo falta un instrumento, ajustá su canal en vez del MAIN.'
            : check,
      ];
      break;
    case 'pan': {
      const side = c.pan < 0 ? 'izquierda' : 'derecha';
      result = [
        !c.pan
          ? 'La imagen estéreo queda centrada.'
          : Math.abs(c.pan) === 100
            ? 'Toda la señal se concentra a la ' + side + '.'
            : 'El sonido se desplaza ' +
              (Math.abs(c.pan) > 60 ? 'claramente' : 'un poco') +
              ' hacia la ' +
              side +
              '.',
        ['bass', 'kick', 'voice'].includes(profile)
          ? 'Compará con el centro para que se escuche desde ambos lados.'
          : 'Escuchá ambos lados y comprobá la mezcla también en mono.',
      ];
      break;
    }
    case 'trim':
      result = [
        c.trim > 0
          ? 'Aumentás la señal antes del EQ. Puede abrir la puerta y activar más el compresor.'
          : c.trim < 0
            ? 'La entrada llega más débil. La puerta podría dejar afuera las notas suaves.'
            : 'La entrada mantiene el nivel original de la pista.',
        c.trim >= 6
          ? 'Un aumento grande deja menos margen. Revisá los picos del pasaje más fuerte.'
          : 'Si solo buscás cambiar el balance, ajustá el fader del canal.',
      ];
      break;
    case 'send': {
      const v = c.sends[sendIndex],
        fx = sendIndex >= 6;
      const target = fx ? 'FX ' + (sendIndex - 5) : 'MIX ' + (sendIndex + 1);
      return [
        v <= -80
          ? 'Envío cerrado. Esta señal no llegaría a ' + target + '.'
          : fx
            ? 'Llegaría ' +
              (v >= -10 ? 'más' : 'menos') +
              ' señal al efecto. Con reverb, la fuente podría sonar ' +
              (v >= -10 ? 'más lejana.' : 'más cercana.')
            : target +
              ' recibiría la señal a ' +
              levelText(v) +
              '. ' +
              (c.pre[sendIndex]
                ? 'En PRE el fader de sala no altera el envío.'
                : 'En POST el envío sigue al fader de sala.'),
        'Práctica visual. ' +
          (fx
            ? 'El retorno determina cuánto efecto vuelve a la mezcla.'
            : 'Pedile al músico que compare la fuente con el resto de su monitor.'),
      ];
    }
    case 'phones':
      return [
        phones === 0
          ? 'Escucha en silencio. Los ajustes de los canales se conservan.'
          : 'El control PHONES regula el volumen de escucha al ' + phones + ' %.',
        'En la DM3, cambiar los auriculares no altera el volumen de sala.',
      ];
    case 'cue':
      return [
        solo
          ? 'Ahora escuchás el canal antes del fader, incluso si ON está apagado.'
          : 'Volvés a escuchar con el nivel del fader y del MAIN.',
        solo ? 'Desactivá CUE para comprobar el balance en la mezcla.' : check,
      ];
    case 'on':
      result = [
        c.on ? 'El canal está abierto y conserva su nivel de fader.' : 'El canal está silenciado.',
        solo ? 'CUE permite escucharlo aunque ON esté apagado.' : check,
      ];
      break;
    default:
      result = describeDynamics(k, c, profile);
  }
  let status = '';
  if (!phones) status = 'PHONES está en cero. Subí un poco la escucha.';
  else if (!solo) {
    if (!main.on) status = 'MAIN está apagado. Activá su botón ON.';
    else if (!c.on) status = 'El canal está silenciado. Activá ON para escucharlo.';
    else if (main.fader <= -80) status = 'El fader MAIN está cerrado.';
    else if (f <= -80) status = 'Subí el fader del canal para escuchar los cambios.';
  }
  return [...result, status];
}

// Keep one reversible gesture. Dragging an EQ handle changes Hz and dB together.
let comparison = null;
const isBandControl = (k) => ['freq', 'gain', 'q'].includes(k);
function snapshot(k) {
  return isBandControl(k) ? band().slice() : value(k);
}
function beginMove(k) {
  editing = k;
  comparison = { k, initial: snapshot(k), final: null, original: false };
}
function captureMove(k) {
  if (!comparison || comparison.k !== k) beginMove(k);
  comparison.final = snapshot(k);
}
function compareMove(original) {
  const change = comparison;
  if (!change || change.final === null) return;
  const v = original ? change.initial : change.final;
  change.original = original;
  editing = change.k;
  if (isBandControl(editing)) {
    channel().bands[point] = v.slice();
    showValues();
  } else setParam(editing, v, true);
}
function coachMarkup() {
  return `<section class="coach">
 <div class="coach-title">${icon('phones')}<strong>Qué escuchar</strong><span class="setting"></span></div>
 <div class="coach-copy" aria-live="polite" aria-atomic="true"><p class="outcome"></p><p class="suggestion"></p><p class="notice" hidden></p></div>
 <div class="comparison" hidden>
  <span class="difference"></span>
  <button data-action="before">Antes</button><button data-action="after">Ahora</button>
 </div>
 </section>`;
}
function changeLabel(change) {
  const { k, initial: a, final: b } = change;
  if (b === null) return '';
  if (isBandControl(k)) {
    const diff = a.map((v, i) => (v !== b[i] ? i : -1)).filter((i) => i !== -1);
    if (!diff.length) return '';
    const text = (v) =>
      diff.map((i) => [v[0] + ' Hz', levelText(v[1]), 'Q ' + showNumber(v[2])][i]).join(' · ');
    return text(a) + ' → ' + text(b);
  }
  if (a === b) return '';
  const fmt = (v) => (['fader', 'trim', 'send'].includes(k) ? levelText(v) : showNumber(v) + params[k][4]);
  return fmt(a) + ' → ' + fmt(b);
}
function updateCoach(showPreview = false) {
  const inDialog = $('dialog').open && $('dialog').querySelector('.coach');
  const box = inDialog || $('guide').querySelector('.coach');
  if (!box) return;
  const k = inDialog ? 'phones' : panel === 'CUE' ? 'cue' : panel === 'ON' ? 'on' : editing;
  const change = comparison?.k === k ? comparison : null;
  const before = change && !change.original ? change.initial : null;
  let [effect, suggestion, status] = describeControl({
    c: channel(),
    main: channels[16],
    id: selected,
    point,
    k,
    phones,
    solo: cue === selected,
    sendIndex,
    before,
  });
  const [hz, g, q] = band();
  if (engine.score && k !== 'phones') {
    status = status || scoreStudio.inputNotice(selected);
    if (selected === scoreAudio.clickChannel) {
      if (isBandControl(k)) {
        effect = 'El clic marca cada pulso y suena más agudo al comienzo del compás.';
        suggestion =
          'Probá la banda cerca de 1 kHz para los pulsos y de 1,44 kHz para el acento. Bajá la ganancia si el clic molesta.';
      } else if (k === 'fader' && cue === null) {
        suggestion = 'Bajá este canal hasta que puedas seguir el pulso sin tapar los instrumentos.';
      }
    }
  }
  const readout = isBandControl(k)
    ? hz + ' Hz' + (point ? ' · ' + levelText(g) + ' · Q ' + showNumber(q) : ' · HPF')
    : k === 'on' || k === 'cue'
      ? channelName(selected)
      : formatted(k);
  glossary.setText(box.querySelector('.setting'), readout);
  glossary.setText(box.querySelector('.outcome'), effect);
  glossary.setText(box.querySelector('.suggestion'), suggestion);
  const note = box.querySelector('.notice');
  note.hidden = !status;
  glossary.setText(note, status || '');
  const diff = change ? changeLabel(change) : '';
  const comparisonBox = box.querySelector('.comparison');
  comparisonBox.hidden = !diff;
  if (diff) {
    box.querySelector('.difference').textContent = diff;
    box.querySelector('[data-action=before]').setAttribute('aria-pressed', String(change.original));
    box.querySelector('[data-action=after]').setAttribute('aria-pressed', String(!change.original));
  }
  if (showPreview && !inDialog) previewCoach(box, readout, status || effect, suggestion);
}
let previewTimer,
  pointerY = 0,
  pointerX = 0;
function hidePreview() {
  clearTimeout(previewTimer);
  $('coachPreview').hidden = true;
}
function previewCoach(box, setting, effect, tip) {
  const r = box.querySelector('.coach-copy').getBoundingClientRect();
  const preview = $('coachPreview');
  hidePreview();
  if (r.top >= 0 && r.bottom <= innerHeight) return;
  const device = document.querySelector('.device').getBoundingClientRect();
  const sideBySide = box.getBoundingClientRect().left > device.right;
  preview.classList.toggle('right-side', sideBySide);
  preview.classList.toggle(
    'top-side',
    pointerY > innerHeight * 0.53 && (!sideBySide || pointerX > device.right),
  );
  preview.querySelector('b').textContent = channelName(selected) + ' · ' + setting;
  preview.querySelector('p').textContent = effect + ' ' + tip;
  preview.hidden = false;
  previewTimer = setTimeout(hidePreview, 4300);
}
document.addEventListener(
  'pointerdown',
  (e) => {
    pointerY = e.clientY;
    pointerX = e.clientX;
    hidePreview();
    const key = e.target.dataset.param;
    if (key) beginMove(key);
  },
  true,
);
document.addEventListener(
  'keydown',
  (e) => {
    if (
      e.target.dataset.param &&
      !e.repeat &&
      ['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Home', 'End', 'PageUp', 'PageDown'].includes(e.key)
    )
      beginMove(e.target.dataset.param);
  },
  true,
);
window.addEventListener('scroll', hidePreview, { passive: true });
