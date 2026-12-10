// ==========================================================================================================
// Tipos de Datos Primitivos en TypeScript (String, Number y Boolean)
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

// Interpolación de cadenas utilizando Template Literals (backticks)
const fullName: string = `${firstName} ${lastName}`;

console.log('[1] CADENAS DE TEXTO (STRINGS)\n');
console.log('👤 Nombre y apellido:', firstName, lastName);
console.log(`✅ Nombre completo (Template Literal): ${fullName}`);

// ==========================================================================================================
// [2] Números y Operaciones Aritméticas (Numbers)
// ==========================================================================================================

// Declaración de operandos numéricos inmutables
const number1: number = 10;
const number2: number = 20;

// Cálculo de operaciones básicas con tipado explícito
const sum: number = number1 + number2;
const subtract: number = number1 - number2;

console.log('\n\n[2] NÚMEROS Y OPERACIONES ARITMÉTICAS (NUMBERS)\n');
console.log(`🔢 Operandos: ${number1} y ${number2}`);
console.log(`➕ Suma (${number1} + ${number2}): ${sum}`);
console.log(`➖ Resta (${number1} - ${number2}): ${subtract}`);

// ==========================================================================================================
// [3] Valores Lógicos y Negación (Booleans)
// ==========================================================================================================

// 'isActive' usa 'let' porque su estado mutará más adelante; las demás son constantes
let isActive: boolean = true;
const isRunning: boolean = false;
const hasKids: boolean = false;

// Reasignación invirtiendo el valor booleano actual mediante el operador de negación (!)
isActive = !isActive;

console.log('\n\n[3] VALORES LÓGICOS Y NEGACIÓN (BOOLEANS)\n');
console.log(`🔄 Estado activo (isActive invertido): ${isActive ? '🟢 true' : '🔴 false'}`);
console.log(`⚡ En ejecución (!isRunning en consola): ${!isRunning ? '🟢 true' : '🔴 false'}`);
console.log(`👶 Tiene hijos (hasKids): ${hasKids ? '🟢 true' : '🔴 false'}`);
