// ==========================================================================================================
// Helper Matemático Modular en TypeScript (Operaciones Aritméticas Puras)
// ==========================================================================================================
// [1] Exporta Arrow Functions puras para suma y resta con retorno implícito
// [2] Exporta Arrow Functions puras para multiplicación y división segura
// [3] Protege la división mediante una cláusula de guarda contra división por cero
// [4] Nota técnica: Los archivos 'helpers' deben contener únicamente funciones puras y sin estado global
// ==========================================================================================================

// ==========================================================================================================
// [1] Operaciones de Suma y Resta
// ==========================================================================================================

// Función pura con retorno implícito que suma dos operandos numéricos
export const addTwoNumbers = (num1: number, num2: number): number => num1 + num2;

// Función pura con retorno implícito que calcula la diferencia entre dos números
export const subtractTwoNumbers = (num1: number, num2: number): number => num1 - num2;

// ==========================================================================================================
// [2] Operaciones de Multiplicación y División Segura
// ==========================================================================================================

// Función pura con retorno implícito que multiplica dos operandos numéricos
export const multiplyTwoNumbers = (num1: number, num2: number): number => num1 * num2;

// Función pura con cláusula de guarda que lanza una excepción controlada si el divisor es cero
export const divideTwoNumbers = (num1: number, num2: number): number => {
  if (num2 === 0) throw new Error('Cannot divide by zero (num2 cannot be 0)');
  return num1 / num2;
};
