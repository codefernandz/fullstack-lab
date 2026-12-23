// EJERCICIO 06

// ================================================================================
// En este ejercicio se presenta un diseño que NO aplica el principio de
// responsabilidad única (SRP). La clase UserSettings concentra múltiples
// responsabilidades: datos de persona, datos de usuario, credenciales,
// configuración, persistencia y notificaciones. Se amplía el ejemplo para
// evidenciar de forma clara la violación del principio.
// ================================================================================

// NO aplicado el principio de responsabilidad única (SRP)

type Gender = 'M' | 'F';

// ================================================================================
// 6.1 Person: datos personales básicos.
// ================================================================================
export class Person {
  constructor(
    public readonly firstName: string,
    public readonly lastName: string,
    public readonly gender: Gender,
    public readonly birthdate: Date
  ) {}

  /**
   * Devuelve el nombre completo de la persona.
   * Responsabilidad: formato de datos personales.
   */
  getFullName(): string {
    return `${this.firstName} ${this.lastName}`;
  }
}

// ================================================================================
// 6.2 User: datos de usuario + autenticación.
// ================================================================================
export class User extends Person {
  public lastAccess: Date;
  private failedAttempts = 0;

  constructor(
    public readonly email: string,
    public readonly role: string,
    firstName: string,
    lastName: string,
    gender: Gender,
    birthdate: Date
  ) {
    super(firstName, lastName, gender, birthdate);
    this.lastAccess = new Date();
  }

  /**
   * Verifica las credenciales del usuario.
   * NOTA (SRP): esta responsabilidad (autenticación) no debería vivir en la
   * entidad User; debería delegarse en un servicio de autenticación.
   *
   * @param password - Contraseña a verificar.
   * @returns `true` si las credenciales son válidas.
   */
  checkCredentials(password: string): boolean {
    if (password.length < 6) {
      this.failedAttempts++;
      return false;
    }
    this.failedAttempts = 0;
    this.lastAccess = new Date();
    return true;
  }

  /**
   * Indica si la cuenta está bloqueada por demasiados intentos fallidos.
   * NOTA (SRP): lógica de bloqueo de cuenta mezclada con la entidad.
   */
  isLocked(): boolean {
    return this.failedAttempts >= 3;
  }
}

// ================================================================================
// 6.3 UserSettings: datos de usuario + configuración + persistencia + notificación.
// ================================================================================
/**
 * UserSettings concentra responsabilidades de:
 *  - Persona (firstName, lastName, gender, birthdate)
 *  - Usuario (email, role, lastAccess, checkCredentials, isLocked)
 *  - Configuración (workingDirectory, lastOpenFolder, theme, language)
 *  - Persistencia (save, load)
 *  - Notificaciones (notify)
 *
 * Esto viola SRP: una clase debería tener una sola razón para cambiar.
 */
export class UserSettings extends User {
  private settings: Record<string, string> = {};

  constructor(
    public workingDirectory: string,
    public lastOpenFolder: string,
    public theme: 'light' | 'dark' = 'light',
    public language: string = 'es',
    email: string,
    role: string,
    firstName: string,
    lastName: string,
    gender: Gender,
    birthdate: Date
  ) {
    super(email, role, firstName, lastName, gender, birthdate);
  }

  /**
   * Cambia una preferencia de configuración.
   * Responsabilidad: configuración.
   */
  updateSetting(key: string, value: string): void {
    this.settings[key] = value;
  }

  /**
   * Persiste la configuración en disco.
   * NOTA (SRP): la persistencia no debería estar en una entidad de dominio.
   */
  save(): void {
    console.log(`Guardando configuración de ${this.email}...`);
  }

  /**
   * Carga la configuración desde disco.
   * NOTA (SRP): la carga no debería estar en una entidad de dominio.
   */
  load(): void {
    console.log(`Cargando configuración de ${this.email}...`);
  }

  /**
   * Envía una notificación al usuario.
   * NOTA (SRP): las notificaciones no deberían estar en una entidad de dominio.
   */
  notify(message: string): void {
    console.log(`Notificando a ${this.getFullName()}: ${message}`);
  }

  /**
   * Devuelve un resumen de la configuración actual.
   * Responsabilidad: presentación de datos.
   */
  getSummary(): string {
    return [
      `Usuario: ${this.getFullName()} <${this.email}>`,
      `Rol: ${this.role}`,
      `Directorio: ${this.workingDirectory}`,
      `Última carpeta: ${this.lastOpenFolder}`,
      `Tema: ${this.theme}`,
      `Idioma: ${this.language}`,
    ].join('\n');
  }
}

// ================================================================================
// 6.4 Instancia de ejemplo.
// ================================================================================
const userSettings = new UserSettings(
  '/user/home',
  '/home',
  'dark',
  'es',
  'luis.fernandez@dev.com',
  'Admin',
  'Luis',
  'Fernandez',
  'M',
  new Date('1993-09-11')
);

userSettings.updateSetting('fontSize', '14');
userSettings.save();
userSettings.load();
userSettings.notify('Bienvenido de nuevo');
console.log(userSettings.checkCredentials('secret123'));
console.log(userSettings.getSummary());
console.log({ userSettings });
