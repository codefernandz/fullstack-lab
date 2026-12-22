// EJERCICIO 02

// ================================================================================
// En este ejercicio, revisa los nombres de variables, parámetros y funciones para
// que expresen claramente su propósito. Cambia solo los nombres; conserva los
// valores, tipos y comportamiento. No hace falta implementar las funciones.
// ================================================================================

// ================================================================================
// 2.1 Refactoriza el nombre de la variable que contiene el arreglo de temperaturas
// en grados Celsius.
// ================================================================================
// arreglo de temperaturas celsius
const arrayOfNums = [33.6, 12.34];

// TODO: renombra la variable para que su propósito sea claro.
const celsiusTemperatures = [33.6, 12.34];

// ================================================================================
// 2.2 Refactoriza el nombre de la variable que contiene la dirección IP del
// servidor.
// ================================================================================
// Dirección ip del servidor
const ip = '123.123.123.123';

// TODO: renombra la variable para que su propósito sea claro.
const serverIp = '123.123.123.123';

// ================================================================================
// 2.3 Refactoriza el nombre de la variable que contiene el listado de usuarios.
// ================================================================================
// Listado de usuarios
const people = [
  { id: 1, email: 'fernando@google.com' },
  { id: 2, email: 'juan@google.com' },
  { id: 3, email: 'melissa@google.com' },
];

// TODO: renombra la variable para que su propósito sea claro.
const users = [
  { id: 1, email: 'fernando@google.com' },
  { id: 2, email: 'juan@google.com' },
  { id: 3, email: 'melissa@google.com' },
];

// ================================================================================
// 2.4 Refactoriza los nombres de la variable y del parámetro usados para obtener
// los emails de los usuarios.
// ================================================================================
// Listado de emails de los usuarios
const emails = people.map((u) => u.email);

// TODO: renombra la variable y el parámetro para que su propósito sea claro.
const userEmails = users.map((user) => user.email);

// ================================================================================
// 2.5 Refactoriza los nombres de las variables booleanas para que expresen con
// claridad el estado que representan.
// ================================================================================
// Variables booleanas de un video juego
const jump = false;
const run = true;
const noTieneItems = true;
const loading = false;

// TODO: renombra las variables sin cambiar sus valores.
const canJump = false;
const isRunning = true;
const hasItems = false;
const isLoading = false;

// ================================================================================
// 2.6 Refactoriza los nombres relacionados con el inicio y el tiempo transcurrido.
// ================================================================================
// tiempo inicial
const start = new Date().getTime();
//....
// 3 doritos después
//...
// Tiempo al final
const end = new Date().getTime() - start;

// TODO: renombra las variables para que su propósito sea claro.
const startTime = new Date().getTime();
const endTime = new Date().getTime() - start;

// ================================================================================
// 2.7 Refactoriza el nombre de la función que obtiene los libros.
// ================================================================================
// Obtiene los libros
function book() {
  throw new Error('Function not implemented.');
}

// TODO: renombra la función para que describa su propósito.
function getBooks() {
  throw new Error('Function not implemented.');
}

// ================================================================================
// 2.8 Refactoriza el nombre de la función y del parámetro que obtiene libros desde
// una URL.
// ================================================================================
// obtiene libros desde un URL
function BooksUrl(u: string) {
  void u;
  throw new Error('Function not implemented.');
}

// TODO: renombra la función y el parámetro para que su propósito sea claro.
function getBookByUrl(_url: string) {
  throw new Error('Function not implemented.');
}

// ================================================================================
// 2.9 Refactoriza el nombre de la función y del parámetro usados para calcular el
// área de un cuadrado.
// ================================================================================
// obtiene el área de un cuadrado basado en sus lados
function areaCuadrado(s: number) {
  void s;
  throw new Error('Function not implemented.');
}

// TODO: renombra la función y el parámetro para que su propósito sea claro.
function getSquareArea(_side: number) {
  throw new Error('Function not implemented.');
}

// ================================================================================
// 2.10 Revisa si el nombre de la función que imprime el trabajo expresa claramente
// su propósito y condición.
// ================================================================================
// imprime el trabajo
function printJobIfJobIsActive() {
  throw new Error('Function not implemented.');
}

// TODO: refactoriza el nombre si hace falta.
function printJob() {
  throw new Error('Function not implemented.');
}
