# TrendGear - Dashboard de Análisis Sintético 📊

Un prototipo de panel de control web diseñado para la visualización y análisis de datos de clientes generados de forma sintética. Este proyecto simula un entorno empresarial de transformación digital, integrando una arquitectura frontend limpia con gestión de datos asíncrona.

## 🚀 Características Principales

* **Visualización Dinámica:** Tabla de datos interactiva que renderiza información detallada de los usuarios (ID, Nombre, Email, Producto, Historial de Compras, etc.).
* **Generación de Avatares:** Sistema automático de iniciales para avatares de usuario, mejorando la interfaz visual (UI).
* **Paginación Integrada:** Lógica de paginación en el cliente para manejar grandes volúmenes de datos (ej. 150+ registros) sin comprometer el rendimiento del DOM.
* **UI/UX Moderna:** Diseño en *Dark Mode* estructurado y responsivo.
* **Integración Cloud:** Preparado para consumir datos en tiempo real mediante Firebase Realtime Database.

## 🛠️ Tecnologías Utilizadas

* **HTML5 & CSS3:** Estructuración semántica y estilos personalizados.
* **JavaScript (Vanilla):** Manipulación del DOM, lógica de paginación y promesas/fetch.
* **Firebase Realtime Database:** Alojamiento y consumo de la base de datos JSON en la nube.
* **VS Code & Live Server:** Entorno de desarrollo local.

## 📋 Documentación de Requerimientos (Prompting Architecture)

Este proyecto fue desarrollado utilizando metodologías ágiles asistidas por IA. A continuación se documentan los lineamientos (prompts) fundamentales utilizados para la generación de la estructura y los datos:

### 1. Generación del Dataset Sintético (JSON)
> "Actúa como un analista de datos. Genera un archivo JSON (`datos.json`) con 150 registros de clientes sintéticos para una empresa llamada TrendGear. Cada registro debe contener los siguientes campos: `id` (formato cust_001), `nombre`, `email`, `producto`, `fecha_compra`, `monto`, `edad`, `ciudad` (ciudades de Colombia), `metodo_pago`, `ultimo_login`, y `membresia` (Silver, Gold, VIP). Asegúrate de que los datos tengan coherencia lógica para un prototipo de pruebas."

### 2. Estructura de la Interfaz de Usuario (HTML/CSS)
> "Crea la estructura HTML y el archivo de estilos CSS para un dashboard en modo oscuro. Debe incluir una barra de navegación superior con el logo de 'TrendGear' y enlaces a 'Dashboard', 'Clientes' y 'Ventas'. En el contenido principal, diseña una tabla de datos elegante con fondo gris oscuro, separadores sutiles y botones de paginación ('Anterior' y 'Siguiente') en la parte inferior. Incluye un pie de página corporativo indicando que es un prototipo del año 2026."

### 3. Lógica de Paginación y Renderizado (JavaScript)
> "Desarrolla el script de JavaScript (`script.js`) para consumir el archivo `datos.json`. Implementa una función que genere avatares circulares basados en las iniciales del cliente. Crea una lógica de paginación que muestre un máximo de registros por página, actualizando dinámicamente la tabla y el indicador de página (ej. 'Página 1 de 30'), y habilitando/deshabilitando los botones de navegación según corresponda."

## 🔧 Instalación y Despliegue Local

1. Clona este repositorio: `git clone https://github.com/tu-usuario/trendgear-dashboard.git`
2. Abre el proyecto en Visual Studio Code.
3. Asegúrate de tener instalado el servicio de **Live Server** en tus extensiones.
4. Haz clic derecho sobre `index.html` y selecciona **"Open with Live Server"**.
5. Para la sincronización con la nube, importa el archivo `datos.json` directamente a tu consola de Firebase Realtime Database y ajusta los endpoints en el script principal.

---
*Desarrollado para demostración de competencias en análisis y programación de software.*