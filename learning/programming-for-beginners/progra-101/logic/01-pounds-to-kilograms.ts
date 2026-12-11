// ==========================================================================================================
// Ejercicio 1: Libras a Kilogramos
// ==========================================================================================================
// Objetivo: Convertir de Libras a Kilogramos (1 libra = 0.453592 kilogramos).
// Ejemplo esperado: 150 libras = 68.0388 kilogramos
// ----------------------------------------------------------------------------------------------------------
// [1] Definición de constantes y datos de entrada
// [2] Cálculo de conversión y salida de resultados
// [3] Nota técnica: Usar constantes para factores de conversión evita números mágicos y facilita el mantenimiento
// ==========================================================================================================

// ==========================================================================================================
// [1] Definición de constantes y datos de entrada
// ==========================================================================================================

// Factor estándar de conversión internacional de libras a kilogramos
const POUNDS_TO_KG_FACTOR: number = 0.453592;

// Valor inicial en libras a convertir
const pounds: number = 150;

console.log('[1] DATOS DE ENTRADA Y EQUIVALENCIA\n');
console.log(`📌 Peso inicial registrado: ${pounds} libras`);
console.log(`🔑 Factor de conversión aplicado: ${POUNDS_TO_KG_FACTOR}`);

// ==========================================================================================================
// [2] Cálculo de conversión y salida de resultados
// ==========================================================================================================

// Multiplicación directa aplicando el factor de equivalencia con tipado estricto
const kilograms: number = pounds * POUNDS_TO_KG_FACTOR;

console.log('\n\n[2] RESULTADO DE LA CONVERSIÓN\n');
console.log(`✅ ${pounds} libras = ${kilograms} kilogramos`);
