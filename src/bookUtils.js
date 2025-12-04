// src/bookUtils.js

/**
 * Módulo de utilidades para manipular colecciones de libros (arrays de objetos).
 * Proporciona funciones para agregar, eliminar, buscar, filtrar, transformar,
 * ordenar y hacer estadísticas sobre un array de libros.
 *  
 * Las funciones usan arrow-functions y métodos nativos de arrays de JavaScript.
 */

// Agrega un nuevo libro al final de la colección
// Usa el método array.push()
// Parámetros:
//   - coleccion: Array de objetos (libros)
//   - nuevoLibro: objeto libro (con sus propiedades)
// Retorna: la nueva longitud del array (valor que devuelve push)
const agregarLibro = (coleccion, nuevoLibro) => {
  return coleccion.push(nuevoLibro);
};

// Elimina el último libro de la colección
// Usa el método array.pop()
// Parámetros:
//   - coleccion: Array de objetos (libros)
// Retorna: el libro eliminado, o undefined si la colección estaba vacía
const eliminarUltimo = coleccion => {
  return coleccion.pop();
};

// Busca un libro por su id
// Usa el método array.find()
// Parámetros:
//   - coleccion: Array de libros
//   - id: id que se busca (number o string, según convención)
// Retorna: el primer libro cuyo libro.id === id; o undefined si no lo encuentra
const buscarPorId = (coleccion, id) =>
  coleccion.find(libro => libro.id === id);

// Filtra los libros que tengan el campo `leido` igual al valor dado
// Usa array.filter()
// Parámetros:
//   - coleccion: Array de libros
//   - leido: boolean (true = queremos los leídos; false = los no leídos)
// Retorna: un nuevo array con los libros que cumplen la condición
const filtrarPorLeido = (coleccion, leido = true) =>
  coleccion.filter(libro => libro.leido === leido);

// Crea un array con solo los títulos de los libros
// Usa array.map()
// Parámetros:
//   - coleccion: Array de libros
// Retorna: Array de strings — cada string es el título de un libro
const obtenerTitulos = coleccion =>
  coleccion.map(libro => libro.titulo);

// Cuenta cuántos libros están leídos y cuántos no
// Usa array.reduce()
// Parámetros:
//   - coleccion: Array de libros
// Retorna: objeto con estructura { leidos: number, noLeidos: number }
const contarLeidos = coleccion =>
  coleccion.reduce(
    (acc, libro) => {
      if (libro.leido) acc.leidos++;
      else acc.noLeidos++;
      return acc;
    },
    { leidos: 0, noLeidos: 0 }  // valor inicial del acumulador
  );

// Genera una nueva colección ordenada por año de publicación
// Usa array.sort() sobre una copia del array (para no mutar el original)
// Parámetros:
//   - coleccion: Array de libros
//   - asc: boolean, true = orden ascendente por año, false = descendente
// Retorna: nuevo array de libros ordenado por año
const ordenarPorAnio = (coleccion, asc = true) =>
  [...coleccion].sort((a, b) => (asc ? a.año - b.año : b.año - a.año));

// Filtra libros por autor — comparando nombre de autor (ignorando mayúsculas/minúsculas)
// Usa array.filter()
// Parámetros:
//   - coleccion: Array de libros
//   - autorBuscado: string con el nombre del autor a buscar
// Retorna: nuevo array con los libros cuyo autor coincide
const filtrarPorAutor = (coleccion, autorBuscado) =>
  coleccion.filter(
    libro => libro.autor.toLowerCase() === autorBuscado.toLowerCase()
  );

// Exportamos todas las funciones para que puedan usarse desde otros archivos
module.exports = {
  agregarLibro,
  eliminarUltimo,
  buscarPorId,
  filtrarPorLeido,
  obtenerTitulos,
  contarLeidos,
  ordenarPorAnio,
  filtrarPorAutor
};
