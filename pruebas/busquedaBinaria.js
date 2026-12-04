const {
  ordenarPorIsbn,
  buscarPorIsbn,
  buscarPorIsbnRecursivo,
} = require("../src/busquedaBinaria");
const { buscarPorIsbnLineal } = require("../src/busqueda");
const { muestra } = require("../src/muestra");
const { generarCatalogoNo } = require("../src/generador");

let fallos = 0;

function revisar(condicion, mensaje) {
  if (!condicion) {
    console.log("FALLO: " + mensaje);
    fallos++;
  }
}

function traza(libros, isbn, etiqueta) {
  let inicio = 0;
  let fin = libros.length - 1;
  let paso = 0;

  console.log("");
  console.log(etiqueta + ": " + isbn);

  while (inicio <= fin) {
    const medio = Math.floor((inicio + fin) / 2);
    paso++;
    const comparacion = libros[medio].isbn.localeCompare(isbn);
    console.log(
      "  paso " +
        paso +
        ": inicio=" +
        inicio +
        ", fin=" +
        fin +
        ", medio=" +
        medio +
        ", isbn=" +
        libros[medio].isbn +
        ", comparacion=" +
        comparacion
    );

    if (comparacion === 0) {
      console.log("  encontrado en " + paso + " comparaciones");
      return paso;
    }

    if (comparacion < 0) {
      inicio = medio + 1;
    } else {
      fin = medio - 1;
    }
  }

  console.log("  no encontrado, " + paso + " comparaciones");
  return paso;
}

const ordenados = ordenarPorIsbn(muestra);

console.log("Muestra ordenada por ISBN");
for (let i = 0; i < ordenados.length; i++) {
  console.log("  " + ordenados[i].isbn + " - " + ordenados[i].titulo);
}

traza(ordenados, "9789588886121", "ISBN que existe");
traza(ordenados, "9999999999999", "ISBN que no existe");
traza(muestra, "9789588886121", "El mismo ISBN sobre la muestra sin ordenar");

console.log("");
console.log("Comparación de las dos versiones");
for (let i = 0; i < ordenados.length; i++) {
  const iterativa = buscarPorIsbn(ordenados, ordenados[i].isbn);
  const recursiva = buscarPorIsbnRecursivo(
    ordenados,
    ordenados[i].isbn,
    0,
    ordenados.length - 1
  );
  revisar(iterativa.libro !== null, "la iterativa no encontró " + ordenados[i].isbn);
  revisar(recursiva.libro !== null, "la recursiva no encontró " + ordenados[i].isbn);
  revisar(
    iterativa.libro.isbn === recursiva.libro.isbn,
    "las versiones no coinciden en " + ordenados[i].isbn
  );
  revisar(
    iterativa.comparaciones === recursiva.comparaciones,
    "las comparaciones no coinciden en " + ordenados[i].isbn
  );
}

const noExiste = buscarPorIsbn(ordenados, "9999999999999");
const noExisteRec = buscarPorIsbnRecursivo(ordenados, "9999999999999", 0, ordenados.length - 1);
revisar(noExiste.libro === null && noExisteRec.libro === null, "un ISBN que no existe debería dar null");
revisar(
  noExiste.comparaciones === noExisteRec.comparaciones,
  "las comparaciones del ISBN que no existe no coinciden"
);

console.log("");
console.log("Todos los ISBN de un catálogo de 1.000");
const catalogoMil = generarCatalogoNo(1000);
const milOrdenado = ordenarPorIsbn(catalogoMil);
let todosBien = true;

for (let i = 0; i < milOrdenado.length; i++) {
  const isbn = milOrdenado[i].isbn;
  const iterativa = buscarPorIsbn(milOrdenado, isbn);
  const recursiva = buscarPorIsbnRecursivo(milOrdenado, isbn, 0, milOrdenado.length - 1);
  if (
    iterativa.libro === null ||
    recursiva.libro === null ||
    iterativa.libro.isbn !== recursiva.libro.isbn ||
    iterativa.comparaciones !== recursiva.comparaciones
  ) {
    todosBien = false;
  }
}

console.log(todosBien ? "las dos versiones encontraron los 1.000 ISBN" : "hubo un problema");
revisar(todosBien, "no todas las búsquedas del catálogo de 1.000 coincidieron");

console.log("");
console.log("Búsqueda binaria sobre la muestra sin ordenar");
const sinOrden = buscarPorIsbn(muestra, "9789588886121");
console.log("libro: " + (sinOrden.libro ? sinOrden.libro.titulo : "null"));
console.log("comparaciones: " + sinOrden.comparaciones);
revisar(sinOrden.libro === null, "la binaria sobre datos sin ordenar debería fallar en este ejemplo");

console.log("");
console.log("Lineal contra binaria");
const tamanos = [1000, 10000, 1000000];

for (let i = 0; i < tamanos.length; i++) {
  const n = tamanos[i];
  console.log("");
  console.log("Generando " + n + " libros...");
  const catalogo = generarCatalogoNo(n);
  console.log("Ordenando...");
  const ordenado = ordenarPorIsbn(catalogo);
  const maxTeorico = Math.floor(Math.log2(n)) + 1;
  const isbnNoExiste = "9999999999999"; // mayor que todos para forzar el peor caso

  const lineal = buscarPorIsbnLineal(catalogo, isbnNoExiste);
  const binaria = buscarPorIsbn(ordenado, isbnNoExiste);
  const binariaRec = buscarPorIsbnRecursivo(ordenado, isbnNoExiste, 0, ordenado.length - 1);

  console.log("  lineal: " + lineal.comparaciones);
  console.log("  binaria iterativa: " + binaria.comparaciones);
  console.log("  binaria recursiva: " + binariaRec.comparaciones);
  console.log("  máximo teórico: " + maxTeorico);

  revisar(lineal.comparaciones === n, "la lineal debería recorrer " + n);
  revisar(binaria.comparaciones <= maxTeorico, "la binaria superó el máximo teórico en " + n);
  revisar(binariaRec.comparaciones <= maxTeorico, "la recursiva superó el máximo teórico en " + n);
  revisar(binaria.comparaciones === binariaRec.comparaciones, "las binarias no coinciden en " + n);
  revisar(
    binaria.libro === null && binariaRec.libro === null,
    "el ISBN inexistente debería dar null en " + n
  );
}

console.log("");
console.log(fallos === 0 ? "todas las pruebas pasaron" : "hubo " + fallos + " fallos");
if (fallos > 0) {
  process.exitCode = 1;
}
