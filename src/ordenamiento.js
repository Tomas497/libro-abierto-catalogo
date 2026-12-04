function porAnio(a, b) {
  return a.anio - b.anio; // negativo si a es mas viejo, positivo si es mas nuevo
}

function bubbleSortOriginal(arreglo, comparar) {
  const copia = [...arreglo]; // trabajo sobre una copia para no tocar el original
  let comparaciones = 0;
  let intercambios = 0;

  for (let i = 0; i < copia.length - 1; i++) {
    for (let j = 0; j < copia.length - 1 - i; j++) {
      comparaciones++;
      if (comparar(copia[j], copia[j + 1]) > 0) {
        [copia[j], copia[j + 1]] = [copia[j + 1], copia[j]];
        intercambios++;
      }
    }
  }

  return { arreglo: copia, comparaciones: comparaciones, intercambios: intercambios };
}

function bubbleSort(arreglo, comparar) {
  const copia = [...arreglo];
  let comparaciones = 0;
  let intercambios = 0;

  for (let i = 0; i < copia.length - 1; i++) {
    let huboIntercambio = false;
    for (let j = 0; j < copia.length - 1 - i; j++) {
      comparaciones++;
      if (comparar(copia[j], copia[j + 1]) > 0) {
        [copia[j], copia[j + 1]] = [copia[j + 1], copia[j]];
        intercambios++;
        huboIntercambio = true;
      }
    }
    if (!huboIntercambio) {
      break; // si no hubo cambios, ya esta ordenado
    }
  }

  return { arreglo: copia, comparaciones: comparaciones, intercambios: intercambios };
}

function selectionSort(arreglo, comparar) {
  const copia = [...arreglo];
  let comparaciones = 0;
  let intercambios = 0;

  for (let i = 0; i < copia.length - 1; i++) {
    let minimo = i;
    for (let j = i + 1; j < copia.length; j++) {
      comparaciones++;
      if (comparar(copia[j], copia[minimo]) < 0) {
        minimo = j;
      }
    }
    if (minimo !== i) {
      [copia[i], copia[minimo]] = [copia[minimo], copia[i]];
      intercambios++;
    }
  }

  return { arreglo: copia, comparaciones: comparaciones, intercambios: intercambios };
}

function insertionSort(arreglo, comparar) {
  const copia = [...arreglo];
  let comparaciones = 0;
  let intercambios = 0;

  for (let i = 1; i < copia.length; i++) {
    const actual = copia[i];
    let j = i - 1;

    while (j >= 0) {
      comparaciones++;
      if (comparar(copia[j], actual) > 0) {
        copia[j + 1] = copia[j]; // desplazo el mayor a la derecha
        intercambios++;
        j--;
      } else {
        break;
      }
    }

    copia[j + 1] = actual;
  }

  return { arreglo: copia, comparaciones: comparaciones, intercambios: intercambios };
}

module.exports = { porAnio, bubbleSort, bubbleSortOriginal, selectionSort, insertionSort };
