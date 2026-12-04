# libro-abierto-catalogo

Buscador del catálogo de Libro Abierto, una red de cinco bibliotecas comunitarias del Valle de Aburrá. El proyecto modela un libro, genera catálogos de prueba, explora el catálogo y busca libros por título, autor o palabra con búsqueda lineal. También ordena una copia por ISBN y busca con búsqueda binaria iterativa y recursiva, y ordena por año con Bubble Sort, Selection Sort e Insertion Sort.

## Cómo ejecutarlo

Necesita Node.js. Desde la carpeta del proyecto:

```bash
node src/explorar.js
node pruebas/generador.js
node pruebas/busqueda.js
node pruebas/busquedaBinaria.js
node pruebas/ordenamiento.js
node pruebas/compararOrdenamientos.js
```

`explorar.js` genera 10.000 libros y muestra los primeros cinco, el año más antiguo, el más reciente y el total de préstamos. `pruebas/generador.js` revisa que los ISBN no se repitan y que tengan 13 caracteres. `pruebas/busqueda.js` mide las comparaciones de la búsqueda lineal y comprueba la traza de "Delirio". `pruebas/busquedaBinaria.js` compara la búsqueda lineal con la binaria y hace las trazas de la muestra ordenada. `pruebas/ordenamiento.js` ordena la muestra por año y mide Bubble Sort con 1.000 libros. `pruebas/compararOrdenamientos.js` hace las trazas de Selection Sort e Insertion Sort y compara los tres algoritmos con 2.000 libros en cuatro estados.

## Estructura

- `src/muestra.js`: los ocho libros de la muestra, con ISBN, título, autor, año y préstamos.
- `src/generador.js`: genera catálogos de prueba con ISBN únicos y catálogos casi ordenados.
- `src/explorar.js`: genera 10.000 libros y muestra un resumen.
- `src/busqueda.js`: búsqueda lineal por título, autor, palabra e ISBN, con conteo de comparaciones.
- `src/busquedaBinaria.js`: ordena una copia por ISBN y busca con búsqueda binaria iterativa y recursiva.
- `src/ordenamiento.js`: Bubble Sort original y optimizado, Selection Sort e Insertion Sort, con comparador por año.
- `pruebas/generador.js`: revisa la unicidad y el largo de los ISBN.
- `pruebas/busqueda.js`: mide los casos mejor, peor y promedio, y verifica las búsquedas.
- `pruebas/busquedaBinaria.js`: compara las dos versiones de la binaria y las mide contra la lineal.
- `pruebas/ordenamiento.js`: ordena la muestra y mide Bubble Sort con 1.000 libros.
- `pruebas/compararOrdenamientos.js`: trazas y comparación de los tres algoritmos con 2.000 libros.
- `bitacora.md`: decisiones y pruebas.

## Resultado de las búsquedas

`buscarPorTitulo` devuelve `{ libro, comparaciones }`, donde `libro` es el primer libro con ese título exacto o `null`. `buscarPorAutor` y `buscarPorPalabra` devuelven `{ libros, comparaciones }`, donde `libros` es un arreglo con todas las coincidencias. `buscarPorIsbnLineal` también devuelve `{ libro, comparaciones }`. En todas, `comparaciones` cuenta cuántos libros se revisaron.

## Búsqueda binaria

`ordenarPorIsbn` devuelve una copia ordenada con `sort` y `localeCompare`, sin tocar el arreglo original. `buscarPorIsbn` y `buscarPorIsbnRecursivo` devuelven `{ libro, comparaciones }` y esperan un catálogo ya ordenado por ISBN. Si el ISBN no existe, `libro` es `null`. La recursiva recibe `inicio` y `fin`; la primera llamada va con `0` y `libros.length - 1`.

`pruebas/busquedaBinaria.js` compara las dos versiones, hace las trazas y mide 1.000, 10.000 y 1.000.000 de libros. La última medición tarda un poco más porque genera y ordena un millón de libros.

## Ordenamiento

`bubbleSort(arreglo, comparar)` devuelve `{ arreglo, comparaciones, intercambios }` y trabaja sobre una copia. `porAnio(a, b)` compara dos libros por año. La versión optimizada corta cuando una pasada no hace intercambios; `bubbleSortOriginal` hace todas las pasadas para comparar. La muestra queda ordenada de 1924 a 2007.

`selectionSort(arreglo, comparar)` busca el mínimo de la parte que falta y lo pone al inicio. Hace siempre `n * (n - 1) / 2` comparaciones, pero como máximo `n - 1` intercambios.

`insertionSort(arreglo, comparar)` inserta cada libro en la parte ya ordenada y desplaza los mayores hacia la derecha. Con datos ordenados hace `n - 1` comparaciones; con datos invertidos se acerca a `n² / 2`.

`casiOrdenado(n, cambios)` devuelve un catálogo ordenado por año con los últimos `cambios` libros desordenados. Sirve para probar el caso de la biblioteca cuando agrega libros nuevos a un catálogo que ya estaba ordenado.

`pruebas/compararOrdenamientos.js` mide los tres algoritmos con 2.000 libros en estado aleatorio, ordenado, invertido y casi ordenado. Selection Sort hace menos intercambios, Insertion Sort aprovecha mejor los datos casi ordenados y Selection Sort siempre hace la misma cantidad de comparaciones.
