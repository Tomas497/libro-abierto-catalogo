# libro-abierto-catalogo

Buscador del catálogo de Libro Abierto, una red de cinco bibliotecas comunitarias del Valle de Aburrá. En esta primera versión se modela un libro, se generan catálogos de prueba y se explora el catálogo generado.

## Cómo ejecutarlo

Necesita Node.js. Desde la carpeta del proyecto:

```bash
node src/explorar.js
node pruebas/generador.js
```

`explorar.js` genera 10.000 libros y muestra los primeros cinco, el año más antiguo, el más reciente y el total de préstamos. `pruebas/generador.js` revisa que los ISBN no se repitan y que tengan 13 caracteres.

## Estructura

- `src/muestra.js`: los ocho libros de la muestra, con ISBN, título, autor, año y préstamos.
- `src/generador.js`: genera catálogos de prueba con ISBN únicos.
- `src/explorar.js`: genera 10.000 libros y muestra un resumen.
- `pruebas/generador.js`: revisa la unicidad y el largo de los ISBN.
- `bitacora.md`: decisiones y pruebas.
