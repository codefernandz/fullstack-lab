// ==========================================================================================================
// Ciclo For y Control de Flujo en TypeScript (continue, break y Tablas de Multiplicar)
// ==========================================================================================================
// [1] Encapsula el control de flujo ('continue' y 'break') en una función con parámetros configurables
// [2] Implementa un generador dinámico de tablas de multiplicar encapsulado en una función tipada
// [3] Genera tablas de multiplicar de forma pura retornando un arreglo formateado (Buena práctica)
// [4] Nota técnica: Usa 'for' cuando conozcas de antemano el número exacto de iteraciones a realizar
// ==========================================================================================================

// ==========================================================================================================
// [1] Control de Flujo en Ciclo For (continue y break)
// ==========================================================================================================

// Función que itera hasta un límite permitiendo saltar un número específico y detenerse en otro
function runControlledLoop(maxIterations: number, skipNumber: number, stopNumber: number): void {
  for (let i: number = 0; i <= maxIterations; i++) {
    // 'continue' salta la iteración actual y pasa directamente a la siguiente
    if (i === skipNumber) continue;

    // 'break' finaliza el ciclo por completo al alcanzar el número de parada
    if (i === stopNumber) break;

    console.log(`🔢 Valor de i: ${i}`);
  }

  console.log('🏁 Fin de la ejecución del ciclo controlado');
}

console.log('[1] CONTROL DE FLUJO EN CICLO FOR (CONTINUE Y BREAK)\n');
// Ejecución: cuenta hasta 10, salta el 2 y se detiene al llegar al 5 (Imprime: 0, 1, 3, 4)
runControlledLoop(10, 2, 5);

// ==========================================================================================================
// [2] Tabla de Multiplicar (Procedimiento Directo en Consola)
// ==========================================================================================================

// Función con parámetros por defecto (base = 2, limit = 10) que imprime la tabla directamente
function printMultiplicationTable(base: number = 2, limit: number = 10): void {
  // Validación defensiva para evitar límites negativos
  if (limit < 0) {
    console.log('⚠️ Error: El límite debe ser un número positivo 🚫');
    return;
  }

  console.log(`\n✖️ Tabla del ${base} (hasta ${limit}):`);

  for (let i: number = 1; i <= limit; i++) {
    console.log(`📌 ${base} x ${i} = ${base * i}`);
  }
}

console.log('\n\n[2] TABLA DE MULTIPLICAR (PROCEDIMIENTO DIRECTO)\n');
printMultiplicationTable(); // Usa valores por defecto (tabla del 2 hasta el 10)
printMultiplicationTable(5, 5); // Tabla del 5 hasta el 5

// ==========================================================================================================
// [3] Refactorización Profesional: Función Pura (Retorna Arreglo en lugar de Imprimir)
// ==========================================================================================================

// Separa la generación de datos de la visualización (más fácil de reutilizar en web, APIs o tests)
function buildMultiplicationTable(base: number, limit: number = 10): string[] {
  const tableRows: string[] = [];

  for (let i: number = 1; i <= limit; i++) {
    tableRows.push(`${base} x ${i} = ${base * i}`);
  }

  return tableRows;
}

console.log('\n\n[3] TABLA DE MULTIPLICAR PURA (RETORNO DE ARREGLO)\n');
const tableOfSeven: string[] = buildMultiplicationTable(7, 5);
console.log('✅ Tabla pura generada como arreglo:', tableOfSeven);
