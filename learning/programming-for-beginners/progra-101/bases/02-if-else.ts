// ==========================================================================================================
// Estructuras Condicionales en TypeScript (if, else if, else y Operador Ternario)
// ==========================================================================================================
// [1] Evalúa una condición booleana simple mediante una estructura clásica if / else
// [2] Implementa una evaluación escalonada (if / else if / else) encapsulada en una función pura
// [3] Convierte calificaciones numéricas a letras (A-F) usando Early Return y validación de datos
// [4] Simplifica condiciones binarias utilizando el operador ternario como buena práctica
// [5] Nota técnica: Usar 'return' temprano dentro de funciones elimina 'else if' innecesarios y variables 'let'
// ==========================================================================================================

console.log('🚀 Inicio del programa ↓\n');

// ==========================================================================================================
// [1] Condicional Básico (if / else)
// ==========================================================================================================

// Estado booleano constante que determina la acción a ejecutar
const isTired: boolean = false;

console.log('[1] CONDICIONAL BÁSICO (IF / ELSE)\n');

// Evaluación directa de dos caminos posibles
if (isTired) {
  console.log('☕ Tomar café para despertar');
} else {
  console.log('🧊 Tomar agua fresca');
}

// ==========================================================================================================
// [2] Condicional Escalonado (if / else if / else) - Estado Académico
// ==========================================================================================================

// Función pura que evalúa la calificación y retorna el estado académico del alumno
function evaluateStudentGrade(grade: number): string {
  if (grade >= 60) {
    return '✅ Alumno aprueba la clase';
  } else if (grade >= 50) {
    return '⚠️ Alumno debe presentar examen de recuperación';
  } else {
    return '❌ Alumno NO aprueba la clase';
  }
}

// Ejecución con diferentes escenarios de prueba
const numericGrade: number = 90;
const message: string = evaluateStudentGrade(numericGrade);

console.log('\n\n[2] CONDICIONAL ESCALONADO (IF / ELSE IF / ELSE)\n');
console.log(`📊 Nota ${numericGrade}: ${message}`);
console.log(`📊 Nota 55: ${evaluateStudentGrade(55)}`);
console.log(`📊 Nota 40: ${evaluateStudentGrade(40)}`);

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

console.log('\n\n[3] CONVERSIÓN DE NOTAS A LETRAS (EARLY RETURN)\n');
console.log(`🎓 La nota del alumno (${grade}) equivale a -> 🏅 ${gradeLetter}`);
console.log(`🎓 La nota del alumno (95) equivale a -> 🏅 ${getGradeLetter(95)}`);
console.log(`🎓 La nota del alumno (45) equivale a -> 📕 ${getGradeLetter(45)}`);
console.log(`⚠️ Prueba fuera de rango (-5) -> 🚫 ${getGradeLetter(-5)}`);

// ==========================================================================================================
// [4] Refactorización Limpia: Operador Ternario (Bonus / Buena Práctica)
// ==========================================================================================================

// Alternativa en una sola línea para el bloque [1] sin necesidad de escribir if / else
const drinkRecommendation: string = isTired ? '☕ Tomar café para despertar' : '🧊 Tomar agua fresca';

console.log('\n\n[4] OPERADOR TERNARIO (BUENA PRÁCTICA)\n');
console.log(`⚡ Resultado ternario: ${drinkRecommendation}`);

console.log('\n🏁 Fin del programa ↑');
