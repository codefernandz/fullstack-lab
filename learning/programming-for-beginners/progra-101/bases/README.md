# 🧱 Fundamentos de Programación en TypeScript

Esta carpeta contiene los ejemplos introductorios del módulo **Progra 101**. Los archivos presentan la sintaxis base de TypeScript, estructuras de control, funciones, colecciones, objetos y programación orientada a objetos mediante ejemplos ejecutables desde consola.

Todos los ejemplos aplican tipado explícito y dejan documentado el objetivo de cada sección dentro del propio código.

---

## 📋 Índice de ejemplos

| Archivo                                          | Tema                             | Contenido principal                                                                          |
| :----------------------------------------------- | :------------------------------- | :------------------------------------------------------------------------------------------- |
| [`01-basic-types.ts`](./01-basic-types.ts)       | Tipos primitivos                 | `string`, `number`, `boolean`, template literals y operador de negación.                     |
| [`02-if-else.ts`](./02-if-else.ts)               | Condicionales                    | `if`, `else if`, `else`, validación de rangos, tipos literales y operador ternario.          |
| [`03-switch.ts`](./03-switch.ts)                 | Selección múltiple               | `switch`, `case`, `break`, `default`, funciones puras y búsquedas con `Record`.              |
| [`04-loops-while.ts`](./04-loops-while.ts)       | Ciclos `while`                   | Ciclos controlados por condición, validación defensiva y `do-while`.                         |
| [`05-for-loop.ts`](./05-for-loop.ts)             | Ciclos `for`                     | `continue`, `break`, tablas de multiplicar y generación pura de datos.                       |
| [`06-line-counter.ts`](./06-line-counter.ts)     | Estado y closures                | Estado externo e impuro, funciones puras, composición y encapsulamiento.                     |
| [`07-functions.ts`](./07-functions.ts)           | Funciones                        | Parámetros opcionales, valores por defecto, retornos, arrow functions y objetos tipados.     |
| [`08-math-helpers.ts`](./08-math-helpers.ts)     | Módulo de operaciones            | Exportación de funciones puras para sumar, restar, multiplicar y dividir.                    |
| [`09-import-export.ts`](./09-import-export.ts)   | Módulos ES                       | Named imports, operaciones importadas y manejo de errores con `try/catch`.                   |
| [`10-arrays.ts`](./10-arrays.ts)                 | Arreglos                         | Colecciones tipadas, `for`, `for...of`, `forEach` y arreglos de objetos.                     |
| [`11-object-literal.ts`](./11-object-literal.ts) | Objetos literales                | Interfaces, objetos con métodos, `this`, desestructuración y funciones puras.                |
| [`12-array-objects.ts`](./12-array-objects.ts)   | Colecciones de objetos           | Interfaces, `forEach`, `filter`, `map`, `find` y consultas inmutables.                       |
| [`13-classes.ts`](./13-classes.ts)               | Programación orientada a objetos | Clases, propiedades públicas y privadas, `readonly`, métodos estáticos y estado encapsulado. |

---

## 🚀 Ejecutar los ejemplos

Desde la raíz del repositorio puedes ejecutar cada archivo con `tsx`:

```bash
npx tsx learning/programming-for-beginners/progra-101/bases/01-basic-types.ts
npx tsx learning/programming-for-beginners/progra-101/bases/13-classes.ts
npx tsx learning/programming-for-beginners/progra-101/bases/09-import-export.ts
```

También puedes situarte dentro de esta carpeta y usar una ruta relativa:

```bash
cd learning/programming-for-beginners/progra-101/bases
npx tsx 07-functions.ts
npx tsx 12-array-objects.ts
```

---

## 📌 Conceptos trabajados

- Tipado explícito e inferencia en variables y funciones.
- Constantes y variables mutables con `const` y `let`.
- Condiciones con `if`, `switch`, operadores lógicos y ternario.
- Ciclos `while`, `do-while`, `for`, `continue` y `break`.
- Parámetros opcionales, valores por defecto y tipos de retorno.
- Funciones puras, funciones envoltorio y closures.
- Importación y exportación de módulos.
- Arreglos simples y arreglos de objetos tipados.
- Iteración imperativa y métodos funcionales.
- Interfaces, objetos literales y desestructuración.
- Clases, encapsulación, propiedades estáticas y validación defensiva.

---

## 🔗 Navegación

- **Fundamentos:** carpeta actual.
- **Práctica:** [Ejercicios de lógica](../logic/README.md).
- **Curso:** [Progra 101](../).
