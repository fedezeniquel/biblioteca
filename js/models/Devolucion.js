/**
 * Modelo: Devolucion
 * Representa la entidad Devolución del sistema
 * Principio SOLID: Single Responsibility - Solo maneja datos de devolución
 */

class Devolucion {
  // Constante para el cálculo de multas
  static MULTA_POR_DIA = 0.50;

  /**
   * Constructor del modelo Devolucion
   * @param {string} id - ID único de la devolución
   * @param {string} prestamoId - ID del préstamo asociado
   * @param {string} numeroSocio - Número del socio
   * @param {string} nombreSocio - Nombre del socio
   * @param {string} isbn - ISBN del libro
   * @param {string} tituloLibro - Título del libro
   * @param {string} fechaPrestamo - Fecha del préstamo
   * @param {string} fechaDevolucionEstimada - Fecha estimada
   * @param {string} fechaDevolucionReal - Fecha real de devolución
   * @param {number} diasAtraso - Días de atraso
   * @param {number} multa - Monto de la multa
   * @param {string} estado - Estado (normal/con_multa)
   */
  constructor(
    id,
    prestamoId,
    numeroSocio,
    nombreSocio,
    isbn,
    tituloLibro,
    fechaPrestamo,
    fechaDevolucionEstimada,
    fechaDevolucionReal,
    diasAtraso,
    multa,
    estado
  ) {
    this.id = id;
    this.prestamoId = prestamoId;
    this.numeroSocio = numeroSocio;
    this.nombreSocio = nombreSocio;
    this.isbn = isbn;
    this.tituloLibro = tituloLibro;
    this.fechaPrestamo = fechaPrestamo;
    this.fechaDevolucionEstimada = fechaDevolucionEstimada;
    this.fechaDevolucionReal = fechaDevolucionReal;
    this.diasAtraso = diasAtraso;
    this.multa = multa;
    this.estado = estado;
  }

  /**
   * Calcula la multa basada en días de atraso
   * @param {string} fechaEstimada - Fecha estimada de devolución
   * @param {string} fechaReal - Fecha real de devolución
   * @returns {Object} Objeto con diasAtraso, multa y estado
   */
  static calcularMulta(fechaEstimada, fechaReal) {
    const fechaDevolucionEstimada = new Date(fechaEstimada);
    const fechaDevolucionReal = new Date(fechaReal);
    
    const diferencia = Math.ceil(
      (fechaDevolucionReal - fechaDevolucionEstimada) / (1000 * 60 * 60 * 24)
    );
    
    const hayMulta = diferencia > 0;
    const diasAtraso = hayMulta ? diferencia : 0;
    const multa = diasAtraso * Devolucion.MULTA_POR_DIA;
    const estado = hayMulta ? 'con_multa' : 'normal';
    
    return { diasAtraso, multa, estado };
  }

  /**
   * Verifica si la devolución tiene multa
   * @returns {boolean} true si tiene multa
   */
  tieneMulta() {
    return this.estado === 'con_multa';
  }

  /**
   * Convierte la devolución a objeto plano para almacenamiento
   * @returns {Object} Objeto con los datos de la devolución
   */
  toJSON() {
    return {
      id: this.id,
      prestamoId: this.prestamoId,
      numeroSocio: this.numeroSocio,
      nombreSocio: this.nombreSocio,
      isbn: this.isbn,
      tituloLibro: this.tituloLibro,
      fechaPrestamo: this.fechaPrestamo,
      fechaDevolucionEstimada: this.fechaDevolucionEstimada,
      fechaDevolucionReal: this.fechaDevolucionReal,
      diasAtraso: this.diasAtraso,
      multa: this.multa,
      estado: this.estado
    };
  }

  /**
   * Crea una instancia de Devolucion desde un objeto plano
   * @param {Object} data - Datos de la devolución
   * @returns {Devolucion} Instancia de Devolucion
   */
  static fromJSON(data) {
    return new Devolucion(
      data.id,
      data.prestamoId,
      data.numeroSocio,
      data.nombreSocio,
      data.isbn,
      data.tituloLibro,
      data.fechaPrestamo,
      data.fechaDevolucionEstimada,
      data.fechaDevolucionReal,
      data.diasAtraso,
      data.multa,
      data.estado
    );
  }
}
