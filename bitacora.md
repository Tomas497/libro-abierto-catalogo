# bitácora de libro abierto

Aquí voy anotando lo que hago y lo que voy entendiendo.

## minireto 9: el catálogo y el generador

### qué hice

- creé la carpeta `libro-abierto-catalogo` y la conecté con Git y GitHub.
- en `src/muestra.js` puse los 8 libros de la tabla como un arreglo de objetos.
- en `src/generador.js` hice `generarCatalogoNo`, que arma libros con ISBN, título, autor, año y préstamos.
- en `src/explorar.js` genero 10.000 libros y muestro los primeros 5, el año más antiguo, el más reciente y el total de préstamos.
- en `pruebas/generador.js` reviso que no haya ISBN repetidos.

### por qué el ISBN va como texto

El ISBN no es un número para hacer cuentas. Es un código que identifica un libro, como una cédula. Si lo guardo como número puedo perder ceros a la izquierda y además no tiene sentido sumarlo o restarlo. Como texto se compara tal cual y no se daña. Por eso en la muestra y en el generador el ISBN es un string.

### cómo genero los libros

El ISBN tiene 13 dígitos. Los tres primeros son "978" y los otros diez salen al azar. Para que siempre sean diez uso `padStart(10, "0")`. El año lo saco entre 1900 y 2026 y los préstamos entre 0 y 500.

Los títulos salen de juntar entre 2 y 4 palabras de una lista. Los autores salen de un nombre y un apellido de otras listas. No todos los títulos van a tener sentido, pero para probar los algoritmos sirve.

### cómo comprobé que no hay ISBN repetidos

Generé 10.000 libros y metí cada ISBN en un `Set`. Al final el `Set` tenía 10.000 elementos, o sea que no hubo repetidos. Además revisé que todos los ISBN tuvieran 13 caracteres. El generador también usa un `Set` mientras crea los libros: si sale un ISBN que ya existe, lo descarta y prueba otra vez.

### qué consultas hará la red

- por título: puede devolver varios libros. Un mismo título puede estar en varias bibliotecas o puede haber libros con títulos parecidos. Entonces la búsqueda por título devuelve una lista.
- por autor: también puede devolver varios, porque un autor tiene varios libros. Devuelve una lista.
- por ISBN: el ISBN es único, así que devuelve un solo libro o nada si no existe.

### dudas

Todavía no sé si la búsqueda por título va a ser exacta o si va a buscar pedazos del título. Por ahora la dejé exacta, pero puede que en los siguientes miniretos toque cambiarla.
