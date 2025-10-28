/**
 * DAO (Data Access Object): DevolucionDAO
 * Patrón DAO - Abstrae el acceso a datos de devoluciones
 * Principio SOLID: Single Responsibility - Solo maneja persistencia de devoluciones
 */

class DevolucionDAO {
  constructor() {
    this.storageKey = 'devoluciones';
    this.inicializar();
  }

  /**
   * Inicializa el almacenamiento
   */
  inicializar() {
    if (!localStorage.getItem(this.storageKey)) {
      localStorage.setItem(this.storageKey, JSON.stringify([]));
    }
  }

  /**
   * Obtiene todas las devoluciones
   * @returns {Devolucion[]} Array de instancias de Devolucion
   */
  obtenerTodos() {
    const data = JSON.parse(localStorage.getItem(this.storageKey)) || [];
    return data.map(item => Devolucion.fromJSON(item));
  }

  /**
   * Busca una devolución por ID
   * @param {string} id - ID de la devolución
   * @returns {Devolucion|null} Instancia de Devolucion o null si no existe
   */
  buscarPorId(id) {
    const devoluciones = this.obtenerTodos();
    return devoluciones.find(devolucion => devolucion.id === id) || null;
  }

  /**
   * Busca devoluciones por número de socio
   * @param {string} numeroSocio - Número del socio
   * @returns {Devolucion[]} Array de devoluciones del socio
   */
  buscarPorSocio(numeroSocio) {
    const devoluciones = this.obtenerTodos();
    return devoluciones.filter(
      devolucion => devolucion.numeroSocio === numeroSocio
    );
  }

  /**
   * Guarda una nueva devolución
   * @param {Devolucion} devolucion - Instancia de Devolucion
   * @returns {boolean} true si se guardó correctamente
   */
  guardar(devolucion) {
    const devoluciones = this.obtenerTodos();
    devoluciones.push(devolucion);
    this.guardarTodos(devoluciones);
    return true;
  }

  /**
   * Guarda todas las devoluciones en el almacenamiento
   * @param {Devolucion[]} devoluciones - Array de devoluciones
   */
  guardarTodos(devoluciones) {
    const data = devoluciones.map(devolucion => devolucion.toJSON());
    localStorage.setItem(this.storageKey, JSON.stringify(data));
  }

  /**
   * Obtiene las últimas N devoluciones
   * @param {number} cantidad - Cantidad de devoluciones a obtener
   * @returns {Devolucion[]} Array de devoluciones recientes
   */
  obtenerRecientes(cantidad = 20) {
    const devoluciones = this.obtenerTodos();
    return devoluciones.slice(-cantidad).reverse();
  }

  /**
   * Obtiene devoluciones con multa
   * @returns {Devolucion[]} Array de devoluciones con multa
   */
  obtenerConMulta() {
    return this.obtenerTodos().filter(devolucion => devolucion.tieneMulta());
  }

  /**
   * Calcula el total de multas
   * @returns {number} Total de multas
   */
  calcularTotalMultas() {
    const devoluciones = this.obtenerConMulta();
    return devoluciones.reduce((total, dev) => total + dev.multa, 0);
  }
}
