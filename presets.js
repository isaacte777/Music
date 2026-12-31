const presets = {
  'Bajo eléctrico': {
    Cálido: [35, 85, 250, 1800, 6500, 3, -3, 1, -2],
    Slap: [35, 90, 450, 2500, 7000, 4, -4, 2, 4],
    Definido: [40, 80, 300, 1500, 5000, 2, -3, 4, 2],
  },
  Voz: { Natural: [85, 150, 300, 3000, 10000, 0, -3, 3, 2] },
  'Guitarra acústica': { Brillante: [85, 150, 250, 3000, 9000, 0, -3, 2, 3] },
  'Guitarra eléctrica': { Definida: [80, 150, 300, 1800, 6500, 0, -2, 3, -2] },
  Bombo: { Potente: [30, 65, 300, 3500, 9000, 4, -5, 3, -2] },
  Caja: { Pegada: [90, 180, 600, 3500, 9000, 3, -3, 3, 2] },
  'Toms agudos': { Redondos: [50, 95, 400, 3200, 8000, 2, -2, 2, 0] },
  'Toms graves': { Profundos: [30, 60, 300, 2800, 7500, 1, -2, 2, 0] },
  'Hi-hat': { Suave: [220, 400, 1200, 5000, 10000, -1, 0, -2, 1] },
  'Crash y ride': { Natural: [160, 350, 1000, 4200, 10500, -1, 0, -1, 1] },
  Teclado: { Natural: [50, 120, 300, 2500, 9000, 0, -2, 1, 1] },
};
const problems = {
  'Bajo eléctrico': [
    ['Falta profundidad', 1, 80, 3],
    ['Turbio', 2, 250, -3],
    ['No se distingue', 3, 1500, 3],
    ['Falta brillo slap', 4, 6500, 3],
    ['Vibraciones', 0, 35, 0],
  ],
  Voz: [
    ['Apagada', 3, 3500, 3],
    ['Encerrada', 2, 300, -3],
    ['Chillona', 3, 4000, -3],
    ['Exceso de eses', 4, 7500, -3],
    ['Golpes de micrófono', 0, 100, 0],
  ],
  'Guitarra acústica': [
    ['Retumba', 1, 180, -3],
    ['Turbia', 2, 350, -3],
    ['Falta definición', 3, 3000, 3],
    ['Falta brillo', 4, 9000, 2],
  ],
  'Guitarra eléctrica': [
    ['Delgada', 1, 180, 2],
    ['Turbia', 2, 350, -3],
    ['No se distingue', 3, 1800, 3],
    ['Áspera', 3, 4500, -3],
  ],
  Bombo: [
    ['Falta potencia', 1, 65, 3],
    ['Cartón', 2, 350, -4],
    ['Falta pegada', 3, 4000, 3],
  ],
  Caja: [
    ['Falta cuerpo', 1, 180, 3],
    ['Cartón', 2, 600, -3],
    ['Falta ataque', 3, 3500, 3],
  ],
  'Toms agudos': [
    ['Falta cuerpo', 1, 95, 2],
    ['Suena a cartón', 2, 400, -2],
    ['No se entiende el golpe', 3, 3200, 2],
  ],
  'Toms graves': [
    ['Falta profundidad', 1, 60, 2],
    ['Retumba demasiado', 1, 65, -2],
    ['Falta ataque', 3, 2800, 2],
  ],
  'Hi-hat': [
    ['Suena punzante', 3, 5000, -2],
    ['Falta brillo', 4, 10000, 2],
    ['Se cuelan graves', 0, 220, 0],
  ],
  'Crash y ride': [
    ['Golpe agresivo', 3, 4200, -2],
    ['Cola apagada', 4, 10500, 2],
    ['Sobra sonido metálico', 2, 1100, -2],
  ],
  Teclado: [
    ['Compite con bajo', 1, 100, -3],
    ['Turbio', 2, 300, -3],
    ['Falta claridad', 3, 2500, 2],
    ['Falta brillo', 4, 9000, 2],
  ],
};
