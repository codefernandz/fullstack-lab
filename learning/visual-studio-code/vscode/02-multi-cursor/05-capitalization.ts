// ==========================================================================================================
// Ejercicio 5: Cambiar mayúsculas y minúsculas
// ==========================================================================================================
// Objetivo: Editar varias palabras a la vez con múltiples cursores y transformar su capitalización.
// Resultado esperado: Comparar los nombres en formato capitalizado y en minúsculas.
// ----------------------------------------------------------------------------------------------------------
// [1] Texto inicial para editar
// [2] Resultado final esperado
// ==========================================================================================================

// ==========================================================================================================
// [1] Texto inicial para editar
// ==========================================================================================================
// Atajo de múltiples cursores: ⌥ ⌘ ↑ / ↓ o Ctrl + Alt + ↑ / ↓
// Transformar formato: ⌃ ⇧ U / Ctrl + Shift + U (mayúsculas), ⌃ ⇧ L / Ctrl + Shift + L (minúsculas)
// Paleta de comandos: ⇧ ⌘ P / Ctrl + Shift + P / F1
function capitalizados() {
  //! Sólo la primera letra
  const hulk = 'brouce banner';
  const Hawkeye = 'cinton francis';
  const ironman = 'tony stark';
  const spiderman = 'peter parker';
  const viudaNegra = 'natalia romanova';
}

function minusculas() {
  const HULK = 'brouce banner';
  const HAWKEYE = 'cinton francis';
  const IRONMAN = 'tony stark';
  const SPIDERMAN = 'peter parker';
  const VIUDANEGRA = 'natalia romanova';
}

// ==========================================================================================================
// [2] Resultado final esperado
// ==========================================================================================================
function capitalizadosDemo() {
  const Hulk = 'Brouce Banner';
  const Hawkeye = 'Cinton Francis';
  const Ironman = 'Tony Stark';
  const Spiderman = 'Peter Parker';
  const ViudaNegra = 'Natalia Romanova';
}

function minusculasDemo() {
  const hulk = 'brouce banner';
  const hawkeye = 'cinton francis';
  const ironman = 'tony stark';
  const spiderman = 'peter parker';
  const viudanegra = 'natalia romanova';
}
