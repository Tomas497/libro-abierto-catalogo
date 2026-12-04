const { generarCatalogoNo } = require("../src/generador");

const catalogo = generarCatalogoNo(10000);
const isbn = new Set();
let repetidos = 0;
let largosMal = 0;

for (let i = 0; i < catalogo.length; i++) {
  if (isbn.has(catalogo[i].isbn)) {
    repetidos++;
  }
  isbn.add(catalogo[i].isbn);
  if (catalogo[i].isbn.length !== 13) {
    largosMal++;
  }
}

console.log("libros: " + catalogo.length);
console.log("ISBN únicos: " + isbn.size);
console.log("repetidos: " + repetidos);
console.log("ISBN que no tienen 13 caracteres: " + largosMal);
console.log(repetidos === 0 && largosMal === 0 ? "todo bien" : "hay un problema");
