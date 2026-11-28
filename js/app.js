// 1. MODO OSCURO / CAMBIO DE COLOR
const btnModo = document.getElementById("btnModo");
btnModo.addEventListener("click", function () {
    document.body.classList.toggle("dark-mode");
    btnModo.innerText = document.body.classList.contains("dark-mode") ? "Modo claro" : "Modo oscuro";
});

// 2. CAMBIO DE IMAGEN DINÁMICO EN PORTADA
const btnCambiarImg = document.getElementById("btnCambiarImg");
const imagenDestacada = document.getElementById("imagenDestacada");
const listaImagenes = [
    "https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a?auto=format&fit=crop&w=500&q=80",
    "https://images.unsplash.com/photo-1583121274602-3e2820c69888?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1560958089-b8a1929cea89?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=600&q=80"
];
let indiceImagen = 0;

btnCambiarImg.addEventListener("click", function () {
    indiceImagen = (indiceImagen + 1) % listaImagenes.length;
    imagenDestacada.src = listaImagenes[indiceImagen];
});

// 3. MOSTRAR Y OCULTAR DETALLES
const btnOcultar = document.getElementById("btnOcultar");
const listasDetalles = document.querySelectorAll(".detalles-lista");
let detallesVisibles = true;

btnOcultar.addEventListener("click", function () {
    detallesVisibles = !detallesVisibles;
    listasDetalles.forEach(lista => {
        lista.style.display = detallesVisibles ? "block" : "none";
    });
    btnOcultar.innerText = detallesVisibles ? "Ocultar Detalles" : "Mostrar Detalles";
});

// 4. BUSCADOR, FILTRO Y FAVORITOS (localStorage)
let favoritos = JSON.parse(localStorage.getItem("autodrive_favoritos")) || [];
let verSoloFavoritos = false;

const inputBuscador = document.getElementById("inputBuscador");
const selectCategoria = document.getElementById("selectCategoria");
const btnSoloFavoritos = document.getElementById("btnSoloFavoritos");
const contadorFav = document.getElementById("contadorFav");
const tarjetasAutos = document.querySelectorAll(".tarjeta-auto");
const mensajeSinResultados = document.getElementById("mensajeSinResultados");

function actualizarVistaCatalogo() {
    const texto = inputBuscador.value.toLowerCase().trim();
    const categoria = selectCategoria.value;
    let visibles = 0;

    tarjetasAutos.forEach(tarjeta => {
        const id = tarjeta.dataset.id;
        const nombre = tarjeta.dataset.nombre.toLowerCase();
        const catAuto = tarjeta.dataset.categoria;
        const btnFav = tarjeta.querySelector(".btn-fav");

        const esFavorito = favoritos.includes(id);
        btnFav.textContent = esFavorito ? "⭐" : "☆";

        const coincideNombre = nombre.includes(texto);
        const coincideCategoria = categoria === "Todos" || catAuto === categoria;
        const coincideFavorito = !verSoloFavoritos || esFavorito;

        if (coincideNombre && coincideCategoria && coincideFavorito) {
            tarjeta.style.display = "flex";
            visibles++;
        } else {
            tarjeta.style.display = "none";
        }
    });

    contadorFav.textContent = favoritos.length;
    mensajeSinResultados.style.display = visibles === 0 ? "block" : "none";
}

tarjetasAutos.forEach(tarjeta => {
    const btnFav = tarjeta.querySelector(".btn-fav");
    btnFav.addEventListener("click", () => {
        const id = tarjeta.dataset.id;
        if (favoritos.includes(id)) {
            favoritos = favoritos.filter(item => item !== id);
        } else {
            favoritos.push(id);
        }
        localStorage.setItem("autodrive_favoritos", JSON.stringify(favoritos));
        actualizarVistaCatalogo();
    });
});

inputBuscador.addEventListener("input", actualizarVistaCatalogo);
selectCategoria.addEventListener("change", actualizarVistaCatalogo);

btnSoloFavoritos.addEventListener("click", () => {
    verSoloFavoritos = !verSoloFavoritos;
    btnSoloFavoritos.classList.toggle("activo", verSoloFavoritos);
    actualizarVistaCatalogo();
});

// 5. CONTADOR Y CÁLCULO DE TOTAL EN VIVO
let numero = 1;
const contadorTexto = document.getElementById("contador");
const btnSumar = document.getElementById("btnSumar");
const btnRestar = document.getElementById("btnRestar");
const selectAuto = document.getElementById("auto");
const totalEstimado = document.getElementById("totalEstimado");

const formatoMXN = (cantidad) =>
    new Intl.NumberFormat("es-MX", { style: "currency", currency: "MXN", maximumFractionDigits: 0 }).format(cantidad);

function calcularTotal() {
    const opcion = selectAuto.options[selectAuto.selectedIndex];
    const precioUnitario = opcion && opcion.dataset.precio ? parseFloat(opcion.dataset.precio) : 0;
    const total = precioUnitario * numero;
    totalEstimado.textContent = formatoMXN(total);
    return total;
}

btnSumar.addEventListener("click", function () {
    numero++;
    contadorTexto.innerText = numero;
    calcularTotal();
});

btnRestar.addEventListener("click", function () {
    if (numero > 1) {
        numero--;
        contadorTexto.innerText = numero;
        calcularTotal();
    }
});

selectAuto.addEventListener("change", calcularTotal);

document.querySelectorAll(".btn-cotizar-card").forEach(btn => {
    btn.addEventListener("click", () => {
        selectAuto.value = btn.dataset.modelo;
        calcularTotal();
        document.getElementById("contacto").scrollIntoView({ behavior: "smooth" });
    });
});

// 6. VALIDACIÓN, PERSISTENCIA Y CRUD DE COTIZACIONES
let historialCotizaciones = JSON.parse(localStorage.getItem("autodrive_cotizaciones")) || [];

const formulario = document.getElementById("formularioCotizacion");
const mensajeDiv = document.getElementById("mensajeFormulario");
const cuerpoHistorial = document.getElementById("cuerpoHistorial");

function renderizarHistorial() {
    cuerpoHistorial.innerHTML = "";
    let totalUnidades = 0;
    let montoTotal = 0;

    if (historialCotizaciones.length === 0) {
        cuerpoHistorial.innerHTML = `<tr><td colspan="7" style="text-align:center;">No hay cotizaciones guardadas todavía.</td></tr>`;
    } else {
        historialCotizaciones.forEach(item => {
            totalUnidades += item.cantidad;
            montoTotal += item.total;

            const fila = document.createElement("tr");
            fila.innerHTML = `
                <td>${item.fecha}</td>
                <td><strong>${item.nombre}</strong></td>
                <td>${item.correo}</td>
                <td>${item.auto}</td>
                <td>${item.cantidad}</td>
                <td>${formatoMXN(item.total)}</td>
                <td><button type="button" class="btn-peligro" onclick="eliminarCotizacion(${item.id})">Eliminar</button></td>
            `;
            cuerpoHistorial.appendChild(fila);
        });
    }

    document.getElementById("statSolicitudes").textContent = historialCotizaciones.length;
    document.getElementById("statUnidades").textContent = totalUnidades;
    document.getElementById("statMonto").textContent = formatoMXN(montoTotal);
}

window.eliminarCotizacion = function (id) {
    if (confirm("¿Deseas eliminar esta cotización del registro?")) {
        historialCotizaciones = historialCotizaciones.filter(c => c.id !== id);
        localStorage.setItem("autodrive_cotizaciones", JSON.stringify(historialCotizaciones));
        renderizarHistorial();
    }
};

document.getElementById("btnVaciarHistorial").addEventListener("click", () => {
    if (historialCotizaciones.length === 0) return;
    if (confirm("¿Seguro que deseas eliminar todo el historial?")) {
        historialCotizaciones = [];
        localStorage.removeItem("autodrive_cotizaciones");
        renderizarHistorial();
    }
});

document.getElementById("btnImprimir").addEventListener("click", () => window.print());

formulario.addEventListener("submit", function (evento) {
    evento.preventDefault();

    const nombre = document.getElementById("nombre").value.trim();
    const correo = document.getElementById("correo").value.trim();
    const auto = selectAuto.value;
    const totalCalculado = calcularTotal();

    mensajeDiv.style.display = "block";

    if (nombre.length < 3) {
        mensajeDiv.className = "mensaje-resultado error";
        mensajeDiv.innerText = "Error: El nombre debe tener al menos 3 letras.";
        return;
    }

    if (correo === "" || !correo.includes("@") || !correo.includes(".")) {
        mensajeDiv.className = "mensaje-resultado error";
        mensajeDiv.innerText = "Error: Por favor ingresa un correo electrónico válido.";
        return;
    }

    if (auto === "") {
        mensajeDiv.className = "mensaje-resultado error";
        mensajeDiv.innerText = "Error: Selecciona un vehículo de la lista.";
        return;
    }

    const nuevaSolicitud = {
        id: Date.now(),
        fecha: new Date().toLocaleDateString("es-MX"),
        nombre,
        correo,
        auto,
        cantidad: numero,
        total: totalCalculado
    };

    historialCotizaciones.push(nuevaSolicitud);
    localStorage.setItem("autodrive_cotizaciones", JSON.stringify(historialCotizaciones));

    mensajeDiv.className = "mensaje-resultado exito";
    mensajeDiv.innerText = `¡Gracias ${nombre}! Tu solicitud para ${auto} (${numero} unidad/es por ${formatoMXN(totalCalculado)}) fue guardada.`;

    formulario.reset();
    numero = 1;
    contadorTexto.innerText = "1";
    calcularTotal();
    renderizarHistorial();
});

// Inicializar datos guardados al abrir la página
actualizarVistaCatalogo();
renderizarHistorial();