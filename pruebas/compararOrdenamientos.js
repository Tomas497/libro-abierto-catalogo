const { generarCatalogoNo, casiOrdenado } = require("../src/generador");
const {
  porAnio,
  bubbleSort,
  selectionSort,
  insertionSort,
} = require("../src/ordenamiento");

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

function estaOrdenado(libros) {
  for (let i = 0; i < libros.length - 1; i++) {
    if (libros[i].anio > libros[i + 1].anio) {
      return false;
    }
  }
  return true;
}

function enMilisegundos(inicio, fin) {
  return Number(fin - inicio) / 1000000;
}

console.log("Traza de Selection Sort");
const trazaSelection = [2006, 1967, 2004, 1924, 1999];
console.log("inicio: " + trazaSelection.join(", "));
for (let i = 0; i < trazaSelection.length - 1; i++) {
  let minimo = i;
  for (let j = i + 1; j < trazaSelection.length; j++) {
    if (trazaSelection[j] < trazaSelection[minimo]) {
      minimo = j;
    }
  }
  const menor = trazaSelection[minimo];
  if (minimo !== i) {
    [trazaSelection[i], trazaSelection[minimo]] = [trazaSelection[minimo], trazaSelection[i]];
  }
  console.log(
    "pasada " +
      (i + 1) +
      ": minimo " +
      menor +
      (minimo !== i ? " (cambio con la posicion " + i + ")" : " (ya estaba en su lugar)") +
      " -> " +
      trazaSelection.join(", ")
  );
}

console.log("");
console.log("Traza de Insertion Sort");
const trazaInsertion = [2006, 1967, 2004, 1924, 1999];
console.log("inicio: " + trazaInsertion.join(", "));
for (let i = 1; i < trazaInsertion.length; i++) {
  const actual = trazaInsertion[i];
  let j = i - 1;
  while (j >= 0 && trazaInsertion[j] > actual) {
    trazaInsertion[j + 1] = trazaInsertion[j];
    j--;
  }
  trazaInsertion[j + 1] = actual;
  console.log("pasada " + i + ": inserto " + actual + " -> " + trazaInsertion.join(", "));
}

console.log("");
console.log("Medicion con 2.000 libros");

const aleatorio = generarCatalogoNo(2000);
const ordenado = [...aleatorio].sort(porAnio); // sort solo para preparar los datos de prueba
const invertido = [...ordenado].reverse();
const casi = casiOrdenado(2000, 20);

const estados = [
  ["aleatorio", aleatorio],
  ["ordenado", ordenado],
  ["invertido", invertido],
  ["casi ordenado", casi],
];

const algoritmos = [
  ["bubble", bubbleSort],
  ["selection", selectionSort],
  ["insertion", insertionSort],
];

const resultados = {};

console.log(
  "estado".padEnd(15) +
    "algoritmo".padEnd(12) +
    "comparaciones".padStart(14) +
    "intercambios".padStart(14) +
    "ms".padStart(10)
);

for (let e = 0; e < estados.length; e++) {
  const nombreEstado = estados[e][0];
  const datos = estados[e][1];
  const antes = anios(datos);
  resultados[nombreEstado] = {};

  for (let a = 0; a < algoritmos.length; a++) {
    const nombreAlgoritmo = algoritmos[a][0];
    const algoritmo = algoritmos[a][1];
    const inicio = process.hrtime.bigint();
    const resultado = algoritmo(datos, porAnio);
    const fin = process.hrtime.bigint();

    resultados[nombreEstado][nombreAlgoritmo] = resultado;

    console.log(
      nombreEstado.padEnd(15) +
        nombreAlgoritmo.padEnd(12) +
        String(resultado.comparaciones).padStart(14) +
        String(resultado.intercambios).padStart(14) +
        enMilisegundos(inicio, fin).toFixed(2).padStart(10)
    );

    revisar(estaOrdenado(resultado.arreglo), nombreAlgoritmo + " no ordeno bien en " + nombreEstado);
    revisar(iguales(anios(datos), antes), "se modifico la entrada en " + nombreEstado);
  }
}

console.log("");
console.log("Revisiones");

const n = 2000;
const comparacionesSelection = (n * (n - 1)) / 2;

for (let e = 0; e < estados.length; e++) {
  const nombreEstado = estados[e][0];
  const r = resultados[nombreEstado];

  revisar(
    r.selection.comparaciones === comparacionesSelection,
    "selection deberia hacer siempre " + comparacionesSelection + " comparaciones en " + nombreEstado
  );
  revisar(
    r.selection.intercambios <= r.bubble.intercambios,
    "selection deberia hacer menos o iguales intercambios que bubble en " + nombreEstado
  );
  revisar(
    r.selection.intercambios <= r.insertion.intercambios,
    "selection deberia hacer menos o iguales intercambios que insertion en " + nombreEstado
  );
}

revisar(
  resultados.ordenado.insertion.comparaciones === n - 1,
  "insertion deberia hacer " + (n - 1) + " comparaciones con datos ordenados"
);
revisar(
  resultados.ordenado.insertion.intercambios === 0,
  "insertion no deberia hacer intercambios con datos ordenados"
);
revisar(
  resultados["casi ordenado"].insertion.comparaciones <
    resultados["casi ordenado"].selection.comparaciones,
  "insertion deberia hacer menos comparaciones que selection con datos casi ordenados"
);
revisar(
  resultados["casi ordenado"].insertion.comparaciones <
    resultados["casi ordenado"].bubble.comparaciones,
  "insertion deberia hacer menos comparaciones que bubble con datos casi ordenados"
);

console.log("selection siempre compara " + comparacionesSelection + " veces con 2.000 libros");
console.log(
  "insertion con datos ordenados compara " +
    resultados.ordenado.insertion.comparaciones +
    " veces y hace " +
    resultados.ordenado.insertion.intercambios +
    " intercambios"
);
console.log(
  "casi ordenado: insertion " +
    resultados["casi ordenado"].insertion.comparaciones +
    " comparaciones contra selection " +
    resultados["casi ordenado"].selection.comparaciones +
    " y bubble " +
    resultados["casi ordenado"].bubble.comparaciones
);
console.log(
  "intercambios en aleatorio: selection " +
    resultados.aleatorio.selection.intercambios +
    ", bubble " +
    resultados.aleatorio.bubble.intercambios +
    ", insertion " +
    resultados.aleatorio.insertion.intercambios
);

console.log("");
console.log(fallos === 0 ? "todas las pruebas pasaron" : "hubo " + fallos + " fallos");
if (fallos > 0) {
  process.exitCode = 1;
}
