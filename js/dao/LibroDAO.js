/**
 * DAO (Data Access Object): LibroDAO
 * Patrón DAO - Abstrae el acceso a datos de libros
 * Principio SOLID: Single Responsibility - Solo maneja persistencia de libros
 */

class LibroDAO {
  constructor() {
    this.storageKey = 'libros';
    this.inicializar();
  }

  /**
   * Inicializa el almacenamiento con datos por defecto si no existe
   */
  inicializar() {
    if (!localStorage.getItem(this.storageKey)) {
      const librosIniciales = [
        new Libro(
          '978-3-16-148410-0',
          'Cien Años de Soledad',
          'Gabriel García Márquez',
          'Ficción',
          'disponible'
        ),
        new Libro(
          '978-0-7432-7356-5',
          '1984',
          'George Orwell',
          'Ficción',
          'disponible'
        ),
        new Libro(
          '978-0-06-112008-4',
          'El Principito',
          'Antoine de Saint-Exupéry',
          'Infantil',
          'disponible'
        ),
        new Libro(
          '978-0-14-017739-8',
          'Don Quijote de la Mancha',
          'Miguel de Cervantes',
          'Ficción',
          'disponible'
        ),
        new Libro(
          '978-0-7432-4722-1',
          'El Código Da Vinci',
          'Dan Brown',
          'Ficción',
          'disponible'
        )
      ];
      this.guardarTodos(librosIniciales);
    }
  }

  /**
   * Obtiene todos los libros
   * @returns {Libro[]} Array de instancias de Libro
   */
  obtenerTodos() {
    const data = JSON.parse(localStorage.getItem(this.storageKey)) || [];
    return data.map(item => Libro.fromJSON(item));
  }

  /**
   * Busca un libro por ISBN
   * @param {string} isbn - ISBN del libro
   * @returns {Libro|null} Instancia de Libro o null si no existe
   */
  buscarPorISBN(isbn) {
    const libros = this.obtenerTodos();
    return libros.find(libro => libro.isbn === isbn) || null;
  }

  /**
   * Busca libros por término (título, autor o ISBN)
   * @param {string} termino - Término de búsqueda
   * @returns {Libro[]} Array de libros encontrados
   */
  buscar(termino) {
    const libros = this.obtenerTodos();
    const terminoLower = termino.toLowerCase();
    
    return libros.filter(
      libro =>
        libro.titulo.toLowerCase().includes(terminoLower) ||
        libro.autor.toLowerCase().includes(terminoLower) ||
        libro.isbn.includes(termino)
    );
  }

  /**
   * Guarda un nuevo libro
   * @param {Libro} libro - Instancia de Libro
   * @returns {boolean} true si se guardó correctamente
   */
  guardar(libro) {
    if (!libro.esValido()) {
      throw new Error('El libro no es válido');
    }

    const libros = this.obtenerTodos();
    
    // Verificar si ya existe
    if (libros.some(l => l.isbn === libro.isbn)) {
      throw new Error('Ya existe un libro con ese ISBN');
    }

    libros.push(libro);
    this.guardarTodos(libros);
    return true;
  }

  /**
   * Actualiza un libro existente
   * @param {Libro} libro - Instancia de Libro actualizada
   * @returns {boolean} true si se actualizó correctamente
   */
  actualizar(libro) {
    const libros = this.obtenerTodos();
    const index = libros.findIndex(l => l.isbn === libro.isbn);
    
    if (index === -1) {
      throw new Error('Libro no encontrado');
    }

    libros[index] = libro;
    this.guardarTodos(libros);
    return true;
  }

  /**
   * Elimina un libro por ISBN
   * @param {string} isbn - ISBN del libro
   * @returns {boolean} true si se eliminó correctamente
   */
  eliminar(isbn) {
    const libros = this.obtenerTodos();
    const librosFiltrados = libros.filter(l => l.isbn !== isbn);
    
    if (libros.length === librosFiltrados.length) {
      throw new Error('Libro no encontrado');
    }

    this.guardarTodos(librosFiltrados);
    return true;
  }

  /**
   * Guarda todos los libros en el almacenamiento
   * @param {Libro[]} libros - Array de libros
   */
  guardarTodos(libros) {
    const data = libros.map(libro => libro.toJSON());
    localStorage.setItem(this.storageKey, JSON.stringify(data));
  }

  /**
   * Obtiene libros disponibles
   * @returns {Libro[]} Array de libros disponibles
   */
  obtenerDisponibles() {
    return this.obtenerTodos().filter(libro => libro.estaDisponible());
  }
}
