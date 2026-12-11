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

console.log('[1] DECLARACIÓN Y INSPECCIÓN DE ARREGLOS\n');
console.log('🌸 Lista de flores:', flowers);
console.log('🔢 Total de flores:', flowers.length);
console.log('📭 Lista vacía inicializada:', emptyList.length);

// ==========================================================================================================
// [2] Formas de Iterar un Arreglo (for, for...of y forEach)
// ==========================================================================================================

console.log('\n\n[2] CICLO FOR CLÁSICO (CON ÍNDICE NUMÉRICO)\n');
for (let i: number = 0; i < persons.length; i++) {
  console.log(`📌 [${i}] 👤 ${persons[i]}`);
}

console.log('\n\n[3] CICLO FOR...OF (MODERNO Y RECOMENDADO PARA ARREGLOS)\n');
for (const name of persons) {
  console.log(`👤 ${name}`);
}

console.log('\n\n[4] MÉTODO FUNCIONAL .FOREACH()\n');
persons.forEach((name: string, index: number) => {
  console.log(`✅ ${index + 1}. 👤 ${name}`);
});

// ==========================================================================================================
// [3] Cruce de Arreglos Paralelos con Validación Defensiva
// ==========================================================================================================

// Función que relaciona dos arreglos por índice, validando que tengan la misma cantidad de elementos
function printPersonSalaries(names: string[], personSalaries: number[]): void {
  if (names.length !== personSalaries.length) {
    console.log('⚠️ Error: La cantidad de personas y salarios no coincide 🚫');
    return;
  }

  console.log('\n\n[5] REPORTE DE SALARIOS (ARREGLOS PARALELOS)\n');
  for (let i: number = 0; i < names.length; i++) {
    console.log(`👤 ${names[i]} — 💵 Salario: $${personSalaries[i]}`);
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

console.log('\n\n[6] REPORTE PROFESIONAL (ARREGLO DE OBJETOS TIPADOS)\n');
employees.forEach(({ name, salary }: Employee) => {
  console.log(`💼 ${name} — 💰 Salario: $${salary}`);
});
