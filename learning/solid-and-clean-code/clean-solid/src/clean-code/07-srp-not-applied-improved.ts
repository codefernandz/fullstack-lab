// EJERCICIO 07

// ================================================================================
// En este ejercicio se presenta un diseño que NO aplica el principio de
// responsabilidad única (SRP). La clase UserSettings concentra múltiples
// responsabilidades: datos de persona, datos de usuario, credenciales,
// configuración, persistencia y notificaciones. Se mejoró la estructura
// (props objects e interfaces) pero se mantiene la violación de SRP de forma
// intencionada para evidenciar el problema.
// ================================================================================

// NO aplicado el principio de responsabilidad única (SRP)

type Gender = 'M' | 'F';

// ================================================================================
// 7.1 Person: datos personales básicos.
// ================================================================================
interface PersonProps {
  firstName: string;
  lastName: string;
  gender: Gender;
  birthdate: Date;
}

export class Person {
  public firstName: string;
  public lastName: string;
  public gender: Gender;
  public birthdate: Date;

  constructor({ firstName, lastName, gender, birthdate }: PersonProps) {
    this.firstName = firstName;
    this.lastName = lastName;
    this.gender = gender;
    this.birthdate = birthdate;
  }

  /**
   * Devuelve el nombre completo de la persona.
   * Responsabilidad: formato de datos personales.
   */
  getFullName(): string {
    return `${this.firstName} ${this.lastName}`;
  }
}

// ================================================================================
// 7.2 User: datos de usuario + autenticación.
// ================================================================================
interface UserProps extends PersonProps {
  email: string;
}

export class User extends Person {
  public email: string;
  public lastAccess: Date;
  private failedAttempts = 0;

  constructor({ firstName, lastName, gender, birthdate, email }: UserProps) {
    super({ firstName, lastName, gender, birthdate });
    this.lastAccess = new Date();
    this.email = email;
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
// 7.3 UserSettings: datos de usuario + configuración + persistencia + notificación.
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
interface UserSettingsProps extends UserProps {
  workingDirectory: string;
  lastOpenFolder: string;
  theme: string;
  language: string;
  role: string;
}

export class UserSettings extends User {
  private settings: Record<string, string> = {};

  public workingDirectory: string;
  public lastOpenFolder: string;
  public theme: string;
  public language: string;
  public role: string;

  constructor({
    workingDirectory,
    lastOpenFolder,
    theme,
    language,
    role,
    email,
    firstName,
    lastName,
    gender,
    birthdate,
  }: UserSettingsProps) {
    super({ email, firstName, lastName, gender, birthdate });
    this.workingDirectory = workingDirectory;
    this.lastOpenFolder = lastOpenFolder;
    this.theme = theme;
    this.language = language;
    this.role = role;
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
// 7.4 Instancia de ejemplo.
// ================================================================================
const userSettings = new UserSettings({
  workingDirectory: '/user/home',
  lastOpenFolder: '/home',
  theme: 'dark',
  language: 'es',
  role: 'Admin',
  email: 'luis.fernandez@dev.com',
  firstName: 'Luis',
  lastName: 'Fernandez',
  gender: 'M',
  birthdate: new Date('1993-09-11'),
});

userSettings.updateSetting('fontSize', '14');
userSettings.save();
userSettings.load();
userSettings.notify('Bienvenido de nuevo');
console.log(userSettings.checkCredentials('secret123'));
console.log(userSettings.getSummary());
console.log({ userSettings });
