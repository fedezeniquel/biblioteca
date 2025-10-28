/**
 * Controller: SocioController
 * Patrón MVC - Controlador de lógica de negocio para socios
 * Principio SOLID: Single Responsibility - Solo maneja lógica de socios
 */

class SocioController {
  constructor() {
    this.socioDAO = new SocioDAO();
  }

  /**
   * Obtiene todos los socios
   * @returns {Socio[]} Array de socios
   */
  obtenerTodos() {
    try {
      return this.socioDAO.obtenerTodos();
    } catch (error) {
      notificationObserver.notificar(EVENTOS.ERROR, {
        mensaje: 'Error al obtener socios',
        error
      });
      throw error;
    }
  }

  /**
   * Busca socios por término
   * @param {string} termino - Término de búsqueda
   * @returns {Socio[]} Array de socios encontrados
   */
  buscar(termino) {
    try {
      if (!termino || termino.trim() === '') {
        return this.obtenerTodos();
      }
      return this.socioDAO.buscar(termino.trim());
    } catch (error) {
      notificationObserver.notificar(EVENTOS.ERROR, {
        mensaje: 'Error al buscar socios',
        error
      });
      throw error;
    }
  }

  /**
   * Registra un nuevo socio
   * @param {Object} data - Datos del socio
   * @returns {Socio} Socio creado
   */
  registrar(data) {
    try {
      // Verificar si el DNI ya existe (rechazar inscripción)
      const socioExistente = this.socioDAO.buscarPorDNI(data.dni);
      if (socioExistente) {
        throw new Error('Ya existe un socio registrado con ese DNI');
      }
      
      // Generar número de socio
      const numeroSocio = this.socioDAO.generarNumeroSocio();
      
      // Usar Factory para crear el socio
      const socio = EntityFactory.crearSocio(data, numeroSocio);
      
      // Validar antes de guardar
      if (!socio.esValido()) {
        throw new Error('Los datos del socio no son válidos');
      }
      
      // Guardar en el DAO
      this.socioDAO.guardar(socio);
      
      // Notificar a los observadores
      notificationObserver.notificar(EVENTOS.SOCIO_REGISTRADO, socio);
      notificationObserver.notificar(EVENTOS.EXITO, {
        mensaje: `Socio "${socio.nombre}" registrado con número ${socio.numeroSocio}`
      });
      
      return socio;
    } catch (error) {
      notificationObserver.notificar(EVENTOS.ERROR, {
        mensaje: 'Error al registrar socio',
        error
      });
      throw error;
    }
  }

  /**
   * Busca un socio por número
   * @param {string} numeroSocio - Número del socio
   * @returns {Socio|null} Socio encontrado o null
   */
  buscarPorNumero(numeroSocio) {
    try {
      return this.socioDAO.buscarPorNumero(numeroSocio);
    } catch (error) {
      notificationObserver.notificar(EVENTOS.ERROR, {
        mensaje: 'Error al buscar socio',
        error
      });
      throw error;
    }
  }
}
