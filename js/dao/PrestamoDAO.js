/**
 * DAO (Data Access Object): PrestamoDAO
 * Patrón DAO - Abstrae el acceso a datos de préstamos
 * Principio SOLID: Single Responsibility - Solo maneja persistencia de préstamos
 */

class PrestamoDAO {
  constructor() {
    this.storageKey = 'prestamos';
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
   * Obtiene todos los préstamos
   * @returns {Prestamo[]} Array de instancias de Prestamo
   */
  obtenerTodos() {
    const data = JSON.parse(localStorage.getItem(this.storageKey)) || [];
    return data.map(item => Prestamo.fromJSON(item));
  }

  /**
   * Busca un préstamo por ID
   * @param {string} id - ID del préstamo
   * @returns {Prestamo|null} Instancia de Prestamo o null si no existe
   */
  buscarPorId(id) {
    const prestamos = this.obtenerTodos();
    return prestamos.find(prestamo => prestamo.id === id) || null;
  }

  /**
   * Busca préstamos por número de socio
   * @param {string} numeroSocio - Número del socio
   * @returns {Prestamo[]} Array de préstamos del socio
   */
  buscarPorSocio(numeroSocio) {
    const prestamos = this.obtenerTodos();
    return prestamos.filter(
      prestamo => prestamo.numeroSocio === numeroSocio
    );
  }

  /**
   * Busca préstamos por ISBN
   * @param {string} isbn - ISBN del libro
   * @returns {Prestamo[]} Array de préstamos del libro
   */
  buscarPorISBN(isbn) {
    const prestamos = this.obtenerTodos();
    return prestamos.filter(prestamo => prestamo.isbn === isbn);
  }

  /**
   * Busca préstamos activos por término (socio o ISBN)
   * @param {string} termino - Término de búsqueda
   * @returns {Prestamo[]} Array de préstamos encontrados
   */
  buscarActivos(termino) {
    const prestamos = this.obtenerActivos();
    
    return prestamos.filter(
      prestamo =>
        prestamo.numeroSocio.includes(termino) ||
        prestamo.isbn.includes(termino)
    );
  }

  /**
   * Guarda un nuevo préstamo
   * @param {Prestamo} prestamo - Instancia de Prestamo
   * @returns {boolean} true si se guardó correctamente
   */
  guardar(prestamo) {
    const prestamos = this.obtenerTodos();
    prestamos.push(prestamo);
    this.guardarTodos(prestamos);
    return true;
  }

  /**
   * Actualiza un préstamo existente
   * @param {Prestamo} prestamo - Instancia de Prestamo actualizada
   * @returns {boolean} true si se actualizó correctamente
   */
  actualizar(prestamo) {
    const prestamos = this.obtenerTodos();
    const index = prestamos.findIndex(p => p.id === prestamo.id);
    
    if (index === -1) {
      throw new Error('Préstamo no encontrado');
    }

    prestamos[index] = prestamo;
    this.guardarTodos(prestamos);
    return true;
  }

  /**
   * Elimina un préstamo por ID
   * @param {string} id - ID del préstamo
   * @returns {boolean} true si se eliminó correctamente
   */
  eliminar(id) {
    const prestamos = this.obtenerTodos();
    const prestamosFiltrados = prestamos.filter(p => p.id !== id);
    
    if (prestamos.length === prestamosFiltrados.length) {
      throw new Error('Préstamo no encontrado');
    }

    this.guardarTodos(prestamosFiltrados);
    return true;
  }

  /**
   * Guarda todos los préstamos en el almacenamiento
   * @param {Prestamo[]} prestamos - Array de préstamos
   */
  guardarTodos(prestamos) {
    const data = prestamos.map(prestamo => prestamo.toJSON());
    localStorage.setItem(this.storageKey, JSON.stringify(data));
  }

  /**
   * Obtiene préstamos activos
   * @returns {Prestamo[]} Array de préstamos activos
   */
  obtenerActivos() {
    return this.obtenerTodos().filter(
      prestamo => prestamo.estado === 'activo'
    );
  }

  /**
   * Obtiene préstamos atrasados
   * @returns {Prestamo[]} Array de préstamos atrasados
   */
  obtenerAtrasados() {
    return this.obtenerActivos().filter(prestamo => prestamo.estaAtrasado());
  }
}
