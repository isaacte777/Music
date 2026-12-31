const bandsInfo = [
  [
    'Filtro paso alto',
    'El HPF atenúa las frecuencias por debajo del corte. Reduce vibraciones, viento y golpes de micrófono. Solo tiene control de frecuencia en esta práctica.',
    'En una voz, empezá en 80 Hz. Subí hasta que pierda cuerpo y retrocedé un poco. Usá el interruptor para comparar.',
  ],
  [
    'Graves',
    'Dan peso y profundidad. Un exceso puede tapar al bajo o al bombo. Mové el punto celeste para elegir qué parte del grave ajustar.',
    'Si el bajo queda débil, probá +2 dB cerca de 80 Hz. Si retumba, volvé a cero y buscá un pequeño corte entre 80 y 150 Hz.',
  ],
  [
    'Medios bajos',
    'Aportan cuerpo y calidez al sonido. Un exceso en esta zona puede hacer que la mezcla suene turbia o embarrada.',
    'Si la voz suena apagada o encerrada, probá recortar entre 2 y 4 dB en la zona de 250 a 400 Hz.',
  ],
  [
    'Medios altos',
    'Hacen que las palabras se entiendan y que el ataque de cada nota se distinga. Demasiada energía en esta zona puede sonar agresiva.',
    'Si una voz se pierde, probá +2 dB en 3 kHz. Si se vuelve áspera, reducí el realce y compará con la banda completa.',
  ],
  [
    'Agudos',
    'Controlan el brillo, el aire y el detalle de la mezcla. Un exceso resalta las eses y el ruido de fondo.',
    'Probá +2 dB en 10 kHz para sumar aire. Si molestan las eses, buscá entre 5 y 9 kHz y probá un corte suave.',
  ],
];
const guides = {
  eq: [
    'Ecualizador',
    '',
    'Arrastrá un punto del gráfico. A los lados cambiás frecuencia y en vertical, ganancia.',
  ],
  input: [
    'Entrada y panorama',
    'La ganancia de entrada determina el nivel antes del procesamiento. En la DM3, INPUT permite elegir la fuente y ajustar el previo. PAN reparte la señal en el campo estéreo.',
    'Ajustá la ganancia con la parte más fuerte. Como referencia, dejá picos entre −12 y −6 dBFS sin llegar a rojo.',
    ['trim', 'pan'],
  ],
  gate: [
    'DYN 1 · Puerta',
    'La puerta reduce el ruido entre notas. El interruptor activa una puerta de práctica con 40 dB de atenuación. En la DM3, DYN 1 también ofrece Ducking.',
    'Subí el umbral hasta que desaparezca el ruido entre golpes. Si se corta la cola de la caja, alargá Hold o Decay.',
    ['gthr', 'gattack', 'hold', 'grelease'],
    'gate',
  ],
  comp: [
    'DYN 2 · Compresor',
    'Reduce la diferencia entre sonidos fuertes y suaves. Activá el interruptor para controlar los picos.',
    'En una voz, empezá con 3:1. Bajá el umbral para comprimir solo los picos. En la DM3, mirá el medidor GR y escuchá si se pierde naturalidad.',
    ['thr', 'ratio', 'attack', 'release'],
    'comp',
  ],
  send: [
    'Envíos MIX y FX',
    'Cada MIX permite armar una mezcla independiente. PRE toma la señal antes del fader. En POST el envío acompaña al fader. Los envíos FX alimentan los procesadores de efectos.',
    'Tocá MIX 1 en pantalla y ajustá lo que necesita el cantante. Cambiá de canal y repetí. Usá FX 1 para practicar el envío a una reverb.',
    ['send'],
  ],
  fader: [
    'Fader de nivel',
    'Regula cuánto aporta la tira a la mezcla. El fader rojo MAIN controla la salida estéreo en esta práctica. Los faders reales son motorizados y cambian de posición según el banco o la escena.',
    'Probá bajar 6 dB y volver a 0. Si la entrada ya distorsiona, corregí la ganancia del previo.',
    ['fader'],
  ],
  SEL: [
    'SEL · Selección',
    'Selecciona la tira que vas a editar. Se ilumina en verde y la pantalla muestra sus ajustes. En la DM3 real, seleccionar una tira no cambia el audio.',
    'En mezcla, SEL cambia el canal que editás sin silenciar los demás. Con Escuchar solo, podés pasar de un instrumento al siguiente usando SEL.',
    ['fader'],
  ],
  CUE: [
    'CUE · Escucha',
    'Envía la señal seleccionada al monitoreo para revisarla sin cambiar la mezcla de sala. En esta práctica escuchás antes del fader y del ON del canal.',
    'Bajá el fader de la tira y activá CUE. La señal vuelve a escucharse. Desactivá CUE al terminar.',
    [],
    'cue',
  ],
  ON: [
    'ON · Activación',
    'El botón ámbar indica que el canal está abierto. Al apagarlo, la tira queda silenciada sin perder sus ajustes. MAIN ON controla la salida general.',
    'Silenciá y reactivá el canal. Si sigue sonando, revisá si está activo CUE. Si no suena, revisá también MAIN y los faders.',
    [],
    'on',
  ],
  meter: [
    'Medidores de nivel',
    'En la DM3, los medidores indican nivel de señal. El verde indica actividad y la parte superior avisa que queda poco margen. 0 dBFS es el límite digital.',
    'Las barras junto a los canales 1–16 muestran actividad antes del fader. STEREO indica el nivel aproximado de escucha. Los demás minimedidores y la gráfica en pausa son ilustrativos.',
  ],
  bank: [
    'Bancos de faders',
    'Los ocho faders cambian de función con el banco. INPUT recorre las 16 entradas, FX/MON muestra retornos y monitoreo, OUTPUT ofrece seis mezclas y dos matrices. CUSTOM reúne tiras elegidas.',
    'Cambiá al banco 9–16 y volvé al primero. Los niveles permanecen asociados al canal. Aquí CUSTOM 1 reúne voces e instrumentos y CUSTOM 2, percusión y ST IN.',
  ],
  encoder: [
    'Touch and Turn',
    'En la consola, tocá un parámetro y girá el mando plateado. En esta página, elegí un deslizador y arrastrá el mando hacia arriba o abajo para ajustar el valor.',
    'Tocá Q arriba del gráfico y subí el valor con el mando. Vas a ver cómo se estrecha la banda.',
  ],
  home: [
    'HOME · Inicio',
    'La tecla azul devuelve a la pantalla HOME. Desde allí se accede a la vista del canal, sus bloques de procesamiento y los envíos.',
    'En la pantalla de arriba, tocá el nombre del canal para ver la entrada, la curva para editar EQ o DYN 2 para comprimir.',
  ],
  user: [
    'Teclas de usuario',
    'Las seis USER DEFINED KEYS permiten asignar accesos rápidos desde SETUP. Esta práctica usa las siguientes asignaciones personalizadas.',
    'Guardá con 5, cambiá un fader y recuperá con 6. La escena de práctica se guarda solo en este navegador.',
  ],
  phones: [
    'PHONES · Auriculares',
    'La toma de auriculares reproduce la señal de monitor o CUE. LEVEL regula el volumen de esa escucha.',
    'Empezá con el nivel bajo. En la consola física, bajar PHONES no cambia la señal que recibe el público.',
    ['phones'],
  ],
  usb: [
    'Puerto USB',
    'El puerto superior acepta una memoria para guardar configuraciones y utilizar la grabadora estéreo. El USB TO HOST trasero es la interfaz de audio para la computadora.',
    'En esta práctica podés cargar una pista desde tu dispositivo. El navegador la procesa localmente.',
  ],
  scene: [
    'Escenas',
    'Una escena permite guardar una mezcla y volver a ella. La práctica conserva una instantánea de los canales, los envíos y el banco activo. Guardar de nuevo reemplaza la anterior.',
    'Guardá antes de experimentar. En la consola real, revisá Recall Safe antes de recuperar una escena durante un evento.',
  ],
  setup: [
    'SETUP · Configuración',
    'Desde SETUP se administran las entradas, las salidas, las preferencias, las teclas de usuario, los bancos personalizados y la red. Dante está disponible en el modelo DM3.',
    'Abrí el manual y buscá «patch» para seguir el recorrido desde el micrófono hasta la salida.',
  ],
};
const helpText =
  '<ol><li>En Bajo tocá una cuerda al aire o elegí un traste. Probá la misma nota con dedos y con púa. Repetir y ecualizar abre CH 4. Oí la línea sola y después con la batería. La mezcla conserva el último bajo que elegiste para la línea.</li><li>En Batería tocá una pieza y elegí la intensidad. Repetir y ecualizar usa el canal indicado. Oír batería completa reúne los seis canales en CUSTOM 2. Las variantes de cada canal comparten los ajustes. El ritmo de la demo combina golpes grabados por separado.</li><li>Abrí Pistas y elegí Bajo (CH 4) para escucharlo solo. Mové los puntos del EQ y tocá Volver a mezcla para comparar sin perder los ajustes.</li><li>Con la mezcla sonando, tocá el nombre de un canal o SEL para editarlo. Escuchar solo respeta ON y el fader. CUE permite escucharlo incluso si está silenciado. Para poner tu grabación en ese canal, abrí la flecha junto al botón de reproducción.</li><li>Arrastrá un punto de la curva o usá los deslizadores. Tocá el interruptor de EQ para comparar. HPF se controla por separado. Para escribir un valor exacto, tocá el número junto al deslizador. En Restablecer podés dejar plana solo la EQ del canal.</li><li>Después de mover un control, alterná Antes y Ahora para comparar el último cambio. Queda aplicado el ajuste que dejás seleccionado.</li><li>Explorá DYN, MIX, los faders y los mandos. Las flechas de la guía recorren las funciones. En el celular podés ampliar la consola y desplazarla lateralmente.</li></ol><p>Las 16 pistas de práctica se repiten cada 10 segundos. Las voces son sonidos vocales sin letra. Los archivos propios se repiten según su duración. Las recomendaciones de Qué escuchar se basan en el canal y los ajustes. Son orientativas y los efectos, envíos y conexiones se enseñan sin emular el hardware.</p>';

// Each entry includes its corresponding chapter number in Yamaha's Spanish reference.
const chapters = [
  [
    'Primeros pasos',
    [
      [
        'DM3 y DM3 Standard',
        6209475467,
        'Ambas tienen pantalla multitáctil de 9 pulgadas, ocho faders de canal y uno principal. Trabajan a 48 o 96 kHz. Mezclan 16 canales mono, una entrada estéreo y dos retornos estéreo de efectos. Disponen de seis MIX, dos buses de efectos, dos matrices y el bus estéreo. La DM3 agrega 16 entradas y 16 salidas Dante. La Standard carece de esos puertos.',
      ],
      [
        'Cómo seguir la señal',
        6210585227,
        'Probá primero con un micrófono. Conectalo a INPUT 1, asigná esa toma a CH 1 y seleccioná la tira. Comprobá que entre señal, ajustá el previo y procesá el canal. Activá TO ST y ON. Revisá el fader de la tira y MAIN. Finalmente confirmá que el estéreo esté enviado a los OMNI OUT conectados a tus altavoces.',
        'input',
      ],
      [
        'Prueba de sonido paso a paso',
        6296228491,
        'Empezá con el sistema de salida bajo. Revisá instrumento por instrumento con el intérprete tocando a intensidad real. Ajustá la ganancia, comprobá la ruta, armá monitores y escuchá al grupo completo. Equilibrá con los faders antes de decidir qué ecualizar. Compará desde la sala y guardá una escena al terminar.',
        'meter',
      ],
      [
        'Pantalla HOME y CH VIEW',
        6346246795,
        'HOME devuelve a la superficie de trabajo. Seleccioná una tira con SEL, identificá su nombre y entrá al bloque que te interesa. CH VIEW reúne los ajustes de una tira y facilita revisar su ruta. En la web, el panel derecho muestra el detalle de cada control.',
        'home',
      ],
      [
        'Colores, nombres y biblioteca',
        6346201867,
        'En CH NAME asigná un nombre corto, un icono y un color. Usá el mismo color para instrumentos relacionados. LIBRARY permite recuperar ajustes del bloque o canal. Un preset de QuickPro es una referencia que requiere revisión con la fuente real.',
      ],
    ],
  ],
  [
    'Superficie de control',
    [
      [
        'SEL, CUE y ON',
        6153543435,
        'SEL dirige la edición a una tira. CUE manda una señal a la escucha. ON abre o silencia el canal. Antes de mover un fader confirmá el banco, el nombre del canal y si estás mezclando en STEREO o en un envío.',
        'SEL',
      ],
      [
        'Escala de faders y MAIN',
        6153547147,
        'La marca 0 dB indica ganancia unitaria. Por encima amplificás y por debajo atenuás. La escala es más precisa cerca de cero. El extremo −∞ cierra la señal. MAIN suele controlar STEREO y puede cambiar de función en bancos personalizados o durante el ajuste de envíos.',
        'fader',
      ],
      [
        'FADER BANK y CUSTOM',
        6153554571,
        'INPUT 1–8 e INPUT 9–16 recorren los canales mono. FX/MON agrupa ST IN, retornos y buses FX, MONITOR y STEREO. OUTPUT muestra seis MIX y dos MATRIX. Asigná tus tiras más usadas en SETUP → CUSTOM FADER BANK. Los faders vuelven al nivel guardado de cada tira.',
        'bank',
      ],
      [
        'Mando TOUCH AND TURN',
        6153508363,
        'Tocá en pantalla el valor que querés editar y girá el mando. Para una banda paramétrica, elegí F, G o Q. En modo manual también podés cambiar Q con un gesto de dos dedos en la pantalla real.',
        'encoder',
      ],
      [
        'USER DEFINED KEYS',
        6296263307,
        'En SETUP elegí USER DEFINED KEYS, una de las seis teclas y la función que querés usar. Por ejemplo, asigná Tap Tempo para marcar el tiempo de un delay o una función de grabadora. Verificá las asignaciones antes del evento.',
        'user',
      ],
      [
        'PHONES, CUE y MONITOR',
        6296246283,
        'Bajá LEVEL antes de ponerte los auriculares. Elegí la fuente en MONITOR y escuchá un canal con CUE. El punto de toma determina si oís la señal antes o después del fader. Si la escucha resulta extraña, comprobá qué CUE sigue encendido.',
        'phones',
      ],
    ],
  ],
  [
    'Conexiones y entrada',
    [
      [
        'Panel trasero · INPUT y OMNI OUT',
        6203378827,
        'Las entradas locales 1–12 admiten XLR y las 13–16 son combinadas XLR/TRS. Las ocho salidas OMNI OUT usan XLR. Identificá también la alimentación, el interruptor, USB TO HOST y la red de control. La DM3 con Dante tiene además los puertos de audio de red.',
      ],
      [
        'PATCH y selección de fuente',
        6296273035,
        'El patch relaciona cada toma física o digital con un canal. En INPUT elegí la fuente local, USB, reproducción o Dante cuando esté disponible. Después revisá OUTPUT CH PATCH para comprobar qué bus alimenta cada conector. Una etiqueta correcta evita enviar una mezcla al destino equivocado.',
        'input',
      ],
      [
        'Previo HA, ganancia digital y polaridad',
        6346126475,
        'El HA amplifica la señal analógica antes de convertirla. Ajustá el previo mirando GainFinder y los medidores, con margen para picos. La ganancia digital corrige el nivel ya convertido y no repara una entrada saturada. El control Ø invierte la polaridad. Con dos micros de una misma fuente, compará ambas posiciones escuchando la suma.',
        'input',
      ],
      [
        'Alimentación phantom +48 V',
        6346126475,
        'Verificá primero si el micrófono o la caja directa necesitan phantom y admiten 48 V. Bajá el volumen del canal y las salidas afectadas. Conectá con phantom apagada. En la DM3 se necesita +48V Active en SETUP y +48V en la entrada correspondiente. Desactivala antes de cambiar cables. Nunca la apliques a un equipo incompatible.',
      ],
      [
        'USB TO HOST y audio multicanal',
        6203378827,
        'El conector trasero tipo B permite enviar y recibir hasta 18 canales por USB. Prepará el controlador Yamaha Steinberg USB correspondiente a tu sistema, igualá la frecuencia de muestreo y seleccioná la interfaz en el programa de audio. Revisá las rutas de ida y vuelta para evitar que una pista regrese a su propia entrada.',
      ],
      [
        'Dante, reloj y red de control',
        6296293259,
        'En el modelo con Dante, conectá los equipos de audio de red y comprobá frecuencia, sincronía y patch. Dante transporta audio digital. NETWORK para Mixer Control comunica las aplicaciones de control. En una red redundante, mantené separados los enlaces primario y secundario.',
      ],
      [
        'WORD CLOCK y frecuencia de muestreo',
        6296268171,
        'Los equipos digitales necesitan compartir una referencia de tiempo válida. Seleccioná la fuente de reloj, comprobá su estado y fijá la misma frecuencia en la sesión del ordenador. Si hay clics o cortes en audio digital, revisá primero la sincronización.',
      ],
    ],
  ],
  [
    'Ecualización y dinámica',
    [
      [
        'EQ manual, HPF y cuatro bandas',
        6346138123,
        'Seleccioná CH 1–16, entrá en EQ y usá el modo manual. Ajustá primero el filtro paso alto independiente. Después elegí LOW, LOW MID, HIGH MID o HIGH. Mové el punto horizontalmente para frecuencia y verticalmente para ganancia. Usá Q para definir el ancho. Compará con EQ apagado y verificá el HPF por separado.',
        'eq',
      ],
      [
        'Campana, shelving y filtros de corte',
        6346138123,
        'Una campana modifica una zona alrededor del centro. Un shelving modifica también la región que se extiende hacia un extremo. HPF atenúa por debajo del corte. LPF atenúa por encima. Las opciones de las bandas extremas dependen del canal. En el simulador las cuatro bandas son de campana.',
        'eq',
      ],
      [
        '1-knob EQ y RTA',
        6346138123,
        'Intensity varía la intensidad de la curva manual. Vocal ofrece una respuesta pensada para voz y Loudness resalta graves y agudos en salidas compatibles. El RTA muestra energía por frecuencia. Identificá con el oído el problema antes de corregir una barra alta.',
        'eq',
      ],
      [
        'GEQ de sala y monitores',
        6346207115,
        'El GEQ de STEREO y MIX 1–6 divide el espectro en 31 bandas de tercio de octava y permite ajustar hasta 15 a la vez. Cada una admite ±15 dB. Fader Assign lleva las bandas a los faders físicos. Revisá qué frecuencias controlan antes de moverlos y salí de ese modo al terminar.',
      ],
      [
        'DYN 1 · Gate y Ducking',
        6346142603,
        'Gate atenúa por debajo del umbral. Range decide cuánto se reduce. Attack abre, Hold mantiene y Decay cierra. Ducking permite reducir una señal cuando aparece otra, por ejemplo bajar música mientras habla un presentador. Elegí la señal de detección en Key In. DYN 1 está disponible en CH 1–16.',
        'gate',
      ],
      [
        'DYN 2 · Compresión y GR',
        6346147467,
        'Threshold fija el comienzo de la compresión y Ratio su intensidad. Knee suaviza o endurece la transición. Attack y Release adaptan la respuesta al ritmo. GR indica reducción de ganancia. Compará a volumen equivalente con Out Gain. En bajo, probá 3:1 o 4:1 y 3–6 dB de reducción en los picos.',
        'comp',
      ],
      [
        'Automixer para conversación',
        11084238219,
        'En las versiones compatibles, agrupá micrófonos de una misma conversación. Automixer reparte automáticamente la ganancia según la actividad relativa. Ajustá Weight si una voz necesita prioridad. Usá grupos separados para salas independientes.',
      ],
      [
        'INSERT y DELAY',
        10964538891,
        'Un insert introduce un procesamiento en el recorrido de la señal. Revisá envío, retorno y nivel antes de activarlo. DELAY retrasa el paso de la señal para alinear fuentes o altavoces. Comprobá la alineación con una medición y escuchá el resultado donde las fuentes coinciden.',
      ],
    ],
  ],
  [
    'Buses, efectos y monitoreo',
    [
      [
        'PAN, ASSIGN y TO ST',
        6346165771,
        'PAN coloca una fuente mono en la imagen estéreo. En ASSIGN comprobá TO ST para que la tira llegue al bus principal. Verificá también los grupos de silencio. Si ves señal de entrada pero no llega a sala, revisá esta ruta antes de aumentar la ganancia.',
        'input',
      ],
      [
        'Monitores, in-ear y PRE / POST',
        6346161291,
        'Elegí un MIX para cada mezcla independiente. En SEND TO activá el envío y ajustá su nivel. PRE permite que el movimiento del fader de sala no cambie ese envío. BUS SETUP determina si el punto previo está antes de EQ o antes del fader. Para efectos suele convenir POST.',
        'send',
      ],
      [
        'Sends on Fader',
        6346220555,
        'Seleccioná el bus de destino y entrá en el modo de envíos con faders. Confirmá el destino en la pantalla. Ajustá la contribución de cada fuente y luego el máster de ese bus. Salí del modo antes de volver a mezclar la sala. SEND FROM permite revisar las fuentes desde el destino.',
        'send',
      ],
      [
        'MATRIX 1–2 y salidas',
        6346211595,
        'Una matriz puede combinar señales para otra zona, grabación o transmisión. Por ejemplo, alimentá MATRIX 1 desde la mezcla principal, ajustá su nivel y asignala a una salida libre. Comprobá la señal desde el destino. Mantené control independiente de las zonas.',
      ],
      [
        'FX 1 y FX 2 · Reverb y delay',
        6346152331,
        'La serie ofrece dos procesadores con 18 tipos de efectos. Elegí el tipo, abrí el envío del canal y levantá el retorno FX RTN hacia la mezcla. En reverb, Time determina la duración y Pre Delay separa el sonido directo de las reflexiones. En delay, Time espacia repeticiones y Feedback controla su persistencia.',
        'send',
      ],
      [
        'Canales vinculados y grupos de silencio',
        6296275467,
        'CH LINK permite compartir ajustes entre canales. Elegí los parámetros que deben seguir juntos y verificá los envíos enlazados. MUTE GROUP permite silenciar varias tiras de una vez. Revisá sus miembros si desaparecen varios instrumentos al mismo tiempo.',
      ],
    ],
  ],
  [
    'Escenas, grabación y control',
    [
      [
        'SCENE, STORE y RECALL',
        6296221195,
        'Guardá los ajustes con STORE en una ubicación identificable. Seleccioná la escena y comprobá su nombre antes de RECALL. Fade Time permite transiciones de nivel. Recall Safe protege los parámetros elegidos de una recuperación. Probá los cambios fuera del directo.',
        'scene',
      ],
      [
        'Guardar archivos y copias USB',
        6296256011,
        'SAVE/LOAD sirve para trasladar datos de configuración en memoria USB. Guardá una copia identificada por fecha antes de cargar otra. Revisá LOAD SELECT para elegir qué datos recuperar. Esperá a que finalice la escritura antes de retirar la unidad.',
        'usb',
      ],
      [
        'RECORDER y reproducción estéreo',
        6296230923,
        'Conectá una memoria compatible al puerto superior. En RECORDER PATCH confirmá la fuente que se grabará. Controlá el nivel, iniciá la toma, detenela y reproducí una prueba. PLAYBACK PATCH define por dónde vuelve la reproducción. Para pistas independientes usá USB TO HOST y una DAW.',
        'usb',
      ],
      [
        'DAW REMOTE y MIDI',
        6329575947,
        'Configurá el puerto USB MIDI y la superficie de control del programa de grabación. Al pulsar juntas CUSTOM 1 y CUSTOM 2 la consola entra en DAW REMOTE. En ese banco los faders controlan el programa. MIDI Setup también permite configurar mensajes para control externo.',
      ],
      [
        'DM3 Editor y StageMix',
        6209484299,
        'DM3 Editor permite preparar mezclas y editar desde una computadora. StageMix permite ajustar desde un iPad mientras caminás por la sala. Comprobá la red de control y la dirección de sincronización antes de enviar una configuración.',
      ],
      [
        'SETUP, usuarios y mantenimiento',
        6296253579,
        'En SETUP revisá preferencias, brillo, red, hora y registro de eventos. Configurá permisos de usuario y bloqueo de consola según quién la opere. En ABOUT consultá la versión. Las pantallas disponibles pueden cambiar con el firmware. Para calibración y restauración consultá MAINTENANCE y guardá una copia antes de inicializar.',
        'setup',
      ],
    ],
  ],
  [
    'Resolver problemas',
    [
      [
        'No hay sonido',
        7398934539,
        'Seguí la señal desde el principio. Si no hay lectura en la entrada, comprobá cable, fuente, patch y previo. Si hay lectura, comprobá Gate, ON, asignación a STEREO, grupos de silencio y faders. Si STEREO marca nivel, revisá el patch de salida, la amplificación y las conexiones.',
        'meter',
      ],
      [
        'Distorsión, ruido o pérdida de cuerpo',
        7398934539,
        'Escuchá con CUE a nivel bajo. Si ya distorsiona al entrar, reducí la salida de la fuente o el previo. Si ocurre después, revisá realces de EQ, salida del compresor y suma de canales. Si dos micrófonos juntos suenan delgados, comprobá distancia y polaridad.',
        'CUE',
      ],
      [
        'Acoples o realimentación',
        6346207115,
        'Bajá enseguida el envío o la salida afectada. Revisá posición y orientación del micrófono respecto del altavoz. Acercá el micrófono a la fuente y reducí los canales abiertos. Si persiste una resonancia localizada, probá un corte pequeño en el bus afectado. Evitá provocar acoples para buscarlos.',
      ],
      [
        'El fader cambia otra mezcla',
        6153554571,
        'Confirmá en qué banco estás. Salí de Sends on Fader, GEQ Fader Assign o DAW REMOTE si seguían activos. Revisá CH LINK. Si el mando físico no coincide con su valor en pantalla, consultá la calibración en el manual.',
        'bank',
      ],
    ],
  ],
];

const instruments = {
  Voz: 0,
  'Bajo eléctrico': 3,
  'Guitarra acústica': 2,
  'Guitarra eléctrica': 10,
  Bombo: 5,
  Caja: 6,
  'Toms agudos': 12,
  'Toms graves': 13,
  'Hi-hat': 14,
  'Crash y ride': 7,
  Teclado: 4,
};
const cuts = [
  ['Bajo de 5 cuerdas', '25–30 Hz'],
  ['Bajo de 4 cuerdas', '30–40 Hz'],
  ['Bombo', '25–40 Hz'],
  ['Teclado', '30–80 Hz'],
  ['Guitarra eléctrica', '70–100 Hz'],
  ['Guitarra acústica', '80–120 Hz'],
  ['Voz grave', '70–100 Hz'],
  ['Voz aguda', '90–120 Hz'],
  ['Caja', '80–120 Hz'],
  ['Toms agudos', '40–65 Hz'],
  ['Toms graves', '25–40 Hz'],
  ['Platillos', '150–300 Hz'],
];
const mapEQ = [
  ['20–60 Hz', 'Subgraves, vibraciones'],
  ['40–80 Hz', 'Profundidad'],
  ['80–150 Hz', 'Peso'],
  ['150–250 Hz', 'Cuerpo'],
  ['200–400 Hz', 'Calidez o turbidez'],
  ['400–800 Hz', 'Sonido de cartón'],
  ['800–1500 Hz', 'Nasalidad'],
  ['1,5–3 kHz', 'Definición y presencia'],
  ['2–5 kHz', 'Ataque o agresividad'],
  ['6–12 kHz', 'Brillo y eses'],
  ['12–20 kHz', 'Aire y detalle'],
];
function table(rows) {
  return (
    '<table class="band-table">' +
    rows.map(([a, b]) => '<tr><td>' + a + '</td><td>' + b + '</td></tr>').join('') +
    '</table>'
  );
}
function options(rows) {
  return rows.map((n) => '<option>' + n + '</option>').join('');
}
function populateInstruments() {
  const name = $('instrument').value;
  $('focus').innerHTML = options(Object.keys(presets[name]));
  $('problem').innerHTML = problems[name]
    .map(([p], i) => '<option value="' + i + '">' + p + '</option>')
    .join('');
  suggest();
}
function suggest() {
  const name = $('instrument').value;
  const [, i, f, g] = problems[name][+$('problem').value];
  $('suggest').innerHTML =
    '<h3>' +
    bandNames[i] +
    ' · ' +
    f +
    ' Hz' +
    (i ? ' · ' + signed(g) + ' dB' : '') +
    '</h3><p>' +
    (i
      ? 'Probá con Q de 1 y ajustá de a 1 dB. Compará con EQ apagado.'
      : 'Subí el corte de a poco. Retrocedé si se pierde cuerpo.') +
    '</p>';
  $('target').textContent = label(instruments[name]) + ' · ' + name;
  const preset = presets[name][$('focus').value];
  $('presetData').textContent =
    'HPF ' +
    preset[0] +
    ' Hz. ' +
    preset
      .slice(1, 5)
      .map((hz, j) => shortFreq(hz) + ' Hz (' + signed(preset[j + 5]) + ' dB)')
      .join(', ') +
    '.';
  glossary.mark($('suggest'));
  glossary.mark($('presetData'));
}
function applyExercise(mode) {
  const name = $('instrument').value;
  const channelId = instruments[name],
    ch = channels[channelId];
  const [, i, f, g] = problems[name][+$('problem').value];
  ch.bands = toBands(presets[name][$('focus').value]);
  ch.eq = ch.hpf = true;
  if (mode === 'apply') {
    ch.bands.forEach((b, j) => {
      if (j) b[1] = 0;
    });
    ch.bands[i] = [f, g, 1];
    point = i;
  } else point = 2;
  editing = 'freq';
  jumpTo(channelId);
  location.hash = 'simulador';
  toast('Ajuste aplicado a ' + label(channelId) + ' · ' + name);
}
const manualURL = 'https://manual.yamaha.com/pa/mixers/dm3/rm/es-ES/';
function buildLessons() {
  $('eq').innerHTML =
    `<div class="intro"><div><h1>Guía de ecualización</h1><p>Elegí una fuente y practicá con una corrección o un ajuste completo.</p></div><a href="#simulador" class="btn">${icon('mix')}Volver al simulador</a></div>
 <div class="course"><article class="paper">
 <h2>Práctica por instrumento</h2>
 <label>Instrumento<select id="instrument">${options(Object.keys(instruments))}</select></label>
 <label>¿Qué escuchás?<select id="problem"></select></label>
 <div id="suggest"></div>
 ${button('apply', 'Probar corrección en la consola', 'btn primary')}
 <h3>Curva completa</h3>
 <label>Enfoque<select id="focus"></select></label>
 <p id="presetData"></p>${button('preset', 'Aplicar curva completa')}
 ${tip('Destino · <span id="target"></span>', 'Ambas opciones reemplazan la EQ de ese canal. La corrección usa solo HPF y la banda indicada. Tocá Escuchar solo para distinguir el cambio en ese instrumento o Volver a mezcla para escucharlo con la banda.')}
 </article>
 <article class="paper">
 <h2>Cómo ecualizar en la DM3</h2>
 <ol><li>Elegí el canal con SEL y revisá la ganancia en INPUT.</li><li>Abrí EQ en HOME y elegí el modo manual. Activá HPF si necesitás reducir vibraciones o graves que sobran.</li><li>Escuchá qué falta o molesta. Elegí una banda y mové su punto. F elige la frecuencia, G controla cuántos dB se suman o se restan.</li><li>Para cambiar Q en la DM3, usá dos dedos sobre el punto o tocá Q y girá TOUCH AND TURN. En la web usá el deslizador.</li><li>Compará activando y desactivando el EQ a un volumen similar. Revisá la mezcla completa antes de guardar.</li></ol>
 <h3>Los cinco puntos del gráfico</h3>
 ${bandsInfo.map(([name, desc, advice], i) => `<details><summary><i class="dot" style="display:inline-block;margin-right:7px;--color:${bandColors[i]}"></i>${bandNames[i]} · ${name}</summary><p>${desc} ${advice}</p></details>`).join('')}
 <details><summary>¿Qué cambia con Q?</summary><p>Q describe la relación entre la frecuencia central y el ancho de banda. Probá −3 dB a 320 Hz con Q de 0,7, luego 2 y por último 5. Observá que la curva se estrecha. Usá un Q bajo para cambios de timbre amplios y uno alto para una resonancia localizada.</p></details>
 <details><summary>Ejercicio de barrido</summary><p>Con una grabación a volumen bajo, hacé un corte de 3 dB con Q de 4. Recorré lentamente la zona que molesta. Cuando mejore el sonido, ensanchá un poco la banda y reducí el corte hasta lograr un cambio natural. Compará en contexto.</p></details>
 <details><summary>Mapa de frecuencias</summary>${table(mapEQ)}</details>
 <details><summary>Corte HPF por instrumento</summary>${table(cuts)}<p>Son referencias. La pendiente de la simulación es de 12 dB por octava. Ajustá escuchando el cuerpo de cada fuente.</p></details>
 <details><summary>Práctica de bajo y voz</summary><p>En bajo, compará +3 dB a 80 Hz, −3 dB a 250 Hz y +3 dB a 1,5 kHz. Identificá peso, limpieza y definición. Para voz, probá −3 dB a 300 Hz y +3 dB a 3 kHz. Volvé a cero entre pruebas.</p></details>
 <p class="foot">Las frecuencias se superponen y dependen de la fuente, el micrófono y la sala. Los colores son una ayuda visual del simulador.</p>
 </article></div>`;
  glossary.mark($('eq'));
  $('instrument').onchange = populateInstruments;
  $('focus').onchange = $('problem').onchange = suggest;
  populateInstruments();
  $('manual').innerHTML =
    `<div class="intro"><div><h1>Manual de la DM3</h1><p>Explorá los controles y seguí cada tema en la documentación de Yamaha.</p></div>
 <input id="search" class="search" type="search" aria-label="Buscar en el manual" placeholder="Buscar un control o una función…"></div>
 <div class="searchrow">${['HPF', 'Compresor', 'Monitores', 'Dante', 'Grabación', 'Escenas', 'Acoples'].map((x) => '<button class="btn" data-search="' + x + '">' + x + '</button>').join('')}<button class="btn" data-search="">Ver todo</button></div>
 <div id="topics"></div>
 <a class="textlink" href="${manualURL}index.html" target="_blank" rel="noopener">Manual de referencia completo de Yamaha ↗</a>
 <a class="textlink" href="https://es.yamaha.com/es/business/audio/products/mixers/dm3/specs.html" target="_blank" rel="noopener">Especificaciones oficiales ↗</a>`;
  $('search').oninput = filterManual;
  $('manual').onclick = (e) => {
    if (e.target.hasAttribute('data-search')) {
      $('search').value = e.target.dataset.search;
      filterManual();
    }
    if (e.target.dataset.practice) {
      jumpTo(0, e.target.dataset.practice);
      location.hash = 'simulador';
    }
  };
  filterManual();
}
function filterManual() {
  const norm = (s) =>
    s
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '');
  const q = norm($('search').value.trim());
  $('topics').innerHTML =
    chapters
      .map(([title, entries]) => {
        const hits = entries.filter(([name, , body]) => norm(title + ' ' + name + ' ' + body).includes(q));
        if (!hits.length) return '';
        return `<article class="paper"><h2>${title}</h2>${hits
          .map(
            ([
              name,
              id,
              body,
              action,
            ]) => `<details ${q && hits.length === 1 ? 'open' : ''}><summary>${name}</summary><p>${body}</p>
   ${action ? '<button class="textlink" data-practice="' + action + '">Ver en la consola →</button>' : ''}
   <a class="textlink" href="${manualURL}${id}.html" target="_blank" rel="noopener">Referencia Yamaha ↗</a></details>`,
          )
          .join('')}</article>`;
      })
      .join('') || '<p>No encontramos ese término. Probá con el nombre del control, como EQ o MIX.</p>';
  glossary.mark($('topics'));
}

const rearPorts = {
  power: [
    'Encendido y espera',
    'El interruptor cambia entre funcionamiento y espera. Guardá la escena y bajá la salida antes de apagar. Dejá unos segundos antes de volver a encender.',
  ],
  dc: [
    'DC INPUT · Alimentación',
    'Con la consola en espera, conectá el adaptador suministrado a DC INPUT y después a la red eléctrica. Este conector se usa exclusivamente para alimentar la consola.',
  ],
  primary: [
    'Dante · PRIMARY',
    'Puerto principal de audio digital en red del modelo DM3. Conecta la consola con otros equipos Dante, por ejemplo un rack de escenario. El modelo Standard carece de esta interfaz.',
  ],
  secondary: [
    'Dante · SECONDARY',
    'Segundo puerto Dante de la DM3. En modo redundante conecta la red secundaria independiente. En modo de cadena permite continuar hacia otro dispositivo. Verificá la configuración antes de cablear.',
  ],
  host: [
    'USB TO HOST · Tipo B',
    'Conectá una computadora para grabar y reproducir hasta 18 canales en cada dirección. Revisá el controlador Yamaha Steinberg USB, la frecuencia de muestreo y el patch. También admite comunicación MIDI.',
  ],
  network: [
    'NETWORK · Red de control',
    'Conectá el puerto Ethernet a la red de control para operar desde DM3 Editor o StageMix. Para usar una tablet por wifi, conectá la consola a un punto de acceso y comprobá que los dispositivos se encuentren en la misma red.',
  ],
};
function showRear() {
  function socket(n, group) {
    return `<button data-action="socket" data-port="${group}" data-i="${n}" aria-label="${group} ${n}">${n}${group === 'OUT' && n > 6 ? (n === 7 ? ' L' : ' R') : ''}<i class="socket ${group === 'OUT' ? 'male' : n > 12 ? 'combo' : ''}"></i></button>`;
  }
  const digital = [
    ['power', 'POWER'],
    ['dc', 'DC INPUT'],
    ['primary', 'PRIMARY'],
    ['secondary', 'SECONDARY'],
    ['host', 'USB TO HOST'],
    ['network', 'NETWORK'],
  ];
  modal(
    'Panel trasero',
    `<p>Tocá un conector para ver qué señal recibe o entrega.</p>
 <div class="rearwrap"><div class="rear">
 <div class="analog"><fieldset><legend>OMNI OUT</legend>${[4, 3, 2, 1, 8, 7, 6, 5].map((i) => socket(i, 'OUT')).join('')}</fieldset>
 <fieldset><legend>INPUT</legend>${[8, 7, 6, 5, 4, 3, 2, 1, 16, 15, 14, 13, 12, 11, 10, 9].map((i) => socket(i, 'IN')).join('')}</fieldset></div>
 <div class="digital">${digital.map(([key, text]) => `<button data-action="socket" data-port="${key}">${text}<i></i></button>`).join('')}</div>
 </div></div><div id="portinfo" aria-live="polite"></div>
 <a class="textlink" target="_blank" rel="noopener" href="${manualURL}6203378827.html">Panel posterior en el manual de Yamaha ↗</a>`,
  );
  describePort($('dialog').querySelector('[data-port="IN"][data-i="1"]'));
}
function describePort(el) {
  const p = el.dataset.port,
    n = +el.dataset.i;
  $('dialog')
    .querySelectorAll('[data-port]')
    .forEach((b) => b.classList.toggle('chosen', el === b));
  let [title, body] = rearPorts[p] || [];
  if (p === 'IN') {
    title = 'INPUT ' + n + ' · ' + (n > 12 ? 'Combinada XLR / TRS' : 'XLR');
    body =
      'Entrada analógica de micrófono o línea. ' +
      (n > 12 ? 'Admite también una clavija TRS de 6,35 mm. ' : '') +
      'En la pantalla INPUT elegí la toma ' +
      n +
      ' como fuente de CH ' +
      n +
      ' para practicar una ruta directa. Revisá el previo y la compatibilidad del equipo antes de usar +48 V.';
  }
  if (p === 'OUT') {
    title = 'OMNI OUT ' + n + ' · XLR';
    body =
      'Salida analógica asignable. ' +
      (n <= 6
        ? 'Podés enviar MIX ' +
          n +
          ' a un monitor activo. Ajustá la mezcla del músico y comprobá el máster del bus.'
        : 'Para una ruta estéreo, asigná aquí STEREO ' +
          (n === 7 ? 'L (izquierda)' : 'R (derecha)') +
          '. Comprobá ambos lados y el fader MAIN.') +
      ' Revisá siempre OUTPUT CH PATCH.';
  }
  $('portinfo').innerHTML =
    '<h3>' +
    title +
    '</h3><p>' +
    body +
    '</p>' +
    (p === 'IN'
      ? '<button data-action="routeInput" data-i="' +
        (n - 1) +
        '" class="textlink">Ver CH ' +
        n +
        ' en la consola →</button>'
      : '');
  glossary.mark($('portinfo'));
}
