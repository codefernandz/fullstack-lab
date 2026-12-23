# Asteroids

> _"En el espacio no hay fricción: impulsa tu nave, esquiva los asteroides y sobrevive al siguiente nivel."_

Clon del clásico arcade **Asteroids** construido con HTML5 Canvas y JavaScript puro. Este ejercicio forma parte del laboratorio de Git y GitHub de [fullstack-lab](../../../../README.md).

## Demo

- [Jugar en GitHub Pages](https://klerith.github.io/claude-asteroids/)
- Repositorio remoto: [Klerith/claude-asteroids](https://github.com/Klerith/claude-asteroids)

## El juego

Pilotarás una nave dentro de un campo de asteroides con bordes envolventes: los objetos que salen por un lado reaparecen por el lado contrario.

Cada asteroide grande se divide en dos medianos al destruirse, y cada mediano puede dividirse en dos pequeños. A medida que avances, aparecerán más asteroides y el juego aumentará su dificultad.

## Características

- Movimiento de nave con inercia y arrastre
- Rotación, propulsión y disparos
- Bordes de pantalla envolventes
- Asteroides con formas irregulares y tres tamaños
- Fragmentación de asteroides al ser destruidos
- Partículas al destruir asteroides y perder la nave
- HUD responsive con puntuación, nivel, vidas y registro de eventos
- Tres vidas e invencibilidad temporal al reaparecer
- Sistema de niveles y puntuación
- Reinicio desde el HUD o después de perder

## Controles

| Tecla     | Acción               |
| --------- | -------------------- |
| `←`       | Girar a la izquierda |
| `→`       | Girar a la derecha   |
| `↑`       | Activar propulsor    |
| `Espacio` | Disparar             |

## Puntuación

| Asteroide destruido | Puntos |
| ------------------- | -----: |
| Grande              |     20 |
| Mediano             |     50 |
| Pequeño             |    100 |

## Tecnologías

- **HTML5** — estructura de la página
- **Canvas 2D** — renderizado del juego
- **JavaScript ES6** — lógica, física y control de estados
- **CSS** — presentación responsive estilo HUD
- Sin frameworks
- Sin bundler
- Sin dependencias de ejecución

## Estructura

```text
04-claude-asteroids/
├── .git/
├── favicon.svg
├── game.js
├── index.html
├── styles.css
└── README.md
```

## Ejecutar el proyecto

Como es una aplicación estática, puedes abrir [`index.html`](./index.html) directamente desde el navegador.

La partida comienza automáticamente. Usa el botón **Reiniciar partida** del HUD para empezar de nuevo en cualquier momento. También puedes iniciar un servidor local con `npx`:

```bash
npx serve .
```

Después visita `http://localhost:3000`.

## Contribuir mediante Git

Este ejercicio ya cuenta con un repositorio Git configurado y un remoto llamado `origin`.

Antes de realizar cambios, revisa el estado actual:

```bash
git status
git branch
git remote -v
```

Crea una rama para modificar el juego:

```bash
git switch -c feature/nueva-mejora
```

Cuando termines, registra tus cambios:

```bash
git add .
git commit -m "feat: mejorar el juego asteroids"
git push -u origin feature/nueva-mejora
```

También puedes añadir cambios y publicar una etiqueta:

```bash
git tag -a v1.0.0 -m "Primera versión estable"
git push origin v1.0.0
```
