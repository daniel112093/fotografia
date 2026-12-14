# Golden Lens Studio

Sitio web para un estudio de fotografía. Presenta el estudio, sus servicios y fotografías, ofrece una sección de contacto y permite llevar un registro sencillo de los trabajos solicitados por los clientes.

## Secciones del sitio

- **Inicio** (`index.html`): portada del estudio con video y acceso a la galería.
- **Galería** (`galeria.html`): muestra fotografías en un carrusel.
- **Servicios** (`servicios.html`): presenta los tipos de fotografía que ofrece el estudio.
- **Nosotros** (`nosotros.html`): información del estudio y de su equipo.
- **Contacto** (`contacto.html`): datos de contacto, ubicación y formulario de mensajes.
- **Pedidos** (`pedidos.html`): formulario para registrar trabajos y tabla para consultar los pedidos.

## Cómo entrar a los pedidos

En cualquiera de las páginas, toca o haz clic en el **logo de Golden Lens** que aparece en la barra de navegación. El logo lleva a `pedidos.html`, donde puedes registrar el trabajo de un cliente.

## Uso del registro de trabajos

1. Abre la sección de pedidos tocando el logo.
2. Completa nombre, apellidos, fecha del pedido, anticipo, saldo restante, fecha de entrega, estatus y descripción.
3. Selecciona **Agregar trabajo**. El nuevo registro aparecerá en la tabla.
4. Puedes cambiar el estatus desde la tabla. El botón para eliminar un pedido se habilita cuando su estatus es **Entregado**.

El formulario valida los campos principales, las fechas y que los importes no sean negativos. La tabla se adapta a pantallas pequeñas y muestra los datos junto a sus nombres de campo.

## Ejecutar el sitio

Abre `index.html` en un navegador para recorrer el sitio. Si los recursos o enlaces no cargan al abrir el archivo directamente, ejecuta la carpeta con un servidor web local y visita `index.html` desde allí.

## Archivos principales

```text
.
├── index.html
├── galeria.html
├── servicios.html
├── nosotros.html
├── contacto.html
├── pedidos.html
├── css/
│   └── style.css
└── js/
    ├── nav.js
    ├── galeria.js
    ├── servicios.js
    ├── nosotros.js
    ├── contacto.js
    ├── pedidos.js
    └── ver_datos.js
```

El proyecto está hecho con **HTML, CSS y JavaScript**, sin un proceso de compilación. El registro de pedidos se maneja en el navegador y no utiliza una base de datos; los cambios no se guardan al cerrar o recargar la página.
