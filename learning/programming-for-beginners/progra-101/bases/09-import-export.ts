// ==========================================================================================================
// Importación y Exportación de Módulos en TypeScript (Consumo de Helpers)
// ==========================================================================================================
// [1] Importa funciones nombradas (Named Imports) desde el módulo externo './math-helpers'
// [2] Define operandos de prueba e inspecciona los valores iniciales en consola
// [3] Ejecuta las operaciones aritméticas y presenta los resultados estructurados
// [4] Maneja excepciones de forma segura mediante 'try / catch' al probar una división por cero
// [5] Nota técnica: Las importaciones nombradas permiten 'Tree Shaking' (empaquetar solo lo que usas)
// ==========================================================================================================

import { addTwoNumbers, divideTwoNumbers, multiplyTwoNumbers, subtractTwoNumbers } from './08-math-helpers';

// ==========================================================================================================
// [1] Definición de Operandos de Prueba
// ==========================================================================================================

const num1: number = 2;
const num2: number = 4;

console.log('[1] DEFINICIÓN DE OPERANDOS DE PRUEBA\n');
console.log(`🔢 Valores iniciales: num1 = ${num1} | num2 = ${num2}`);

// ==========================================================================================================
// [2] Ejecución de Operaciones Importadas
// ==========================================================================================================

const totalSum: number = addTwoNumbers(num1, num2);
const totalSubtract: number = subtractTwoNumbers(num1, num2);
const totalMultiply: number = multiplyTwoNumbers(num1, num2);
const totalDivide: number = divideTwoNumbers(num1, num2);

console.log('\n\n[2] RESULTADOS DE OPERACIONES ARITMÉTICAS\n');
console.log(`➕ Suma (${num1} + ${num2}): ${totalSum}`);
console.log(`➖ Resta (${num1} - ${num2}): ${totalSubtract}`);
console.log(`✖️ Multiplicación (${num1} * ${num2}): ${totalMultiply}`);
console.log(`➗ División (${num1} / ${num2}): ${totalDivide}`);
console.log('\n✅ Resumen estructurado:', { totalSum, totalSubtract, totalMultiply, totalDivide });

// ==========================================================================================================
// [3] Manejo de Errores (Prueba de Cláusula de Guarda en División)
// ==========================================================================================================

console.log('\n\n[3] MANEJO DE ERRORES Y CLÁUSULA DE GUARDA (TRY / CATCH)\n');

// Captura controlada del error lanzado por 'divideTwoNumbers' cuando el divisor es 0
try {
  console.log('🧪 Probando división entre cero (10 / 0)...');
  divideTwoNumbers(10, 0);
} catch (error) {
  if (error instanceof Error) {
    console.log(`🛡️ Error capturado correctamente: ⚠️ ${error.message}`);
  }
}
