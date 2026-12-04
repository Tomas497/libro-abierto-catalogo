const { muestra } = require("../src/muestra");
const { generarCatalogoNo } = require("../src/generador");
const { porAnio, bubbleSort, bubbleSortOriginal } = require("../src/ordenamiento");

let fallos = 0;

function revisar(condicion, mensaje) {
  if (!condicion) {
    console.log("FALLO: " + mensaje);
    fallos++;
  }
}

function anios(libros) {
  const lista = [];
  for (let i = 0; i < libros.length; i++) {
    lista.push(libros[i].anio);
  }
  return lista;
}

function iguales(a, b) {
  return JSON.stringify(a) === JSON.stringify(b);
}

console.log("Muestra ordenada por año");
const antesMuestra = anios(muestra);
const resultadoMuestra = bubbleSort(muestra, porAnio);
console.log("antes:   " + antesMuestra.join(", "));
console.log("después: " + anios(resultadoMuestra.arreglo).join(", "));
revisar(
  iguales(anios(resultadoMuestra.arreglo), [1924, 1967, 1988, 1999, 2002, 2004, 2006, 2007]),
  "la muestra no quedó ordenada de 1924 a 2007"
);
revisar(iguales(anios(muestra), antesMuestra), "bubbleSort modificó el arreglo original");
revisar(resultadoMuestra.arreglo !== muestra, "bubbleSort debería devolver una copia");

console.log("");
console.log("Traza de las dos primeras pasadas");
const aniosTraza = anios(muestra);
for (let pasada = 1; pasada <= 2; pasada++) {
  let intercambios = 0;
  console.log("pasada " + pasada);
  for (let j = 0; j < aniosTraza.length - 1 - (pasada - 1); j++) {
    const izquierda = aniosTraza[j];
    const derecha = aniosTraza[j + 1];
    const comparacion = izquierda - derecha;
    if (comparacion > 0) {
      [aniosTraza[j], aniosTraza[j + 1]] = [aniosTraza[j + 1], aniosTraza[j]];
      intercambios++;
    }
    console.log(
      "  " + izquierda + " con " + derecha + " -> " + (comparacion > 0 ? "cambio" : "no cambio")
    );
  }
  console.log("  queda: " + aniosTraza.join(", ") + " | intercambios: " + intercambios);
}

console.log("");
console.log("Medición con 1.000 libros");
const catalogo = generarCatalogoNo(1000);
const aleatorio = catalogo;
const ordenado = [...catalogo].sort(porAnio); // sort solo para preparar el estado ordenado
const invertido = [...ordenado].reverse();

const estados = [
  ["aleatorio", aleatorio],
  ["ordenado", ordenado],
  ["invertido", invertido],
];
const resultados = {};

console.log("estado      version       comparaciones   intercambios");
for (let i = 0; i < estados.length; i++) {
  const nombre = estados[i][0];
  const datos = estados[i][1];
  const antes = anios(datos);
  const original = bubbleSortOriginal(datos, porAnio);
  const optimizada = bubbleSort(datos, porAnio);
  resultados[nombre] = { original: original, optimizada: optimizada };

  console.log(
    nombre.padEnd(12) +
      "original".padEnd(12) +
      String(original.comparaciones).padStart(13) +
      String(original.intercambios).padStart(15)
  );
  console.log(
    "".padEnd(12) +
      "optimizada".padEnd(12) +
      String(optimizada.comparaciones).padStart(13) +
      String(optimizada.intercambios).padStart(15)
  );

  revisar(iguales(anios(datos), antes), "se modificó la entrada en " + nombre);
  revisar(
    iguales(anios(original.arreglo), anios(optimizada.arreglo)),
    "las dos versiones no ordenan igual en " + nombre
  );
}

revisar(
  resultados.ordenado.optimizada.comparaciones === 999,
  "la optimizada debería hacer 999 comparaciones con 1.000 libros ordenados"
);
revisar(
  resultados.ordenado.original.comparaciones === 499500,
  "la original debería hacer 499500 comparaciones con 1.000 libros ordenados"
);
// los años se repiten, por eso el invertido no es estrictamente descendente y hay menos intercambios
revisar(
  resultados.invertido.optimizada.comparaciones <= 499500,
  "la optimizada no debería pasar de 499500 comparaciones con 1.000 libros invertidos"
);
revisar(
  resultados.invertido.optimizada.comparaciones >= 499000,
  "la optimizada debería acercarse a 499500 comparaciones con 1.000 libros invertidos"
);
revisar(
  resultados.invertido.optimizada.intercambios > 0,
  "la optimizada debería hacer intercambios con 1.000 libros invertidos"
);
revisar(
  resultados.invertido.optimizada.intercambios === resultados.invertido.original.intercambios,
  "las dos versiones deberían hacer los mismos intercambios en invertido"
);

console.log("");
console.log(fallos === 0 ? "todas las pruebas pasaron" : "hubo " + fallos + " fallos");
if (fallos > 0) {
  process.exitCode = 1;
}
