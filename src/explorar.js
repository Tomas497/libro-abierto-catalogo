const { generarCatalogoNo } = require("./generador");

const catalogo = generarCatalogoNo(10000);

console.log("Primeros 5 libros del catálogo");
console.log("");
for (let i = 0; i < 5; i++) {
  const libro = catalogo[i];
  console.log(
    libro.isbn +
      " - " +
      libro.titulo +
      " - " +
      libro.autor +
      " - " +
      libro.anio +
      " - " +
      libro.prestamos +
      " préstamos"
  );
}

let antiguo = catalogo[0];
let reciente = catalogo[0];
let totalPrestamos = 0;

for (let i = 0; i < catalogo.length; i++) {
  const libro = catalogo[i];
  if (libro.anio < antiguo.anio) {
    antiguo = libro;
  }
  if (libro.anio > reciente.anio) {
    reciente = libro;
  }
  totalPrestamos += libro.prestamos;
}

console.log("");
console.log("Año más antiguo: " + antiguo.anio + " - " + antiguo.titulo);
console.log("Año más reciente: " + reciente.anio + " - " + reciente.titulo);
console.log("Total de préstamos: " + totalPrestamos);
