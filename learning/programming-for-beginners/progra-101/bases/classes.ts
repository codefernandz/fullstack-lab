// ==========================================================================================================
// Programación Orientada a Objetos (POO) en TypeScript: Clases, Encapsulamiento y Miembros Estáticos
// ==========================================================================================================
// [1] Define la clase 'Car' con modificadores de acceso ('public', 'private', 'readonly') y propiedades 'static'
// [2] Implementa métodos estáticos y de consulta para inspeccionar el estado del vehículo
// [3] Gestiona el comportamiento y la mutación controlada (encendido, repostaje, aceleración y frenado)
// [4] Instancia múltiples objetos y verifica el contador estático compartido a nivel de clase
// [5] Ejecuta una simulación de conducción normal con repostaje, aceleración y frenado
// [6] Valida casos borde (tanque vacío, tope de velocidad y aislamiento de estado entre instancias)
// [7] Nota técnica: Los miembros 'static' pertenecen a la clase (Car.getTotalCars), no a las instancias ('this')
// ==========================================================================================================

// ==========================================================================================================
// [1] Definición de la Clase 'Car' y Propiedades Encapsuladas
// ==========================================================================================================

class Car {
  // Constantes y contadores estáticos compartidos por todas las instancias de la clase
  private static readonly MAX_FUEL: number = 100;
  private static readonly MAX_SPEED: number = 220;
  private static totalCarsCreated: number = 0;

  // Propiedades de instancia: 'readonly' protege datos inmutables y 'private' encapsula el estado interno
  public readonly createdAt: Date = new Date();
  private fuelTank: number = 0;
  private isEngineOn: boolean = false;
  private currentSpeed: number = 0;

  // Parameter Properties: TypeScript declara y asigna automáticamente los atributos públicos de solo lectura
  constructor(
    public readonly make: string,
    public readonly model: string,
    public readonly year: number
  ) {
    Car.totalCarsCreated++;
  }

  // ==========================================================================================================
  // [2] Métodos Estáticos y de Consulta de Estado (Getters)
  // ==========================================================================================================

  // Método estático accesible directamente desde la clase sin necesidad de crear una instancia
  public static getTotalCars(): number {
    return Car.totalCarsCreated;
  }

  // Retorna un resumen formateado y visual del estado actual del vehículo
  public getInfo(): string {
    const engineStatus: string = this.isEngineOn ? '🟢 Encendido' : '🔴 Apagado';
    return `🚘 ${this.year} ${this.make} ${this.model} | ⚙️ Motor: ${engineStatus} | ⚡ Velocidad: ${this.currentSpeed} km/h | ⛽ Combustible: ${this.fuelTank}%`;
  }

  // ==========================================================================================================
  // [3] Métodos de Comportamiento y Mutación Controlada del Estado
  // ==========================================================================================================

  // Enciende el motor validando que exista combustible y evitando encendidos duplicados
  public startEngine(): void {
    if (this.fuelTank <= 0) {
      console.log(`⚠️ No se puede encender el ${this.make} ${this.model}. 🪫 El tanque está vacío.`);
      return;
    }

    if (this.isEngineOn) {
      console.log(`ℹ️ El motor del ${this.make} ${this.model} ya se encuentra encendido. 🟢`);
      return;
    }

    this.isEngineOn = true;
    console.log(`🔑 El motor del ${this.make} ${this.model} se ha encendido. 🔥`);
  }

  // Reposta combustible sin superar el límite máximo definido por Car.MAX_FUEL
  public fillTank(amount: number): void {
    if (amount <= 0) {
      console.log('⚠️ La cantidad a repostar debe ser mayor a 0. 🚫');
      return;
    }

    this.fuelTank = Math.min(Car.MAX_FUEL, this.fuelTank + amount);
    console.log(`⛽ Tanque repostado (${this.make} ${this.model}). 🔋 Nivel actual: ${this.fuelTank}%`);
  }

  // Incrementa la velocidad respetando el tope máximo y consumiendo combustible proporcionalmente
  public accelerate(amount: number): void {
    if (!this.isEngineOn) {
      console.log('⚠️ No se puede acelerar. 🔑 Enciende el motor primero.');
      return;
    }

    if (amount <= 0) {
      console.log('⚠️ La aceleración debe ser mayor a 0. 🚫');
      return;
    }

    // Consumo estimado: 1% de combustible por cada 10 km/h acelerados (mínimo 1%)
    const fuelConsumed: number = Math.max(1, Math.floor(amount / 10));
    this.fuelTank = Math.max(0, this.fuelTank - fuelConsumed);

    if (this.fuelTank === 0) {
      this.isEngineOn = false;
      this.currentSpeed = 0;
      console.log(`🛑 ¡Te has quedado sin combustible! 🪫 El motor del ${this.make} ${this.model} se ha detenido.`);
      return;
    }

    this.currentSpeed = Math.min(Car.MAX_SPEED, this.currentSpeed + amount);
    console.log(
      `🚀 Acelerando (${this.make} ${this.model}). ⚡ Velocidad: ${this.currentSpeed} km/h | ⛽ Combustible: ${this.fuelTank}%`
    );
  }

  // Reduce la velocidad de forma segura sin permitir valores negativos
  public brake(amount: number): void {
    if (amount <= 0) {
      console.log('⚠️ El frenado debe ser mayor a 0. 🚫');
      return;
    }

    this.currentSpeed = Math.max(0, this.currentSpeed - amount);
    console.log(`🛑 Frenando (${this.make} ${this.model}). 📉 Velocidad actual: ${this.currentSpeed} km/h`);
  }
}

// ==========================================================================================================
// [4] Instanciación y Registro Estático de Fábrica
// ==========================================================================================================

console.log('[1] REGISTRO ESTÁTICO DE FÁBRICA\n');
console.log('📌 Coches totales al inicio:', Car.getTotalCars()); // 0

const myCar: Car = new Car('Toyota', 'Corolla', 2026);
const secondCar: Car = new Car('Honda', 'Civic', 2025);

console.log('🚗 Coches totales creados:', Car.getTotalCars()); // 2
console.log('📅 Fecha de creación (myCar):', myCar.createdAt.toISOString());

// ==========================================================================================================
// [5] Simulación de Conducción Normal (myCar)
// ==========================================================================================================

console.log('\n\n[2] SIMULACIÓN DE CONDUCCIÓN (myCar)\n');
myCar.fillTank(50);
myCar.startEngine();
myCar.accelerate(80);
myCar.brake(30);
console.log(`\n✅ Estado final (myCar): ${myCar.getInfo()}`);

// ==========================================================================================================
// [6] Pruebas de Validación Defensiva y Aislamiento de Instancias (secondCar)
// ==========================================================================================================

console.log('\n\n[3] CASOS BORDE Y AISLAMIENTO DE ESTADO (secondCar)\n');
secondCar.startEngine(); // Debe fallar porque su tanque está en 0%
secondCar.accelerate(40); // Debe fallar porque el motor sigue apagado
secondCar.fillTank(150); // Debe limitar el repostaje al máximo de 100%
secondCar.startEngine();
secondCar.startEngine(); // Debe avisar que ya está encendido
secondCar.accelerate(300); // Debe limitar la velocidad máxima a 220 km/h
console.log(`\n💼 Estado final (secondCar): ${secondCar.getInfo()}`);
