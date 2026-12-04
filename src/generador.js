const palabrasTitulo = [
  "La",
  "El",
  "Los",
  "Las",
  "Cien",
  "Sombras",
  "Camino",
  "Río",
  "Noche",
  "Memoria",
  "Fuego",
  "Silencio",
  "Casa",
  "Mar",
  "Tierra",
  "Sueño",
  "Voces",
  "Tiempo",
  "Lluvia",
  "Ciudad",
];

const nombres = [
  "Gabriel",
  "Laura",
  "Mario",
  "Evelio",
  "Héctor",
  "Jorge",
  "Manuel",
  "José",
  "María",
  "Ana",
  "Carlos",
  "Luisa",
  "Andrés",
  "Camila",
  "Sofía",
  "Diego",
];

const apellidos = [
  "García",
  "Restrepo",
  "Mendoza",
  "Rosero",
  "Abad",
  "Franco",
  "Mejía",
  "Rivera",
  "Gómez",
  "Ríos",
  "Torres",
  "Vargas",
  "Castro",
  "Ortiz",
];

function aleatorio(lista) {
  return lista[Math.floor(Math.random() * lista.length)];
}

function generarIsbn() {
  const numero = Math.floor(Math.random() * 10000000000);
  return "978" + String(numero).padStart(10, "0");
}

function generarTitulo() {
  const cantidad = 2 + Math.floor(Math.random() * 3);
  let titulo = aleatorio(palabrasTitulo);
  for (let i = 1; i < cantidad; i++) {
    titulo += " " + aleatorio(palabrasTitulo);
  }
  return titulo;
}

function generarAutor() {
  return aleatorio(nombres) + " " + aleatorio(apellidos);
}

function generarCatalogoNo(cantidad) {
  const catalogo = [];
  const usados = new Set();
  while (catalogo.length < cantidad) {
    const isbn = generarIsbn();
    if (!usados.has(isbn)) {
      usados.add(isbn);
      catalogo.push({
        isbn: isbn,
        titulo: generarTitulo(),
        autor: generarAutor(),
        anio: 1900 + Math.floor(Math.random() * 127),
        prestamos: Math.floor(Math.random() * 501),
      });
    }
  }
  return catalogo;
}

const generarCatalogo = generarCatalogoNo;

module.exports = { generarCatalogoNo, generarCatalogo };
