const {
  buscarPorTitulo,
  buscarPorAutor,
  buscarPorPalabra,
} = require("../src/busqueda");
const { muestra } = require("../src/muestra");

let fallos = 0;

function revisar(condicion, mensaje) {
  if (!condicion) {
    console.log("FALLO: " + mensaje);
    fallos++;
  }
}

function crearCatalogo(n) {
  const catalogo = [];
  for (let i = 0; i < n; i++) {
    catalogo.push({
      isbn: "978" + String(i).padStart(10, "0"),
      titulo: "Libro " + (i + 1), // titulos unicos para que el ultimo de verdad sea el ultimo
      autor: "Autor " + ((i % 50) + 1),
      anio: 1900 + (i % 127),
      prestamos: i % 501,
    });
  }
  return catalogo;
}

function medir(n) {
  const catalogo = crearCatalogo(n);
  const pruebas = [
    { caso: "primero", titulo: catalogo[0].titulo },
    { caso: "medio", titulo: catalogo[Math.floor(n / 2)].titulo },
    { caso: "último", titulo: catalogo[n - 1].titulo },
    { caso: "no existe", titulo: "Este título no existe" },
  ];
  const resultados = [];

  for (let i = 0; i < pruebas.length; i++) {
    const busqueda = buscarPorTitulo(catalogo, pruebas[i].titulo);
    resultados.push({
      caso: pruebas[i].caso,
      comparaciones: busqueda.comparaciones,
      encontrado: busqueda.libro !== null,
    });
  }

  return resultados;
}

function imprimirTabla(n) {
  const resultados = medir(n);
  console.log("");
  console.log("Catálogo de " + n + " libros");
  for (let i = 0; i < resultados.length; i++) {
    console.log(
      "  " +
        resultados[i].caso +
        ": " +
        resultados[i].comparaciones +
        " comparaciones"
    );
  }

  revisar(resultados[0].comparaciones === 1, "el primero debería dar 1 en " + n);
  revisar(
    resultados[1].comparaciones === Math.floor(n / 2) + 1,
    "el del medio debería dar " + (Math.floor(n / 2) + 1) + " en " + n
  );
  revisar(resultados[2].comparaciones === n, "el último debería dar " + n);
  revisar(resultados[3].comparaciones === n, "el que no existe debería dar " + n);
  revisar(resultados[3].encontrado === false, "el que no existe debería ser null");
}

console.log("Tabla de comparaciones de buscarPorTitulo");
imprimirTabla(100);
imprimirTabla(1000);
imprimirTabla(10000);

console.log("");
console.log("Traza de Delirio en la muestra de 8 libros");
const delirio = buscarPorTitulo(muestra, "  DELIRIO  ");
console.log("comparaciones: " + delirio.comparaciones);
console.log("encontrado: " + (delirio.libro ? delirio.libro.titulo : "no"));
revisar(delirio.comparaciones === 4, "Delirio debería dar 4 comparaciones");
revisar(delirio.libro !== null, "Delirio debería encontrarse");
revisar(
  buscarPorTitulo(muestra, "no existe").libro === null,
  "un título que no existe debería dar null"
);

console.log("");
console.log("Búsqueda por autor");
const porAutor = buscarPorAutor(muestra, "gabriel garcía márquez");
console.log("libros: " + porAutor.libros.length);
console.log("comparaciones: " + porAutor.comparaciones + " (recorrió toda la muestra)");
revisar(porAutor.libros.length === 1, "Gabriel García Márquez debería tener 1 libro en la muestra");
revisar(porAutor.comparaciones === 8, "la búsqueda por autor debería recorrer los 8 libros");

console.log("");
console.log("Búsqueda por palabra");
const porPalabra = buscarPorPalabra(muestra, "casa");
console.log("libros: " + porPalabra.libros.length);
for (let i = 0; i < porPalabra.libros.length; i++) {
  console.log("  " + porPalabra.libros[i].titulo);
}
revisar(porPalabra.libros.length === 1, "la palabra casa debería encontrar 1 título en la muestra");
revisar(porPalabra.comparaciones === 8, "la búsqueda por palabra debería recorrer los 8 libros");

console.log("");
console.log(fallos === 0 ? "todas las pruebas pasaron" : "hubo " + fallos + " fallos");
if (fallos > 0) {
  process.exitCode = 1;
}
