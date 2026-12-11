// ==========================================================================================================
// Ejercicio 4: Número mayor de un arreglo
// ==========================================================================================================
// Objetivo: Recorrer todo el arreglo con un ciclo FOR y determinar cuál es el número mayor.
// Arreglo base: [1, 6, 8, 4, 2, 7, 10, 3, 5]
// ----------------------------------------------------------------------------------------------------------
// [1] Definición del arreglo de entrada e inicialización
// [2] Búsqueda iterativa del número mayor con ciclo FOR
// [3] Nota técnica: Inicializar maxNumber con numbers evita fallos si el arreglo solo contiene negativos
// ==========================================================================================================

// ==========================================================================================================
// [1] Definición del arreglo de entrada e inicialización
// ==========================================================================================================

// Colección numérica inmutable sobre la cual se realizará la búsqueda
const numbers: number[] = [1, 6, 8, 4, 2, 7, 10, 3, 5];

// Se toma el primer elemento como referencia inicial para evitar comparaciones innecesarias
let maxNumber: number = numbers[0];

console.log('[1] INSPECCIÓN DEL ARREGLO INICIAL\n');
console.log('📌 Elementos registrados:', numbers);
console.log('🔢 Total de elementos:', numbers.length);

// ==========================================================================================================
// [2] Búsqueda iterativa del número mayor con ciclo FOR
// ==========================================================================================================

// Recorremos desde el índice 1 ya que el índice 0 fue asignado como referencia inicial
for (let i: number = 1; i < numbers.length; i++) {
  // Si el elemento actual supera al máximo almacenado, actualizamos el valor de referencia
  if (numbers[i] > maxNumber) {
    maxNumber = numbers[i];
  }
}

console.log('\n\n[2] RESULTADO DE LA BÚSQUEDA\n');
console.log(`✅ Número mayor encontrado: ${maxNumber}`);
