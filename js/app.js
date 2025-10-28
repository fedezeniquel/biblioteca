/**
 * Aplicación Principal - Sistema de Gestión de Biblioteca
 * Patrón MVC - Integración de Modelos, Vistas y Controladores
 * Aplica principios SOLID, KISS y buenas prácticas de desarrollo
 * 
 * @author Sistema de Biblioteca
 * @version 2.0.0
 */

// Instancias de controladores (Singleton pattern)
let libroController;
let socioController;
let prestamoController;
let devolucionController;

/* Inicializa la aplicación
 * Configura controladores, observadores y eventos del DOM
 */
function inicializarAplicacion() {
  // Inicializar controladores
  libroController = new LibroController();
  socioController = new SocioController();
  prestamoController = new PrestamoController();
  devolucionController = new DevolucionController();
  
  // Configurar observadores de eventos
  configurarObservadores();
  
  // Configurar navegación
  configurarNavegacion();
  
  // Configurar formularios
  configurarFormularios();
  
  // Configurar búsquedas en tiempo real
  configurarBusquedas();
  
  // Cargar datos iniciales
  cargarDatosIniciales();
  
  // Establecer fecha actual en campos de fecha
  establecerFechasActuales();
  
  console.log('✅ Aplicación inicializada correctamente');
}

/**
 * Configura los observadores del sistema
 * Patrón Observer - Reacciona a eventos del sistema
 */
function configurarObservadores() {
  // Observador de éxito
  notificationObserver.suscribir(EVENTOS.EXITO, (data) => {
    mostrarNotificacion(data.mensaje, 'success');
  });
  
  // Observador de errores
  notificationObserver.suscribir(EVENTOS.ERROR, (data) => {
    mostrarNotificacion(data.error.message || data.mensaje, 'danger');
    console.error('Error:', data.error);
  });
  
  // Observador de préstamos creados
  notificationObserver.suscribir(EVENTOS.PRESTAMO_CREADO, () => {
    actualizarVistaPrestamos();
  });
  
  // Observador de devoluciones registradas
  notificationObserver.suscribir(EVENTOS.DEVOLUCION_REGISTRADA, () => {
    actualizarVistaDevoluciones();
    actualizarVistaPrestamos();
  });
  
  // Observador de socios registrados
  notificationObserver.suscribir(EVENTOS.SOCIO_REGISTRADO, () => {
    actualizarVistaSocios();
  });
  
  // Observador de libros agregados
  notificationObserver.suscribir(EVENTOS.LIBRO_AGREGADO, () => {
    actualizarVistaCatalogo();
  });
}

/**
 * Muestra una notificación al usuario
 * @param {string} mensaje - Mensaje a mostrar
 * @param {string} tipo - Tipo de notificación (success, danger, warning)
 */
function mostrarNotificacion(mensaje, tipo = 'success') {
  // Crear elemento de notificación
  const notificacion = document.createElement('div');
  notificacion.className = `alert alert-${tipo}`;
  notificacion.style.cssText = `
    position: fixed;
    top: 20px;
    right: 20px;
    z-index: 9999;
    min-width: 300px;
    max-width: 500px;
    animation: slideIn 0.3s ease;
  `;
  notificacion.textContent = mensaje;
  
  document.body.appendChild(notificacion);
  
  // Remover después de 5 segundos
  setTimeout(() => {
    notificacion.style.animation = 'fadeOut 0.3s ease';
    setTimeout(() => notificacion.remove(), 300);
  }, 5000);
}

/**
 * Configura la navegación entre secciones
 */
function configurarNavegacion() {
  const navButtons = document.querySelectorAll('.nav-btn');
  const sections = document.querySelectorAll('.section');
  
  navButtons.forEach(button => {
    button.addEventListener('click', function() {
      const targetSection = this.getAttribute('data-section');
      
      // Actualizar botones activos
      navButtons.forEach(btn => btn.classList.remove('active'));
      this.classList.add('active');
      
      // Actualizar secciones activas
      sections.forEach(section => section.classList.remove('active'));
      document.getElementById(targetSection).classList.add('active');
      
      // Actualizar vista según la sección
      actualizarVistaPorSeccion(targetSection);
    });
  });
}

/**
 * Actualiza la vista según la sección activa
 * @param {string} seccion - Nombre de la sección
 */
function actualizarVistaPorSeccion(seccion) {
  switch (seccion) {
    case 'prestamos':
      actualizarVistaPrestamos();
      break;
    case 'devoluciones':
      actualizarVistaDevoluciones();
      break;
    case 'socios':
      actualizarVistaSocios();
      break;
    case 'catalogo':
      actualizarVistaCatalogo();
      break;
  }
}

/**
 * Configura todos los formularios de la aplicación
 */
function configurarFormularios() {
  configurarFormularioPrestamo();
  configurarFormularioDevolucion();
  configurarFormularioSocio();
  configurarFormularioLibro();
}

/**
 * Configura el formulario de préstamos
 */
function configurarFormularioPrestamo() {
  const form = document.getElementById('prestamo-form');
  
  form.addEventListener('submit', function(e) {
    e.preventDefault();
    
    try {
      const numeroSocio = ViewHelper.obtenerValor('socio-prestamo');
      const fechaPrestamo = ViewHelper.obtenerValor('fecha-prestamo');
      const isbn = libroSeleccionado ? libroSeleccionado.isbn : null;
      
      if (!isbn) {
        throw new Error('Debe seleccionar un libro primero');
      }
      
      // Crear préstamo usando el controlador
      prestamoController.crear({
        numeroSocio,
        fechaPrestamo,
        isbn
      });
      
      // Limpiar formulario
      cancelarPrestamo();
      ViewHelper.establecerValor('buscar-libro', '');
      ViewHelper.limpiarContenedor('resultado-busqueda');
      
    } catch (error) {
      // El error ya fue notificado por el controlador
    }
  });
}

/**
 * Configura el formulario de devoluciones
 */
function configurarFormularioDevolucion() {
  const form = document.getElementById('devolucion-form');
  
  form.addEventListener('submit', function(e) {
    e.preventDefault();
    
    try {
      if (!prestamoSeleccionado) {
        throw new Error('Debe seleccionar un préstamo primero');
      }
      
      const fechaDevolucionReal = ViewHelper.obtenerValor('fecha-devolucion-real');
      
      // Registrar devolución usando el controlador
      devolucionController.registrar(
        prestamoSeleccionado.id,
        fechaDevolucionReal
      );
      
      // Limpiar formulario
      cancelarDevolucion();
      ViewHelper.establecerValor('buscar-prestamo', '');
      ViewHelper.limpiarContenedor('resultado-prestamo');
      
    } catch (error) {
      // El error ya fue notificado por el controlador
    }
  });
}

/**
 * Configura el formulario de socios
 */
function configurarFormularioSocio() {
  const form = document.getElementById('socio-form');
  
  form.addEventListener('submit', function(e) {
    e.preventDefault();
    
    try {
      const data = {
        nombre: ViewHelper.obtenerValor('nombre-socio'),
        dni: ViewHelper.obtenerValor('dni-socio'),
        email: ViewHelper.obtenerValor('email-socio'),
        telefono: ViewHelper.obtenerValor('telefono-socio'),
        direccion: ViewHelper.obtenerValor('direccion-socio')
      };
      
      // Registrar socio usando el controlador
      const socio = socioController.registrar(data);
      
      // Mostrar número de socio generado
      mostrarNumeroSocio(socio.numeroSocio, socio.nombre);
      
      // Limpiar formulario
      form.reset();
      
    } catch (error) {
      // El error ya fue notificado por el controlador
    }
  });
}

/**
 * Configura el formulario de libros
 */
function configurarFormularioLibro() {
  const form = document.getElementById('libro-form');
  
  form.addEventListener('submit', function(e) {
    e.preventDefault();
    
    try {
      const data = {
        isbn: ViewHelper.obtenerValor('isbn-libro'),
        titulo: ViewHelper.obtenerValor('titulo-libro'),
        autor: ViewHelper.obtenerValor('autor-libro'),
        categoria: ViewHelper.obtenerValor('categoria-libro')
      };
      
      // Agregar libro usando el controlador
      libroController.agregar(data);
      
      // Limpiar formulario
      form.reset();
      
    } catch (error) {
      // El error ya fue notificado por el controlador
    }
  });
}

/**
 * Configura las búsquedas en tiempo real
 */
function configurarBusquedas() {
  // Búsqueda de socios
  document.getElementById('buscar-socio').addEventListener('input', function() {
    const termino = this.value.trim();
    renderizarSocios(termino);
  });
  
  // Filtro de catálogo
  document.getElementById('filtrar-catalogo').addEventListener('input', function() {
    const termino = this.value.trim();
    renderizarCatalogo(termino);
  });
}

/**
 * Carga los datos iniciales de todas las vistas
 */
function cargarDatosIniciales() {
  actualizarVistaPrestamos();
  actualizarVistaSocios();
  actualizarVistaCatalogo();
}

/**
 * Establece las fechas actuales en los campos de fecha
 */
function establecerFechasActuales() {
  const hoy = new Date().toISOString().split('T')[0];
  ViewHelper.establecerValor('fecha-prestamo', hoy);
  ViewHelper.establecerValor('fecha-devolucion-real', hoy);
}

document.addEventListener('DOMContentLoaded', inicializarAplicacion);
