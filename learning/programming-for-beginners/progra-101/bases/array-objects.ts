// ==========================================================================================================
// Arreglos de Objetos Tipados y Métodos Funcionales (filter, map, find) en TypeScript
// ==========================================================================================================
// [1] Define una interfaz estricta 'Person' para tipar cada elemento de la colección
// [2] Inicializa un arreglo inmutable de objetos 'people' respetando el contrato de tipos
// [3] Itera y formatea los registros utilizando desestructuración dentro de '.forEach()'
// [4] Aplica métodos funcionales inmutables ('.filter()', '.map()', '.find()') para consultar datos
// [5] Nota técnica: Métodos como '.filter()' y '.map()' siempre retornan un nuevo arreglo sin mutar el original
// ==========================================================================================================

// ==========================================================================================================
// [1] Definición de Interfaz (Contrato de Tipado)
// ==========================================================================================================

// Contrato que asegura que cada objeto dentro del arreglo contenga exactamente estas propiedades y tipos
interface Person {
  id: number;
  firstName: string;
  lastName: string;
  age: number;
  email: string;
  occupation: string;
  isActive: boolean;
}

// ==========================================================================================================
// [2] Inicialización del Arreglo de Objetos Tipados
// ==========================================================================================================

// Colección principal declarada con 'const' para proteger la referencia del arreglo
const people: Person[] = [
  {
    id: 1,
    firstName: 'Emma',
    lastName: 'Johnson',
    age: 29,
    email: 'emma.johnson@example.com',
    occupation: 'Software Engineer',
    isActive: true,
  },
  {
    id: 2,
    firstName: 'Liam',
    lastName: 'Smith',
    age: 34,
    email: 'liam.smith@example.com',
    occupation: 'Product Manager',
    isActive: false,
  },
  {
    id: 3,
    firstName: 'Sophia',
    lastName: 'Davis',
    age: 26,
    email: 'sophia.davis@example.com',
    occupation: 'UX Designer',
    isActive: true,
  },
];

console.log('[1] COLECCIÓN COMPLETA DE PERSONAS\n');
console.log('📌 Total de registros:', people.length);
console.log(people);

// ==========================================================================================================
// [3] Iteración y Formateo Limpio con Desestructuración
// ==========================================================================================================

console.log('\n\n[2] LISTADO FORMATEADO DE PERSONAL\n');
people.forEach(({ id, firstName, lastName, age, occupation, isActive }: Person) => {
  const statusBadge: string = isActive ? '🟢 Activo' : '🔴 Inactivo';
  console.log(`🆔 [${id}] 👤 ${firstName} ${lastName} (${age} años) — 💼 ${occupation} | ${statusBadge}`);
});

// ==========================================================================================================
// [4] Nivel Profesional: Consultas Inmutables con Métodos Funcionales (filter, map, find)
// ==========================================================================================================

// Filtrado: obtiene un nuevo arreglo únicamente con los usuarios activos
const activePeople: Person[] = people.filter((person: Person) => person.isActive);

// Transformación: proyecta solo los correos electrónicos de los usuarios activos
const activeEmails: string[] = activePeople.map(({ email }: Person) => email);

// Búsqueda puntual: localiza una persona por su ID (retorna 'Person | undefined')
function findPersonById(peopleList: Person[], targetId: number): Person | undefined {
  return peopleList.find((person: Person) => person.id === targetId);
}

const foundPerson: Person | undefined = findPersonById(people, 2);

console.log('\n\n[3] CONSULTAS PROFESIONALES SOBRE LA COLECCIÓN\n');
console.log(`✅ Usuarios activos (${activePeople.length}):`, activeEmails);

if (foundPerson) {
  console.log(`🔍 Búsqueda por ID: 👤 ${foundPerson.firstName} ${foundPerson.lastName} — 📧 ${foundPerson.email}`);
} else {
  console.log('⚠️ No se encontró ninguna persona con el ID especificado 🚫');
}
