// ==========================================================================================================
// Ejercicio complementario: Definición de la clase SuperHero
// ==========================================================================================================
// Objetivo: Proporcionar una clase para practicar la navegación y el renombrado de símbolos.
// Resultado esperado: Encontrar y renombrar SuperHero desde los archivos que la importan.
// ----------------------------------------------------------------------------------------------------------
// [1] Propiedades y estado privado
// [2] Accesor y métodos de la clase
// ==========================================================================================================

// ==========================================================================================================
// [1] Propiedades y estado privado
// ==========================================================================================================
export class SuperHero {
  name: string = '';
  power: string = '';
  age: number = 0;
  hobbies: string[] = [];

  private _secretName: string = '';

  constructor() {}

  // ========================================================================================================
  // [2] Accesor y métodos de la clase
  // ========================================================================================================
  get secretName() {
    return this._secretName;
  }

  usePower() {}

  fly() {}

  run() {}

  walk() {}

  revive() {}
}
