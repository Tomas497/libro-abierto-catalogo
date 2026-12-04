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

module.exports = { porAnio, bubbleSort, bubbleSortOriginal };
