// ==========================================================================================================
// Ejercicio 7: Función max(a, b, c)
// ==========================================================================================================
// Objetivo: Crear una función llamada `max` que reciba 3 argumentos numéricos (a, b, c), determine cuál es
//           el mayor y lo retorne.
// Ejemplo esperado:
//   let maxValue = max(5, 2, 6);
//   console.log(maxValue); // 6
// ----------------------------------------------------------------------------------------------------------
// [1] Definición de la función pura max con tipado estricto
// [2] Ejecución de pruebas y validación de resultados
// [3] Nota técnica: Usar >= en lugar de > evita fallos o retornos inesperados cuando existen números empatados
// ==========================================================================================================

// ==========================================================================================================
// [1] Definición de la función pura max con tipado estricto
// ==========================================================================================================

// Compara tres valores numéricos y garantiza siempre el retorno de un tipo number
function max(a: number, b: number, c: number): number {
  if (a >= b && a >= c) {
    return a;
  }

  if (b >= a && b >= c) {
    return b;
  }

  return c;
}

// ==========================================================================================================
// [2] Ejecución de pruebas y validación de resultados
// ==========================================================================================================

// Valores de prueba definidos en el enunciado
const firstValue: number = 5;
const secondValue: number = 2;
const thirdValue: number = 6;

// Invocación de la función pura
const maxValue: number = max(firstValue, secondValue, thirdValue);

console.log('[1] DATOS DE ENTRADA EVALUADOS\n');
console.log(`📌 Números recibidos: (${firstValue}, ${secondValue}, ${thirdValue})`);

console.log('\n\n[2] RESULTADO DE LA FUNCIÓN MAX\n');
console.log(`✅ El número mayor es: ${maxValue}`);
