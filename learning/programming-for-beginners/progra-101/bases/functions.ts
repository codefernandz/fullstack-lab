// ==========================================================================================================
// Funciones en TypeScript: Tipado, Retornos, Parámetros Opcionales y Arrow Functions
// ==========================================================================================================
// [1] Define funciones con parámetros tipados, valores por defecto y parámetros opcionales (?)
// [2] Implementa funciones puras con retorno tipado explícito (corrigiendo nombres y responsabilidades)
// [3] Utiliza Funciones Flecha (Arrow Functions) con retorno implícito para sintaxis moderna y concisa
// [4] Aplica desestructuración de objetos tipados para funciones con múltiples argumentos escalables
// [5] Nota técnica: Si una función necesita más de 2 o 3 parámetros, pásalos como un objeto tipado
// ==========================================================================================================

// ==========================================================================================================
// [1] Funciones Procedimentales (void) con Parámetros Opcionales y por Defecto
// ==========================================================================================================

// 'greeting' tiene un valor por defecto ('Hola') y 'lastName?' es opcional (puede ser undefined)
function greetUser(firstName: string, lastName?: string, greeting: string = 'Hola'): void {
  const fullName: string = lastName ? `${firstName} ${lastName}` : firstName;
  console.log(`👋 ${greeting}, ${fullName}!`);
}

const firstName: string = 'Luis';

console.log('[1] FUNCIONES CON PARÁMETROS OPCIONALES Y POR DEFECTO\n');
greetUser(firstName); // 👋 Hola, Luis!
greetUser(firstName, 'Fernandez'); // 👋 Hola, Luis Fernandez!
greetUser(firstName, 'Fernandez', 'Bienvenido'); // 👋 Bienvenido, Luis Fernandez!

// ==========================================================================================================
// [2] Funciones Puras con Retorno Tipado Explícito
// ==========================================================================================================

// Función pura: recibe dos números y garantiza retornar siempre un 'number'
function addTwoNumbers(num1: number, num2: number): number {
  return num1 + num2;
}

const totalSum: number = addTwoNumbers(15, 25);

console.log('\n\n[2] FUNCIONES PURAS CON RETORNO TIPADO EXPLÍCITO\n');
console.log(`➕ Resultado de la suma (15 + 25): ${totalSum}`); // 40

// ==========================================================================================================
// [3] Funciones Flecha (Arrow Functions) y Retorno Implícito
// ==========================================================================================================

// Sintaxis moderna estándar en TypeScript/JavaScript (cuando es una sola línea, 'return' es implícito)
const multiplyNumbers = (num1: number, num2: number): number => num1 * num2;

// Arrow function con bloque de llaves (requiere 'return' explícito)
const calculatePercentage = (value: number, percentage: number): number => {
  return (value * percentage) / 100;
};

console.log('\n\n[3] FUNCIONES FLECHA (ARROW FUNCTIONS)\n');
console.log(`✖️ Multiplicación (4 * 5): ${multiplyNumbers(4, 5)}`); // 20
console.log(`📊 Porcentaje (20% de 150): ${calculatePercentage(150, 20)}`); // 30

// ==========================================================================================================
// [4] Nivel Profesional: Parámetros como Objeto Tipado (Evita el orden rígido de argumentos)
// ==========================================================================================================

// Definimos la estructura exacta que espera la función
interface UserProfileOptions {
  username: string;
  role?: 'Admin' | 'User' | 'Guest';
  isActive?: boolean;
}

// Desestructuramos el objeto directamente en la firma con valores por defecto
function createUserSummary({ username, role = 'User', isActive = true }: UserProfileOptions): string {
  const statusBadge: string = isActive ? '🟢 Activo' : '🔴 Inactivo';
  return `👤 Usuario: ${username} | 🛡️ Rol: ${role} | Estado: ${statusBadge}`;
}

console.log('\n\n[4] PARÁMETROS COMO OBJETO TIPADO (BUENA PRÁCTICA)\n');
console.log(`✅ ${createUserSummary({ username: 'luis_dev' })}`);
console.log(`✅ ${createUserSummary({ username: 'fernando_h', role: 'Admin', isActive: true })}`);
