// ==========================================================================================================
// Ejercicio 4: Cambiar el nombre de una definición
// ==========================================================================================================
// Objetivo: Renombrar el símbolo SuperHero sin modificar el texto de los strings.
// Resultado esperado: Cambiar las referencias a la clase y conservar intactos los mensajes.
// ----------------------------------------------------------------------------------------------------------
// [1] Instancias que usan la clase
// [2] Strings que deben permanecer sin cambios
// ==========================================================================================================

// ==========================================================================================================
// [1] Instancias que usan la clase
// ==========================================================================================================
// Acción: Replace Symbol (F2)
import { SuperHero } from './extra/classes';

const wolverine = new SuperHero();
const ironman = new SuperHero();
const spiderman = new SuperHero();

// ==========================================================================================================
// [2] Strings que deben permanecer sin cambios
// ==========================================================================================================
function greet() {
  return 'El SuperHero Wolverine es genial!';
}

function shout() {
  return 'El SuperHero en este string no se debe de cambiar';
}

console.log({ wolverine, ironman, spiderman, greet: greet(), shout: shout() });
