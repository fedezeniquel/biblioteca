/**
 * Factory Method Pattern: EntityFactory
 * Patrón Creacional - Centraliza la creación de entidades del sistema
 * Principio SOLID: Open/Closed - Abierto para extensión, cerrado para modificación
 */

class EntityFactory {
  /**
   * Crea una instancia de Libro
   * @param {Object} data - Datos del libro
   * @returns {Libro} Nueva instancia de Libro
   */
  static crearLibro(data) {
    return new Libro(
      data.isbn,
      data.titulo,
      data.autor,
      data.categoria,
      data.estado || 'disponible'
    );
  }

  /**
   * Crea una instancia de Socio con número generado
   * @param {Object} data - Datos del socio
   * @param {string} numeroSocio - Número de socio generado
   * @returns {Socio} Nueva instancia de Socio
   */
  static crearSocio(data, numeroSocio) {
    const fechaRegistro = new Date().toISOString().split('T')[0];
    
    return new Socio(
      numeroSocio,
      data.nombre,
      data.dni,
      data.email,
      data.telefono,
      data.direccion,
      fechaRegistro,
      'activo'
    );
  }

  /**
   * Crea una instancia de Prestamo
   * @param {Object} data - Datos del préstamo
   * @returns {Prestamo} Nueva instancia de Prestamo
   */
  static crearPrestamo(data) {
    const id = Date.now().toString();
    
    return new Prestamo(
      id,
      data.numeroSocio,
      data.nombreSocio,
      data.isbn,
      data.tituloLibro,
      data.fechaPrestamo,
      data.fechaDevolucionEstimada,
      'activo'
    );
  }

  /**
   * Crea una instancia de Devolucion
   * @param {Prestamo} prestamo - Préstamo a devolver
   * @param {string} fechaDevolucionReal - Fecha real de devolución
   * @returns {Devolucion} Nueva instancia de Devolucion
   */
  static crearDevolucion(prestamo, fechaDevolucionReal) {
    const id = Date.now().toString();
    
    // Calcular multa usando el método estático del modelo
    const { diasAtraso, multa, estado } = Devolucion.calcularMulta(
      prestamo.fechaDevolucionEstimada,
      fechaDevolucionReal
    );
    
    return new Devolucion(
      id,
      prestamo.id,
      prestamo.numeroSocio,
      prestamo.nombreSocio,
      prestamo.isbn,
      prestamo.tituloLibro,
      prestamo.fechaPrestamo,
      prestamo.fechaDevolucionEstimada,
      fechaDevolucionReal,
      diasAtraso,
      multa,
      estado
    );
  }

  /**
   * Calcula la fecha de devolución estimada (15 días desde hoy)
   * @param {string} fechaPrestamo - Fecha del préstamo
   * @returns {string} Fecha de devolución estimada en formato YYYY-MM-DD
   */
  static calcularFechaDevolucion(fechaPrestamo) {
    const fecha = new Date(fechaPrestamo);
    fecha.setDate(fecha.getDate() + 15);
    return fecha.toISOString().split('T')[0];
  }
}
