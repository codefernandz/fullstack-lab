# 🧠 Ejercicios de Lógica de Programación en TypeScript

Esta carpeta contiene nueve ejercicios prácticos resueltos en **TypeScript** para reforzar la lógica de programación, las operaciones aritméticas, el control de flujo, la manipulación de arreglos y el diseño de funciones puras con tipado estricto.

Cada archivo es independiente y imprime sus datos de entrada, el proceso y el resultado en consola.

---

## 📋 Índice de ejercicios

|   #    | Archivo                                                      | Objetivo                                                                    | Conceptos clave                                           |
| :----: | :----------------------------------------------------------- | :-------------------------------------------------------------------------- | :-------------------------------------------------------- |
| **01** | [`01-pounds-to-kilograms.ts`](./01-pounds-to-kilograms.ts)   | Convierte 150 libras a kilogramos usando el factor `0.453592`.              | Constantes, variables `number` y multiplicación.          |
| **02** | [`02-kilometers-to-miles.ts`](./02-kilometers-to-miles.ts)   | Convierte 10 kilómetros a millas usando el factor `0.62`.                   | Factores de conversión y tipado numérico.                 |
| **03** | [`03-triangle-area.ts`](./03-triangle-area.ts)               | Calcula el área de un triángulo de base `10` y altura `5`.                  | Fórmulas geométricas y precedencia de operadores.         |
| **04** | [`04-max-number.ts`](./04-max-number.ts)                     | Encuentra el número mayor de un arreglo.                                    | Ciclo `for`, condición `if` y variable auxiliar.          |
| **05** | [`05-even-and-odd.ts`](./05-even-and-odd.ts)                 | Clasifica cada elemento de un arreglo como par o impar.                     | Operador módulo (`%`) e igualdad estricta (`===`).        |
| **06** | [`06-multiplication-table.ts`](./06-multiplication-table.ts) | Genera una matriz de multiplicar de `5 x 5`.                                | Ciclos `for` anidados y acumulación de texto.             |
| **07** | [`07-max-function.ts`](./07-max-function.ts)                 | Implementa una función `max(a, b, c)` que retorna el mayor de tres números. | Funciones puras, parámetros y retorno explícito.          |
| **08** | [`08-largest-name.ts`](./08-largest-name.ts)                 | Retorna el nombre con mayor cantidad de caracteres de un arreglo.           | `.forEach()`, `.length`, validación y retorno.            |
| **09** | [`09-filter-heroes.ts`](./09-filter-heroes.ts)               | Filtra los nombres que comienzan por una letra indicada.                    | `.startsWith()`, `.toUpperCase()`, `.trim()` y `.push()`. |

---

## 🚀 Ejecutar los ejercicios

Ejecuta un archivo desde la raíz del repositorio:

```bash
npx tsx learning/programming-for-beginners/progra-101/logic/01-pounds-to-kilograms.ts
npx tsx learning/programming-for-beginners/progra-101/logic/09-filter-heroes.ts
```

También puedes entrar a esta carpeta y ejecutar los ejemplos con rutas relativas:

```bash
cd learning/programming-for-beginners/progra-101/logic
npx tsx 04-max-number.ts
npx tsx 07-max-function.ts
```

---

## 🛠️ Estándares aplicados

- **Tipado estricto:** Variables, parámetros y retornos cuentan con tipos explícitos como `number` y `string`.
- **Constantes por defecto:** Uso de `const` para datos que no deben reasignarse.
- **Código modular:** Los ejercicios que realizan cálculos reutilizables están separados en funciones puras.
- **Comparaciones claras:** Uso de operadores como `===` y `%` sin conversiones implícitas.
- **Validación defensiva:** Comprobación de arreglos vacíos, parámetros inválidos y divisores cero.
- **Nombres descriptivos:** Identificadores en inglés y comentarios técnicos en español.

---

## 🧩 Patrones de resolución

Los ejercicios utilizan varios patrones que conviene identificar:

- **Conversión directa:** multiplicar un valor por un factor constante.
- **Recorrido de arreglos:** recorrer elementos para comparar, clasificar o acumular datos.
- **Inicialización con el primer elemento:** usar una referencia válida antes de iniciar una comparación.
- **Ciclos anidados:** recorrer filas y columnas en una matriz de multiplicación.
- **Funciones puras:** recibir datos, procesarlos y retornar un resultado sin modificar entradas.
- **Filtrado:** crear un nuevo arreglo con las coincidencias encontradas.
- **Normalización de texto:** aplicar `trim()` y `toUpperCase()` antes de comparar cadenas.

---

## 🔗 Navegación

- **Fundamentos:** [Conceptos base](../bases/README.md).
- **Práctica:** carpeta actual.
- **Curso:** [Progra 101](../).
