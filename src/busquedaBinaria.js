function ordenarPorIsbn(libros) {
  const copia = libros.slice(); // trabajo sobre una copia para no desordenar el original
  copia.sort(function (a, b) {
    return a.isbn.localeCompare(b.isbn); // comparo textos, no numeros
  });
  return copia;
}

function buscarPorIsbn(librosOrdenados, isbn) {
  const buscado = String(isbn);
  let inicio = 0;
  let fin = librosOrdenados.length - 1;
  let comparaciones = 0;

  while (inicio <= fin) {
    const medio = Math.floor((inicio + fin) / 2); // parto el rango en dos
    comparaciones++;
    const comparacion = librosOrdenados[medio].isbn.localeCompare(buscado);

    if (comparacion === 0) {
      return { libro: librosOrdenados[medio], comparaciones: comparaciones };
    }

    if (comparacion < 0) {
      inicio = medio + 1; // el isbn buscado esta a la derecha
    } else {
      fin = medio - 1; // el isbn buscado esta a la izquierda
    }
  }

  return { libro: null, comparaciones: comparaciones };
}

function buscarPorIsbnRecursivo(librosOrdenados, isbn, inicio, fin, contador) {
  const cuenta = contador || { comparaciones: 0 }; // llevo la cuenta entre llamadas
  const buscado = String(isbn);

  if (inicio > fin) {
    return { libro: null, comparaciones: cuenta.comparaciones };
  }

  const medio = Math.floor((inicio + fin) / 2);
  cuenta.comparaciones++;
  const comparacion = librosOrdenados[medio].isbn.localeCompare(buscado);

  if (comparacion === 0) {
    return { libro: librosOrdenados[medio], comparaciones: cuenta.comparaciones };
  }

  if (comparacion < 0) {
    return buscarPorIsbnRecursivo(librosOrdenados, isbn, medio + 1, fin, cuenta);
  }

  return buscarPorIsbnRecursivo(librosOrdenados, isbn, inicio, medio - 1, cuenta);
}

module.exports = { ordenarPorIsbn, buscarPorIsbn, buscarPorIsbnRecursivo };
