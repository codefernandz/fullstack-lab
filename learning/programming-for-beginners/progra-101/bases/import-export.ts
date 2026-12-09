// ==========================================================================================================
// Importación y Exportación de Módulos en TypeScript (Consumo de Helpers)
// ==========================================================================================================
// [1] Importa funciones nombradas (Named Imports) desde el módulo externo './math-helpers'
// [2] Ejecuta las operaciones aritméticas y presenta los resultados estructurados en consola
// [3] Maneja excepciones de forma segura mediante 'try / catch' al probar una división por cero
// [4] Nota técnica: Las importaciones nombradas permiten 'Tree Shaking' (empaquetar solo lo que usas)
// ==========================================================================================================

import {
  addTwoNumbers,
  divideTwoNumbers,
  multiplyTwoNumbers,
  subtractTwoNumbers,
} from './math-helpers';

// ==========================================================================================================
// [1] Definición de Operandos de Prueba
// ==========================================================================================================

const num1: number = 2;
const num2: number = 4;

// ==========================================================================================================
// [2] Ejecución de Operaciones Importadas
// ==========================================================================================================

const totalSum: number = addTwoNumbers(num1, num2);
const totalSubtract: number = subtractTwoNumbers(num1, num2);
const totalMultiply: number = multiplyTwoNumbers(num1, num2);
const totalDivide: number = divideTwoNumbers(num1, num2);

// Impresión agrupada en tabla/objeto para una lectura limpia en consola
console.log(`--- Resultados con num1 = ${num1} y num2 = ${num2} ---`);
console.log({
  totalSum, // 6
  totalSubtract, // -2
  totalMultiply, // 8
  totalDivide, // 0.5
});

// ==========================================================================================================
// [3] Manejo de Errores (Prueba de Cláusula de Guarda en División)
// ==========================================================================================================

// Captura controlada del error lanzado por 'divideTwoNumbers' cuando el divisor es 0
try {
  console.log('\nProbando división entre cero...');
  divideTwoNumbers(10, 0);
} catch (error) {
  if (error instanceof Error) {
    console.log(`Error capturado correctamente: ${error.message} 🛡️`);
  }
}
