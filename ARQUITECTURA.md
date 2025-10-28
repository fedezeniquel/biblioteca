# 📐 Arquitectura del Sistema - Biblioteca

## Patrones de Diseño Implementados

### 1. **MVC (Modelo-Vista-Controlador)** - Patrón de Arquitectura

La aplicación está completamente estructurada siguiendo el patrón MVC:

#### **Modelos (Models)**
- `Libro.js` - Entidad Libro con validaciones y lógica de negocio
- `Socio.js` - Entidad Socio con validación de datos
- `Prestamo.js` - Entidad Préstamo con cálculo de días y estados
- `Devolucion.js` - Entidad Devolución con cálculo de multas

#### **Vistas (Views)**
- `ViewHelper.js` - Utilidades para renderizado y manipulación del DOM
- `RenderViews.js` - Funciones de renderizado para cada sección
- `index.html` - Estructura HTML de la interfaz

#### **Controladores (Controllers)**
- `LibroController.js` - Lógica de negocio para libros
- `SocioController.js` - Lógica de negocio para socios
- `PrestamoController.js` - Lógica de negocio para préstamos
- `DevolucionController.js` - Lógica de negocio para devoluciones

### 2. **DAO (Data Access Object)** - Patrón Estructural

Abstrae completamente el acceso a datos (localStorage):

- `LibroDAO.js` - Persistencia de libros
- `SocioDAO.js` - Persistencia de socios
- `PrestamoDAO.js` - Persistencia de préstamos
- `DevolucionDAO.js` - Persistencia de devoluciones

**Ventajas:**
- Separación de responsabilidades
- Fácil migración a otra fuente de datos (API, base de datos)
- Código más mantenible y testeable

### 3. **Factory Method** - Patrón Creacional

`EntityFactory.js` centraliza la creación de entidades:

```javascript
// Ejemplo de uso
const libro = EntityFactory.crearLibro(data);
const socio = EntityFactory.crearSocio(data, numeroSocio);
const prestamo = EntityFactory.crearPrestamo(data);
const devolucion = EntityFactory.crearDevolucion(prestamo, fecha);
```

**Ventajas:**
- Lógica de creación centralizada
- Validaciones consistentes
- Fácil extensión para nuevos tipos de entidades

### 4. **Observer** - Patrón de Comportamiento

`NotificationObserver.js` implementa un sistema de eventos:

```javascript
// Suscribirse a eventos
notificationObserver.suscribir(EVENTOS.PRESTAMO_CREADO, callback);

// Notificar eventos
notificationObserver.notificar(EVENTOS.PRESTAMO_CREADO, data);
```

**Eventos del sistema:**
- `LIBRO_AGREGADO`
- `SOCIO_REGISTRADO`
- `PRESTAMO_CREADO`
- `DEVOLUCION_REGISTRADA`
- `MULTA_GENERADA`
- `ERROR`
- `EXITO`

## Principios SOLID Aplicados

### **S - Single Responsibility Principle**
Cada clase tiene una única responsabilidad:
- Modelos: Solo datos y validaciones
- DAOs: Solo persistencia
- Controladores: Solo lógica de negocio
- Vistas: Solo renderizado

### **O - Open/Closed Principle**
El sistema está abierto para extensión pero cerrado para modificación:
- Factory permite agregar nuevos tipos sin modificar código existente
- Observer permite agregar nuevos eventos sin cambiar la estructura

### **L - Liskov Substitution Principle**
Los objetos pueden ser reemplazados por instancias de sus subtipos sin alterar el funcionamiento.

### **I - Interface Segregation Principle**
Las interfaces son específicas y no obligan a implementar métodos innecesarios.

### **D - Dependency Inversion Principle**
Los módulos de alto nivel no dependen de módulos de bajo nivel:
- Controladores dependen de DAOs (abstracción)
- Vistas dependen de Controladores (abstracción)

## Principio KISS (Keep It Simple, Stupid)

- Funciones pequeñas y específicas
- Nombres descriptivos
- Código legible y autodocumentado
- Evita complejidad innecesaria

## Estructura de Archivos

```
biblioteca/
├── index.html                      # Vista principal
├── styles.css                      # Estilos CSS
├── js/
│   ├── models/                     # Modelos (Entidades)
│   │   ├── Libro.js
│   │   ├── Socio.js
│   │   ├── Prestamo.js
│   │   └── Devolucion.js
│   ├── dao/                        # Data Access Objects
│   │   ├── LibroDAO.js
│   │   ├── SocioDAO.js
│   │   ├── PrestamoDAO.js
│   │   └── DevolucionDAO.js
│   ├── factories/                  # Factories (Creacional)
│   │   └── EntityFactory.js
│   ├── observers/                  # Observers (Comportamiento)
│   │   └── NotificationObserver.js
│   ├── controllers/                # Controladores (MVC)
│   │   ├── LibroController.js
│   │   ├── SocioController.js
│   │   ├── PrestamoController.js
│   │   └── DevolucionController.js
│   ├── views/                      # Vistas (MVC)
│   │   ├── ViewHelper.js
│   │   └── RenderViews.js
│   └── app.js                      # Aplicación principal
├── README.md                       # Documentación de usuario
└── ARQUITECTURA.md                 # Este archivo
```

## Flujo de Datos

```
Usuario → Vista (HTML) → Controlador → DAO → LocalStorage
                ↑                              ↓
                └──────── Observer ←───────────┘
```

1. **Usuario** interactúa con la **Vista**
2. **Vista** llama al **Controlador**
3. **Controlador** usa **Factory** para crear entidades
4. **Controlador** usa **DAO** para persistir datos
5. **DAO** guarda en **LocalStorage**
6. **Controlador** notifica al **Observer**
7. **Observer** actualiza las **Vistas** suscritas

## Estándares de Codificación

### Nomenclatura
- **Variables y funciones:** camelCase (`obtenerLibros`, `libroSeleccionado`)
- **Clases:** PascalCase (`LibroController`, `EntityFactory`)
- **Constantes:** UPPER_SNAKE_CASE (`EVENTOS`, `MULTA_POR_DIA`)

### Comentarios
- JSDoc para todas las funciones públicas
- Comentarios descriptivos para lógica compleja
- Comentarios de sección para organizar código

### Formato
- Indentación: 2 espacios
- Máximo 80-100 caracteres por línea
- Punto y coma al final de cada sentencia
- Comillas simples para strings

### Manejo de Errores
- Try-catch en todas las operaciones críticas
- Notificación de errores mediante Observer
- Mensajes de error descriptivos para el usuario

## Buenas Prácticas Implementadas

✅ **Diseño modular y legible**
✅ **Separación de responsabilidades en capas**
✅ **Código DRY (Don't Repeat Yourself)**
✅ **Validaciones en múltiples capas**
✅ **Manejo centralizado de errores**
✅ **Sistema de notificaciones reactivo**
✅ **Documentación completa con JSDoc**
✅ **Nombres descriptivos y autodocumentados**

## Dependencias

### Directas
- **Ninguna** - Proyecto 100% vanilla JavaScript

### Internas
- Modelos → Ninguna
- DAOs → Modelos
- Controllers → DAOs, Modelos, Factory, Observer
- Views → Controllers, ViewHelper
- App → Todos los módulos

## Escalabilidad

El sistema está diseñado para ser fácilmente escalable:

### Para agregar una nueva entidad:
1. Crear modelo en `models/`
2. Crear DAO en `dao/`
3. Crear controlador en `controllers/`
4. Agregar métodos de renderizado en `views/`
5. Integrar en `app.js`

### Para cambiar el almacenamiento:
- Solo modificar los DAOs
- El resto del sistema permanece intacto

### Para agregar nuevas funcionalidades:
- Usar Factory para crear nuevas entidades
- Usar Observer para notificar cambios
- Mantener la separación MVC

## Testing

Aunque no se implementaron tests automatizados, la arquitectura facilita el testing:

- **Modelos:** Testear validaciones y lógica de negocio
- **DAOs:** Testear operaciones CRUD
- **Controladores:** Testear lógica de negocio
- **Vistas:** Testear renderizado

## Migración a Backend

Para migrar a un backend (Node.js + Express + MySQL):

1. **Mantener los Modelos** tal cual
2. **Reemplazar DAOs** con llamadas a API
3. **Mantener Controladores** con mínimos cambios
4. **Mantener Vistas** sin cambios
5. **Agregar capa de servicios** para comunicación HTTP

## Conclusión

Este sistema implementa:
- ✅ Patrón MVC completo
- ✅ Patrón DAO para persistencia
- ✅ Patrón Factory para creación
- ✅ Patrón Observer para eventos
- ✅ Principios SOLID
- ✅ Principio KISS
- ✅ Buenas prácticas de desarrollo
- ✅ Código modular y mantenible
- ✅ Documentación completa

El código está listo para ser extendido, mantenido y migrado a un entorno de producción con backend.
