# Taller de ramas, merges, conflictos y tags

Este taller usa la historia de la Iniciativa Fénix para practicar Git. La carpeta se entrega sin `.git`; los comandos siguientes inicializan un repositorio local cuando estés listo.

## 1. Inicializar y crear la versión base

Desde esta carpeta:

```bash
git init
git branch -M main
git status --short
git status --ignored --short
git check-ignore -v .env node_modules/@legion/mission-record/package.json dist/dashboard.html logs/local-debug.log
```

`logs/mission.log` es la excepción versionada. Añade los archivos y revisa lo que se incluirá antes de crear el commit:

```bash
git add .
git status --short
git commit -m "feat(legion): establish the Phoenix Initiative"
git tag -a v2.0.0 -m "Legion of Doom v2.0.0 starting point"
```

Si `.env`, `node_modules/`, `dist/` o `logs/local-debug.log` aparecen preparados, revisa `.gitignore` antes de continuar. No fuerces archivos locales al repositorio.

## 2. Crear ramas y unir cambios independientes

Primera rama: documenta la revisión de la Base Lunar en `hideouts/lunar-base.md`.

```bash
git switch -c feature/lunar-base-recovery
```

Edita el documento, guarda el cambio y crea un commit:

```bash
git add hideouts/lunar-base.md
git commit -m "docs(legion): record Lunar Base recovery checks"
git switch main
git merge --no-ff feature/lunar-base-recovery -m "merge: integrate Lunar Base recovery"
```

Segunda rama: añade a `hideouts/forbidden-fortress.md` un acuerdo del Consejo sobre la revisión de misiones. Después, intégrala también en `main`:

```bash
git switch -c feature/council-review
```

```bash
git add hideouts/forbidden-fortress.md
git commit -m "docs(legion): define Council review process"
git switch main
git merge --no-ff feature/council-review -m "merge: integrate Council review process"
```

Al trabajar en archivos distintos, ambos merges deberían ser limpios.

## 3. Provocar un conflicto de estado

Desde `main`, crea dos ramas. En ambas cambiarás la línea `status` de la misión `PSC-002` en `missions.yaml`, pero elegirás un valor diferente.

```bash
git switch -c feature/glaciar-demo
```

Cambia el estado de `PSC-002` de `under-review` a `ready-for-review` y crea el commit:

```bash
git add missions.yaml
git commit -m "feat(legion): prepare Glaciar-1 review"
```

Antes de fusionar esa rama, vuelve a `main` y crea la segunda rama desde el mismo punto:

```bash
git switch main
git switch -c fix/glaciar-pause
```

En `missions.yaml`, cambia el mismo estado de `under-review` a `paused`, y crea otro commit:

```bash
git add missions.yaml
git commit -m "fix(legion): pause Glaciar-1 pending inspection"
```

## 4. Integrar y resolver el conflicto

Ahora integra primero la rama de revisión y luego intenta integrar la pausa:

```bash
git switch main
git merge --no-ff feature/glaciar-demo -m "merge: prepare Glaciar-1 review"
git merge --no-ff fix/glaciar-pause
```

El segundo merge debe detenerse porque las ramas cambiaron la misma línea. Abre `missions.yaml`, lee ambas propuestas y deja un solo estado: `under-review`. Esta decisión mantiene el prototipo detenido hasta que el Consejo revise la estación; no significa que la demostración esté aprobada.

Elimina los marcadores de conflicto y termina el merge:

```bash
git add missions.yaml
git merge --continue
git status
git log --oneline --graph --decorate --all
```

## 5. Crear y revisar un tag

Marca el resultado del taller con un tag anotado:

```bash
git tag -a v2.1.0 -m "Phoenix Initiative review milestone"
git show v2.1.0
git tag --list
```

Un tag marca un commit concreto; no se mueve como una rama. Para inspeccionar el punto de partida:

```bash
git show v2.0.0
```

## 6. Revisar y limpiar las ramas

Antes de borrar ramas, confirma que los cambios están integrados y que el árbol está limpio:

```bash
git status
git branch --merged
```

Cuando hayas comprobado los merges, puedes borrar las ramas de práctica:

```bash
git branch -d feature/lunar-base-recovery
git branch -d feature/council-review
git branch -d feature/glaciar-demo
git branch -d fix/glaciar-pause
```

No uses `git branch -D` para saltarte una verificación de cambios no integrados.
