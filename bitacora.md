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

## minireto 3: búsqueda binaria por ISBN

### qué hice

- en `src/busquedaBinaria.js` hice `ordenarPorIsbn`, `buscarPorIsbn` (iterativa) y `buscarPorIsbnRecursivo`.
- `ordenarPorIsbn` saca una copia con `slice` y la ordena con `sort` y `localeCompare`, para no desordenar el catálogo original.
- las dos búsquedas parten el rango con `Math.floor((inicio + fin) / 2)` y comparan el ISBN con `localeCompare`.
- para comparar agregué `buscarPorIsbnLineal` en `src/busqueda.js`, que es la misma búsqueda lineal de siempre pero por ISBN.
- en `pruebas/busquedaBinaria.js` comparé las dos versiones, hice las trazas y medí los tres tamaños.

### cómo funciona la binaria

La idea es que el catálogo ya está ordenado por ISBN. Miro el libro del medio y comparo su ISBN con el que busco. Si son iguales, lo encontré. Si el del medio es menor, el buscado solo puede estar en la mitad derecha, y si es mayor, solo en la mitad izquierda. Así el rango se va partiendo en dos en cada paso.

La iterativa usa un `while` con `inicio` y `fin`. La recursiva hace lo mismo pero se llama a sí misma con el nuevo rango. Para contar las comparaciones en la recursiva le paso un contador que se va acumulando entre llamadas.

### traza con la muestra ordenada

La muestra ordenada por ISBN queda así:

| posición | ISBN | título |
| --- | --- | --- |
| 0 | 9789584264879 | Rosario Tijeras |
| 1 | 9789584270344 | El olvido que seremos |
| 2 | 9789584276049 | La casa de las dos palmas |
| 3 | 9789584295125 | Cien años de soledad |
| 4 | 9789587047462 | Delirio |
| 5 | 9789587434477 | Satanás |
| 6 | 9789588886121 | La vorágine |
| 7 | 9789588948485 | Los ejércitos |

Busco el ISBN de "La vorágine", que sí existe: 9789588886121.

| paso | inicio | fin | medio | ISBN del medio | comparación |
| --- | --- | --- | --- | --- | --- |
| 1 | 0 | 7 | 3 | 9789584295125 | -1 |
| 2 | 4 | 7 | 5 | 9789587434477 | -1 |
| 3 | 6 | 7 | 6 | 9789588886121 | 0 |

En el paso 1 y en el paso 2 la comparación da negativa, o sea que el ISBN del medio es menor y toca ir a la derecha. En el paso 3 da 0 y lo encuentra. Fueron 3 comparaciones.

Ahora busco 9999999999999, que no existe.

| paso | inicio | fin | medio | ISBN del medio | comparación |
| --- | --- | --- | --- | --- | --- |
| 1 | 0 | 7 | 3 | 9789584295125 | -1 |
| 2 | 4 | 7 | 5 | 9789587434477 | -1 |
| 3 | 6 | 7 | 6 | 9789588886121 | -1 |
| 4 | 7 | 7 | 7 | 9789588948485 | -1 |

Después del paso 4, inicio queda en 8 y fin en 7, entonces el rango se vacía y devuelve null. Fueron 4 comparaciones, que es el máximo para 8 libros: log2(8) + 1 = 4.

### lineal contra binaria

| catálogo | lineal (peor caso) | binaria iterativa | binaria recursiva | máximo teórico |
| --- | --- | --- | --- | --- |
| 1.000 | 1.000 | 10 | 10 | 10 |
| 10.000 | 10.000 | 14 | 14 | 14 |
| 1.000.000 | 1.000.000 | 20 | 20 | 20 |

El máximo teórico lo calculé con `Math.floor(Math.log2(n)) + 1`. Para 1.000.000, log2(1.000.000) es más o menos 19,93, entonces el máximo son 20 pasos. La binaria nunca lo supera.

La diferencia es enorme. En 1.000.000 de libros la lineal puede hacer 1.000.000 de comparaciones y la binaria hace 20. Por eso vale la pena ordenar una vez.

También generé un catálogo de 1.000 y busqué los 1.000 ISBN con las dos versiones. Todas las búsquedas coincidieron y ninguna devolvió null.

### qué pasa si uso la binaria sin ordenar

Probé con la muestra en el orden original, que no está ordenada por ISBN, y busqué el ISBN de "La vorágine" (9789588886121), que está en la posición 1. La búsqueda hizo esto:

| paso | inicio | fin | medio | ISBN del medio | comparación |
| --- | --- | --- | --- | --- | --- |
| 1 | 0 | 7 | 3 | 9789587047462 | -1 |
| 2 | 4 | 7 | 5 | 9789588948485 | 1 |
| 3 | 4 | 4 | 4 | 9789584264879 | -1 |

Después del paso 3 el rango quedó vacío y devolvió null, aunque el libro sí estaba en el catálogo. El problema es que en el paso 1 la comparación dijo que el ISBN buscado era mayor que el del medio y descartó la mitad izquierda, pero "La vorágine" estaba justo en esa mitad. La binaria solo sirve si los datos están ordenados; si no, puede descartar la parte donde está lo que busca y responder mal.

### dudas

No sé si el catálogo real vaya a cambiar mucho. Si cambia seguido, ordenarlo cada vez puede salir caro. Por eso en el siguiente minireto toca pensar en cómo integrar esto al buscador y cuándo ordenar.

## minireto 5: bubble sort

### qué hice

- en `src/ordenamiento.js` hice `porAnio`, `bubbleSortOriginal` y `bubbleSort`.
- `porAnio(a, b)` resta los años: negativo si a es más viejo, positivo si es más nuevo y 0 si son del mismo año.
- las dos versiones trabajan sobre una copia con `[...arreglo]`, así que no tocan el arreglo original.
- el intercambio lo hago con desestructuración: `[copia[j], copia[j + 1]] = [copia[j + 1], copia[j]]`.
- la versión optimizada agrega un indicador `huboIntercambio`. Si una pasada termina sin cambios, el arreglo ya está ordenado y se detiene.
- en `pruebas/ordenamiento.js` ordené la muestra, hice la traza y medí 1.000 libros en tres estados.

### traza de las dos primeras pasadas

La muestra tiene estos años en el orden original: 1967, 1924, 2006, 2004, 1999, 2007, 1988, 2002.

**pasada 1**

| comparación | años | resultado | arreglo después |
| --- | --- | --- | --- |
| 1 | 1967 con 1924 | cambio | 1924, 1967, 2006, 2004, 1999, 2007, 1988, 2002 |
| 2 | 1967 con 2006 | no cambio | 1924, 1967, 2006, 2004, 1999, 2007, 1988, 2002 |
| 3 | 2006 con 2004 | cambio | 1924, 1967, 2004, 2006, 1999, 2007, 1988, 2002 |
| 4 | 2006 con 1999 | cambio | 1924, 1967, 2004, 1999, 2006, 2007, 1988, 2002 |
| 5 | 2006 con 2007 | no cambio | 1924, 1967, 2004, 1999, 2006, 2007, 1988, 2002 |
| 6 | 2007 con 1988 | cambio | 1924, 1967, 2004, 1999, 2006, 1988, 2007, 2002 |
| 7 | 2007 con 2002 | cambio | 1924, 1967, 2004, 1999, 2006, 1988, 2002, 2007 |

Al final de la pasada 1 quedan 7 comparaciones y 5 intercambios. El año más grande, 2007, ya quedó en la última posición.

**pasada 2**

| comparación | años | resultado | arreglo después |
| --- | --- | --- | --- |
| 1 | 1924 con 1967 | no cambio | 1924, 1967, 2004, 1999, 2006, 1988, 2002, 2007 |
| 2 | 1967 con 2004 | no cambio | 1924, 1967, 2004, 1999, 2006, 1988, 2002, 2007 |
| 3 | 2004 con 1999 | cambio | 1924, 1967, 1999, 2004, 2006, 1988, 2002, 2007 |
| 4 | 2004 con 2006 | no cambio | 1924, 1967, 1999, 2004, 2006, 1988, 2002, 2007 |
| 5 | 2006 con 1988 | cambio | 1924, 1967, 1999, 2004, 1988, 2006, 2002, 2007 |
| 6 | 2006 con 2002 | cambio | 1924, 1967, 1999, 2004, 1988, 2002, 2006, 2007 |

La pasada 2 hace 6 comparaciones y 3 intercambios, una menos que la pasada 1 porque el último año ya estaba en su lugar y el ciclo interno no vuelve a mirarlo. Al final la muestra queda de 1924 a 2007.

### medición con 1.000 libros

| estado | versión | comparaciones | intercambios |
| --- | --- | --- | --- |
| aleatorio | original | 499.500 | 241.829 |
| aleatorio | optimizada | 498.639 | 241.829 |
| ordenado | original | 499.500 | 0 |
| ordenado | optimizada | 999 | 0 |
| invertido | original | 499.500 | 495.540 |
| invertido | optimizada | 499.490 | 495.540 |

Los datos aleatorios cambian en cada corrida, así que los números de esa fila se mueven un poco. Los de ordenado e invertido son más estables.

### qué significan los resultados

- La versión original siempre hace `n * (n - 1) / 2` comparaciones. Con 1.000 libros son 499.500, sin importar si los datos están ordenados o no. Eso es O(n²).
- La versión optimizada, con los datos ya ordenados, hace solo `n - 1` comparaciones: 999. No hace ningún intercambio y termina en la primera pasada. Ese es el mejor caso, O(n).
- Con los datos invertidos la optimizada hace casi las mismas 499.500 comparaciones, porque en cada pasada hay intercambios y nunca puede salir antes. Ese es el peor caso, O(n²).
- Con los datos aleatorios la optimizada ahorra muy poco: 498.639 contra 499.500. La salida temprana casi no sirve cuando los datos están desordenados, porque el arreglo no queda ordenado hasta casi el final.
- En el caso invertido hay menos de 499.500 intercambios porque los años se repiten (el generador usa años entre 1900 y 2026). Cuando dos libros tienen el mismo año no hay que intercambiarlos, y por eso el total baja a 495.540. La comparación de años iguales no cambia el orden, así que el algoritmo sigue siendo estable en ese caso.

### conclusión

Bubble Sort es fácil de explicar y la optimización de salida temprana ayuda muchísimo cuando el arreglo ya está ordenado o casi ordenado. Pero con datos desordenados sigue siendo O(n²) y hace muchísimo trabajo. Para el catálogo grande no parece la mejor opción; toca compararlo con Selection Sort e Insertion Sort en el siguiente minireto.

## minireto 6: selection sort e insertion sort

### qué hice

- en `src/ordenamiento.js` agregué `selectionSort` e `insertionSort` con los mismos contadores de comparaciones e intercambios que Bubble Sort.
- `selectionSort` busca el mínimo de la parte que falta y lo pone al inicio con un solo intercambio por pasada.
- `insertionSort` toma cada libro y lo va desplazando hacia la izquierda hasta dejarlo en su lugar. Cada desplazamiento lo cuento como un intercambio.
- en `src/generador.js` agregué `casiOrdenado(n, cambios)`: genera el catálogo, lo ordena por año y desordena solo los últimos `cambios` libros.
- en `pruebas/compararOrdenamientos.js` hice las trazas y medí los tres algoritmos con 2.000 libros en cuatro estados.

### traza de Selection Sort

Arreglo inicial: 2006, 1967, 2004, 1924, 1999.

| pasada | mínimo encontrado | intercambio | arreglo después |
| --- | --- | --- | --- |
| 1 | 1924 (posición 3) | sí, con la posición 0 | 1924, 1967, 2004, 2006, 1999 |
| 2 | 1967 (posición 1) | no, ya estaba en su lugar | 1924, 1967, 2004, 2006, 1999 |
| 3 | 1999 (posición 4) | sí, con la posición 2 | 1924, 1967, 1999, 2006, 2004 |
| 4 | 2004 (posición 4) | sí, con la posición 3 | 1924, 1967, 1999, 2004, 2006 |

Selection Sort hace 4 pasadas para 5 libros y solo 3 intercambios. En cada pasada recorre toda la parte que falta para encontrar el mínimo, así que siempre hace las mismas comparaciones.

### traza de Insertion Sort

Arreglo inicial: 2006, 1967, 2004, 1924, 1999.

| pasada | libro que inserto | arreglo después |
| --- | --- | --- |
| 1 | 1967 | 1967, 2006, 2004, 1924, 1999 |
| 2 | 2004 | 1967, 2004, 2006, 1924, 1999 |
| 3 | 1924 | 1924, 1967, 2004, 2006, 1999 |
| 4 | 1999 | 1924, 1967, 1999, 2004, 2006 |

En la pasada 3 el 1924 es menor que todos los anteriores, así que se desplaza hasta la primera posición. En la pasada 4 el 1999 solo pasa por delante del 2006 y del 2004, y se detiene cuando encuentra el 1967.

### medición con 2.000 libros

| estado | algoritmo | comparaciones | intercambios | ms aprox |
| --- | --- | --- | --- | --- |
| aleatorio | bubble | 1.998.010 | 996.484 | 49 |
| aleatorio | selection | 1.999.000 | 1.977 | 8 |
| aleatorio | insertion | 998.476 | 996.484 | 4 |
| ordenado | bubble | 1.999 | 0 | 0,04 |
| ordenado | selection | 1.999.000 | 0 | 3,9 |
| ordenado | insertion | 1.999 | 0 | 0,04 |
| invertido | bubble | 1.998.700 | 1.983.418 | 45 |
| invertido | selection | 1.999.000 | 1.356 | 4 |
| invertido | insertion | 1.985.291 | 1.983.418 | 4 |
| casi ordenado | bubble | 13.972 | 18 | 0,05 |
| casi ordenado | selection | 1.999.000 | 5 | 3,3 |
| casi ordenado | insertion | 2.017 | 18 | 0,02 |

Los milisegundos cambian en cada corrida y por eso los redondeo. Las comparaciones e intercambios sí son estables, salvo la fila aleatoria, que depende de cómo salgan los datos. El estado casi ordenado lo armé con `casiOrdenado(2000, 20)`, o sea 20 libros desordenados al final.

### las tres preguntas

**¿cuál hace menos intercambios?**

Selection Sort, por mucho. Hace como máximo `n - 1` intercambios porque en cada pasada solo cambia una vez, cuando el mínimo no está en su lugar. Con 2.000 libros hizo 1.977 en aleatorio, 1.356 en invertido y solo 5 en casi ordenado. Bubble e Insertion llegaron a 996.484 y 1.983.418 intercambios en los mismos estados.

**¿cuál aprovecha mejor los datos casi ordenados?**

Insertion Sort. Con 20 libros fuera de lugar hizo solo 2.017 comparaciones, contra 13.972 de Bubble y 1.999.000 de Selection. La razón es que el ciclo interno se detiene apenas encuentra un libro menor o igual, y con los datos casi ordenados casi nunca tiene que desplazar. Con los datos totalmente ordenados hace `n - 1` comparaciones, o sea 1.999.

**¿cuál hace siempre la misma cantidad de comparaciones sin importar los datos?**

Selection Sort. Siempre hace `n * (n - 1) / 2` comparaciones: con 2.000 libros son 1.999.000 en los cuatro estados, sin excepción. No importa si los datos vienen ordenados, invertidos o casi ordenados, porque igual recorre toda la parte que falta para buscar el mínimo.

### por qué los tres son O(n²) en el peor caso

Los tres tienen dos ciclos anidados. En el peor caso el ciclo interno recorre casi todo el arreglo por cada elemento, así que el total de operaciones crece con `n * n`.

- Bubble Sort invertido: hace `n - 1` pasadas y en cada una compara y cambia casi todos los pares, alrededor de `n² / 2` comparaciones e intercambios.
- Insertion Sort invertido: cada libro nuevo es menor que todos los anteriores, así que se desplaza hasta el inicio. Eso da alrededor de `n² / 2` comparaciones y desplazamientos.
- Selection Sort: sin importar el estado, siempre hace `n * (n - 1) / 2` comparaciones, que también es `n² / 2`.

Por eso los tres son Θ(n²) en el peor caso, aunque sus mediciones se vean muy distintas. La diferencia está en las constantes y en los otros casos: Bubble optimizado e Insertion son O(n) cuando los datos ya están ordenados, mientras que Selection sigue siendo O(n²) siempre. Además, Selection hace O(n) intercambios y Bubble e Insertion hacen O(n²) intercambios. Para el catálogo de la biblioteca, Insertion Sort es el que mejor se porta cuando llegan libros nuevos a un catálogo casi ordenado; Selection Sort sirve cuando lo que importa es mover pocos libros de lugar.

### conclusión

Insertion Sort gana con datos casi ordenados, que es justo el caso de la biblioteca cuando agrega libros nuevos al final. Selection Sort gana en intercambios, pero paga con comparaciones constantes y no aprovecha que los datos ya estén ordenados. Bubble Sort optimizado empata con Insertion en el caso ordenado, pero pierde cuando hay que mover muchos libros. Ninguno de los tres deja de ser O(n²) en el peor caso.
