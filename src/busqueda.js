function normalizar(texto) {
  if (typeof texto !== "string") {
    return "";
  }
  return texto.trim().toLowerCase().replace(/\s+/g, " "); // dejo el texto parejo para poder comparar
}

function buscarPorTitulo(libros, titulo) {
  const buscado = normalizar(titulo);
  let comparaciones = 0; // cuento cada libro que reviso

  for (let i = 0; i < libros.length; i++) {
    comparaciones++;
    if (normalizar(libros[i].titulo) === buscado) {
      return { libro: libros[i], comparaciones: comparaciones }; // paro en el primero que encuentro
    }
  }

  return { libro: null, comparaciones: comparaciones };
}

function buscarPorAutor(libros, autor) {
  const buscado = normalizar(autor);
  const encontrados = [];
  let comparaciones = 0;

  for (let i = 0; i < libros.length; i++) {
    comparaciones++;
    if (normalizar(libros[i].autor) === buscado) {
      encontrados.push(libros[i]);
    }
  }

  return { libros: encontrados, comparaciones: comparaciones }; // recorro todo porque puede haber varios
}

function buscarPorPalabra(libros, palabra) {
  const buscada = normalizar(palabra);
  const encontrados = [];
  let comparaciones = 0;

  if (buscada === "") {
    return { libros: encontrados, comparaciones: comparaciones };
  }

  for (let i = 0; i < libros.length; i++) {
    comparaciones++;
    if (normalizar(libros[i].titulo).includes(buscada)) { // includes solo sobre el titulo, no sobre el arreglo
      encontrados.push(libros[i]);
    }
  }

  return { libros: encontrados, comparaciones: comparaciones };
}

function buscarPorIsbnLineal(libros, isbn) {
  const buscado = String(isbn);
  let comparaciones = 0;

  for (let i = 0; i < libros.length; i++) {
    comparaciones++;
    if (libros[i].isbn === buscado) {
      return { libro: libros[i], comparaciones: comparaciones }; // paro en el primero que encuentro
    }
  }

  return { libro: null, comparaciones: comparaciones };
}

module.exports = { buscarPorTitulo, buscarPorAutor, buscarPorPalabra, buscarPorIsbnLineal };
