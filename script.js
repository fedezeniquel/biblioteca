// ==================== GESTIÓN DE DATOS ====================

function inicializarDatos() {
    if (!localStorage.getItem('libros')) {
        const librosIniciales = [
            { isbn: '978-3-16-148410-0', titulo: 'Cien Años de Soledad', autor: 'Gabriel García Márquez', categoria: 'Ficción', estado: 'disponible' },
            { isbn: '978-0-7432-7356-5', titulo: '1984', autor: 'George Orwell', categoria: 'Ficción', estado: 'disponible' },
            { isbn: '978-0-06-112008-4', titulo: 'El Principito', autor: 'Antoine de Saint-Exupéry', categoria: 'Infantil', estado: 'disponible' },
            { isbn: '978-0-14-017739-8', titulo: 'Don Quijote de la Mancha', autor: 'Miguel de Cervantes', categoria: 'Ficción', estado: 'disponible' },
            { isbn: '978-0-7432-4722-1', titulo: 'El Código Da Vinci', autor: 'Dan Brown', categoria: 'Ficción', estado: 'disponible' }
        ];
        localStorage.setItem('libros', JSON.stringify(librosIniciales));
    }
    
    if (!localStorage.getItem('socios')) localStorage.setItem('socios', JSON.stringify([]));
    if (!localStorage.getItem('prestamos')) localStorage.setItem('prestamos', JSON.stringify([]));
    if (!localStorage.getItem('devoluciones')) localStorage.setItem('devoluciones', JSON.stringify([]));
    if (!localStorage.getItem('contadorSocios')) localStorage.setItem('contadorSocios', '1000');
}

function obtenerLibros() { return JSON.parse(localStorage.getItem('libros')) || []; }
function obtenerSocios() { return JSON.parse(localStorage.getItem('socios')) || []; }
function obtenerPrestamos() { return JSON.parse(localStorage.getItem('prestamos')) || []; }
function obtenerDevoluciones() { return JSON.parse(localStorage.getItem('devoluciones')) || []; }

function guardarLibros(libros) { localStorage.setItem('libros', JSON.stringify(libros)); }
function guardarSocios(socios) { localStorage.setItem('socios', JSON.stringify(socios)); }
function guardarPrestamos(prestamos) { localStorage.setItem('prestamos', JSON.stringify(prestamos)); }
function guardarDevoluciones(devoluciones) { localStorage.setItem('devoluciones', JSON.stringify(devoluciones)); }

function formatearFecha(fecha) {
    const f = new Date(fecha + 'T00:00:00');
    return f.toLocaleDateString('es-ES', { year: 'numeric', month: 'long', day: 'numeric' });
}

// ==================== NAVEGACIÓN ====================

document.addEventListener('DOMContentLoaded', function() {
    inicializarDatos();
    
    const navButtons = document.querySelectorAll('.nav-btn');
    const sections = document.querySelectorAll('.section');
    
    navButtons.forEach(button => {
        button.addEventListener('click', function() {
            const targetSection = this.getAttribute('data-section');
            navButtons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');
            sections.forEach(section => section.classList.remove('active'));
            document.getElementById(targetSection).classList.add('active');
            
            if (targetSection === 'prestamos') mostrarPrestamosActivos();
            else if (targetSection === 'devoluciones') mostrarHistorialDevoluciones();
            else if (targetSection === 'socios') mostrarSocios();
            else if (targetSection === 'catalogo') mostrarCatalogo();
        });
    });
    
    configurarFormularios();
    configurarBusquedas();
    mostrarPrestamosActivos();
    mostrarSocios();
    mostrarCatalogo();
    
    const hoy = new Date().toISOString().split('T')[0];
    document.getElementById('fecha-prestamo').value = hoy;
    document.getElementById('fecha-devolucion-real').value = hoy;
});

function configurarFormularios() {
    configurarFormularioPrestamo();
    configurarFormularioDevolucion();
    configurarFormularioSocio();
    configurarFormularioLibro();
}

// ==================== PRÉSTAMOS ====================

let libroSeleccionado = null;

function buscarLibro() {
    const termino = document.getElementById('buscar-libro').value.trim().toLowerCase();
    const resultado = document.getElementById('resultado-busqueda');
    
    if (!termino) {
        resultado.innerHTML = '<div class="alert alert-warning">Por favor, ingrese un término de búsqueda.</div>';
        return;
    }
    
    const libros = obtenerLibros();
    const librosEncontrados = libros.filter(libro => 
        libro.titulo.toLowerCase().includes(termino) || 
        libro.isbn.includes(termino) ||
        libro.autor.toLowerCase().includes(termino)
    );
    
    if (librosEncontrados.length === 0) {
        resultado.innerHTML = '<div class="alert alert-warning">No se encontraron libros. <strong>Informar al socio.</strong></div>';
        document.getElementById('form-prestamo').style.display = 'none';
        return;
    }
    
    let html = '<h4>Resultados de búsqueda:</h4>';
    librosEncontrados.forEach(libro => {
        const disponible = libro.estado === 'disponible';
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

function seleccionarLibro(isbn) {
    const libros = obtenerLibros();
    const libro = libros.find(l => l.isbn === isbn);
    
    if (!libro || libro.estado !== 'disponible') {
        alert('Este libro no está disponible.');
        return;
    }
    
    libroSeleccionado = libro;
    document.getElementById('libro-seleccionado').value = `${libro.titulo} (ISBN: ${libro.isbn})`;
    document.getElementById('form-prestamo').style.display = 'block';
    
    const fechaPrestamo = new Date();
    const fechaDevolucion = new Date(fechaPrestamo);
    fechaDevolucion.setDate(fechaDevolucion.getDate() + 15);
    document.getElementById('fecha-devolucion').value = fechaDevolucion.toISOString().split('T')[0];
    document.getElementById('form-prestamo').scrollIntoView({ behavior: 'smooth' });
}

function cancelarPrestamo() {
    document.getElementById('prestamo-form').reset();
    document.getElementById('form-prestamo').style.display = 'none';
    libroSeleccionado = null;
}

function configurarFormularioPrestamo() {
    document.getElementById('prestamo-form').addEventListener('submit', function(e) {
        e.preventDefault();
        
        const numeroSocio = document.getElementById('socio-prestamo').value.trim();
        const fechaPrestamo = document.getElementById('fecha-prestamo').value;
        const fechaDevolucion = document.getElementById('fecha-devolucion').value;
        
        if (!libroSeleccionado) {
            alert('Seleccione un libro primero.');
            return;
        }
        
        const socios = obtenerSocios();
        const socio = socios.find(s => s.numeroSocio === numeroSocio);
        
        if (!socio) {
            alert('El número de socio no existe.');
            return;
        }
        
        const prestamo = {
            id: Date.now().toString(),
            numeroSocio: numeroSocio,
            nombreSocio: socio.nombre,
            isbn: libroSeleccionado.isbn,
            tituloLibro: libroSeleccionado.titulo,
            fechaPrestamo: fechaPrestamo,
            fechaDevolucionEstimada: fechaDevolucion,
            estado: 'activo'
        };
        
        const prestamos = obtenerPrestamos();
        prestamos.push(prestamo);
        guardarPrestamos(prestamos);
        
        const libros = obtenerLibros();
        const libroIndex = libros.findIndex(l => l.isbn === libroSeleccionado.isbn);
        libros[libroIndex].estado = 'prestado';
        guardarLibros(libros);
        
        alert(`✅ Préstamo registrado.\n\nSocio: ${socio.nombre}\nLibro: ${libroSeleccionado.titulo}\nDevolución: ${fechaDevolucion}\n\n¡Entregar libro!`);
        
        cancelarPrestamo();
        document.getElementById('buscar-libro').value = '';
        document.getElementById('resultado-busqueda').innerHTML = '';
        mostrarPrestamosActivos();
    });
}

function mostrarPrestamosActivos() {
    const prestamos = obtenerPrestamos().filter(p => p.estado === 'activo');
    const lista = document.getElementById('lista-prestamos');
    
    if (prestamos.length === 0) {
        lista.innerHTML = '';
        return;
    }
    
    const hoy = new Date();
    let html = '';
    
    prestamos.forEach(prestamo => {
        const fechaDevolucion = new Date(prestamo.fechaDevolucionEstimada);
        const diasRestantes = Math.ceil((fechaDevolucion - hoy) / (1000 * 60 * 60 * 24));
        let estadoClase = 'disponible';
        let estadoTexto = `${diasRestantes} días restantes`;
        
        if (diasRestantes < 0) {
            estadoClase = 'atrasado';
            estadoTexto = `ATRASADO (${Math.abs(diasRestantes)} días)`;
        } else if (diasRestantes <= 3) {
            estadoClase = 'prestado';
            estadoTexto = `Próximo a vencer (${diasRestantes} días)`;
        }
        
        html += `
            <div class="prestamo-item">
                <h4>${prestamo.tituloLibro}</h4>
                <p><strong>Socio:</strong> ${prestamo.nombreSocio} (${prestamo.numeroSocio})</p>
                <p><strong>ISBN:</strong> ${prestamo.isbn}</p>
                <p><strong>Préstamo:</strong> ${formatearFecha(prestamo.fechaPrestamo)}</p>
                <p><strong>Devolución:</strong> ${formatearFecha(prestamo.fechaDevolucionEstimada)}</p>
                <span class="estado ${estadoClase}">${estadoTexto}</span>
            </div>
        `;
    });
    
    lista.innerHTML = html;
}

// ==================== DEVOLUCIONES ====================

let prestamoSeleccionado = null;

function buscarPrestamo() {
    const termino = document.getElementById('buscar-prestamo').value.trim();
    const resultado = document.getElementById('resultado-prestamo');
    
    if (!termino) {
        resultado.innerHTML = '<div class="alert alert-warning">Ingrese número de socio o ISBN.</div>';
        return;
    }
    
    const prestamos = obtenerPrestamos().filter(p => p.estado === 'activo');
    const prestamosEncontrados = prestamos.filter(prestamo => 
        prestamo.numeroSocio.includes(termino) || prestamo.isbn.includes(termino)
    );
    
    if (prestamosEncontrados.length === 0) {
        resultado.innerHTML = '<div class="alert alert-warning">No se encontraron préstamos activos.</div>';
        document.getElementById('form-devolucion').style.display = 'none';
        return;
    }
    
    let html = '<h4>Préstamos encontrados:</h4>';
    prestamosEncontrados.forEach(prestamo => {
        const fechaDevolucion = new Date(prestamo.fechaDevolucionEstimada);
        const hoy = new Date();
        const diasRestantes = Math.ceil((fechaDevolucion - hoy) / (1000 * 60 * 60 * 24));
        const atrasado = diasRestantes < 0;
        
        html += `
            <div class="prestamo-item">
                <h4>${prestamo.tituloLibro}</h4>
                <p><strong>Socio:</strong> ${prestamo.nombreSocio} (${prestamo.numeroSocio})</p>
                <p><strong>ISBN:</strong> ${prestamo.isbn}</p>
                <p><strong>Préstamo:</strong> ${formatearFecha(prestamo.fechaPrestamo)}</p>
                <p><strong>Devolución:</strong> ${formatearFecha(prestamo.fechaDevolucionEstimada)}</p>
                ${atrasado ? 
                    `<span class="estado atrasado">ATRASADO (${Math.abs(diasRestantes)} días)</span>` :
                    `<span class="estado disponible">A tiempo</span>`
                }
                <button onclick="seleccionarPrestamo('${prestamo.id}')" class="btn btn-primary btn-small">Procesar</button>
            </div>
        `;
    });
    
    resultado.innerHTML = html;
}

function seleccionarPrestamo(prestamoId) {
    const prestamos = obtenerPrestamos();
    const prestamo = prestamos.find(p => p.id === prestamoId);
    
    if (!prestamo) {
        alert('Préstamo no encontrado.');
        return;
    }
    
    prestamoSeleccionado = prestamo;
    
    document.getElementById('info-socio').textContent = `${prestamo.nombreSocio} (${prestamo.numeroSocio})`;
    document.getElementById('info-libro').textContent = `${prestamo.tituloLibro} (${prestamo.isbn})`;
    document.getElementById('info-fecha-prestamo').textContent = formatearFecha(prestamo.fechaPrestamo);
    document.getElementById('info-fecha-devolucion').textContent = formatearFecha(prestamo.fechaDevolucionEstimada);
    
    const fechaDevolucion = new Date(prestamo.fechaDevolucionEstimada);
    const hoy = new Date();
    const diasRestantes = Math.ceil((fechaDevolucion - hoy) / (1000 * 60 * 60 * 24));
    
    if (diasRestantes < 0) {
        document.getElementById('info-estado').innerHTML = '<span class="badge badge-danger">ATRASADO</span>';
        document.getElementById('multa-info').style.display = 'block';
        const diasAtraso = Math.abs(diasRestantes);
        const multa = diasAtraso * 0.50;
        document.getElementById('multa-texto').textContent = `${diasAtraso} día(s) de atraso. Multa: $${multa.toFixed(2)}`;
    } else {
        document.getElementById('info-estado').innerHTML = '<span class="badge badge-success">A TIEMPO</span>';
        document.getElementById('multa-info').style.display = 'none';
    }
    
    document.getElementById('form-devolucion').style.display = 'block';
    document.getElementById('form-devolucion').scrollIntoView({ behavior: 'smooth' });
}

function cancelarDevolucion() {
    document.getElementById('devolucion-form').reset();
    document.getElementById('form-devolucion').style.display = 'none';
    prestamoSeleccionado = null;
}

function configurarFormularioDevolucion() {
    document.getElementById('devolucion-form').addEventListener('submit', function(e) {
        e.preventDefault();
        
        if (!prestamoSeleccionado) {
            alert('Seleccione un préstamo primero.');
            return;
        }
        
        const fechaDevolucionReal = document.getElementById('fecha-devolucion-real').value;
        const fechaDevolucionEstimada = new Date(prestamoSeleccionado.fechaDevolucionEstimada);
        const fechaReal = new Date(fechaDevolucionReal);
        
        const diasDiferencia = Math.ceil((fechaReal - fechaDevolucionEstimada) / (1000 * 60 * 60 * 24));
        const hayMulta = diasDiferencia > 0;
        const multa = hayMulta ? diasDiferencia * 0.50 : 0;
        
        const devolucion = {
            id: Date.now().toString(),
            prestamoId: prestamoSeleccionado.id,
            numeroSocio: prestamoSeleccionado.numeroSocio,
            nombreSocio: prestamoSeleccionado.nombreSocio,
            isbn: prestamoSeleccionado.isbn,
            tituloLibro: prestamoSeleccionado.tituloLibro,
            fechaPrestamo: prestamoSeleccionado.fechaPrestamo,
            fechaDevolucionEstimada: prestamoSeleccionado.fechaDevolucionEstimada,
            fechaDevolucionReal: fechaDevolucionReal,
            diasAtraso: hayMulta ? diasDiferencia : 0,
            multa: multa,
            estado: hayMulta ? 'con_multa' : 'normal'
        };
        
        const devoluciones = obtenerDevoluciones();
        devoluciones.push(devolucion);
        guardarDevoluciones(devoluciones);
        
        const prestamos = obtenerPrestamos();
        const prestamoIndex = prestamos.findIndex(p => p.id === prestamoSeleccionado.id);
        prestamos[prestamoIndex].estado = 'devuelto';
        guardarPrestamos(prestamos);
        
        const libros = obtenerLibros();
        const libroIndex = libros.findIndex(l => l.isbn === prestamoSeleccionado.isbn);
        libros[libroIndex].estado = 'disponible';
        guardarLibros(libros);
        
        let mensaje = `✅ Devolución registrada.\n\nSocio: ${prestamoSeleccionado.nombreSocio}\nLibro: ${prestamoSeleccionado.tituloLibro}`;
        
        if (hayMulta) {
            mensaje += `\n\n⚠️ MULTA: $${multa.toFixed(2)} (${diasDiferencia} días)`;
        } else {
            mensaje += '\n\n✅ Sin multa';
        }
        
        alert(mensaje);
        
        cancelarDevolucion();
        document.getElementById('buscar-prestamo').value = '';
        document.getElementById('resultado-prestamo').innerHTML = '';
        mostrarHistorialDevoluciones();
        mostrarPrestamosActivos();
    });
}

function mostrarHistorialDevoluciones() {
    const devoluciones = obtenerDevoluciones();
    const lista = document.getElementById('lista-devoluciones');
    
    if (devoluciones.length === 0) {
        lista.innerHTML = '';
        return;
    }
    
    let html = '';
    const devolucionesRecientes = devoluciones.slice(-20).reverse();
    
    devolucionesRecientes.forEach(devolucion => {
        const conMulta = devolucion.estado === 'con_multa';
        
        html += `
            <div class="prestamo-item">
                <h4>${devolucion.tituloLibro}</h4>
                <p><strong>Socio:</strong> ${devolucion.nombreSocio} (${devolucion.numeroSocio})</p>
                <p><strong>Préstamo:</strong> ${formatearFecha(devolucion.fechaPrestamo)}</p>
                <p><strong>Devolución Real:</strong> ${formatearFecha(devolucion.fechaDevolucionReal)}</p>
                ${conMulta ? 
                    `<span class="estado atrasado">MULTA: $${devolucion.multa.toFixed(2)}</span>` :
                    `<span class="estado disponible">SIN MULTA</span>`
                }
            </div>
        `;
    });
    
    lista.innerHTML = html;
}

// ==================== SOCIOS ====================

function configurarFormularioSocio() {
    document.getElementById('socio-form').addEventListener('submit', function(e) {
        e.preventDefault();
        
        const nombre = document.getElementById('nombre-socio').value.trim();
        const dni = document.getElementById('dni-socio').value.trim();
        const email = document.getElementById('email-socio').value.trim();
        const telefono = document.getElementById('telefono-socio').value.trim();
        const direccion = document.getElementById('direccion-socio').value.trim();
        
        if (!nombre || !dni || !email || !telefono || !direccion) {
            alert('⚠️ Todos los campos son obligatorios.');
            return;
        }
        
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            alert('⚠️ Email no válido.');
            return;
        }
        
        const socios = obtenerSocios();
        const dniExiste = socios.some(s => s.dni === dni);
        
        if (dniExiste) {
            alert('❌ Inscripción rechazada.\n\nDNI ya registrado.');
            return;
        }
        
        let contadorSocios = parseInt(localStorage.getItem('contadorSocios'));
        const numeroSocio = contadorSocios.toString();
        contadorSocios++;
        localStorage.setItem('contadorSocios', contadorSocios.toString());
        
        const socio = {
            numeroSocio: numeroSocio,
            nombre: nombre,
            dni: dni,
            email: email,
            telefono: telefono,
            direccion: direccion,
            fechaRegistro: new Date().toISOString().split('T')[0],
            estado: 'activo'
        };
        
        socios.push(socio);
        guardarSocios(socios);
        
        const mensajeExito = document.createElement('div');
        mensajeExito.className = 'alert alert-success';
        mensajeExito.innerHTML = `
            <h4>✅ Socio registrado</h4>
            <div class="numero-socio">Número de Socio: ${numeroSocio}</div>
            <p><strong>Nombre:</strong> ${nombre}</p>
        `;
        
        const form = document.getElementById('socio-form');
        form.parentNode.insertBefore(mensajeExito, form);
        form.reset();
        mostrarSocios();
        
        setTimeout(() => mensajeExito.remove(), 10000);
        mensajeExito.scrollIntoView({ behavior: 'smooth' });
    });
}

function mostrarSocios() {
    const socios = obtenerSocios();
    const lista = document.getElementById('lista-socios');
    
    if (socios.length === 0) {
        lista.innerHTML = '';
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
                <p><strong>Registro:</strong> ${formatearFecha(socio.fechaRegistro)}</p>
            </div>
        `;
    });
    
    lista.innerHTML = html;
}

// ==================== CATÁLOGO ====================

function configurarFormularioLibro() {
    document.getElementById('libro-form').addEventListener('submit', function(e) {
        e.preventDefault();
        
        const isbn = document.getElementById('isbn-libro').value.trim();
        const titulo = document.getElementById('titulo-libro').value.trim();
        const autor = document.getElementById('autor-libro').value.trim();
        const categoria = document.getElementById('categoria-libro').value;
        
        if (!isbn || !titulo || !autor || !categoria) {
            alert('Todos los campos son obligatorios.');
            return;
        }
        
        const libros = obtenerLibros();
        const isbnExiste = libros.some(l => l.isbn === isbn);
        
        if (isbnExiste) {
            alert('ISBN ya registrado.');
            return;
        }
        
        const libro = {
            isbn: isbn,
            titulo: titulo,
            autor: autor,
            categoria: categoria,
            estado: 'disponible'
        };
        
        libros.push(libro);
        guardarLibros(libros);
        
        alert(`✅ Libro agregado.\n\n${titulo} - ${autor}`);
        
        this.reset();
        mostrarCatalogo();
    });
}

function mostrarCatalogo() {
    const libros = obtenerLibros();
    const lista = document.getElementById('lista-catalogo');
    
    if (libros.length === 0) {
        lista.innerHTML = '';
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

// ==================== BÚSQUEDAS ====================

function configurarBusquedas() {
    document.getElementById('buscar-socio').addEventListener('input', function() {
        const termino = this.value.trim().toLowerCase();
        const socios = obtenerSocios();
        const lista = document.getElementById('lista-socios');
        
        if (!termino) {
            mostrarSocios();
            return;
        }
        
        const sociosFiltrados = socios.filter(socio => 
            socio.nombre.toLowerCase().includes(termino) ||
            socio.numeroSocio.includes(termino) ||
            socio.dni.includes(termino)
        );
        
        let html = '';
        sociosFiltrados.forEach(socio => {
            html += `
                <div class="socio-item">
                    <h4>${socio.nombre} <span class="badge badge-primary">#${socio.numeroSocio}</span></h4>
                    <p><strong>DNI:</strong> ${socio.dni}</p>
                    <p><strong>Email:</strong> ${socio.email}</p>
                </div>
            `;
        });
        
        lista.innerHTML = html || '<p style="text-align:center;color:var(--text-light)">No se encontraron socios</p>';
    });
    
    document.getElementById('filtrar-catalogo').addEventListener('input', function() {
        const termino = this.value.trim().toLowerCase();
        const libros = obtenerLibros();
        const lista = document.getElementById('lista-catalogo');
        
        if (!termino) {
            mostrarCatalogo();
            return;
        }
        
        const librosFiltrados = libros.filter(libro => 
            libro.titulo.toLowerCase().includes(termino) ||
            libro.autor.toLowerCase().includes(termino) ||
            libro.isbn.includes(termino)
        );
        
        let html = '';
        librosFiltrados.forEach(libro => {
            html += `
                <div class="libro-item">
                    <h4>${libro.titulo}</h4>
                    <p><strong>Autor:</strong> ${libro.autor}</p>
                    <p><strong>ISBN:</strong> ${libro.isbn}</p>
                    <span class="estado ${libro.estado}">${libro.estado.toUpperCase()}</span>
                </div>
            `;
        });
        
        lista.innerHTML = html || '<p style="text-align:center;color:var(--text-light)">No se encontraron libros</p>';
    });
}
