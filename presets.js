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
  Teclado: [
    ['Compite con bajo', 1, 100, -3],
    ['Turbio', 2, 300, -3],
    ['Falta claridad', 3, 2500, 2],
    ['Falta brillo', 4, 9000, 2],
  ],
};
