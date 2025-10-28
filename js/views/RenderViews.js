/**
 * Render Views - Funciones de renderizado de vistas
 * Patrón MVC - Vista (View)
 * Principio KISS: Funciones simples y específicas para cada vista
 */

// ==================== VARIABLES GLOBALES ====================

let libroSeleccionado = null;
let prestamoSeleccionado = null;

// ==================== VISTA: PRÉSTAMOS ====================

/**
 * Busca libros por término
 */
function buscarLibro() {
  try {
    const termino = ViewHelper.obtenerValor('buscar-libro');
    const libros = libroController.buscar(termino);
    
    const resultado = document.getElementById('resultado-busqueda');
    
    if (libros.length === 0) {
      resultado.innerHTML = ViewHelper.crearAlerta(
        'No se encontraron libros. <strong>Informar al socio.</strong>',
        'warning'
      );
      ViewHelper.ocultarElemento('form-prestamo');
      return;
    }
    
    renderizarResultadosBusquedaLibros(libros);
    
  } catch (error) {
    // El error ya fue notificado por el controlador
  }
}

/**
 * Renderiza los resultados de búsqueda de libros
 * @param {Libro[]} libros - Array de libros encontrados
 */
function renderizarResultadosBusquedaLibros(libros) {
  const resultado = document.getElementById('resultado-busqueda');
  
  let html = '<h4>Resultados de búsqueda:</h4>';
  
  libros.forEach(libro => {
    const disponible = libro.estaDisponible();
    html += `
      <div class="libro-item">
        <h4>${libro.titulo}</h4>
        <p><strong>Autor:</strong> ${libro.autor}</p>
        <p><strong>ISBN:</strong> ${libro.isbn}</p>
        <p><strong>Categoría:</strong> ${libro.categoria}</p>
        <span class="estado ${libro.estado}">${libro.estado.toUpperCase()}</span>
        ${disponible ? 
          `<button onclick="seleccionarLibro('${libro.isbn}')" class="btn btn-primary btn-small">Seleccionar</button>` :
          '<p style="color: var(--danger-color); margin-top: 10px;"><strong>No disponible</strong></p>'
        }
      </div>
    `;
  });
  
  resultado.innerHTML = html;
}

/**
 * Selecciona un libro para préstamo
 * @param {string} isbn - ISBN del libro
 */
function seleccionarLibro(isbn) {
  const libros = libroController.obtenerTodos();
  const libro = libros.find(l => l.isbn === isbn);
  
  if (!libro || !libro.estaDisponible()) {
    alert('Este libro no está disponible.');
    return;
  }
  
  libroSeleccionado = libro;
  ViewHelper.establecerValor(
    'libro-seleccionado',
    `${libro.titulo} (ISBN: ${libro.isbn})`
  );
  ViewHelper.mostrarElemento('form-prestamo');
  
  // Calcular fecha de devolución (15 días)
  const fechaPrestamo = ViewHelper.obtenerValor('fecha-prestamo');
  const fechaDevolucion = EntityFactory.calcularFechaDevolucion(fechaPrestamo);
  ViewHelper.establecerValor('fecha-devolucion', fechaDevolucion);
  
  ViewHelper.scrollToElement('form-prestamo');
}

/**
 * Cancela el formulario de préstamo
 */
function cancelarPrestamo() {
  document.getElementById('prestamo-form').reset();
  ViewHelper.ocultarElemento('form-prestamo');
  libroSeleccionado = null;
}

/**
 * Actualiza la vista de préstamos activos
 */
function actualizarVistaPrestamos() {
  const prestamos = prestamoController.obtenerActivos();
  const lista = document.getElementById('lista-prestamos');
  
  if (prestamos.length === 0) {
    lista.innerHTML = '';
    return;
  }
  
  let html = '';
  
  prestamos.forEach(prestamo => {
    const estadoVisual = prestamo.obtenerEstadoVisual();
    
    html += `
      <div class="prestamo-item">
        <h4>${prestamo.tituloLibro}</h4>
        <p><strong>Socio:</strong> ${prestamo.nombreSocio} (${prestamo.numeroSocio})</p>
        <p><strong>ISBN:</strong> ${prestamo.isbn}</p>
        <p><strong>Préstamo:</strong> ${ViewHelper.formatearFecha(prestamo.fechaPrestamo)}</p>
        <p><strong>Devolución:</strong> ${ViewHelper.formatearFecha(prestamo.fechaDevolucionEstimada)}</p>
        <span class="estado ${estadoVisual.clase}">${estadoVisual.texto}</span>
      </div>
    `;
  });
  
  lista.innerHTML = html;
}

// ==================== VISTA: DEVOLUCIONES ====================

/**
 * Busca préstamos activos
 */
function buscarPrestamo() {
  try {
    const termino = ViewHelper.obtenerValor('buscar-prestamo');
    const prestamos = prestamoController.buscarActivos(termino);
    
    const resultado = document.getElementById('resultado-prestamo');
    
    if (prestamos.length === 0) {
      resultado.innerHTML = ViewHelper.crearAlerta(
        'No se encontraron préstamos activos.',
        'warning'
      );
      ViewHelper.ocultarElemento('form-devolucion');
      return;
    }
    
    renderizarResultadosBusquedaPrestamos(prestamos);
    
  } catch (error) {
    // El error ya fue notificado por el controlador
  }
}

/**
 * Renderiza los resultados de búsqueda de préstamos
 * @param {Prestamo[]} prestamos - Array de préstamos encontrados
 */
function renderizarResultadosBusquedaPrestamos(prestamos) {
  const resultado = document.getElementById('resultado-prestamo');
  
  let html = '<h4>Préstamos encontrados:</h4>';
  
  prestamos.forEach(prestamo => {
    const estadoVisual = prestamo.obtenerEstadoVisual();
    
    html += `
      <div class="prestamo-item">
        <h4>${prestamo.tituloLibro}</h4>
        <p><strong>Socio:</strong> ${prestamo.nombreSocio} (${prestamo.numeroSocio})</p>
        <p><strong>ISBN:</strong> ${prestamo.isbn}</p>
        <p><strong>Préstamo:</strong> ${ViewHelper.formatearFecha(prestamo.fechaPrestamo)}</p>
        <p><strong>Devolución:</strong> ${ViewHelper.formatearFecha(prestamo.fechaDevolucionEstimada)}</p>
        <span class="estado ${estadoVisual.clase}">${estadoVisual.texto}</span>
        <button onclick="seleccionarPrestamo('${prestamo.id}')" class="btn btn-primary btn-small">Procesar</button>
      </div>
    `;
  });
  
  resultado.innerHTML = html;
}

/**
 * Selecciona un préstamo para devolución
 * @param {string} prestamoId - ID del préstamo
 */
function seleccionarPrestamo(prestamoId) {
  const prestamo = prestamoController.buscarPorId(prestamoId);
  
  if (!prestamo) {
    alert('Préstamo no encontrado.');
    return;
  }
  
  prestamoSeleccionado = prestamo;
  
  // Llenar información del préstamo
  document.getElementById('info-socio').textContent = 
    `${prestamo.nombreSocio} (${prestamo.numeroSocio})`;
  document.getElementById('info-libro').textContent = 
    `${prestamo.tituloLibro} (${prestamo.isbn})`;
  document.getElementById('info-fecha-prestamo').textContent = 
    ViewHelper.formatearFecha(prestamo.fechaPrestamo);
  document.getElementById('info-fecha-devolucion').textContent = 
    ViewHelper.formatearFecha(prestamo.fechaDevolucionEstimada);
  
  // Verificar si está atrasado
  if (prestamo.estaAtrasado()) {
    const diasAtraso = Math.abs(prestamo.calcularDiasRestantes());
    const multa = diasAtraso * Devolucion.MULTA_POR_DIA;
    
    document.getElementById('info-estado').innerHTML = 
      '<span class="badge badge-danger">ATRASADO</span>';
    document.getElementById('multa-info').style.display = 'block';
    document.getElementById('multa-texto').textContent = 
      `${diasAtraso} día(s) de atraso. Multa: $${multa.toFixed(2)}`;
  } else {
    document.getElementById('info-estado').innerHTML = 
      '<span class="badge badge-success">A TIEMPO</span>';
    document.getElementById('multa-info').style.display = 'none';
  }
  
  ViewHelper.mostrarElemento('form-devolucion');
  ViewHelper.scrollToElement('form-devolucion');
}

/**
 * Cancela el formulario de devolución
 */
function cancelarDevolucion() {
  document.getElementById('devolucion-form').reset();
  ViewHelper.ocultarElemento('form-devolucion');
  prestamoSeleccionado = null;
}

/**
 * Actualiza la vista de devoluciones
 */
function actualizarVistaDevoluciones() {
  const devoluciones = devolucionController.obtenerRecientes(20);
  const lista = document.getElementById('lista-devoluciones');
  
  if (devoluciones.length === 0) {
    lista.innerHTML = '';
    return;
  }
  
  let html = '';
  
  devoluciones.forEach(devolucion => {
    const conMulta = devolucion.tieneMulta();
    
    html += `
      <div class="prestamo-item">
        <h4>${devolucion.tituloLibro}</h4>
        <p><strong>Socio:</strong> ${devolucion.nombreSocio} (${devolucion.numeroSocio})</p>
        <p><strong>Préstamo:</strong> ${ViewHelper.formatearFecha(devolucion.fechaPrestamo)}</p>
        <p><strong>Devolución Real:</strong> ${ViewHelper.formatearFecha(devolucion.fechaDevolucionReal)}</p>
        ${conMulta ? 
          `<span class="estado atrasado">MULTA: $${devolucion.multa.toFixed(2)}</span>` :
          `<span class="estado disponible">SIN MULTA</span>`
        }
      </div>
    `;
  });
  
  lista.innerHTML = html;
}

// ==================== VISTA: SOCIOS ====================

/**
 * Muestra el número de socio generado
 * @param {string} numeroSocio - Número de socio
 * @param {string} nombre - Nombre del socio
 */
function mostrarNumeroSocio(numeroSocio, nombre) {
  const mensajeExito = document.createElement('div');
  mensajeExito.className = 'alert alert-success';
  mensajeExito.innerHTML = `
    <h4>✅ Socio registrado exitosamente</h4>
    <div class="numero-socio">Número de Socio: ${numeroSocio}</div>
    <p><strong>Nombre:</strong> ${nombre}</p>
    <p>Por favor, entregue el número de socio al nuevo miembro.</p>
  `;
  
  const form = document.getElementById('socio-form');
  form.parentNode.insertBefore(mensajeExito, form);
  
  setTimeout(() => mensajeExito.remove(), 10000);
  mensajeExito.scrollIntoView({ behavior: 'smooth' });
}

/**
 * Actualiza la vista de socios
 */
function actualizarVistaSocios() {
  renderizarSocios('');
}

/**
 * Renderiza la lista de socios
 * @param {string} termino - Término de búsqueda
 */
function renderizarSocios(termino) {
  const socios = termino ? 
    socioController.buscar(termino) : 
    socioController.obtenerTodos();
  
  const lista = document.getElementById('lista-socios');
  
  if (socios.length === 0) {
    lista.innerHTML = '<p style="text-align:center;color:var(--text-light)">No se encontraron socios</p>';
    return;
  }
  
  let html = '';
  
  socios.forEach(socio => {
    html += `
      <div class="socio-item">
        <h4>${socio.nombre} <span class="badge badge-primary">#${socio.numeroSocio}</span></h4>
        <p><strong>DNI:</strong> ${socio.dni}</p>
        <p><strong>Email:</strong> ${socio.email}</p>
        <p><strong>Teléfono:</strong> ${socio.telefono}</p>
        <p><strong>Registro:</strong> ${ViewHelper.formatearFecha(socio.fechaRegistro)}</p>
      </div>
    `;
  });
  
  lista.innerHTML = html;
}

// ==================== VISTA: CATÁLOGO ====================

/**
 * Actualiza la vista del catálogo
 */
function actualizarVistaCatalogo() {
  renderizarCatalogo('');
}

/**
 * Renderiza el catálogo de libros
 * @param {string} termino - Término de búsqueda
 */
function renderizarCatalogo(termino) {
  const libros = termino ? 
    libroController.buscar(termino) : 
    libroController.obtenerTodos();
  
  const lista = document.getElementById('lista-catalogo');
  
  if (libros.length === 0) {
    lista.innerHTML = '<p style="text-align:center;color:var(--text-light)">No se encontraron libros</p>';
    return;
  }
  
  let html = '';
  
  libros.forEach(libro => {
    html += `
      <div class="libro-item">
        <h4>${libro.titulo}</h4>
        <p><strong>Autor:</strong> ${libro.autor}</p>
        <p><strong>ISBN:</strong> ${libro.isbn}</p>
        <p><strong>Categoría:</strong> ${libro.categoria}</p>
        <span class="estado ${libro.estado}">${libro.estado.toUpperCase()}</span>
      </div>
    `;
  });
  
  lista.innerHTML = html;
}
