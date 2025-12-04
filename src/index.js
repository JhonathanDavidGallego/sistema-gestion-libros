// src/index.js

const {
  agregarLibro,
  eliminarUltimo,
  buscarPorId,
  filtrarPorLeido,
  obtenerTitulos,
  contarLeidos,
  ordenarPorAnio,
  filtrarPorAutor
} = require('./bookUtils');

// Nuestra colección inicial de libros — array de objetos
const libros = [
  { id: 1, titulo: "Cien años de soledad", autor: "Gabriel García Márquez", año: 1967, leido: true },
  { id: 2, titulo: "Don Quijote de la Mancha", autor: "Miguel de Cervantes", año: 1605, leido: false },
  { id: 3, titulo: "El principito", autor: "Antoine de Saint-Exupéry", año: 1943, leido: true }
];

// --- Ejemplos de uso y pruebas ---
// 1) Agregar un libro
agregarLibro(libros, { id: 4, titulo: "1984", autor: "George Orwell", año: 1949, leido: false });

// 2) Mostrar todos los títulos
console.log("Títulos de libros:", obtenerTitulos(libros));

// 3) Filtrar libros leídos
console.log("Libros leídos:", filtrarPorLeido(libros, true));

// 4) Contar leídos / no leídos
console.log("Conteo leídos/no leídos:", contarLeidos(libros));

// 5) Ordenar por año descendente
console.log("Libros ordenados por año (desc):", ordenarPorAnio(libros, false));

// 6) Buscar por ID
console.log("Buscar libro con id=2:", buscarPorId(libros, 2));

// 7) Eliminar último libro
const eliminado = eliminarUltimo(libros);
console.log("Libro eliminado:", eliminado);

// 8) Mostrar colección final
console.log("Colección actual de libros:", libros);
