// ==========================================================================================================
// Ejercicio 3: Área de un triángulo rectángulo
// ==========================================================================================================
// Objetivo: Calcular el área de un triángulo rectángulo.
// Datos iniciales: Base = 10 | Altura = 5
// ----------------------------------------------------------------------------------------------------------
// [1] Definición de dimensiones geométricas
// [2] Cálculo del área y salida de resultados
// [3] Nota técnica: Usar paréntesis en (base * height) / 2 garantiza la precedencia exacta de operadores
// ==========================================================================================================

// ==========================================================================================================
// [1] Definición de dimensiones geométricas
// ==========================================================================================================

// Dimensiones base del triángulo rectángulo con tipado estricto
const base: number = 10;
const height: number = 5;

console.log('[1] DIMENSIONES DEL TRIÁNGULO RECTÁNGULO\n');
console.log(`📌 Base registrada: ${base}`);
console.log(`📌 Altura registrada: ${height}`);

// ==========================================================================================================
// [2] Cálculo del área y salida de resultados
// ==========================================================================================================

// Aplicación de la fórmula geométrica estándar del área de un triángulo
const area: number = (base * height) / 2;

console.log('\n\n[2] RESULTADO DEL CÁLCULO\n');
console.log(`✅ Área del triángulo rectángulo: ${area}`);
