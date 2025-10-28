/**
 * DAO (Data Access Object): SocioDAO
 * Patrón DAO - Abstrae el acceso a datos de socios
 * Principio SOLID: Single Responsibility - Solo maneja persistencia de socios
 */

class SocioDAO {
  constructor() {
    this.storageKey = 'socios';
    this.contadorKey = 'contadorSocios';
    this.inicializar();
  }

  /**
   * Inicializa el almacenamiento
   */
  inicializar() {
    if (!localStorage.getItem(this.storageKey)) {
      localStorage.setItem(this.storageKey, JSON.stringify([]));
    }
    if (!localStorage.getItem(this.contadorKey)) {
      localStorage.setItem(this.contadorKey, '1000');
    }
  }

  /**
   * Obtiene todos los socios
   * @returns {Socio[]} Array de instancias de Socio
   */
  obtenerTodos() {
    const data = JSON.parse(localStorage.getItem(this.storageKey)) || [];
    return data.map(item => Socio.fromJSON(item));
  }

  /**
   * Busca un socio por número de socio
   * @param {string} numeroSocio - Número del socio
   * @returns {Socio|null} Instancia de Socio o null si no existe
   */
  buscarPorNumero(numeroSocio) {
    const socios = this.obtenerTodos();
    return socios.find(socio => socio.numeroSocio === numeroSocio) || null;
  }

  /**
   * Busca un socio por DNI
   * @param {string} dni - DNI del socio
   * @returns {Socio|null} Instancia de Socio o null si no existe
   */
  buscarPorDNI(dni) {
    const socios = this.obtenerTodos();
    return socios.find(socio => socio.dni === dni) || null;
  }

  /**
   * Busca socios por término (nombre, número o DNI)
   * @param {string} termino - Término de búsqueda
   * @returns {Socio[]} Array de socios encontrados
   */
  buscar(termino) {
    const socios = this.obtenerTodos();
    const terminoLower = termino.toLowerCase();
    
    return socios.filter(
      socio =>
        socio.nombre.toLowerCase().includes(terminoLower) ||
        socio.numeroSocio.includes(termino) ||
        socio.dni.includes(termino)
    );
  }

  /**
   * Genera un nuevo número de socio
   * @returns {string} Nuevo número de socio
   */
  generarNumeroSocio() {
    let contador = parseInt(localStorage.getItem(this.contadorKey));
    const numeroSocio = contador.toString();
    contador++;
    localStorage.setItem(this.contadorKey, contador.toString());
    return numeroSocio;
  }

  /**
   * Guarda un nuevo socio
   * @param {Socio} socio - Instancia de Socio
   * @returns {boolean} true si se guardó correctamente
   */
  guardar(socio) {
    if (!socio.esValido()) {
      throw new Error('Los datos del socio no son válidos');
    }

    const socios = this.obtenerTodos();
    
    // Verificar si ya existe el DNI
    if (socios.some(s => s.dni === socio.dni)) {
      throw new Error('Ya existe un socio con ese DNI');
    }

    socios.push(socio);
    this.guardarTodos(socios);
    return true;
  }

  /**
   * Actualiza un socio existente
   * @param {Socio} socio - Instancia de Socio actualizada
   * @returns {boolean} true si se actualizó correctamente
   */
  actualizar(socio) {
    const socios = this.obtenerTodos();
    const index = socios.findIndex(s => s.numeroSocio === socio.numeroSocio);
    
    if (index === -1) {
      throw new Error('Socio no encontrado');
    }

    socios[index] = socio;
    this.guardarTodos(socios);
    return true;
  }

  /**
   * Elimina un socio por número
   * @param {string} numeroSocio - Número del socio
   * @returns {boolean} true si se eliminó correctamente
   */
  eliminar(numeroSocio) {
    const socios = this.obtenerTodos();
    const sociosFiltrados = socios.filter(
      s => s.numeroSocio !== numeroSocio
    );
    
    if (socios.length === sociosFiltrados.length) {
      throw new Error('Socio no encontrado');
    }

    this.guardarTodos(sociosFiltrados);
    return true;
  }

  /**
   * Guarda todos los socios en el almacenamiento
   * @param {Socio[]} socios - Array de socios
   */
  guardarTodos(socios) {
    const data = socios.map(socio => socio.toJSON());
    localStorage.setItem(this.storageKey, JSON.stringify(data));
  }

  /**
   * Obtiene socios activos
   * @returns {Socio[]} Array de socios activos
   */
  obtenerActivos() {
    return this.obtenerTodos().filter(socio => socio.estaActivo());
  }
}
