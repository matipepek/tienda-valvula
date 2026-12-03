# Tienda Válvula

Tienda online de videojuegos (parodia inspirada en Steam) desarrollada como **Proyecto Final Integrador** para el curso de **Front-End JS** de **Talento Tech** (Agencia de Habilidades para el Futuro, 2026).

🔗 **Sitio en vivo (GitHub Pages):** [https://matipepek.github.io/tienda-valvula/](https://matipepek.github.io/tienda-valvula/)

---

## Funcionalidades

- **Catálogo dinámico:** Carga los videojuegos desde un archivo local (`data/productos.json`) de forma asíncrona utilizando `fetch()` y renderiza cada tarjeta dinámicamente en el DOM.
- **Carrito de compras persistente:** Permite agregar juegos al carrito, visualizar los ítems seleccionados en una vista dedicada (`pages/carrito.html`), eliminar productos de forma individual o vaciar todo el carrito previa confirmación.
- **Persistencia con `localStorage`:** El estado del carrito se conserva aunque se recargue o cierre el navegador.
- **Contador dinámico en tiempo real:** La barra de navegación actualiza automáticamente la cantidad de productos agregados (`Carrito (N)`).
- **Formulario de contacto funcional:** Integrado con **Formspree** (`pages/contacto.html`) para el envío real de consultas.
- **Diseño responsivo:** Maquetado adaptable a escritorio, tablet y dispositivos móviles mediante Flexbox y Media Queries, con estética inspirada en la interfaz de Steam.

---

## Tecnologías utilizadas

- **HTML5:** Estructura semántica (`header`, `nav`, `main`, `section`, `article`, `footer`) y metadatos básicos.
- **CSS3:** Diseño responsivo con Flexbox, Media Queries, degradados y tipografía `Figtree` desde Google Fonts.
- **JavaScript (ES6+):** Manipulación del DOM, manejo de eventos, consumo de datos JSON con `fetch()`, persistencia en `localStorage` y organización modular mediante ES Modules (`import` / `export`).
- **Formspree:** Servicio externo para el procesamiento del formulario de contacto.
- **Git & GitHub Pages:** Control de versiones y despliegue continuo del sitio estático.

---

## Estructura del proyecto

```text
tienda-valvula/
├── css/
│   └── styles.css            # Estilos globales, diseño responsivo y paleta estilo Steam
├── data/
│   └── productos.json        # Catálogo de videojuegos (id, nombre, precio e imagen)
├── img/                      # Portadas de juegos, logo, favicon e íconos SVG
├── js/
│   ├── carrito.js            # Renderizado y acciones de la página del carrito
│   ├── contacto.js           # Inicialización de estado en la vista de contacto
│   ├── funcionesCarrito.js   # Lógica para agregar, eliminar y vaciar el carrito
│   ├── index.js              # Carga de productos con fetch() y renderizado en inicio
│   ├── storage.js            # Lectura y escritura del carrito en localStorage
│   └── ui.js                 # Actualización del contador y notificaciones en pantalla
├── pages/
│   ├── carrito.html          # Vista del carrito de compras
│   └── contacto.html         # Vista del formulario de contacto
├── .gitignore
├── index.html                # Página principal (Inicio y catálogo)
└── README.md
```

---

## Cómo ejecutar el proyecto localmente

Dado que el proyecto utiliza **ES Modules** (`type="module"`) y carga el catálogo mediante `fetch("./data/productos.json")`, es necesario abrirlo a través de un servidor local para evitar bloqueos por políticas CORS del navegador (no abrir directamente con doble clic sobre `index.html`).

1. Cloná este repositorio o descargalo en tu computadora:
   ```bash
   git clone https://github.com/matipepek/tienda-valvula.git
   ```
2. Abrí la carpeta del proyecto en **Visual Studio Code**.
3. Ejecutalo utilizando la extensión **Live Server** (clic derecho sobre `index.html` → *Open with Live Server*) o levantando un servidor local con Python:
   ```bash
   python -m http.server
   ```
4. Ingresá desde el navegador a la dirección local indicada (por ejemplo, `http://127.0.0.1:5500/`).

---

## Aclaración

Proyecto educativo sin fines de lucro. Es una parodia y no está afiliado a Valve ni a Steam. Los nombres y portadas de los videojuegos pertenecen a sus respectivos dueños.

## Autor

**Matías Pepek** — [GitHub](https://github.com/matipepek)