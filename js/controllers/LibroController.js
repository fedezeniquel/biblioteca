/**
 * Controller: LibroController
 * Patrón MVC - Controlador de lógica de negocio para libros
 * Principio SOLID: Single Responsibility - Solo maneja lógica de libros
 */

class LibroController {
  constructor() {
    this.libroDAO = new LibroDAO();
  }

  /**
   * Obtiene todos los libros
   * @returns {Libro[]} Array de libros
   */
  obtenerTodos() {
    try {
      return this.libroDAO.obtenerTodos();
    } catch (error) {
      notificationObserver.notificar(EVENTOS.ERROR, {
        mensaje: 'Error al obtener libros',
        error
      });
      throw error;
    }
  }

  /**
   * Busca libros por término
   * @param {string} termino - Término de búsqueda
   * @returns {Libro[]} Array de libros encontrados
   */
  buscar(termino) {
    try {
      if (!termino || termino.trim() === '') {
        throw new Error('Debe ingresar un término de búsqueda');
      }
      return this.libroDAO.buscar(termino.trim());
    } catch (error) {
      notificationObserver.notificar(EVENTOS.ERROR, {
        mensaje: 'Error al buscar libros',
        error
      });
      throw error;
    }
  }

  /**
   * Agrega un nuevo libro al catálogo
   * @param {Object} data - Datos del libro
   * @returns {Libro} Libro creado
   */
  agregar(data) {
    try {
      // Usar Factory para crear el libro
      const libro = EntityFactory.crearLibro(data);
      
      // Validar antes de guardar
      if (!libro.esValido()) {
        throw new Error('Los datos del libro no son válidos');
      }
      
      // Guardar en el DAO
      this.libroDAO.guardar(libro);
      
      // Notificar a los observadores
      notificationObserver.notificar(EVENTOS.LIBRO_AGREGADO, libro);
      notificationObserver.notificar(EVENTOS.EXITO, {
        mensaje: `Libro "${libro.titulo}" agregado exitosamente`
      });
      
      return libro;
    } catch (error) {
      notificationObserver.notificar(EVENTOS.ERROR, {
        mensaje: 'Error al agregar libro',
        error
      });
      throw error;
    }
  }

  /**
   * Actualiza el estado de un libro
   * @param {string} isbn - ISBN del libro
   * @param {string} nuevoEstado - Nuevo estado del libro
   * @returns {Libro} Libro actualizado
   */
  actualizarEstado(isbn, nuevoEstado) {
    try {
      const libro = this.libroDAO.buscarPorISBN(isbn);
      
      if (!libro) {
        throw new Error('Libro no encontrado');
      }
      
      libro.cambiarEstado(nuevoEstado);
      this.libroDAO.actualizar(libro);
      
      notificationObserver.notificar(EVENTOS.LIBRO_ACTUALIZADO, libro);
      
      return libro;
    } catch (error) {
      notificationObserver.notificar(EVENTOS.ERROR, {
        mensaje: 'Error al actualizar estado del libro',
        error
      });
      throw error;
    }
  }

  /**
   * Obtiene libros disponibles
   * @returns {Libro[]} Array de libros disponibles
   */
  obtenerDisponibles() {
    try {
      return this.libroDAO.obtenerDisponibles();
    } catch (error) {
      notificationObserver.notificar(EVENTOS.ERROR, {
        mensaje: 'Error al obtener libros disponibles',
        error
      });
      throw error;
    }
  }
}
