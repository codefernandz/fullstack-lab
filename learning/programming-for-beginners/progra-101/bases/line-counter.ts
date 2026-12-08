// ==========================================================================================================
// 📋 Ejemplo de Uso: Control de Flujo e Incremento de Líneas en TypeScript
// ==========================================================================================================
// [1] Define una función con estado externo para imprimir e incrementar un contador global
// [2] Implementa una función pura con tipado estricto y valores por defecto (Buena práctica)
// [3] Combina la función pura con un procedimiento envoltorio para evitar código repetitivo
// [4] Nota técnica: Separar el cálculo puro de la impresión facilita probar y escalar el código
// ==========================================================================================================

console.log('Hello, World!');

// ==========================================================================================================
// [1] Función con Estado Externo (Impura)
// ==========================================================================================================

// Variable de estado global que persiste el conteo entre llamadas
let numberOfLines: number = 1;

// Función que imprime el valor actual en consola y posteriormente lo incrementa
function printAndIncreaseLine(): void {
  console.log(`Line number: ${numberOfLines}`);
  numberOfLines++;
}

// Ejecución secuencial de la función con estado compartido
printAndIncreaseLine(); // Line number: 1
printAndIncreaseLine(); // Line number: 2
printAndIncreaseLine(); // Line number: 3
printAndIncreaseLine(); // Line number: 4

// ==========================================================================================================
// [2] Función Pura con Tipado en TypeScript (Buena Práctica)
// ==========================================================================================================

// Variable local inicializada para controlar el flujo de forma explícita
let currentLine: number = 0;

// Función pura: recibe un número (0 por defecto) y retorna el siguiente sin mutar el exterior
function getNextLineNumber(line: number = 0): number {
  return line + 1;
}

// Asignación explícita del resultado devuelto e impresión controlada
currentLine = getNextLineNumber(currentLine);
console.log(`Line number: ${currentLine}`); // Line number: 1

currentLine = getNextLineNumber(currentLine);
console.log(`Line number: ${currentLine}`); // Line number: 2

// ==========================================================================================================
// [3] Composición: Función Envoltorio usando la Función Pura
// ==========================================================================================================

// Variable de estado para el bloque de ejecución automatizada
let currentLineNew: number = 0;

// Procedimiento envoltorio: delega el cálculo a la función pura y gestiona la salida en consola
function printLineNumber(): void {
  currentLineNew = getNextLineNumber(currentLineNew);
  console.log(`Line number: ${currentLineNew}`);
}

// Ejecución limpia sin repetir asignaciones ni llamadas a console.log
printLineNumber(); // Line number: 1
printLineNumber(); // Line number: 2
printLineNumber(); // Line number: 3
printLineNumber(); // Line number: 4
