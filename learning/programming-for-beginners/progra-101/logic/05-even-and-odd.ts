// ==========================================================================================================
// Ejercicio 5: Números pares e impares
// ==========================================================================================================
// Objetivo: Recorrer el arreglo con un ciclo FOR e imprimir si cada número es par o impar.
// Arreglo base: [1, 6, 8, 4, 2, 7, 10, 3, 5]
// Tip: Usar el operador módulo (%) para evaluar el residuo de la división entre 2.
// ----------------------------------------------------------------------------------------------------------
// [1] Definición del arreglo de entrada
// [2] Evaluación de paridad mediante ciclo FOR y operador módulo
// [3] Nota técnica: Usar igualdad estricta (===) evita conversiones implícitas de tipo al evaluar el residuo
// ==========================================================================================================

// ==========================================================================================================
// [1] Definición del arreglo de entrada
// ==========================================================================================================

// Colección numérica inmutable a evaluar
const numbers: number[] = [1, 6, 8, 4, 2, 7, 10, 3, 5];

console.log('[1] INSPECCIÓN DEL ARREGLO INICIAL\n');
console.log('📌 Elementos registrados:', numbers);
console.log('🔢 Total de elementos:', numbers.length);

// ==========================================================================================================
// [2] Evaluación de paridad mediante ciclo FOR y operador módulo
// ==========================================================================================================

console.log('\n\n[2] CLASIFICACIÓN DE NÚMEROS PARES E IMPARES\n');

// Recorremos cada posición del arreglo desde el índice 0 hasta el final
for (let i: number = 0; i < numbers.length; i++) {
  // Extraemos el elemento actual en una constante local para mayor legibilidad
  const currentNumber: number = numbers[i];

  // Si el residuo de dividir entre 2 es exactamente 0, el número es par
  if (currentNumber % 2 === 0) {
    console.log(`✅ ${currentNumber} es un número par`);
  } else {
    console.log(`📌 ${currentNumber} es un número impar`);
  }
}
