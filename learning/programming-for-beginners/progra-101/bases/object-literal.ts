// ==========================================================================================================
// Objetos Literales e Interfaces en TypeScript
// ==========================================================================================================
// [1] Define interfaces estrictas para garantizar el contrato de tipos de cada entidad
// [2] Declara objetos literales utilizando 'const' para proteger la referencia en memoria
// [3] Accede a propiedades, ejecuta métodos internos con 'this' y usa desestructuración limpia
// [4] Implementa funciones puras tipadas para procesar y formatear datos de los objetos
// [5] Nota técnica: 'const' en un objeto impide reasignar la variable, pero permite mutar sus propiedades
// ==========================================================================================================

// ==========================================================================================================
// [1] Definición de Interfaces (Contratos de Tipado)
// ==========================================================================================================

// Definimos la estructura exacta que deben cumplir nuestros objetos en TypeScript
interface Person {
  firstName: string;
  lastName: string;
  email: string;
  age: number;
  isActive: boolean;
  skills: string[];
  getFullName(): string;
}

interface Car {
  brand: string;
  model: string;
  year: number;
  color: string;
  isRunning: boolean;
}

interface SmartTv {
  brand: string;
  screenSizeInches: number;
  resolution: string;
  isWifiConnected: boolean;
  installedApps: string[];
}

interface YoutubeVideo {
  title: string;
  channel: string;
  durationSeconds: number;
  views: number;
  isPublic: boolean;
}

// ==========================================================================================================
// [2] Objeto con Métodos Internos y Acceso a Propiedades (Person)
// ==========================================================================================================

// Usamos 'const' por buena práctica para evitar que 'person' sea sobrescrito por otro tipo de dato
const person: Person = {
  firstName: 'Luis',
  lastName: 'Fernandez',
  email: 'luis.fernandez@lab.dev',
  age: 33,
  isActive: true,
  skills: ['TypeScript', 'JavaScript'],
  getFullName(): string {
    return `${this.firstName} ${this.lastName}`;
  },
};

console.log('[1] INSPECCIÓN Y MÉTODOS DE PERSONA\n');
console.log('📌 Objeto completo:', person);
console.log(`🔤 Nombre en mayúsculas: ${person.firstName.toUpperCase()}`);
console.log(`✅ Nombre completo (método): ${person.getFullName()}`);

// ==========================================================================================================
// [3] Modelado de Entidades del Mundo Real (Car, SmartTv y YoutubeVideo)
// ==========================================================================================================

const car: Car = {
  brand: 'Toyota',
  model: 'Corolla',
  year: 2024,
  color: 'White',
  isRunning: false,
};

const smartTv: SmartTv = {
  brand: 'Samsung',
  screenSizeInches: 55,
  resolution: '4K',
  isWifiConnected: true,
  installedApps: ['Netflix', 'YouTube', 'Prime Video'],
};

const youtubeVideo: YoutubeVideo = {
  title: 'Learn JavaScript from Scratch',
  channel: 'EasyCode',
  durationSeconds: 720,
  views: 15400,
  isPublic: true,
};

console.log('\n\n[2] MODELADO DE ENTIDADES DEL MUNDO REAL\n');
console.log(`🚗 Vehículo: ${car.brand} ${car.model} (${car.year}) — Color: ${car.color}`);
console.log(`📺 Televisor: ${smartTv.brand} ${smartTv.screenSizeInches}" (${smartTv.resolution})`);
console.log(`🎬 Video: "${youtubeVideo.title}" por ${youtubeVideo.channel}`);

// ==========================================================================================================
// [4] Nivel Profesional: Funciones Puras con Desestructuración de Objetos
// ==========================================================================================================

// Función pura que recibe un objeto 'YoutubeVideo' y formatea su duración de segundos a minutos
function formatVideoSummary({ title, channel, durationSeconds, views }: YoutubeVideo): string {
  const durationMinutes: number = Math.floor(durationSeconds / 60);
  return `"${title}" (${channel}) | Duración: ${durationMinutes} min | Vistas: ${views.toLocaleString()}`;
}

// Función pura que verifica el estado de encendido de un vehículo sin mutar el objeto original
function getCarStatus({ brand, model, isRunning }: Car): string {
  return isRunning
    ? `🟢 El ${brand} ${model} está encendido y listo para conducir`
    : `🔴 El ${brand} ${model} tiene el motor apagado`;
}

console.log('\n\n[3] PROCESAMIENTO PROFESIONAL CON FUNCIONES PURAS\n');
console.log(`📊 Resumen de video: ${formatVideoSummary(youtubeVideo)}`);
console.log(`🔑 Estado del auto: ${getCarStatus(car)}`);
