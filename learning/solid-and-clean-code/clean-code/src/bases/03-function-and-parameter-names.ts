// EJERCICIO 03

// ================================================================================
// En este ejercicio, revisa los nombres de funciones y parámetros para que
// expresen claramente su propósito. Cambia solo los nombres y conserva el
// comportamiento de cada función.
// ================================================================================

// ================================================================================
// 3.1 Refactoriza el nombre de la función y del parámetro que obtienen información
// de una película por su ID.
// ================================================================================
// función para obtener información de una película por Id
function getAllMovies(movieId: string) {
  console.log({ movieId });
}

// TODO: renombra la función y el parámetro para que su propósito sea claro.
function getMovieById(id: string) {
  console.log({ id });
}

// ================================================================================
// 3.2 Refactoriza el nombre de la función y del parámetro que obtienen información
// del reparto de una película.
// ================================================================================
// función para obtener información de los actores de una película - Actors o Cast // id = movieId getMovieCast
function getAllMovieActors(id: string) {
  console.log({ id });
}

// TODO: renombra la función y el parámetro para que su propósito sea claro.
function getMovieCastById(id: string) {
  console.log({ id });
}

// ================================================================================
// 3.3 Refactoriza el nombre de la función y del parámetro que obtienen la biografía
// de un actor por su ID.
// ================================================================================
// funcion para obtener el bio del actor por el id
function getUsuario(ActorId: string) {
  console.log({ ActorId });
}

// TODO: renombra la función y el parámetro para que su propósito sea claro.
function getActorBioById(ActorId: string) {
  console.log({ ActorId });
}

// ================================================================================
// 3.4 Refactoriza el nombre de la función que crea una película.
// ================================================================================
// Crear una película
function movie(title: string, description: string, rating: number, cast: string[]) {
  console.log({ title, description, rating, cast });
}

// TODO: renombra la función para que describa la acción que realiza.
interface Movie {
  title: string;
  description: string;
  rating: number;
  cast: string[];
}
function createMovie({ title, description, rating, cast }: Movie) {
  console.log({ title, description, rating, cast });
}

// ================================================================================
// 3.5 Revisa si el nombre de la función que crea un actor solo cuando no existe
// expresa claramente su propósito.
// ================================================================================
// Crea un nuevo actor
function createActorIfActorNotExists(fullName: string, birthdate: Date): boolean {
  void birthdate;
  // tarea asincrona para verificar nombre
  // ..
  // ..
  if (fullName === 'fernando') return false;

  console.log('Crear actor');
  return true;
}

// TODO: refactoriza el nombre de la función o sus parámetros si hace falta.
function checkFullName(_fullName: string) {
  return true;
}

function createActor(fullName: string, _birthdate: Date) {
  if (checkFullName(fullName)) return false;

  console.log('Crear actor');
  return true;
}
