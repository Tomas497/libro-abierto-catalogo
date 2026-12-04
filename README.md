# libro-abierto-catalogo

Buscador del catálogo de Libro Abierto, una red de cinco bibliotecas comunitarias del Valle de Aburrá. El proyecto modela un libro, genera catálogos de prueba, explora el catálogo y busca libros por título, autor o palabra con búsqueda lineal.

## Cómo ejecutarlo

Necesita Node.js. Desde la carpeta del proyecto:

```bash
node src/explorar.js
node pruebas/generador.js
node pruebas/busqueda.js
```

`explorar.js` genera 10.000 libros y muestra los primeros cinco, el año más antiguo, el más reciente y el total de préstamos. `pruebas/generador.js` revisa que los ISBN no se repitan y que tengan 13 caracteres. `pruebas/busqueda.js` mide las comparaciones de la búsqueda lineal y comprueba la traza de "Delirio".

## Estructura

- `src/muestra.js`: los ocho libros de la muestra, con ISBN, título, autor, año y préstamos.
- `src/generador.js`: genera catálogos de prueba con ISBN únicos.
- `src/explorar.js`: genera 10.000 libros y muestra un resumen.
- `src/busqueda.js`: búsqueda lineal por título, autor y palabra, con conteo de comparaciones.
- `pruebas/generador.js`: revisa la unicidad y el largo de los ISBN.
- `pruebas/busqueda.js`: mide los casos mejor, peor y promedio, y verifica las búsquedas.
- `bitacora.md`: decisiones y pruebas.

## Resultado de las búsquedas

`buscarPorTitulo` devuelve `{ libro, comparaciones }`, donde `libro` es el primer libro con ese título exacto o `null`. `buscarPorAutor` y `buscarPorPalabra` devuelven `{ libros, comparaciones }`, donde `libros` es un arreglo con todas las coincidencias. En las tres, `comparaciones` cuenta cuántos libros se revisaron.
