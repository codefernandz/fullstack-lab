// EJERCICIO 01

// ================================================================================
// En este ejercicio, practica nombres claros y descriptivos. Refactoriza los
// nombres marcados como tarea sin cambiar los valores ni el comportamiento.
// ================================================================================

// ================================================================================
// Ejemplo
// ================================================================================

// Archivos a evaluar - files to evaluate
const fileToEvaluate = [
  { id: 1, flagged: false },
  { id: 2, flagged: false },
  { id: 3, flagged: true },
  { id: 4, flagged: false },
  { id: 5, flagged: false },
  { id: 7, flagged: true },
];

// Archivos marcados para borrar - files to delete
const fileToDelete = fileToEvaluate.map((file) => file.flagged);

// Mal
class AbstractUser {}
class UserMixin {}
class UserImplementation {}
interface IUser {}

// Mejor
class User {}
interface User {}

// ================================================================================
// 1.1 Refactoriza el nombre de la variable que representa la fecha de hoy.
// ================================================================================
// día de hoy - today
const ddmmyyyy = new Date();

// TODO: renombra la variable para que su significado sea claro.
const today = new Date();

// ================================================================================
// 1.2 Refactoriza el nombre de la variable que representa los días transcurridos.
// ================================================================================
// días transcurridos - elapsed time in days
const d: number = 23;

// TODO: renombra la variable para que su significado sea claro.
const elapsedDays = 23;

// ================================================================================
// 1.3 Refactoriza el nombre de la variable que representa la cantidad de archivos
// en un directorio.
// ================================================================================
// número de archivos en un directorio - number of files in directory
const dir = 33;

// TODO: renombra la variable para que su significado sea claro.
const numberOfFilesInDirectory = 33;

// ================================================================================
// 1.4 Refactoriza el nombre de la variable que representa el primer nombre.
// ================================================================================
// primer nombre - first name
const nombre = 'Fernando';

// TODO: renombra la variable para que su significado sea claro.
const firstName = 'Fernando';

// ================================================================================
// 1.5 Refactoriza el nombre de la variable que representa el apellido.
// ================================================================================
// primer apellido - last name
const apellido = 'Herrera';

// TODO: renombra la variable para que su significado sea claro.
const lastName = 'Herrera';

// ================================================================================
// 1.6 Refactoriza el nombre de la variable que representa los días desde la última
// modificación.
// ================================================================================
// días desde la última modificación - days since modification
const dsm = 12;

// TODO: renombra la variable para que su significado sea claro.
const daysSinceLastModification = 12;

// ================================================================================
// 1.7 Refactoriza el nombre de la variable que representa el máximo de clases por
// estudiante.
// ================================================================================
// cantidad máxima de clases por estudiante - max classes per student
const max = 6;

// TODO: renombra la variable para que su significado sea claro.
const maxClassesPerStudent = 6;
