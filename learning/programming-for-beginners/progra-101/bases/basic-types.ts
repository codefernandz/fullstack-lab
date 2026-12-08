// ==========================================================================================================
// 📋 Ejemplo de Uso: Tipos de Datos Primitivos en TypeScript (String, Number y Boolean)
// ==========================================================================================================
// [1] Declara cadenas de texto (string) y realiza concatenación mediante Template Literals
// [2] Ejecuta operaciones aritméticas básicas utilizando variables numéricas tipadas
// [3] Manipula valores booleanos y aplica el operador lógico de negación (!)
// [4] Nota técnica: Usa 'const' por defecto y reserva 'let' solo para variables que cambiarán de valor
// ==========================================================================================================

// ==========================================================================================================
// [1] Cadenas de Texto (Strings)
// ==========================================================================================================

// Declaración de constantes con tipado explícito de tipo string
const firstName: string = 'Luis';
const lastName: string = 'Fernandez';

console.log(firstName, lastName);

// Interpolación de cadenas utilizando Template Literals (backticks)
const fullName: string = `${firstName} ${lastName}`;
console.log('full-name:', fullName);

// ==========================================================================================================
// [2] Números y Operaciones Aritméticas (Numbers)
// ==========================================================================================================

// Declaración de operandos numéricos inmutables
const number1: number = 10;
const number2: number = 20;

// Cálculo de operaciones básicas (TypeScript infiere automáticamente el tipo 'number')
const sum: number = number1 + number2;
const subtract: number = number1 - number2;

console.log('sum:', sum);
console.log('subtract:', subtract);

// ==========================================================================================================
// [3] Valores Lógicos y Negación (Booleans)
// ==========================================================================================================

// 'isActive' usa 'let' porque su estado mutará más adelante; las demás son constantes
let isActive: boolean = true;
const isRunning: boolean = false;
const hasKids: boolean = false;

// Reasignación invirtiendo el valor booleano actual mediante el operador de negación (!)
isActive = !isActive;

console.log('isActive:', isActive); // false
console.log('isRunning:', !isRunning); // true (solo invierte la salida en consola, no la variable)
console.log('hasKids:', hasKids); // false
