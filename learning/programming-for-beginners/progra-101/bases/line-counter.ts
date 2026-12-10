// ==========================================================================================================
// Control de Flujo e Incremento de Líneas en TypeScript
// ==========================================================================================================
// [1] Define una función con estado externo para imprimir e incrementar un contador global
// [2] Implementa una función pura con tipado estricto y valores por defecto (Buena práctica)
// [3] Combina la función pura con un procedimiento envoltorio para evitar código repetitivo
// [4] Encapsula el estado privado mediante un Closure para eliminar variables globales sueltas
// [5] Nota técnica: Separar el cálculo puro de la gestión de estado facilita escalar y probar el código
// ==========================================================================================================

console.log('👋 ¡Hola, Mundo!\n');

// ==========================================================================================================
// [1] Función con Estado Externo (Impura)
// ==========================================================================================================

// Variable de estado global que persiste el conteo entre llamadas
let numberOfLines: number = 1;

// Función que imprime el valor actual en consola y posteriormente lo incrementa
function printAndIncreaseLine(): void {
  console.log(`📌 Número de línea: ${numberOfLines}`);
  numberOfLines++;
}

console.log('[1] FUNCIÓN CON ESTADO EXTERNO (IMPURA)\n');
// Ejecución secuencial de la función con estado compartido
printAndIncreaseLine(); // 📌 Número de línea: 1
printAndIncreaseLine(); // 📌 Número de línea: 2
printAndIncreaseLine(); // 📌 Número de línea: 3
printAndIncreaseLine(); // 📌 Número de línea: 4

// ==========================================================================================================
// [2] Función Pura con Tipado en TypeScript (Buena Práctica)
// ==========================================================================================================

// Variable local inicializada para controlar el flujo de forma explícita
let currentLine: number = 0;

// Función pura: recibe un número (0 por defecto) y retorna el siguiente sin mutar el exterior
function getNextLineNumber(line: number = 0): number {
  return line + 1;
}

console.log('\n\n[2] FUNCIÓN PURA CON TIPADO ESTRICTO (BUENA PRÁCTICA)\n');
// Asignación explícita del resultado devuelto e impresión controlada
currentLine = getNextLineNumber(currentLine);
console.log(`✅ Número de línea: ${currentLine}`); // ✅ Número de línea: 1

currentLine = getNextLineNumber(currentLine);
console.log(`✅ Número de línea: ${currentLine}`); // ✅ Número de línea: 2

// ==========================================================================================================
// [3] Composición: Función Envoltorio usando la Función Pura
// ==========================================================================================================

// Variable de estado para el bloque de ejecución automatizada
let currentLineNew: number = 0;

// Procedimiento envoltorio: delega el cálculo a la función pura y gestiona la salida en consola
function printLineNumber(): void {
  currentLineNew = getNextLineNumber(currentLineNew);
  console.log(`🔄 Número de línea: ${currentLineNew}`);
}

console.log('\n\n[3] COMPOSICIÓN: FUNCIÓN ENVOLTORIO USANDO LA FUNCIÓN PURA\n');
// Ejecución limpia sin repetir asignaciones ni llamadas a console.log
printLineNumber(); // 🔄 Número de línea: 1
printLineNumber(); // 🔄 Número de línea: 2
printLineNumber(); // 🔄 Número de línea: 3
printLineNumber(); // 🔄 Número de línea: 4

// ==========================================================================================================
// [4] Nivel Intermedio: Closure (Estado Encapsulado sin Variables Globales)
// ==========================================================================================================

// Fábrica de contadores: crea un ámbito privado para 'line' que nadie desde afuera puede alterar
function createLinePrinter(initialLine: number = 0): () => void {
  let line: number = initialLine;

  // Retorna una función flecha que "recuerda" la variable 'line' de su entorno creador
  return (): void => {
    line = getNextLineNumber(line);
    console.log(`🔒 Número de línea (privada): ${line}`);
  };
}

console.log('\n\n[4] CLOSURE (ESTADO ENCAPSULADO SIN VARIABLES GLOBALES)\n');
// Instanciamos nuestro impresor con su propia memoria interna aislada
const printPrivateLine = createLinePrinter();

printPrivateLine(); // 🔒 Número de línea (privada): 1
printPrivateLine(); // 🔒 Número de línea (privada): 2
printPrivateLine(); // 🔒 Número de línea (privada): 3
printPrivateLine(); // 🔒 Número de línea (privada): 4
