// The first name is the dictionary entry. The other names are forms found in the lessons.
const glossary = (() => {
  const entries = [
    [
      'Ecualizador|EQ|ecualización|ecualizar',
      'Permite cambiar el color del sonido. Podés darle más brillo a la voz o quitarle un retumbe sin subir todo el volumen.',
      'Si una voz suena encerrada, probá bajar un poco el punto de 300 Hz.',
    ],
    [
      'Frecuencia|frecuencias|F',
      'Indica qué tan grave o agudo es un sonido. En el gráfico, a la izquierda están los sonidos profundos y a la derecha los más finos.',
      'El golpe profundo del bombo está hacia la izquierda. El brillo de un plato está hacia la derecha.',
    ],
    [
      'Hz|hercios|hercio',
      'Se lee «hercios». Cuenta cuántas veces vibra algo en un segundo. Cuanto mayor es el número, más agudo es el sonido.',
      '80 Hz son 80 vibraciones por segundo. Es un sonido grave.',
    ],
    [
      'kHz|kilohercios',
      'Cada kHz equivale a mil Hz. Es una forma corta de escribir números grandes.',
      '3 kHz y 3000 Hz significan lo mismo.',
    ],
    [
      'dB|decibelios|decibelio',
      'Se lee «decibelios». Al mover un control, indican cuánto aumentás o reducís el sonido respecto al nivel de partida.',
      'En el ecualizador, +3 dB refuerza una zona, −3 dB la reduce y 0 dB la deja igual.',
    ],
    [
      'dBFS',
      'Es la escala del medidor de sonido digital. Su techo es 0. Cuanto más cerca está la barra de ese techo, menos espacio queda para un golpe fuerte.',
      'Un pico de −12 dBFS deja más margen que uno de −2 dBFS.',
    ],
    [
      'Ganancia|Gain|G',
      'Es cuánto aumentás o reducís el sonido. En la entrada cambia toda la señal. En el ecualizador cambia solo la zona que elegiste.',
      'Para resaltar el brillo sin subir toda la voz, ajustá la ganancia de la banda de agudos.',
    ],
    [
      'Ancho de banda|Q',
      'Es el tamaño de la zona que cambia alrededor del punto elegido. Con un número bajo cambiás una zona amplia. Con uno alto apuntás a un sonido más específico.',
      'Bajá un punto 3 dB y cambiá Q de 1 a 5. Mirá cómo se estrecha el hueco de la curva.',
    ],
    [
      'Banda|bandas',
      'En el ecualizador es una parte del sonido que podés ajustar por separado. En la mezcla también puede referirse al grupo de músicos.',
      'Cada punto de color del ecualizador, salvo el filtro rojo, controla una banda.',
    ],
    [
      'Filtro paso alto|filtro de paso alto|HPF|LC|corte de graves',
      'Deja pasar los sonidos más altos de tono y reduce los graves por debajo del valor elegido.',
      'En una voz, probá 80 Hz para suavizar golpes en el pie del micrófono. Si pierde cuerpo, bajá el número.',
    ],
    [
      'Filtro paso bajo|LPF',
      'Deja pasar los sonidos graves y reduce los agudos por encima del valor elegido.',
      'Sirve para suavizar un sonido con demasiado siseo.',
    ],
    [
      'Graves|LOW',
      'Son los sonidos profundos que a veces se sienten como vibración en el pecho.',
      'El bombo y las notas bajas del bajo tienen mucha energía en esta zona.',
    ],
    [
      'Subgraves',
      'Son los sonidos más profundos. Muchas veces se sienten más de lo que se oyen.',
      'Un parlante pequeño puede no reproducirlos aunque los subas.',
    ],
    [
      'Medios bajos|LOW MID|L-MID',
      'Son los sonidos que dan grosor y calidez. Si hay demasiados, puede costar separar la voz de los instrumentos.',
      'Escuchá la diferencia al bajar y subir un poco cerca de 300 Hz.',
    ],
    [
      'Medios altos|HIGH MID|H-MID',
      'Son los sonidos que ayudan a distinguir las palabras y el inicio de las notas.',
      'Una voz puede entenderse mejor al subir un poco cerca de 3 kHz.',
    ],
    [
      'Medios',
      'Es la zona entre los sonidos profundos y los más finos. Ahí reconocés gran parte de una voz o una melodía.',
    ],
    [
      'Agudos|HIGH',
      'Son los sonidos más finos y brillantes.',
      'Pensá en el sonido de una ese o de un plato de batería.',
    ],
    [
      'Campana',
      'En la batería es la parte elevada del centro de un plato. En el ecualizador describe una curva que cambia más en el centro y menos hacia los lados.',
    ],
    [
      'Shelving',
      'Ajuste que sube o baja todos los sonidos hacia un extremo del gráfico, como un control de graves o de agudos.',
    ],
    [
      'Barrido',
      'Consiste en mover un punto de izquierda a derecha mientras escuchás para encontrar dónde está el sonido que te molesta.',
      'Hacé un pequeño recorte y desplazalo despacio hasta que escuches una mejora.',
    ],
    [
      'Octava|octavas',
      'Es la distancia entre una nota y la misma nota en un tono más alto o más bajo. Al subir una octava, el número de Hz se duplica.',
      'De 100 Hz a 200 Hz hay una octava.',
    ],
    [
      'Pendiente',
      'Indica con qué rapidez el filtro va quitando sonido a medida que te alejás del punto elegido.',
    ],
    [
      'Realce|realces|realzar|realzás',
      'Es subir una zona del sonido para que se destaque más.',
      'Un realce en los graves puede darle más peso al bombo.',
    ],
    [
      'Recorte|recortar|recortá|atenuar|atenúa|atenuación|atenuado|atenúan',
      'Significa bajar la intensidad del sonido, sin necesariamente quitarlo del todo.',
      'Si el bajo retumba, reducí un poco la zona que molesta.',
    ],
    [
      'Frecuencia fundamental|fundamental',
      'Es la vibración principal que ayuda a reconocer qué nota se está tocando. Si quitás demasiado de esa zona, la nota puede perder fuerza.',
    ],
    [
      'Timbre',
      'Es lo que te permite reconocer qué está sonando, aunque dos instrumentos toquen la misma nota al mismo volumen.',
      'Una guitarra y un piano tienen timbres distintos.',
    ],
    [
      'Cuerpo|grosor',
      'Es la sensación de que una voz o un instrumento suena lleno. Si le falta cuerpo, puede sonar fino o débil.',
      'Escuchá si la voz pierde fuerza cuando quitás graves.',
    ],
    [
      'Turbidez|turbia|turbio|embarrada|embarrado',
      'Es cuando los sonidos se amontonan y cuesta distinguir cada instrumento o entender las palabras.',
      'Probá bajar un poco cerca de 300 Hz y escuchá si aparecen más detalles.',
    ],
    [
      'Presencia|definición|inteligibilidad',
      'Es la facilidad con que distinguís una voz o un instrumento entre los demás sonidos.',
      'Si entendés la letra sin subir el volumen de la voz, ganaste claridad.',
    ],
    ['Nasalidad|nasal', 'Es cuando la voz parece salir por la nariz, como al hablar con la nariz tapada.'],
    [
      'Aspereza|áspera|áspero|punzante',
      'Es una dureza que molesta al oído, como una consonante o una guitarra que raspa.',
    ],
    [
      'Sibilancia|eses|siseo',
      'Es un sonido parecido a «ssss». En una voz puede aparecer al pronunciar la ese. También puede ser ruido constante de fondo.',
    ],
    [
      'De-esser',
      'Es una herramienta que baja las eses demasiado fuertes justo cuando aparecen, sin apagar el brillo del resto de la voz.',
    ],
    [
      'Resonancia|resonancias|retumbe|retumbar',
      'Ocurre cuando un sonido se destaca o sigue vibrando más que los demás.',
      'Si una sola nota del bajo hace vibrar la sala mucho más que las otras, puede ser una resonancia.',
    ],
    [
      'Aire|brillo',
      'Es el detalle fino que hace que una voz o un instrumento suene abierto y claro.',
      'Al subir los agudos podés escuchar mejor la respiración del cantante.',
    ],
    [
      'Slap',
      'Es una forma de tocar el bajo golpeando o tirando de las cuerdas para producir un chasquido rítmico.',
    ],
    [
      'Traste|trastes',
      'Son las barritas metálicas del mástil de una guitarra o un bajo. El golpe de la cuerda contra ellas puede hacer un ruido metálico.',
    ],
    [
      'Acorde|acordes',
      'Varias notas que suenan juntas. En Secuencias elegí Mayor o Menor y tocá un solo botón para oír el acorde completo.',
    ],
    [
      'Compás|compases',
      'Grupo de pulsos que se repite. En esta grabadora cada compás se cuenta uno, dos, tres, cuatro.',
    ],
    ['Pulso|pulsos', 'Es el latido regular de la música. Podés seguirlo marcando el tiempo con el pie.'],
    ['BPM', 'Cantidad de pulsos por minuto. Cuanto mayor sea este número, más rápido se repite el ritmo.'],
    ['Bucle', 'Fragmento que vuelve al principio cuando termina. Podés sumar nuevos sonidos en cada vuelta.'],
    [
      'Metrónomo',
      'Clic que marca el pulso para ayudarte a tocar a tiempo. En esta grabadora queda fuera del archivo final.',
    ],
    [
      'WAV',
      'Archivo de sonido que podés escuchar o abrir en un programa de grabación. Para poder cambiar casillas después, guardá también el proyecto.',
    ],
    [
      'Al aire',
      'La cuerda suena sin que la aprietes contra un traste. En el dibujo se toca en la columna 0.',
    ],
    [
      'Semitono',
      'Es el paso de una nota al traste siguiente. Por ejemplo, de Mi a Fa hay un semitono. Do con el símbolo ♯ se lee «Do sostenido» y está un paso por encima de Do.',
    ],
    [
      'Púa',
      'Pieza pequeña que se sostiene entre los dedos para tocar la cuerda. Suele marcar más el comienzo de la nota.',
    ],
    [
      'Staccato',
      'Forma de tocar notas breves y separadas. La cuerda deja de vibrar antes del próximo toque.',
    ],
    [
      'Nota fantasma',
      'Un toque con la cuerda apagada. Suele escucharse como un golpe corto que acentúa el ritmo.',
    ],
    [
      'Cuerpo sólido',
      'En un bajo de cuerpo sólido, la parte ancha del instrumento está hecha principalmente de material macizo.',
    ],
    [
      'Cuerpo hueco',
      'En un bajo de cuerpo hueco, la parte ancha del instrumento tiene una caja con aire en su interior que también vibra.',
    ],
    [
      'Maza',
      'Es la pieza del pedal que golpea la cara del bombo. El golpe inicial hace el clic que se oye antes del sonido grave.',
    ],
    [
      'Fader|faders|deslizador|deslizadores',
      'Es el control que deslizás hacia arriba o abajo para cambiar el volumen. Guarda su posición aunque apagues el canal.',
      'Subí el de la voz para escucharla más fuerte. El rojo MAIN cambia el volumen general.',
    ],
    [
      'Nivel unitario|ganancia unitaria',
      'Es la posición en la que el control deja el sonido al mismo nivel que recibió.',
      'El 0 del fader deja pasar el sonido tal como llega. Para silenciarlo, bajalo hasta −∞.',
    ],
    [
      'Canal|canales|CH|tira|tiras',
      'Es el espacio de la consola donde manejás un sonido por separado. En el panel, cada columna de controles corresponde a una tira.',
      'Podés poner la voz en el canal 1 y el bajo en el 4.',
    ],
    [
      'Fuente|fuentes',
      'Es de dónde viene el sonido que querés trabajar.',
      'Puede ser un micrófono, un instrumento o una grabación de tu computadora.',
    ],
    [
      'Señal|señales',
      'Es el sonido que viaja por un cable o por dentro de la consola, desde donde entra hasta donde sale.',
    ],
    [
      'Entrada|INPUT|entradas',
      'Es por donde llega el sonido a la consola.',
      'Conectá el micrófono a la entrada 1 y elegí esa entrada en el canal que quieras usar.',
    ],
    [
      'Salida|salidas|OUTPUT',
      'Es por donde la consola manda el sonido ya preparado a otro equipo.',
      'Una salida puede llevar la mezcla a los parlantes del público.',
    ],
    [
      'SEL',
      'Selecciona el canal que querés ajustar. Mirá qué nombre aparece en la pantalla antes de hacer cambios.',
    ],
    [
      'ON',
      'Deja pasar el sonido del canal. Si lo apagás, el canal queda en silencio y conserva los ajustes.',
    ],
    [
      'CUE',
      'Te permite revisar un sonido por auriculares sin cambiar lo que escucha el público.',
      'Usalo para revisar un micrófono antes de abrirlo en la sala.',
    ],
    [
      'PHONES|LEVEL',
      'PHONES es la conexión de los auriculares. LEVEL es el mando que regula qué tan fuerte escuchás por ellos.',
    ],
    [
      'MAIN|máster',
      'Es el control general de la mezcla seleccionada. En esta práctica es el deslizador rojo de la derecha.',
      'Si solo querés subir el bajo, mové su propio control.',
    ],
    [
      'Banco|bancos|FADER BANK|CUSTOM FADER BANK|CUSTOM',
      'Es un grupo de canales que aparece en los mismos ocho controles físicos. CUSTOM permite elegir qué canales querés tener juntos.',
      'Al pasar al segundo banco, el primer deslizador puede controlar el canal 9.',
    ],
    ['HOME', 'Es la tecla que te devuelve a la pantalla principal de la consola.'],
    [
      'Touch and Turn',
      'Significa «tocá y girá». Elegís un valor en la pantalla y girás el mando plateado para cambiarlo.',
    ],
    [
      'User Defined Keys|teclas de usuario',
      'Son botones a los que podés asignar las tareas que repetís a menudo.',
      'Podés dedicar uno a guardar los ajustes actuales.',
    ],
    ['Mono', 'Es un sonido que viaja por un solo canal. Podés escucharlo en los dos parlantes a la vez.'],
    [
      'Estéreo|stereo|ST IN|ST L/R|TO ST',
      'Usa un lado izquierdo y uno derecho. ST IN recibe ambos lados y TO ST manda el canal a la mezcla principal de dos lados.',
    ],
    [
      'Panorama|PAN|panoramización',
      'Permite ubicar el sonido más hacia la izquierda o la derecha.',
      'Con auriculares, movelo de un extremo al otro para reconocer el cambio.',
    ],
    [
      'Ganancia digital|Trim',
      'Cambia el volumen del sonido una vez que ya está dentro de la consola digital. No puede reparar un sonido que entró distorsionado.',
    ],
    [
      'Previo|HA|preamplificador',
      'Es la primera etapa que da fuerza al sonido que llega por el cable. Un micrófono suele entregar un sonido muy débil y necesita esa ayuda.',
    ],
    [
      'GainFinder',
      'Es una guía visual de Yamaha que ayuda a ajustar la fuerza con la que entra el sonido. Mirala mientras el músico toca la parte más fuerte.',
    ],
    [
      'Pico|picos',
      'Es un instante en el que el sonido sube mucho de golpe.',
      'Un golpe fuerte de batería o un grito pueden producir un pico.',
    ],
    [
      'Margen',
      'Es el espacio que queda para que el sonido pueda subir sin superar el límite del equipo.',
      'Dejá margen para cuando el cantante cante más fuerte que en la prueba.',
    ],
    [
      'Saturación|distorsión|distorsiona|distorsionado',
      'Si el sonido es demasiado fuerte para el equipo, puede perder su forma y escucharse roto o rasposo.',
      'Si ya suena roto al entrar, bajá la ganancia de entrada.',
    ],
    [
      'Acople|acoples|realimentación',
      'Es el pitido que aparece cuando un micrófono vuelve a captar su propio sonido desde un parlante y lo amplifica una y otra vez.',
      'Bajá el volumen afectado y revisá hacia dónde apuntan el micrófono y el parlante.',
    ],

    [
      'Dinámica|DYN|DYN 1|DYN 2',
      'Es la diferencia entre las partes suaves y las fuertes. DYN 1 y DYN 2 son herramientas para controlar esas diferencias.',
    ],
    [
      'Compresor|compresión|comprimir|COMP',
      'Baja automáticamente las partes que suenan demasiado fuertes. Así es más fácil escuchar una voz que a veces susurra y a veces grita.',
      'Si lo usás demasiado, las partes suaves y fuertes pueden terminar sonando casi iguales.',
    ],
    [
      'Puerta de ruido|puerta|Gate',
      'Es como una puerta automática para el sonido. Se abre al tocar o cantar y baja el ruido durante las pausas.',
      'Si se pierde el final de las palabras, revisá cuándo empieza a cerrar.',
    ],
    [
      'Umbral|Threshold',
      'Es el nivel que le indica a una herramienta cuándo empezar a trabajar.',
      'El compresor baja lo que supera ese nivel. La puerta reduce lo que queda por debajo.',
    ],
    [
      'Ratio|relación de compresión',
      'Indica cuánto frena el compresor las subidas de volumen que pasan del límite elegido.',
      'Con 3:1, si el sonido supera ese límite en 3 dB, a la salida solo lo supera en 1 dB una vez que el compresor actúa por completo.',
    ],
    [
      'Ataque|Attack|ataques',
      'En un instrumento es el primer instante de una nota. En un control, es el tiempo que tarda en actuar la herramienta.',
      'Un compresor de ataque rápido puede suavizar el golpe inicial de una caja.',
    ],
    [
      'Release',
      'Es el tiempo que tarda el compresor en dejar de bajar el sonido cuando pasa la parte fuerte.',
    ],
    [
      'Hold',
      'Es cuánto espera la puerta antes de empezar a cerrarse al bajar el sonido.',
      'Si se corta en las pausas cortas entre sílabas, probá darle un poco más de tiempo.',
    ],
    [
      'Decay',
      'Es el tiempo que tarda la puerta en bajar el sonido una vez que comienza a cerrarse. Con más tiempo, el final se apaga más suavemente.',
    ],
    [
      'ms|milisegundos',
      'Son pequeñas partes de un segundo. Mil milisegundos forman un segundo.',
      '500 ms equivalen a medio segundo.',
    ],
    [
      'Range',
      'Define cuánto baja el sonido cuando la puerta se cierra. Podés dejar un poco de ambiente en lugar de silenciarlo todo.',
    ],
    [
      'Knee',
      'Indica si el compresor empieza a actuar de golpe o de forma gradual al acercarse al límite elegido.',
    ],
    [
      'GR|reducción de ganancia',
      'Muestra cuánto está bajando el volumen el compresor en ese momento.',
      'Si marca 3 dB de reducción, la herramienta está quitando 3 dB al sonido.',
    ],
    [
      'Out Gain',
      'Es el volumen al salir del compresor. Sirve para comparar el sonido procesado y el original a un volumen parecido.',
    ],
    [
      'Key In',
      'Es el sonido que la consola usa para decidir cuándo actuar. Puede ser distinto del sonido que va a bajar.',
    ],
    [
      'Ducking',
      'Baja automáticamente un sonido cuando aparece otro.',
      'Podés hacer que la música baje mientras habla el presentador y vuelva a subir al terminar.',
    ],
    [
      'Bus|buses|MIX',
      'Es un lugar donde se juntan varios sonidos antes de enviarlos a un destino. Cada MIX puede tener su propio equilibrio de volúmenes.',
      'En MIX 1 podés juntar voz y guitarra para los auriculares del cantante.',
    ],
    [
      'Envío|envíos|Send To|Send From|Send',
      'Es una copia del sonido que mandás a otro lugar con su propio volumen.',
      'Podés enviar más voz al parlante del cantante sin subirla para el público.',
    ],
    [
      'Retorno|retornos|FX RTN',
      'Es el camino por donde vuelve un sonido después de pasar por un efecto. Controlás cuánto de ese sonido se suma al original.',
    ],
    [
      'PRE FADER|PRE',
      'El sonido se toma antes del control de volumen del canal. Mover ese control no cambia cuánto llega por este camino.',
      'Sirve para que el cantante escuche lo mismo aunque cambies el volumen para el público.',
    ],
    [
      'POST FADER|POST',
      'El sonido se toma después del control de volumen del canal. Si bajás el canal, también baja la copia que mandás.',
    ],
    [
      'Monitor|monitores|monitoreo|monitorización',
      'Es la escucha que usa un músico o la persona que maneja la consola. Puede ser un parlante de escenario o unos auriculares.',
      'Un cantante puede pedir más voz en su monitor sin cambiar lo que oye el público.',
    ],
    [
      'In-ear',
      'Son auriculares que el músico lleva dentro de los oídos para escuchar la mezcla que necesita mientras toca.',
    ],
    [
      'Matriz|matrices|MATRIX',
      'Permite juntar sonidos o mezclas para enviarlos a otro lugar con volumen propio.',
      'Podés tener una mezcla para la sala y otra para una transmisión.',
    ],
    [
      'Sends on Fader',
      'Modo en el que los deslizadores ajustan lo que recibe un destino concreto, como los auriculares de un músico.',
    ],
    [
      'FX|efectos|efecto',
      'Son cambios que agregás al sonido, como hacer que una voz parezca estar en una sala grande.',
    ],
    [
      'Reverb|reverberación',
      'Es el sonido que queda flotando al rebotar en las paredes. La consola puede imitarlo.',
      'Imaginá cómo suena una palmada en un baño vacío y después en una habitación con cortinas.',
    ],
    [
      'Delay|retardo',
      'Hace que el sonido salga un poco más tarde. Como efecto, puede crear repeticiones parecidas a un eco.',
    ],
    ['Pre Delay', 'Es el tiempo entre el sonido original y el comienzo de la sensación de eco de la sala.'],
    [
      'Feedback',
      'En un efecto de eco, controla cuánto de cada repetición vuelve a entrar para producir la siguiente. Al subirlo, el eco suele durar más.',
    ],
    [
      'Tap Tempo',
      'Permite marcar el ritmo tocando un botón varias veces para que las repeticiones del eco coincidan con la música.',
    ],
    [
      'Insert|inserción',
      'Hace que el sonido pase por una herramienta y vuelva al mismo canal antes de seguir su recorrido.',
    ],
    [
      'Ruteo|ruta|rutas|PATCH|OUTPUT CH PATCH|asignación|ASSIGN',
      'Es elegir de dónde viene el sonido y a dónde va dentro de la consola.',
      'Podés hacer que el micrófono conectado en la entrada 3 aparezca en el canal 1.',
    ],
    [
      'OMNI OUT',
      'Son los conectores de salida de la parte trasera. Elegís qué mezcla manda cada uno hacia los parlantes u otros equipos.',
    ],
    [
      'Alimentación phantom|phantom|+48 V|+48V|48 V',
      'Es electricidad que la consola puede enviar por el cable para alimentar ciertos micrófonos.',
      'Antes de activarla, comprobá que tu equipo la admite y la necesita. Apagala antes de conectar o desconectar cables.',
    ],
    [
      'Polaridad|Ø',
      'Es el sentido en que empieza a moverse la onda de sonido. Al invertirla, lo que iba hacia arriba va hacia abajo.',
      'Con dos micrófonos sobre un mismo tambor, compará ambas posiciones y escuchá cuál conserva mejor el cuerpo.',
    ],
    [
      'XLR',
      'Es el conector redondo de tres contactos que suele usarse para micrófonos y parlantes profesionales.',
    ],
    [
      'TRS',
      'Es una clavija con tres partes metálicas separadas por dos anillos aislantes. La entrada combinada de la DM3 acepta la de 6,35 mm.',
    ],
    [
      'Dante',
      'Es una forma de enviar muchos canales de sonido por una red con cables como los de internet. No necesita internet para funcionar.',
      'Una sola conexión puede traer varios micrófonos desde el escenario hasta la mesa.',
    ],
    [
      'USB TO HOST',
      'Es la toma de atrás que conecta la consola a la computadora para grabar o reproducir varias pistas.',
    ],
    [
      'Interfaz de audio',
      'Es el equipo que permite pasar sonido entre micrófonos, instrumentos y una computadora. La DM3 puede cumplir esa función.',
    ],
    [
      'DAW|DAW Remote',
      'Una DAW es un programa de computadora para grabar, editar y mezclar sonidos. DAW Remote permite manejarlo desde la consola.',
    ],
    [
      'MIDI',
      'Son mensajes que dan instrucciones a instrumentos o programas.',
      'Una tecla puede enviar la orden de tocar una nota. El sonido lo produce el instrumento que recibe esa orden.',
    ],
    [
      'Frecuencia de muestreo',
      'Indica cuántas veces por segundo se mide el sonido para guardarlo como información digital.',
      'A 48 kHz se toman 48 000 medidas por segundo.',
    ],
    [
      'Word Clock|sincronización|sincronía|reloj',
      'Es la referencia de tiempo que siguen los equipos digitales para trabajar al mismo ritmo. Si no coinciden, pueden aparecer chasquidos.',
    ],
    [
      'GEQ|EQ gráfico|ecualizador gráfico',
      'Es un ecualizador con muchos controles, cada uno dedicado a una zona fija del sonido.',
      'Podés bajar una zona que hace retumbar un parlante de escenario.',
    ],
    [
      'RTA',
      'Es un gráfico que muestra en tiempo real qué zonas del sonido tienen más fuerza. Las barras altas no siempre indican un problema.',
    ],
    [
      '1-knob|1-knob EQ',
      'Es un modo en el que un solo mando cambia varios ajustes a la vez para simplificar la tarea.',
    ],
    [
      'Escena|escenas|SCENE',
      'Es una copia guardada de muchos ajustes de la consola. Podés recuperarla más tarde.',
      'Guardá una para cada grupo que toque en un festival.',
    ],
    ['Recall Safe', 'Protege los ajustes que elegís para que no cambien al recuperar una escena guardada.'],
    ['Fade Time', 'Es el tiempo que tardan los volúmenes en pasar de un ajuste guardado a otro.'],
    [
      'Preset|presets|QuickPro',
      'Es un conjunto de ajustes ya preparados para empezar a trabajar. Después podés adaptarlos a tu propio sonido.',
    ],
    [
      'Firmware',
      'Es el programa interno que hace funcionar la consola. Las funciones disponibles dependen de la versión instalada.',
    ],
    [
      'CH Link',
      'Permite que varios canales sigan juntos los cambios que elijas.',
      'Podés mover al mismo tiempo los dos lados de un teclado.',
    ],
    [
      'Mute Group|grupos de silencio',
      'Permite apagar varios canales con un solo botón, sin perder sus ajustes.',
    ],
    ['Automixer', 'Reparte automáticamente el volumen entre varios micrófonos según quién esté hablando.'],
    [
      'Caja directa',
      'Es un aparato que adapta el sonido de un instrumento para conectarlo a la mesa, por ejemplo a través de un cable largo.',
    ],
    [
      'Ruido de fondo',
      'Es lo que seguís escuchando cuando nadie canta ni toca, como un ventilador o un zumbido.',
    ],
    [
      'Mezcla|mezclar|mezclas',
      'Es juntar voces e instrumentos y elegir cuánto se escucha de cada uno.',
      'Si la guitarra tapa las palabras, probá bajarla un poco antes de subir la voz.',
    ],
    [
      'Pista|pistas',
      'Es una grabación que podés reproducir o ajustar por separado.',
      'En la demo, el bajo está en la pista 4. Al cambiar su ecualización, las otras 15 pistas mantienen sus ajustes.',
    ],
    [
      'Medidor|medidores|Meter',
      'Es la barra que sube y baja según la fuerza del sonido. Te permite comprobar si llega sonido y si está demasiado fuerte.',
    ],
    [
      'Punto de toma',
      'Es el lugar del recorrido donde la consola saca una copia del sonido.',
      'Si sacás la copia antes del control de volumen, bajar ese control no afecta la copia.',
    ],
    [
      'Parámetro|parámetros',
      'Es cualquier valor que podés ajustar, como el volumen de un micrófono o la duración de un eco.',
    ],
    [
      'Filtro|filtros',
      'Herramienta que deja pasar unos sonidos y reduce otros.',
      'Podés quitar una vibración profunda de un micrófono y conservar las palabras.',
    ],
    [
      'Envío a monitores',
      'Es la parte del sonido que mandás a los músicos para que puedan escucharse mientras tocan.',
    ],
    [
      'Bombo',
      'Es el tambor grande de la batería que se toca con un pedal. Suele marcar un golpe grave y profundo.',
    ],
    [
      'Caja|redoblante',
      'Tambor con una hilera de hilos metálicos tensados debajo. Al golpearlo, esos hilos vibran y producen el chasquido característico.',
    ],
    ['Parche', 'Superficie tensa del tambor que vibra cuando la golpeás.'],
    ['Baqueta', 'Palillo que usás para tocar los tambores y los platos.'],
    [
      'Rimshot',
      'Golpe que toca el borde rígido de la caja y el parche al mismo tiempo. Suena más penetrante que un golpe al centro.',
    ],
    ['Crash', 'Plato que produce un estallido brillante. Se suele usar para marcar un cambio de parte.'],
    ['Ride', 'Plato grande en el que se puede marcar el pulso con golpes definidos mientras sigue vibrando.'],
    ['Sizzle', 'Zumbido metálico que se suma a un plato cuando vibran remaches o una cadena sobre él.'],
    [
      'Stack',
      'Dos o más platos puestos uno encima del otro. Al rozarse, frenan la vibración y producen un golpe corto.',
    ],
    [
      'China',
      'Plato con el borde curvado hacia afuera. Tiene un sonido áspero que se usa para marcar acentos.',
    ],
    [
      'Tom|toms',
      'Es uno de los tambores de la batería que produce una nota redonda y resonante cuando lo golpeás.',
    ],
    [
      'Hi-hat',
      'Es el par de platos de batería que el músico abre y cierra con un pedal y golpea con la baqueta.',
    ],
    [
      'OH|Overheads',
      'Son los micrófonos que se colocan sobre la batería para captar el conjunto y los platos.',
    ],
    [
      'Pegada',
      'Es la sensación de fuerza en el instante en que empieza un golpe. Un tambor puede sonar fuerte pero tener poca pegada si pierde ese primer instante.',
    ],
    ['Cola', 'Es lo que seguís oyendo mientras el sonido se apaga después de tocar una nota o dar un golpe.'],
    [
      'Analógica|analógico',
      'Es una forma de llevar sonido mediante cambios continuos de electricidad, como los que viajan por un cable de micrófono.',
    ],
    [
      'Audio digital|señal digital',
      'Es sonido convertido en números para poder guardarlo, enviarlo o modificarlo en una consola o computadora.',
    ],
    [
      'Multicanal',
      'Permite trabajar con varios sonidos separados al mismo tiempo.',
      'Podés grabar la voz y la guitarra por separado para cambiar sus volúmenes después.',
    ],
    [
      'USB',
      'Es una conexión para pasar información entre equipos. En la DM3, el puerto superior acepta una memoria y el trasero se conecta a la computadora.',
    ],
    [
      'NETWORK|red de control|Ethernet',
      'Es la conexión de red que permite manejar la consola desde una computadora o una tablet. Ethernet es la conexión por cable.',
    ],
    [
      'Red redundante|modo redundante',
      'Usa dos caminos independientes para que el sonido pueda seguir llegando si falla uno de ellos.',
    ],
    [
      'Rack de escenario|rack',
      'Es una estructura para montar equipos. En el escenario puede contener una caja donde se conectan varios micrófonos para mandar las voces e instrumentos a la consola.',
    ],
    [
      'Calibración',
      'Es el proceso de ajustar un control para que su posición física coincida con el valor que indica la consola.',
    ],
    [
      'SETUP|BUS SETUP',
      'SETUP es el menú de configuración de la consola. En BUS SETUP elegís cómo se arman las mezclas que van a distintos destinos.',
    ],
    ['STORE', 'Guarda los ajustes actuales como una escena para que puedas volver a usarlos.'],
    [
      'RECALL',
      'Trae de vuelta los ajustes de una escena guardada. Antes de usarlo, comprobá qué escena vas a recuperar.',
    ],
    [
      'SAVE/LOAD|LOAD SELECT',
      'SAVE guarda datos en una memoria. LOAD los trae de vuelta. LOAD SELECT permite elegir qué parte querés recuperar.',
    ],
    [
      'RECORDER|RECORDER PATCH|PLAYBACK PATCH',
      'RECORDER es la grabadora. RECORDER PATCH permite elegir qué grabar y PLAYBACK PATCH permite elegir por dónde escuchar la grabación.',
    ],
    [
      'DM3 Editor|StageMix',
      'Son aplicaciones para manejar la consola. DM3 Editor se usa en la computadora y StageMix permite hacer ajustes desde un iPad.',
    ],
    [
      'CH VIEW',
      'Pantalla que reúne los ajustes principales de un canal para que puedas revisar qué pasa con ese sonido.',
    ],
    [
      'Library',
      'Es la biblioteca de la consola. Ahí podés encontrar y guardar ajustes para volver a usarlos.',
    ],
    [
      'Fader Assign|GEQ Fader Assign',
      'Permite usar los deslizadores físicos para subir o bajar distintas zonas del sonido en lugar del volumen de cada instrumento.',
    ],
    ['Loudness', 'Es un ajuste que resalta los sonidos profundos y los más agudos al mismo tiempo.'],
    [
      'Intensity',
      'Indica con cuánta fuerza se aplican los cambios de sonido que preparaste. Al bajarlo, el sonido se acerca al original.',
    ],
    ['Weight', 'Al mezclar varias personas que hablan, permite darle más o menos prioridad a un micrófono.'],
    [
      'MAINTENANCE',
      'Menú de mantenimiento de la consola. Algunas opciones pueden borrar ajustes, así que guardá una copia antes de hacer cambios.',
    ],
  ];

  const lookup = new Map();
  const lower = (text) => text.toLocaleLowerCase('es');
  const normalize = (text) =>
    lower(text)
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .trim();
  entries.forEach(([aliases], index) => {
    for (const alias of aliases.split('|')) lookup.set(lower(alias), index);
  });
  // Prefer whole phrases (e.g. "ganancia digital") over their individual words.
  const words = [...lookup.keys()]
    .sort((a, b) => b.length - a.length)
    .map((word) => word.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
  const matchTerms = new RegExp('(?<![\\p{L}\\p{N}_])(?:' + words.join('|') + ')(?![\\p{L}\\p{N}_])', 'giu');
  const skip = 'button,a,input,select,textarea,label,summary,svg,script,.rear,#source,.difference,output,h1';
  function annotate(node) {
    if (!node.parentElement || !node.isConnected || node.parentElement.closest(skip)) return;
    const text = node.nodeValue;
    const fragment = document.createDocumentFragment();
    let cursor = 0;
    for (const match of text.matchAll(matchTerms)) {
      const [word] = match;
      // Avoid the musical group sense of "banda" and ordinary uses of "medio".
      if (
        /^banda$/i.test(word) &&
        /(?:la |toda la )$/i.test(text.slice(0, match.index)) &&
        /^(?: completa| tocando|[.,]|$)/i.test(text.slice(match.index + word.length))
      )
        continue;
      if (cursor < match.index) fragment.append(text.slice(cursor, match.index));
      const term = document.createElement('button');
      term.type = 'button';
      term.className = 'term';
      term.dataset.term = lookup.get(lower(word));
      term.setAttribute('aria-label', 'Qué significa ' + word);
      term.setAttribute('aria-haspopup', 'dialog');
      term.textContent = word;
      fragment.append(term);
      cursor = match.index + word.length;
    }
    if (!cursor) return;
    if (cursor < text.length) fragment.append(text.slice(cursor));
    node.replaceWith(fragment);
  }
  function mark(root) {
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    const texts = [];
    while (walker.nextNode()) texts.push(walker.currentNode);
    texts.forEach(annotate);
  }
  function setText(el, text) {
    if (el.textContent === text) return;
    el.textContent = text;
    if (el.firstChild) annotate(el.firstChild);
  }

  const definition = document.getElementById('definition');
  const library = document.getElementById('library');
  const search = library.querySelector('input');
  let anchor;
  function position() {
    if (!definition.open || !anchor) return;
    if (!anchor.isConnected) {
      definition.close();
      return;
    }
    const box = anchor.getBoundingClientRect(),
      width = definition.offsetWidth,
      height = definition.offsetHeight;
    const maxLeft = document.documentElement.clientWidth - width - 12;
    const center = box.left + (box.width - width) / 2;
    const above = box.top - height - 9;
    const below = box.bottom + 9;
    const top = below + height > innerHeight - 12 && above >= 12 ? above : below;
    definition.style.left = Math.max(12, Math.min(maxLeft, center)) + 'px';
    definition.style.top = Math.max(12, Math.min(innerHeight - height - 12, top)) + 'px';
  }
  function explain(term) {
    const [aliases, description, example] = entries[term.dataset.term];
    anchor = term;
    definition.querySelector('h2').textContent = aliases.split('|')[0];
    definition.querySelector('p').textContent = description;
    definition.querySelector('.sample').hidden = !example;
    definition.querySelector('.example').textContent = example || '';
    definition.showModal();
    position();
  }
  function listTerms() {
    const query = normalize(search.value);
    const results = library.querySelector('.definitions');
    const priority = (aliases) =>
      normalize(aliases).split('|').includes(query) ? 0 : normalize(aliases).includes(query) ? 1 : 2;
    const hits = entries
      .map(([aliases, meaning], index) => ({ aliases, meaning, index, name: aliases.split('|')[0] }))
      .filter(({ aliases, meaning }) => normalize(aliases + ' ' + meaning).includes(query))
      .sort((a, b) => priority(a.aliases) - priority(b.aliases) || a.name.localeCompare(b.name, 'es'));
    library.querySelector('.count').textContent = hits.length === 1 ? '1 término' : hits.length + ' términos';
    results.replaceChildren();
    if (!hits.length) results.textContent = 'Probá con otra palabra, como «fader», «ganancia» o «Hz».';
    for (const { name, index, aliases } of hits) {
      const link = document.createElement('button');
      link.type = 'button';
      link.dataset.term = index;
      link.setAttribute('aria-haspopup', 'dialog');
      const alt = aliases
        .split('|')
        .slice(1)
        .find((a) => a !== name && (query ? normalize(a).includes(query) : /^[A-Z0-9 ]+$/.test(a)));
      link.textContent = name + (alt ? ' · ' + alt : '');
      results.append(link);
    }
    results.scrollTop = 0;
  }
  function openLibrary() {
    search.value = '';
    listTerms();
    library.showModal();
    search.focus({ preventScroll: true });
  }
  for (const dialog of [definition, library]) {
    dialog.querySelector('.close').onclick = () => dialog.close();
    dialog.addEventListener('click', (event) => {
      if (event.target !== dialog) return;
      const r = dialog.getBoundingClientRect();
      if (
        event.clientX < r.left ||
        event.clientX > r.right ||
        event.clientY < r.top ||
        event.clientY > r.bottom
      )
        dialog.close();
    });
  }
  document.addEventListener('click', (e) => {
    const term = e.target.closest('[data-term]');
    if (term) explain(term);
    else if (e.target.closest('[data-library]')) openLibrary();
  });
  search.oninput = listTerms;
  window.addEventListener('resize', position);
  window.addEventListener('scroll', position, { passive: true });
  definition.onclose = () => {
    anchor = null;
  };
  return { mark, setText };
})();
