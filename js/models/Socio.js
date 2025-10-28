/**
 * Modelo: Socio
 * Representa la entidad Socio del sistema
 * Principio SOLID: Single Responsibility - Solo maneja datos del socio
 */

class Socio {
  /**
   * Constructor del modelo Socio
   * @param {string} numeroSocio - Número único del socio
   * @param {string} nombre - Nombre completo
   * @param {string} dni - Documento de identidad
   * @param {string} email - Correo electrónico
   * @param {string} telefono - Número de teléfono
   * @param {string} direccion - Dirección completa
   * @param {string} fechaRegistro - Fecha de registro
   * @param {string} estado - Estado del socio (activo/inactivo)
   */
  constructor(
    numeroSocio,
    nombre,
    dni,
    email,
    telefono,
    direccion,
    fechaRegistro,
    estado = 'activo'
  ) {
    this.numeroSocio = numeroSocio;
    this.nombre = nombre;
    this.dni = dni;
    this.email = email;
    this.telefono = telefono;
    this.direccion = direccion;
    this.fechaRegistro = fechaRegistro;
    this.estado = estado;
  }

  /**
   * Valida que el socio tenga todos los datos requeridos
   * @returns {boolean} true si es válido
   */
  esValido() {
    return (
      this.nombre &&
      this.dni &&
      this.email &&
      this.telefono &&
      this.direccion &&
      this.validarEmail()
    );
  }

  /**
   * Valida el formato del email
   * @returns {boolean} true si el email es válido
   */
  validarEmail() {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(this.email);
  }

  /**
   * Verifica si el socio está activo
   * @returns {boolean} true si está activo
   */
  estaActivo() {
    return this.estado === 'activo';
  }

  /**
   * Convierte el socio a objeto plano para almacenamiento
   * @returns {Object} Objeto con los datos del socio
   */
  toJSON() {
    return {
      numeroSocio: this.numeroSocio,
      nombre: this.nombre,
      dni: this.dni,
      email: this.email,
      telefono: this.telefono,
      direccion: this.direccion,
      fechaRegistro: this.fechaRegistro,
      estado: this.estado
    };
  }

  /**
   * Crea una instancia de Socio desde un objeto plano
   * @param {Object} data - Datos del socio
   * @returns {Socio} Instancia de Socio
   */
  static fromJSON(data) {
    return new Socio(
      data.numeroSocio,
      data.nombre,
      data.dni,
      data.email,
      data.telefono,
      data.direccion,
      data.fechaRegistro,
      data.estado
    );
  }
}
