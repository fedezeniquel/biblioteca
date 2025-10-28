/**
 * Observer Pattern: NotificationObserver
 * Patrón de Comportamiento - Sistema de notificaciones y eventos
 * Principio SOLID: Dependency Inversion - Depende de abstracciones
 */

class NotificationObserver {
  constructor() {
    this.observers = {};
  }

  /**
   * Suscribe un observador a un evento
   * @param {string} evento - Nombre del evento
   * @param {Function} callback - Función a ejecutar cuando ocurra el evento
   */
  suscribir(evento, callback) {
    if (!this.observers[evento]) {
      this.observers[evento] = [];
    }
    this.observers[evento].push(callback);
  }

  /**
   * Desuscribe un observador de un evento
   * @param {string} evento - Nombre del evento
   * @param {Function} callback - Función a remover
   */
  desuscribir(evento, callback) {
    if (!this.observers[evento]) return;
    
    this.observers[evento] = this.observers[evento].filter(
      obs => obs !== callback
    );
  }

  /**
   * Notifica a todos los observadores de un evento
   * @param {string} evento - Nombre del evento
   * @param {*} data - Datos del evento
   */
  notificar(evento, data) {
    if (!this.observers[evento]) return;
    
    this.observers[evento].forEach(callback => {
      try {
        callback(data);
      } catch (error) {
        console.error(`Error en observer de ${evento}:`, error);
      }
    });
  }
}

// Instancia singleton del observador
const notificationObserver = new NotificationObserver();

// Eventos del sistema
const EVENTOS = {
  LIBRO_AGREGADO: 'libro:agregado',
  LIBRO_ACTUALIZADO: 'libro:actualizado',
  SOCIO_REGISTRADO: 'socio:registrado',
  PRESTAMO_CREADO: 'prestamo:creado',
  DEVOLUCION_REGISTRADA: 'devolucion:registrada',
  MULTA_GENERADA: 'multa:generada',
  ERROR: 'sistema:error',
  EXITO: 'sistema:exito'
};
