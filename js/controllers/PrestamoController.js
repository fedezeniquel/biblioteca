/**
 * Controller: PrestamoController
 * Patrón MVC - Controlador de lógica de negocio para préstamos
 * Principio SOLID: Single Responsibility - Solo maneja lógica de préstamos
 */

class PrestamoController {
  constructor() {
    this.prestamoDAO = new PrestamoDAO();
    this.libroController = new LibroController();
    this.socioController = new SocioController();
  }

  /**
   * Obtiene todos los préstamos activos
   * @returns {Prestamo[]} Array de préstamos activos
   */
  obtenerActivos() {
    try {
      return this.prestamoDAO.obtenerActivos();
    } catch (error) {
      notificationObserver.notificar(EVENTOS.ERROR, {
        mensaje: 'Error al obtener préstamos activos',
        error
      });
      throw error;
    }
  }

  /**
   * Busca préstamos activos por término
   * @param {string} termino - Término de búsqueda (socio o ISBN)
   * @returns {Prestamo[]} Array de préstamos encontrados
   */
  buscarActivos(termino) {
    try {
      if (!termino || termino.trim() === '') {
        throw new Error('Debe ingresar un término de búsqueda');
      }
      return this.prestamoDAO.buscarActivos(termino.trim());
    } catch (error) {
      notificationObserver.notificar(EVENTOS.ERROR, {
        mensaje: 'Error al buscar préstamos',
        error
      });
      throw error;
    }
  }

  /**
   * Crea un nuevo préstamo
   * @param {Object} data - Datos del préstamo
   * @returns {Prestamo} Préstamo creado
   */
  crear(data) {
    try {
      // Validar que el socio existe
      const socio = this.socioController.buscarPorNumero(data.numeroSocio);
      if (!socio) {
        throw new Error('El número de socio no existe');
      }
      
      // Validar que el libro existe y está disponible
      const libro = this.libroController.obtenerTodos()
        .find(l => l.isbn === data.isbn);
      
      if (!libro) {
        throw new Error('El libro no existe');
      }
      
      if (!libro.estaDisponible()) {
        throw new Error('El libro no está disponible');
      }
      
      // Calcular fecha de devolución
      const fechaDevolucionEstimada = EntityFactory.calcularFechaDevolucion(
        data.fechaPrestamo
      );
      
      // Crear préstamo usando Factory
      const prestamo = EntityFactory.crearPrestamo({
        numeroSocio: socio.numeroSocio,
        nombreSocio: socio.nombre,
        isbn: libro.isbn,
        tituloLibro: libro.titulo,
        fechaPrestamo: data.fechaPrestamo,
        fechaDevolucionEstimada: fechaDevolucionEstimada
      });
      
      // Guardar préstamo
      this.prestamoDAO.guardar(prestamo);
      
      // Cambiar estado del libro a "prestado"
      this.libroController.actualizarEstado(libro.isbn, 'prestado');
      
      // Notificar a los observadores
      notificationObserver.notificar(EVENTOS.PRESTAMO_CREADO, prestamo);
      notificationObserver.notificar(EVENTOS.EXITO, {
        mensaje: `Préstamo registrado. Entregar libro a ${socio.nombre}`
      });
      
      return prestamo;
    } catch (error) {
      notificationObserver.notificar(EVENTOS.ERROR, {
        mensaje: 'Error al crear préstamo',
        error
      });
      throw error;
    }
  }

  /**
   * Busca un préstamo por ID
   * @param {string} id - ID del préstamo
   * @returns {Prestamo|null} Préstamo encontrado o null
   */
  buscarPorId(id) {
    try {
      return this.prestamoDAO.buscarPorId(id);
    } catch (error) {
      notificationObserver.notificar(EVENTOS.ERROR, {
        mensaje: 'Error al buscar préstamo',
        error
      });
      throw error;
    }
  }

  /**
   * Obtiene préstamos atrasados
   * @returns {Prestamo[]} Array de préstamos atrasados
   */
  obtenerAtrasados() {
    try {
      return this.prestamoDAO.obtenerAtrasados();
    } catch (error) {
      notificationObserver.notificar(EVENTOS.ERROR, {
        mensaje: 'Error al obtener préstamos atrasados',
        error
      });
      throw error;
    }
  }
}
