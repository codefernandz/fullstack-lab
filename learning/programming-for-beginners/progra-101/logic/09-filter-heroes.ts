// ==========================================================================================================
// Ejercicio 9: Filtrar héroes por letra inicial
// ==========================================================================================================
// Objetivo: Crear una función que reciba un arreglo y una letra, y retorne un nuevo arreglo solo con los
//           nombres que empiecen por esa letra.
// Ejemplo de uso:
//   let heroes = ['Doom', 'Dr. Strange', 'Hulk', 'She Hulk', 'Spiderman', 'Captain Marvel'];
//   let herosWithLetterS = heroesThatStartsWith(heroes, 'S');
//   console.log(herosWithLetterS); // ['She Hulk', 'Spiderman']
// Tips: Usar .startsWith() para comprobar la inicial y .push() para insertar en un nuevo arreglo.
// ----------------------------------------------------------------------------------------------------------
// [1] Definición de datos de prueba e inspección inicial
// [2] Función pura de filtrado por letra inicial
// [3] Ejecución de prueba y salida de resultados en consola
// [4] Nota técnica: Normalizar tanto el parámetro como cada elemento con .toUpperCase() evita fallos por casing
// ==========================================================================================================

// ==========================================================================================================
// [1] Definición de datos de prueba e inspección inicial
// ==========================================================================================================

// Colección inmutable de nombres de héroes sobre la cual se aplicará el filtro
const heroes: string[] = ['Doom', 'Dr. Strange', 'Hulk', 'She Hulk', 'Spiderman', 'Captain Marvel'];
const targetLetter: string = 'S';

console.log('[1] INSPECCIÓN DE DATOS Y CRITERIO DE BÚSQUEDA\n');
console.log('📌 Héroes registrados:', heroes);
console.log(`🔍 Letra inicial a filtrar: "${targetLetter}"`);

// ==========================================================================================================
// [2] Función pura de filtrado por letra inicial
// ==========================================================================================================

// Filtra los nombres que comienzan con la letra indicada sin mutar el arreglo ni los parámetros originales
function heroesThatStartsWith(heroesList: string[], letter: string): string[] {
  // Normalizamos la letra en una constante para evitar mutar directamente el parámetro de entrada
  const normalizedLetter: string = letter.trim().toUpperCase();

  // Validación defensiva en caso de recibir una letra vacía
  if (!normalizedLetter) {
    return [];
  }

  // Arreglo acumulador con tipado estricto donde se guardarán las coincidencias
  const filteredHeroes: string[] = [];

  heroesList.forEach((hero: string) => {
    if (hero.toUpperCase().startsWith(normalizedLetter)) {
      filteredHeroes.push(hero);
    }
  });

  return filteredHeroes;
}

// ==========================================================================================================
// [3] Ejecución de prueba y salida de resultados en consola
// ==========================================================================================================

// Invocación de la función pura y almacenamiento del nuevo arreglo filtrado
const heroesWithLetterS: string[] = heroesThatStartsWith(heroes, targetLetter);

console.log('\n\n[2] RESULTADO DEL FILTRADO\n');
console.log(`✅ Héroes que empiezan por "${targetLetter}":`, heroesWithLetterS);
console.log('🔢 Total de coincidencias:', heroesWithLetterS.length);
