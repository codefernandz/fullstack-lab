// ==========================================================================================================
// Ejercicio 6: Tabla de multiplicar (Matriz 5x5)
// ==========================================================================================================
// Objetivo: Realizar un algoritmo que imprima en consola una tabla de multiplicar de 5x5.
// Salida esperada:
//   1   2   3   4   5
//   2   4   6   8   10
//   3   6   9   12  15
//   4   8   12  16  20
//   5   10  15  20  25
// ----------------------------------------------------------------------------------------------------------
// [1] Configuración de dimensiones de la matriz
// [2] Construcción e impresión de la tabla mediante ciclos FOR anidados
// [3] Nota técnica: Reiniciar el acumulador de línea dentro del ciclo exterior evita concatenar filas previas
// ==========================================================================================================

// ==========================================================================================================
// [1] Configuración de dimensiones de la matriz
// ==========================================================================================================

// Límites máximos de filas y columnas para construir la cuadrícula
const MAX_ROWS: number = 5;
const MAX_COLS: number = 5;

console.log('[1] CONFIGURACIÓN DE LA MATRIZ\n');
console.log(`📌 Dimensiones definidas: ${MAX_ROWS} filas x ${MAX_COLS} columnas`);

// ==========================================================================================================
// [2] Construcción e impresión de la tabla mediante ciclos FOR anidados
// ==========================================================================================================

console.log('\n\n[2] TABLA DE MULTIPLICAR GENERADA\n');

// Ciclo exterior que controla el recorrido horizontal (fila por fila)
for (let row: number = 1; row <= MAX_ROWS; row++) {
  // Acumulador de texto que se reinicia en cada nueva fila
  let line: string = '';

  // Ciclo interior que calcula y concatena cada columna de la fila actual
  for (let col: number = 1; col <= MAX_COLS; col++) {
    const result: number = row * col;
    line += `${result}\t`;
  }

  // Imprime la fila completa una vez procesadas todas sus columnas
  console.log(line);
}
