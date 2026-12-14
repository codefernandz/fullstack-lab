// ==========================================================================================================
// Ejercicio 1: Navegar por las definiciones de una clase
// ==========================================================================================================
// Objetivo: Consultar rápidamente los miembros definidos dentro de una clase.
// Resultado esperado: Localizar propiedades y métodos desde el menú de símbolos del editor.
// ----------------------------------------------------------------------------------------------------------
// [1] Definiciones de la clase SuperHero
// [2] Miembros adicionales para explorar
// ==========================================================================================================

// ==========================================================================================================
// [1] Definiciones de la clase SuperHero
// ==========================================================================================================
// Atajos: ⌘ P y @ / Ctrl + P y @; también ⇧ ⌘ O / Ctrl + Shift + O
// Para agrupar símbolos, escribe : después de @.
class SuperHero {
  name: string = '';
  power: string = '';
  age: number = 0;
  hobbies: string[] = [];

  // tslint:disable-next-line:variable-name
  private _secretName: string = '';

  constructor() {}

  usePower() {}

  fly() {}

  run() {}

  walk() {}

  revive() {}

  // ========================================================================================================
  // [2] Miembros adicionales para explorar
  // ========================================================================================================
  name2: string = '';

  power2: string = '';

  age2: number = 0;

  hobbies2: string[] = [];

  set secretName(value: string) {
    this._secretName = value;
  }

  get secretName() {
    return this._secretName;
  }
}
