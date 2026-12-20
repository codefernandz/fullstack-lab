# Principios SOLID y Clean Code

Base de práctica en TypeScript y Vite para los ejercicios del curso.

## Requisitos

- Node.js 22.12 o posterior.
- Yarn 1.22.22 (la versión asociada al archivo `yarn.lock`).

## Preparación

```bash
yarn install --frozen-lockfile
yarn dev
```

Vite muestra en la terminal la dirección local para abrir el proyecto.

## Comandos

| Comando          | Uso                                                               |
| ---------------- | ----------------------------------------------------------------- |
| `yarn dev`       | Inicia el servidor de desarrollo.                                 |
| `yarn dev:tsx`   | Ejecuta `index.ts` con tsx y reinicia al detectar cambios.        |
| `yarn build`     | Comprueba los tipos y genera la versión de producción en `dist/`. |
| `yarn preview`   | Sirve localmente la compilación de producción.                    |
| `yarn typecheck` | Ejecuta solo la comprobación de TypeScript.                       |

## Criterios para los ejercicios

- Mantén las reglas de negocio separadas del DOM y de los detalles de entrada/salida.
- Prefiere funciones y módulos pequeños con responsabilidades claras.
- Añade pruebas que describan el comportamiento observable de cada ejercicio.
- Crea carpetas y capas cuando el problema lo justifique; evita abstraer antes de tener una necesidad real.
