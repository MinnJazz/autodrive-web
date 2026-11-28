# 🚗 AutoDrive — Concesionaria y Cotizador Web

Aplicación web interactiva para la exploración, comparación y cotización de vehículos, desarrollada como Proyecto Integrador para las materias de **Aplicación Web** y **Análisis y Desarrollo de Software**.

## 🌐 Enlace de la Aplicación Publicada
👉 **[Ver AutoDrive en vivo en Vercel](https://autodrive-web-bice.vercel.app)**

---

## 🛠️ Tecnologías Utilizadas
* **HTML5:** Estructura semántica de secciones, catálogo, tablas y formularios.
* **CSS3:** Diseño responsivo (`CSS Grid`, `Flexbox`, `@media queries`), variables personalizadas, modo oscuro/claro y hoja de estilos de impresión (`@media print`).
* **JavaScript (ES6+):** Manipulación del DOM, validaciones en tiempo real, cálculos dinámicos y persistencia de datos mediante **`localStorage`**.
* **Git & GitHub:** Control de versiones y alojamiento de código fuente.
* **Vercel:** Despliegue continuo en la nube.

---

## ✨ Funcionalidades Implementadas (Segunda Etapa)
1. **Buscador y Filtro por Categoría en Tiempo Real:** Filtrado dinámico de los 14 vehículos por nombre/modelo o categoría (*Sedán, SUV, Deportivo, Eléctrico, Todoterreno*).
2. **Sistema de Favoritos Persistente (`⭐`):** Permite marcar vehículos de interés, visualizar el contador y filtrar únicamente los autos guardados utilizando `localStorage`.
3. **Cotizador con Cálculo Automático:** Selección directa desde el catálogo o formulario, control de unidades mediante contador y cálculo inmediato del monto total en MXN.
4. **Historial de Cotizaciones con Persistencia (`localStorage`):** Almacenamiento local de las solicitudes registradas para conservar la información al recargar o cerrar el navegador.
5. **Gestión de Registros (Eliminar y Vaciar Historial):** Operaciones de eliminación individual con confirmación y limpieza total del historial.
6. **Panel de Estadísticas y Reporte Imprimible:** Cálculo automático de solicitudes, unidades cotizadas y monto acumulado, con formato de impresión exclusivo para cotizaciones.

---

## 📁 Estructura del Proyecto
```text
autodrive-web/
├── index.html        # Estructura principal de la aplicación
├── css/
│   └── estilos.css   # Estilos visuales, modo oscuro, responsive e impresión
├── js/
│   └── app.js        # Lógica interactiva, filtros, validaciones y localStorage
└── README.md         # Documentación del repositorio