// ==========================================================================================================
// 📋 Ejemplo de Uso: Estructuras Condicionales en TypeScript (if, else if, else y Operador Ternario)
// ==========================================================================================================
// [1] Evalúa una condición booleana simple mediante una estructura clásica if / else
// [2] Implementa una evaluación escalonada (if / else if / else) encapsulada en una función pura
// [3] Simplifica condiciones binarias utilizando el operador ternario como buena práctica
// [4] Nota técnica: Encapsular los 'if' en funciones con retorno temprano (early return) evita 'let' mutables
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
// [2] Condicional Anidado / Escalonado (if / else if / else)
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
const grade: number = 90;
const message: string = evaluateStudentGrade(grade);

console.log({ grade, message }); // { grade: 90, message: 'Alumno aprueba la clase ✅' }
console.log({ grade: 55, message: evaluateStudentGrade(55) }); // Caso de recuperación
console.log({ grade: 40, message: evaluateStudentGrade(40) }); // Caso reprobado

// ==========================================================================================================
// [3] Refactorización Limpia: Operador Ternario (Bonus / Buena Práctica)
// ==========================================================================================================

// Alternativa en una sola línea para el bloque [1] sin necesidad de escribir if / else
const drinkRecommendation: string = isTired ? 'To drink coffee ☕️' : 'To drink water 🧊';

console.log('Ternary result:', drinkRecommendation);

console.log('End of the program ↑');
