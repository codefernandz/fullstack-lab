// ==========================================================================================================
// Ejercicio 8: Nombre más largo en un arreglo
// ==========================================================================================================
// Objetivo: Crear una función que reciba un arreglo de nombres y retorne el que tenga más letras.
// Ejemplo de uso:
//   let heroes = ['Deadpool', 'Ciclope', 'Magneto', 'Profesor Charles Xavier'];
//   let hero = largestNameOfArray(heroes);
//   console.log(hero); // Profesor Charles Xavier
// Tip: Usar la propiedad .length para obtener la cantidad de caracteres de un string.
// ----------------------------------------------------------------------------------------------------------
// [1] Definición de datos de prueba e inspección inicial
// [2] Función pura para obtener el nombre más largo del arreglo
// [3] Ejecución y validación del resultado en consola
// [4] Nota técnica: Validar que el arreglo no esté vacío evita retornar undefined al acceder al índice 0
// ==========================================================================================================

// ==========================================================================================================
// [1] Definición de datos de prueba e inspección inicial
// ==========================================================================================================

// Colección inmutable de nombres de héroes en inglés/español según el enunciado
const heroes: string[] = ['Deadpool', 'Ciclope', 'Magneto', 'Profesor Charles Xavier'];

console.log('[1] INSPECCIÓN DE DATOS INICIALES\n');
console.log('📌 Héroes registrados:', heroes);
console.log('🔢 Total de elementos:', heroes.length);

// ==========================================================================================================
// [2] Función pura para obtener el nombre más largo del arreglo
// ==========================================================================================================

// Recorre el arreglo comparando la longitud de cada texto y devuelve el más extenso
function largestNameOfArray(namesList: string[]): string {
  // Validación defensiva en caso de recibir un arreglo vacío
  if (namesList.length === 0) {
    return '';
  }

  // Tomamos el primer elemento como referencia inicial de comparación
  let largestName: string = namesList[0];

  namesList.forEach((currentName: string) => {
    if (currentName.length > largestName.length) {
      largestName = currentName;
    }
  });

  return largestName;
}

// ==========================================================================================================
// [3] Ejecución y validación del resultado en consola
// ==========================================================================================================

// Invocación de la función y almacenamiento del resultado en constante
const longestHeroName: string = largestNameOfArray(heroes);

console.log('\n\n[2] RESULTADO DE LA BÚSQUEDA\n');
console.log(`✅ Héroe con más letras: ${longestHeroName} (${longestHeroName.length} caracteres)`);
