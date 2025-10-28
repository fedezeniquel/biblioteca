/**
 * View Helper: ViewHelper
 * Patrón MVC - Utilidades para renderizado de vistas
 * Principio KISS: Keep It Simple - Funciones simples y reutilizables
 */

class ViewHelper {
  /**
   * Formatea una fecha en español
   * @param {string} fecha - Fecha en formato YYYY-MM-DD
   * @returns {string} Fecha formateada
   */
  static formatearFecha(fecha) {
    const f = new Date(fecha + 'T00:00:00');
    return f.toLocaleDateString('es-ES', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  }

  /**
   * Muestra un mensaje de alerta
   * @param {string} mensaje - Mensaje a mostrar
   * @param {string} tipo - Tipo de alerta (success, warning, danger)
   * @returns {string} HTML de la alerta
   */
  static crearAlerta(mensaje, tipo = 'warning') {
    return `<div class="alert alert-${tipo}">${mensaje}</div>`;
  }

  /**
   * Limpia un contenedor HTML
   * @param {string} elementId - ID del elemento a limpiar
   */
  static limpiarContenedor(elementId) {
    const elemento = document.getElementById(elementId);
    if (elemento) {
      elemento.innerHTML = '';
    }
  }

  /**
   * Muestra un contenedor
   * @param {string} elementId - ID del elemento a mostrar
   */
  static mostrarElemento(elementId) {
    const elemento = document.getElementById(elementId);
    if (elemento) {
      elemento.style.display = 'block';
    }
  }

  /**
   * Oculta un contenedor
   * @param {string} elementId - ID del elemento a ocultar
   */
  static ocultarElemento(elementId) {
    const elemento = document.getElementById(elementId);
    if (elemento) {
      elemento.style.display = 'none';
    }
  }

  /**
   * Hace scroll a un elemento
   * @param {string} elementId - ID del elemento
   */
  static scrollToElement(elementId) {
    const elemento = document.getElementById(elementId);
    if (elemento) {
      elemento.scrollIntoView({ behavior: 'smooth' });
    }
  }

  /**
   * Obtiene el valor de un input
   * @param {string} elementId - ID del input
   * @returns {string} Valor del input
   */
  static obtenerValor(elementId) {
    const elemento = document.getElementById(elementId);
    return elemento ? elemento.value.trim() : '';
  }

  /**
   * Establece el valor de un input
   * @param {string} elementId - ID del input
   * @param {string} valor - Valor a establecer
   */
  static establecerValor(elementId, valor) {
    const elemento = document.getElementById(elementId);
    if (elemento) {
      elemento.value = valor;
    }
  }

  /**
   * Muestra un mensaje temporal en un contenedor
   * @param {string} elementId - ID del contenedor
   * @param {string} mensaje - Mensaje a mostrar
   * @param {string} tipo - Tipo de alerta
   * @param {number} duracion - Duración en milisegundos
   */
  static mostrarMensajeTemporal(elementId, mensaje, tipo = 'success', duracion = 5000) {
    const contenedor = document.getElementById(elementId);
    if (!contenedor) return;
    
    const alerta = document.createElement('div');
    alerta.className = `alert alert-${tipo}`;
    alerta.innerHTML = mensaje;
    
    contenedor.insertBefore(alerta, contenedor.firstChild);
    
    setTimeout(() => {
      alerta.remove();
    }, duracion);
  }
}
