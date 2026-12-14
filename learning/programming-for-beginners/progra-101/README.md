# Progra 101: Fundamentos de programación

Material práctico para aprender programación con TypeScript. El curso reúne ejemplos de fundamentos, ejercicios de lógica y una aplicación interactiva del juego del ahorcado.

## Contenido

### [Fundamentos de TypeScript](./bases/README.md)

13 ejemplos sobre tipos primitivos, condicionales, ciclos, funciones, módulos, arreglos, objetos e introducción a clases.

### [Ejercicios de lógica](./logic/README.md)

9 ejercicios para practicar conversiones, fórmulas, ciclos, arreglos y funciones.

### [Aplicación Hangman](./app/hangman/README.md)

Juego del ahorcado desarrollado con React, TypeScript y Vite. Incluye teclado en pantalla, selección aleatoria de palabras e ilustración SVG.

## Ejecutar los ejemplos de TypeScript

Desde la raíz del repositorio, ejecuta un archivo con `tsx`:

```bash
npx tsx learning/programming-for-beginners/progra-101/bases/01-basic-types.ts
npx tsx learning/programming-for-beginners/progra-101/logic/01-pounds-to-kilograms.ts
```

Para ejecutar el punto de entrada de Progra 101 una vez:

```bash
cd learning/programming-for-beginners/progra-101
npm start
```

Para ejecutarlo en modo watch:

```bash
cd learning/programming-for-beginners/progra-101
npm run dev
```

## Ejecutar Hangman

La aplicación tiene su propio `package.json`. Desde su carpeta, instala las dependencias y arranca Vite:

```bash
cd learning/programming-for-beginners/progra-101/app/hangman
npm install
npm run dev
```

Consulta el [README de Hangman](./app/hangman/README.md) para ver sus comandos, reglas y estructura.
