// EJERCICIO 04

// ================================================================================
// En este ejercicio, simplifica la lógica de cada función manteniendo su mismo
// comportamiento y sus resultados.
// ================================================================================

// ================================================================================
// 4.1 Simplifica la función para resolver la triple condicional dentro del if.
// ================================================================================
// Resolver sin la triple condicional dentro del if
// includes? arrays?
function _isRedFruit(fruit: string): boolean {
  if (fruit === 'manzana' || fruit === 'cereza' || fruit === 'ciruela') {
    return true;
  } else {
    return false;
  }
}

// TODO: simplifica la función sin cambiar su comportamiento.
function isRedFruit(fruit: string): boolean {
  const redFruits = ['manzana', 'cereza', 'ciruela'];
  return redFruits.includes(fruit);
}

// ================================================================================
// 4.2 Simplifica la función que devuelve las frutas según su color.
// ================================================================================
// Simplificar esta función
// switch? Object literal? validar posibles colores
function _getFruitsByColor(color: string): string[] {
  if (color === 'red') {
    return ['manzana', 'fresa'];
  } else if (color === 'yellow') {
    return ['piña', 'banana'];
  } else if (color === 'purple') {
    return ['moras', 'uvas'];
  } else {
    throw Error('the color must be: red, yellow, purple');
  }
}

// TODO: simplifica la función manteniendo los mismos colores y resultados.
type FruitColor = 'red' | 'yellow' | 'purple';

function getFruitsByColor(color: FruitColor): string[] {
  const fruitsByColor = {
    red: ['manzana', 'fresa'],
    yellow: ['piña', 'banana'],
    purple: ['moras', 'uvas'],
  };

  if (!Object.keys(fruitsByColor).includes(color)) {
    throw Error('the color must be: red, yellow, purple');
  }

  return fruitsByColor[color];
}

// ================================================================================
// 4.3 Simplifica la función que devuelve el estado de los pasos de trabajo.
// ================================================================================
// Simplificar esta función
let isFirstStepWorking = true;
let isSecondStepWorking = true;
let isThirdStepWorking = true;
let isFourthStepWorking = true;

function _workingSteps() {
  if (isFirstStepWorking === true) {
    if (isSecondStepWorking === true) {
      if (isThirdStepWorking === true) {
        if (isFourthStepWorking === true) {
          return 'Working properly!';
        } else {
          return 'Fourth step broken.';
        }
      } else {
        return 'Third step broken.';
      }
    } else {
      return 'Second step broken.';
    }
  } else {
    return 'First step broken.';
  }
}

// TODO: simplifica la función manteniendo los mismos mensajes de resultado.
function workingSteps() {
  if (!isFirstStepWorking) return 'First step broken.';
  if (!isSecondStepWorking) return 'Second step broken.';
  if (!isThirdStepWorking) return 'Third step broken.';
  if (!isFourthStepWorking) return 'Fourth step broken.';

  return 'Working properly!';
}

// ================================================================================
// Pruebas manuales
// ================================================================================

// isRedFruit
console.log({ isRedFruit: isRedFruit('cereza'), fruit: 'cereza' }); // true
console.log({ isRedFruit: isRedFruit('piña'), fruit: 'piña' }); // false

//getFruitsByColor
console.log({ redFruits: getFruitsByColor('red') }); // ['manzana', 'fresa']
console.log({ yellowFruits: getFruitsByColor('yellow') }); // ['piña', 'banana']
console.log({ purpleFruits: getFruitsByColor('purple') }); // ['moras', 'uvas']
// console.log({ pinkFruits: getFruitsByColor('pink') }); // Error: the color must be: red, yellow, purple

// workingSteps
console.log({ workingSteps: workingSteps() }); // Cambiar los valores de la línea 31 y esperar los resultados
