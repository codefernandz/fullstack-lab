// ==========================================================================================================
// 📋 Ejemplo de Uso: Estructura Condicional Múltiple (switch) y Alternativas en TypeScript
// ==========================================================================================================
// [1] Evalúa múltiples casos exactos mediante la estructura clásica switch / case / break
// [2] Encapsula el switch en una función pura usando 'return' directo para evitar 'break' repetitivos
// [3] Implementa una alternativa moderna basada en Diccionarios (Record) para búsquedas O(1) sin switch
// [4] Nota técnica: El 'switch' evalúa igualdad estricta (===); olvidar el 'break' provoca efecto cascada
// ==========================================================================================================

// ==========================================================================================================
// [1] Estructura Clásica (switch / case / break)
// ==========================================================================================================

// Constante numérica que representa el día de la semana (1 = Lunes, 7 = Domingo)
const weekday: number = 1;

// Evaluación múltiple: ejecuta el bloque coincidente y detiene el flujo con 'break'
switch (weekday) {
  case 1:
    console.log('Monday');
    break;
  case 2:
    console.log('Tuesday');
    break;
  case 3:
    console.log('Wednesday');
    break;
  case 4:
    console.log('Thursday');
    break;
  case 5:
    console.log('Friday');
    break;
  case 6:
    console.log('Saturday');
    break;
  case 7:
    console.log('Sunday');
    break;
  default:
    // Se ejecuta si ningún caso anterior coincide (corregido: 'is not valid')
    console.log('Day is not valid!');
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

console.log('Function switch (3):', getWeekdayName(3)); // Wednesday
console.log('Function switch (9):', getWeekdayName(9)); // Day is not valid!

// ==========================================================================================================
// [3] Nivel Avanzado: Diccionario / Objeto Lookup (Alternativa Moderna sin Switch)
// ==========================================================================================================

// Mapa clave-valor tipado con Record<number, string> para acceso directo instantáneo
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

console.log('Dictionary lookup (5):', getWeekdayFromMap(5)); // Friday
console.log('Dictionary lookup (0):', getWeekdayFromMap(0)); // Day is not valid!
