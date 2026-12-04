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

## minireto 2: búsqueda lineal

### qué hice

- en `src/busqueda.js` implementé `buscarPorTitulo`, `buscarPorAutor` y `buscarPorPalabra`.
- las tres usan un `for` normal y comparan libro por libro. No usé `find`, `filter`, `indexOf` ni `includes` sobre el arreglo.
- cada función devuelve lo que encontró y cuántas comparaciones hizo.
- en `pruebas/busqueda.js` medí los cuatro casos para 100, 1.000 y 10.000 libros, y revisé que la traza de "Delirio" diera 4 comparaciones.

### cómo normalizo los textos

Antes de comparar paso el título o el autor a minúsculas, le quito los espacios de los extremos y dejo un solo espacio entre palabras. Así "  Delirio  " y "DELIRIO" quedan iguales. Para la búsqueda por palabra uso `includes`, pero solo sobre el título, que es una cadena, nunca sobre el arreglo.

### por qué la búsqueda por autor recorre todo el catálogo

Porque un autor puede tener varios libros y no sé en qué posiciones están. Aunque encuentre uno, tengo que seguir hasta el final para no dejar otros por fuera. La búsqueda por título sí puede parar en el primero porque el enunciado pide solo uno. La búsqueda por palabra también recorre todo, porque puede haber varios títulos que contengan la palabra.

### tabla de comparaciones de buscarPorTitulo

| caso | 100 libros | 1.000 libros | 10.000 libros |
| --- | --- | --- | --- |
| primero | 1 | 1 | 1 |
| medio | 51 | 501 | 5.001 |
| último | 100 | 1.000 | 10.000 |
| no existe | 100 | 1.000 | 10.000 |

Para medir usé catálogos con títulos únicos ("Libro 1", "Libro 2"...). Si usara el generador normal, muchos títulos se repiten y la búsqueda del último podría terminar antes, en un libro que tuviera el mismo título. Con títulos únicos el caso del último libro sí recorre todo.

### qué significan esos números

- mejor caso: el libro está en la primera posición. Se hace 1 comparación y la búsqueda es O(1).
- peor caso: el libro está en la última posición o no existe. Se hacen n comparaciones y la búsqueda es O(n).
- caso promedio: si el libro puede estar en cualquier posición con la misma probabilidad, se hacen más o menos n/2 comparaciones. Sigue siendo O(n), pero con la mitad del trabajo.

Lo importante es que la búsqueda lineal crece igual que el catálogo: si el catálogo pasa de 1.000 a 10.000 libros, el peor caso pasa de 1.000 a 10.000 comparaciones.

### traza de "Delirio" en la muestra de 8 libros

Busco "  DELIRIO  " y lo normalizo a "delirio".

1. comparación 1: "Cien años de soledad" contra "delirio" -> no.
2. comparación 2: "La vorágine" contra "delirio" -> no.
3. comparación 3: "El olvido que seremos" contra "delirio" -> no.
4. comparación 4: "Delirio" contra "delirio" -> sí, lo encontré.

Se detiene en la cuarta comparación y devuelve el libro. No sigue revisando los otros cuatro.

### cuándo la búsqueda lineal es la única opción

Cuando el catálogo no está ordenado por el campo que busco, porque la búsqueda binaria necesita orden. También cuando busco un pedazo de texto o una palabra dentro del título, porque ahí no hay un orden que me diga para dónde ir. Y cuando necesito todos los resultados, como en la búsqueda por autor, porque la binaria normalmente encuentra uno solo. En catálogos muy pequeños también sale más caro ordenar que buscar de una.
