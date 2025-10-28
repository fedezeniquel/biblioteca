# 📚 Sistema de Gestión de Biblioteca v2.0

Sistema web completo para gestionar una biblioteca con **arquitectura MVC** y **patrones de diseño profesionales**, implementado con HTML, CSS y JavaScript puro.

## 🏗️ Arquitectura y Patrones de Diseño

### Patrones Implementados

#### 1. **MVC (Modelo-Vista-Controlador)** - Patrón de Arquitectura
- **Modelos:** Entidades del sistema (Libro, Socio, Préstamo, Devolución)
- **Vistas:** Renderizado y presentación de datos
- **Controladores:** Lógica de negocio y coordinación

#### 2. **DAO (Data Access Object)** - Patrón Estructural
- Abstracción completa del acceso a datos
- Fácil migración a diferentes fuentes de datos
- Separación de responsabilidades

#### 3. **Factory Method** - Patrón Creacional
- Creación centralizada de entidades
- Validaciones consistentes
- Código más mantenible

#### 4. **Observer** - Patrón de Comportamiento
- Sistema de eventos reactivo
- Notificaciones en tiempo real
- Desacoplamiento de componentes

### Principios SOLID Aplicados

✅ **Single Responsibility:** Cada clase tiene una única responsabilidad  
✅ **Open/Closed:** Abierto para extensión, cerrado para modificación  
✅ **Liskov Substitution:** Objetos intercambiables sin alterar funcionamiento  
✅ **Interface Segregation:** Interfaces específicas y no sobrecargadas  
✅ **Dependency Inversion:** Dependencia de abstracciones, no implementaciones

### Principio KISS (Keep It Simple)

- Código legible y autodocumentado
- Funciones pequeñas y específicas
- Evita complejidad innecesaria

## 🚀 Características Principales

### 1. **Solicitar Préstamo**
- Buscar libros por título, autor o ISBN
- Verificar disponibilidad en tiempo real
- Registrar préstamos con fecha de devolución automática (15 días)
- Cambiar estado del libro a "prestado"
- Validación de número de socio

### 2. **Devolver Libro**
- Buscar préstamos activos por socio o ISBN
- Registrar devolución con fecha real
- Cálculo automático de multas por retraso ($0.50 por día)
- Actualizar estado del libro a "disponible"
- Historial de devoluciones

### 3. **Registrar Socio**
- Formulario completo de inscripción
- Validación de datos personales
- Verificación de DNI duplicado (rechaza inscripción si existe)
- Generación automática de número de socio
- Gestión de socios activos

### 4. **Catálogo de Libros**
- Agregar nuevos libros al catálogo
- Visualizar todos los libros con su estado
- Filtrado en tiempo real
- Estados: Disponible / Prestado

## 📋 Funcionalidades Implementadas según Diagrama

### Flujo de Préstamo
1. ✅ Solicitar Préstamo
2. ✅ Solicitar libro
3. ✅ Buscar libro
4. ✅ ¿Libro disponible? → Sí: Continuar / No: Informar socio
5. ✅ Registrar préstamo
6. ✅ Cambiar estado del libro
7. ✅ Entregar libro

### Flujo de Devolución
1. ✅ Devolver Libro
2. ✅ Entregar libro
3. ✅ Registrar devolución
4. ✅ ¿Libro en buen estado? → Sí: Actualizar a disponible / No: Registrar multa

### Flujo de Registro de Socio
1. ✅ Registrar Socio
2. ✅ Solicitar inscripción
3. ✅ Recibir datos personales
4. ✅ ¿Socio existente? → Sí: Rechazar inscripción / No: Registrar datos
5. ✅ Generar número de socio

## 🎨 Características de Diseño

- **Interfaz moderna y responsiva** con gradientes y animaciones
- **Navegación por pestañas** intuitiva
- **Alertas visuales** para estados de préstamos (atrasado, próximo a vencer, a tiempo)
- **Formularios validados** con feedback inmediato
- **Diseño adaptable** para móviles y tablets
- **Tema de colores profesional** con variables CSS

## 💾 Almacenamiento de Datos

- Utiliza **localStorage** del navegador
- Datos persistentes entre sesiones
- Incluye 5 libros de ejemplo iniciales
- Contador automático de números de socio (inicia en 1000)

## 🔧 Cómo Usar

1. **Abrir el archivo `index.html`** en cualquier navegador moderno
2. No requiere instalación ni servidor
3. Los datos se guardan automáticamente en el navegador

### Ejemplo de Uso:

#### Registrar un Socio
1. Ir a la pestaña "Registrar Socio"
2. Completar todos los campos
3. El sistema genera automáticamente un número de socio
4. Guardar el número para futuros préstamos

#### Realizar un Préstamo
1. Ir a "Solicitar Préstamo"
2. Buscar el libro deseado
3. Seleccionar el libro disponible
4. Ingresar número de socio
5. Confirmar el préstamo (fecha de devolución: 15 días)

#### Devolver un Libro
1. Ir a "Devolver Libro"
2. Buscar por número de socio o ISBN
3. Seleccionar el préstamo
4. Confirmar devolución
5. Si hay retraso, se calcula la multa automáticamente

## 📊 Datos de Ejemplo

El sistema incluye 5 libros precargados:
- Cien Años de Soledad - Gabriel García Márquez
- 1984 - George Orwell
- El Principito - Antoine de Saint-Exupéry
- Don Quijote de la Mancha - Miguel de Cervantes
- El Código Da Vinci - Dan Brown

## 🛠️ Stack Tecnológico

### Frontend
- **HTML5**: Estructura semántica y accesible
- **CSS3**: Estilos modernos con variables, gradientes y animaciones
- **JavaScript (ES6+)**: Lógica de negocio con clases y módulos

### Gestión de Datos
- **LocalStorage API**: Persistencia de datos en el navegador
- **Patrón DAO**: Abstracción del acceso a datos

### Herramientas de Desarrollo
- **ESLint**: Linter para mantener calidad de código
- **Prettier**: Formateador automático de código
- **Git**: Control de versiones

### Buenas Prácticas
- ✅ Diseño modular y legible (SOLID y KISS)
- ✅ Separación de responsabilidades en capas
- ✅ Documentación con JSDoc
- ✅ Estándares de codificación (camelCase, PascalCase)
- ✅ Manejo centralizado de errores
- ✅ Sistema de notificaciones reactivo

## 📱 Compatibilidad

- ✅ Chrome / Edge (Chromium)
- ✅ Firefox
- ✅ Safari
- ✅ Opera
- ✅ Navegadores móviles modernos

## 🎯 Características Destacadas

- **Sin dependencias externas**: 100% vanilla JavaScript
- **Offline-first**: Funciona sin conexión a internet
- **Responsive**: Se adapta a cualquier tamaño de pantalla
- **Validaciones robustas**: Previene errores de usuario
- **UX optimizada**: Feedback visual inmediato
- **Código limpio**: Bien organizado y comentado

## 📝 Notas Importantes

- Los datos se almacenan en el navegador (localStorage)
- Limpiar el caché del navegador eliminará todos los datos
- Para producción, considerar implementar un backend
- Las multas se calculan a $0.50 por día de retraso
- El período de préstamo predeterminado es de 15 días

## 📁 Estructura del Proyecto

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
├── package.json                    # Gestión de dependencias
├── .eslintrc.json                  # Configuración ESLint
├── .prettierrc.json                # Configuración Prettier
├── .gitignore                      # Archivos ignorados por Git
├── README.md                       # Este archivo
└── ARQUITECTURA.md                 # Documentación técnica
```

## 🚀 Instalación y Uso

### Opción 1: Uso Directo (Sin dependencias)
```bash
# Simplemente abrir el archivo
start index.html
```

### Opción 2: Con Herramientas de Desarrollo
```bash
# Instalar dependencias de desarrollo
npm install

# Verificar código con ESLint
npm run lint

# Formatear código con Prettier
npm run format

# Iniciar aplicación
npm start
```

## 🔄 Migración a Backend

El sistema está preparado para migrar a un backend:

### Stack Recomendado
- **Backend:** Node.js + Express
- **Base de Datos:** MySQL con PHPMyAdmin
- **ORM:** Sequelize o TypeORM

### Pasos de Migración
1. Mantener los Modelos (agregar validaciones de Sequelize)
2. Reemplazar DAOs con servicios que consuman API REST
3. Mantener Controladores con mínimos cambios
4. Mantener Vistas sin cambios
5. Agregar autenticación JWT

## 🔄 Próximas Mejoras Sugeridas

- [ ] Exportar/importar datos en JSON
- [ ] Reportes y estadísticas con gráficos
- [ ] Búsqueda avanzada con filtros múltiples
- [ ] Historial completo de préstamos por socio
- [ ] Sistema de reservas de libros
- [ ] Notificaciones de vencimiento por email
- [ ] Gestión de múltiples copias del mismo libro
- [ ] Sistema de categorías y etiquetas
- [ ] Autenticación de usuarios (bibliotecario/admin)
- [ ] API REST para integración con otros sistemas

## 📚 Documentación Adicional

- **[ARQUITECTURA.md](ARQUITECTURA.md)**: Documentación técnica detallada
- **Comentarios JSDoc**: En cada archivo de código fuente

## 🤝 Contribución

Para contribuir al proyecto:

1. Fork el repositorio
2. Crear una rama para tu feature (`git checkout -b feature/nueva-funcionalidad`)
3. Commit tus cambios (`git commit -am 'Agregar nueva funcionalidad'`)
4. Push a la rama (`git push origin feature/nueva-funcionalidad`)
5. Crear un Pull Request