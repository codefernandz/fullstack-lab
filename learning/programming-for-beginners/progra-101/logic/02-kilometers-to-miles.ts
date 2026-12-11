// ==========================================================================================================
// Ejercicio 2: Kilómetros a Millas
// ==========================================================================================================
// Objetivo: Convertir de kilómetros a millas (1 kilómetro = 0.62 millas).
// Ejemplo esperado: 10 kilómetros = 6.2 millas (6.21 millas usando el factor exacto 0.621371)
// ----------------------------------------------------------------------------------------------------------
// [1] Definición de constantes y datos de entrada
// [2] Cálculo de conversión y salida de resultados
// [3] Nota técnica: Declarar el factor de conversión en una constante facilita ajustar su precisión decimal
// ==========================================================================================================

// ==========================================================================================================
// [1] Definición de constantes y datos de entrada
// ==========================================================================================================

// Factor de conversión definido en el enunciado para pasar de kilómetros a millas
const KM_TO_MILES_FACTOR: number = 0.62;

// Distancia inicial en kilómetros a convertir
const kilometers: number = 10;

console.log('[1] DATOS DE ENTRADA Y EQUIVALENCIA\n');
console.log(`📌 Distancia inicial registrada: ${kilometers} kilómetros`);
console.log(`🔑 Factor de conversión aplicado: ${KM_TO_MILES_FACTOR}`);

// ==========================================================================================================
// [2] Cálculo de conversión y salida de resultados
// ==========================================================================================================

// Multiplicación directa de la distancia por el factor de equivalencia
const miles: number = kilometers * KM_TO_MILES_FACTOR;

console.log('\n\n[2] RESULTADO DE LA CONVERSIÓN\n');
console.log(`✅ ${kilometers} kilómetros = ${miles} millas`);
