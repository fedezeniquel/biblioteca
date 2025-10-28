/**
 * Controller: DevolucionController
 * Patrón MVC - Controlador de lógica de negocio para devoluciones
 * Principio SOLID: Single Responsibility - Solo maneja lógica de devoluciones
 */

class DevolucionController {
  constructor() {
    this.devolucionDAO = new DevolucionDAO();
    this.prestamoController = new PrestamoController();
    this.libroController = new LibroController();
  }

  /**
   * Obtiene devoluciones recientes
   * @param {number} cantidad - Cantidad de devoluciones a obtener
   * @returns {Devolucion[]} Array de devoluciones recientes
   */
  obtenerRecientes(cantidad = 20) {
    try {
      return this.devolucionDAO.obtenerRecientes(cantidad);
    } catch (error) {
      notificationObserver.notificar(EVENTOS.ERROR, {
        mensaje: 'Error al obtener devoluciones',
        error
      });
      throw error;
    }
  }

  /**
   * Registra una devolución
   * @param {string} prestamoId - ID del préstamo
   * @param {string} fechaDevolucionReal - Fecha real de devolución
   * @returns {Devolucion} Devolución creada
   */
  registrar(prestamoId, fechaDevolucionReal) {
    try {
      // Buscar el préstamo
      const prestamo = this.prestamoController.buscarPorId(prestamoId);
      
      if (!prestamo) {
        throw new Error('Préstamo no encontrado');
      }
      
      if (prestamo.estado !== 'activo') {
        throw new Error('El préstamo ya fue devuelto');
      }
      
      // Crear devolución usando Factory
      const devolucion = EntityFactory.crearDevolucion(
        prestamo,
        fechaDevolucionReal
      );
      
      // Guardar devolución
      this.devolucionDAO.guardar(devolucion);
      
      // Actualizar estado del préstamo a "devuelto"
      prestamo.estado = 'devuelto';
      const prestamoDAO = new PrestamoDAO();
      prestamoDAO.actualizar(prestamo);
      
      // Cambiar estado del libro a "disponible"
      this.libroController.actualizarEstado(prestamo.isbn, 'disponible');
      
      // Notificar a los observadores
      notificationObserver.notificar(EVENTOS.DEVOLUCION_REGISTRADA, devolucion);
      
      if (devolucion.tieneMulta()) {
        notificationObserver.notificar(EVENTOS.MULTA_GENERADA, {
          devolucion,
          mensaje: `Multa de $${devolucion.multa.toFixed(2)} por ${devolucion.diasAtraso} día(s) de atraso`
        });
      }
      
      notificationObserver.notificar(EVENTOS.EXITO, {
        mensaje: devolucion.tieneMulta()
          ? `Devolución registrada con multa de $${devolucion.multa.toFixed(2)}`
          : 'Devolución registrada sin multa'
      });
      
      return devolucion;
    } catch (error) {
      notificationObserver.notificar(EVENTOS.ERROR, {
        mensaje: 'Error al registrar devolución',
        error
      });
      throw error;
    }
  }

  /**
   * Obtiene el total de multas
   * @returns {number} Total de multas
   */
  obtenerTotalMultas() {
    try {
      return this.devolucionDAO.calcularTotalMultas();
    } catch (error) {
      notificationObserver.notificar(EVENTOS.ERROR, {
        mensaje: 'Error al calcular total de multas',
        error
      });
      throw error;
    }
  }
}
