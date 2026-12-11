// ==========================================================================================================
// Estructura Condicional Múltiple (switch) y Alternativas en TypeScript
// ==========================================================================================================
// [1] Evalúa múltiples casos exactos mediante la estructura clásica switch / case / break
// [2] Encapsula el switch en una función pura usando 'return' directo para evitar 'break' repetitivos
// [3] Implementa una alternativa moderna basada en Diccionarios (Record) para búsquedas O(1) sin switch
// [4] Nota técnica: El 'switch' evalúa igualdad estricta (===); olvidar el 'break' provoca efecto cascada
// ==========================================================================================================

// ==========================================================================================================
// [1] Estructura Clásica (switch / case / break)
// ==========================================================================================================

// Constante numérica que representa el día de la semana (1 = Monday, 7 = Sunday)
const weekday: number = 1;

console.log('[1] ESTRUCTURA CLÁSICA (SWITCH / CASE / BREAK)\n');

// Evaluación múltiple: ejecuta el bloque coincidente y detiene el flujo con 'break'
switch (weekday) {
  case 1:
    console.log('📅 Día seleccionado (1): Monday');
    break;
  case 2:
    console.log('📅 Día seleccionado (2): Tuesday');
    break;
  case 3:
    console.log('📅 Día seleccionado (3): Wednesday');
    break;
  case 4:
    console.log('📅 Día seleccionado (4): Thursday');
    break;
  case 5:
    console.log('📅 Día seleccionado (5): Friday');
    break;
  case 6:
    console.log('📅 Día seleccionado (6): Saturday');
    break;
  case 7:
    console.log('📅 Día seleccionado (7): Sunday');
    break;
  default:
    // Se ejecuta si ningún caso anterior coincide
    console.log('⚠️ Error: Day is not valid! 🚫');
}

// ==========================================================================================================
// [2] Refactorización Profesional: Función Pura con Return Directo
// ==========================================================================================================

// Función pura que recibe el número del día y retorna su nombre sin necesidad de escribir 'break'
function getWeekdayName(day: number): string {
  switch (day) {
    case 1:
      return 'Monday';
    case 2:
      return 'Tuesday';
    case 3:
      return 'Wednesday';
    case 4:
      return 'Thursday';
    case 5:
      return 'Friday';
    case 6:
      return 'Saturday';
    case 7:
      return 'Sunday';
    default:
      return 'Day is not valid!';
  }
}

console.log('\n\n[2] FUNCIÓN PURA CON SWITCH Y RETURN DIRECTO\n');
console.log(`✅ Resultado día 3: ${getWeekdayName(3)}`); // Wednesday
console.log(`⚠️ Resultado día 9: ${getWeekdayName(9)}`); // Day is not valid!

// ==========================================================================================================
// [3] Nivel Avanzado: Diccionario / Objeto Lookup (Alternativa Moderna sin Switch)
// ==========================================================================================================

// Mapa clave-valor tipado con Record<number, string> para acceso directo instantáneo O(1)
const WEEKDAYS_MAP: Record<number, string> = {
  1: 'Monday',
  2: 'Tuesday',
  3: 'Wednesday',
  4: 'Thursday',
  5: 'Friday',
  6: 'Saturday',
  7: 'Sunday',
};

// Función limpia: busca la clave en el objeto y usa Nullish Coalescing (??) como valor por defecto
function getWeekdayFromMap(day: number): string {
  return WEEKDAYS_MAP[day] ?? 'Day is not valid!';
}

console.log('\n\n[3] DICCIONARIO / OBJETO LOOKUP (ALTERNATIVA MODERNA SIN SWITCH)\n');
console.log(`🚀 Búsqueda en diccionario (día 5): ${getWeekdayFromMap(5)}`); // Friday
console.log(`⚠️ Búsqueda en diccionario (día 0): ${getWeekdayFromMap(0)}`); // Day is not valid!
