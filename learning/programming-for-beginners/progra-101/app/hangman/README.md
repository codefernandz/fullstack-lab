# Hangman — Juego del ahorcado

Aplicación interactiva del juego del ahorcado, desarrollada con React, TypeScript y Vite. La interfaz y los mensajes del juego están en español.

## Cómo jugar

1. El juego selecciona al azar una palabra del banco de términos tecnológicos.
2. Elige letras con el teclado en pantalla. El alfabeto incluye la `Ñ`.
3. Las letras correctas se revelan en la palabra. Cada letra incorrecta suma un intento.
4. Gana al descubrir la palabra antes de llegar al máximo de **9 intentos fallidos**. Si los agotas, el juego revela la palabra.
5. Pulsa **¿Nuevo juego?** para empezar otra partida.

Las letras ya elegidas quedan deshabilitadas y la ilustración SVG del ahorcado progresa con los intentos fallidos.

## Requisitos

- Node.js
- npm

## Instalación y desarrollo

Desde esta carpeta:

```bash
npm install
npm run dev
```

Abre en el navegador la dirección local que muestra Vite.

## Comandos

```bash
npm run dev      # Inicia el servidor de desarrollo
npm run build    # Comprueba TypeScript y genera la versión de producción
npm run lint     # Ejecuta ESLint
npm run preview  # Previsualiza la compilación de producción
```

## Estructura de `src`

| Ruta                                                             | Responsabilidad                                                         |
| ---------------------------------------------------------------- | ----------------------------------------------------------------------- |
| [`App.tsx`](./src/App.tsx)                                       | Ensambla la pantalla y conecta los componentes con la lógica del juego. |
| [`hooks/useHangman.ts`](./src/hooks/useHangman.ts)               | Mantiene el estado, valida las letras y determina victoria o derrota.   |
| [`helper/randomWord.ts`](./src/helper/randomWord.ts)             | Contiene el banco y la selección aleatoria de palabras.                 |
| [`helper/letters.ts`](./src/helper/letters.ts)                   | Define el alfabeto usado por el teclado.                                |
| [`components/Keyboard.tsx`](./src/components/Keyboard.tsx)       | Muestra las letras disponibles y gestiona su selección.                 |
| [`components/WordDisplay.tsx`](./src/components/WordDisplay.tsx) | Muestra la palabra oculta y el contador de intentos.                    |
| [`components/GameStatus.tsx`](./src/components/GameStatus.tsx)   | Presenta el mensaje final de victoria o derrota.                        |
| [`components/HangImage.tsx`](./src/components/HangImage.tsx)     | Dibuja las etapas del ahorcado como SVG.                                |
| [`App.css`](./src/App.css) y [`index.css`](./src/index.css)      | Estilos de la interfaz y configuración visual global.                   |
