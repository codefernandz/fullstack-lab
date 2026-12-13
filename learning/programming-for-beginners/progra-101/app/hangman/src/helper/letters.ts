// ==========================================================================================================
// Alfabeto del Ahorcado: Constante de Letras Disponibles para el Teclado
// ==========================================================================================================
// [1] Define y exporta el arreglo inmutable 'letters' con los caracteres del alfabeto español
// [2] Nota técnica: Usar 'readonly string[]' garantiza en tiempo de compilación que el arreglo no será mutado
// ==========================================================================================================

// ==========================================================================================================
// [1] Definición del Alfabeto Disponible
// ==========================================================================================================

// Colección ordenada en mayúsculas (A-Z incluyendo 'Ñ') utilizada para renderizar los botones del teclado
export const letters: readonly string[] = [
  'A',
  'B',
  'C',
  'D',
  'E',
  'F',
  'G',
  'H',
  'I',
  'J',
  'K',
  'L',
  'M',
  'N',
  'Ñ',
  'O',
  'P',
  'Q',
  'R',
  'S',
  'T',
  'U',
  'V',
  'W',
  'X',
  'Y',
  'Z',
];
