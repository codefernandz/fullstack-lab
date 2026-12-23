# La Legión del Mal: continuación

> _"Un plan puede fracasar. La organización aprende, cambia de rumbo y vuelve a intentarlo."_
> — Lex Luthor

## Continuación del ejercicio 02

Este ejercicio continúa la historia de [`02-legion-of-doom`](../02-legion-of-doom/README.md). Tras los planes de la Operación Banco Mundial, Glaciar-1 y el Proyecto Krypton, la Legión tiene que afrontar las consecuencias de sus primeras decisiones:

- La Operación Banco Mundial se cancela antes de la ejecución: las señales de alerta alrededor de la misión atraen la atención de Batman e Iron Man.
- Las pruebas de Glaciar-1 quedan suspendidas después de que una tormenta dañe las comunicaciones de la Base Lunar. El satélite no llega a lanzarse.
- El Proyecto Krypton se aplaza. Mystique recomienda no iniciar una operación de infiltración mientras el Consejo siga discutiendo sobre la seguridad de sus propios archivos.
- Lex Luthor convoca una reunión en la Fortaleza Prohibida. El nuevo objetivo es recuperar los componentes de Glaciar-1, reparar la base y demostrar que la Legión puede coordinarse sin revelar su ubicación.

La historia de este repositorio se centra en la reorganización de la Legión: Brainiac prepara un inventario actualizado, Magneto coordina el traslado de suministros, Mystique revisa las comunicaciones y Doctor Doom vuelve a evaluar el prototipo. Joker, por su parte, propone una ceremonia de lanzamiento con fuegos artificiales y recibe un firme "no" del Consejo.

## El ejercicio

Este proyecto es documentación ficticia para practicar:

- ramas de trabajo y merges;
- resolución de un conflicto entre estados de una misión;
- tags para marcar versiones;
- reglas de `.gitignore` para archivos locales y generados.

La carpeta se entrega **sin un `.git` propio**. Cuando quieras practicar, puedes inicializar el repositorio desde aquí con `git init`. No es una aplicación; `node_modules/` y `dist/` son muestras locales para entender qué suele excluirse del control de versiones.

## Estructura

```text
03-phoenix-initiative/
├── docs/                 # Taller guiado de Git
├── hideouts/             # Base Lunar y Fortaleza Prohibida
├── intelligence/         # Informe ficticio sobre la alianza de héroes
├── logs/                 # Registro de muestra y log local ignorado
├── members/              # Fichas del Consejo
├── plans/                # Operaciones de la nueva etapa
├── dist/                 # Salida local de ejemplo; ignorada por Git
├── node_modules/         # Dependencia ficticia; ignorada por Git
├── .env                  # Configuración local de ejemplo; ignorada
├── .env.example          # Plantilla sin credenciales
├── .gitignore
├── missions.yaml         # Estado global de las misiones
└── README.md
```

Los nombres de carpetas, archivos y campos técnicos están en inglés. La narración de los documentos Markdown está en español.

## Configuración de ejemplo

`.env` contiene solamente valores ficticios para practicar archivos ignorados. No son credenciales y no deben reemplazarse por secretos reales. Para crear una configuración local desde la plantilla:

```bash
cp .env.example .env
```

El `.gitignore` excluye `.env`, `node_modules/`, `dist/` y los logs locales. `logs/mission.log` es una excepción intencional para que haya un log ficticio versionable y otro local ignorado con el que probar las reglas.

Comprueba qué rutas se ignoran:

```bash
git status --short
git status --ignored --short
git check-ignore -v .env node_modules/@legion/mission-record/package.json dist/dashboard.html logs/local-debug.log
```

## Empezar la práctica de Git

Inicializa el repositorio solo cuando quieras comenzar el ejercicio:

```bash
git init
git add .
git status --short
git commit -m "feat(legion): establish the next chapter"
```

Después sigue [`docs/git-branching-workshop.md`](./docs/git-branching-workshop.md) para crear ramas, integrar cambios, provocar y resolver el conflicto de Glaciar-1, y crear tags.

## Estado al inicio de esta historia

Consulta [`missions.yaml`](./missions.yaml) para ver el estado completo: la Operación Banco Mundial está cancelada, Glaciar-1 está en revisión, el Proyecto Krypton está aplazado y la Operación Fénix coordina la recuperación de la Legión.
