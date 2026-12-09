// ==========================================================================================================
// 📋 Ejemplo de Uso: Estructuras Condicionales en TypeScript (if, else if, else y Operador Ternario)
// ==========================================================================================================
// [1] Evalúa una condición booleana simple mediante una estructura clásica if / else
// [2] Implementa una evaluación escalonada (if / else if / else) encapsulada en una función pura
// [3] Convierte calificaciones numéricas a letras (A-F) usando Early Return y validación de datos
// [4] Simplifica condiciones binarias utilizando el operador ternario como buena práctica
// [5] Nota técnica: Usar 'return' temprano dentro de funciones elimina 'else if' innecesarios y variables 'let'
// ==========================================================================================================

console.log('Start of the program ↓');

// ==========================================================================================================
// [1] Condicional Básico (if / else)
// ==========================================================================================================

// Estado booleano constante que determina la acción a ejecutar
const isTired: boolean = false;

// Evaluación directa de dos caminos posibles
if (isTired) {
  console.log('To drink coffee ☕️');
} else {
  console.log('To drink water 🧊');
}

// ==========================================================================================================
// [2] Condicional Escalonado (if / else if / else) - Estado Académico
// ==========================================================================================================

// Función pura que evalúa la calificación y retorna el estado académico del alumno
function evaluateStudentGrade(grade: number): string {
  if (grade >= 60) {
    return 'Alumno aprueba la clase ✅';
  } else if (grade >= 50) {
    return 'Alumno debe presentar examen de recuperación ⚠️';
  } else {
    return 'Alumno NO aprueba la clase ❌';
  }
}

// Ejecución con diferentes escenarios de prueba
const numericGrade: number = 90;
const message: string = evaluateStudentGrade(numericGrade);

console.log({ numericGrade, message }); // { numericGrade: 90, message: 'Alumno aprueba la clase ✅' }
console.log({ numericGrade: 55, message: evaluateStudentGrade(55) }); // Caso de recuperación
console.log({ numericGrade: 40, message: evaluateStudentGrade(40) }); // Caso reprobado

// ==========================================================================================================
// [3] Conversión de Calificaciones a Letras (A - F) con Early Return
// ==========================================================================================================

// Tipo estricto que restringe las posibles letras de calificación válidas en TypeScript
type GradeLetter = 'A' | 'B' | 'C' | 'D' | 'F' | 'Invalid Grade';

// Función pura que transforma una nota numérica (0-100) en su letra equivalente sin usar 'else if'
function getGradeLetter(grade: number): GradeLetter {
  // Validación defensiva: descarta números fuera del rango permitido
  if (grade < 0 || grade > 100) return 'Invalid Grade';

  // Retorno temprano (Early Return): al cumplirse una condición, la función termina inmediatamente
  if (grade >= 90) return 'A';
  if (grade >= 80) return 'B';
  if (grade >= 70) return 'C';
  if (grade >= 60) return 'D';

  return 'F';
}

// Declaración inmutable de la nota y obtención de su letra correspondiente
const grade: number = 70;
const gradeLetter: GradeLetter = getGradeLetter(grade);

console.log(`La nota del alumno (${grade}) es -> ${gradeLetter}`); // C
console.log(`La nota del alumno (95) es -> ${getGradeLetter(95)}`); // A
console.log(`La nota del alumno (45) es -> ${getGradeLetter(45)}`); // F

// ==========================================================================================================
// [4] Refactorización Limpia: Operador Ternario (Bonus / Buena Práctica)
// ==========================================================================================================

// Alternativa en una sola línea para el bloque [1] sin necesidad de escribir if / else
const drinkRecommendation: string = isTired ? 'To drink coffee ☕️' : 'To drink water 🧊';

console.log('Ternary result:', drinkRecommendation);

console.log('End of the program ↑');
