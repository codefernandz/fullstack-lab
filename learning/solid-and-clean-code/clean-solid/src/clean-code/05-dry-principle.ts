// EJERCICIO 05

// ================================================================================
// En este ejercicio, aplica el principio DRY (Don't Repeat Yourself) para
// eliminar la lógica de validación repetida en la clase Product. Conserva el
// comportamiento de cada método y documenta los cambios realizados.
// ================================================================================

// ================================================================================
// 5.1 Extrae la lógica de validación repetida a validadores reutilizables.
// ================================================================================
type Size = '' | 'S' | 'M' | 'L' | 'XL';

// Valida que una propiedad string no esté vacía
function validateString(value: string, key: string): void {
  if (value.length <= 0) throw Error(`${key} is empty`);
}

// Valida que una propiedad number no sea cero
function validateNumber(value: number, key: string): void {
  if (value <= 0) throw Error(`${key} is zero`);
}

// TODO: añade un validador específico para Size ('S' | 'M' | 'L' | 'XL').
// Valida que una propiedad Size pertenezca al conjunto permitido
function validateSize(value: Size, key: string): void {
  const allowed: Size[] = ['S', 'M', 'L', 'XL'];
  if (value.length <= 0) throw Error(`${key} is empty`);
  if (!allowed.includes(value)) throw Error(`${key} is not a valid size`);
}

// ================================================================================
// 5.2 Centraliza los validadores en un mapa y refactoriza isProductReady.
// ================================================================================
// Tipo de función validadora reutilizable
type Validator = (value: unknown, key: string) => void;

// TODO: tipa `validators` como Record<'string' | 'number', ...> para detectar tipos no soportados en compilación.
// TODO: evalúa si `validators` debe ser un Map para evitar colisiones con propiedades del prototipo.
/**
 * Mapa de validadores por tipo de dato.
 * Centraliza la lógica de validación para evitar repetirla (DRY):
 * cada tipo se valida una sola vez y se reutiliza para todas las propiedades.
 */
const validators: Map<string, Validator> = new Map<string, Validator>([
  ['string', (value, key) => validateString(value as string, key)],
  ['number', (value, key) => validateNumber(value as number, key)],
]);

/**
 * Producto con validación de sus propiedades.
 */
class Product {
  constructor(
    public name: string = '',
    public price: number = 0,
    public size: Size = ''
  ) {}

  /**
   * Valida que todas las propiedades del producto sean válidas.
   * Recorre las propiedades de la instancia y aplica el validador
   * correspondiente a su tipo (definido una sola vez en `validators`).
   *
   * @returns `true` si el producto está listo (todas las propiedades son válidas).
   * @throws {Error} Si alguna propiedad está vacía, es cero o su tipo no está soportado.
   */
  isProductReady(): boolean {
    for (const key in this) {
      const value = this[key];
      const type = typeof value;

      const validator = validators.get(type);
      if (!validator) throw Error(`${type} is not supported`);

      validator(value, key);
    }

    // Validación específica de dominio para `size`
    validateSize(this.size, 'size');

    return true;
  }

  /**
   * Devuelve una representación en texto del producto.
   * Solo se genera si el producto es válido (`isProductReady()`).
   *
   * @returns Cadena con formato `nombre (precio), talla`, o `undefined` si no está listo.
   */
  toString() {
    if (!this.isProductReady()) return;
    return `${this.name} (${this.price}), ${this.size}`;
  }
}

// ================================================================================
// 5.3 Instancia un producto completo y verifica su representación en texto.
// ================================================================================
// Producto de ejemplo con todos sus campos válidos
const premiumJacket = new Product('Premium leather jacket', 149.99, 'XL');
console.log(premiumJacket.toString());
