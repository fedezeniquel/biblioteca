/**
 * Modelo: Libro
 * Representa la entidad Libro del sistema
 * Principio SOLID: Single Responsibility - Solo maneja datos del libro
 */

class Libro {
  /**
   * Constructor del modelo Libro
   * @param {string} isbn - Código ISBN del libro
   * @param {string} titulo - Título del libro
   * @param {string} autor - Autor del libro
   * @param {string} categoria - Categoría del libro
   * @param {string} estado - Estado actual (disponible/prestado)
   */
  constructor(isbn, titulo, autor, categoria, estado = 'disponible') {
    this.isbn = isbn;
    this.titulo = titulo;
    this.autor = autor;
    this.categoria = categoria;
    this.estado = estado;
  }

  /**
   * Valida que el libro tenga todos los datos requeridos
   * @returns {boolean} true si es válido
   */
  esValido() {
    return this.isbn && this.titulo && this.autor && this.categoria;
  }

  /**
   * Verifica si el libro está disponible para préstamo
   * @returns {boolean} true si está disponible
   */
  estaDisponible() {
    return this.estado === 'disponible';
  }

  /**
   * Cambia el estado del libro
   * @param {string} nuevoEstado - Nuevo estado del libro
   */
  cambiarEstado(nuevoEstado) {
    this.estado = nuevoEstado;
  }

  /**
   * Convierte el libro a objeto plano para almacenamiento
   * @returns {Object} Objeto con los datos del libro
   */
  toJSON() {
    return {
      isbn: this.isbn,
      titulo: this.titulo,
      autor: this.autor,
      categoria: this.categoria,
      estado: this.estado
    };
  }

  /**
   * Crea una instancia de Libro desde un objeto plano
   * @param {Object} data - Datos del libro
   * @returns {Libro} Instancia de Libro
   */
  static fromJSON(data) {
    return new Libro(
      data.isbn,
      data.titulo,
      data.autor,
      data.categoria,
      data.estado
    );
  }
}
