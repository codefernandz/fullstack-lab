// ==========================================================================================================
// Ciclos Repetitivos en TypeScript (while y do-while)
// ==========================================================================================================
// [1] Ejecuta un ciclo 'while' (evalúa la condición ANTES de entrar) para simular consumo de combustible
// [2] Encapsula el ciclo 'while' en una función segura con validación para evitar bucles infinitos
// [3] Implementa un ciclo 'do-while' (ejecuta el bloque AL MENOS UNA VEZ antes de evaluar la condición)
// [4] Nota técnica: 'while' puede ejecutarse 0 veces; 'do-while' garantiza mínimo 1 ejecución siempre
// ==========================================================================================================

// ==========================================================================================================
// [1] Ciclo While Clásico (Evaluación Previa)
// ==========================================================================================================

// Variable mutable que controla el estado actual del tanque de gasolina (en litros)
let gasTank: number = 5;

console.log('[1] CICLO WHILE CLÁSICO (EVALUACIÓN PREVIA)\n');

// Mientras haya gasolina (> 0), el vehículo sigue consumiendo combustible
while (gasTank > 0) {
  console.log(`⛽ Combustible restante: ${gasTank}L`);
  gasTank--; // Decrementa 1 litro en cada iteración para acercarse a la condición de salida
}

// Esta línea se ejecuta únicamente cuando gasTank llega a 0
console.log('🛑 Sin combustible. El vehículo se ha detenido.');

// ==========================================================================================================
// [2] Refactorización Profesional: Ciclo While dentro de una Función Segura
// ==========================================================================================================

// Función que simula la descarga de una batería con un paso configurable
function drainBattery(initialPercentage: number, step: number = 25): void {
  // Validación defensiva: evita bucles infinitos si el paso es 0 o negativo
  if (step <= 0) {
    console.log('⚠️ Error: El consumo por ciclo debe ser mayor a 0 🚫');
    return;
  }

  let battery: number = initialPercentage;

  while (battery > 0) {
    console.log(`🔋 Batería actual: ${battery}%`);
    battery -= step;
  }

  console.log('🪫 Batería agotada (0%). 🔌 Dispositivo apagado.');
}

console.log('\n\n[2] SIMULACIÓN DE DESCARGA DE BATERÍA (WHILE SEGURO)\n');
drainBattery(100, 25);

// ==========================================================================================================
// [3] Ciclo Do-While (Ejecución Garantizada al Menos Una Vez)
// ==========================================================================================================

// Caso típico: intentar conectar a un servidor (siempre se hace al menos 1 intento inicial)
function connectToServer(maxAttempts: number): void {
  let attempt: number = 1;
  let isConnected: boolean = false;

  do {
    console.log(`🔄 Intento de conexión #${attempt} de ${maxAttempts}...`);

    // Simulamos que la conexión tiene éxito en el tercer intento
    if (attempt === 3) {
      isConnected = true;
      console.log('✅ ¡Conexión establecida con éxito! 🌐');
    }

    attempt++;
  } while (!isConnected && attempt <= maxAttempts);

  if (!isConnected) {
    console.log('❌ No se pudo conectar tras agotar los intentos 🚫');
  }
}

console.log('\n\n[3] SIMULACIÓN DE CONEXIÓN A SERVIDOR (DO-WHILE)\n');
connectToServer(3);
