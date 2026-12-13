// ==========================================================================================================
// Generador de Palabras Aleatorias para el Juego del Ahorcado
// ==========================================================================================================
// [1] Define el banco inmutable de palabras clave tecnológicas en mayúsculas
// [2] Exporta la función 'getRandomWord' con tipado estricto para seleccionar un elemento al azar
// [3] Nota técnica: 'Math.floor(Math.random() * length)' garantiza un índice entero válido entre 0 y length - 1
// ==========================================================================================================

// ==========================================================================================================
// [1] Banco de Palabras Disponibles
// ==========================================================================================================

// Colección inmutable en mayúsculas para coincidir exactamente con los caracteres del teclado
const words: readonly string[] = [
  'COMPUTADORA',
  'IPHONE',
  'TYPESCRIPT',
  'JAVASCRIPT',
  'NODEJS',
  'JWT',
  'BCRYPT',
  'REACT',
];

// ==========================================================================================================
// [2] Selección Aleatoria de Palabra
// ==========================================================================================================

// Calcula un índice aleatorio dentro del rango del arreglo y retorna la palabra correspondiente
export const getRandomWord = (): string => {
  const randomIndex: number = Math.floor(Math.random() * words.length);
  return words[randomIndex];
};
