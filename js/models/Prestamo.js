/**
 * Modelo: Prestamo
 * Representa la entidad Préstamo del sistema
 * Principio SOLID: Single Responsibility - Solo maneja datos del préstamo
 */

class Prestamo {
  /**
   * Constructor del modelo Prestamo
   * @param {string} id - ID único del préstamo
   * @param {string} numeroSocio - Número del socio
   * @param {string} nombreSocio - Nombre del socio
   * @param {string} isbn - ISBN del libro
   * @param {string} tituloLibro - Título del libro
   * @param {string} fechaPrestamo - Fecha del préstamo
   * @param {string} fechaDevolucionEstimada - Fecha estimada de devolución
   * @param {string} estado - Estado del préstamo (activo/devuelto)
   */
  constructor(
    id,
    numeroSocio,
    nombreSocio,
    isbn,
    tituloLibro,
    fechaPrestamo,
    fechaDevolucionEstimada,
    estado = 'activo'
  ) {
    this.id = id;
    this.numeroSocio = numeroSocio;
    this.nombreSocio = nombreSocio;
    this.isbn = isbn;
    this.tituloLibro = tituloLibro;
    this.fechaPrestamo = fechaPrestamo;
    this.fechaDevolucionEstimada = fechaDevolucionEstimada;
    this.estado = estado;
  }

  /**
   * Calcula los días restantes hasta la devolución
   * @returns {number} Días restantes (negativo si está atrasado)
   */
  calcularDiasRestantes() {
    const hoy = new Date();
    const fechaDevolucion = new Date(this.fechaDevolucionEstimada);
    const diferencia = fechaDevolucion - hoy;
    return Math.ceil(diferencia / (1000 * 60 * 60 * 24));
  }

  /**
   * Verifica si el préstamo está atrasado
   * @returns {boolean} true si está atrasado
   */
  estaAtrasado() {
    return this.calcularDiasRestantes() < 0;
  }

  /**
   * Obtiene el estado del préstamo (atrasado, próximo a vencer, a tiempo)
   * @returns {Object} Estado con clase CSS y texto
   */
  obtenerEstadoVisual() {
    const diasRestantes = this.calcularDiasRestantes();
    
    if (diasRestantes < 0) {
      return {
        clase: 'atrasado',
        texto: `ATRASADO (${Math.abs(diasRestantes)} días)`
      };
    } else if (diasRestantes <= 3) {
      return {
        clase: 'prestado',
        texto: `Próximo a vencer (${diasRestantes} días)`
      };
    } else {
      return {
        clase: 'disponible',
        texto: `${diasRestantes} días restantes`
      };
    }
  }

  /**
   * Convierte el préstamo a objeto plano para almacenamiento
   * @returns {Object} Objeto con los datos del préstamo
   */
  toJSON() {
    return {
      id: this.id,
      numeroSocio: this.numeroSocio,
      nombreSocio: this.nombreSocio,
      isbn: this.isbn,
      tituloLibro: this.tituloLibro,
      fechaPrestamo: this.fechaPrestamo,
      fechaDevolucionEstimada: this.fechaDevolucionEstimada,
      estado: this.estado
    };
  }

  /**
   * Crea una instancia de Prestamo desde un objeto plano
   * @param {Object} data - Datos del préstamo
   * @returns {Prestamo} Instancia de Prestamo
   */
  static fromJSON(data) {
    return new Prestamo(
      data.id,
      data.numeroSocio,
      data.nombreSocio,
      data.isbn,
      data.tituloLibro,
      data.fechaPrestamo,
      data.fechaDevolucionEstimada,
      data.estado
    );
  }
}
