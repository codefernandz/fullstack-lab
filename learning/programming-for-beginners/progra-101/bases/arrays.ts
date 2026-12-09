// ==========================================================================================================
// Arreglos (Arrays) e Iteración en TypeScript
// ==========================================================================================================
// [1] Declara arreglos tipados con datos en inglés utilizando 'const' para proteger su referencia
// [2] Compara las formas de iteración: 'for' clásico, 'for...of' (recomendado) y '.forEach()'
// [3] Cruza dos arreglos paralelos ('persons' y 'salaries') de forma segura validando su longitud
// [4] Refactoriza arreglos paralelos hacia un arreglo de objetos tipados (Buena práctica profesional)
// [5] Nota técnica: Evita 'for...in' en arreglos porque itera sobre índices (string), no sobre valores
// ==========================================================================================================

// ==========================================================================================================
// [1] Declaración de Arreglos Tipados
// ==========================================================================================================

// Usamos 'const' porque aunque modifiquemos sus elementos (.push), la referencia del arreglo no cambia
const emptyList: string[] = [];
const flowers: string[] = ['Rose', 'Sunflower', 'Tulip', 'Lily'];
const salaries: number[] = [1500, 2400, 3500];
const persons: string[] = ['Luis', 'Raulimar', 'Raquel'];

console.log('🌸 Lista de flores:', flowers);
console.log('🔢 Total de flores:', flowers.length);

// ==========================================================================================================
// [2] Formas de Iterar un Arreglo (for, for...of y forEach)
// ==========================================================================================================

console.log('\n🔄 --- 1. Ciclo for clásico (útil cuando necesitas el índice numérico) ---');
for (let i: number = 0; i < persons.length; i++) {
  console.log(`📌 [${i}] ${persons[i]}`);
}

console.log(
  '\n🚀 --- 2. Ciclo for...of (alternativa moderna y limpia a for...in para arreglos) ---'
);
for (const name of persons) {
  console.log(`👤 ${name}`);
}

console.log('\n⚡ --- 3. Método funcional .forEach() ---');
persons.forEach((name: string, index: number) => {
  console.log(`✅ ${index + 1}. ${name}`);
});

// ==========================================================================================================
// [3] Cruce de Arreglos Paralelos con Validación Defensiva
// ==========================================================================================================

// Función que relaciona dos arreglos por índice, validando que tengan la misma cantidad de elementos
function printPersonSalaries(names: string[], personSalaries: number[]): void {
  if (names.length !== personSalaries.length) {
    console.log('⚠️ Error: La cantidad de personas y salarios no coincide');
    return;
  }

  console.log('\n💰 --- Reporte de Salarios (Arreglos Paralelos) ---');
  for (let i: number = 0; i < names.length; i++) {
    console.log(`💵 ${names[i]} tiene un salario de $${personSalaries[i]}`);
  }
}

printPersonSalaries(persons, salaries);

// ==========================================================================================================
// [4] Nivel Profesional: Arreglo de Objetos Tipados (Reemplazo de Arreglos Paralelos)
// ==========================================================================================================

// En proyectos reales agrupamos los datos en interfaces para evitar que dos listas se desincronicen
interface Employee {
  name: string;
  salary: number;
}

const employees: Employee[] = [
  { name: 'Luis', salary: 1500 },
  { name: 'Raulimar', salary: 2400 },
  { name: 'Raquel', salary: 3500 },
];

console.log('\n🏆 --- Reporte Profesional (Arreglo de Objetos Tipados) ---');
employees.forEach(({ name, salary }: Employee) => {
  console.log(`💼 ${name} tiene un salario de $${salary}`);
});
